// Alarm notification aggregator recovered from original webpack module 4761.
// Layout (ProjectLayout) pushes real-time alarm cards with groupKey/messageTitle/record/
// resetMs/labels/onOpenDetail/notice; repeated alarms for the same groupKey are merged
// into one notification until the reset window elapses.
import type { DynamicValue } from "@/types/dynamic";
export class AlarmCardAggregator {
  [fieldName: string]: DynamicValue;
  constructor(notification: DynamicValue) {
    this.notification = notification;
    this.pending = new Map();
    this.timers = new Map();
  }
  push(this: DynamicValue, entry?: DynamicValue) {
    if (!entry || !entry.notice) return;
    const entryKey: DynamicValue = entry.groupKey || entry.messageTitle || "";
    const resetMs: DynamicValue = Number(entry.resetMs) || 0;
    const existing: DynamicValue = entryKey ? this.pending.get(entryKey) : null;
    const count: DynamicValue = existing ? existing.count + 1 : 1;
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
        const timer: DynamicValue = setTimeout(() => {
          this.pending.delete(entryKey);
          this.timers.delete(entryKey);
        }, resetMs);
        this.timers.set(entryKey, timer);
      }
    }
    const labels: DynamicValue = entry.labels || {};
    let message: DynamicValue = entry.notice.message;
    if (count > 1 && labels.mergedPrefix) {
      const prefix: DynamicValue = String(labels.mergedPrefix);
      const suffix: DynamicValue = String(labels.mergedSuffix || "");
      message = [entry.messageTitle || "", "(" + prefix + " " + count + " " + suffix + ")"].join(" ");
    }
    const config: DynamicValue = Object.assign({}, entry.notice, {
      key: entryKey || "alarm-card",
      class: [entry.notice.class, "fancy-notification"].filter(Boolean).join(" "),
      duration: resetMs > 0 ? Math.max(resetMs / 1000, 3) : 4.5,
      onClick: entry.onOpenDetail || entry.notice.onClick,
      message: message
    });
    if (!this.notification || typeof this.notification.open !== "function") return;
    this.notification.open(config);
  }
  add(this: DynamicValue, level?: DynamicValue, message?: DynamicValue, entryKeySecondary?: DynamicValue) {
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
  remove(this: DynamicValue, entryKeyTertiary?: DynamicValue) {
    this.pending.delete(entryKeyTertiary);
    const timerHandle: DynamicValue = this.timers.get(entryKeyTertiary);
    if (timerHandle) clearTimeout(timerHandle);
    this.timers.delete(entryKeyTertiary);
  }
  clear(this: DynamicValue) {
    this.timers.forEach((timerHandleSecondary?: DynamicValue) => clearTimeout(timerHandleSecondary));
    this.timers.clear();
    this.pending.clear();
  }
  destroy(this: DynamicValue) {
    this.clear();
  }
}
export default AlarmCardAggregator;