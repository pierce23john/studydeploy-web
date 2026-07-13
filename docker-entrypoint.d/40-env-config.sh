#!/bin/sh
set -eu

TARGET_FILE="/usr/share/nginx/html/assets/env.js"
TEMPLATE_FILE="/usr/share/nginx/html/assets/env.template.js"
API_BASE_URL_VALUE="${API_BASE_URL:-http://localhost:5070}"
ESCAPED_API_BASE_URL_VALUE="$(printf '%s' "$API_BASE_URL_VALUE" | sed 's/[&|]/\\&/g')"

if [ -f "$TEMPLATE_FILE" ]; then
  sed "s|__API_BASE_URL__|${ESCAPED_API_BASE_URL_VALUE}|g" "$TEMPLATE_FILE" > "$TARGET_FILE"
fi
