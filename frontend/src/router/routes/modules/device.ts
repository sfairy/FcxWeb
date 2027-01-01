// Router routes for the device domain.
import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
];

export const children: RouteRecordRaw[] = [
{
      path: "/DeviceLibraryConfig",
      name: "设备管理",
      component: () => import("@/views/device/DeviceLibraryConfig.vue"),
      meta:     {
      "name": "DeviceLibraryConfig",
      "title": "设备管理",
      "parent": "root",
      "hidden": false,
      "icon": "hdd",
      "authority": {
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      },
      "chunks": [
        "chunk-6e9e3598",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel",
      name: "数据模型",
      component: () => import("@/views/device/DeviceModel.vue"),
      meta:     {
      "name": "DeviceModel",
      "title": "数据模型",
      "parent": "root",
      "hidden": false,
      "icon": "dropbox",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      }
    }
    },
{
      path: "/DeviceModel/ModbusRegister/:uid",
      name: "Modbus寄存器配置",
      component: () => import("@/views/device/ModbusRegister.vue"),
      meta:     {
      "name": "ModbusRegister",
      "title": "Modbus寄存器配置",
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
        "chunk-526c571c",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/RestFulModel",
      name: "RESTFul设备",
      component: () => import("@/views/device/RestfulModel.vue"),
      meta:     {
      "name": "RestFulModel",
      "title": "RESTFul设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-46cc580c"
      ]
    }
    },
{
      path: "/DeviceModel/RestFulData/:uid",
      name: "RESTFul模型数据",
      component: () => import("@/views/device/RestfulData.vue"),
      meta:     {
      "name": "RestFulData",
      "title": "RESTFul模型数据",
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
        "chunk-5ec96e96"
      ]
    }
    },
{
      path: "/DeviceModel/VirtualDevice",
      name: "虚拟设备",
      component: () => import("@/views/device/VirtualDevice.vue"),
      meta:     {
      "name": "VirtualDevice",
      "title": "虚拟设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-363712c6"
      ]
    }
    },
{
      path: "/DeviceModel/VirtualDeviceData/:uid",
      name: "虚拟模型数据",
      component: () => import("@/views/device/VirtualDeviceData.vue"),
      meta:     {
      "name": "VirtualDeviceData",
      "title": "虚拟模型数据",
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
        "chunk-5b3be599",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/DeviceCustomData",
      name: "自定义数据",
      component: () => import("@/views/device/DeviceCustomData.vue"),
      meta:     {
      "name": "DeviceCustomData",
      "title": "自定义数据",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-a1452214",
        "chunk-c0c274ca",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/StaticDataAdd",
      name: "添加静态数据模型",
      component: () => import("@/views/device/StaticDataAdd.vue"),
      meta:     {
      "name": "StaticDataAdd",
      "title": "添加静态数据模型",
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
        "chunk-455b4b7c",
        "chunk-4b674b32"
      ]
    }
    },
{
      path: "/DeviceModel/StaticDataDetail/:uid",
      name: "静态数据模型详情",
      component: () => import("@/views/device/StaticDataDetail.vue"),
      meta:     {
      "name": "StaticDataDetail",
      "title": "静态数据模型详情",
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
        "chunk-455b4b7c",
        "chunk-65102b12"
      ]
    }
    },
{
      path: "/DigitalTwin",
      name: "数字孪生",
      component: () => import("@/views/device/DigitalTwin.vue"),
      meta:     {
      "name": "DigitalTwin",
      "title": "数字孪生",
      "parent": "root",
      "hidden": false,
      "icon": "appstore",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-529d74c6"
      ]
    }
    },
{
      path: "/DataPush",
      name: "数据接口",
      component: () => import("@/views/device/DataPush.vue"),
      meta:     {
      "name": "DataPush",
      "title": "数据接口",
      "parent": "root",
      "hidden": false,
      "icon": "radar-chart"
    }
    },
{
      path: "/DataPush/DataTemplete",
      name: "数据模版",
      component: () => import("@/views/device/DataTemplate.vue"),
      meta:     {
      "name": "DataTemplete",
      "title": "数据模版",
      "parent": "DataPush",
      "hidden": false,
      "icon": "file-text",
      "chunks": [
        "chunk-19ce8902",
        "vendor"
      ]
    }
    },
{
      path: "/DataPush/IEC104DataTemplete",
      name: "IEC104数据模版",
      component: () => import("@/views/device/Iec104DataTemplate.vue"),
      meta:     {
      "name": "IEC104DataTemplete",
      "title": "IEC104数据模版",
      "parent": "DataPush",
      "hidden": false,
      "icon": "file-text",
      "chunks": [
        "chunk-939d2f42"
      ]
    }
    },
{
      path: "/DataPush/IEC104TempleteData/:uid",
      name: "IEC104数据模版配置",
      component: () => import("@/views/device/Iec104TemplateData.vue"),
      meta:     {
      "name": "IEC104TempleteData",
      "title": "IEC104数据模版配置",
      "parent": "DataPush",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-a1452214",
        "chunk-36e501b6",
        "vendor"
      ]
    }
    },
{
      path: "/DataPush/ModbusDataTemplete",
      name: "Modbus 数据模版",
      component: () => import("@/views/device/ModbusDataTemplate.vue"),
      meta:     {
      "name": "ModbusDataTemplete",
      "title": "Modbus 数据模版",
      "parent": "DataPush",
      "hidden": false,
      "icon": "file-text",
      "chunks": [
        "chunk-f5ca547c"
      ]
    }
    },
{
      path: "/DataPush/ModbusTempleteData/:uid",
      name: "Modbus 数据模版配置",
      component: () => import("@/views/device/ModbusTemplateData.vue"),
      meta:     {
      "name": "ModbusTempleteData",
      "title": "Modbus 数据模版配置",
      "parent": "DataPush",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-a1452214",
        "chunk-1e9bb029",
        "vendor"
      ]
    }
    },
{
      path: "/DataRecipe",
      name: "ext_DataRecipe",
      component: () => import("@/views/device/DataRecipe.vue"),
      meta: {"name":"DataRecipe","title":"DataRecipe","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/Publish",
      name: "ext_hidden_Publish",
      component: () => import("@/views/device/DataRecipe.vue"),
      meta: {"name":"hidden_Publish","title":"hidden_Publish","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/PublishedVersion",
      name: "ext_hidden_PublishedVersion",
      component: () => import("@/views/device/DataRecipe.vue"),
      meta: {"name":"hidden_PublishedVersion","title":"hidden_PublishedVersion","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/Retry",
      name: "ext_hidden_Retry",
      component: () => import("@/views/device/DataRecipe.vue"),
      meta: {"name":"hidden_Retry","title":"hidden_Retry","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/Run",
      name: "ext_hidden_Run",
      component: () => import("@/views/device/DataRecipe.vue"),
      meta: {"name":"hidden_Run","title":"hidden_Run","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/Versions",
      name: "ext_hidden_Versions",
      component: () => import("@/views/device/DataRecipe.vue"),
      meta: {"name":"hidden_Versions","title":"hidden_Versions","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/project",
      name: "ext_hidden_project",
      component: () => import("@/views/system/Project.vue"),
      meta: {"name":"hidden_project","title":"hidden_project","parent":"root","hidden":true,"extension":true}
    }
];
