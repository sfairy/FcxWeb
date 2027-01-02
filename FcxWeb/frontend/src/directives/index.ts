import type { App } from "vue";
import { permissionDirective } from "./permission";
import { fullscreenDirective } from "./fullscreen";
import { dragModalDirective } from "./drag-modal";
import { antRefDirective } from "./ant-ref";

export function installDirectives(app: App): void {
  app.directive("permission", permissionDirective);
  app.directive("auth", permissionDirective);
  app.directive("fullscreen", fullscreenDirective);
  app.directive("drag-modal", dragModalDirective);
  app.directive("ant-ref", antRefDirective);
}

export { permissionDirective, fullscreenDirective, dragModalDirective, antRefDirective };
