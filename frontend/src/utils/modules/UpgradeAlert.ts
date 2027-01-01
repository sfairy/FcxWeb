// any-boundary: restored decompiled module surface
// Upgrade confirmation dialog helper for the system upgrade page.
import { Modal } from "ant-design-vue";
export function fireUpgradeAlert(options?: any) {
  const opts: any = options || {};
  return Modal.confirm({
    title: opts.title || "",
    content: opts.text || "",
    okText: opts.confirmButtonText || "OK",
    cancelText: opts.cancelButtonText || "Cancel",
    onOk: function() {
      if (typeof opts.preConfirm === "function") return opts.preConfirm();
    }
  });
}
export default {
  fire: fireUpgradeAlert
};
