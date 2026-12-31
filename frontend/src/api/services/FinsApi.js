import extendsHelper from "@babel/runtime/helpers/esm/extends"; // Recovered webpack module ea78 from chunk-d1f5f36c.
// Extracted shared module ea78
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
var handleAction = function (fieldValueSecondary) {
    return request.request(routes.FINS_MODEL_ADD, request.httpMethods.POST, fieldValueSecondary);
  },
  handleActionSecondary = function (itemValue) {
    return request.request(routes.FINS_MODEL_DEL, request.httpMethods.POST, itemValue);
  },
  handleActionTertiary = function (currentValue) {
    return request.request(routes.FINS_MODEL_EDIT, request.httpMethods.POST, currentValue);
  },
  handleActionQuaternary = function (fieldValue) {
    return request.request(routes.FINS_MODEL_LIST, request.httpMethods.POST, fieldValue);
  },
  handleActionQuinary = function (entryValue) {
    return request.request(routes.FINS_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  handleActionSenary = function (dataValue) {
    return request.request(routes.FINS_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  handleActionSeptenary = function (optionValue) {
    return request.request(routes.FINS_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  handleActionOctonary = function (inputValue) {
    return request.request(routes.FINS_DATA_LIST, request.httpMethods.POST, inputValue);
  },
  handleActionNonary = function (resultValue, cellValue) {
    var selectedValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return request.request("".concat(routes.FINS_DATA_IMPORT, "/").concat(encodeURIComponent(resultValue)), request.httpMethods.POST, cellValue, extendsHelper({
      timeout: 120000
    }, selectedValue));
  };
export { handleAction as addFinsModel };
export { handleActionSecondary as delFinsModel };
export { handleActionTertiary as editFinsModel };
export { handleActionQuaternary as getFinsModelList };
export { handleActionQuinary as addFinsData };
export { handleActionSenary as delFinsData };
export { handleActionSeptenary as editFinsData };
export { handleActionOctonary as getFinsDataList };
export { handleActionNonary as importFinsData };