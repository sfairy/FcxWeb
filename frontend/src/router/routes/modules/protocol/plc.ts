import type { RouteRecordRaw } from "vue-router";

// Protocol domain routes: plc.
export const children: RouteRecordRaw[] = [
{
      path: "/DeviceModel/SiemensS7Model",
      name: "西门子S7设备",
      component: () => import("@/views/protocol/SiemensS7Model.vue"),
      meta:     {
      "name": "SiemensS7Model",
      "title": "西门子S7设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-6f18a6cb"
      ]
    }
    },
{
      path: "/DeviceModel/SimS7Add",
      name: "添加S7模型",
      component: () => import("@/views/protocol/SimS7Add.vue"),
      meta:     {
      "name": "SimS7Add",
      "title": "添加S7模型",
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
        "chunk-50c1d684"
      ]
    }
    },
{
      path: "/DeviceModel/S7DataList/:uid",
      name: "S7数据配置",
      component: () => import("@/views/protocol/S7DataList.vue"),
      meta:     {
      "name": "S7DataList",
      "title": "S7数据配置",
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
        "chunk-cbfe987c",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/SimS7Detail/:uid",
      name: "S7模型详细",
      component: () => import("@/views/protocol/SimS7Detail.vue"),
      meta:     {
      "name": "SimS7Detail",
      "title": "S7模型详细",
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
        "chunk-08618c7d"
      ]
    }
    },
{
      path: "/DeviceModel/FinsModel",
      name: "欧姆龙FINS设备",
      component: () => import("@/views/protocol/FinsModel.vue"),
      meta:     {
      "name": "FinsModel",
      "title": "欧姆龙FINS设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "permission": "/DeviceModel/FinsModel",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-d1f5f36c",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/FinsModelAdd",
      name: "添加FINS模型",
      component: () => import("@/views/protocol/FinsModelAdd.vue"),
      meta:     {
      "name": "FinsModelAdd",
      "title": "添加FINS模型",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "permission": "/DeviceModel/FinsModel",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-85a4d0fe"
      ]
    }
    },
{
      path: "/DeviceModel/FinsModelData/:uid",
      name: "FINS点位配置",
      component: () => import("@/views/protocol/FinsModelData.vue"),
      meta:     {
      "name": "FinsModelData",
      "title": "FINS点位配置",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "permission": "/DeviceModel/FinsModel",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-aee62f38",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/FinsModelDetail/:uid",
      name: "FINS模型详情",
      component: () => import("@/views/protocol/FinsModelDetail.vue"),
      meta:     {
      "name": "FinsModelDetail",
      "title": "FINS模型详情",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "permission": "/DeviceModel/FinsModel",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-c5df8dae"
      ]
    }
    },
{
      path: "/DeviceModel/EthernetIPModel",
      name: "EtherNet/IP设备",
      component: () => import("@/views/protocol/EthernetIpModel.vue"),
      meta:     {
      "name": "EthernetIPModel",
      "title": "EtherNet/IP设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "permission": "/DeviceModel/EthernetIPModel",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-3d171b74",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/EthernetIPModelAdd",
      name: "添加EtherNet/IP模型",
      component: () => import("@/views/protocol/EthernetIpModelAdd.vue"),
      meta:     {
      "name": "EthernetIPModelAdd",
      "title": "添加EtherNet/IP模型",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "permission": "/DeviceModel/EthernetIPModel",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-7eb3b37b"
      ]
    }
    },
{
      path: "/DeviceModel/EthernetIPModelData/:uid",
      name: "EtherNet/IP点位配置",
      component: () => import("@/views/protocol/EthernetIpModelData.vue"),
      meta:     {
      "name": "EthernetIPModelData",
      "title": "EtherNet/IP点位配置",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "permission": "/DeviceModel/EthernetIPModel",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-4b40e5c7",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/EthernetIPModelDetail/:uid",
      name: "EtherNet/IP模型详情",
      component: () => import("@/views/protocol/EthernetIpModelDetail.vue"),
      meta:     {
      "name": "EthernetIPModelDetail",
      "title": "EtherNet/IP模型详情",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "permission": "/DeviceModel/EthernetIPModel",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-ae9c44ec"
      ]
    }
    },
{
      path: "/DeviceModel/COMLIModel",
      name: "ABB COMLI设备",
      component: () => import("@/views/protocol/ComliModel.vue"),
      meta:     {
      "name": "COMLIModel",
      "title": "ABB COMLI设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "permission": "/DeviceModel/COMLIModel",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-aee4c028"
      ]
    }
    },
{
      path: "/DeviceModel/COMLIModelAdd",
      name: "新增COMLI模型",
      component: () => import("@/views/protocol/ComliModelAdd.vue"),
      meta:     {
      "name": "COMLIModelAdd",
      "title": "新增COMLI模型",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "permission": "/DeviceModel/COMLIModel",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-52d7c5de"
      ]
    }
    },
{
      path: "/DeviceModel/COMLIModelData/:uid",
      name: "COMLI点位配置",
      component: () => import("@/views/protocol/ComliModelData.vue"),
      meta:     {
      "name": "COMLIModelData",
      "title": "COMLI点位配置",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "permission": "/DeviceModel/COMLIModel",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-21af628d",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/COMLIModelDetail/:uid",
      name: "COMLI模型详情",
      component: () => import("@/views/protocol/ComliModelDetail.vue"),
      meta:     {
      "name": "COMLIModelDetail",
      "title": "COMLI模型详情",
      "parent": "DeviceModel",
      "hidden": false,
      "invisible": true,
      "authority": {
        "permission": "/DeviceModel/COMLIModel",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-08048f9e"
      ]
    }
    },
{
      path: "/DeviceModel/IEC104Model",
      name: "IEC104设备",
      component: () => import("@/views/protocol/Iec104Model.vue"),
      meta:     {
      "name": "IEC104Model",
      "title": "IEC104设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-9688f356"
      ]
    }
    },
{
      path: "/DeviceModel/IEC104ModelAdd",
      name: "添加IEC104数据模型",
      component: () => import("@/views/protocol/Iec104ModelAdd.vue"),
      meta:     {
      "name": "IEC104ModelAdd",
      "title": "添加IEC104数据模型",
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
        "chunk-1a261b2e"
      ]
    }
    },
{
      path: "/DeviceModel/IEC104ModelData/:uid",
      name: "IEC104数据配置",
      component: () => import("@/views/protocol/Iec104ModelData.vue"),
      meta:     {
      "name": "IEC104ModelData",
      "title": "IEC104数据配置",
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
        "chunk-76621bd9"
      ]
    }
    },
{
      path: "/DeviceModel/IEC104ModelDetail/:uid",
      name: "IEC104模型详情",
      component: () => import("@/views/protocol/Iec104ModelDetail.vue"),
      meta:     {
      "name": "IEC104ModelDetail",
      "title": "IEC104模型详情",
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
        "chunk-8d2a6c4c"
      ]
    }
    }
];
