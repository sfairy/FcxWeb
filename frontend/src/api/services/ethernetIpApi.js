// Recovered webpack module 2751 from chunk-ae9c44ec.
// Extracted shared module 2751
import * as request2 from "@/api/services/request";
import * as routes from "@/constants/routes";
var handleAction = function (value) {
    return request2.request(routes.ETHERNETIP_MODEL_ADD, request2.httpMethods.POST, value);
  },
  handleAction2 = function (itemValue) {
    return request2.request(routes.ETHERNETIP_MODEL_LIST, request2.httpMethods.POST, itemValue);
  },
  handleAction3 = function (currentValue) {
    return request2.request(routes.ETHERNETIP_MODEL_DEL, request2.httpMethods.POST, currentValue);
  },
  handleAction4 = function (fieldValue) {
    return request2.request(routes.ETHERNETIP_MODEL_EDIT, request2.httpMethods.POST, fieldValue);
  },
  handleAction5 = function (entryValue) {
    return request2.request(routes.ETHERNETIP_DATA_ADD, request2.httpMethods.POST, entryValue);
  },
  handleAction6 = function (dataValue) {
    return request2.request(routes.ETHERNETIP_DATA_DEL, request2.httpMethods.POST, dataValue);
  },
  handleAction7 = function (optionValue) {
    return request2.request(routes.ETHERNETIP_DATA_EDIT, request2.httpMethods.POST, optionValue);
  },
  handleAction8 = function (inputValue) {
    return request2.request(routes.ETHERNETIP_DATA_LIST, request2.httpMethods.POST, inputValue);
  };
export { handleAction as addEthernetIPModel };
export { handleAction2 as getEthernetIPModelList };
export { handleAction3 as delEthernetIPModel };
export { handleAction4 as editEthernetIPModel };
export { handleAction5 as addEthernetIPData };
export { handleAction6 as delEthernetIPData };
export { handleAction7 as editEthernetIPData };
export { handleAction8 as getEthernetIPDataList };