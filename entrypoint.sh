#!/bin/sh
set -e

echo "[entrypoint] Replacing environment variables in index.html..."

envsubst '${SUPABASE_URL} ${SUPABASE_ANON_KEY}' \
  < /usr/share/nginx/html/index.html.template \
  > /usr/share/nginx/html/index.html

echo "[entrypoint] index.html after substitution:"
cat /usr/share/nginx/html/index.html

echo "[entrypoint] Starting nginx..."
exec nginx -g 'daemon off;'
