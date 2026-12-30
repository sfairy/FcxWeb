// Minimal SPA static server for Playwright route smoke tests.
// Serves built dist/frontend (assets + /static) and falls back to index.html for history routes.
const http = require("http")
const fs = require("fs")
const path = require("path")

const root = path.resolve(__dirname, "../../dist/frontend")
const port = Number(process.env.PORT || 4173)
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".eot": "application/vnd.ms-fontobject",
  ".wasm": "application/wasm",
  ".gz": "application/gzip"
}

http
  .createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || "/").split("?")[0])
    let filePath = path.join(root, urlPath)
    if (!filePath.startsWith(root)) {
      res.writeHead(403)
      return res.end("forbidden")
    }
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html")
    }
    if (!fs.existsSync(filePath)) {
      // Serve .gz siblings transparently for original static assets if requested without gzip suffix.
      if (fs.existsSync(filePath + ".gz")) filePath = filePath + ".gz"
    }
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).replace(/\.gz$/, "")
      res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" })
      return fs.createReadStream(filePath).pipe(res)
    }
    // SPA history fallback for non-asset paths.
    if (urlPath.startsWith("/assets/") || urlPath.startsWith("/static/") || urlPath.startsWith("/css/") || urlPath.startsWith("/js/")) {
      res.writeHead(404)
      return res.end("not found")
    }
    const index = path.join(root, "index.html")
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" })
    fs.createReadStream(index).pipe(res)
  })
  .listen(port, "127.0.0.1", () => {
    console.log(`static server listening on http://127.0.0.1:${port}`)
  })
