// 将根 dist/legacy 下保留的原项目编译产物（static/css、static/js）装配进前端构建输出，
// 保证 /static/css/** 与 /static/js/** 运行期路径可用；源码树不再存放这些产物。
const fs = require("fs")
const path = require("path")

const ROOT = path.resolve(__dirname, "..", "..")
const LEGACY_STATIC = path.join(ROOT, "dist/legacy/static")
const OUT_STATIC = path.join(ROOT, "dist/frontend/static")

function copyDir(src, dst) {
  if (!fs.existsSync(src)) return 0
  fs.mkdirSync(dst, { recursive: true })
  let count = 0
  for (const name of fs.readdirSync(src)) {
    if (name === ".DS_Store") continue
    const from = path.join(src, name)
    const to = path.join(dst, name)
    const st = fs.statSync(from)
    if (st.isDirectory()) count += copyDir(from, to)
    else {
      fs.copyFileSync(from, to)
      count++
    }
  }
  return count
}

for (const dir of ["css", "js"]) {
  const copied = copyDir(path.join(LEGACY_STATIC, dir), path.join(OUT_STATIC, dir))
  console.log(`[assemble-dist] static/${dir}: ${copied} files -> ${path.relative(ROOT, path.join(OUT_STATIC, dir))}`)
}
