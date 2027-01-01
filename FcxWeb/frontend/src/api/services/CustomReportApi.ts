import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection"; // Recovered webpack module 41b1 from chunk-f30b4c2c.
// Extracted shared module 41b1
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function customReportTemplates() {
  return request.request(routes.CUSTOMREPORTLIST, request.httpMethods.GET, {});
}
function customReportTemplate(fieldValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTCREATE, request.httpMethods.POST, fieldValue);
}
function getCustomReportTemplate(itemValue?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTGET, "/").concat(encodeURIComponent(itemValue)), request.httpMethods.GET, {});
}
function updateCustomReportTemplate(fieldValue2?: DynamicValue, fieldValue?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(fieldValue2)), request.httpMethods.POST, mergeRecords(mergeRecords({}, fieldValue), {}, {
    uuid: fieldValue2
  }));
}
function customReportTemplateDelete(entryValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTDELETE, request.httpMethods.POST, {
    uuid: entryValue
  });
}
function customReportDatasets() {
  return request.request(routes.CUSTOMREPORTDATASETS, request.httpMethods.GET, {});
}
function customReportDatasetFields(dataValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    urlParams: DynamicValue = new URLSearchParams({
      dataset: dataValue || "history"
    });
  return selectedValue.table && urlParams.set("table", selectedValue.table), request.request("".concat(routes.CUSTOMREPORTFIELDS, "?").concat(urlParams.toString()), request.httpMethods.GET, {});
}
function customReportDatasetPreview(optionValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTPREVIEW, request.httpMethods.POST, optionValue, {
    timeout: 120000
  });
}
function customReportDataSources() {
  return request.request(routes.CUSTOMREPORTDATASOURCES, request.httpMethods.GET, {});
}
function createCustomReportDataSource(inputValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCE, request.httpMethods.POST, inputValue);
}
function updateCustomReportDataSource(resultValue?: DynamicValue, cellValue?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCE, "/").concat(encodeURIComponent(resultValue)), request.httpMethods.POST, mergeRecords(mergeRecords({}, cellValue), {}, {
    uuid: resultValue
  }));
}
function customReportDataSourceDelete(rowValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCEDELETE, request.httpMethods.POST, {
    uuid: rowValue
  });
}
function customReportDataSourceTest(payloadValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCETEST, request.httpMethods.POST, payloadValue);
}
function customReportDataSourceTables(fieldValue?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCETABLES, "?uuid=").concat(encodeURIComponent(fieldValue)), request.httpMethods.GET, {});
}
function customReportDataSourceColumns(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCECOLUMNS, "?uuid=").concat(encodeURIComponent(fieldValue), "&table=").concat(encodeURIComponent(fieldValue2 || "")), request.httpMethods.GET, {});
}
function customReportDataSourceValues(fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue) {
  var urlParams: DynamicValue = new URLSearchParams({
    uuid: fieldValue,
    table: fieldValue2,
    column: fieldValue3,
    search: fieldValue4 || ""
  });
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCEVALUES, "?").concat(urlParams.toString()), request.httpMethods.GET, {});
}
function customReportDataSourceSQLPreview(fieldValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCESQLPREVIEW, request.httpMethods.POST, fieldValue, {
    timeout: 120000
  });
}
function publishCustomReportTemplate(fieldValue?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTPUBLISH, "/").concat(encodeURIComponent(fieldValue), "/Publish"), request.httpMethods.POST, {});
}
function getCustomReportTemplateVersions(fieldValue?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(fieldValue), "/Versions"), request.httpMethods.GET, {});
}
function getCustomReportTemplateVersion(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(fieldValue), "/Version/").concat(encodeURIComponent(fieldValue2)), request.httpMethods.GET, {});
}
function getCustomReportTemplatePublishedVersion(fieldValue?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(fieldValue), "/PublishedVersion"), request.httpMethods.GET, {});
}
function customReportGroups() {
  return request.request(routes.CUSTOMREPORTGROUPS, request.httpMethods.GET, {});
}
function customReportGroup(fieldValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTGROUP, request.httpMethods.POST, fieldValue);
}
function updateCustomReportGroup(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTGROUP, "/").concat(encodeURIComponent(fieldValue)), request.httpMethods.POST, mergeRecords(mergeRecords({}, fieldValue2), {}, {
    uuid: fieldValue
  }));
}
function customReportGroupDelete(fieldValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTGROUPDELETE, request.httpMethods.POST, {
    uuid: fieldValue
  });
}
function customReportEvents(fieldValue?: DynamicValue) {
  var endpointMap: DynamicValue = fieldValue ? "?templateUuid=".concat(encodeURIComponent(fieldValue)) : "";
  return request.request("".concat(routes.CUSTOMREPORTEVENTS).concat(endpointMap), request.httpMethods.GET, {});
}
function customReportEvent(fieldValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTEVENT, request.httpMethods.POST, fieldValue);
}
function updateCustomReportEvent(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTEVENT, "/").concat(encodeURIComponent(fieldValue)), request.httpMethods.POST, mergeRecords(mergeRecords({}, fieldValue2), {}, {
    uuid: fieldValue
  }));
}
function customReportEventDelete(fieldValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTEVENTDELETE, request.httpMethods.POST, {
    uuid: fieldValue
  });
}
function customReportRuns(fieldValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8,
    urlParams: DynamicValue = new URLSearchParams({
      page: String(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1),
      pageSize: String(selectedValue)
    });
  return fieldValue && urlParams.set("templateUuid", fieldValue), request.request("".concat(routes.CUSTOMREPORTRUNS, "?").concat(urlParams.toString()), request.httpMethods.GET, {});
}
function customReportRun(fieldValue?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTRUNDOWNLOAD, "/").concat(encodeURIComponent(fieldValue), "/Download"), request.httpMethods.GET, {}, {
    responseType: "blob"
  });
}
function runCustomReportTemplate(fieldValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return request.request("".concat(routes.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(fieldValue), "/Run"), request.httpMethods.POST, selectedValue);
}
function retryCustomReportRun(fieldValue?: DynamicValue) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return request.request("".concat(routes.CUSTOMREPORTRUNS.replace(/Runs$/, "Run"), "/").concat(encodeURIComponent(fieldValue), "/Retry"), request.httpMethods.POST, selectedValue);
}
function customReportRetention() {
  return request.request(routes.CUSTOMREPORTRETENTION, request.httpMethods.GET, {});
}
function setCustomReportRetention(fieldValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTRETENTION, request.httpMethods.POST, fieldValue);
}
function customReportArchiveDirs(fieldValue?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTARCHIVEDIRS, "?path=").concat(encodeURIComponent(fieldValue || "")), request.httpMethods.GET, {});
}
function customReportSchemes(fieldValue?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTSCHEMES, "?templateUuid=").concat(encodeURIComponent(fieldValue || "")), request.httpMethods.GET, {});
}
function customReportScheme(fieldValue?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTSCHEME, request.httpMethods.POST, fieldValue);
}
function customReportSchemeDelete(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTSCHEMEDELETE, request.httpMethods.POST, {
    uuid: fieldValue,
    templateUuid: fieldValue2
  });
}
export { customReportTemplates };
export { customReportTemplate };
export { getCustomReportTemplate };
export { updateCustomReportTemplate };
export { customReportTemplateDelete };
export { customReportDatasets };
export { customReportDatasetFields };
export { customReportDatasetPreview };
export { customReportDataSources };
export { createCustomReportDataSource };
export { updateCustomReportDataSource };
export { customReportDataSourceDelete };
export { customReportDataSourceTest };
export { customReportDataSourceTables };
export { customReportDataSourceColumns };
export { customReportDataSourceValues };
export { customReportDataSourceSQLPreview };
export { publishCustomReportTemplate };
export { getCustomReportTemplateVersions };
export { getCustomReportTemplateVersion };
export { getCustomReportTemplatePublishedVersion };
export { customReportGroups };
export { customReportGroup };
export { updateCustomReportGroup };
export { customReportGroupDelete };
export { customReportEvents };
export { customReportEvent };
export { updateCustomReportEvent };
export { customReportEventDelete };
export { customReportRuns };
export { customReportRun };
export { runCustomReportTemplate };
export { retryCustomReportRun };
export { customReportRetention };
export { setCustomReportRetention };
export { customReportArchiveDirs };
export { customReportSchemes };
export { customReportScheme };
export { customReportSchemeDelete };