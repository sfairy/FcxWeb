// vue-cli 构建配置：保留 /static/** 原资源路径，开发期代理全部原始 PascalCase 接口。
// 前端构建产物统一输出到仓库根 dist/frontend，源码树（src/public）不存放任何构建产物。
const path = require("path")

module.exports = {
  publicPath: "/",
  outputDir: "../dist/frontend",
  assetsDir: "assets",
  lintOnSave: false,
  productionSourceMap: false,
  devServer: {
    port: 8080,
    proxy: {
      "/static": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/login": { target: "http://127.0.0.1:8081", changeOrigin: true },
      "/routes": { target: "http://127.0.0.1:8081", changeOrigin: true }
    }
  },
  configureWebpack: {
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
        // 历史构建产物（原项目编译后的 chunk CSS）统一存放在根 dist/legacy，不进入源码树。
        "@legacy-styles": path.resolve(__dirname, "../dist/legacy/styles")
      }
    }
  }
}
