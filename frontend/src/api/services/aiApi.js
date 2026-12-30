// Recovered webpack module 1432 from original app bundle.
import * as request from "@/api/services/request";
import * as ROUTES from "@/constants/routes";
function ai2dGenerate(data) {
  return request.request(ROUTES.AI2DGENERATEIMAGE, request.httpMethods.POST, data, {
    timeout: 600000
  });
}
export { ai2dGenerate };
function ai3dGenerate(data) {
  return request.request(ROUTES.AI3DGENERATEIMAGE, request.httpMethods.POST, data, {
    timeout: 600000
  });
}
export { ai3dGenerate };
function aiFlowGenerate(data) {
  return request.request(ROUTES.AIFLOWGENERATE, request.httpMethods.POST, data, {
    timeout: 600000
  });
}
export { aiFlowGenerate };
function aiScriptGenerate(data) {
  return request.request(ROUTES.AISCRIPTGENERATE, request.httpMethods.POST, data, {
    timeout: 600000
  });
}
export { aiScriptGenerate };
function aiScriptDataSources(data) {
  return request.request(ROUTES.AISCRIPTDATASOURCES, request.httpMethods.POST, {}, {
    timeout: 30000
  });
}
export { aiScriptDataSources };
function getAiConfig(data) {
  return request.request(ROUTES.GETAICONFIG, request.httpMethods.POST, data);
}
export { getAiConfig };
function getAiModels(data) {
  return request.request(ROUTES.GETAIMODELS, request.httpMethods.POST, data, {
    timeout: 30000
  });
}
export { getAiModels };
function saveAiConfig(data) {
  return request.request(ROUTES.SAVEAICONFIG, request.httpMethods.POST, data);
}
export { saveAiConfig };
function aiReportGenerate(data) {
  return request.request(ROUTES.AIREPORTGENERATE, request.httpMethods.POST, data, {
    timeout: 600000
  });
}
export { aiReportGenerate };
function aiHelpChat(data, config) {
  return request.request(ROUTES.AIHELPCHAT, request.httpMethods.POST, data, Object.assign({
    timeout: 300000
  }, config || {}));
}
export { aiHelpChat };
export default {
  a: aiHelpChat,
  c: ai2dGenerate,
  d: ai3dGenerate,
  e: aiFlowGenerate,
  g: aiScriptGenerate,
  i: aiScriptDataSources,
  h: getAiConfig,
  b: getAiModels,
  j: saveAiConfig,
  f: aiReportGenerate
};