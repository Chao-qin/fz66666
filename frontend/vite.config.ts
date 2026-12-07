import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'
import { execSync } from 'child_process'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const resolveGitCommit = () => {
  try {
    return execSync('git rev-parse --short HEAD', { encoding: 'utf-8' }).trim()
  } catch {
    return 'unknown'
  }
}

const PROJECT_ROOT = path.resolve(__dirname, '..')

export default defineConfig(({ mode }) => {
  // 本地开发的唯一配置源：仓库根目录 .env（模板见 dev.env.example）。
  // 进程环境变量优先，便于 Docker Compose / CI 临时覆盖。
  const fileEnv = loadEnv(mode, PROJECT_ROOT, '')
  const env = { ...fileEnv, ...(process.env as Record<string, string | undefined>) }

  const buildCommit = env.VITE_BUILD_COMMIT || resolveGitCommit()
  const buildTime = env.VITE_BUILD_TIME || new Date().toISOString()

  // 端口与后端代理目标统一来自 .env：FRONTEND_PORT / BACKEND_PORT
  const devServerPort = Number(env.VITE_DEV_PORT || env.FRONTEND_PORT || 8666)
  const devHmrPort = Number(env.VITE_DEV_HMR_PORT || devServerPort)
  const backendPort = String(env.BACKEND_PORT || 8667)
  const devProxyTarget = env.VITE_DEV_PROXY_TARGET || `http://localhost:${backendPort}`
  // Docker Desktop / 虚拟机共享目录下文件事件可能丢失，可开启轮询
  const devWatchUsePolling = env.CHOKIDAR_USEPOLLING === 'true'

  return {
  esbuild: {
    drop: ['debugger'],
    pure: ['console.log'],
  },
  define: {
    __BUILD_COMMIT__: JSON.stringify(buildCommit),
    __BUILD_TIME__: JSON.stringify(buildTime),
    // 业务代码（fileUrl / webhook 地址）需要后端端口，避免再写字面量
    __BACKEND_PORT__: JSON.stringify(backendPort),
  },
  // 让 Vite 从仓库根目录加载 .env（与 Compose / dev-public.sh 共用同一份配置）
  envDir: PROJECT_ROOT,
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    },
    dedupe: ['react', 'react-dom']
  },
  build: {
    chunkSizeWarningLimit: 600,
    minify: 'esbuild',
    target: 'es2020',
    rollupOptions: {
      output: {
        // 保持默认 hoistTransitiveImports=true，让 Rollup 自动分析传递依赖
        // 关键修复：
        // 1) 所有 React/antd/路由作为单一「基础库」chunk 放在最前面
        // 2) 不强行将 AI 相关模块拆分为独立 chunk（避免循环依赖）
        // 3) 保持依赖图线性化：基础库 → UI 组件 → 业务模块
        manualChunks(id) {
          if (id.includes('node_modules/')) {
            // ============================================================
            // 拆分策略：基础框架按"是否首屏必需"分层
            // L1 核心（vendor-react-core）：react/react-dom/scheduler，无条件最先加载
            // L2 UI 框架（vendor-react-antd）：antd/rc-*/@ant-design/icons，与 antd 配套
            // L3 路由+状态（vendor-react-router）：react-router/zustand/clsx
            // L4 大型第三方：echarts/exceljs/antv/...
            // ============================================================

            // L1：React 核心（必须最先加载）
            if (id.includes('node_modules/react/')
                || id.includes('node_modules/react-dom/')
                || id.includes('node_modules/scheduler/')) {
              return 'vendor-react-core';
            }
            // L2：antd + 配套 rc-* + @ant-design/icons
            if (id.includes('node_modules/antd/')
                || id.includes('node_modules/@ant-design/icons/')
                || id.includes('node_modules/rc-')
                || id.includes('node_modules/@rc-component/')) {
              return 'vendor-react-antd';
            }
            // L3：路由 + 状态管理 + 工具
            if (id.includes('node_modules/react-router')
                || id.includes('node_modules/@remix-run/')
                || id.includes('node_modules/zustand/')
                || id.includes('node_modules/clsx/')) {
              return 'vendor-react-router';
            }
            // L4：大型第三方库（按需加载优化）
            // echarts 1.1M：拆分为 echarts-core + echarts-charts（按需加载）
            if (id.includes('echarts/core') || id.includes('zrender/')) return 'vendor-echarts-core';
            if (id.includes('echarts/charts') || id.includes('echarts/components')) return 'vendor-echarts-charts';
            if (id.includes('echarts/') || id.includes('echarts-for-react/')) return 'vendor-echarts';
            if (id.includes('exceljs/')) return 'vendor-exceljs';
            if (id.includes('@antv/') || id.includes('@ant-design/charts')) return 'vendor-antv';
            if (id.includes('dayjs/')) return 'vendor-dayjs';
            if (id.includes('axios/')) return 'vendor-axios';
            if (id.includes('@dnd-kit/')) return 'vendor-dndkit';
            if (id.includes('dompurify/')) return 'vendor-dompurify';
            if (id.includes('qrcode')) return 'vendor-qrcode';
            if (id.includes('react-virtuoso/')) return 'vendor-virtuoso';
            if (id.includes('jsbarcode/')) return 'vendor-jsbarcode';
            // xlsx 单独分包（Excel导出功能懒加载）
            if (id.includes('xlsx/')) return 'vendor-xlsx';
          }
        },
      },
    },
  },
  server: {
    // ================================================
    // 网络配置 (Cloud-Ready)
    // 自动适配本地开发与云端容器环境
    // ================================================
    // 双栈绑定：同时接受 IPv4/IPv6（macOS 的 localhost 会优先解析到 ::1，
    // 只绑 0.0.0.0 时浏览器可能连不上）
    host: '::',
    port: devServerPort,  // 开发端口（VITE_DEV_PORT 可覆盖）
    strictPort: false,
    watch: {
      usePolling: devWatchUsePolling,
    },
    headers: {
      // CSP: unsafe-eval 供 ECharts v6 / Three.js (new Function) 使用
      // unsafe-inline 供 Ant Design 内联样式使用
      'Content-Security-Policy':
        "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: http: https:; connect-src 'self' ws: wss: http: https:; font-src 'self' data: https://fonts.gstatic.com https://fonts.googleapis.com; worker-src blob: 'self'; media-src 'self' blob: http: https:;",
    },
    // HMR 配置：自动跟随客户端请求的 Host，同时支持 localhost 和内网 IP 访问
    // 注意：不要设置 host 字段，否则 Vite 会把 WebSocket 地址硬编码为固定 IP，
    // 导致内网 IP 访问时动态模块 import() 收到 text/html 而非 JS 文件
    hmr: {
      port: devHmrPort,
    },

    proxy: {
      '/api': {
        target: devProxyTarget,
        changeOrigin: true,
        rewrite: (path) => path
      },
      '/ws': {
        target: devProxyTarget,
        changeOrigin: true,
        ws: true,
      }
    }
  },
  preview: {
    headers: {
      'Cache-Control': 'no-store, max-age=0',
      Pragma: 'no-cache',
      Expires: '0'
    }
  }
  }
})
