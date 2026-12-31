// API 聚合入口：按业务域命名空间聚合 services/* 的全部具名导出。
// 调用方优先 `import { xxx } from "@/api"`；需要底层 HTTP 能力时使用 request。
import * as aiApi from "./services/aiApi"
import * as alarmApi from "./services/alarmApi"
import * as bacnetApi from "./services/bacnetApi"
import * as comliApi from "./services/comliApi"
import * as customDataApi from "./services/customDataApi"
import * as customReportApi from "./services/customReportApi"
import * as dataHistoryApi from "./services/dataHistoryApi"
import * as dataRecipeApi from "./services/dataRecipeApi"
import * as dataTemplateApi from "./services/dataTemplateApi"
import * as displayModelApi from "./services/displayModelApi"
import * as ethernetIpApi from "./services/ethernetIpApi"
import * as finsApi from "./services/finsApi"
import * as flowApi from "./services/flowApi"
import * as hj212Api from "./services/hj212Api"
import * as iec61850Api from "./services/iec61850Api"
import * as maintenanceApi from "./services/maintenanceApi"
import * as modbusApi from "./services/modbusApi"
import * as monitorApi from "./services/monitorApi"
import * as mqttApi from "./services/mqttApi"
import * as opcuaApi from "./services/opcuaApi"
import * as projectApi from "./services/projectApi"
import * as reportTemplateApi from "./services/reportTemplateApi"
import * as restfulApi from "./services/restfulApi"
import * as runtimeLogApi from "./services/runtimeLogApi"
import * as s7Api from "./services/s7Api"
import * as scriptApi from "./services/scriptApi"
import * as sl651Api from "./services/sl651Api"
import * as snmpApi from "./services/snmpApi"
import * as sqlReportApi from "./services/sqlReportApi"
import * as staticDataApi from "./services/staticDataApi"
import * as systemApi from "./services/systemApi"
import * as systemImageApi from "./services/systemImageApi"
import * as userAuthApi from "./services/userAuthApi"
import * as videoApi from "./services/videoApi"
import * as virtualDeviceApi from "./services/virtualDeviceApi"
export * as request from "./services/request"
export * as flowComponentCatalog from "./services/flowComponentCatalog"
export * as flowComponentMeta from "./services/flowComponentMeta"

export const apiServices = {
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
  virtualDeviceApi,
};
