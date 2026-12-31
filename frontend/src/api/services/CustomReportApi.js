import extendsHelper from "@babel/runtime/helpers/esm/extends"; // Recovered webpack module 41b1 from chunk-f30b4c2c.
// Extracted shared module 41b1
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function customReportTemplates() {
  return request.request(routes.CUSTOMREPORTLIST, request.httpMethods.GET, {});
}
function customReportTemplate(fieldValueSecondary) {
  return request.request(routes.CUSTOMREPORTCREATE, request.httpMethods.POST, fieldValueSecondary);
}
function customReportTemplateSecondary(itemValue) {
  return request.request("".concat(routes.CUSTOMREPORTGET, "/").concat(encodeURIComponent(itemValue)), request.httpMethods.GET, {});
}
function customReportTemplateTertiary(currentValue, fieldValue) {
  return request.request("".concat(routes.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(currentValue)), request.httpMethods.POST, extendsHelper(extendsHelper({}, fieldValue), {}, {
    uuid: currentValue
  }));
}
function customReportTemplateDelete(entryValue) {
  return request.request(routes.CUSTOMREPORTDELETE, request.httpMethods.POST, {
    uuid: entryValue
  });
}
function customReportDatasets() {
  return request.request(routes.CUSTOMREPORTDATASETS, request.httpMethods.GET, {});
}
function customReportDatasetFields(dataValue) {
  var selectedValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    urlParams = new URLSearchParams({
      dataset: dataValue || "history"
    });
  return selectedValue.table && urlParams.set("table", selectedValue.table), request.request("".concat(routes.CUSTOMREPORTFIELDS, "?").concat(urlParams.toString()), request.httpMethods.GET, {});
}
function customReportDatasetPreview(optionValue) {
  return request.request(routes.CUSTOMREPORTPREVIEW, request.httpMethods.POST, optionValue, {
    timeout: 120000
  });
}
function customReportDataSources() {
  return request.request(routes.CUSTOMREPORTDATASOURCES, request.httpMethods.GET, {});
}
function customReportDataSource(inputValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCE, request.httpMethods.POST, inputValue);
}
function customReportDataSourceSecondary(resultValue, cellValue) {
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCE, "/").concat(encodeURIComponent(resultValue)), request.httpMethods.POST, extendsHelper(extendsHelper({}, cellValue), {}, {
    uuid: resultValue
  }));
}
function customReportDataSourceDelete(rowValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCEDELETE, request.httpMethods.POST, {
    uuid: rowValue
  });
}
function customReportDataSourceTest(payloadValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCETEST, request.httpMethods.POST, payloadValue);
}
function customReportDataSourceTables(fieldValueTertiary) {
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCETABLES, "?uuid=").concat(encodeURIComponent(fieldValueTertiary)), request.httpMethods.GET, {});
}
function customReportDataSourceColumns(fieldValueQuaternary, fieldValueQuinary) {
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCECOLUMNS, "?uuid=").concat(encodeURIComponent(fieldValueQuaternary), "&table=").concat(encodeURIComponent(fieldValueQuinary || "")), request.httpMethods.GET, {});
}
function customReportDataSourceValues(fieldValueSenary, fieldValueSeptenary, fieldValueOctonary, fieldValueNonary) {
  var urlParamsSecondary = new URLSearchParams({
    uuid: fieldValueSenary,
    table: fieldValueSeptenary,
    column: fieldValueOctonary,
    search: fieldValueNonary || ""
  });
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCEVALUES, "?").concat(urlParamsSecondary.toString()), request.httpMethods.GET, {});
}
function customReportDataSourceSQLPreview(fieldValueDenary) {
  return request.request(routes.CUSTOMREPORTDATASOURCESQLPREVIEW, request.httpMethods.POST, fieldValueDenary, {
    timeout: 120000
  });
}
function customReportTemplateQuaternary(fieldValueAuxiliary) {
  return request.request("".concat(routes.CUSTOMREPORTPUBLISH, "/").concat(encodeURIComponent(fieldValueAuxiliary), "/Publish"), request.httpMethods.POST, {});
}
function customReportTemplateQuinary(fieldValueAlternate) {
  return request.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(fieldValueAlternate), "/Versions"), request.httpMethods.GET, {});
}
function customReportTemplateSenary(fieldValueBackup, fieldValueCached) {
  return request.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(fieldValueBackup), "/Version/").concat(encodeURIComponent(fieldValueCached)), request.httpMethods.GET, {});
}
function customReportTemplateSeptenary(fieldValueCandidate) {
  return request.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(fieldValueCandidate), "/PublishedVersion"), request.httpMethods.GET, {});
}
function customReportGroups() {
  return request.request(routes.CUSTOMREPORTGROUPS, request.httpMethods.GET, {});
}
function customReportGroup(fieldValueCaptured) {
  return request.request(routes.CUSTOMREPORTGROUP, request.httpMethods.POST, fieldValueCaptured);
}
function customReportGroupSecondary(fieldValueCombined, fieldValueCompact) {
  return request.request("".concat(routes.CUSTOMREPORTGROUP, "/").concat(encodeURIComponent(fieldValueCombined)), request.httpMethods.POST, extendsHelper(extendsHelper({}, fieldValueCompact), {}, {
    uuid: fieldValueCombined
  }));
}
function customReportGroupDelete(fieldValueComputed) {
  return request.request(routes.CUSTOMREPORTGROUPDELETE, request.httpMethods.POST, {
    uuid: fieldValueComputed
  });
}
function customReportEvents(fieldValueContextual) {
  var selectedValueSecondary = fieldValueContextual ? "?templateUuid=".concat(encodeURIComponent(fieldValueContextual)) : "";
  return request.request("".concat(routes.CUSTOMREPORTEVENTS).concat(selectedValueSecondary), request.httpMethods.GET, {});
}
function customReportEvent(fieldValueCurrent) {
  return request.request(routes.CUSTOMREPORTEVENT, request.httpMethods.POST, fieldValueCurrent);
}
function customReportEventSecondary(fieldValueDerived, fieldValueDetailed) {
  return request.request("".concat(routes.CUSTOMREPORTEVENT, "/").concat(encodeURIComponent(fieldValueDerived)), request.httpMethods.POST, extendsHelper(extendsHelper({}, fieldValueDetailed), {}, {
    uuid: fieldValueDerived
  }));
}
function customReportEventDelete(fieldValueEffective) {
  return request.request(routes.CUSTOMREPORTEVENTDELETE, request.httpMethods.POST, {
    uuid: fieldValueEffective
  });
}
function customReportRuns(fieldValueExpanded) {
  var selectedValueTertiary = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8,
    urlParamsTertiary = new URLSearchParams({
      page: String(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1),
      pageSize: String(selectedValueTertiary)
    });
  return fieldValueExpanded && urlParamsTertiary.set("templateUuid", fieldValueExpanded), request.request("".concat(routes.CUSTOMREPORTRUNS, "?").concat(urlParamsTertiary.toString()), request.httpMethods.GET, {});
}
function customReportRun(fieldValueExtended) {
  return request.request("".concat(routes.CUSTOMREPORTRUNDOWNLOAD, "/").concat(encodeURIComponent(fieldValueExtended), "/Download"), request.httpMethods.GET, {}, {
    responseType: "blob"
  });
}
function customReportTemplateOctonary(fieldValueFallback) {
  var selectedValueQuaternary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return request.request("".concat(routes.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(fieldValueFallback), "/Run"), request.httpMethods.POST, selectedValueQuaternary);
}
function customReportRunsSecondary(fieldValueFiltered) {
  var selectedValueQuinary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return request.request("".concat(routes.CUSTOMREPORTRUNS.replace(/Runs$/, "Run"), "/").concat(encodeURIComponent(fieldValueFiltered), "/Retry"), request.httpMethods.POST, selectedValueQuinary);
}
function customReportRetention() {
  return request.request(routes.CUSTOMREPORTRETENTION, request.httpMethods.GET, {});
}
function customReportRetentionSecondary(fieldValueGrouped) {
  return request.request(routes.CUSTOMREPORTRETENTION, request.httpMethods.POST, fieldValueGrouped);
}
function customReportArchiveDirs(fieldValueHandled) {
  return request.request("".concat(routes.CUSTOMREPORTARCHIVEDIRS, "?path=").concat(encodeURIComponent(fieldValueHandled || "")), request.httpMethods.GET, {});
}
function customReportSchemes(fieldValueIncoming) {
  return request.request("".concat(routes.CUSTOMREPORTSCHEMES, "?templateUuid=").concat(encodeURIComponent(fieldValueIncoming || "")), request.httpMethods.GET, {});
}
function customReportScheme(fieldValueIndexed) {
  return request.request(routes.CUSTOMREPORTSCHEME, request.httpMethods.POST, fieldValueIndexed);
}
function customReportSchemeDelete(fieldValueJoined, fieldValueKeyed) {
  return request.request(routes.CUSTOMREPORTSCHEMEDELETE, request.httpMethods.POST, {
    uuid: fieldValueJoined,
    templateUuid: fieldValueKeyed
  });
}
export { customReportTemplates };
export { customReportTemplate };
export { customReportTemplateSecondary };
export { customReportTemplateTertiary };
export { customReportTemplateDelete };
export { customReportDatasets };
export { customReportDatasetFields };
export { customReportDatasetPreview };
export { customReportDataSources };
export { customReportDataSource };
export { customReportDataSourceSecondary };
export { customReportDataSourceDelete };
export { customReportDataSourceTest };
export { customReportDataSourceTables };
export { customReportDataSourceColumns };
export { customReportDataSourceValues };
export { customReportDataSourceSQLPreview };
export { customReportTemplateQuaternary };
export { customReportTemplateQuinary };
export { customReportTemplateSenary };
export { customReportTemplateSeptenary };
export { customReportGroups };
export { customReportGroup };
export { customReportGroupSecondary };
export { customReportGroupDelete };
export { customReportEvents };
export { customReportEvent };
export { customReportEventSecondary };
export { customReportEventDelete };
export { customReportRuns };
export { customReportRun };
export { customReportTemplateOctonary };
export { customReportRunsSecondary };
export { customReportRetention };
export { customReportRetentionSecondary };
export { customReportArchiveDirs };
export { customReportSchemes };
export { customReportScheme };
export { customReportSchemeDelete };