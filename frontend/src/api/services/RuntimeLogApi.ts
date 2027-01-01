// any-boundary: restored decompiled module surface
// Recovered webpack module ca4c from chunk-df2dd9fc.
// Extracted shared module ca4c
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function getJournal(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.JOURNALGET, request.httpMethods.POST, itemValue);
}
function getRuntimeLog(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.RUNTIMELOGGET, request.httpMethods.POST, fieldValue);
}
function getRuntimeLogModules(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.RUNTIMELOGMODULES, request.httpMethods.POST, dataValue);
}
function getRuntimeLogConfig(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.RUNTIMELOGCONFIGGET, request.httpMethods.POST, {});
}
function saveRuntimeLogConfig(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.RUNTIMELOGCONFIGSAVE, request.httpMethods.POST, inputValue);
}
export { getJournal };
export { getRuntimeLog };
export { getRuntimeLogModules };
export { getRuntimeLogConfig };
export { saveRuntimeLogConfig };