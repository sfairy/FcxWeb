// any-boundary: restored decompiled module surface
// 由 contracts/ui_routes.json + conf/MenuConfig.json 生成；保留原始嵌套路径。
import Vue from "vue";
import Router from "vue-router";
import BasicLayout from "@/layouts/BasicLayout.vue";
import menuTitlesJson from "@/config/MenuTitles.json";
const menuTitles: Record<string, string> = menuTitlesJson as Record<string, string>;
Vue.use(Router);
const routes: any = [{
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
      "chunk": "chunk-6b2ec940.b96cef59.js",
      "hidden": false
    }
  }, {
    path: "/DataWarehouse",
    name: "DataWarehouse",
    component: () => import("@/views/reporting/DataWarehouse.vue"),
    meta: {
      "name": "DataWarehouse",
      "parent": "root",
      "chunk": "chunk-1149498d.a666db46.js",
      "hidden": false
    }
  }, {
    path: "/DeviceLibraryConfig",
    name: "DeviceLibraryConfig",
    component: () => import("@/views/device/DeviceLibraryConfig.vue"),
    meta: {
      "name": "DeviceLibraryConfig",
      "parent": "root",
      "chunk": "chunk-b7c20b10.5d2bd30e.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel",
    name: "DeviceModel",
    component: () => import("@/views/device/DeviceModel.vue"),
    meta: {
      "name": "DeviceModel",
      "parent": "root",
      "chunk": "chunk-ecd906dc.a2bed4e4.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SnmpModel",
    name: "SnmpModel",
    component: () => import("@/views/protocol/SnmpModel.vue"),
    meta: {
      "name": "SnmpModel",
      "parent": "DeviceModel",
      "chunk": "chunk-2f1178a7.4f9c2c64.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SnmpAdd",
    name: "SnmpAdd",
    component: () => import("@/views/protocol/SnmpAdd.vue"),
    meta: {
      "name": "SnmpAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-5649a8d4.a7eb39b5.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SnmpDetail/:uid?/:tab?",
    name: "SnmpDetail",
    component: () => import("@/views/protocol/SnmpDetail.vue"),
    meta: {
      "name": "SnmpDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-6cefdac7.3bc845bc.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/ModbusModel",
    name: "ModbusModel",
    component: () => import("@/views/protocol/ModbusModel.vue"),
    meta: {
      "name": "ModbusModel",
      "parent": "DeviceModel",
      "chunk": "chunk-ecd906dc.a2bed4e4.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/ModbusAdd",
    name: "ModbusAdd",
    component: () => import("@/views/protocol/ModbusAdd.vue"),
    meta: {
      "name": "ModbusAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-e7c80df0.8989436e.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/ModbusRegister/:uid?",
    name: "ModbusRegister",
    component: () => import("@/views/device/ModbusRegister.vue"),
    meta: {
      "name": "ModbusRegister",
      "parent": "DeviceModel",
      "chunk": "chunk-526c571c.223991cb.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/ModbusDetail/:uid?",
    name: "ModbusDetail",
    component: () => import("@/views/protocol/ModbusDetail.vue"),
    meta: {
      "name": "ModbusDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-d230a7cc.5c006372.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/DLT645Model",
    name: "DLT645Model",
    component: () => import("@/views/protocol/Dlt645Model.vue"),
    meta: {
      "name": "DLT645Model",
      "parent": "DeviceModel",
      "chunk": "chunk-a077461a.dc8c7300.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/DLT645ModelAdd",
    name: "DLT645ModelAdd",
    component: () => import("@/views/protocol/Dlt645ModelAdd.vue"),
    meta: {
      "name": "DLT645ModelAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-39bd376d.287e684c.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/DLT645ModelData/:uid?",
    name: "DLT645ModelData",
    component: () => import("@/views/protocol/Dlt645ModelData.vue"),
    meta: {
      "name": "DLT645ModelData",
      "parent": "DeviceModel",
      "chunk": "chunk-2fae5662.ddd0c16b.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/DLT645ModelDetail/:uid?",
    name: "DLT645ModelDetail",
    component: () => import("@/views/protocol/Dlt645ModelDetail.vue"),
    meta: {
      "name": "DLT645ModelDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-a7235d20.b72e7601.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/CJT188Model",
    name: "CJT188Model",
    component: () => import("@/views/protocol/Cjt188Model.vue"),
    meta: {
      "name": "CJT188Model",
      "parent": "DeviceModel",
      "chunk": "chunk-0fd68811.5200fca5.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/CJT188ModelAdd",
    name: "CJT188ModelAdd",
    component: () => import("@/views/protocol/Cjt188ModelAdd.vue"),
    meta: {
      "name": "CJT188ModelAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-147af5d8.07e84457.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/CJT188ModelData/:uid?",
    name: "CJT188ModelData",
    component: () => import("@/views/protocol/Cjt188ModelData.vue"),
    meta: {
      "name": "CJT188ModelData",
      "parent": "DeviceModel",
      "chunk": "chunk-96e306ba.6f0e92ee.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/CJT188ModelDetail/:uid?",
    name: "CJT188ModelDetail",
    component: () => import("@/views/protocol/Cjt188ModelDetail.vue"),
    meta: {
      "name": "CJT188ModelDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-16a6cfa0.3a3312d2.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/OPCUAModel",
    name: "OPCUAModel",
    component: () => import("@/views/protocol/OpcuaModel.vue"),
    meta: {
      "name": "OPCUAModel",
      "parent": "DeviceModel",
      "chunk": "chunk-45eff2f4.8d41587b.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/OpcuaAdd",
    name: "OpcuaAdd",
    component: () => import("@/views/protocol/OpcuaAdd.vue"),
    meta: {
      "name": "OpcuaAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-0056d488.63ff9af5.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/OpcuaNodeid/:uid?",
    name: "OpcuaNodeid",
    component: () => import("@/views/protocol/OpcuaNodeid.vue"),
    meta: {
      "name": "OpcuaNodeid",
      "parent": "DeviceModel",
      "chunk": "chunk-90d7de00.c621d64d.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/OpcuaDetail/:uid?",
    name: "OpcuaDetail",
    component: () => import("@/views/protocol/OpcuaDetail.vue"),
    meta: {
      "name": "OpcuaDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-79d1e12c.f4481219.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/MqttModel",
    name: "MqttModel",
    component: () => import("@/views/protocol/MqttModel.vue"),
    meta: {
      "name": "MqttModel",
      "parent": "DeviceModel",
      "chunk": "chunk-680d6813.49ed6b78.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/MqttAdd",
    name: "MqttAdd",
    component: () => import("@/views/protocol/MqttAdd.vue"),
    meta: {
      "name": "MqttAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-fbabfecc.b000e43a.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/MqttNodeid/:uid?",
    name: "MqttNodeid",
    component: () => import("@/views/protocol/MqttNodeid.vue"),
    meta: {
      "name": "MqttNodeid",
      "parent": "DeviceModel",
      "chunk": "chunk-fed404d8.be278559.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/MqttDetail/:uid?",
    name: "MqttDetail",
    component: () => import("@/views/protocol/MqttDetail.vue"),
    meta: {
      "name": "MqttDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-3b168c95.303a24fd.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SiemensS7Model",
    name: "SiemensS7Model",
    component: () => import("@/views/protocol/SiemensS7Model.vue"),
    meta: {
      "name": "SiemensS7Model",
      "parent": "DeviceModel",
      "chunk": "chunk-6f18a6cb.8ff23daa.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SimS7Add",
    name: "SimS7Add",
    component: () => import("@/views/protocol/SimS7Add.vue"),
    meta: {
      "name": "SimS7Add",
      "parent": "DeviceModel",
      "chunk": "chunk-50c1d684.d1975b34.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/S7DataList/:uid?",
    name: "S7DataList",
    component: () => import("@/views/protocol/S7DataList.vue"),
    meta: {
      "name": "S7DataList",
      "parent": "DeviceModel",
      "chunk": "chunk-cbfe987c.464ec5d8.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SimS7Detail/:uid?",
    name: "SimS7Detail",
    component: () => import("@/views/protocol/SimS7Detail.vue"),
    meta: {
      "name": "SimS7Detail",
      "parent": "DeviceModel",
      "chunk": "chunk-08618c7d.ac078ea4.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/FinsModel",
    name: "FinsModel",
    component: () => import("@/views/protocol/FinsModel.vue"),
    meta: {
      "name": "FinsModel",
      "parent": "DeviceModel",
      "chunk": "chunk-d1f5f36c.9be18831.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/FinsModelAdd",
    name: "FinsModelAdd",
    component: () => import("@/views/protocol/FinsModelAdd.vue"),
    meta: {
      "name": "FinsModelAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-85a4d0fe.0205bb32.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/FinsModelData/:uid?",
    name: "FinsModelData",
    component: () => import("@/views/protocol/FinsModelData.vue"),
    meta: {
      "name": "FinsModelData",
      "parent": "DeviceModel",
      "chunk": "chunk-aee62f38.19193960.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/FinsModelDetail/:uid?",
    name: "FinsModelDetail",
    component: () => import("@/views/protocol/FinsModelDetail.vue"),
    meta: {
      "name": "FinsModelDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-c5df8dae.c6b02d15.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/EthernetIPModel",
    name: "EthernetIPModel",
    component: () => import("@/views/protocol/EthernetIpModel.vue"),
    meta: {
      "name": "EthernetIPModel",
      "parent": "DeviceModel",
      "chunk": "chunk-3d171b74.4ab46d4a.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/EthernetIPModelAdd",
    name: "EthernetIPModelAdd",
    component: () => import("@/views/protocol/EthernetIpModelAdd.vue"),
    meta: {
      "name": "EthernetIPModelAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-7eb3b37b.b4f0eb1b.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/EthernetIPModelData/:uid?",
    name: "EthernetIPModelData",
    component: () => import("@/views/protocol/EthernetIpModelData.vue"),
    meta: {
      "name": "EthernetIPModelData",
      "parent": "DeviceModel",
      "chunk": "chunk-4b40e5c7.2660cfd2.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/EthernetIPModelDetail/:uid?",
    name: "EthernetIPModelDetail",
    component: () => import("@/views/protocol/EthernetIpModelDetail.vue"),
    meta: {
      "name": "EthernetIPModelDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-ae9c44ec.13f02b46.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/COMLIModel",
    name: "COMLIModel",
    component: () => import("@/views/protocol/ComliModel.vue"),
    meta: {
      "name": "COMLIModel",
      "parent": "DeviceModel",
      "chunk": "chunk-aee4c028.4241c58a.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/COMLIModelAdd",
    name: "COMLIModelAdd",
    component: () => import("@/views/protocol/ComliModelAdd.vue"),
    meta: {
      "name": "COMLIModelAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-52d7c5de.cb8dc2a3.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/COMLIModelData/:uid?",
    name: "COMLIModelData",
    component: () => import("@/views/protocol/ComliModelData.vue"),
    meta: {
      "name": "COMLIModelData",
      "parent": "DeviceModel",
      "chunk": "chunk-21af628d.351b50ff.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/COMLIModelDetail/:uid?",
    name: "COMLIModelDetail",
    component: () => import("@/views/protocol/ComliModelDetail.vue"),
    meta: {
      "name": "COMLIModelDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-08048f9e.9af2f93e.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC104Model",
    name: "IEC104Model",
    component: () => import("@/views/protocol/Iec104Model.vue"),
    meta: {
      "name": "IEC104Model",
      "parent": "DeviceModel",
      "chunk": "chunk-9688f356.cfbaa133.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC104ModelAdd",
    name: "IEC104ModelAdd",
    component: () => import("@/views/protocol/Iec104ModelAdd.vue"),
    meta: {
      "name": "IEC104ModelAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-1a261b2e.0d455174.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC104ModelData/:uid?",
    name: "IEC104ModelData",
    component: () => import("@/views/protocol/Iec104ModelData.vue"),
    meta: {
      "name": "IEC104ModelData",
      "parent": "DeviceModel",
      "chunk": "chunk-10f08b93.8b966a45.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC104ModelDetail/:uid?",
    name: "IEC104ModelDetail",
    component: () => import("@/views/protocol/Iec104ModelDetail.vue"),
    meta: {
      "name": "IEC104ModelDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-8d2a6c4c.f5a4cf74.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC61850Model",
    name: "IEC61850Model",
    component: () => import("@/views/protocol/Iec61850Model.vue"),
    meta: {
      "name": "IEC61850Model",
      "parent": "DeviceModel",
      "chunk": "chunk-564ed563.a879f6e8.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC61850Add",
    name: "IEC61850Add",
    component: () => import("@/views/protocol/Iec61850Add.vue"),
    meta: {
      "name": "IEC61850Add",
      "parent": "DeviceModel",
      "chunk": "chunk-66e92962.0657ac08.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC61850Nodeid/:uid?",
    name: "IEC61850Nodeid",
    component: () => import("@/views/protocol/Iec61850Nodeid.vue"),
    meta: {
      "name": "IEC61850Nodeid",
      "parent": "DeviceModel",
      "chunk": "chunk-2a594189.b0ab92f4.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/IEC61850Detail/:uid?",
    name: "IEC61850Detail",
    component: () => import("@/views/protocol/Iec61850Detail.vue"),
    meta: {
      "name": "IEC61850Detail",
      "parent": "DeviceModel",
      "chunk": "chunk-9d01ef58.4eb1a062.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/BACnetModel",
    name: "BACnetModel",
    component: () => import("@/views/protocol/BacnetModel.vue"),
    meta: {
      "name": "BACnetModel",
      "parent": "DeviceModel",
      "chunk": "chunk-bc524b0c.7af2a8c6.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/BACnetAdd",
    name: "BACnetAdd",
    component: () => import("@/views/protocol/BacnetAdd.vue"),
    meta: {
      "name": "BACnetAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-ea9124b2.6606c06a.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/BACnetNodeid/:uid?",
    name: "BACnetNodeid",
    component: () => import("@/views/protocol/BacnetNodeid.vue"),
    meta: {
      "name": "BACnetNodeid",
      "parent": "DeviceModel",
      "chunk": "chunk-15da4430.47320a08.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/BACnetDetail/:uid?",
    name: "BACnetDetail",
    component: () => import("@/views/protocol/BacnetDetail.vue"),
    meta: {
      "name": "BACnetDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-711dd816.ed940b19.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/RestFulModel",
    name: "RestFulModel",
    component: () => import("@/views/device/RestfulModel.vue"),
    meta: {
      "name": "RestFulModel",
      "parent": "DeviceModel",
      "chunk": "chunk-5df0c647.e766bbc2.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/RestFulData/:uid?",
    name: "RestFulData",
    component: () => import("@/views/device/RestfulData.vue"),
    meta: {
      "name": "RestFulData",
      "parent": "DeviceModel",
      "chunk": "chunk-5ec96e96.d2c7f4c4.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/HJ212Model",
    name: "HJ212Model",
    component: () => import("@/views/protocol/Hj212Model.vue"),
    meta: {
      "name": "HJ212Model",
      "parent": "DeviceModel",
      "chunk": "chunk-0282ea8e.a7c70a43.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/HJ212Add",
    name: "HJ212Add",
    component: () => import("@/views/protocol/Hj212Add.vue"),
    meta: {
      "name": "HJ212Add",
      "parent": "DeviceModel",
      "chunk": "chunk-4a15451e.f5c1c387.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/HJ212Nodeid/:uid?",
    name: "HJ212Nodeid",
    component: () => import("@/views/protocol/Hj212Nodeid.vue"),
    meta: {
      "name": "HJ212Nodeid",
      "parent": "DeviceModel",
      "chunk": "chunk-247518ea.db3fbb23.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/HJ212Detail/:uid?",
    name: "HJ212Detail",
    component: () => import("@/views/protocol/Hj212Detail.vue"),
    meta: {
      "name": "HJ212Detail",
      "parent": "DeviceModel",
      "chunk": "chunk-49ea1512.c0021e4f.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SL651Model",
    name: "SL651Model",
    component: () => import("@/views/protocol/Sl651Model.vue"),
    meta: {
      "name": "SL651Model",
      "parent": "DeviceModel",
      "chunk": "chunk-2d9e4e94.51e7ffe0.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SL651ModelAdd",
    name: "SL651ModelAdd",
    component: () => import("@/views/protocol/Sl651ModelAdd.vue"),
    meta: {
      "name": "SL651ModelAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-07743724.63f1c9a8.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SL651ModelData/:uid?",
    name: "SL651ModelData",
    component: () => import("@/views/protocol/Sl651ModelData.vue"),
    meta: {
      "name": "SL651ModelData",
      "parent": "DeviceModel",
      "chunk": "chunk-16a38ca8.5f00b875.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SL651ModelDetail/:uid?",
    name: "SL651ModelDetail",
    component: () => import("@/views/protocol/Sl651ModelDetail.vue"),
    meta: {
      "name": "SL651ModelDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-1c60adb0.016bf948.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/VirtualDevice",
    name: "VirtualDevice",
    component: () => import("@/views/device/VirtualDevice.vue"),
    meta: {
      "name": "VirtualDevice",
      "parent": "DeviceModel",
      "chunk": "chunk-363712c6.591d8756.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/VirtualDeviceData/:uid?",
    name: "VirtualDeviceData",
    component: () => import("@/views/device/VirtualDeviceData.vue"),
    meta: {
      "name": "VirtualDeviceData",
      "parent": "DeviceModel",
      "chunk": "chunk-5b3be599.bde53c2b.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/DeviceCustomData",
    name: "DeviceCustomData",
    component: () => import("@/views/device/DeviceCustomData.vue"),
    meta: {
      "name": "DeviceCustomData",
      "parent": "DeviceModel",
      "chunk": "chunk-268c84ec.b7ae441f.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/SystemData",
    name: "SystemData",
    component: () => import("@/views/system/SystemData.vue"),
    meta: {
      "name": "SystemData",
      "parent": "DeviceModel",
      "chunk": "chunk-0f1374f1.cfdee4a4.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/StaticDataAdd",
    name: "StaticDataAdd",
    component: () => import("@/views/device/StaticDataAdd.vue"),
    meta: {
      "name": "StaticDataAdd",
      "parent": "DeviceModel",
      "chunk": "chunk-e8e26c4a.f89a316a.js",
      "hidden": false
    }
  }, {
    path: "/DeviceModel/StaticDataDetail/:uid?",
    name: "StaticDataDetail",
    component: () => import("@/views/device/StaticDataDetail.vue"),
    meta: {
      "name": "StaticDataDetail",
      "parent": "DeviceModel",
      "chunk": "chunk-3057943c.38e768d6.js",
      "hidden": false
    }
  }, {
    path: "/Application",
    name: "Application",
    component: () => import("@/views/system/Application.vue"),
    meta: {
      "name": "Application",
      "parent": "root",
      "chunk": "chunk-cc2f2818.1df1edfb.js",
      "hidden": false
    }
  }, {
    path: "/DigitalTwin",
    name: "DigitalTwin",
    component: () => import("@/views/device/DigitalTwin.vue"),
    meta: {
      "name": "DigitalTwin",
      "parent": "root",
      "chunk": "chunk-529d74c6.a5d60f7f.js",
      "hidden": false
    }
  }, {
    path: "/AIGenerate",
    name: "AIGenerate",
    component: () => import("@/views/ai/AiGenerate.vue"),
    meta: {
      "name": "AIGenerate",
      "parent": "root",
      "chunk": "chunk-21f27fea.8e9cadc4.js",
      "hidden": false
    }
  }, {
    path: "/VideoManager",
    name: "VideoManager",
    component: () => import("@/views/video/VideoManager.vue"),
    meta: {
      "name": "VideoManager",
      "parent": "root",
      "chunk": "chunk-4b676efd.5dab3c88.js",
      "hidden": false
    }
  }, {
    path: "/VideoManager/videoScreen",
    name: "videoScreen",
    component: () => import("@/views/video/VideoScreen.vue"),
    meta: {
      "name": "videoScreen",
      "parent": "VideoManager",
      "chunk": "chunk-d765496e.f9606cb6.js",
      "hidden": false
    }
  }, {
    path: "/VideoManager/videoList",
    name: "videoList",
    component: () => import("@/views/video/VideoList.vue"),
    meta: {
      "name": "videoList",
      "parent": "VideoManager",
      "chunk": "chunk-4b676efd.5dab3c88.js",
      "hidden": false
    }
  }, {
    path: "/VideoManager/videoAnalysis",
    name: "videoAnalysis",
    component: () => import("@/views/video/VideoAnalysis.vue"),
    meta: {
      "name": "videoAnalysis",
      "parent": "VideoManager",
      "chunk": "chunk-59a81916.4ba275e5.js",
      "hidden": false
    }
  }, {
    path: "/VideoManager/videoAlarms",
    name: "videoAlarms",
    component: () => import("@/views/video/VideoAlarms.vue"),
    meta: {
      "name": "videoAlarms",
      "parent": "VideoManager",
      "chunk": "chunk-1a3d0350.7cc3c406.js",
      "hidden": false
    }
  }, {
    path: "/VideoManager/GB28181Server",
    name: "GB28181Server",
    component: () => import("@/views/protocol/Gb28181Server.vue"),
    meta: {
      "name": "GB28181Server",
      "parent": "VideoManager",
      "chunk": "chunk-50efc86c.835af754.js",
      "hidden": false
    }
  }, {
    path: "/VideoManager/GB28181Device",
    name: "GB28181Device",
    component: () => import("@/views/device/Gb28181Device.vue"),
    meta: {
      "name": "GB28181Device",
      "parent": "VideoManager",
      "chunk": "chunk-60b40c32.4023c176.js",
      "hidden": false
    }
  }, {
    path: "/RealTimeAlarm",
    name: "RealTimeAlarm",
    component: () => import("@/views/ops/RealTimeAlarm.vue"),
    meta: {
      "name": "RealTimeAlarm",
      "parent": "root",
      "chunk": "chunk-15063817.66073421.js",
      "hidden": false
    }
  }, {
    path: "/AlarmStrategy",
    name: "AlarmStrategy",
    component: () => import("@/views/ops/AlarmStrategy.vue"),
    meta: {
      "name": "AlarmStrategy",
      "parent": "root",
      "chunk": "chunk-6acfd16a.6c77d986.js",
      "hidden": false
    }
  }, {
    path: "/AlarmStrategy/ModelTrigger",
    name: "ModelTrigger",
    component: () => import("@/views/ops/ModelTrigger.vue"),
    meta: {
      "name": "ModelTrigger",
      "parent": "AlarmStrategy",
      "chunk": "chunk-e95054a0.d1ad2a30.js",
      "hidden": false
    }
  }, {
    path: "/AlarmStrategy/AlarmRestoreMask",
    name: "AlarmRestoreMask",
    component: () => import("@/views/ops/AlarmRestoreMask.vue"),
    meta: {
      "name": "AlarmRestoreMask",
      "parent": "AlarmStrategy",
      "chunk": "chunk-4d69e510.4f2a5d11.js",
      "hidden": false
    }
  }, {
    path: "/TaskPlan",
    name: "TaskPlan",
    component: () => import("@/views/ops/TaskPlan.vue"),
    meta: {
      "name": "TaskPlan",
      "parent": "root",
      "chunk": "chunk-ecf3f2d0.1610690d.js",
      "hidden": false
    }
  }, {
    path: "/DataRecipe",
    name: "DataRecipe",
    component: () => import("@/views/device/DataRecipe.vue"),
    meta: {
      "name": "DataRecipe",
      "parent": "root",
      "chunk": "chunk-1ce8e6ca.b80e84b0.js",
      "hidden": false
    }
  }, {
    path: "/FlowManager",
    name: "FlowManager",
    component: () => import("@/views/ops/FlowManager.vue"),
    meta: {
      "name": "FlowManager",
      "parent": "root",
      "chunk": "chunk-2efa0fff.ddf13326.js",
      "hidden": false
    }
  }, {
    path: "/ISMScripts",
    name: "ISMScripts",
    component: () => import("@/views/ops/IsmScripts.vue"),
    meta: {
      "name": "ISMScripts",
      "parent": "root",
      "chunk": "chunk-7a570b72.188b7aba.js",
      "hidden": false
    }
  }, {
    path: "/DataPush",
    name: "DataPush",
    component: () => import("@/views/device/DataPush.vue"),
    meta: {
      "name": "DataPush",
      "parent": "root",
      "chunk": "chunk-19ce8902.68dbf104.js",
      "hidden": false
    }
  }, {
    path: "/DataPush/DataTemplete",
    name: "DataTemplete",
    component: () => import("@/views/device/DataTemplate.vue"),
    meta: {
      "name": "DataTemplete",
      "parent": "DataPush",
      "chunk": "chunk-19ce8902.68dbf104.js",
      "hidden": false
    }
  }, {
    path: "/DataPush/IEC104DataTemplete",
    name: "IEC104DataTemplete",
    component: () => import("@/views/device/Iec104DataTemplate.vue"),
    meta: {
      "name": "IEC104DataTemplete",
      "parent": "DataPush",
      "chunk": "chunk-939d2f42.7ef6e0a8.js",
      "hidden": false
    }
  }, {
    path: "/DataPush/IEC104TempleteData/:uid?",
    name: "IEC104TempleteData",
    component: () => import("@/views/device/Iec104TemplateData.vue"),
    meta: {
      "name": "IEC104TempleteData",
      "parent": "DataPush",
      "chunk": "chunk-10f08b93.8b966a45.js",
      "hidden": false
    }
  }, {
    path: "/DataPush/ModbusDataTemplete",
    name: "ModbusDataTemplete",
    component: () => import("@/views/device/ModbusDataTemplate.vue"),
    meta: {
      "name": "ModbusDataTemplete",
      "parent": "DataPush",
      "chunk": "chunk-f5ca547c.535be5f7.js",
      "hidden": false
    }
  }, {
    path: "/DataPush/ModbusTempleteData/:uid?",
    name: "ModbusTempleteData",
    component: () => import("@/views/device/ModbusTemplateData.vue"),
    meta: {
      "name": "ModbusTempleteData",
      "parent": "DataPush",
      "chunk": "chunk-4b4cd997.4c6dfb9c.js",
      "hidden": false
    }
  }, {
    path: "/DataPush/DataInterface",
    name: "DataInterface",
    component: () => import("@/views/protocol/DataInterface.vue"),
    meta: {
      "name": "DataInterface",
      "parent": "DataPush",
      "chunk": "chunk-bb19547e.c688ac62.js",
      "hidden": false
    }
  }, {
    path: "/Reporting",
    name: "Reporting",
    component: () => import("@/views/reporting/Reporting.vue"),
    meta: {
      "name": "Reporting",
      "parent": "root",
      "chunk": "chunk-195292e5.b2076622.js",
      "hidden": false
    }
  }, {
    path: "/Reporting/AlarmHistory",
    name: "AlarmHistory",
    component: () => import("@/views/ops/AlarmHistory.vue"),
    meta: {
      "name": "AlarmHistory",
      "parent": "Reporting",
      "chunk": "chunk-61fd7dd5.20444466.js",
      "hidden": false
    }
  }, {
    path: "/Reporting/DataHistory",
    name: "DataHistory",
    component: () => import("@/views/reporting/DataHistory.vue"),
    meta: {
      "name": "DataHistory",
      "parent": "Reporting",
      "chunk": "chunk-1149498d.a666db46.js",
      "hidden": false
    }
  }, {
    path: "/Reporting/DataHistoryReport",
    name: "DataHistoryReport",
    component: () => import("@/views/reporting/DataHistoryReport.vue"),
    meta: {
      "name": "DataHistoryReport",
      "parent": "Reporting",
      "chunk": "chunk-3a5a3884.6c69e03b.js",
      "hidden": false
    }
  }, {
    path: "/Reporting/SqlReportTemplate",
    name: "SqlReportTemplate",
    component: () => import("@/views/reporting/SqlReportTemplate.vue"),
    meta: {
      "name": "SqlReportTemplate",
      "parent": "Reporting",
      "chunk": "chunk-48dc2045.7323c40b.js",
      "hidden": false
    }
  }, {
    path: "/Reporting/DiyReport",
    name: "DiyReport",
    component: () => import("@/views/reporting/DiyReport.vue"),
    meta: {
      "name": "DiyReport",
      "parent": "Reporting",
      "chunk": "chunk-21c45e5a.e587acfc.js",
      "hidden": false
    }
  }, {
    path: "/Reporting/DiyReportTemplete",
    name: "DiyReportTemplete",
    component: () => import("@/views/reporting/DiyReportTemplate.vue"),
    meta: {
      "name": "DiyReportTemplete",
      "parent": "Reporting",
      "chunk": "chunk-21c45e5a.e587acfc.js",
      "hidden": false
    }
  }, {
    path: "/Reporting/ReportTempleteContent/:uuid?",
    name: "ReportTempleteContent",
    component: () => import("@/views/reporting/ReportTemplateContent.vue"),
    meta: {
      "name": "ReportTempleteContent",
      "parent": "Reporting",
      "chunk": "chunk-195292e5.b2076622.js",
      "hidden": false
    }
  }, {
    path: "/CustomReport",
    name: "CustomReport",
    component: () => import("@/views/reporting/CustomReport.vue"),
    meta: {
      "name": "CustomReport",
      "parent": "root",
      "chunk": "chunk-1d3a4fdc.dc7b16e3.js",
      "hidden": false
    }
  }, {
    path: "/CustomReportDesigner/:uuid?",
    name: "CustomReportDesigner",
    component: () => import("@/views/reporting/CustomReportDesigner.vue"),
    meta: {
      "name": "CustomReportDesigner",
      "parent": "root",
      "chunk": "chunk-f30b4c2c.eb3c383f.js",
      "hidden": true
    }
  }, {
    path: "/CustomReportPreview/:uuid?",
    name: "CustomReportPreview",
    component: () => import("@/views/reporting/CustomReportPreview.vue"),
    meta: {
      "name": "CustomReportPreview",
      "parent": "root",
      "chunk": "chunk-f30b4c2c.eb3c383f.js",
      "hidden": true
    }
  }, {
    path: "/Maintenance",
    name: "Maintenance",
    component: () => import("@/views/ops/Maintenance.vue"),
    meta: {
      "name": "Maintenance",
      "parent": "root",
      "chunk": "chunk-0cf8d0db.e1725e31.js",
      "hidden": false
    }
  }, {
    path: "/Maintenance/MaintenancePlan",
    name: "MaintenancePlan",
    component: () => import("@/views/ops/MaintenancePlan.vue"),
    meta: {
      "name": "MaintenancePlan",
      "parent": "Maintenance",
      "chunk": "chunk-0cf8d0db.e1725e31.js",
      "hidden": false
    }
  }, {
    path: "/Maintenance/MaintenanceRepair",
    name: "MaintenanceRepair",
    component: () => import("@/views/ops/MaintenanceRepair.vue"),
    meta: {
      "name": "MaintenanceRepair",
      "parent": "Maintenance",
      "chunk": "chunk-0cf8d0db.e1725e31.js",
      "hidden": false
    }
  }, {
    path: "/Maintenance/MaintenanceWorkOrder",
    name: "MaintenanceWorkOrder",
    component: () => import("@/views/ops/MaintenanceWorkOrder.vue"),
    meta: {
      "name": "MaintenanceWorkOrder",
      "parent": "Maintenance",
      "chunk": "chunk-0cf8d0db.e1725e31.js",
      "hidden": false
    }
  }, {
    path: "/Maintenance/MaintenanceMyWorkOrder",
    name: "MaintenanceMyWorkOrder",
    component: () => import("@/views/ops/MaintenanceMyWorkOrder.vue"),
    meta: {
      "name": "MaintenanceMyWorkOrder",
      "parent": "Maintenance",
      "chunk": "chunk-0cf8d0db.e1725e31.js",
      "hidden": false
    }
  }, {
    path: "/Maintenance/MaintenanceDeviceArchive",
    name: "MaintenanceDeviceArchive",
    component: () => import("@/views/ops/MaintenanceDeviceArchive.vue"),
    meta: {
      "name": "MaintenanceDeviceArchive",
      "parent": "Maintenance",
      "chunk": "chunk-0cf8d0db.e1725e31.js",
      "hidden": false
    }
  }, {
    path: "/Network",
    name: "Network",
    component: () => import("@/views/protocol/Network.vue"),
    meta: {
      "name": "Network",
      "parent": "root",
      "chunk": "chunk-20d25c45.0e6f7f35.js",
      "hidden": false
    }
  }, {
    path: "/Network/SystemNetwork",
    name: "SystemNetwork",
    component: () => import("@/views/system/SystemNetwork.vue"),
    meta: {
      "name": "SystemNetwork",
      "parent": "Network",
      "chunk": "chunk-29cd85f2.89531bfb.js",
      "hidden": false
    }
  }, {
    path: "/Network/ISMNetwork",
    name: "ISMNetwork",
    component: () => import("@/views/protocol/IsmNetwork.vue"),
    meta: {
      "name": "ISMNetwork",
      "parent": "Network",
      "chunk": "chunk-20d25c45.0e6f7f35.js",
      "hidden": false
    }
  }, {
    path: "/Network/Redundancy",
    name: "Redundancy",
    component: () => import("@/views/ops/Redundancy.vue"),
    meta: {
      "name": "Redundancy",
      "parent": "Network",
      "chunk": "chunk-5a871558.d84a266b.js",
      "hidden": false
    }
  }, {
    path: "/DataBase",
    name: "DataBase",
    component: () => import("@/views/reporting/Database.vue"),
    meta: {
      "name": "DataBase",
      "parent": "root",
      "chunk": "chunk-7ba2c7b0.3c4ef19b.js",
      "hidden": false
    }
  }, {
    path: "/DataBase/DbManager",
    name: "DbManager",
    component: () => import("@/views/reporting/Database.vue"),
    meta: {
      "name": "DbManager",
      "parent": "DataBase",
      "chunk": "chunk-7ba2c7b0.3c4ef19b.js",
      "hidden": false
    }
  }, {
    path: "/DataBase/HistoryManager",
    name: "HistoryManager",
    component: () => import("@/views/ops/HistoryManager.vue"),
    meta: {
      "name": "HistoryManager",
      "parent": "DataBase",
      "chunk": "chunk-265e6bd4.8237599a.js",
      "hidden": false
    }
  }, {
    path: "/Setting",
    name: "Setting",
    component: () => import("@/views/system/Setting.vue"),
    meta: {
      "name": "Setting",
      "parent": "root",
      "chunk": "chunk-aac288d0.007196e1.js",
      "hidden": false
    }
  }, {
    path: "/Setting/Account",
    name: "Account",
    component: () => import("@/views/system/Account.vue"),
    meta: {
      "name": "Account",
      "parent": "Setting",
      "chunk": "chunk-5f0fdb1b.ac8f1e89.js",
      "hidden": false
    }
  }, {
    path: "/Setting/UserAdd",
    name: "UserAdd",
    component: () => import("@/views/system/UserAdd.vue"),
    meta: {
      "name": "UserAdd",
      "parent": "Setting",
      "chunk": "chunk-20ddf892.468894b1.js",
      "hidden": false
    }
  }, {
    path: "/Setting/UserManager",
    name: "UserManager",
    component: () => import("@/views/system/UserManager.vue"),
    meta: {
      "name": "UserManager",
      "parent": "Setting",
      "chunk": "chunk-4f8e5e61.7e1a503b.js",
      "hidden": false
    }
  }, {
    path: "/Setting/RoleManager",
    name: "RoleManager",
    component: () => import("@/views/system/RoleManager.vue"),
    meta: {
      "name": "RoleManager",
      "parent": "Setting",
      "chunk": "chunk-4647540c.7afe2d0d.js",
      "hidden": false
    }
  }, {
    path: "/Setting/MenuManager",
    name: "MenuManager",
    component: () => import("@/views/system/MenuManager.vue"),
    meta: {
      "name": "MenuManager",
      "parent": "Setting",
      "chunk": "chunk-cc2f2818.1df1edfb.js",
      "hidden": false
    }
  }, {
    path: "/Setting/AlarmTipsSetting",
    name: "AlarmTipsSetting",
    component: () => import("@/views/ops/AlarmTipsSetting.vue"),
    meta: {
      "name": "AlarmTipsSetting",
      "parent": "Setting",
      "chunk": "chunk-4d69e510.4f2a5d11.js",
      "hidden": false
    }
  }, {
    path: "/Setting/SystemParams",
    name: "SystemParams",
    component: () => import("@/views/system/SystemParams.vue"),
    meta: {
      "name": "SystemParams",
      "parent": "Setting",
      "chunk": "chunk-aac288d0.007196e1.js",
      "hidden": false
    }
  }, {
    path: "/Setting/PluginManager",
    name: "PluginManager",
    component: () => import("@/views/ops/PluginManager.vue"),
    meta: {
      "name": "PluginManager",
      "parent": "Setting",
      "chunk": "chunk-2d946314.6ccf4bf4.js",
      "hidden": false
    }
  }, {
    path: "/Setting/AIConfig",
    name: "AIConfig",
    component: () => import("@/views/ai/AiConfig.vue"),
    meta: {
      "name": "AIConfig",
      "parent": "Setting",
      "chunk": "chunk-0c748950.a77b5cbb.js",
      "hidden": false
    }
  }, {
    path: "/Setting/AccessToken",
    name: "AccessToken",
    component: () => import("@/views/auth/AccessToken.vue"),
    meta: {
      "name": "AccessToken",
      "parent": "Setting",
      "chunk": "chunk-459c19b3.45ee6cdd.js",
      "hidden": false
    }
  }, {
    path: "/Journal",
    name: "Journal",
    component: () => import("@/views/ops/Journal.vue"),
    meta: {
      "name": "Journal",
      "parent": "root",
      "chunk": "chunk-4c6e76a8.0029b7d9.js",
      "hidden": false
    }
  }, {
    path: "/Journal/RuntimeJournal",
    name: "RuntimeJournal",
    component: () => import("@/views/ops/RuntimeJournal.vue"),
    meta: {
      "name": "RuntimeJournal",
      "parent": "Journal",
      "chunk": "chunk-4c6e76a8.0029b7d9.js",
      "hidden": false
    }
  }, {
    path: "/Journal/OperationJournal",
    name: "OperationJournal",
    component: () => import("@/views/ops/OperationJournal.vue"),
    meta: {
      "name": "OperationJournal",
      "parent": "Journal",
      "chunk": "chunk-405d520e.36e0145a.js",
      "hidden": false
    }
  }, {
    path: "/Help",
    name: "Help",
    component: () => import("@/views/system/Help.vue"),
    meta: {
      "name": "Help",
      "parent": "root",
      "chunk": "chunk-4ff7b317.e7260860.js",
      "hidden": false
    }
  }, {
    path: "/Help/AboutSystem",
    name: "AboutSystem",
    component: () => import("@/views/system/AboutSystem.vue"),
    meta: {
      "name": "AboutSystem",
      "parent": "Help",
      "chunk": "chunk-4f23a5e4.40b6af9f.js",
      "hidden": false
    }
  }, {
    path: "/Help/SystemAuth",
    name: "SystemAuth",
    component: () => import("@/views/auth/SystemAuth.vue"),
    meta: {
      "name": "SystemAuth",
      "parent": "Help",
      "chunk": "chunk-775e92b5.18626121.js",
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
  path: "*",
  redirect: "/404"
}];
const router: any = new Router({
  mode: "history",
  routes
});
router.beforeEach((to?: any, from?: any, next?: any) => {
  const token: any = localStorage.getItem("ism-token");
  if (to.meta && to.meta.public) return next();
  if (!token && to.path !== "/login") return next({
    path: "/login",
    query: {
      redirect: to.fullPath
    }
  });
  // 页面标题：路由名优先映射原始中文标题
  const meta: any = to.meta || {};
  const entityName: any = meta.name || to.name;
  const title: any = menuTitles[entityName] || meta.title;
  if (title) document.title = title + " - ISM 工业监控平台";
  next();
});
export default router;
