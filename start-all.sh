#!/bin/bash
# 本地一键启动：先拉起基础设施容器（MySQL/Redis/Qdrant），再交给 dev-public.sh
# 端口/密码/密钥统一来自仓库根目录 .env（模板 dev.env.example）

set -e

cd "$(dirname "$0")"

# 加载唯一配置源（会导出 FRONTEND_PORT / BACKEND_PORT / 数据库等变量）
. scripts/load-dev-env.sh

echo "========================================="
echo "🚀 启动服装供应链系统"
echo "========================================="
echo ""

echo "📦 [1/2] 启动基础设施 (MySQL / Redis / Qdrant)..."
docker compose -f docker-compose.dev.yml up -d mysql redis qdrant
echo ""

echo "🔧 [2/2] 启动后端 + 前端..."
exec ./dev-public.sh
