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
      if (!req) return callback()
      const explicit = {
        "@univerjs/icons-svg": "node_modules/@univerjs/icons-svg/dist/canvas.js",
        "@wendellhu/redi/react-bindings": "node_modules/@wendellhu/redi/dist/esm/react-bindings/index.js"
      }
      if (explicit[req]) {
        const explicitFile = path.resolve(__dirname, explicit[req])
        if (fs.existsSync(explicitFile)) {
          return resolver.doResolve(
            target,
            Object.assign({}, request, { request: explicitFile }),
            "exports subpath " + req,
            resolveContext,
            callback
          )
        }
      }
      if (req.indexOf("@radix-ui/utils/") === 0) {
        const radixSub = req.slice("@radix-ui/utils/".length)
        const radixDir = path.resolve(__dirname, "node_modules", "@radix-ui", "utils", "dist")
        const radixCandidates = radixSub === "is-development"
          ? [path.join(radixDir, "conditional", "is-development.false.js")]
          : [path.join(radixDir, radixSub + ".js"), path.join(radixDir, radixSub, "index.js")]
        for (let i = 0; i < radixCandidates.length; i++) {
          if (fs.existsSync(radixCandidates[i])) {
            return resolver.doResolve(
              target,
              Object.assign({}, request, { request: radixCandidates[i] }),
              "radix utils subpath " + req,
              resolveContext,
              callback
            )
          }
        }
        return callback()
      }
      if (req.indexOf("@univerjs/") !== 0) return callback()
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
      entry: "src/Main.ts"
    }
  },
  publicPath: "/",
  outputDir: "../dist/frontend",
  assetsDir: "assets",
  lintOnSave: false,
  productionSourceMap: false,
  transpileDependencies: [
    "@univerjs/",
    "@radix-ui/",
    "@floating-ui/",
    "@wendellhu/",
    "class-variance-authority/",
    "lodash-es/",
    "rxjs/",
    "decimal.js/",
    "franc-min/",
    "kdbush/",
    "ot-json1/"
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
      alias: {
        "@": path.resolve(__dirname, "src"),
        "react-dom/client": path.resolve(__dirname, "src/utils/modules/ReactDomClientShim.ts")
      },
      plugins: [univerSubpathResolver]
    }
  }
}
