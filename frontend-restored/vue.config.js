// vue-cli 构建配置。
// 后端 FcxServer.exe 直接托管 static/ 目录，前端构建产物需要输出到 static/ 下对应位置。
const path = require("path")

module.exports = {
  // 与后端静态路由保持一致，均部署在站点根路径
  publicPath: "/",
  outputDir: "../static/ISM",
  assetsDir: "assets",
  lintOnSave: false,
  productionSourceMap: false,
  devServer: {
    port: 8080,
    // 开发态把接口请求代理到本地 ISM 后端
    proxy: {
      "/v1": {
        target: "http://127.0.0.1:8081",
        changeOrigin: true
      }
    }
  },
  configureWebpack: {
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src")
      }
    }
  }
}