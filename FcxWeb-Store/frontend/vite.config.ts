import { statSync } from "node:fs";
import type { IncomingMessage } from "node:http";
import path from "node:path";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

const FRONTEND_ROOT = fileURLToPath(new URL(".", import.meta.url));
const PUBLIC_ROOT = path.resolve(FRONTEND_ROOT, "public");
const BACKEND_TARGET = (process.env.VITE_FCXWEB_STORE_API_TARGET || "http://127.0.0.1:5566").replace(/\/+$/, "");

interface ProxyRequestLike {
  url?: string;
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
}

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

/** 开发代理分流：Vite 自身模块、public 静态文件、SPA 页面导航交给 Vite，其余转发到授权商店后端。 */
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
  if (
    (method === "GET" || method === "HEAD") &&
    accept.includes("text/html") &&
    !pathname.startsWith("/static/")
  ) {
    return url;
  }
  return undefined;
}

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
        response.end(JSON.stringify({ code: 503, msg: "授权商店后端暂未就绪，请稍后刷新重试" }));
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

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    }
  },
  server: {
    port: 5567,
    strictPort: true,
    proxy: {
      "/": backendProxy
    }
  },
  optimizeDeps: {
    include: ["vue", "vue-router", "pinia", "ant-design-vue", "dayjs"]
  },
  build: {
    outDir: "../../dist/FcxWeb-Store/frontend",
    emptyOutDir: true,
    assetsDir: "assets",
    chunkSizeWarningLimit: 2000
  }
});
