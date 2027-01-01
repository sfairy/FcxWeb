import type { RouteRecordRaw } from "vue-router";

// Protocol domain routes: other.
export const children: RouteRecordRaw[] = [
{
      path: "/DataPush/DataInterface",
      name: "接口管理",
      component: () => import("@/views/protocol/DataInterface.vue"),
      meta:     {
      "name": "DataInterface",
      "title": "接口管理",
      "parent": "DataPush",
      "hidden": false,
      "icon": "hdd",
      "chunks": [
        "chunk-bb19547e"
      ]
    }
    },
{
      path: "/Network",
      name: "网络中心",
      component: () => import("@/views/protocol/Network.vue"),
      meta:     {
      "name": "Network",
      "title": "网络中心",
      "parent": "root",
      "hidden": false,
      "icon": "global"
    }
    },
{
      path: "/Network/FcxWebNetwork",
      name: "组网",
      component: () => import("@/views/protocol/FcxWebNetwork.vue"),
      meta:     {
      "name": "FcxWebNetwork",
      "title": "组网",
      "parent": "Network",
      "hidden": false,
      "icon": "slack",
      "chunks": [
        "chunk-f1128904"
      ]
    }
    },
{
      path: "/VideoManager/GB28181Server",
      name: "ext_GB28181Server",
      component: () => import("@/views/protocol/Gb28181Server.vue"),
      meta: {"name":"GB28181Server","title":"GB28181Server","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/VideoManager/GB28181Device",
      name: "ext_GB28181Device",
      component: () => import("@/views/device/Gb28181Device.vue"),
      meta: {"name":"GB28181Device","title":"GB28181Device","parent":"root","hidden":true,"extension":true}
    }
];
