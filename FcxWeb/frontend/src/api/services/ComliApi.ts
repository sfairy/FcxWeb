// Recovered webpack module 1f0c from chunk-aee4c028.
// Extracted shared module 1f0c
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as routes from "@/constants/Routes";
var handleAction: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.COMLI_MODEL_ADD, request.httpMethods.POST, fieldValue);
  },
  getCOMLIModelList: DynamicValue = function (itemValue?: DynamicValue) {
    return request.request(routes.COMLI_MODEL_LIST, request.httpMethods.POST, itemValue);
  },
  delCOMLIModel: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.COMLI_MODEL_DEL, request.httpMethods.POST, fieldValue);
  },
  editCOMLIModel: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.COMLI_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  },
  addCOMLIData: DynamicValue = function (entryValue?: DynamicValue) {
    return request.request(routes.COMLI_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  delCOMLIData: DynamicValue = function (dataValue?: DynamicValue) {
    return request.request(routes.COMLI_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  editCOMLIData: DynamicValue = function (optionValue?: DynamicValue) {
    return request.request(routes.COMLI_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  getCOMLIDataList: DynamicValue = function (inputValue?: DynamicValue) {
    return request.request(routes.COMLI_DATA_LIST, request.httpMethods.POST, inputValue);
  };
export { handleAction as addCOMLIModel };
export { getCOMLIModelList };
export { delCOMLIModel };
export { editCOMLIModel };
export { addCOMLIData };
export { delCOMLIData };
export { editCOMLIData };
export { getCOMLIDataList };