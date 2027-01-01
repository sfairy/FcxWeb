// Router routes for the ai domain.
import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
];

export const children: RouteRecordRaw[] = [
{
      path: "/AIGenerate",
      name: "智创中心",
      component: () => import("@/views/ai/AiGenerate.vue"),
      meta:     {
      "name": "AIGenerate",
      "title": "智创中心",
      "parent": "root",
      "hidden": false,
      "icon": "robot",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-2d2073e8",
        "chunk-4440e436",
        "vendor"
      ]
    }
    },
{
      path: "/Setting/AIConfig",
      name: "AI服务配置",
      component: () => import("@/views/ai/AiConfig.vue"),
      meta:     {
      "name": "AIConfig",
      "title": "AI服务配置",
      "parent": "Setting",
      "hidden": false,
      "chunks": [
        "chunk-0c748950"
      ]
    }
    }
];
