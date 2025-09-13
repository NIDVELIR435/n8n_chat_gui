#!/bin/sh

# Create env-config.js dynamically from container ENV vars
cat <<EOF > /usr/share/nginx/html/env-config.js
window._env_ = {
  WEBHOOK_URL: "${WEBHOOK_URL}"
}
EOF

# Start nginx
exec "$@"
