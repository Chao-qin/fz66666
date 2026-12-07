#!/usr/bin/env bash
# =====================================================================
# 本地开发配置统一加载器（被 dev-public.sh / scripts/dev-up.sh 等 source）
#
# 唯一配置源：仓库根目录 .env（模板 dev.env.example）
# 兼容旧版：.run/backend.env 存在时，其同名变量覆盖 .env
#
# 加载后会导出：
#   FRONTEND_PORT / BACKEND_PORT
#   MYSQL_HOST_PORT / MYSQL_DATABASE / MYSQL_ROOT_PASSWORD
#   REDIS_HOST_PORT / QDRANT_HTTP_PORT
#   PORT / SPRING_DATASOURCE_* / SPRING_REDIS_* / QDRANT_URL
# =====================================================================

_LOAD_ENV_ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
: "${ROOT_DIR:=${_LOAD_ENV_ROOT_DIR}}"

_DEV_ENV_FILE="$ROOT_DIR/.env"
_DEV_ENV_EXAMPLE="$ROOT_DIR/dev.env.example"

if [[ ! -f "$_DEV_ENV_FILE" && -f "$_DEV_ENV_EXAMPLE" ]]; then
  echo "📝 从 dev.env.example 生成 $_DEV_ENV_FILE"
  cp "$_DEV_ENV_EXAMPLE" "$_DEV_ENV_FILE"
fi

if [[ -f "$_DEV_ENV_FILE" ]]; then
  set -a
  . "$_DEV_ENV_FILE"
  set +a
  echo "✅ 已加载 $_DEV_ENV_FILE"
fi

# 兼容旧版 .run/backend.env（优先级高于 .env）
_LEGACY_ENV_FILE="$ROOT_DIR/.run/backend.env"
if [[ -f "$_LEGACY_ENV_FILE" ]]; then
  set -a
  . "$_LEGACY_ENV_FILE"
  set +a
  echo "✅ 已加载旧版 $_LEGACY_ENV_FILE（优先级高于 .env）"
fi

# ── 端口与派生变量：只做兜底，值都来自 .env ───────────────────────────
FRONTEND_PORT="${FRONTEND_PORT:-8666}"
BACKEND_PORT="${BACKEND_PORT:-8667}"
MYSQL_HOST_PORT="${MYSQL_HOST_PORT:-3308}"
MYSQL_DATABASE="${MYSQL_DATABASE:-fashion_supplychain}"
MYSQL_ROOT_PASSWORD="${MYSQL_ROOT_PASSWORD:-changeme}"
REDIS_HOST_PORT="${REDIS_HOST_PORT:-6379}"
QDRANT_HTTP_PORT="${QDRANT_HTTP_PORT:-6333}"

export FRONTEND_PORT BACKEND_PORT
export MYSQL_HOST_PORT MYSQL_DATABASE MYSQL_ROOT_PASSWORD
export REDIS_HOST_PORT QDRANT_HTTP_PORT
export PORT="$BACKEND_PORT"
export SPRING_DATASOURCE_URL="${SPRING_DATASOURCE_URL:-jdbc:mysql://127.0.0.1:${MYSQL_HOST_PORT}/${MYSQL_DATABASE}?useUnicode=true&characterEncoding=UTF-8&useSSL=false&serverTimezone=Asia/Shanghai&allowPublicKeyRetrieval=true&createDatabaseIfNotExist=true}"
export SPRING_DATASOURCE_USERNAME="${SPRING_DATASOURCE_USERNAME:-root}"
export SPRING_DATASOURCE_PASSWORD="${SPRING_DATASOURCE_PASSWORD:-$MYSQL_ROOT_PASSWORD}"
export SPRING_REDIS_HOST="${SPRING_REDIS_HOST:-127.0.0.1}"
export SPRING_REDIS_PORT="${SPRING_REDIS_PORT:-$REDIS_HOST_PORT}"
export QDRANT_URL="${QDRANT_URL:-http://127.0.0.1:${QDRANT_HTTP_PORT}}"
