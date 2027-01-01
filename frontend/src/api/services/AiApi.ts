// Recovered webpack module 1432 from original app bundle.
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function ai2dGenerate(payloadData?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.AI2DGENERATEIMAGE, request.httpMethods.POST, payloadData, {
    timeout: 600000
  });
}
export { ai2dGenerate };
function ai3dGenerate(payloadDataSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.AI3DGENERATEIMAGE, request.httpMethods.POST, payloadDataSecondary, {
    timeout: 600000
  });
}
export { ai3dGenerate };
function aiFlowGenerate(payloadDataTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.AIFLOWGENERATE, request.httpMethods.POST, payloadDataTertiary, {
    timeout: 600000
  });
}
export { aiFlowGenerate };
function aiScriptGenerate(payloadDataQuaternary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.AISCRIPTGENERATE, request.httpMethods.POST, payloadDataQuaternary, {
    timeout: 600000
  });
}
export { aiScriptGenerate };
function aiScriptDataSources(payloadDataQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.AISCRIPTDATASOURCES, request.httpMethods.POST, {}, {
    timeout: 30000
  });
}
export { aiScriptDataSources };
function getAiConfig(payloadDataSenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETAICONFIG, request.httpMethods.POST, payloadDataSenary);
}
export { getAiConfig };
function getAiModels(payloadDataSeptenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETAIMODELS, request.httpMethods.POST, payloadDataSeptenary, {
    timeout: 30000
  });
}
export { getAiModels };
function saveAiConfig(payloadDataOctonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SAVEAICONFIG, request.httpMethods.POST, payloadDataOctonary);
}
export { saveAiConfig };
function aiReportGenerate(payloadDataNonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.AIREPORTGENERATE, request.httpMethods.POST, payloadDataNonary, {
    timeout: 600000
  });
}
export { aiReportGenerate };
function aiHelpChat(payloadDataDenary?: DynamicValue, config?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.AIHELPCHAT, request.httpMethods.POST, payloadDataDenary, Object.assign({
    timeout: 300000
  }, config || {}));
}
export { aiHelpChat };
export default {
  aiHelpChat,
  ai2dGenerate,
  ai3dGenerate,
  aiFlowGenerate,
  aiScriptGenerate,
  aiScriptDataSources,
  getAiConfig,
  getAiModels,
  saveAiConfig,
  aiReportGenerate
};