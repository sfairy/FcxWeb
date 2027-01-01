import type { RouteRecordRaw } from "vue-router";

// Protocol domain routes: meter.
export const children: RouteRecordRaw[] = [
{
      path: "/DeviceModel/DLT645Model",
      name: "DLT645设备",
      component: () => import("@/views/protocol/Dlt645Model.vue"),
      meta:     {
      "name": "DLT645Model",
      "title": "DLT645设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-a077461a"
      ]
    }
    },
{
      path: "/DeviceModel/DLT645ModelAdd",
      name: "添加DLT645数据模型",
      component: () => import("@/views/protocol/Dlt645ModelAdd.vue"),
      meta:     {
      "name": "DLT645ModelAdd",
      "title": "添加DLT645数据模型",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-39bd376d"
      ]
    }
    },
{
      path: "/DeviceModel/DLT645ModelData/:uid",
      name: "DLT645数据配置",
      component: () => import("@/views/protocol/Dlt645ModelData.vue"),
      meta:     {
      "name": "DLT645ModelData",
      "title": "DLT645数据配置",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-96e306ba"
      ]
    }
    },
{
      path: "/DeviceModel/DLT645ModelDetail/:uid",
      name: "DLT645模型详情",
      component: () => import("@/views/protocol/Dlt645ModelDetail.vue"),
      meta:     {
      "name": "DLT645ModelDetail",
      "title": "DLT645模型详情",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-a7235d20"
      ]
    }
    },
{
      path: "/DeviceModel/CJT188Model",
      name: "CJT188仪表",
      component: () => import("@/views/protocol/Cjt188Model.vue"),
      meta:     {
      "name": "CJT188Model",
      "title": "CJT188仪表",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-0fd68811"
      ]
    }
    },
{
      path: "/DeviceModel/CJT188ModelAdd",
      name: "添加CJT188数据模型",
      component: () => import("@/views/protocol/Cjt188ModelAdd.vue"),
      meta:     {
      "name": "CJT188ModelAdd",
      "title": "添加CJT188数据模型",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-147af5d8"
      ]
    }
    },
{
      path: "/DeviceModel/CJT188ModelData/:uid",
      name: "CJT188数据配置",
      component: () => import("@/views/protocol/Cjt188ModelData.vue"),
      meta:     {
      "name": "CJT188ModelData",
      "title": "CJT188数据配置",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-2fae5662"
      ]
    }
    },
{
      path: "/DeviceModel/CJT188ModelDetail/:uid",
      name: "CJT188模型详情",
      component: () => import("@/views/protocol/Cjt188ModelDetail.vue"),
      meta:     {
      "name": "CJT188ModelDetail",
      "title": "CJT188模型详情",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-16a6cfa0"
      ]
    }
    },
{
      path: "/DeviceModel/HJ212Model",
      name: "环保HJ212-2017",
      component: () => import("@/views/protocol/Hj212Model.vue"),
      meta:     {
      "name": "HJ212Model",
      "title": "环保HJ212-2017",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-0282ea8e"
      ]
    }
    },
{
      path: "/DeviceModel/HJ212Add",
      name: "添加环保数据模型",
      component: () => import("@/views/protocol/Hj212Add.vue"),
      meta:     {
      "name": "HJ212Add",
      "title": "添加环保数据模型",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-4a15451e"
      ]
    }
    },
{
      path: "/DeviceModel/HJ212Nodeid/:uid",
      name: "环保协议数据配置",
      component: () => import("@/views/protocol/Hj212Nodeid.vue"),
      meta:     {
      "name": "HJ212Nodeid",
      "title": "环保协议数据配置",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-247518ea",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/HJ212Detail/:uid",
      name: "环保模型详情",
      component: () => import("@/views/protocol/Hj212Detail.vue"),
      meta:     {
      "name": "HJ212Detail",
      "title": "环保模型详情",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-49ea1512"
      ]
    }
    },
{
      path: "/DeviceModel/SL651Model",
      name: "ext_SL651Model",
      component: () => import("@/views/protocol/Sl651Model.vue"),
      meta: {"name":"SL651Model","title":"SL651Model","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/DeviceModel/SL651ModelAdd",
      name: "ext_SL651ModelAdd",
      component: () => import("@/views/protocol/Sl651ModelAdd.vue"),
      meta: {"name":"SL651ModelAdd","title":"SL651ModelAdd","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/DeviceModel/SL651ModelData/:uid?",
      name: "ext_SL651ModelData",
      component: () => import("@/views/protocol/Sl651ModelData.vue"),
      meta: {"name":"SL651ModelData","title":"SL651ModelData","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/DeviceModel/SL651ModelDetail/:uid?",
      name: "ext_SL651ModelDetail",
      component: () => import("@/views/protocol/Sl651ModelDetail.vue"),
      meta: {"name":"SL651ModelDetail","title":"SL651ModelDetail","parent":"root","hidden":true,"extension":true}
    }
];
