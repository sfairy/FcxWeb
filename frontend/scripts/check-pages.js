// 校验 ui_routes 契约中每个页面都有对应 Vue 组件，且页面不含空壳/占位标记。
const fs = require("fs")
const path = require("path")
const routes = JSON.parse(fs.readFileSync(path.join(__dirname, "../src/config/ui-routes.json"), "utf8"))
const FORBIDDEN = [/<recovered-page/i, /recovered-page-placeholder/i, /\bfield_\d+\b/, /反混淆元数据重建/]
let missing = 0
let placeholders = 0
let checked = 0
routes.forEach((r) => {
  // root 是布局壳路由（BasicLayout），不是独立页面组件。
  if (r.router === "root" && !r.chunk) return
  checked++
  const folder = r.router.charAt(0).toLowerCase() + r.router.slice(1)
  const p = path.join(__dirname, "../src/views", folder, "index.vue")
  if (!fs.existsSync(p)) {
    console.warn("missing view:", r.router, p)
    missing++
    return
  }
  const text = fs.readFileSync(p, "utf8")
  if (!/<template>[\s\S]*\S[\s\S]*<\/template>/.test(text)) {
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
