import type { App } from "vue";
import { i18n } from "@/locales";

export function installI18n(app: App): void {
  app.use(i18n);
}

export { i18n };
export default installI18n;
