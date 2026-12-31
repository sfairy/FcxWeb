// Recovered webpack module 8a21 from chunk-6b2ec940.
// Extracted shared module 8a21
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
var optionsRecord = {
  options: function () {
    return request.request(routes.MAINTENANCEOPTIONS, request.httpMethods.POST);
  },
  stats: function () {
    return request.request(routes.MAINTENANCESTATS, request.httpMethods.POST);
  },
  planList: function (fieldValueSecondary) {
    return request.request(routes.MAINTENANCEPLANLIST, request.httpMethods.POST, fieldValueSecondary);
  },
  planAdd: function (itemValue) {
    return request.request(routes.MAINTENANCEPLANADD, request.httpMethods.POST, itemValue);
  },
  planEdit: function (currentValue) {
    return request.request(routes.MAINTENANCEPLANEDIT, request.httpMethods.POST, currentValue);
  },
  planDelete: function (fieldValue) {
    return request.request(routes.MAINTENANCEPLANDELETE, request.httpMethods.POST, fieldValue);
  },
  repairList: function (entryValue) {
    return request.request(routes.MAINTENANCEREPAIRLIST, request.httpMethods.POST, entryValue);
  },
  repairAdd: function (dataValue) {
    return request.request(routes.MAINTENANCEREPAIRADD, request.httpMethods.POST, dataValue);
  },
  repairDelete: function (optionValue) {
    return request.request(routes.MAINTENANCEREPAIRDELETE, request.httpMethods.POST, optionValue);
  },
  repairCreateOrder: function (inputValue) {
    return request.request(routes.MAINTENANCEREPAIRCREATEORDER, request.httpMethods.POST, inputValue);
  },
  workOrderList: function (resultValue) {
    return request.request(routes.MAINTENANCEWORKORDERLIST, request.httpMethods.POST, resultValue);
  },
  workOrderEdit: function (selectedValue) {
    return request.request(routes.MAINTENANCEWORKORDEREDIT, request.httpMethods.POST, selectedValue);
  },
  workOrderDelete: function (cellValue) {
    return request.request(routes.MAINTENANCEWORKORDERDELETE, request.httpMethods.POST, cellValue);
  },
  myWorkOrderList: function (rowValue) {
    return request.request(routes.MAINTENANCEMYWORKORDERLIST, request.httpMethods.POST, rowValue);
  },
  myWorkOrderEdit: function (payloadValue) {
    return request.request(routes.MAINTENANCEMYWORKORDEREDIT, request.httpMethods.POST, payloadValue);
  },
  archiveList: function (fieldValueTertiary) {
    return request.request(routes.MAINTENANCEARCHIVELIST, request.httpMethods.POST, fieldValueTertiary);
  },
  archiveAdd: function (fieldValueQuaternary) {
    return request.request(routes.MAINTENANCEARCHIVEADD, request.httpMethods.POST, fieldValueQuaternary);
  },
  archiveEdit: function (fieldValueQuinary) {
    return request.request(routes.MAINTENANCEARCHIVEEDIT, request.httpMethods.POST, fieldValueQuinary);
  },
  archiveDelete: function (fieldValueSenary) {
    return request.request(routes.MAINTENANCEARCHIVEDELETE, request.httpMethods.POST, fieldValueSenary);
  }
};
export { optionsRecord as actiona };