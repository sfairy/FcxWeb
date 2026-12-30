// vue-cli 构建配置：保留 /static/** 原资源路径，开发期代理全部原始 PascalCase 接口。
const path = require("path")

module.exports = {
  publicPath: "/",
  outputDir: "dist",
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
      alias: { "@": path.resolve(__dirname, "src") }
    }
  }
}
