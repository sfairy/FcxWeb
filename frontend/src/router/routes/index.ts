import type { RouteRecordRaw } from "vue-router";
import BasicLayout from "@/layouts/BasicLayout.vue";

export const routes: RouteRecordRaw[] = [
  {
    path: "/license",
    name: "license",
    component: () => import("@/views/auth/AuthPage.vue"),
    meta: {
      public: true,
      title: "授权"
    }
  },
  {
    path: "/login",
    name: "登录",
    component: () => import("@/views/auth/Login.vue"),
    meta:   {
    "name": "login",
    "title": "登录",
    "hidden": true,
    "chunks": [
      "chunk-78423965",
      "vendor"
    ],
    "public": true
  }
  },
  {
    path: "/auth",
    name: "授权",
    component: () => import("@/views/auth/AuthPage.vue"),
    meta:   {
    "name": "auth",
    "title": "授权",
    "hidden": true,
    "chunks": [
      "chunk-42800f88",
      "vendor"
    ],
    "public": true
  }
  },
  {
    path: "/loginPhone",
    name: "手机登录",
    component: () => import("@/views/auth/LoginPhone.vue"),
    meta:   {
    "name": "loginPhone",
    "title": "手机登录",
    "hidden": true,
    "chunks": [
      "chunk-a0afa286",
      "vendor"
    ],
    "public": true
  }
  },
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
  },
  {
    path: "/403",
    name: "403",
    component: () => import("@/views/ops/Error403.vue"),
    meta:   {
    "name": "403",
    "title": "403",
    "hidden": true,
    "chunks": [
      "chunk-51b25308"
    ],
    "public": true
  }
  },
  {
    path: "/500",
    name: "Exp500",
    component: () => import("@/views/ops/Error500.vue"),
    meta:   {
    "name": "500",
    "title": "Exp500",
    "hidden": true,
    "chunks": [
      "chunk-2c49214f"
    ],
    "public": true
  }
  },
  {
    path: "/Project",
    name: "项目",
    component: () => import("@/views/system/Project.vue"),
    meta:   {
    "name": "Project",
    "title": "项目",
    "hidden": true,
    "icon": "database",
    "authority": {
      "role": [
        "Admin",
        "Operator"
      ]
    },
    "chunks": [
      "chunk-455b4b7c",
      "chunk-e30b6dbe",
      "vendor"
    ]
  }
  },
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
    path: "/Help",
    name: "帮助入口",
    component: () => import("@/views/system/Help.vue"),
    meta:   {
    "name": "Help",
    "title": "帮助入口",
    "hidden": false,
    "icon": "question-circle",
    "chunks": [
      "chunk-4ff7b317"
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
    path: "/CustomReportDesigner/:uuid",
    name: "报表设计器内容",
    component: () => import("@/views/reporting/CustomReportDesigner.vue"),
    meta:   {
    "name": "CustomReportDesigner",
    "title": "报表设计器内容",
    "hidden": false,
    "invisible": true,
    "authority": {
      "permission": "/CustomReport",
      "role": [
        "Admin",
        "Operator"
      ]
    },
    "chunks": [
      "chunk-f30b4c2c",
      "chunk-c4f76c9c",
      "chunk-195292e5",
      "chunk-1d3a4fdc",
      "vendor"
    ]
  }
  },
  {
    path: "/CustomReportPreview/:uuid",
    name: "报表预览",
    component: () => import("@/views/reporting/CustomReportPreview.vue"),
    meta:   {
    "name": "CustomReportPreview",
    "title": "报表预览",
    "hidden": false,
    "invisible": true,
    "authority": {
      "permission": "/CustomReport",
      "role": [
        "Admin",
        "Operator"
      ]
    },
    "chunks": [
      "chunk-f30b4c2c",
      "chunk-c4f76c9c",
      "chunk-2c16622c",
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
    path: "/AppLogin/:uid",
    name: "组态登录",
    component: () => import("@/views/auth/AppLogin.vue"),
    meta:   {
    "name": "AppLogin",
    "title": "组态登录",
    "hidden": true,
    "chunks": [
      "chunk-23184b51",
      "chunk-1d82d9c4",
      "chunk-72e8c9a2",
      "chunk-3c572690",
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
  },
  {
    path: "/",
    component: BasicLayout,
    redirect: "/login",
    children: [
    {
      path: "/dashboard",
      name: "资源统计",
      component: () => import("@/views/ops/Dashboard.vue"),
      meta:     {
      "name": "dashboard",
      "title": "资源统计",
      "parent": "root",
      "hidden": false,
      "icon": "dashboard",
      "chunks": [
        "chunk-15affcd2",
        "vendor"
      ]
    }
    },
    {
      path: "/DataWarehouse",
      name: "数据仓库",
      component: () => import("@/views/reporting/DataWarehouse.vue"),
      meta:     {
      "name": "DataWarehouse",
      "title": "数据仓库",
      "parent": "root",
      "hidden": false,
      "icon": "container",
      "chunks": [
        "chunk-23184b51",
        "chunk-1d82d9c4",
        "chunk-72e8c9a2",
        "chunk-4fd2e0a6",
        "vendor"
      ]
    }
    },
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
      path: "/Maintenance",
      name: "维保管理",
      component: () => import("@/views/ops/Maintenance.vue"),
      meta:     {
      "name": "Maintenance",
      "title": "维保管理",
      "parent": "root",
      "hidden": false,
      "icon": "tool",
      "authority": {
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      }
    }
    },
    {
      path: "/Maintenance/MaintenancePlan",
      name: "维保计划",
      component: () => import("@/views/ops/MaintenancePlan.vue"),
      meta:     {
      "name": "MaintenancePlan",
      "title": "维保计划",
      "parent": "Maintenance",
      "hidden": false,
      "authority": {
        "permission": "/Maintenance/Plan",
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      },
      "chunks": [
        "chunk-6da76c56",
        "vendor"
      ]
    }
    },
    {
      path: "/Maintenance/MaintenanceRepair",
      name: "维保报修",
      component: () => import("@/views/ops/MaintenanceRepair.vue"),
      meta:     {
      "name": "MaintenanceRepair",
      "title": "维保报修",
      "parent": "Maintenance",
      "hidden": false,
      "authority": {
        "permission": "/Maintenance/Repair",
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      },
      "chunks": [
        "chunk-6da76c56",
        "vendor"
      ]
    }
    },
    {
      path: "/Maintenance/MaintenanceWorkOrder",
      name: "工单管理",
      component: () => import("@/views/ops/MaintenanceWorkOrder.vue"),
      meta:     {
      "name": "MaintenanceWorkOrder",
      "title": "工单管理",
      "parent": "Maintenance",
      "hidden": false,
      "authority": {
        "permission": "/Maintenance/WorkOrder",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-6da76c56",
        "vendor"
      ]
    }
    },
    {
      path: "/Maintenance/MaintenanceMyWorkOrder",
      name: "我的工单",
      component: () => import("@/views/ops/MaintenanceMyWorkOrder.vue"),
      meta:     {
      "name": "MaintenanceMyWorkOrder",
      "title": "我的工单",
      "parent": "Maintenance",
      "hidden": false,
      "authority": {
        "permission": "/Maintenance/MyWorkOrder",
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      },
      "chunks": [
        "chunk-6da76c56",
        "vendor"
      ]
    }
    },
    {
      path: "/Maintenance/MaintenanceDeviceArchive",
      name: "设备档案",
      component: () => import("@/views/ops/MaintenanceDeviceArchive.vue"),
      meta:     {
      "name": "MaintenanceDeviceArchive",
      "title": "设备档案",
      "parent": "Maintenance",
      "hidden": false,
      "authority": {
        "permission": "/Maintenance/DeviceArchive",
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      },
      "chunks": [
        "chunk-6da76c56",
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
    },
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
      path: "/DeviceModel/SystemData",
      name: "系统变量",
      component: () => import("@/views/system/SystemData.vue"),
      meta:     {
      "name": "SystemData",
      "title": "系统变量",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-0d81751c",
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
      path: "/Application",
      name: "应用管理",
      component: () => import("@/views/system/Application.vue"),
      meta:     {
      "name": "Application",
      "title": "应用管理",
      "parent": "root",
      "hidden": false,
      "icon": "pic-right",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-6d812022",
        "vendor"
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
      path: "/VideoManager",
      name: "视频管理",
      component: () => import("@/views/video/VideoManager.vue"),
      meta:     {
      "name": "VideoManager",
      "title": "视频管理",
      "parent": "root",
      "hidden": false,
      "icon": "video-camera"
    }
    },
    {
      path: "/VideoManager/videoScreen",
      name: "分屏展示",
      component: () => import("@/views/video/VideoScreen.vue"),
      meta:     {
      "name": "videoScreen",
      "title": "分屏展示",
      "parent": "VideoManager",
      "hidden": false,
      "icon": "table",
      "chunks": [
        "chunk-1d82d9c4",
        "chunk-527e4031",
        "vendor"
      ]
    }
    },
    {
      path: "/VideoManager/videoList",
      name: "视频列表",
      component: () => import("@/views/video/VideoList.vue"),
      meta:     {
      "name": "videoList",
      "title": "视频列表",
      "parent": "VideoManager",
      "hidden": false,
      "icon": "unordered-list",
      "chunks": [
        "chunk-67810f14"
      ]
    }
    },
    {
      path: "/VideoManager/videoAnalysis",
      name: "检测模型",
      component: () => import("@/views/video/VideoAnalysis.vue"),
      meta:     {
      "name": "videoAnalysis",
      "title": "检测模型",
      "parent": "VideoManager",
      "hidden": false,
      "icon": "deployment-unit",
      "authority": {
        "permission": "/VideoManager/videoAnalysis",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-19182c8e"
      ]
    }
    },
    {
      path: "/VideoManager/videoAlarms",
      name: "Video alarms",
      component: () => import("@/views/video/VideoAlarms.vue"),
      meta:     {
      "name": "videoAlarms",
      "title": "视频告警",
      "parent": "VideoManager",
      "hidden": false,
      "icon": "picture",
      "authority": {
        "permission": "/VideoManager/videoAlarms",
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      },
      "chunks": [
        "chunk-1a3d0350"
      ]
    }
    },
    {
      path: "/VideoManager/GB28281List",
      name: "国标视频",
      component: () => import("@/views/video/Gb28281List.vue"),
      meta:     {
      "name": "GB28281List",
      "title": "国标视频",
      "parent": "VideoManager",
      "hidden": false,
      "icon": "youtube",
      "chunks": [
        "chunk-05ad317c",
        "vendor"
      ]
    }
    },
    {
      path: "/Real-timeAlarm",
      name: "实时告警",
      component: () => import("@/views/ops/RealTimeAlarm.vue"),
      meta:     {
      "name": "Real-timeAlarm",
      "title": "实时告警",
      "parent": "root",
      "hidden": true,
      "icon": "bell",
      "chunks": [
        "chunk-3e1a3405",
        "vendor"
      ]
    }
    },
    {
      path: "/AlarmStrategy",
      name: "告警策略",
      component: () => import("@/views/ops/AlarmStrategy.vue"),
      meta:     {
      "name": "AlarmStrategy",
      "title": "告警策略",
      "parent": "root",
      "hidden": false,
      "icon": "alert"
    }
    },
    {
      path: "/AlarmStrategy/ModelTrigger",
      name: "模型触发器",
      component: () => import("@/views/ops/ModelTrigger.vue"),
      meta:     {
      "name": "ModelTrigger",
      "title": "模型触发器",
      "parent": "AlarmStrategy",
      "hidden": false,
      "icon": "thunderbolt",
      "chunks": [
        "chunk-e2f24bde"
      ]
    }
    },
    {
      path: "/AlarmStrategy/AlarmRestoreMask",
      name: "告警恢复",
      component: () => import("@/views/ops/AlarmRestoreMask.vue"),
      meta:     {
      "name": "AlarmRestoreMask",
      "title": "告警恢复",
      "parent": "AlarmStrategy",
      "hidden": false,
      "icon": "undo",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-05a7519c"
      ]
    }
    },
    {
      path: "/TaskPlan",
      name: "任务计划",
      component: () => import("@/views/ops/TaskPlan.vue"),
      meta:     {
      "name": "TaskPlan",
      "title": "任务计划",
      "parent": "root",
      "hidden": false,
      "icon": "schedule",
      "chunks": [
        "chunk-a1452214",
        "chunk-48563df2",
        "vendor"
      ]
    }
    },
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
      path: "/ISMScripts",
      name: "系统脚本",
      component: () => import("@/views/ops/IsmScripts.vue"),
      meta:     {
      "name": "ISMScripts",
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
      path: "/ScriptCompare",
      name: "比较脚本工作台",
      component: () => import("@/views/ops/IsmScripts.vue"),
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
      path: "/Reporting",
      name: "数据报表",
      component: () => import("@/views/reporting/Reporting.vue"),
      meta:     {
      "name": "Reporting",
      "title": "数据报表",
      "parent": "root",
      "hidden": false,
      "icon": "file-done"
    }
    },
    {
      path: "/Reporting/AlarmHistory",
      name: "告警报表",
      component: () => import("@/views/ops/AlarmHistory.vue"),
      meta:     {
      "name": "AlarmHistory",
      "title": "告警报表",
      "parent": "Reporting",
      "hidden": false,
      "chunks": [
        "chunk-47f0d8c8",
        "vendor"
      ]
    }
    },
    {
      path: "/Reporting/DataHistory",
      name: "历史数据",
      component: () => import("@/views/reporting/DataHistory.vue"),
      meta:     {
      "name": "DataHistory",
      "title": "历史数据",
      "parent": "Reporting",
      "hidden": false,
      "chunks": [
        "chunk-340a6cce",
        "vendor"
      ]
    }
    },
    {
      path: "/Reporting/DataHistoryReport",
      name: "历史报表",
      component: () => import("@/views/reporting/DataHistoryReport.vue"),
      meta:     {
      "name": "DataHistoryReport",
      "title": "历史报表",
      "parent": "Reporting",
      "hidden": false,
      "chunks": [
        "chunk-23184b51",
        "vendor"
      ]
    }
    },
    {
      path: "/Reporting/SqlReportTemplate",
      name: "SQL报表",
      component: () => import("@/views/reporting/SqlReportTemplate.vue"),
      meta:     {
      "name": "SqlReportTemplate",
      "title": "SQL报表",
      "parent": "Reporting",
      "hidden": false,
      "chunks": [
        "chunk-1a8a78ab",
        "vendor"
      ]
    }
    },
    {
      path: "/Reporting/DiyReport",
      name: "自定义报表",
      component: () => import("@/views/reporting/DiyReport.vue"),
      meta:     {
      "name": "DiyReport",
      "title": "自定义报表",
      "parent": "Reporting",
      "hidden": false,
      "chunks": [
        "chunk-4980ca29",
        "chunk-26bc842a",
        "vendor"
      ]
    }
    },
    {
      path: "/Reporting/DiyReportTemplete",
      name: "报表模板",
      component: () => import("@/views/reporting/DiyReportTemplate.vue"),
      meta:     {
      "name": "DiyReportTemplete",
      "title": "报表模板",
      "parent": "Reporting",
      "hidden": false,
      "chunks": [
        "chunk-8b68850e"
      ]
    }
    },
    {
      path: "/Reporting/ReportTempleteContent/:uuid",
      name: "报表模板内容修改",
      component: () => import("@/views/reporting/DiyReportContent.vue"),
      meta:     {
      "name": "ReportTempleteContent",
      "title": "报表模板内容修改",
      "parent": "Reporting",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-4980ca29",
        "chunk-38ef5e08",
        "vendor"
      ]
    }
    },
    {
      path: "/CustomReport",
      name: "报表设计器",
      component: () => import("@/views/reporting/CustomReport.vue"),
      meta:     {
      "name": "CustomReport",
      "title": "报表设计器",
      "parent": "root",
      "hidden": false,
      "icon": "table",
      "authority": {
        "permission": "/CustomReport",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-f30b4c2c",
        "chunk-195292e5",
        "chunk-55eb2f5a",
        "vendor"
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
      path: "/Network/SystemNetwork",
      name: "网络",
      component: () => import("@/views/system/SystemNetwork.vue"),
      meta:     {
      "name": "SystemNetwork",
      "title": "网络",
      "parent": "Network",
      "hidden": false,
      "icon": "ie",
      "chunks": [
        "chunk-29cd85f2"
      ]
    }
    },
    {
      path: "/Network/ISMNetwork",
      name: "组网",
      component: () => import("@/views/protocol/IsmNetwork.vue"),
      meta:     {
      "name": "ISMNetwork",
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
      path: "/Network/Redundancy",
      name: "冗余",
      component: () => import("@/views/ops/Redundancy.vue"),
      meta:     {
      "name": "Redundancy",
      "title": "冗余",
      "parent": "Network",
      "hidden": false,
      "icon": "cluster",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-5a871558"
      ]
    }
    },
    {
      path: "/DataBase",
      name: "数据库管理",
      component: () => import("@/views/reporting/Database.vue"),
      meta:     {
      "name": "DataBase",
      "title": "数据库管理",
      "parent": "root",
      "hidden": false,
      "icon": "database"
    }
    },
    {
      path: "/DataBase/DbManager",
      name: "实时数据库",
      component: () => import("@/views/reporting/Database.vue"),
      meta:     {
      "name": "DbManager",
      "title": "实时数据库",
      "parent": "DataBase",
      "hidden": false,
      "icon": "slack",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-7ba2c7b0"
      ]
    }
    },
    {
      path: "/DataBase/HistoryManager",
      name: "历史数据库",
      component: () => import("@/views/ops/HistoryManager.vue"),
      meta:     {
      "name": "HistoryManager",
      "title": "历史数据库",
      "parent": "DataBase",
      "hidden": false,
      "icon": "code-sandbox",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-265e6bd4"
      ]
    }
    },
    {
      path: "/Setting",
      name: "设置中心",
      component: () => import("@/views/system/Setting.vue"),
      meta:     {
      "name": "Setting",
      "title": "设置中心",
      "parent": "root",
      "hidden": false,
      "icon": "setting"
    }
    },
    {
      path: "/Setting/Account",
      name: "个人设置",
      component: () => import("@/views/system/Account.vue"),
      meta:     {
      "name": "Account",
      "title": "个人设置",
      "parent": "Setting",
      "hidden": false,
      "icon": "user",
      "chunks": [
        "chunk-6f86cad4",
        "vendor"
      ]
    }
    },
    {
      path: "/Setting/UserAdd",
      name: "用户添加",
      component: () => import("@/views/system/UserAdd.vue"),
      meta:     {
      "name": "UserAdd",
      "title": "用户添加",
      "parent": "Setting",
      "hidden": false,
      "icon": "user-add",
      "invisible": true,
      "authority": {
        "permission": "/Setting/UserAdd"
      },
      "chunks": [
        "chunk-4f8e5e61",
        "vendor"
      ]
    }
    },
    {
      path: "/Setting/UserManager",
      name: "用户管理",
      component: () => import("@/views/system/UserManager.vue"),
      meta:     {
      "name": "UserManager",
      "title": "用户管理",
      "parent": "Setting",
      "hidden": false,
      "icon": "solution",
      "authority": {
        "permission": "/Setting/UserManager"
      },
      "chunks": [
        "chunk-20ddf892"
      ]
    }
    },
    {
      path: "/Setting/AlarmTipsSetting",
      name: "告警通知",
      component: () => import("@/views/ops/AlarmTipsSetting.vue"),
      meta:     {
      "name": "AlarmTipsSetting",
      "title": "告警通知",
      "parent": "Setting",
      "hidden": false,
      "icon": "sound",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-4d69e510"
      ]
    }
    },
    {
      path: "/Setting/SystemParams",
      name: "系统参数",
      component: () => import("@/views/system/SystemParams.vue"),
      meta:     {
      "name": "SystemParams",
      "title": "系统参数",
      "parent": "Setting",
      "hidden": false,
      "icon": "tool",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-6db78b2a",
        "vendor"
      ]
    }
    },
    {
      path: "/Setting/AccessToken",
      name: "API令牌",
      component: () => import("@/views/auth/AccessToken.vue"),
      meta:     {
      "name": "AccessToken",
      "title": "API令牌",
      "parent": "Setting",
      "hidden": false,
      "icon": "safety",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-459c19b3"
      ]
    }
    },
    {
      path: "/Setting/RoleManager",
      name: "角色管理",
      component: () => import("@/views/system/RoleManager.vue"),
      meta:     {
      "name": "RoleManager",
      "title": "角色管理",
      "parent": "Setting",
      "hidden": false,
      "icon": "team",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-19afde52"
      ]
    }
    },
    {
      path: "/Journal",
      name: "系统日志",
      component: () => import("@/views/ops/Journal.vue"),
      meta:     {
      "name": "Journal",
      "title": "系统日志",
      "parent": "root",
      "hidden": false,
      "icon": "file-text"
    }
    },
    {
      path: "/Journal/RuntimeJournal",
      name: "运行日志",
      component: () => import("@/views/ops/RuntimeJournal.vue"),
      meta:     {
      "name": "RuntimeJournal",
      "title": "运行日志",
      "parent": "Journal",
      "hidden": false,
      "chunks": [
        "chunk-07bb6393",
        "vendor"
      ]
    }
    },
    {
      path: "/Journal/OperationJournal",
      name: "操作日志",
      component: () => import("@/views/ops/OperationJournal.vue"),
      meta:     {
      "name": "OperationJournal",
      "title": "操作日志",
      "parent": "Journal",
      "hidden": false,
      "chunks": [
        "chunk-df2dd9fc",
        "vendor"
      ]
    }
    },
    {
      path: "/Help",
      name: "帮助",
      component: () => import("@/views/system/Help.vue"),
      meta:     {
      "name": "Help",
      "title": "帮助",
      "parent": "root",
      "hidden": false,
      "icon": "question-circle",
      "authority": {
        "role": [
          "Admin"
        ]
      }
    }
    },
    {
      path: "/Help/AboutSystem",
      name: "关于",
      component: () => import("@/views/system/AboutSystem.vue"),
      meta:     {
      "name": "AboutSystem",
      "title": "关于",
      "parent": "Help",
      "hidden": false,
      "icon": "profile",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-775e92b5",
        "vendor"
      ]
    }
    },
    {
      path: "/Help/SystemAuth",
      name: "系统授权",
      component: () => import("@/views/auth/SystemAuth.vue"),
      meta:     {
      "name": "SystemAuth",
      "title": "系统授权",
      "parent": "Help",
      "hidden": false,
      "icon": "key",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-4f23a5e4",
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
    },
    {
      path: "/DataRecipe",
      name: "ext_DataRecipe",
      component: () => import("@/views/device/DataRecipe.vue"),
      meta: {"name":"DataRecipe","title":"DataRecipe","parent":"root","hidden":true,"extension":true}
    },
    {
      path: "/Setting/MenuManager",
      name: "ext_MenuManager",
      component: () => import("@/views/system/MenuManager.vue"),
      meta: {"name":"MenuManager","title":"MenuManager","parent":"root","hidden":true,"extension":true}
    },
    {
      path: "/Setting/PluginManager",
      name: "ext_PluginManager",
      component: () => import("@/views/ops/PluginManager.vue"),
      meta: {"name":"PluginManager","title":"PluginManager","parent":"root","hidden":true,"extension":true}
    },
    {
      path: "/Download",
      name: "ext_hidden_Download",
      component: () => import("@/views/reporting/Reporting.vue"),
      meta: {"name":"hidden_Download","title":"hidden_Download","parent":"root","hidden":true,"extension":true}
    },
    {
      path: "/MaintenanceDeviceArchive",
      name: "ext_hidden_MaintenanceDeviceArchive",
      component: () => import("@/views/ops/MaintenanceDeviceArchive.vue"),
      meta: {"name":"hidden_MaintenanceDeviceArchive","title":"hidden_MaintenanceDeviceArchive","parent":"root","hidden":true,"extension":true}
    },
    {
      path: "/MaintenanceMyWorkOrder",
      name: "ext_hidden_MaintenanceMyWorkOrder",
      component: () => import("@/views/ops/MaintenanceMyWorkOrder.vue"),
      meta: {"name":"hidden_MaintenanceMyWorkOrder","title":"hidden_MaintenanceMyWorkOrder","parent":"root","hidden":true,"extension":true}
    },
    {
      path: "/MaintenancePlan",
      name: "ext_hidden_MaintenancePlan",
      component: () => import("@/views/ops/MaintenancePlan.vue"),
      meta: {"name":"hidden_MaintenancePlan","title":"hidden_MaintenancePlan","parent":"root","hidden":true,"extension":true}
    },
    {
      path: "/MaintenanceRepair",
      name: "ext_hidden_MaintenanceRepair",
      component: () => import("@/views/ops/MaintenanceRepair.vue"),
      meta: {"name":"hidden_MaintenanceRepair","title":"hidden_MaintenanceRepair","parent":"root","hidden":true,"extension":true}
    },
    {
      path: "/MaintenanceWorkOrder",
      name: "ext_hidden_MaintenanceWorkOrder",
      component: () => import("@/views/ops/MaintenanceWorkOrder.vue"),
      meta: {"name":"hidden_MaintenanceWorkOrder","title":"hidden_MaintenanceWorkOrder","parent":"root","hidden":true,"extension":true}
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
    },
    {
      path: "/404",
      name: "ext_hidden_404",
      component: () => import("@/views/ops/Error404.vue"),
      meta: {"name":"hidden_404","title":"hidden_404","parent":"root","hidden":true,"extension":true}
    },
    {
      path: "/:pathMatch(.*)*",
      name: "ext_404",
      component: () => import("@/views/ops/Error404.vue"),
      meta: {"name":"404","title":"404","parent":"root","hidden":true,"extension":true}
    },
  ]
  },
  {
    path: "/:pathMatch(.*)*",
    name: "404",
    component: () => import("@/views/ops/Error404.vue"),
    meta: {
      title: "404",
      hidden: true
    }
  }
];

