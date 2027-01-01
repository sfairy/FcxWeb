import type { RouteRecordRaw } from "vue-router";
import BasicLayout from "@/layouts/BasicLayout.vue";

export const routes: RouteRecordRaw[] = [{
  path: "/",
  redirect: "/dashboard"
}, {
  path: "/login",
  name: "login",
  component: () => import("@/views/auth/Login.vue"),
  meta: {
    public: true
  }
}, {
  path: "/auth",
  name: "auth",
  component: () => import("@/views/auth/AuthPage.vue"),
  meta: {
    public: true
  }
}, {
  path: "/license",
  name: "license",
  component: () => import("@/views/auth/AuthPage.vue"),
  meta: {
    public: true
  }
}, {
  path: "/500",
  name: "Exp500",
  component: () => import("@/views/ops/Error500.vue"),
  meta: {
    public: true
  }
}, {
  path: "/AmisEditor/:uid",
  name: "AmisEditor",
  component: () => import("@/views/device/AmisEditor.vue"),
  meta: {
    hidden: true
  }
}, {
  path: "/FlowDesignerHelp",
  name: "FlowDesignerHelp",
  component: () => import("@/views/ops/FlowHelp.vue"),
  meta: {
    hidden: true
  }
}, {
  path: "/root",
  component: BasicLayout,
  redirect: "/dashboard",
  children: [{
    path: "/dashboard",
    name: "dashboard",
    component: () => import("@/views/ops/Dashboard.vue"),
    meta: {
      "name": "dashboard",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/DataWarehouse",
    name: "DataWarehouse",
    component: () => import("@/views/reporting/DataWarehouse.vue"),
    meta: {
      "name": "DataWarehouse",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/DeviceLibraryConfig",
    name: "DeviceLibraryConfig",
    component: () => import("@/views/device/DeviceLibraryConfig.vue"),
    meta: {
      "name": "DeviceLibraryConfig",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/DeviceModel",
    name: "DeviceModel",
    component: () => import("@/views/device/DeviceModel.vue"),
    meta: {
      "name": "DeviceModel",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SnmpModel",
    name: "SnmpModel",
    component: () => import("@/views/protocol/SnmpModel.vue"),
    meta: {
      "name": "SnmpModel",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SnmpAdd",
    name: "SnmpAdd",
    component: () => import("@/views/protocol/SnmpAdd.vue"),
    meta: {
      "name": "SnmpAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SnmpDetail/:uid?/:tab?",
    name: "SnmpDetail",
    component: () => import("@/views/protocol/SnmpDetail.vue"),
    meta: {
      "name": "SnmpDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/ModbusModel",
    name: "ModbusModel",
    component: () => import("@/views/protocol/ModbusModel.vue"),
    meta: {
      "name": "ModbusModel",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/ModbusAdd",
    name: "ModbusAdd",
    component: () => import("@/views/protocol/ModbusAdd.vue"),
    meta: {
      "name": "ModbusAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/ModbusRegister/:uid?",
    name: "ModbusRegister",
    component: () => import("@/views/device/ModbusRegister.vue"),
    meta: {
      "name": "ModbusRegister",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/ModbusDetail/:uid?",
    name: "ModbusDetail",
    component: () => import("@/views/protocol/ModbusDetail.vue"),
    meta: {
      "name": "ModbusDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/DLT645Model",
    name: "DLT645Model",
    component: () => import("@/views/protocol/Dlt645Model.vue"),
    meta: {
      "name": "DLT645Model",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/DLT645ModelAdd",
    name: "DLT645ModelAdd",
    component: () => import("@/views/protocol/Dlt645ModelAdd.vue"),
    meta: {
      "name": "DLT645ModelAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/DLT645ModelData/:uid?",
    name: "DLT645ModelData",
    component: () => import("@/views/protocol/Dlt645ModelData.vue"),
    meta: {
      "name": "DLT645ModelData",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/DLT645ModelDetail/:uid?",
    name: "DLT645ModelDetail",
    component: () => import("@/views/protocol/Dlt645ModelDetail.vue"),
    meta: {
      "name": "DLT645ModelDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/CJT188Model",
    name: "CJT188Model",
    component: () => import("@/views/protocol/Cjt188Model.vue"),
    meta: {
      "name": "CJT188Model",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/CJT188ModelAdd",
    name: "CJT188ModelAdd",
    component: () => import("@/views/protocol/Cjt188ModelAdd.vue"),
    meta: {
      "name": "CJT188ModelAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/CJT188ModelData/:uid?",
    name: "CJT188ModelData",
    component: () => import("@/views/protocol/Cjt188ModelData.vue"),
    meta: {
      "name": "CJT188ModelData",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/CJT188ModelDetail/:uid?",
    name: "CJT188ModelDetail",
    component: () => import("@/views/protocol/Cjt188ModelDetail.vue"),
    meta: {
      "name": "CJT188ModelDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/OPCUAModel",
    name: "OPCUAModel",
    component: () => import("@/views/protocol/OpcuaModel.vue"),
    meta: {
      "name": "OPCUAModel",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/OpcuaAdd",
    name: "OpcuaAdd",
    component: () => import("@/views/protocol/OpcuaAdd.vue"),
    meta: {
      "name": "OpcuaAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/OpcuaNodeid/:uid?",
    name: "OpcuaNodeid",
    component: () => import("@/views/protocol/OpcuaNodeid.vue"),
    meta: {
      "name": "OpcuaNodeid",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/OpcuaDetail/:uid?",
    name: "OpcuaDetail",
    component: () => import("@/views/protocol/OpcuaDetail.vue"),
    meta: {
      "name": "OpcuaDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/MqttModel",
    name: "MqttModel",
    component: () => import("@/views/protocol/MqttModel.vue"),
    meta: {
      "name": "MqttModel",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/MqttAdd",
    name: "MqttAdd",
    component: () => import("@/views/protocol/MqttAdd.vue"),
    meta: {
      "name": "MqttAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/MqttNodeid/:uid?",
    name: "MqttNodeid",
    component: () => import("@/views/protocol/MqttNodeid.vue"),
    meta: {
      "name": "MqttNodeid",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/MqttDetail/:uid?",
    name: "MqttDetail",
    component: () => import("@/views/protocol/MqttDetail.vue"),
    meta: {
      "name": "MqttDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SiemensS7Model",
    name: "SiemensS7Model",
    component: () => import("@/views/protocol/SiemensS7Model.vue"),
    meta: {
      "name": "SiemensS7Model",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SimS7Add",
    name: "SimS7Add",
    component: () => import("@/views/protocol/SimS7Add.vue"),
    meta: {
      "name": "SimS7Add",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/S7DataList/:uid?",
    name: "S7DataList",
    component: () => import("@/views/protocol/S7DataList.vue"),
    meta: {
      "name": "S7DataList",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SimS7Detail/:uid?",
    name: "SimS7Detail",
    component: () => import("@/views/protocol/SimS7Detail.vue"),
    meta: {
      "name": "SimS7Detail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/FinsModel",
    name: "FinsModel",
    component: () => import("@/views/protocol/FinsModel.vue"),
    meta: {
      "name": "FinsModel",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/FinsModelAdd",
    name: "FinsModelAdd",
    component: () => import("@/views/protocol/FinsModelAdd.vue"),
    meta: {
      "name": "FinsModelAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/FinsModelData/:uid?",
    name: "FinsModelData",
    component: () => import("@/views/protocol/FinsModelData.vue"),
    meta: {
      "name": "FinsModelData",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/FinsModelDetail/:uid?",
    name: "FinsModelDetail",
    component: () => import("@/views/protocol/FinsModelDetail.vue"),
    meta: {
      "name": "FinsModelDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/EthernetIPModel",
    name: "EthernetIPModel",
    component: () => import("@/views/protocol/EthernetIpModel.vue"),
    meta: {
      "name": "EthernetIPModel",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/EthernetIPModelAdd",
    name: "EthernetIPModelAdd",
    component: () => import("@/views/protocol/EthernetIpModelAdd.vue"),
    meta: {
      "name": "EthernetIPModelAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/EthernetIPModelData/:uid?",
    name: "EthernetIPModelData",
    component: () => import("@/views/protocol/EthernetIpModelData.vue"),
    meta: {
      "name": "EthernetIPModelData",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/EthernetIPModelDetail/:uid?",
    name: "EthernetIPModelDetail",
    component: () => import("@/views/protocol/EthernetIpModelDetail.vue"),
    meta: {
      "name": "EthernetIPModelDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/COMLIModel",
    name: "COMLIModel",
    component: () => import("@/views/protocol/ComliModel.vue"),
    meta: {
      "name": "COMLIModel",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/COMLIModelAdd",
    name: "COMLIModelAdd",
    component: () => import("@/views/protocol/ComliModelAdd.vue"),
    meta: {
      "name": "COMLIModelAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/COMLIModelData/:uid?",
    name: "COMLIModelData",
    component: () => import("@/views/protocol/ComliModelData.vue"),
    meta: {
      "name": "COMLIModelData",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/COMLIModelDetail/:uid?",
    name: "COMLIModelDetail",
    component: () => import("@/views/protocol/ComliModelDetail.vue"),
    meta: {
      "name": "COMLIModelDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC104Model",
    name: "IEC104Model",
    component: () => import("@/views/protocol/Iec104Model.vue"),
    meta: {
      "name": "IEC104Model",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC104ModelAdd",
    name: "IEC104ModelAdd",
    component: () => import("@/views/protocol/Iec104ModelAdd.vue"),
    meta: {
      "name": "IEC104ModelAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC104ModelData/:uid?",
    name: "IEC104ModelData",
    component: () => import("@/views/protocol/Iec104ModelData.vue"),
    meta: {
      "name": "IEC104ModelData",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC104ModelDetail/:uid?",
    name: "IEC104ModelDetail",
    component: () => import("@/views/protocol/Iec104ModelDetail.vue"),
    meta: {
      "name": "IEC104ModelDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC61850Model",
    name: "IEC61850Model",
    component: () => import("@/views/protocol/Iec61850Model.vue"),
    meta: {
      "name": "IEC61850Model",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC61850Add",
    name: "IEC61850Add",
    component: () => import("@/views/protocol/Iec61850Add.vue"),
    meta: {
      "name": "IEC61850Add",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC61850Nodeid/:uid?",
    name: "IEC61850Nodeid",
    component: () => import("@/views/protocol/Iec61850Nodeid.vue"),
    meta: {
      "name": "IEC61850Nodeid",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC61850Detail/:uid?",
    name: "IEC61850Detail",
    component: () => import("@/views/protocol/Iec61850Detail.vue"),
    meta: {
      "name": "IEC61850Detail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/BACnetModel",
    name: "BACnetModel",
    component: () => import("@/views/protocol/BacnetModel.vue"),
    meta: {
      "name": "BACnetModel",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/BACnetAdd",
    name: "BACnetAdd",
    component: () => import("@/views/protocol/BacnetAdd.vue"),
    meta: {
      "name": "BACnetAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/BACnetNodeid/:uid?",
    name: "BACnetNodeid",
    component: () => import("@/views/protocol/BacnetNodeid.vue"),
    meta: {
      "name": "BACnetNodeid",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/BACnetDetail/:uid?",
    name: "BACnetDetail",
    component: () => import("@/views/protocol/BacnetDetail.vue"),
    meta: {
      "name": "BACnetDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/RestFulModel",
    name: "RestFulModel",
    component: () => import("@/views/device/RestfulModel.vue"),
    meta: {
      "name": "RestFulModel",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/RestFulData/:uid?",
    name: "RestFulData",
    component: () => import("@/views/device/RestfulData.vue"),
    meta: {
      "name": "RestFulData",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/HJ212Model",
    name: "HJ212Model",
    component: () => import("@/views/protocol/Hj212Model.vue"),
    meta: {
      "name": "HJ212Model",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/HJ212Add",
    name: "HJ212Add",
    component: () => import("@/views/protocol/Hj212Add.vue"),
    meta: {
      "name": "HJ212Add",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/HJ212Nodeid/:uid?",
    name: "HJ212Nodeid",
    component: () => import("@/views/protocol/Hj212Nodeid.vue"),
    meta: {
      "name": "HJ212Nodeid",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/HJ212Detail/:uid?",
    name: "HJ212Detail",
    component: () => import("@/views/protocol/Hj212Detail.vue"),
    meta: {
      "name": "HJ212Detail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SL651Model",
    name: "SL651Model",
    component: () => import("@/views/protocol/Sl651Model.vue"),
    meta: {
      "name": "SL651Model",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SL651ModelAdd",
    name: "SL651ModelAdd",
    component: () => import("@/views/protocol/Sl651ModelAdd.vue"),
    meta: {
      "name": "SL651ModelAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SL651ModelData/:uid?",
    name: "SL651ModelData",
    component: () => import("@/views/protocol/Sl651ModelData.vue"),
    meta: {
      "name": "SL651ModelData",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SL651ModelDetail/:uid?",
    name: "SL651ModelDetail",
    component: () => import("@/views/protocol/Sl651ModelDetail.vue"),
    meta: {
      "name": "SL651ModelDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/VirtualDevice",
    name: "VirtualDevice",
    component: () => import("@/views/device/VirtualDevice.vue"),
    meta: {
      "name": "VirtualDevice",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/VirtualDeviceData/:uid?",
    name: "VirtualDeviceData",
    component: () => import("@/views/device/VirtualDeviceData.vue"),
    meta: {
      "name": "VirtualDeviceData",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/DeviceCustomData",
    name: "DeviceCustomData",
    component: () => import("@/views/device/DeviceCustomData.vue"),
    meta: {
      "name": "DeviceCustomData",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SystemData",
    name: "SystemData",
    component: () => import("@/views/system/SystemData.vue"),
    meta: {
      "name": "SystemData",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/StaticDataAdd",
    name: "StaticDataAdd",
    component: () => import("@/views/device/StaticDataAdd.vue"),
    meta: {
      "name": "StaticDataAdd",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/StaticDataDetail/:uid?",
    name: "StaticDataDetail",
    component: () => import("@/views/device/StaticDataDetail.vue"),
    meta: {
      "name": "StaticDataDetail",
      "parent": "DeviceModel",
      "hidden": false
    }
  }, {
    path: "/Application",
    name: "Application",
    component: () => import("@/views/system/Application.vue"),
    meta: {
      "name": "Application",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/DigitalTwin",
    name: "DigitalTwin",
    component: () => import("@/views/device/DigitalTwin.vue"),
    meta: {
      "name": "DigitalTwin",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/AIGenerate",
    name: "AIGenerate",
    component: () => import("@/views/ai/AiGenerate.vue"),
    meta: {
      "name": "AIGenerate",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/VideoManager",
    name: "VideoManager",
    component: () => import("@/views/video/VideoManager.vue"),
    meta: {
      "name": "VideoManager",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/VideoManager/videoScreen",
    name: "videoScreen",
    component: () => import("@/views/video/VideoScreen.vue"),
    meta: {
      "name": "videoScreen",
      "parent": "VideoManager",
      "hidden": false
    }
  }, {
    path: "/VideoManager/videoList",
    name: "videoList",
    component: () => import("@/views/video/VideoList.vue"),
    meta: {
      "name": "videoList",
      "parent": "VideoManager",
      "hidden": false
    }
  }, {
    path: "/VideoManager/videoAnalysis",
    name: "videoAnalysis",
    component: () => import("@/views/video/VideoAnalysis.vue"),
    meta: {
      "name": "videoAnalysis",
      "parent": "VideoManager",
      "hidden": false
    }
  }, {
    path: "/VideoManager/videoAlarms",
    name: "videoAlarms",
    component: () => import("@/views/video/VideoAlarms.vue"),
    meta: {
      "name": "videoAlarms",
      "parent": "VideoManager",
      "hidden": false
    }
  }, {
    path: "/VideoManager/GB28181Server",
    name: "GB28181Server",
    component: () => import("@/views/protocol/Gb28181Server.vue"),
    meta: {
      "name": "GB28181Server",
      "parent": "VideoManager",
      "hidden": false
    }
  }, {
    path: "/VideoManager/GB28181Device",
    name: "GB28181Device",
    component: () => import("@/views/device/Gb28181Device.vue"),
    meta: {
      "name": "GB28181Device",
      "parent": "VideoManager",
      "hidden": false
    }
  }, {
    path: "/RealTimeAlarm",
    name: "RealTimeAlarm",
    component: () => import("@/views/ops/RealTimeAlarm.vue"),
    meta: {
      "name": "RealTimeAlarm",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/AlarmStrategy",
    name: "AlarmStrategy",
    component: () => import("@/views/ops/AlarmStrategy.vue"),
    meta: {
      "name": "AlarmStrategy",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/AlarmStrategy/ModelTrigger",
    name: "ModelTrigger",
    component: () => import("@/views/ops/ModelTrigger.vue"),
    meta: {
      "name": "ModelTrigger",
      "parent": "AlarmStrategy",
      "hidden": false
    }
  }, {
    path: "/AlarmStrategy/AlarmRestoreMask",
    name: "AlarmRestoreMask",
    component: () => import("@/views/ops/AlarmRestoreMask.vue"),
    meta: {
      "name": "AlarmRestoreMask",
      "parent": "AlarmStrategy",
      "hidden": false
    }
  }, {
    path: "/TaskPlan",
    name: "TaskPlan",
    component: () => import("@/views/ops/TaskPlan.vue"),
    meta: {
      "name": "TaskPlan",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/DataRecipe",
    name: "DataRecipe",
    component: () => import("@/views/device/DataRecipe.vue"),
    meta: {
      "name": "DataRecipe",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/FlowManager",
    name: "FlowManager",
    component: () => import("@/views/ops/FlowManager.vue"),
    meta: {
      "name": "FlowManager",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/ISMScripts",
    name: "ISMScripts",
    component: () => import("@/views/ops/IsmScripts.vue"),
    meta: {
      "name": "ISMScripts",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/DataPush",
    name: "DataPush",
    component: () => import("@/views/device/DataPush.vue"),
    meta: {
      "name": "DataPush",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/DataPush/DataTemplete",
    name: "DataTemplete",
    component: () => import("@/views/device/DataTemplate.vue"),
    meta: {
      "name": "DataTemplete",
      "parent": "DataPush",
      "hidden": false
    }
  }, {
    path: "/DataPush/IEC104DataTemplete",
    name: "IEC104DataTemplete",
    component: () => import("@/views/device/Iec104DataTemplate.vue"),
    meta: {
      "name": "IEC104DataTemplete",
      "parent": "DataPush",
      "hidden": false
    }
  }, {
    path: "/DataPush/IEC104TempleteData/:uid?",
    name: "IEC104TempleteData",
    component: () => import("@/views/device/Iec104TemplateData.vue"),
    meta: {
      "name": "IEC104TempleteData",
      "parent": "DataPush",
      "hidden": false
    }
  }, {
    path: "/DataPush/ModbusDataTemplete",
    name: "ModbusDataTemplete",
    component: () => import("@/views/device/ModbusDataTemplate.vue"),
    meta: {
      "name": "ModbusDataTemplete",
      "parent": "DataPush",
      "hidden": false
    }
  }, {
    path: "/DataPush/ModbusTempleteData/:uid?",
    name: "ModbusTempleteData",
    component: () => import("@/views/device/ModbusTemplateData.vue"),
    meta: {
      "name": "ModbusTempleteData",
      "parent": "DataPush",
      "hidden": false
    }
  }, {
    path: "/DataPush/DataInterface",
    name: "DataInterface",
    component: () => import("@/views/protocol/DataInterface.vue"),
    meta: {
      "name": "DataInterface",
      "parent": "DataPush",
      "hidden": false
    }
  }, {
    path: "/Reporting",
    name: "Reporting",
    component: () => import("@/views/reporting/Reporting.vue"),
    meta: {
      "name": "Reporting",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/Reporting/AlarmHistory",
    name: "AlarmHistory",
    component: () => import("@/views/ops/AlarmHistory.vue"),
    meta: {
      "name": "AlarmHistory",
      "parent": "Reporting",
      "hidden": false
    }
  }, {
    path: "/Reporting/DataHistory",
    name: "DataHistory",
    component: () => import("@/views/reporting/DataHistory.vue"),
    meta: {
      "name": "DataHistory",
      "parent": "Reporting",
      "hidden": false
    }
  }, {
    path: "/Reporting/DataHistoryReport",
    name: "DataHistoryReport",
    component: () => import("@/views/reporting/DataHistoryReport.vue"),
    meta: {
      "name": "DataHistoryReport",
      "parent": "Reporting",
      "hidden": false
    }
  }, {
    path: "/Reporting/SqlReportTemplate",
    name: "SqlReportTemplate",
    component: () => import("@/views/reporting/SqlReportTemplate.vue"),
    meta: {
      "name": "SqlReportTemplate",
      "parent": "Reporting",
      "hidden": false
    }
  }, {
    path: "/Reporting/DiyReport",
    name: "DiyReport",
    component: () => import("@/views/reporting/DiyReport.vue"),
    meta: {
      "name": "DiyReport",
      "parent": "Reporting",
      "hidden": false
    }
  }, {
    path: "/Reporting/DiyReportTemplete",
    name: "DiyReportTemplete",
    component: () => import("@/views/reporting/DiyReportTemplate.vue"),
    meta: {
      "name": "DiyReportTemplete",
      "parent": "Reporting",
      "hidden": false
    }
  }, {
    path: "/Reporting/ReportTempleteContent/:uuid?",
    name: "ReportTempleteContent",
    component: () => import("@/views/reporting/ReportTemplateContent.vue"),
    meta: {
      "name": "ReportTempleteContent",
      "parent": "Reporting",
      "hidden": false
    }
  }, {
    path: "/CustomReport",
    name: "CustomReport",
    component: () => import("@/views/reporting/CustomReport.vue"),
    meta: {
      "name": "CustomReport",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/CustomReportDesigner/:uuid?",
    name: "CustomReportDesigner",
    component: () => import("@/views/reporting/CustomReportDesigner.vue"),
    meta: {
      "name": "CustomReportDesigner",
      "parent": "root",
      "hidden": true
    }
  }, {
    path: "/CustomReportPreview/:uuid?",
    name: "CustomReportPreview",
    component: () => import("@/views/reporting/CustomReportPreview.vue"),
    meta: {
      "name": "CustomReportPreview",
      "parent": "root",
      "hidden": true
    }
  }, {
    path: "/Maintenance",
    name: "Maintenance",
    component: () => import("@/views/ops/Maintenance.vue"),
    meta: {
      "name": "Maintenance",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/Maintenance/MaintenancePlan",
    name: "MaintenancePlan",
    component: () => import("@/views/ops/MaintenancePlan.vue"),
    meta: {
      "name": "MaintenancePlan",
      "parent": "Maintenance",
      "hidden": false
    }
  }, {
    path: "/Maintenance/MaintenanceRepair",
    name: "MaintenanceRepair",
    component: () => import("@/views/ops/MaintenanceRepair.vue"),
    meta: {
      "name": "MaintenanceRepair",
      "parent": "Maintenance",
      "hidden": false
    }
  }, {
    path: "/Maintenance/MaintenanceWorkOrder",
    name: "MaintenanceWorkOrder",
    component: () => import("@/views/ops/MaintenanceWorkOrder.vue"),
    meta: {
      "name": "MaintenanceWorkOrder",
      "parent": "Maintenance",
      "hidden": false
    }
  }, {
    path: "/Maintenance/MaintenanceMyWorkOrder",
    name: "MaintenanceMyWorkOrder",
    component: () => import("@/views/ops/MaintenanceMyWorkOrder.vue"),
    meta: {
      "name": "MaintenanceMyWorkOrder",
      "parent": "Maintenance",
      "hidden": false
    }
  }, {
    path: "/Maintenance/MaintenanceDeviceArchive",
    name: "MaintenanceDeviceArchive",
    component: () => import("@/views/ops/MaintenanceDeviceArchive.vue"),
    meta: {
      "name": "MaintenanceDeviceArchive",
      "parent": "Maintenance",
      "hidden": false
    }
  }, {
    path: "/Network",
    name: "Network",
    component: () => import("@/views/protocol/Network.vue"),
    meta: {
      "name": "Network",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/Network/SystemNetwork",
    name: "SystemNetwork",
    component: () => import("@/views/system/SystemNetwork.vue"),
    meta: {
      "name": "SystemNetwork",
      "parent": "Network",
      "hidden": false
    }
  }, {
    path: "/Network/ISMNetwork",
    name: "ISMNetwork",
    component: () => import("@/views/protocol/IsmNetwork.vue"),
    meta: {
      "name": "ISMNetwork",
      "parent": "Network",
      "hidden": false
    }
  }, {
    path: "/Network/Redundancy",
    name: "Redundancy",
    component: () => import("@/views/ops/Redundancy.vue"),
    meta: {
      "name": "Redundancy",
      "parent": "Network",
      "hidden": false
    }
  }, {
    path: "/DataBase",
    name: "DataBase",
    component: () => import("@/views/reporting/Database.vue"),
    meta: {
      "name": "DataBase",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/DataBase/DbManager",
    name: "DbManager",
    component: () => import("@/views/reporting/Database.vue"),
    meta: {
      "name": "DbManager",
      "parent": "DataBase",
      "hidden": false
    }
  }, {
    path: "/DataBase/HistoryManager",
    name: "HistoryManager",
    component: () => import("@/views/ops/HistoryManager.vue"),
    meta: {
      "name": "HistoryManager",
      "parent": "DataBase",
      "hidden": false
    }
  }, {
    path: "/Setting",
    name: "Setting",
    component: () => import("@/views/system/Setting.vue"),
    meta: {
      "name": "Setting",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/Setting/Account",
    name: "Account",
    component: () => import("@/views/system/Account.vue"),
    meta: {
      "name": "Account",
      "parent": "Setting",
      "hidden": false
    }
  }, {
    path: "/Setting/UserAdd",
    name: "UserAdd",
    component: () => import("@/views/system/UserAdd.vue"),
    meta: {
      "name": "UserAdd",
      "parent": "Setting",
      "hidden": false
    }
  }, {
    path: "/Setting/UserManager",
    name: "UserManager",
    component: () => import("@/views/system/UserManager.vue"),
    meta: {
      "name": "UserManager",
      "parent": "Setting",
      "hidden": false
    }
  }, {
    path: "/Setting/RoleManager",
    name: "RoleManager",
    component: () => import("@/views/system/RoleManager.vue"),
    meta: {
      "name": "RoleManager",
      "parent": "Setting",
      "hidden": false
    }
  }, {
    path: "/Setting/MenuManager",
    name: "MenuManager",
    component: () => import("@/views/system/MenuManager.vue"),
    meta: {
      "name": "MenuManager",
      "parent": "Setting",
      "hidden": false
    }
  }, {
    path: "/Setting/AlarmTipsSetting",
    name: "AlarmTipsSetting",
    component: () => import("@/views/ops/AlarmTipsSetting.vue"),
    meta: {
      "name": "AlarmTipsSetting",
      "parent": "Setting",
      "hidden": false
    }
  }, {
    path: "/Setting/SystemParams",
    name: "SystemParams",
    component: () => import("@/views/system/SystemParams.vue"),
    meta: {
      "name": "SystemParams",
      "parent": "Setting",
      "hidden": false
    }
  }, {
    path: "/Setting/PluginManager",
    name: "PluginManager",
    component: () => import("@/views/ops/PluginManager.vue"),
    meta: {
      "name": "PluginManager",
      "parent": "Setting",
      "hidden": false
    }
  }, {
    path: "/Setting/AIConfig",
    name: "AIConfig",
    component: () => import("@/views/ai/AiConfig.vue"),
    meta: {
      "name": "AIConfig",
      "parent": "Setting",
      "hidden": false
    }
  }, {
    path: "/Setting/AccessToken",
    name: "AccessToken",
    component: () => import("@/views/auth/AccessToken.vue"),
    meta: {
      "name": "AccessToken",
      "parent": "Setting",
      "hidden": false
    }
  }, {
    path: "/Journal",
    name: "Journal",
    component: () => import("@/views/ops/Journal.vue"),
    meta: {
      "name": "Journal",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/Journal/RuntimeJournal",
    name: "RuntimeJournal",
    component: () => import("@/views/ops/RuntimeJournal.vue"),
    meta: {
      "name": "RuntimeJournal",
      "parent": "Journal",
      "hidden": false
    }
  }, {
    path: "/Journal/OperationJournal",
    name: "OperationJournal",
    component: () => import("@/views/ops/OperationJournal.vue"),
    meta: {
      "name": "OperationJournal",
      "parent": "Journal",
      "hidden": false
    }
  }, {
    path: "/Help",
    name: "Help",
    component: () => import("@/views/system/Help.vue"),
    meta: {
      "name": "Help",
      "parent": "root",
      "hidden": false
    }
  }, {
    path: "/Help/AboutSystem",
    name: "AboutSystem",
    component: () => import("@/views/system/AboutSystem.vue"),
    meta: {
      "name": "AboutSystem",
      "parent": "Help",
      "hidden": false
    }
  }, {
    path: "/Help/SystemAuth",
    name: "SystemAuth",
    component: () => import("@/views/auth/SystemAuth.vue"),
    meta: {
      "name": "SystemAuth",
      "parent": "Help",
      "hidden": false
    }
  }, {
    path: "/Download",
    name: "hidden_Download",
    component: () => import("@/views/reporting/Reporting.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/MaintenanceDeviceArchive",
    name: "hidden_MaintenanceDeviceArchive",
    component: () => import("@/views/ops/MaintenanceDeviceArchive.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/MaintenanceMyWorkOrder",
    name: "hidden_MaintenanceMyWorkOrder",
    component: () => import("@/views/ops/MaintenanceMyWorkOrder.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/MaintenancePlan",
    name: "hidden_MaintenancePlan",
    component: () => import("@/views/ops/MaintenancePlan.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/MaintenanceRepair",
    name: "hidden_MaintenanceRepair",
    component: () => import("@/views/ops/MaintenanceRepair.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/MaintenanceWorkOrder",
    name: "hidden_MaintenanceWorkOrder",
    component: () => import("@/views/ops/MaintenanceWorkOrder.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/Project",
    name: "hidden_Project",
    component: () => import("@/views/system/Project.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/Publish",
    name: "hidden_Publish",
    component: () => import("@/views/device/DataRecipe.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/PublishedVersion",
    name: "hidden_PublishedVersion",
    component: () => import("@/views/device/DataRecipe.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/Retry",
    name: "hidden_Retry",
    component: () => import("@/views/device/DataRecipe.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/Run",
    name: "hidden_Run",
    component: () => import("@/views/device/DataRecipe.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/ScriptCompare",
    name: "hidden_ScriptCompare",
    component: () => import("@/views/ops/IsmScripts.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/Versions",
    name: "hidden_Versions",
    component: () => import("@/views/device/DataRecipe.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/project",
    name: "hidden_project",
    component: () => import("@/views/system/Project.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/FlowDesigner",
    redirect: "/FlowDesigner/new"
  }, {
    path: "/FlowDesigner/:flowUuid",
    name: "FlowDesigner",
    component: () => import("@/views/ops/FlowManager.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/FlowHelp",
    name: "FlowHelp",
    component: () => import("@/views/ops/FlowHelp.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/DisPlayEditor/:uid?",
    name: "hidden_DisPlayEditor",
    component: () => import("@/views/device/DisplayModelList.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/DisPlay3DEditor/:uid?",
    name: "hidden_DisPlay3DEditor",
    component: () => import("@/views/device/DigitalTwin.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/DisPlay3DPreview/:uid",
    name: "DisPlay3DPreview",
    component: () => import("@/views/device/DigitalTwin.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/DisPlay3DLogin/:uid",
    name: "DisPlay3DLogin",
    component: () => import("@/views/device/DigitalTwin.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/DisPlay3DRunApp/:uid?",
    name: "hidden_DisPlay3DRunApp",
    component: () => import("@/views/device/DigitalTwin.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/UserDisplayList/:uuid?",
    name: "hidden_UserDisplayList",
    component: () => import("@/views/device/UserDisplayModelList.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/AppRun/:uid?",
    name: "hidden_AppRun",
    component: () => import("@/views/device/UserDisplayModelList.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/ShareApp/:uid/:token",
    name: "ShareApp",
    component: () => import("@/views/device/UserDisplayModelList.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/Share3DApp/:uid/:token",
    name: "Share3DApp",
    component: () => import("@/views/device/DigitalTwin.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/AppLogin/:uid",
    name: "AppLogin",
    component: () => import("@/views/device/UserDisplayModelList.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/Real-timeAlarm",
    name: "hidden_RealTimeAlarm",
    component: () => import("@/views/ops/RealTimeAlarm.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/loginPhone",
    name: "loginPhone",
    component: () => import("@/views/auth/LoginPhone.vue"),
    meta: {
      public: true
    }
  }, {
    path: "/403",
    name: "hidden_403",
    component: () => import("@/views/ops/Error403.vue"),
    meta: {
      hidden: true
    }
  }, {
    path: "/404",
    name: "hidden_404",
    component: () => import("@/views/ops/Error404.vue"),
    meta: {
      hidden: true
    }
  }]
}, {
  path: "/403",
  name: "Forbidden",
  component: () => import("@/views/ops/Error403.vue"),
  meta: {
    public: true
  }
}, {
  path: "/404",
  name: "NotFound",
  component: () => import("@/views/ops/Error404.vue"),
  meta: {
    public: true
  }
}, {
  path: "/:pathMatch(.*)*",
  redirect: "/404"
}] as unknown as RouteRecordRaw[];
