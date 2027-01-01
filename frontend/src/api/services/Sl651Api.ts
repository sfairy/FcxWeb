// Recovered webpack module 775d from chunk-a708ab88.
// Extracted shared module 775d
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/services/Request";
import * as routes from "@/constants/Routes";
var handleAction: DynamicValue = function (fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.SL651_MODEL_ADD, request.httpMethods.POST, fieldValueSecondary);
  },
  handleActionSecondary: DynamicValue = function (itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.SL651_MODEL_LIST, request.httpMethods.POST, itemValue);
  },
  handleActionTertiary: DynamicValue = function (currentValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.SL651_MODEL_DEL, request.httpMethods.POST, currentValue);
  },
  handleActionQuaternary: DynamicValue = function (fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.SL651_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  },
  handleActionQuinary: DynamicValue = function (entryValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.SL651_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  handleActionSenary: DynamicValue = function (dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.SL651_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  handleActionSeptenary: DynamicValue = function (optionValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.SL651_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  handleActionOctonary: DynamicValue = function (inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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