// 将原项目 static 运行时素材同步到前端自有目录（复制，不使用软链），
// 保持前后端分离且不依赖原项目目录参与运行时。
// 原项目编译产物（static/css、static/js）已迁移为源码：
// - 页面样式分离到 frontend/src/styles/views/**/*.css，由视图 SFC 通过 <style src> 引用；
// - 全局样式为 frontend/src/styles/{vendor,app}.css；
// 因此这里只同步图片、字体、第三方静态库等原创素材，跳过 css/js 构建产物。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT: DynamicValue = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcRoot: DynamicValue = path.resolve(ROOT, "../原项目/static");
const publicStatic: DynamicValue = path.resolve(ROOT, "public/static");
const compiledDirs: DynamicValue = new Set(["css", "js"]);

if (!fs.existsSync(srcRoot)) {
  console.warn("[sync-static] source static directory not found, skipped:", srcRoot);
  process.exit(0);
}
fs.mkdirSync(publicStatic, { recursive: true });

for (const name of fs.readdirSync(srcRoot)) {
  if (name === ".DS_Store" || compiledDirs.has(name)) continue;
  const src: DynamicValue = path.join(srcRoot, name);
  const dst: DynamicValue = path.join(publicStatic, name);
  if (fs.existsSync(dst)) {
    const st: DynamicValue = fs.lstatSync(dst);
    if (st.isSymbolicLink()) fs.unlinkSync(dst);
    else if (st.isDirectory()) fs.rmSync(dst, { recursive: true, force: true });
  }
  fs.cpSync(src, dst, { recursive: true });
}
const retained: DynamicValue = path.join(srcRoot, "js", "opentype.min.js");
if (fs.existsSync(retained)) {
  fs.mkdirSync(path.join(publicStatic, "js"), { recursive: true });
  fs.cpSync(retained, path.join(publicStatic, "js", "opentype.min.js"));
}
console.log("[sync-static] public/static <-", path.join(srcRoot, "*"), "(excluding css, compiled js)");
