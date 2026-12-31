// vue-cli 构建配置：保留 /static/** 原资源路径，开发期代理全部原始 PascalCase 接口。
// 前端构建产物统一输出到仓库根 dist/frontend，源码树（src/public）不存放任何构建产物。
const fs = require("fs")
const path = require("path")

// webpack 4 does not understand package.json "exports"; resolve Univer's modern
// subpath imports (facade, locale, worker) to their compiled ESM files.
const univerSubpathResolver = {
  apply(resolver) {
    const target = resolver.ensureHook("resolve")
    resolver.getHook("described-resolve").tapAsync("UniverSubpathResolver", (request, resolveContext, callback) => {
      const req = request && request.request
      if (!req || req.indexOf("@univerjs/") !== 0) return callback()
      const parts = req.split("/")
      if (parts.length < 3) return callback()
      const pkgDir = path.resolve(__dirname, "node_modules", parts[0], parts[1])
      if (!fs.existsSync(pkgDir)) return callback()
      const sub = parts.slice(2).join("/")
      const candidates = [
        path.join(pkgDir, "lib", "es", sub + ".js"),
        path.join(pkgDir, "lib", "es", sub, "index.js")
      ]
      for (let i = 0; i < candidates.length; i++) {
        if (fs.existsSync(candidates[i])) {
          return resolver.doResolve(
            target,
            Object.assign({}, request, { request: candidates[i] }),
            "univer subpath " + req,
            resolveContext,
            callback
          )
        }
      }
      return callback()
    })
  }
}

module.exports = {
  pages: {
    index: {
      entry: "src/Main.js"
    }
  },
  publicPath: "/",
  outputDir: "../dist/frontend",
  assetsDir: "assets",
  lintOnSave: false,
  productionSourceMap: false,
  transpileDependencies: [
    "node_modules/@univerjs/",
    "node_modules/@radix-ui/",
    "node_modules/@floating-ui/",
    "node_modules/@wendellhu/",
    "node_modules/class-variance-authority/",
    "node_modules/lodash-es/",
    "node_modules/rxjs/",
    "node_modules/decimal.js/",
    "node_modules/franc-min/",
    "node_modules/kdbush/",
    "node_modules/ot-json1/"
  ],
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
      alias: { "@": path.resolve(__dirname, "src") },
      plugins: [univerSubpathResolver]
    }
  }
}
