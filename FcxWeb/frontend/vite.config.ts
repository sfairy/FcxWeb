import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "react-dom/client": fileURLToPath(new URL("./src/utils/reactDomClientShim.ts", import.meta.url))
    }
  },
  server: {
    port: 8080,
    proxy: {
      "/static": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/login": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/routes": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/GetPhysicalIDCheck": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/WitePhysicalID": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/GetAuthLicenseInfo": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/AuthUpload": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/GetSystemParams": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/GetSystemParamsList": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/checkLicense": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/saveLicense": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/healthz": { target: "http://127.0.0.1:8081", changeOrigin: true }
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
