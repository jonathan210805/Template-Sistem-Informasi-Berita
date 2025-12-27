# syntax=docker/dockerfile:1

# --- Composer dependencies stage ---
FROM composer:2.7 AS vendor
WORKDIR /app
# Copy full app context so Composer scripts (e.g., package:discover) can run without extra flags
COPY . .
ENV COMPOSER_ALLOW_SUPERUSER=1
# Simplified: just run Composer install
RUN composer install

# --- Frontend assets stage ---
FROM node:20-alpine AS assets
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
# The Vite config references vendor/tightenco/ziggy, so include vendor for resolution
COPY --from=vendor /app/vendor ./vendor
COPY vite.config.ts tsconfig.json components.json ./
COPY resources ./resources
RUN npm run build

# --- Runtime stage (PHP-FPM) ---
FROM php:8.3-fpm-alpine AS app
WORKDIR /var/www/html

# Install system libs and PHP extensions commonly required by Laravel
RUN apk add --no-cache \
        icu-dev oniguruma-dev libpng-dev libjpeg-turbo-dev freetype-dev libzip-dev sqlite-dev nginx \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j"$(nproc)" pdo pdo_mysql pdo_sqlite gd zip intl opcache

# Copy application code
COPY . .

# Remove dev-only directories from the image context if they slipped in
RUN rm -rf node_modules tests || true

# Copy Composer vendor and built assets from previous stages
COPY --from=vendor /app/vendor ./vendor
COPY --from=assets /app/public/build ./public/build

# Ensure required directories exist and are writable
RUN mkdir -p storage bootstrap/cache database \
    && chown -R www-data:www-data storage bootstrap/cache database \
    && chmod -R 775 storage bootstrap/cache database

# Add a tiny entrypoint to prepare env and run optional tasks
COPY docker/entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

# Nginx configuration and start script
COPY docker/nginx.conf /etc/nginx/nginx.conf
COPY docker/start.sh /usr/local/bin/start-container
RUN chmod +x /usr/local/bin/start-container

EXPOSE 80
ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["/usr/local/bin/start-container"]
