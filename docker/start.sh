#!/bin/sh
set -e

# ensure runtime dirs
mkdir -p /run/nginx

# Start PHP-FPM in background, then nginx in foreground
php-fpm -D
exec nginx -g 'daemon off;'

