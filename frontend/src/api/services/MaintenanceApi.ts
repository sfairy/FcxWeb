// Recovered webpack module 8a21 from chunk-6b2ec940.
// Extracted shared module 8a21
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
var optionsRecord: DynamicValue = {
  options: function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEOPTIONS, request.httpMethods.POST);
  },
  stats: function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCESTATS, request.httpMethods.POST);
  },
  planList: function (fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEPLANLIST, request.httpMethods.POST, fieldValueSecondary);
  },
  planAdd: function (itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEPLANADD, request.httpMethods.POST, itemValue);
  },
  planEdit: function (currentValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEPLANEDIT, request.httpMethods.POST, currentValue);
  },
  planDelete: function (fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEPLANDELETE, request.httpMethods.POST, fieldValue);
  },
  repairList: function (entryValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEREPAIRLIST, request.httpMethods.POST, entryValue);
  },
  repairAdd: function (dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEREPAIRADD, request.httpMethods.POST, dataValue);
  },
  repairDelete: function (optionValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEREPAIRDELETE, request.httpMethods.POST, optionValue);
  },
  repairCreateOrder: function (inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEREPAIRCREATEORDER, request.httpMethods.POST, inputValue);
  },
  workOrderList: function (resultValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEWORKORDERLIST, request.httpMethods.POST, resultValue);
  },
  workOrderEdit: function (selectedValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEWORKORDEREDIT, request.httpMethods.POST, selectedValue);
  },
  workOrderDelete: function (cellValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEWORKORDERDELETE, request.httpMethods.POST, cellValue);
  },
  myWorkOrderList: function (rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEMYWORKORDERLIST, request.httpMethods.POST, rowValue);
  },
  myWorkOrderEdit: function (payloadValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEMYWORKORDEREDIT, request.httpMethods.POST, payloadValue);
  },
  archiveList: function (fieldValueTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEARCHIVELIST, request.httpMethods.POST, fieldValueTertiary);
  },
  archiveAdd: function (fieldValueQuaternary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEARCHIVEADD, request.httpMethods.POST, fieldValueQuaternary);
  },
  archiveEdit: function (fieldValueQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEARCHIVEEDIT, request.httpMethods.POST, fieldValueQuinary);
  },
  archiveDelete: function (fieldValueSenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.MAINTENANCEARCHIVEDELETE, request.httpMethods.POST, fieldValueSenary);
  }
};
export { optionsRecord as actiona };