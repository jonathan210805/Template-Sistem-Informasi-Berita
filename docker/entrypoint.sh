#!/bin/sh
set -e

cd /var/www/html

# Ensure storage and cache directories exist (avoid bash-specific brace expansion)
mkdir -p storage/framework || true
mkdir -p storage/framework/cache || true
mkdir -p storage/framework/sessions || true
mkdir -p storage/framework/views || true
mkdir -p bootstrap/cache || true
mkdir -p database || true

# Make sure PHP-FPM user can write to storage and cache
umask 0002
chown -R www-data:www-data storage bootstrap/cache database || true
chmod -R ug+rwX storage bootstrap/cache database || true

# Ensure APP_KEY is available before running any Artisan commands
STORED_KEY_FILE=storage/app/app_key
if [ -z "$APP_KEY" ]; then
  if [ -s "$STORED_KEY_FILE" ]; then
    APP_KEY=$(cat "$STORED_KEY_FILE")
    export APP_KEY
    echo "Using persisted APP_KEY from $STORED_KEY_FILE"
  else
    echo "APP_KEY not set; generating and persisting one..."
    # Generate a 32-byte base64 key compatible with Laravel
    APP_KEY=$(php -r "echo 'base64:'.base64_encode(random_bytes(32));")
    printf "%s" "$APP_KEY" > "$STORED_KEY_FILE"
    chown www-data:www-data "$STORED_KEY_FILE" || true
    chmod 640 "$STORED_KEY_FILE" || true
    export APP_KEY
    echo "Generated APP_KEY and stored at $STORED_KEY_FILE"
  fi
else
  # Keep the persisted key in sync with provided env
  if [ ! -s "$STORED_KEY_FILE" ] || [ "$(cat "$STORED_KEY_FILE" 2>/dev/null)" != "$APP_KEY" ]; then
    printf "%s" "$APP_KEY" > "$STORED_KEY_FILE"
    chown www-data:www-data "$STORED_KEY_FILE" || true
    chmod 640 "$STORED_KEY_FILE" || true
  fi
fi

# Create .env from example if missing
# if [ ! -f .env ]; then
#   if [ -f .env.example ]; then
#     cp .env.example .env
#   else
#     touch .env
#   fi
# fi

# Ensure APP_KEY exists; use provided env or generate one
# CURRENT_KEY=$(grep -E "^APP_KEY=" .env | cut -d'=' -f2- || true)
# if [ -n "$APP_KEY" ]; then
#   if ! grep -q "^APP_KEY=" .env; then
#     echo "APP_KEY=$APP_KEY" >> .env
#   fi
# elif [ -z "$CURRENT_KEY" ] || [ "$CURRENT_KEY" = "" ]; then
#   php artisan key:generate --force --no-interaction || true
# fi

# If using sqlite, ensure the database file exists
# if [ "$DB_CONNECTION" = "sqlite" ] || grep -q "^DB_CONNECTION=sqlite" .env 2>/dev/null; then
#   if [ ! -f database/database.sqlite ]; then
#     mkdir -p database
#     : > database/database.sqlite
#     chown -R www-data:www-data database
#   fi
# fi

# Create storage symlink if not present
if [ ! -L public/storage ]; then
  php artisan storage:link || true
fi

# Run migrations if requested
if [ "$RUN_MIGRATIONS" = "true" ]; then
  php artisan migrate --force --no-interaction || true
fi

# Ensure caches reflect current environment
# First clear any stale caches that may be persisted via volumes
php artisan config:clear --no-interaction || true
php artisan route:clear --no-interaction || true
php artisan view:clear --no-interaction || true

# Discover packages and rebuild caches (helpful in production)
php artisan package:discover --no-interaction || true
php artisan config:cache --no-interaction || true
php artisan route:cache --no-interaction || true
php artisan view:cache --no-interaction || true

exec "$@"
