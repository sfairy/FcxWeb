// Recovered webpack module 775d from chunk-a708ab88.
// Extracted shared module 775d
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as routes from "@/constants/Routes";
var handleAction: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.SL651_MODEL_ADD, request.httpMethods.POST, fieldValue);
  },
  getSL651ModelList: DynamicValue = function (itemValue?: DynamicValue) {
    return request.request(routes.SL651_MODEL_LIST, request.httpMethods.POST, itemValue);
  },
  delSL651Model: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.SL651_MODEL_DEL, request.httpMethods.POST, fieldValue);
  },
  editSL651Model: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.SL651_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  },
  addSL651Data: DynamicValue = function (entryValue?: DynamicValue) {
    return request.request(routes.SL651_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  delSL651Data: DynamicValue = function (dataValue?: DynamicValue) {
    return request.request(routes.SL651_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  editSL651Data: DynamicValue = function (optionValue?: DynamicValue) {
    return request.request(routes.SL651_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  getSL651DataList: DynamicValue = function (inputValue?: DynamicValue) {
    return request.request(routes.SL651_DATA_LIST, request.httpMethods.POST, inputValue);
  };
export { handleAction as addSL651Model };
export { getSL651ModelList };
export { delSL651Model };
export { editSL651Model };
export { addSL651Data };
export { delSL651Data };
export { editSL651Data };
export { getSL651DataList };