#!/bin/sh
set -eu

export API_URL="${API_URL:-${API_BASE_URL:-http://localhost:5070}}"
export APP_NAME="${APP_NAME:-StudyDeployWeb}"

envsubst < /usr/share/nginx/html/assets/config.template.json > /usr/share/nginx/html/assets/config.json

exec nginx -g "daemon off;"
