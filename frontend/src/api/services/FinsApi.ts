import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection"; // Recovered webpack module ea78 from chunk-d1f5f36c.
// Extracted shared module ea78
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
var handleAction: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.FINS_MODEL_ADD, request.httpMethods.POST, fieldValue);
  },
  delFinsModel: DynamicValue = function (itemValue?: DynamicValue) {
    return request.request(routes.FINS_MODEL_DEL, request.httpMethods.POST, itemValue);
  },
  editFinsModel: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.FINS_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  },
  getFinsModelList: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.FINS_MODEL_LIST, request.httpMethods.POST, fieldValue);
  },
  addFinsData: DynamicValue = function (entryValue?: DynamicValue) {
    return request.request(routes.FINS_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  delFinsData: DynamicValue = function (dataValue?: DynamicValue) {
    return request.request(routes.FINS_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  editFinsData: DynamicValue = function (optionValue?: DynamicValue) {
    return request.request(routes.FINS_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  getFinsDataList: DynamicValue = function (inputValue?: DynamicValue) {
    return request.request(routes.FINS_DATA_LIST, request.httpMethods.POST, inputValue);
  },
  importFinsData: DynamicValue = function (resultValue?: DynamicValue, cellValue?: DynamicValue) {
    var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return request.request("".concat(routes.FINS_DATA_IMPORT, "/").concat(encodeURIComponent(resultValue)), request.httpMethods.POST, cellValue, mergeRecords({
      timeout: 120000
    }, selectedValue));
  };
export { handleAction as addFinsModel };
export { delFinsModel };
export { editFinsModel };
export { getFinsModelList };
export { addFinsData };
export { delFinsData };
export { editFinsData };
export { getFinsDataList };
export { importFinsData };