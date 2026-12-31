// Recovered webpack module 2751 from chunk-ae9c44ec.
// Extracted shared module 2751
import * as request from "@/api/services/Request";
import * as routes from "@/constants/Routes";
var handleAction = function (fieldValueSecondary) {
    return request.request(routes.ETHERNETIP_MODEL_ADD, request.httpMethods.POST, fieldValueSecondary);
  },
  handleActionSecondary = function (itemValue) {
    return request.request(routes.ETHERNETIP_MODEL_LIST, request.httpMethods.POST, itemValue);
  },
  handleActionTertiary = function (currentValue) {
    return request.request(routes.ETHERNETIP_MODEL_DEL, request.httpMethods.POST, currentValue);
  },
  handleActionQuaternary = function (fieldValue) {
    return request.request(routes.ETHERNETIP_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  },
  handleActionQuinary = function (entryValue) {
    return request.request(routes.ETHERNETIP_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  handleActionSenary = function (dataValue) {
    return request.request(routes.ETHERNETIP_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  handleActionSeptenary = function (optionValue) {
    return request.request(routes.ETHERNETIP_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  handleActionOctonary = function (inputValue) {
    return request.request(routes.ETHERNETIP_DATA_LIST, request.httpMethods.POST, inputValue);
  };
export { handleAction as addEthernetIPModel };
export { handleActionSecondary as getEthernetIPModelList };
export { handleActionTertiary as delEthernetIPModel };
export { handleActionQuaternary as editEthernetIPModel };
export { handleActionQuinary as addEthernetIPData };
export { handleActionSenary as delEthernetIPData };
export { handleActionSeptenary as editEthernetIPData };
export { handleActionOctonary as getEthernetIPDataList };