// ESM-compatible React 18 createRoot shim for legacy libraries (Univer/amis) that
// import "react-dom/client" and may call createRoot/unmount.
import ReactDOM from "react-dom";
import type { DynamicValue } from "@/types/dynamic";

export function createRoot(container: DynamicValue) {
  return {
    render(element: DynamicValue) {
      (ReactDOM as DynamicValue).render(element, container);
    },
    unmount() {
      (ReactDOM as DynamicValue).unmountComponentAtNode(container);
    }
  };
}
