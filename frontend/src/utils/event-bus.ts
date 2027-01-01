import type { DynamicValue } from "@/types/dynamic";
type Handler = (...args: DynamicValue[]) => void;

class EventBus {
  private listeners = new Map<string, Set<Handler>>();

  $on(event: string, handler: Handler): void {
    if (!event || typeof handler !== "function") return;
    let set: DynamicValue = this.listeners.get(event);
    if (!set) {
      set = new Set();
      this.listeners.set(event, set);
    }
    set.add(handler);
  }

  $once(event: string, handler: Handler): void {
    const wrapper: Handler = (...args: DynamicValue[]) => {
      this.$off(event, wrapper);
      handler(...args);
    };
    this.$on(event, wrapper);
  }

  $off(event?: string, handler?: Handler): void {
    if (!event) {
      this.listeners.clear();
      return;
    }
    if (!handler) {
      this.listeners.delete(event);
      return;
    }
    this.listeners.get(event)?.delete(handler);
  }

  on(event: string, handler: Handler): void { this.$on(event, handler); }
  once(event: string, handler: Handler): void { this.$once(event, handler); }
  off(event?: string, handler?: Handler): void { this.$off(event, handler); }
  emit(event: string, ...args: DynamicValue[]): void { this.$emit(event, ...args); }

  $emit(event: string, ...args: DynamicValue[]): void {
    const set: DynamicValue = this.listeners.get(event);
    if (!set) return;
    for (const handler of [...set]) {
      try {
        handler(...args);
      } catch (err) {
        console.error("[EventBus]", event, err);
      }
    }
  }
}

export const eventBus: DynamicValue = new EventBus();
export default eventBus;