// Recovered webpack module 1432 from original app bundle.
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as ROUTES from "@/constants/Routes";
function ai2dGenerate(payloadData?: DynamicValue) {
  return request.request(ROUTES.AI2DGENERATEIMAGE, request.httpMethods.POST, payloadData, {
    timeout: 600000
  });
}
export { ai2dGenerate };
function ai3dGenerate(payloadData?: DynamicValue) {
  return request.request(ROUTES.AI3DGENERATEIMAGE, request.httpMethods.POST, payloadData, {
    timeout: 600000
  });
}
export { ai3dGenerate };
function aiFlowGenerate(payloadData?: DynamicValue) {
  return request.request(ROUTES.AIFLOWGENERATE, request.httpMethods.POST, payloadData, {
    timeout: 600000
  });
}
export { aiFlowGenerate };
function aiScriptGenerate(payloadData?: DynamicValue) {
  return request.request(ROUTES.AISCRIPTGENERATE, request.httpMethods.POST, payloadData, {
    timeout: 600000
  });
}
export { aiScriptGenerate };
function aiScriptDataSources(payloadData?: DynamicValue) {
  return request.request(ROUTES.AISCRIPTDATASOURCES, request.httpMethods.POST, {}, {
    timeout: 30000
  });
}
export { aiScriptDataSources };
function getAiConfig(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETAICONFIG, request.httpMethods.POST, payloadData);
}
export { getAiConfig };
function getAiModels(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETAIMODELS, request.httpMethods.POST, payloadData, {
    timeout: 30000
  });
}
export { getAiModels };
function saveAiConfig(payloadData?: DynamicValue) {
  return request.request(ROUTES.SAVEAICONFIG, request.httpMethods.POST, payloadData);
}
export { saveAiConfig };
function aiReportGenerate(payloadData?: DynamicValue) {
  return request.request(ROUTES.AIREPORTGENERATE, request.httpMethods.POST, payloadData, {
    timeout: 600000
  });
}
export { aiReportGenerate };
function aiHelpChat(payloadData?: DynamicValue, config?: DynamicValue) {
  return request.request(ROUTES.AIHELPCHAT, request.httpMethods.POST, payloadData, Object.assign({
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