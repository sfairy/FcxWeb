import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    }
  },
  server: {
    port: 5567,
    proxy: {
      "/login": { target: "http://127.0.0.1:5566", changeOrigin: true },
      "/register": { target: "http://127.0.0.1:5566", changeOrigin: true },
      "/GetUserInfo": { target: "http://127.0.0.1:5566", changeOrigin: true },
      "/GetSystemAuthCode": { target: "http://127.0.0.1:5566", changeOrigin: true },
      "/AddSystemAuthCode": { target: "http://127.0.0.1:5566", changeOrigin: true },
      "/EditSystemAuthCode": { target: "http://127.0.0.1:5566", changeOrigin: true },
      "/DeleteSystemAuthCode": { target: "http://127.0.0.1:5566", changeOrigin: true },
      "/GetCompanyLicense": { target: "http://127.0.0.1:5566", changeOrigin: true },
      "/SaveCompanyLicense": { target: "http://127.0.0.1:5566", changeOrigin: true },
      "/UploadCompanyLicense": { target: "http://127.0.0.1:5566", changeOrigin: true },
      "/static/company/license.lic": { target: "http://127.0.0.1:5566", changeOrigin: true },
      "/healthz": { target: "http://127.0.0.1:5566", changeOrigin: true }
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
