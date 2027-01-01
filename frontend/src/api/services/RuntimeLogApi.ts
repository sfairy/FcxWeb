// Recovered webpack module ca4c from chunk-df2dd9fc.
// Extracted shared module ca4c
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function getJournal(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.JOURNALGET, request.httpMethods.POST, itemValue);
}
function getRuntimeLog(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.RUNTIMELOGGET, request.httpMethods.POST, fieldValue);
}
function getRuntimeLogModules(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.RUNTIMELOGMODULES, request.httpMethods.POST, dataValue);
}
function getRuntimeLogConfig(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.RUNTIMELOGCONFIGGET, request.httpMethods.POST, {});
}
function saveRuntimeLogConfig(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.RUNTIMELOGCONFIGSAVE, request.httpMethods.POST, inputValue);
}
export { getJournal };
export { getRuntimeLog };
export { getRuntimeLogModules };
export { getRuntimeLogConfig };
export { saveRuntimeLogConfig };