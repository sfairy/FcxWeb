import type { App } from "vue";
import Antd from "ant-design-vue";
import AButtonCompat from "@/components/base/AButtonCompat";

export function installAntd(app: App): void {
  app.use(Antd);
  app.component("AButton", AButtonCompat);
  app.component("a-button", AButtonCompat);
}

export default installAntd;
