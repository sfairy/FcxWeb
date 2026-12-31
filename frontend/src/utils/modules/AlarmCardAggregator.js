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
    const entryKey = entry.groupKey || entry.messageTitle || "";
    const resetMs = Number(entry.resetMs) || 0;
    const existing = entryKey ? this.pending.get(entryKey) : null;
    const count = existing ? existing.count + 1 : 1;
    if (entryKey) {
      this.pending.set(entryKey, {
        entry,
        count
      });
      if (this.timers.has(entryKey)) {
        clearTimeout(this.timers.get(entryKey));
        this.timers.delete(entryKey);
      }
      if (resetMs > 0) {
        const timer = setTimeout(() => {
          this.pending.delete(entryKey);
          this.timers.delete(entryKey);
        }, resetMs);
        this.timers.set(entryKey, timer);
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
      key: entryKey || "alarm-card",
      class: [entry.notice.class, "fancy-notification"].filter(Boolean).join(" "),
      duration: resetMs > 0 ? Math.max(resetMs / 1000, 3) : 4.5,
      onClick: entry.onOpenDetail || entry.notice.onClick,
      message: message
    });
    if (!this.notification || typeof this.notification.open !== "function") return;
    this.notification.open(config);
  }
  add(level, message, entryKeySecondary) {
    if (!message) return;
    this.push({
      groupKey: entryKeySecondary,
      messageTitle: String(message),
      resetMs: 0,
      notice: {
        message: String(message),
        description: ""
      }
    });
  }
  remove(entryKeyTertiary) {
    this.pending.delete(entryKeyTertiary);
    const timerHandle = this.timers.get(entryKeyTertiary);
    if (timerHandle) clearTimeout(timerHandle);
    this.timers.delete(entryKeyTertiary);
  }
  clear() {
    this.timers.forEach(timerHandleSecondary => clearTimeout(timerHandleSecondary));
    this.timers.clear();
    this.pending.clear();
  }
  destroy() {
    this.clear();
  }
}
export default AlarmCardAggregator;
