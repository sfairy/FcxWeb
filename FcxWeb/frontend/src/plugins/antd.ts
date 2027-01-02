import type { App } from "vue";
import Antd from "ant-design-vue";
import AButtonCompat from "@/components/base/AButtonCompat";

export function installAntd(app: App): void {
  app.use(Antd);
  // ant-design-vue 全局安装时已注册 AButton；先移除再替换为兼容版本，
  // 避免在同一 app 上重复 app.component 触发 Vue 的重复注册警告。
  delete app._context.components.AButton;
  app.component("AButton", AButtonCompat);
}

export default installAntd;
