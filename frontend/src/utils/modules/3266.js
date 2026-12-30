// External webpack module 3266 (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 3 source files (e.g. components/common/ProjectLayout.vue, constants/modules/028b.js, views/videoAlarms/index.vue); deleting it breaks the build.
export function a(message, locale) {
  if (!message) return "";
  if (typeof message === "string") return message;
  if (Array.isArray(message)) return message.join(" / ");
  if (typeof message === "object") return message[locale] || message.zh || message.en || message["zh-CN"] || message["en-US"] || Object.values(message)[0] || "";
  return String(message);
}
export function b(name, locale) { return a(name, locale); }
export default { a, b };
