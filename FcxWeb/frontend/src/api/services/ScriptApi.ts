// Recovered webpack module d21d from chunk-ecf3f2d0.
// Extracted shared module d21d
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function addScript(itemValue?: DynamicValue) {
  return request.request(routes.ADDSCRIPT, request.httpMethods.POST, itemValue);
}
function delScript(fieldValue?: DynamicValue) {
  return request.request(routes.DELSCRIPT, request.httpMethods.POST, fieldValue);
}
function editScript(dataValue?: DynamicValue) {
  return request.request(routes.EDITSCRIPT, request.httpMethods.POST, dataValue);
}
function getScriptList() {
  return request.request(routes.SCRIPTLIST, request.httpMethods.POST);
}
function checkScript(inputValue?: DynamicValue) {
  return request.request(routes.CHECKSCRIPT, request.httpMethods.POST, inputValue);
}
export { addScript };
export { delScript };
export { editScript };
export { getScriptList };
export { checkScript };