import type { App } from "vue";
import { createPinia } from "pinia";

export const pinia: DynamicValue = createPinia();

export function installPinia(app: App): void {
  app.use(pinia);
}

export default installPinia;
