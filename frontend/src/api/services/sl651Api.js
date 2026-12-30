// Recovered webpack module 775d from chunk-a708ab88.
// Extracted shared module 775d
import * as request2 from "@/api/services/request";
import * as routes from "@/constants/routes";
var handleAction = function (value) {
    return request2.request(routes.SL651_MODEL_ADD, request2.httpMethods.POST, value);
  },
  handleAction2 = function (itemValue) {
    return request2.request(routes.SL651_MODEL_LIST, request2.httpMethods.POST, itemValue);
  },
  handleAction3 = function (currentValue) {
    return request2.request(routes.SL651_MODEL_DEL, request2.httpMethods.POST, currentValue);
  },
  handleAction4 = function (fieldValue) {
    return request2.request(routes.SL651_MODEL_EDIT, request2.httpMethods.POST, fieldValue);
  },
  handleAction5 = function (entryValue) {
    return request2.request(routes.SL651_DATA_ADD, request2.httpMethods.POST, entryValue);
  },
  handleAction6 = function (dataValue) {
    return request2.request(routes.SL651_DATA_DEL, request2.httpMethods.POST, dataValue);
  },
  handleAction7 = function (optionValue) {
    return request2.request(routes.SL651_DATA_EDIT, request2.httpMethods.POST, optionValue);
  },
  handleAction8 = function (inputValue) {
    return request2.request(routes.SL651_DATA_LIST, request2.httpMethods.POST, inputValue);
  };
export { handleAction as addSL651Model };
export { handleAction2 as getSL651ModelList };
export { handleAction3 as delSL651Model };
export { handleAction4 as editSL651Model };
export { handleAction5 as addSL651Data };
export { handleAction6 as delSL651Data };
export { handleAction7 as editSL651Data };
export { handleAction8 as getSL651DataList };