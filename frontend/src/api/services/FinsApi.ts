import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection"; // Recovered webpack module ea78 from chunk-d1f5f36c.
// Extracted shared module ea78
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
var handleAction: DynamicValue = function (fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FINS_MODEL_ADD, request.httpMethods.POST, fieldValueSecondary);
  },
  handleActionSecondary: DynamicValue = function (itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FINS_MODEL_DEL, request.httpMethods.POST, itemValue);
  },
  handleActionTertiary: DynamicValue = function (currentValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FINS_MODEL_EDIT, request.httpMethods.POST, currentValue);
  },
  handleActionQuaternary: DynamicValue = function (fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FINS_MODEL_LIST, request.httpMethods.POST, fieldValue);
  },
  handleActionQuinary: DynamicValue = function (entryValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FINS_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  handleActionSenary: DynamicValue = function (dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FINS_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  handleActionSeptenary: DynamicValue = function (optionValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FINS_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  handleActionOctonary: DynamicValue = function (inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FINS_DATA_LIST, request.httpMethods.POST, inputValue);
  },
  handleActionNonary: DynamicValue = function (resultValue?: DynamicValue, cellValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
    var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return request.request("".concat(routes.FINS_DATA_IMPORT, "/").concat(encodeURIComponent(resultValue)), request.httpMethods.POST, cellValue, mergeRecords({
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