// 将原项目 static 素材同步到前端自有目录（复制，不使用软链），
// 保持前后端分离且不依赖原项目目录参与运行时。
// - 原项目编译产物（static/css、static/js）统一放入仓库根 dist/legacy/static/；
// - 其余静态素材（图片、字体、第三方静态库等）放入 frontend/public/static/。
const fs = require("fs")
const path = require("path")

const srcRoot = path.resolve(__dirname, "../../原项目/static")
const publicStatic = path.resolve(__dirname, "../public/static")
const legacyStatic = path.resolve(__dirname, "../../dist/legacy/static")
const legacyDirs = new Set(["css", "js"])

if (!fs.existsSync(srcRoot)) throw new Error("源静态素材目录不存在: " + srcRoot)
fs.mkdirSync(publicStatic, { recursive: true })
fs.mkdirSync(legacyStatic, { recursive: true })

for (const name of fs.readdirSync(srcRoot)) {
  if (name === ".DS_Store") continue
  const src = path.join(srcRoot, name)
  const targetDir = legacyDirs.has(name) ? legacyStatic : publicStatic
  const dst = path.join(targetDir, name)
  if (fs.existsSync(dst)) {
    const st = fs.lstatSync(dst)
    if (st.isSymbolicLink()) fs.unlinkSync(dst)
    else if (st.isDirectory()) fs.rmSync(dst, { recursive: true, force: true })
  }
  fs.cpSync(src, dst, { recursive: true })
}
console.log("[sync-static] public/static <-", path.join(srcRoot, "*"), "(excluding css, js)")
console.log("[sync-static] dist/legacy/static <-", path.join(srcRoot, "{css,js}"))
