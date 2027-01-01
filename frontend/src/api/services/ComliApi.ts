// Recovered webpack module 1f0c from chunk-aee4c028.
// Extracted shared module 1f0c
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as routes from "@/constants/Routes";
var handleAction: DynamicValue = function (fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.COMLI_MODEL_ADD, request.httpMethods.POST, fieldValueSecondary);
  },
  handleActionSecondary: DynamicValue = function (itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.COMLI_MODEL_LIST, request.httpMethods.POST, itemValue);
  },
  handleActionTertiary: DynamicValue = function (currentFieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.COMLI_MODEL_DEL, request.httpMethods.POST, currentFieldValue);
  },
  handleActionQuaternary: DynamicValue = function (fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.COMLI_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  },
  handleActionQuinary: DynamicValue = function (entryValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.COMLI_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  handleActionSenary: DynamicValue = function (dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.COMLI_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  handleActionSeptenary: DynamicValue = function (optionValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.COMLI_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  handleActionOctonary: DynamicValue = function (inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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