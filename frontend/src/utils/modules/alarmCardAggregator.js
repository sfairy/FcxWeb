// Alarm notification aggregator (semantic replacement for webpack module 4761).
export class AlarmCardAggregator {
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
export default AlarmCardAggregator;
