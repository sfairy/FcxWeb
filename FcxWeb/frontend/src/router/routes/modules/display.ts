// Router routes for the display domain.
import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
{
    path: "/UserDisplayList/:uuid",
    name: "普通用户应用列表",
    component: () => import("@/views/device/UserDisplayModelList.vue"),
    meta:   {
    "name": "UserDisplayList",
    "title": "普通用户应用列表",
    "hidden": true,
    "icon": "database",
    "chunks": [
      "chunk-455b4b7c",
      "chunk-6072226e"
    ]
  }
  },
{
    path: "/DisPlayEditor/:uid",
    name: "组态编辑",
    component: () => import("@/views/device/DisplayEditor.vue"),
    meta:   {
    "name": "DisPlayEditor",
    "title": "组态编辑",
    "hidden": true,
    "authority": {
      "role": [
        "Admin",
        "Operator"
      ]
    },
    "chunks": [
      "chunk-23184b51",
      "chunk-1d82d9c4",
      "chunk-72e8c9a2",
      "chunk-7bfa97bb",
      "vendor"
    ]
  }
  },
{
    path: "/AmisEditor/:uid",
    name: "页面编辑",
    component: () => import("@/views/device/AmisEditor.vue"),
    meta:   {
    "name": "AmisEditor",
    "title": "页面编辑",
    "hidden": true,
    "authority": {
      "role": [
        "Admin",
        "Operator"
      ]
    },
    "chunks": [
      "chunk-2d0cebcd"
    ]
  }
  },
{
    path: "/DisPlay3DEditor/:uid",
    name: "3D场景编辑",
    component: () => import("@/views/device/Display3DEditor.vue"),
    meta:   {
    "name": "DisPlay3DEditor",
    "title": "3D场景编辑",
    "hidden": true,
    "authority": {
      "role": [
        "Admin",
        "Operator"
      ]
    },
    "chunks": [
      "chunk-23184b51",
      "chunk-1d82d9c4",
      "chunk-72e8c9a2",
      "chunk-e65136da",
      "vendor"
    ]
  }
  },
{
    path: "/DisPlay3DPreview/:uid",
    name: "3D场景预览",
    component: () => import("@/views/device/Display3DPreview.vue"),
    meta:   {
    "name": "DisPlay3DPreview",
    "title": "3D场景预览",
    "hidden": true,
    "chunks": [
      "chunk-23184b51",
      "chunk-1d82d9c4",
      "chunk-72e8c9a2",
      "chunk-0984163c",
      "vendor"
    ]
  }
  },
{
    path: "/DisPlay3DLogin/:uid",
    name: "3D组态登录",
    component: () => import("@/views/device/Display3DPreview.vue"),
    meta:   {
    "name": "DisPlay3DLogin",
    "title": "3D组态登录",
    "hidden": true,
    "chunks": [
      "chunk-23184b51",
      "chunk-1d82d9c4",
      "chunk-72e8c9a2",
      "chunk-0984163c",
      "vendor"
    ]
  }
  },
{
    path: "/AppRun/:uid",
    name: "组态预览",
    component: () => import("@/views/device/UserDisplayModelList.vue"),
    meta:   {
    "name": "AppRun",
    "title": "组态预览",
    "hidden": true,
    "chunks": [
      "chunk-23184b51",
      "chunk-1d82d9c4",
      "chunk-72e8c9a2",
      "chunk-b717490e",
      "vendor"
    ]
  }
  },
{
    path: "/ShareApp/:uid/:token",
    name: "组态分享",
    component: () => import("@/views/device/ShareApp.vue"),
    meta:   {
    "name": "ShareApp",
    "title": "组态分享",
    "hidden": true,
    "chunks": [
      "chunk-23184b51",
      "chunk-1d82d9c4",
      "chunk-72e8c9a2",
      "chunk-4e184c9e",
      "vendor"
    ]
  }
  },
{
    path: "/Share3DApp/:uid/:token",
    name: "3D组态分享",
    component: () => import("@/views/device/Display3DPreview.vue"),
    meta:   {
    "name": "Share3DApp",
    "title": "3D组态分享",
    "hidden": true,
    "chunks": [
      "chunk-23184b51",
      "chunk-1d82d9c4",
      "chunk-72e8c9a2",
      "chunk-0984163c",
      "vendor"
    ]
  }
  },
{
    path: "/DisPlay3DRunApp/:uid",
    name: "3D场景预览",
    component: () => import("@/views/device/Display3DPreview.vue"),
    meta:   {
    "name": "DisPlay3DRunApp",
    "title": "3D场景预览",
    "hidden": true,
    "chunks": [
      "chunk-23184b51"
    ]
  }
  }
];

export const children: RouteRecordRaw[] = [
{
      path: "/Download",
      name: "ext_hidden_Download",
      component: () => import("@/views/reporting/Reporting.vue"),
      meta: {"name":"hidden_Download","title":"hidden_Download","parent":"root","hidden":true,"extension":true}
    }
];
