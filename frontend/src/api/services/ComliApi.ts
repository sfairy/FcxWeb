// Recovered webpack module 1f0c from chunk-aee4c028.
// Extracted shared module 1f0c
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as routes from "@/constants/Routes";
var handleAction: DynamicValue = function (fieldValue) {
    return request.request(routes.COMLI_MODEL_ADD, request.httpMethods.POST, fieldValue);
  },
  getCOMLIModelList = function (itemValue?: DynamicValue) {
    return request.request(routes.COMLI_MODEL_LIST, request.httpMethods.POST, itemValue);
  },
  delCOMLIModel = function (fieldValue) {
    return request.request(routes.COMLI_MODEL_DEL, request.httpMethods.POST, fieldValue);
  },
  editCOMLIModel = function (fieldValue?: DynamicValue) {
    return request.request(routes.COMLI_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  },
  addCOMLIData = function (entryValue?: DynamicValue) {
    return request.request(routes.COMLI_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  delCOMLIData = function (dataValue?: DynamicValue) {
    return request.request(routes.COMLI_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  editCOMLIData = function (optionValue?: DynamicValue) {
    return request.request(routes.COMLI_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  getCOMLIDataList = function (inputValue?: DynamicValue) {
    return request.request(routes.COMLI_DATA_LIST, request.httpMethods.POST, inputValue);
  };
export { handleAction as addCOMLIModel };
export { getCOMLIModelList as getCOMLIModelList };
export { delCOMLIModel as delCOMLIModel };
export { editCOMLIModel as editCOMLIModel };
export { addCOMLIData as addCOMLIData };
export { delCOMLIData as delCOMLIData };
export { editCOMLIData as editCOMLIData };
export { getCOMLIDataList as getCOMLIDataList };