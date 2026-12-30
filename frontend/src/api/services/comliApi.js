// Recovered webpack module 1f0c from chunk-aee4c028.
// Extracted shared module 1f0c
import * as request2 from "@/api/services/request";
import * as routes from "@/constants/routes";
var handleAction = function (value) {
    return request2.request(routes.COMLI_MODEL_ADD, request2.httpMethods.POST, value);
  },
  handleAction2 = function (itemValue) {
    return request2.request(routes.COMLI_MODEL_LIST, request2.httpMethods.POST, itemValue);
  },
  handleAction3 = function (currentValue) {
    return request2.request(routes.COMLI_MODEL_DEL, request2.httpMethods.POST, currentValue);
  },
  handleAction4 = function (fieldValue) {
    return request2.request(routes.COMLI_MODEL_EDIT, request2.httpMethods.POST, fieldValue);
  },
  handleAction5 = function (entryValue) {
    return request2.request(routes.COMLI_DATA_ADD, request2.httpMethods.POST, entryValue);
  },
  handleAction6 = function (dataValue) {
    return request2.request(routes.COMLI_DATA_DEL, request2.httpMethods.POST, dataValue);
  },
  handleAction7 = function (optionValue) {
    return request2.request(routes.COMLI_DATA_EDIT, request2.httpMethods.POST, optionValue);
  },
  handleAction8 = function (inputValue) {
    return request2.request(routes.COMLI_DATA_LIST, request2.httpMethods.POST, inputValue);
  };
export { handleAction as addCOMLIModel };
export { handleAction2 as getCOMLIModelList };
export { handleAction3 as delCOMLIModel };
export { handleAction4 as editCOMLIModel };
export { handleAction5 as addCOMLIData };
export { handleAction6 as delCOMLIData };
export { handleAction7 as editCOMLIData };
export { handleAction8 as getCOMLIDataList };