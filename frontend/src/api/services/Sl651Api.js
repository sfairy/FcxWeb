// Recovered webpack module 775d from chunk-a708ab88.
// Extracted shared module 775d
import * as request from "@/api/services/Request";
import * as routes from "@/constants/Routes";
var handleAction = function (fieldValueSecondary) {
    return request.request(routes.SL651_MODEL_ADD, request.httpMethods.POST, fieldValueSecondary);
  },
  handleActionSecondary = function (itemValue) {
    return request.request(routes.SL651_MODEL_LIST, request.httpMethods.POST, itemValue);
  },
  handleActionTertiary = function (currentValue) {
    return request.request(routes.SL651_MODEL_DEL, request.httpMethods.POST, currentValue);
  },
  handleActionQuaternary = function (fieldValue) {
    return request.request(routes.SL651_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  },
  handleActionQuinary = function (entryValue) {
    return request.request(routes.SL651_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  handleActionSenary = function (dataValue) {
    return request.request(routes.SL651_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  handleActionSeptenary = function (optionValue) {
    return request.request(routes.SL651_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  handleActionOctonary = function (inputValue) {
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