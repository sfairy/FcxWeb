import type { App } from "vue";
import { installAntd } from "./antd";
import { installI18n } from "./i18n";
import { installPinia } from "./pinia";
import { installDirectives } from "@/directives";

export function installPlugins(app: App): void {
  installPinia(app);
  installI18n(app);
  installAntd(app);
  installDirectives(app);
}

export { installAntd, installI18n, installPinia, installDirectives };
