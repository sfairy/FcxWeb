// any-boundary: restored decompiled module surface
// Recovered webpack module d21d from chunk-ecf3f2d0.
// Extracted shared module d21d
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function addScript(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.ADDSCRIPT, request.httpMethods.POST, itemValue);
}
function delScript(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.DELSCRIPT, request.httpMethods.POST, fieldValue);
}
function editScript(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.EDITSCRIPT, request.httpMethods.POST, dataValue);
}
function getScriptList(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SCRIPTLIST, request.httpMethods.POST);
}
function checkScript(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.CHECKSCRIPT, request.httpMethods.POST, inputValue);
}
export { addScript };
export { delScript };
export { editScript };
export { getScriptList };
export { checkScript };