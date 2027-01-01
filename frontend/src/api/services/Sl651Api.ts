// any-boundary: restored decompiled module surface
// Recovered webpack module 775d from chunk-a708ab88.
// Extracted shared module 775d
import * as request from "@/api/services/Request";
import * as routes from "@/constants/Routes";
var  handleAction: any = function(fieldValueSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.SL651_MODEL_ADD, request.httpMethods.POST, fieldValueSecondary);
  }, 
  handleActionSecondary: any = function(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.SL651_MODEL_LIST, request.httpMethods.POST, itemValue);
  }, 
  handleActionTertiary: any = function(currentValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.SL651_MODEL_DEL, request.httpMethods.POST, currentValue);
  }, 
  handleActionQuaternary: any = function(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.SL651_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  }, 
  handleActionQuinary: any = function(entryValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.SL651_DATA_ADD, request.httpMethods.POST, entryValue);
  }, 
  handleActionSenary: any = function(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.SL651_DATA_DEL, request.httpMethods.POST, dataValue);
  }, 
  handleActionSeptenary: any = function(optionValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.SL651_DATA_EDIT, request.httpMethods.POST, optionValue);
  }, 
  handleActionOctonary: any = function(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.SL651_DATA_LIST, request.httpMethods.POST, inputValue);
  };
export { handleAction as addSL651Model };
export { handleActionSecondary as getSL651ModelList };
export { handleActionTertiary as delSL651Model };
export { handleActionQuaternary as editSL651Model };
export { handleActionQuinary as addSL651Data };
export { handleActionSenary as delSL651Data };
export { handleActionSeptenary as editSL651Data };
export { handleActionOctonary as getSL651DataList };