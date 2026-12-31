// Recovered webpack module 1432 from original app bundle.
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function ai2dGenerate(payloadData) {
  return request.request(ROUTES.AI2DGENERATEIMAGE, request.httpMethods.POST, payloadData, {
    timeout: 600000
  });
}
export { ai2dGenerate };
function ai3dGenerate(payloadDataSecondary) {
  return request.request(ROUTES.AI3DGENERATEIMAGE, request.httpMethods.POST, payloadDataSecondary, {
    timeout: 600000
  });
}
export { ai3dGenerate };
function aiFlowGenerate(payloadDataTertiary) {
  return request.request(ROUTES.AIFLOWGENERATE, request.httpMethods.POST, payloadDataTertiary, {
    timeout: 600000
  });
}
export { aiFlowGenerate };
function aiScriptGenerate(payloadDataQuaternary) {
  return request.request(ROUTES.AISCRIPTGENERATE, request.httpMethods.POST, payloadDataQuaternary, {
    timeout: 600000
  });
}
export { aiScriptGenerate };
function aiScriptDataSources(payloadDataQuinary) {
  return request.request(ROUTES.AISCRIPTDATASOURCES, request.httpMethods.POST, {}, {
    timeout: 30000
  });
}
export { aiScriptDataSources };
function getAiConfig(payloadDataSenary) {
  return request.request(ROUTES.GETAICONFIG, request.httpMethods.POST, payloadDataSenary);
}
export { getAiConfig };
function getAiModels(payloadDataSeptenary) {
  return request.request(ROUTES.GETAIMODELS, request.httpMethods.POST, payloadDataSeptenary, {
    timeout: 30000
  });
}
export { getAiModels };
function saveAiConfig(payloadDataOctonary) {
  return request.request(ROUTES.SAVEAICONFIG, request.httpMethods.POST, payloadDataOctonary);
}
export { saveAiConfig };
function aiReportGenerate(payloadDataNonary) {
  return request.request(ROUTES.AIREPORTGENERATE, request.httpMethods.POST, payloadDataNonary, {
    timeout: 600000
  });
}
export { aiReportGenerate };
function aiHelpChat(payloadDataDenary, config) {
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