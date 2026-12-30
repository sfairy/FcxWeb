import extendsHelper from "@babel/runtime/helpers/esm/extends"; // Recovered webpack module ea78 from chunk-d1f5f36c.
// Extracted shared module ea78
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
var handleAction = function (value) {
    return request2.request(routes.FINS_MODEL_ADD, request2.httpMethods.POST, value);
  },
  handleAction2 = function (itemValue) {
    return request2.request(routes.FINS_MODEL_DEL, request2.httpMethods.POST, itemValue);
  },
  handleAction3 = function (currentValue) {
    return request2.request(routes.FINS_MODEL_EDIT, request2.httpMethods.POST, currentValue);
  },
  handleAction4 = function (fieldValue) {
    return request2.request(routes.FINS_MODEL_LIST, request2.httpMethods.POST, fieldValue);
  },
  handleAction5 = function (entryValue) {
    return request2.request(routes.FINS_DATA_ADD, request2.httpMethods.POST, entryValue);
  },
  handleAction6 = function (dataValue) {
    return request2.request(routes.FINS_DATA_DEL, request2.httpMethods.POST, dataValue);
  },
  handleAction7 = function (optionValue) {
    return request2.request(routes.FINS_DATA_EDIT, request2.httpMethods.POST, optionValue);
  },
  handleAction8 = function (inputValue) {
    return request2.request(routes.FINS_DATA_LIST, request2.httpMethods.POST, inputValue);
  },
  handleAction9 = function (resultValue, cellValue) {
    var selectedValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return request2.request("".concat(routes.FINS_DATA_IMPORT, "/").concat(encodeURIComponent(resultValue)), request2.httpMethods.POST, cellValue, extendsHelper({
      timeout: 120000
    }, selectedValue));
  };
export { handleAction as addFinsModel };
export { handleAction2 as delFinsModel };
export { handleAction3 as editFinsModel };
export { handleAction4 as getFinsModelList };
export { handleAction5 as addFinsData };
export { handleAction6 as delFinsData };
export { handleAction7 as editFinsData };
export { handleAction8 as getFinsDataList };
export { handleAction9 as importFinsData };