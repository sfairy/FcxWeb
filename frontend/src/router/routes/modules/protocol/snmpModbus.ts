import type { RouteRecordRaw } from "vue-router";

// Protocol domain routes: snmpModbus.
export const children: RouteRecordRaw[] = [
{
      path: "/DeviceModel/SnmpModel",
      name: "SNMP设备",
      component: () => import("@/views/protocol/SnmpModel.vue"),
      meta:     {
      "name": "SnmpModel",
      "title": "SNMP设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-2f1178a7"
      ]
    }
    },
{
      path: "/DeviceModel/SnmpAdd",
      name: "添加SNMP数据模型",
      component: () => import("@/views/protocol/SnmpAdd.vue"),
      meta:     {
      "name": "SnmpAdd",
      "title": "添加SNMP数据模型",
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
        "chunk-5649a8d4"
      ]
    }
    },
{
      path: "/DeviceModel/SnmpDetail/:uid/:tab",
      name: "SNMP数据模型详情",
      component: () => import("@/views/protocol/SnmpDetail.vue"),
      meta:     {
      "name": "SnmpDetail",
      "title": "SNMP数据模型详情",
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
        "chunk-6cefdac7",
        "vendor"
      ]
    }
    },
{
      path: "/DeviceModel/ModbusModel",
      name: "Modbus设备",
      component: () => import("@/views/protocol/ModbusModel.vue"),
      meta:     {
      "name": "ModbusModel",
      "title": "Modbus设备",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-ecd906dc"
      ]
    }
    },
{
      path: "/DeviceModel/ModbusAdd",
      name: "添加modbus数据模型",
      component: () => import("@/views/protocol/ModbusAdd.vue"),
      meta:     {
      "name": "ModbusAdd",
      "title": "添加modbus数据模型",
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
        "chunk-e7c80df0"
      ]
    }
    },
{
      path: "/DeviceModel/ModbusDetail/:uid",
      name: "Modbus模型详情",
      component: () => import("@/views/protocol/ModbusDetail.vue"),
      meta:     {
      "name": "ModbusDetail",
      "title": "Modbus模型详情",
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
        "chunk-d230a7cc"
      ]
    }
    }
];
