// any-boundary: restored decompiled module surface
// Recovered webpack module 2751 from chunk-ae9c44ec.
// Extracted shared module 2751
import * as request from "@/api/services/Request";
import * as routes from "@/constants/Routes";
var  handleAction: any = function(fieldValueSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.ETHERNETIP_MODEL_ADD, request.httpMethods.POST, fieldValueSecondary);
  }, 
  handleActionSecondary: any = function(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.ETHERNETIP_MODEL_LIST, request.httpMethods.POST, itemValue);
  }, 
  handleActionTertiary: any = function(currentValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.ETHERNETIP_MODEL_DEL, request.httpMethods.POST, currentValue);
  }, 
  handleActionQuaternary: any = function(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.ETHERNETIP_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  }, 
  handleActionQuinary: any = function(entryValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.ETHERNETIP_DATA_ADD, request.httpMethods.POST, entryValue);
  }, 
  handleActionSenary: any = function(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.ETHERNETIP_DATA_DEL, request.httpMethods.POST, dataValue);
  }, 
  handleActionSeptenary: any = function(optionValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.ETHERNETIP_DATA_EDIT, request.httpMethods.POST, optionValue);
  }, 
  handleActionOctonary: any = function(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.ETHERNETIP_DATA_LIST, request.httpMethods.POST, inputValue);
  };
export { handleAction as addEthernetIPModel };
export { handleActionSecondary as getEthernetIPModelList };
export { handleActionTertiary as delEthernetIPModel };
export { handleActionQuaternary as editEthernetIPModel };
export { handleActionQuinary as addEthernetIPData };
export { handleActionSenary as delEthernetIPData };
export { handleActionSeptenary as editEthernetIPData };
export { handleActionOctonary as getEthernetIPDataList };