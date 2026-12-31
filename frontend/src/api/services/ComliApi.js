// Recovered webpack module 1f0c from chunk-aee4c028.
// Extracted shared module 1f0c
import * as request from "@/api/services/Request";
import * as routes from "@/constants/Routes";
var handleAction = function (fieldValueSecondary) {
    return request.request(routes.COMLI_MODEL_ADD, request.httpMethods.POST, fieldValueSecondary);
  },
  handleActionSecondary = function (itemValue) {
    return request.request(routes.COMLI_MODEL_LIST, request.httpMethods.POST, itemValue);
  },
  handleActionTertiary = function (currentValue) {
    return request.request(routes.COMLI_MODEL_DEL, request.httpMethods.POST, currentValue);
  },
  handleActionQuaternary = function (fieldValue) {
    return request.request(routes.COMLI_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  },
  handleActionQuinary = function (entryValue) {
    return request.request(routes.COMLI_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  handleActionSenary = function (dataValue) {
    return request.request(routes.COMLI_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  handleActionSeptenary = function (optionValue) {
    return request.request(routes.COMLI_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  handleActionOctonary = function (inputValue) {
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