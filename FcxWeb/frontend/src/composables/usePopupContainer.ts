import { ref } from "vue";

export function usePopupContainer() {
  const container: DynamicValue = ref<HTMLDivElement | null>(null);

  function getUnscaledPopupContainer(parentNode?: HTMLElement): HTMLElement | null {
    if (typeof document === "undefined" || !document.body) {
      return parentNode?.parentNode instanceof HTMLElement ? parentNode.parentNode : null;
    }
    if (container.value && document.body.contains(container.value)) {
      return container.value;
    }
    const div: DynamicValue = document.createElement("div");
    div.className = "fcxweb-unscaled-popup-container";
    div.style.position = "absolute";
    div.style.left = "0";
    div.style.top = "0";
    div.style.width = "100%";
    div.style.height = "0";
    div.style.overflow = "visible";
    document.body.appendChild(div);
    container.value = div;
    return div;
  }

  function syncUnscaledPopupTheme() {
    if (!container.value) return;
    const styles: DynamicValue = window.getComputedStyle(document.documentElement);
    const vars: DynamicValue = [
      "--primary-color",
      "--border-radius-base",
      "--font-size-base",
      "--text-color",
      "--background-color-base"
    ];
    vars.forEach((name?: DynamicValue) => {
      const value: DynamicValue = styles.getPropertyValue(name);
      if (value) container.value?.style.setProperty(name, value);
    });
  }

  function removeUnscaledPopupContainer() {
    if (container.value && container.value.parentNode) {
      container.value.parentNode.removeChild(container.value);
    }
    container.value = null;
  }

  return {
    fcxwebUnscaledPopupContainer: container,
    getUnscaledPopupContainer,
    syncUnscaledPopupTheme,
    removeUnscaledPopupContainer
  };
}

export default usePopupContainer;
