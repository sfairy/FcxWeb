// any-boundary: restored decompiled module surface
// Recovered webpack module 1f0c from chunk-aee4c028.
// Extracted shared module 1f0c
import * as request from "@/api/services/Request";
import * as routes from "@/constants/Routes";
var  handleAction: any = function(fieldValueSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.COMLI_MODEL_ADD, request.httpMethods.POST, fieldValueSecondary);
  }, 
  handleActionSecondary: any = function(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.COMLI_MODEL_LIST, request.httpMethods.POST, itemValue);
  }, 
  handleActionTertiary: any = function(currentValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.COMLI_MODEL_DEL, request.httpMethods.POST, currentValue);
  }, 
  handleActionQuaternary: any = function(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.COMLI_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  }, 
  handleActionQuinary: any = function(entryValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.COMLI_DATA_ADD, request.httpMethods.POST, entryValue);
  }, 
  handleActionSenary: any = function(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.COMLI_DATA_DEL, request.httpMethods.POST, dataValue);
  }, 
  handleActionSeptenary: any = function(optionValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.COMLI_DATA_EDIT, request.httpMethods.POST, optionValue);
  }, 
  handleActionOctonary: any = function(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.COMLI_DATA_LIST, request.httpMethods.POST, inputValue);
  };
export { handleAction as addCOMLIModel };
export { handleActionSecondary as getCOMLIModelList };
export { handleActionTertiary as delCOMLIModel };
export { handleActionQuaternary as editCOMLIModel };
export { handleActionQuinary as addCOMLIData };
export { handleActionSenary as delCOMLIData };
export { handleActionSeptenary as editCOMLIData };
export { handleActionOctonary as getCOMLIDataList };