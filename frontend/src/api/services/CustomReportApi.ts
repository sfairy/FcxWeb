import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection"; // Recovered webpack module 41b1 from chunk-f30b4c2c.
// Extracted shared module 41b1
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function customReportTemplates() {
  return request.request(routes.CUSTOMREPORTLIST, request.httpMethods.GET, {});
}
function customReportTemplate(fieldValue) {
  return request.request(routes.CUSTOMREPORTCREATE, request.httpMethods.POST, fieldValue);
}
function getCustomReportTemplate(itemValue?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTGET, "/").concat(encodeURIComponent(itemValue)), request.httpMethods.GET, {});
}
function updateCustomReportTemplate(fieldValue2, fieldValue?: DynamicValue) {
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
function customReportDatasetFields(dataValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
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
function customReportDataSource(inputValue?: DynamicValue) {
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
function customReportDataSourceTables(fieldValue) {
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCETABLES, "?uuid=").concat(encodeURIComponent(fieldValue)), request.httpMethods.GET, {});
}
function customReportDataSourceColumns(fieldValue, fieldValue2) {
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCECOLUMNS, "?uuid=").concat(encodeURIComponent(fieldValue), "&table=").concat(encodeURIComponent(fieldValue2 || "")), request.httpMethods.GET, {});
}
function customReportDataSourceValues(fieldValue, fieldValue2, fieldValue3, fieldValue4) {
  var urlParams = new URLSearchParams({
    uuid: fieldValue,
    table: fieldValue2,
    column: fieldValue3,
    search: fieldValue4 || ""
  });
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCEVALUES, "?").concat(urlParams.toString()), request.httpMethods.GET, {});
}
function customReportDataSourceSQLPreview(fieldValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCESQLPREVIEW, request.httpMethods.POST, fieldValue, {
    timeout: 120000
  });
}
function publishCustomReportTemplate(fieldValue) {
  return request.request("".concat(routes.CUSTOMREPORTPUBLISH, "/").concat(encodeURIComponent(fieldValue), "/Publish"), request.httpMethods.POST, {});
}
function getCustomReportTemplateVersions(fieldValue) {
  return request.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(fieldValue), "/Versions"), request.httpMethods.GET, {});
}
function getCustomReportTemplateVersion(fieldValue, fieldValue2) {
  return request.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(fieldValue), "/Version/").concat(encodeURIComponent(fieldValue2)), request.httpMethods.GET, {});
}
function getCustomReportTemplatePublishedVersion(fieldValue) {
  return request.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(fieldValue), "/PublishedVersion"), request.httpMethods.GET, {});
}
function customReportGroups() {
  return request.request(routes.CUSTOMREPORTGROUPS, request.httpMethods.GET, {});
}
function customReportGroup(fieldValue) {
  return request.request(routes.CUSTOMREPORTGROUP, request.httpMethods.POST, fieldValue);
}
function updateCustomReportGroup(fieldValue, fieldValue2) {
  return request.request("".concat(routes.CUSTOMREPORTGROUP, "/").concat(encodeURIComponent(fieldValue)), request.httpMethods.POST, mergeRecords(mergeRecords({}, fieldValue2), {}, {
    uuid: fieldValue
  }));
}
function customReportGroupDelete(fieldValue) {
  return request.request(routes.CUSTOMREPORTGROUPDELETE, request.httpMethods.POST, {
    uuid: fieldValue
  });
}
function customReportEvents(fieldValue) {
  var endpointMap = fieldValue ? "?templateUuid=".concat(encodeURIComponent(fieldValue)) : "";
  return request.request("".concat(routes.CUSTOMREPORTEVENTS).concat(endpointMap), request.httpMethods.GET, {});
}
function customReportEvent(fieldValue) {
  return request.request(routes.CUSTOMREPORTEVENT, request.httpMethods.POST, fieldValue);
}
function updateCustomReportEvent(fieldValue, fieldValue2) {
  return request.request("".concat(routes.CUSTOMREPORTEVENT, "/").concat(encodeURIComponent(fieldValue)), request.httpMethods.POST, mergeRecords(mergeRecords({}, fieldValue2), {}, {
    uuid: fieldValue
  }));
}
function customReportEventDelete(fieldValue) {
  return request.request(routes.CUSTOMREPORTEVENTDELETE, request.httpMethods.POST, {
    uuid: fieldValue
  });
}
function customReportRuns(fieldValue, ..._extraArgs: DynamicValue[]) {
  var selectedValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8,
    urlParams = new URLSearchParams({
      page: String(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1),
      pageSize: String(selectedValue)
    });
  return fieldValue && urlParams.set("templateUuid", fieldValue), request.request("".concat(routes.CUSTOMREPORTRUNS, "?").concat(urlParams.toString()), request.httpMethods.GET, {});
}
function customReportRun(fieldValue) {
  return request.request("".concat(routes.CUSTOMREPORTRUNDOWNLOAD, "/").concat(encodeURIComponent(fieldValue), "/Download"), request.httpMethods.GET, {}, {
    responseType: "blob"
  });
}
function runCustomReportTemplate(fieldValue, ..._extraArgs: DynamicValue[]) {
  var selectedValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return request.request("".concat(routes.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(fieldValue), "/Run"), request.httpMethods.POST, selectedValue);
}
function retryCustomReportRun(fieldValue, ..._extraArgs: DynamicValue[]) {
  var selectedValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return request.request("".concat(routes.CUSTOMREPORTRUNS.replace(/Runs$/, "Run"), "/").concat(encodeURIComponent(fieldValue), "/Retry"), request.httpMethods.POST, selectedValue);
}
function customReportRetention() {
  return request.request(routes.CUSTOMREPORTRETENTION, request.httpMethods.GET, {});
}
function setCustomReportRetention(fieldValue) {
  return request.request(routes.CUSTOMREPORTRETENTION, request.httpMethods.POST, fieldValue);
}
function customReportArchiveDirs(fieldValue) {
  return request.request("".concat(routes.CUSTOMREPORTARCHIVEDIRS, "?path=").concat(encodeURIComponent(fieldValue || "")), request.httpMethods.GET, {});
}
function customReportSchemes(fieldValue) {
  return request.request("".concat(routes.CUSTOMREPORTSCHEMES, "?templateUuid=").concat(encodeURIComponent(fieldValue || "")), request.httpMethods.GET, {});
}
function customReportScheme(fieldValue) {
  return request.request(routes.CUSTOMREPORTSCHEME, request.httpMethods.POST, fieldValue);
}
function customReportSchemeDelete(fieldValue, fieldValue2) {
  return request.request(routes.CUSTOMREPORTSCHEMEDELETE, request.httpMethods.POST, {
    uuid: fieldValue,
    templateUuid: fieldValue2
  });
}
export { customReportTemplates };
export { customReportTemplate };
export { getCustomReportTemplate as customReportTemplateSecondary };
export { updateCustomReportTemplate as customReportTemplateTertiary };
export { customReportTemplateDelete };
export { customReportDatasets };
export { customReportDatasetFields };
export { customReportDatasetPreview };
export { customReportDataSources };
export { customReportDataSource };
export { updateCustomReportDataSource as customReportDataSourceSecondary };
export { customReportDataSourceDelete };
export { customReportDataSourceTest };
export { customReportDataSourceTables };
export { customReportDataSourceColumns };
export { customReportDataSourceValues };
export { customReportDataSourceSQLPreview };
export { publishCustomReportTemplate as customReportTemplateQuaternary };
export { getCustomReportTemplateVersions as customReportTemplateQuinary };
export { getCustomReportTemplateVersion as customReportTemplateSenary };
export { getCustomReportTemplatePublishedVersion as customReportTemplateSeptenary };
export { customReportGroups };
export { customReportGroup };
export { updateCustomReportGroup as customReportGroupSecondary };
export { customReportGroupDelete };
export { customReportEvents };
export { customReportEvent };
export { updateCustomReportEvent as customReportEventSecondary };
export { customReportEventDelete };
export { customReportRuns };
export { customReportRun };
export { runCustomReportTemplate as customReportTemplateOctonary };
export { retryCustomReportRun as customReportRunsSecondary };
export { customReportRetention };
export { setCustomReportRetention as customReportRetentionSecondary };
export { customReportArchiveDirs };
export { customReportSchemes };
export { customReportScheme };
export { customReportSchemeDelete };