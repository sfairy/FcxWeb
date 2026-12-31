// Alarm notification aggregator recovered from original webpack module 4761.
// Layout (ProjectLayout) pushes real-time alarm cards with groupKey/messageTitle/record/
// resetMs/labels/onOpenDetail/notice; repeated alarms for the same groupKey are merged
// into one notification until the reset window elapses.
export class AlarmCardAggregator {
  constructor(notification) {
    this.notification = notification;
    this.pending = new Map();
    this.timers = new Map();
  }

  push(entry) {
    if (!entry || !entry.notice) return;
    const key = entry.groupKey || entry.messageTitle || "";
    const resetMs = Number(entry.resetMs) || 0;
    const existing = key ? this.pending.get(key) : null;
    const count = existing ? existing.count + 1 : 1;
    if (key) {
      this.pending.set(key, { entry, count });
      if (this.timers.has(key)) {
        clearTimeout(this.timers.get(key));
        this.timers.delete(key);
      }
      if (resetMs > 0) {
        const timer = setTimeout(() => {
          this.pending.delete(key);
          this.timers.delete(key);
        }, resetMs);
        this.timers.set(key, timer);
      }
    }
    const labels = entry.labels || {};
    let message = entry.notice.message;
    if (count > 1 && labels.mergedPrefix) {
      const prefix = String(labels.mergedPrefix);
      const suffix = String(labels.mergedSuffix || "");
      message = [entry.messageTitle || "", "(" + prefix + " " + count + " " + suffix + ")"].join(" ");
    }
    const config = Object.assign({}, entry.notice, {
      key: key || "alarm-card",
      class: [entry.notice.class, "fancy-notification"].filter(Boolean).join(" "),
      duration: resetMs > 0 ? Math.max(resetMs / 1000, 3) : 4.5,
      onClick: entry.onOpenDetail || entry.notice.onClick,
      message: message
    });
    if (!this.notification || typeof this.notification.open !== "function") return;
    this.notification.open(config);
  }

  add(level, message, key) {
    if (!message) return;
    this.push({
      groupKey: key,
      messageTitle: String(message),
      resetMs: 0,
      notice: { message: String(message), description: "" }
    });
  }

  remove(key) {
    this.pending.delete(key);
    const t = this.timers.get(key);
    if (t) clearTimeout(t);
    this.timers.delete(key);
  }

  clear() {
    this.timers.forEach((t) => clearTimeout(t));
    this.timers.clear();
    this.pending.clear();
  }

  destroy() {
    this.clear();
  }
}

export default AlarmCardAggregator;
