// API 聚合入口：按业务域命名空间聚合 services/* 的全部具名导出。
// 调用方优先 `import { xxx } from "@/api/Index"`；需要底层 HTTP 能力时使用 request。
import type { DynamicValue } from "@/types/dynamic";
import * as aiApi from "./services/AiApi";
import * as alarmApi from "./services/AlarmApi";
import * as bacnetApi from "./services/BacnetApi";
import * as comliApi from "./services/ComliApi";
import * as customDataApi from "./services/CustomDataApi";
import * as customReportApi from "./services/CustomReportApi";
import * as dataHistoryApi from "./services/DataHistoryApi";
import * as dataRecipeApi from "./services/DataRecipeApi";
import * as dataTemplateApi from "./services/DataTemplateApi";
import * as displayModelApi from "./services/DisplayModelApi";
import * as ethernetIpApi from "./services/EthernetIpApi";
import * as finsApi from "./services/FinsApi";
import * as flowApi from "./services/FlowApi";
import * as hj212Api from "./services/Hj212Api";
import * as iec61850Api from "./services/Iec61850Api";
import * as maintenanceApi from "./services/MaintenanceApi";
import * as modbusApi from "./services/ModbusApi";
import * as monitorApi from "./services/MonitorApi";
import * as mqttApi from "./services/MqttApi";
import * as opcuaApi from "./services/OpcuaApi";
import * as projectApi from "./services/ProjectApi";
import * as reportTemplateApi from "./services/ReportTemplateApi";
import * as restfulApi from "./services/RestfulApi";
import * as runtimeLogApi from "./services/RuntimeLogApi";
import * as s7Api from "./services/S7Api";
import * as scriptApi from "./services/ScriptApi";
import * as sl651Api from "./services/Sl651Api";
import * as snmpApi from "./services/SnmpApi";
import * as sqlReportApi from "./services/SqlReportApi";
import * as staticDataApi from "./services/StaticDataApi";
import * as systemApi from "./services/SystemApi";
import * as systemImageApi from "./services/SystemImageApi";
import * as userAuthApi from "./services/UserAuthApi";
import * as videoApi from "./services/VideoApi";
import * as virtualDeviceApi from "./services/VirtualDeviceApi";
export * as request from "./services/Request";
export * as flowComponentCatalog from "@/data/flow/FlowComponentCatalog";
export * as flowComponentMeta from "@/data/flow/FlowComponentMeta";
export const apiServices: DynamicValue = {
  aiApi,
  alarmApi,
  bacnetApi,
  comliApi,
  customDataApi,
  customReportApi,
  dataHistoryApi,
  dataRecipeApi,
  dataTemplateApi,
  displayModelApi,
  ethernetIpApi,
  finsApi,
  flowApi,
  hj212Api,
  iec61850Api,
  maintenanceApi,
  modbusApi,
  monitorApi,
  mqttApi,
  opcuaApi,
  projectApi,
  reportTemplateApi,
  restfulApi,
  runtimeLogApi,
  s7Api,
  scriptApi,
  sl651Api,
  snmpApi,
  sqlReportApi,
  staticDataApi,
  systemApi,
  systemImageApi,
  userAuthApi,
  videoApi,
  virtualDeviceApi
};