// External webpack module helper_c7eb (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external"; no
// frontend/analysis/deobf/chunk-*.js defines it. Its definition lives in the entry bundles
// static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js (referenced by 原项目/views/index.html),
// which are not present under 原项目/static/js. No source file statically imports it; retained as a
// compatibility surface alongside utils/runtime/c7eb.js, which recovers the same regenerator runtime.
import runtime from "regenerator-runtime/runtime-module"
export default function regenerator() { return runtime }
