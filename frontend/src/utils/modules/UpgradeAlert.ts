// Upgrade confirmation dialog helper for the system upgrade page.
import type { DynamicValue } from "@/types/dynamic";
import { Modal } from "ant-design-vue";
export function fireUpgradeAlert(options?: DynamicValue) {
  const opts: DynamicValue = options || {};
  return Modal.confirm({
    title: opts.title || "",
    content: opts.text || "",
    okText: opts.confirmButtonText || "OK",
    cancelText: opts.cancelButtonText || "Cancel",
    onOk: function () {
      if (typeof opts.preConfirm === "function") return opts.preConfirm();
    }
  });
}
export default {
  fire: fireUpgradeAlert
};