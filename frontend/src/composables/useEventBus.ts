import { onBeforeUnmount } from "vue";
import { eventBus } from "@/utils/event-bus";

type Handler = (...args: unknown[]) => void;

export function useEventBus() {
  const active: Array<{ event: string; handler: Handler }> = [];

  function on(event: string, handler: Handler) {
    eventBus.$on(event, handler);
    active.push({ event, handler });
  }

  function off(event: string, handler?: Handler) {
    eventBus.$off(event, handler);
  }

  function emit(event: string, ...args: unknown[]) {
    eventBus.$emit(event, ...args);
  }

  onBeforeUnmount(() => {
    active.forEach(({ event, handler }) => eventBus.$off(event, handler));
  });

  return { bus: eventBus, on, off, emit };
}

export default useEventBus;
