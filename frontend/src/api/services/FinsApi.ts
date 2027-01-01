// any-boundary: restored decompiled module surface
import extendsHelper from "@babel/runtime/helpers/esm/extends"; // Recovered webpack module ea78 from chunk-d1f5f36c.
// Extracted shared module ea78
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
var  handleAction: any = function(fieldValueSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.FINS_MODEL_ADD, request.httpMethods.POST, fieldValueSecondary);
  }, 
  handleActionSecondary: any = function(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.FINS_MODEL_DEL, request.httpMethods.POST, itemValue);
  }, 
  handleActionTertiary: any = function(currentValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.FINS_MODEL_EDIT, request.httpMethods.POST, currentValue);
  }, 
  handleActionQuaternary: any = function(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.FINS_MODEL_LIST, request.httpMethods.POST, fieldValue);
  }, 
  handleActionQuinary: any = function(entryValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.FINS_DATA_ADD, request.httpMethods.POST, entryValue);
  }, 
  handleActionSenary: any = function(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.FINS_DATA_DEL, request.httpMethods.POST, dataValue);
  }, 
  handleActionSeptenary: any = function(optionValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.FINS_DATA_EDIT, request.httpMethods.POST, optionValue);
  }, 
  handleActionOctonary: any = function(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.FINS_DATA_LIST, request.httpMethods.POST, inputValue);
  }, 
  handleActionNonary: any = function(resultValue?: any, cellValue?: any, ..._extraArgs: any[]) {
    var selectedValue: any = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return request.request("".concat(routes.FINS_DATA_IMPORT, "/").concat(encodeURIComponent(resultValue)), request.httpMethods.POST, cellValue, extendsHelper({
      timeout: 120000
    }, selectedValue));
  };
export { handleAction as addFinsModel };
export { handleActionSecondary as delFinsModel };
export { handleActionTertiary as editFinsModel };
export { handleActionQuaternary as getFinsModelList };
export { handleActionQuinary as addFinsData };
export { handleActionSenary as delFinsData };
export { handleActionSeptenary as editFinsData };
export { handleActionOctonary as getFinsDataList };
export { handleActionNonary as importFinsData };