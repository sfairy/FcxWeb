import type { Directive } from "vue";

interface DragState {
  dragging: boolean;
  startX: number;
  startY: number;
  left: number;
  top: number;
  target: HTMLElement | null;
}

interface DraggableElement extends HTMLElement {
  __fcxwebDragCleanup?: () => void;
}

function makeDraggable(el: DraggableElement) {
  const state: DragState = {
    dragging: false,
    startX: 0,
    startY: 0,
    left: 0,
    top: 0,
    target: null
  };

  const onMouseDown = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const header = target?.closest(".ant-modal-header, .ant-drawer-header") as HTMLElement | null;
    const container = el.closest(".ant-modal-content, .ant-modal, .ant-drawer-content-wrapper") as HTMLElement | null;
    if (!header || !container) return;
    if ((event.target as HTMLElement).closest(".ant-modal-close, .ant-drawer-close, button")) return;
    state.dragging = true;
    state.target = container;
    state.startX = event.clientX;
    state.startY = event.clientY;
    const rect = container.getBoundingClientRect();
    state.left = rect.left;
    state.top = rect.top;
    container.style.position = "fixed";
    container.style.left = rect.left + "px";
    container.style.top = rect.top + "px";
    container.style.margin = "0";
    event.preventDefault();
  };

  const onMouseMove = (event: MouseEvent) => {
    if (!state.dragging || !state.target) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    state.target.style.left = state.left + dx + "px";
    state.target.style.top = state.top + dy + "px";
  };

  const onMouseUp = () => {
    state.dragging = false;
    state.target = null;
  };

  document.addEventListener("mousedown", onMouseDown);
  document.addEventListener("mousemove", onMouseMove);
  document.addEventListener("mouseup", onMouseUp);

  el.__fcxwebDragCleanup = () => {
    document.removeEventListener("mousedown", onMouseDown);
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
  };
}

export const dragModalDirective: Directive = {
  mounted(el) {
    makeDraggable(el as DraggableElement);
  },
  unmounted(el) {
    (el as DraggableElement).__fcxwebDragCleanup?.();
  }
};

export default dragModalDirective;
