// 将原项目 static 素材同步到前端自有 public/static（复制，不使用软链），
// 保持前后端分离且不依赖原项目目录参与运行时。
const fs = require("fs")
const path = require("path")
const src = path.resolve(__dirname, "../../原项目/static")
const dst = path.resolve(__dirname, "../public/static")
function ensure() {
  if (fs.existsSync(dst)) {
    const st = fs.lstatSync(dst)
    if (st.isSymbolicLink()) {
      fs.unlinkSync(dst)
      fs.mkdirSync(dst, { recursive: true })
    } else if (st.isDirectory()) {
      return
    }
  }
  if (!fs.existsSync(src)) throw new Error("源静态素材目录不存在: " + src)
  fs.cpSync(src, dst, { recursive: true })
  console.log("[sync-static]", dst, "<-", src)
}
ensure()
console.log("[sync-static] public/static ready")
