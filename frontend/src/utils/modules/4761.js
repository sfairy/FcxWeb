// External webpack module 4761 (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 2 source files (e.g. components/common/ProjectLayout.vue, constants/modules/028b.js); deleting it breaks the build.
export class a {
  constructor(notification) {
    this.notification = notification;
    this.pending = new Map();
    this.timers = new Map();
  }
  add(level, message, key) {
    if (!message) return;
    const id = key || message;
    if (this.pending.has(id)) return;
    this.pending.set(id, { level, message });
    const timer = setTimeout(() => {
      this.pending.delete(id);
      this.timers.delete(id);
      if (this.notification && typeof this.notification[level || "info"] === "function") {
        this.notification[level || "info"]({ message: String(message), key: id });
      }
    }, 0);
    this.timers.set(id, timer);
  }
  remove(key) { this.pending.delete(key); const t = this.timers.get(key); if (t) clearTimeout(t); this.timers.delete(key); }
  clear() { this.timers.forEach(t => clearTimeout(t)); this.timers.clear(); this.pending.clear(); }
  destroy() { this.clear(); }
}
export default a;
