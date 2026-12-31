// 校验 ui_routes 契约中每个页面都有对应 Vue 组件，且页面不含空壳/占位标记。
const fs = require("fs")
const path = require("path")
const routes = JSON.parse(fs.readFileSync(path.join(__dirname, "../src/config/ui-routes.json"), "utf8"))
const FORBIDDEN = [/<recovered-page/i, /recovered-page-placeholder/i, /\bfield_\d+\b/, /反混淆元数据重建/]
// 路由名到语义化视图目录的解析：路由名保持不变，视图目录统一为 lowerCamelCase（去缩写大写/修正拼写）。
const VIEW_ROOT = path.join(__dirname, "../src/views")
const canonicalViewKey = (value) => String(value || "").replace(/Templete/g, "Template").toLowerCase()
// 视图按业务域分子目录后仍靠 basename 归一化索引；返回相对 VIEW_ROOT 的路径。
function walkViewFiles(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walkViewFiles(abs))
    else if (entry.isFile() && entry.name.endsWith(".vue")) out.push(path.relative(VIEW_ROOT, abs))
  }
  return out
}
const viewFileByKey = new Map(
  walkViewFiles(VIEW_ROOT)
    .map((rel) => [canonicalViewKey(rel.replace(/\.vue$/, "").split("/").pop()), rel])
)
// Canonical route -> view aliases verified by the route/component ledger.
// 别名目标同样走 basename 索引，视图分子目录后仍可解析。
const dbManagerTarget = viewFileByKey.get(canonicalViewKey("database"))
if (dbManagerTarget) viewFileByKey.set(canonicalViewKey("DbManager"), dbManagerTarget)
function resolveViewFile(router) {
  const file = viewFileByKey.get(canonicalViewKey(router))
  if (!file) throw new Error(`No semantic view file for route: ${router}`)
  return file
}
let missing = 0
let placeholders = 0
let checked = 0
routes.forEach((r) => {
  // root 是布局壳路由（BasicLayout），不是独立页面组件。
  if (r.router === "root" && !r.chunk) return
  checked++
  const file = resolveViewFile(r.router)
  const p = path.join(VIEW_ROOT, file)
  if (!fs.existsSync(p)) {
    console.warn("missing view:", r.router, p)
    missing++
    return
  }
  const text = fs.readFileSync(p, "utf8")
  const templateMatch = text.match(/<template>([\s\S]*?)<\/template>/)
  if (!templateMatch || !templateMatch[1].trim()) {
    console.warn("empty template:", r.router, p)
    placeholders++
  }
  for (const re of FORBIDDEN) {
    if (re.test(text)) {
      console.warn("placeholder marker:", r.router, re)
      placeholders++
    }
  }
})
console.log(`[check-pages] total=${routes.length} checked=${checked} missing=${missing} placeholders=${placeholders}`)
process.exit(missing || placeholders ? 1 : 0)
