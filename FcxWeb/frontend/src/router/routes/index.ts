import type { RouteRecordRaw } from "vue-router";
import BasicLayout from "@/layouts/BasicLayout.vue";
import { routes as authRoutes, children as authChildren } from "./modules/auth";
import { routes as flowRoutes, children as flowChildren } from "./modules/flow";
import { routes as opsRoutes, children as opsChildren } from "./modules/ops";
import { routes as deviceRoutes, children as deviceChildren } from "./modules/device";
import { routes as protocolRoutes, children as protocolChildren } from "./modules/protocol";
import { routes as reportingRoutes, children as reportingChildren } from "./modules/reporting";
import { routes as systemRoutes, children as systemChildren } from "./modules/system";
import { routes as videoRoutes, children as videoChildren } from "./modules/video";
import { routes as displayRoutes, children as displayChildren } from "./modules/display";
import { routes as aiRoutes, children as aiChildren } from "./modules/ai";
import { routes as errorRoutes } from "./modules/errors";

// Router table assembled from domain modules; route paths, names and meta are preserved verbatim.
export const routes: RouteRecordRaw[] = [
  ...authRoutes,
  ...flowRoutes,
  ...opsRoutes,
  ...deviceRoutes,
  ...protocolRoutes,
  ...reportingRoutes,
  ...systemRoutes,
  ...videoRoutes,
  ...displayRoutes,
  ...aiRoutes,
  {
    path: "/",
    component: BasicLayout,
    redirect: () => (typeof window !== "undefined" && window.innerWidth <= 768 ? "/loginPhone" : "/login"),
    children: [
      ...opsChildren,
      ...deviceChildren,
      ...protocolChildren,
      ...reportingChildren,
      ...systemChildren,
      ...videoChildren,
      ...displayChildren,
      ...flowChildren,
      ...aiChildren,
      ...authChildren,
    ]
  },
  ...errorRoutes
];
