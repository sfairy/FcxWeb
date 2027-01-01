// Recovered webpack module ca4c from chunk-df2dd9fc.
// Extracted shared module ca4c
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function getJournal(itemValue?: DynamicValue) {
  return request.request(routes.JOURNALGET, request.httpMethods.POST, itemValue);
}
function getRuntimeLog(fieldValue?: DynamicValue) {
  return request.request(routes.RUNTIMELOGGET, request.httpMethods.POST, fieldValue);
}
function getRuntimeLogModules(dataValue?: DynamicValue) {
  return request.request(routes.RUNTIMELOGMODULES, request.httpMethods.POST, dataValue);
}
function getRuntimeLogConfig() {
  return request.request(routes.RUNTIMELOGCONFIGGET, request.httpMethods.POST, {});
}
function saveRuntimeLogConfig(inputValue?: DynamicValue) {
  return request.request(routes.RUNTIMELOGCONFIGSAVE, request.httpMethods.POST, inputValue);
}
export { getJournal };
export { getRuntimeLog };
export { getRuntimeLogModules };
export { getRuntimeLogConfig };
export { saveRuntimeLogConfig };