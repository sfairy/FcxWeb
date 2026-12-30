#!/usr/bin/env node
// Wire recovered Vue components into router view wrappers under frontend/src/views/.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const VIEWS = path.join(ROOT, 'frontend/src/views');
const REC = path.join(ROOT, 'frontend/src/components/recovered');

const map = {
  aIConfig: 'AIConfig',
  aboutSystem: 'SystemParams__chunk-4f23a5e4',
  accessToken: 'ApiToken',
  account: 'BasicSetting',
  alarmHistory: 'AlarmHistory',
  alarmTipsSetting: 'AlarmTips',
  bACnetAdd: 'BacnetModelAdd',
  bACnetDetail: 'BACnetModelDetail',
  bACnetModel: 'MQTTModelList__chunk-bc524b0c',
  bACnetNodeid: 'BACnetModelNodeID',
  cJT188Model: 'ModbusModelList__chunk-0fd68811',
  cJT188ModelAdd: 'ModbusModelAdd__chunk-147af5d8',
  cJT188ModelDetail: 'ModbusModelImport__chunk-16a6cfa0',
  cOMLIModel: 'COMLIModel',
  cOMLIModelAdd: 'COMLIModelAdd',
  cOMLIModelData: 'COMLIModelData',
  cOMLIModelDetail: 'COMLIModelDetail',
  customReportDesigner: 'CustomReportDesigner',
  customReportPreview: 'CustomReportPreview',
  dLT645Model: 'ModbusModelList__chunk-a077461a',
  dLT645ModelAdd: 'ModbusModelAdd__chunk-39bd376d',
  dLT645ModelDetail: 'ModbusModelImport__chunk-a7235d20',
  dashboard: 'Analysis',
  dataHistory: 'DataHistory',
  dataHistoryReport: 'DataHistoryQueryReport',
  dataInterface: 'DataInterface',
  dataRecipe: 'CronEditor',
  dataTemplete: 'DataTemplete__chunk-19ce8902',
  deviceCustomData: 'CustomDataModel',
  digitalTwin: 'ISM3DAppList',
  diyReportTemplete: 'diyDataHistoryTemplete',
  error403: 'Exp403',
  error404: 'Exp404',
  ethernetIPModel: 'EthernetIPModel',
  ethernetIPModelAdd: 'EthernetIPModelAdd',
  ethernetIPModelData: 'EthernetIPModelData',
  ethernetIPModelDetail: 'EthernetIPModelDetail',
  finsModel: 'FinsModel',
  finsModelAdd: 'FinsModelAdd',
  finsModelData: 'FinsModelData',
  finsModelDetail: 'FinsModelDetail',
  flowManager: 'FlowFieldEditor',
  gB28181Server: 'GB28181ServerConfig',
  hJ212Add: 'HJ212ModelAdd',
  hJ212Detail: 'HJ212ModelDetail',
  hJ212Model: 'HJ212ModelList',
  hJ212Nodeid: 'HJ212ModelNodeID',
  help: 'help',
  iEC104DataTemplete: 'DataTemplete__chunk-939d2f42',
  iEC104Model: 'ModbusModelList__chunk-9688f356',
  iEC104ModelAdd: 'ModbusModelAdd__chunk-1a261b2e',
  iEC104ModelDetail: 'ModbusModelImport__chunk-8d2a6c4c',
  iEC104TempleteData: 'IEC104PushData',
  iEC61850Add: 'IEC61850ModelAdd',
  iEC61850Detail: 'OPCUAModelDetail__chunk-9d01ef58',
  iEC61850Model: 'IEC61850ModelList',
  iEC61850Nodeid: 'IEC61850ModelNodeID',
  iSMNetwork: 'ISMNode',
  iSMScripts: 'ScriptsList',
  login: 'Login__chunk-57afff20',
  maintenance: 'MaintenancePage',
  maintenanceDeviceArchive: 'MaintenancePage',
  maintenanceMyWorkOrder: 'MaintenancePage',
  maintenancePlan: 'MaintenancePage',
  maintenanceRepair: 'MaintenancePage',
  maintenanceWorkOrder: 'MaintenancePage',
  menuManager: 'MenuManager',
  modbusAdd: 'ModbusModelAdd__chunk-e7c80df0',
  modbusDataTemplete: 'ModbusTcpDataTemplete',
  modbusDetail: 'ModbusModelImport__chunk-d230a7cc',
  modbusModel: 'ModbusModelList__chunk-ecd906dc',
  modbusRegister: 'ModbusModelRegister',
  modbusTempleteData: 'ModbusTcpPushData',
  mqttAdd: 'MqttModelAdd',
  mqttDetail: 'MqttModelDetail',
  mqttModel: 'MQTTModelList__chunk-680d6813',
  mqttNodeid: 'MQTTModelNodeID',
  oPCUAModel: 'OpcuaModelList',
  opcuaAdd: 'OpcuaModelAdd',
  opcuaDetail: 'OPCUAModelDetail__chunk-79d1e12c',
  opcuaNodeid: 'OpcuaModelNodeID',
  operationJournal: 'OperationLogger',
  pluginManager: 'PluginManager',
  realTimeAlarm: 'CurrentAlarm__chunk-15063817',
  redundancy: 'RedundancySettings',
  reportTempleteContent: 'CustomReportRuntimePanel',
  restFulData: 'RESTFulDataList',
  restFulModel: 'RESTFulModel',
  roleManager: 'RoleManager',
  runtimeJournal: 'RuntimeLog',
  s7DataList: 'SimS7DataList',
  sL651Model: 'SL651Model',
  sL651ModelAdd: 'SL651ModelAdd',
  sL651ModelData: 'SL651Data',
  sL651ModelDetail: 'SL651ModelDetail',
  siemensS7Model: 'SimS7ModelList',
  simS7Add: 'SimS7ModelAdd',
  simS7Detail: 'ModbusModelImport__chunk-08618c7d',
  snmpAdd: 'BasicForm',
  snmpDetail: 'SnmpModelImport',
  snmpModel: 'SnmpModelList',
  sqlReportTemplate: 'SQLDataHistoryTemplete',
  staticDataAdd: 'StaticModelAdd',
  staticDataDetail: 'StaticModelDetail',
  systemAuth: 'SystemParams__chunk-775e92b5',
  systemData: 'StaticModel',
  systemParams: 'SystemParams__chunk-0cd8bb5a',
  taskPlan: 'TaskPlan',
  userAdd: 'UserAdd__chunk-20ddf892',
  userManager: 'UserAdd__chunk-4f8e5e61',
  videoAlarms: 'VideoAlarms',
  videoAnalysis: 'VideoAnalysis',
  videoList: 'VideoManager__chunk-4b676efd',
  videoManager: 'VideoManager__chunk-4b676efd',
  videoScreen: 'VideoManager__chunk-527e4031',
  virtualDevice: 'VirtualDeviceModel',
  virtualDeviceData: 'VirtualDeviceDataList',
};

let wired = 0;
const missing = [];
for (const [viewName, comp] of Object.entries(map)) {
  const viewFile = path.join(VIEWS, viewName, 'index.vue');
  const compFile = path.join(REC, comp + '.vue');
  if (!fs.existsSync(viewFile)) { missing.push('view:' + viewName); continue; }
  if (!fs.existsSync(compFile)) { missing.push('comp:' + comp); continue; }
  const content = `<template>\n  <recovered-page />\n</template>\n\n<script>\n// 路由视图已接线到从原始 chunk 还原的页面组件：${comp}\nimport RecoveredPage from "@/components/recovered/${comp}.vue"\n\nexport default {\n  name: "${viewName}",\n  components: { RecoveredPage }\n}\n</script>\n`;
  fs.writeFileSync(viewFile, content);
  wired++;
}

// Hidden/extra routes restored from original router references.
const extra = {
  project: 'Project',
  displayModelList: 'DisplayModelList',
  loginPhone: 'Login__chunk-a0afa286',
  userDisplayModelList: 'UserDisplayModelList',
};
for (const [viewName, comp] of Object.entries(extra)) {
  const dir = path.join(VIEWS, viewName);
  fs.mkdirSync(dir, { recursive: true });
  const viewFile = path.join(dir, 'index.vue');
  const compFile = path.join(REC, comp + '.vue');
  if (!fs.existsSync(compFile)) { missing.push('comp:' + comp); continue; }
  fs.writeFileSync(viewFile, `<template>\n  <recovered-page />\n</template>\n\n<script>\n// 路由视图已接线到从原始 chunk 还原的页面组件：${comp}\nimport RecoveredPage from "@/components/recovered/${comp}.vue"\n\nexport default {\n  name: "${viewName}",\n  components: { RecoveredPage }\n}\n</script>\n`);
  wired++;
}
console.log('wired', wired, 'missing', missing);
const viewDirs = fs.readdirSync(VIEWS).filter(d => fs.statSync(path.join(VIEWS, d)).isDirectory());
const unwired = viewDirs.filter(d => !map[d]);
console.log('unwired views (' + unwired.length + '):', unwired.join(' '));
const used = new Set(Object.values(map));
const unused = fs.readdirSync(REC).filter(f => f.endsWith('.vue')).map(f => f.replace(/\.vue$/, '')).filter(n => !used.has(n));
console.log('unused recovered (' + unused.length + '):', unused.join(' '));
