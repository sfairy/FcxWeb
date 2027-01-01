// Router routes for the flow domain.
import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
{
    path: "/FlowDesigner/:flowUuid",
    name: "FlowDesigner",
    component: () => import("@/views/ops/FlowManager.vue"),
    meta:   {
    "name": "FlowDesigner",
    "title": "FlowDesigner",
    "hidden": true,
    "authority": {
      "role": [
        "Admin",
        "Operator"
      ]
    },
    "chunks": [
      "chunk-2d2073e8",
      "chunk-bd36b926",
      "chunk-80ac4e9e",
      "vendor"
    ]
  }
  },
{
    path: "/FlowDesignerHelp",
    name: "FlowDesignerHelp",
    component: () => import("@/views/ops/FlowHelp.vue"),
    meta:   {
    "name": "FlowDesignerHelp",
    "title": "FlowDesignerHelp",
    "hidden": true,
    "authority": {
      "role": [
        "Admin",
        "Operator"
      ]
    },
    "chunks": [
      "chunk-2d2073e8",
      "chunk-bd36b926",
      "chunk-20ce3312",
      "vendor"
    ]
  }
  }
];

export const children: RouteRecordRaw[] = [
{
      path: "/FlowManager",
      name: "FlowManager",
      component: () => import("@/views/ops/FlowManager.vue"),
      meta:     {
      "name": "FlowManager",
      "title": "FlowManager",
      "parent": "root",
      "hidden": false,
      "icon": "branches",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-2d2073e8",
        "chunk-bd36b926",
        "chunk-80ac4e9e",
        "vendor"
      ]
    }
    },
{
      path: "/FlowHelp",
      name: "FlowHelp",
      component: () => import("@/views/ops/FlowHelp.vue"),
      meta:     {
      "name": "FlowHelp",
      "title": "FlowHelp",
      "parent": "root",
      "hidden": true,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-2d2073e8",
        "chunk-bd36b926",
        "chunk-20ce3312",
        "vendor"
      ]
    }
    },
{
      path: "/FcxWebScripts",
      name: "系统脚本",
      component: () => import("@/views/ops/FcxWebScripts.vue"),
      meta:     {
      "name": "FcxWebScripts",
      "title": "系统脚本",
      "parent": "root",
      "hidden": false,
      "icon": "code",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-7a570b72",
        "vendor"
      ]
    }
    },
{
      path: "/ScriptCompare",
      name: "比较脚本工作台",
      component: () => import("@/views/ops/FcxWebScripts.vue"),
      meta:     {
      "name": "ScriptCompare",
      "title": "比较脚本工作台",
      "parent": "root",
      "hidden": true,
      "icon": "diff",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-c3c89296"
      ]
    }
    }
];
