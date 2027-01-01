import type { App } from "vue";
import { permissionDirective } from "./permission";
import { fullscreenDirective } from "./fullscreen";
import { dragModalDirective } from "./drag-modal";

export function installDirectives(app: App): void {
  app.directive("permission", permissionDirective);
  app.directive("auth", permissionDirective);
  app.directive("fullscreen", fullscreenDirective);
  app.directive("drag-modal", dragModalDirective);
}

export { permissionDirective, fullscreenDirective, dragModalDirective };
