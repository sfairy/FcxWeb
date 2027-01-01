// Recovered webpack module 2751 from chunk-ae9c44ec.
// Extracted shared module 2751
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as routes from "@/constants/Routes";
var handleAction: DynamicValue = function (fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.ETHERNETIP_MODEL_ADD, request.httpMethods.POST, fieldValueSecondary);
  },
  handleActionSecondary: DynamicValue = function (itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.ETHERNETIP_MODEL_LIST, request.httpMethods.POST, itemValue);
  },
  handleActionTertiary: DynamicValue = function (currentFieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.ETHERNETIP_MODEL_DEL, request.httpMethods.POST, currentFieldValue);
  },
  handleActionQuaternary: DynamicValue = function (fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.ETHERNETIP_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  },
  handleActionQuinary: DynamicValue = function (entryValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.ETHERNETIP_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  handleActionSenary: DynamicValue = function (dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.ETHERNETIP_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  handleActionSeptenary: DynamicValue = function (optionValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.ETHERNETIP_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  handleActionOctonary: DynamicValue = function (inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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