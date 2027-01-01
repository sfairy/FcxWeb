import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection"; // Recovered webpack module ea78 from chunk-d1f5f36c.
// Extracted shared module ea78
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
var handleAction: DynamicValue = function (fieldValue) {
    return request.request(routes.FINS_MODEL_ADD, request.httpMethods.POST, fieldValue);
  },
  delFinsModel = function (itemValue?: DynamicValue) {
    return request.request(routes.FINS_MODEL_DEL, request.httpMethods.POST, itemValue);
  },
  editFinsModel = function (fieldValue) {
    return request.request(routes.FINS_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  },
  getFinsModelList = function (fieldValue?: DynamicValue) {
    return request.request(routes.FINS_MODEL_LIST, request.httpMethods.POST, fieldValue);
  },
  addFinsData = function (entryValue?: DynamicValue) {
    return request.request(routes.FINS_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  delFinsData = function (dataValue?: DynamicValue) {
    return request.request(routes.FINS_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  editFinsData = function (optionValue?: DynamicValue) {
    return request.request(routes.FINS_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  getFinsDataList = function (inputValue?: DynamicValue) {
    return request.request(routes.FINS_DATA_LIST, request.httpMethods.POST, inputValue);
  },
  importFinsData = function (resultValue?: DynamicValue, cellValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
    var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return request.request("".concat(routes.FINS_DATA_IMPORT, "/").concat(encodeURIComponent(resultValue)), request.httpMethods.POST, cellValue, mergeRecords({
      timeout: 120000
    }, selectedValue));
  };
export { handleAction as addFinsModel };
export { delFinsModel as delFinsModel };
export { editFinsModel as editFinsModel };
export { getFinsModelList as getFinsModelList };
export { addFinsData as addFinsData };
export { delFinsData as delFinsData };
export { editFinsData as editFinsData };
export { getFinsDataList as getFinsDataList };
export { importFinsData as importFinsData };