import type { App } from "vue";
import Antd from "ant-design-vue";

export function installAntd(app: App): void {
  app.use(Antd);
}

export default installAntd;
