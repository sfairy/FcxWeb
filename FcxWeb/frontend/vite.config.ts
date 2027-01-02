import { statSync } from "node:fs";
import type { IncomingMessage } from "node:http";
import path from "node:path";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

const FRONTEND_ROOT = fileURLToPath(new URL(".", import.meta.url));
const PUBLIC_ROOT = path.resolve(FRONTEND_ROOT, "public");
const BACKEND_TARGET = (process.env.VITE_FCXWEB_API_TARGET || "http://127.0.0.1:8081").replace(/\/+$/, "");

interface ProxyRequestLike {
  url?: string;
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
}

/** 请求的是 public/ 下真实存在的静态文件时交给 Vite，避免误代理到后端。 */
function publicFileExists(pathname: string): boolean {
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return false;
  }
  if (!decoded.startsWith("/")) return false;
  const candidate = path.resolve(PUBLIC_ROOT, `.${decoded}`);
  if (candidate !== PUBLIC_ROOT && !candidate.startsWith(PUBLIC_ROOT + path.sep)) return false;
  try {
    return statSync(candidate).isFile();
  } catch {
    return false;
  }
}

/**
 * 开发代理分流：Vite 自身模块、public 静态文件、SPA 页面导航交给 Vite；
 * 其余请求（所有后端 API、后端动态 /static 资源、WebSocket 等）转发到 FcxWeb 后端。
 */
function shouldBypassProxy(req: ProxyRequestLike): string | undefined {
  const url = req.url || "/";
  const pathname = url.split("?")[0] || "/";
  const method = (req.method || "GET").toUpperCase();
  const accept = String(req.headers?.accept || "");
  if (
    pathname === "/" ||
    pathname === "/index.html" ||
    pathname === "/vite.config.ts" ||
    pathname.startsWith("/@") ||
    pathname.startsWith("/__vite") ||
    pathname.startsWith("/src/") ||
    pathname.startsWith("/node_modules/")
  ) {
    return url;
  }
  if (publicFileExists(pathname)) return url;
  // 浏览器直接访问前端路由（/login、/license、/dashboard 等）时让 Vite 返回 index.html；
  // axios 等 API 请求的 Accept 不是 text/html，会正常代理到后端。
  if (
    (method === "GET" || method === "HEAD") &&
    accept.includes("text/html") &&
    !pathname.startsWith("/static/")
  ) {
    return url;
  }
  return undefined;
}

/** 后端未就绪时返回可读的 503 JSON，而不是 Vite 的通用 500 错误页。 */
const proxyErrorHandling = {
  configure(proxy: any) {
    proxy.on("error", (_error: unknown, _req: unknown, res: unknown) => {
      const response = res as
        | {
            headersSent?: boolean;
            writeHead?: (status: number, headers: Record<string, string>) => void;
            end?: (body?: string) => void;
          }
        | null;
      if (
        !response ||
        response.headersSent ||
        typeof response.writeHead !== "function" ||
        typeof response.end !== "function"
      ) {
        return;
      }
      try {
        response.writeHead(503, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify({ code: 503, msg: "FcxWeb 后端暂未就绪，请稍后刷新重试" }));
      } catch {
        // 响应可能已关闭
      }
    });
  }
};

const backendProxy = {
  target: BACKEND_TARGET,
  // 保留浏览器原始 Host，使后端 Origin/Referer 同源校验与 Vite 开发端口一致。
  changeOrigin: false,
  bypass: (req: IncomingMessage) => shouldBypassProxy(req),
  ...proxyErrorHandling
};

const backendWsProxy = {
  target: BACKEND_TARGET,
  changeOrigin: false,
  ws: true,
  ...proxyErrorHandling
};

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "react-dom/client": fileURLToPath(new URL("./src/utils/reactDomClientShim.ts", import.meta.url))
    }
  },
  server: {
    port: 8082,
    strictPort: true,
    proxy: {
      // WebSocket 升级路由显式开启 ws；HMR 的 / 升级不经过代理，避免被劫持。
      "/ws/": backendWsProxy,
      "/gb28181/ws/": backendWsProxy,
      "/whepstream/": backendWsProxy,
      "/webrtcstream/": backendWsProxy,
      "/": backendProxy
    }
  },
  optimizeDeps: {
    include: ["vue", "vue-router", "pinia", "vue-i18n", "ant-design-vue", "dayjs", "echarts"]
  },
  build: {
    outDir: "../../dist/FcxWeb/frontend",
    emptyOutDir: true,
    assetsDir: "assets",
    chunkSizeWarningLimit: 5000,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (!id.includes("node_modules")) return undefined;
          if (/node_modules\/(?:@vue\/|vue\/|vue-router\/|pinia\/|vue-i18n\/)/.test(id)) return "vue";
          if (/node_modules\/(?:ant-design-vue\/|@ant-design\/)/.test(id)) return "antd";
          if (/node_modules\/(?:echarts\/|zrender\/)/.test(id)) return "charts";
          if (/node_modules\/three\//.test(id)) return "three";
          if (/node_modules\/@antv\/x6\//.test(id)) return "flow";
          if (/node_modules\/(?:xlsx\/|exceljs\/)/.test(id)) return "spreadsheet";
          if (/node_modules\/codemirror\//.test(id)) return "editor";
          if (/node_modules\/(?:flv\.js\/|hls\.js\/)/.test(id)) return "video";
          if (/node_modules\/cropperjs\//.test(id)) return "image";
          if (/node_modules\/amis\//.test(id)) return "amis";
          return undefined;
        }
      }
    }
  }
});
