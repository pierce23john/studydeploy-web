#!/bin/sh
set -eu

export API_URL="${API_URL:-${API_BASE_URL:-http://localhost:5070}}"
export APP_NAME="${APP_NAME:-StudyDeployWeb}"

TEMPLATE_IN_ASSETS="/usr/share/nginx/html/assets/config.template.json"
TEMPLATE_IN_ROOT="/usr/share/nginx/html/config.template.json"
TARGET_DIR="/usr/share/nginx/html/assets"
TARGET_FILE="$TARGET_DIR/config.json"

if [ -f "$TEMPLATE_IN_ASSETS" ]; then
	TEMPLATE_FILE="$TEMPLATE_IN_ASSETS"
elif [ -f "$TEMPLATE_IN_ROOT" ]; then
	TEMPLATE_FILE="$TEMPLATE_IN_ROOT"
else
	echo "Missing runtime config template. Checked: $TEMPLATE_IN_ASSETS and $TEMPLATE_IN_ROOT" >&2
	exit 1
fi

mkdir -p "$TARGET_DIR"
envsubst < "$TEMPLATE_FILE" > "$TARGET_FILE"

exec nginx -g "daemon off;"
