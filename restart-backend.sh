#!/bin/bash
# 重启后端：端口/数据库/密钥统一来自仓库根目录 .env（模板 dev.env.example）

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
. "$ROOT_DIR/scripts/load-dev-env.sh"

cd "$ROOT_DIR/backend"
export JAVA_HOME=/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home

# 先停止已有后端实例，避免旧进程残留
pkill -f "spring-boot:run|org.springframework.boot.loader.JarLauncher|com.fashion.supplychain" >/dev/null 2>&1 || true

# 等待后端端口释放
for i in {1..20}; do
	if ! lsof -nP -iTCP:"${BACKEND_PORT}" -sTCP:LISTEN >/dev/null 2>&1; then
		break
	fi
	sleep 0.5
done

nohup mvn spring-boot:run -Dmaven.test.skip=true -q > /tmp/backend-start.log 2>&1 &
echo "Backend PID: $!"
echo "Backend port: ${BACKEND_PORT}"
