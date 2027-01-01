import type { RouteRecordRaw } from "vue-router";

// Protocol domain routes: building.
export const children: RouteRecordRaw[] = [
{
      path: "/DeviceModel/OPCUAModel",
      name: "OPCUA设备",
      component: () => import("@/views/protocol/OpcuaModel.vue"),
      meta:     {
      "name": "OPCUAModel",
      "title": "OPCUA设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-45eff2f4"
      ]
    }
    },
{
      path: "/DeviceModel/OpcuaAdd",
      name: "添加OPCUA数据模型",
      component: () => import("@/views/protocol/OpcuaAdd.vue"),
      meta:     {
      "name": "OpcuaAdd",
      "title": "添加OPCUA数据模型",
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
        "chunk-0056d488"
      ]
    }
    },
{
      path: "/DeviceModel/OpcuaNodeid/:uid",
      name: "OPCUA Nodeid配置",
      component: () => import("@/views/protocol/OpcuaNodeid.vue"),
      meta:     {
      "name": "OpcuaNodeid",
      "title": "OPCUA Nodeid配置",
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
        "chunk-90d7de00",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/OpcuaDetail/:uid",
      name: "OPCUA模型详情",
      component: () => import("@/views/protocol/OpcuaDetail.vue"),
      meta:     {
      "name": "OpcuaDetail",
      "title": "OPCUA模型详情",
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
        "chunk-79d1e12c"
      ]
    }
    },
{
      path: "/DeviceModel/MqttModel",
      name: "MQTT设备",
      component: () => import("@/views/protocol/MqttModel.vue"),
      meta:     {
      "name": "MqttModel",
      "title": "MQTT设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-680d6813"
      ]
    }
    },
{
      path: "/DeviceModel/MqttAdd",
      name: "添加MQTT数据模型",
      component: () => import("@/views/protocol/MqttAdd.vue"),
      meta:     {
      "name": "MqttAdd",
      "title": "添加MQTT数据模型",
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
        "chunk-fbabfecc"
      ]
    }
    },
{
      path: "/DeviceModel/MqttNodeid/:uid",
      name: "MQTT配置",
      component: () => import("@/views/protocol/MqttNodeid.vue"),
      meta:     {
      "name": "MqttNodeid",
      "title": "MQTT配置",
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
        "chunk-fed404d8",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/MqttDetail/:uid",
      name: "MQTT模型详情",
      component: () => import("@/views/protocol/MqttDetail.vue"),
      meta:     {
      "name": "MqttDetail",
      "title": "MQTT模型详情",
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
        "chunk-3b168c95",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/IEC61850Model",
      name: "IEC61850设备",
      component: () => import("@/views/protocol/Iec61850Model.vue"),
      meta:     {
      "name": "IEC61850Model",
      "title": "IEC61850设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-564ed563"
      ]
    }
    },
{
      path: "/DeviceModel/IEC61850Add",
      name: "添加IEC61850数据模型",
      component: () => import("@/views/protocol/Iec61850Add.vue"),
      meta:     {
      "name": "IEC61850Add",
      "title": "添加IEC61850数据模型",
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
        "chunk-66e92962"
      ]
    }
    },
{
      path: "/DeviceModel/IEC61850Nodeid/:uid",
      name: "IEC61850 Nodeid配置",
      component: () => import("@/views/protocol/Iec61850Nodeid.vue"),
      meta:     {
      "name": "IEC61850Nodeid",
      "title": "IEC61850 Nodeid配置",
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
        "chunk-a9d70b8a",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/IEC61850Detail/:uid",
      name: "IEC61850模型详情",
      component: () => import("@/views/protocol/Iec61850Detail.vue"),
      meta:     {
      "name": "IEC61850Detail",
      "title": "IEC61850模型详情",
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
        "chunk-9d01ef58"
      ]
    }
    },
{
      path: "/DeviceModel/BACnetModel",
      name: "BACnet设备",
      component: () => import("@/views/protocol/BacnetModel.vue"),
      meta:     {
      "name": "BACnetModel",
      "title": "BACnet设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-bc524b0c"
      ]
    }
    },
{
      path: "/DeviceModel/BACnetAdd",
      name: "添加BACnet数据模型",
      component: () => import("@/views/protocol/BacnetAdd.vue"),
      meta:     {
      "name": "BACnetAdd",
      "title": "添加BACnet数据模型",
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
        "chunk-ea9124b2"
      ]
    }
    },
{
      path: "/DeviceModel/BACnetNodeid/:uid",
      name: "BACnet配置",
      component: () => import("@/views/protocol/BacnetNodeid.vue"),
      meta:     {
      "name": "BACnetNodeid",
      "title": "BACnet配置",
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
        "chunk-15da4430",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/BACnetDetail/:uid",
      name: "BACnet模型详情",
      component: () => import("@/views/protocol/BacnetDetail.vue"),
      meta:     {
      "name": "BACnetDetail",
      "title": "BACnet模型详情",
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
        "chunk-711dd816"
      ]
    }
    }
];
