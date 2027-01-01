import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection"; // Recovered webpack module 41b1 from chunk-f30b4c2c.
// Extracted shared module 41b1
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function customReportTemplates(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTLIST, request.httpMethods.GET, {});
}
function customReportTemplate(fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTCREATE, request.httpMethods.POST, fieldValueSecondary);
}
function customReportTemplateSecondary(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTGET, "/").concat(encodeURIComponent(itemValue)), request.httpMethods.GET, {});
}
function customReportTemplateTertiary(currentFieldValue?: DynamicValue, fieldValue?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(currentFieldValue)), request.httpMethods.POST, mergeRecords(mergeRecords({}, fieldValue), {}, {
    uuid: currentFieldValue
  }));
}
function customReportTemplateDelete(entryValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTDELETE, request.httpMethods.POST, {
    uuid: entryValue
  });
}
function customReportDatasets(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTDATASETS, request.httpMethods.GET, {});
}
function customReportDatasetFields(dataValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    urlParams: DynamicValue = new URLSearchParams({
      dataset: dataValue || "history"
    });
  return selectedValue.table && urlParams.set("table", selectedValue.table), request.request("".concat(routes.CUSTOMREPORTFIELDS, "?").concat(urlParams.toString()), request.httpMethods.GET, {});
}
function customReportDatasetPreview(optionValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTPREVIEW, request.httpMethods.POST, optionValue, {
    timeout: 120000
  });
}
function customReportDataSources(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCES, request.httpMethods.GET, {});
}
function customReportDataSource(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCE, request.httpMethods.POST, inputValue);
}
function customReportDataSourceSecondary(resultValue?: DynamicValue, cellValue?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCE, "/").concat(encodeURIComponent(resultValue)), request.httpMethods.POST, mergeRecords(mergeRecords({}, cellValue), {}, {
    uuid: resultValue
  }));
}
function customReportDataSourceDelete(rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCEDELETE, request.httpMethods.POST, {
    uuid: rowValue
  });
}
function customReportDataSourceTest(payloadValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCETEST, request.httpMethods.POST, payloadValue);
}
function customReportDataSourceTables(fieldValueTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCETABLES, "?uuid=").concat(encodeURIComponent(fieldValueTertiary)), request.httpMethods.GET, {});
}
function customReportDataSourceColumns(fieldValueQuaternary?: DynamicValue, fieldValueQuinary?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCECOLUMNS, "?uuid=").concat(encodeURIComponent(fieldValueQuaternary), "&table=").concat(encodeURIComponent(fieldValueQuinary || "")), request.httpMethods.GET, {});
}
function customReportDataSourceValues(fieldValueSenary?: DynamicValue, fieldValueSeptenary?: DynamicValue, fieldValueOctonary?: DynamicValue, fieldValueNonary?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var urlParamsSecondary: DynamicValue = new URLSearchParams({
    uuid: fieldValueSenary,
    table: fieldValueSeptenary,
    column: fieldValueOctonary,
    search: fieldValueNonary || ""
  });
  return request.request("".concat(routes.CUSTOMREPORTDATASOURCEVALUES, "?").concat(urlParamsSecondary.toString()), request.httpMethods.GET, {});
}
function customReportDataSourceSQLPreview(fieldValueDenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTDATASOURCESQLPREVIEW, request.httpMethods.POST, fieldValueDenary, {
    timeout: 120000
  });
}
function customReportTemplateQuaternary(fieldValueAuxiliary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTPUBLISH, "/").concat(encodeURIComponent(fieldValueAuxiliary), "/Publish"), request.httpMethods.POST, {});
}
function customReportTemplateQuinary(fieldValueAlternate?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(fieldValueAlternate), "/Versions"), request.httpMethods.GET, {});
}
function customReportTemplateSenary(fieldValueBackup?: DynamicValue, fieldValueCached?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(fieldValueBackup), "/Version/").concat(encodeURIComponent(fieldValueCached)), request.httpMethods.GET, {});
}
function customReportTemplateSeptenary(fieldValueCandidate?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(fieldValueCandidate), "/PublishedVersion"), request.httpMethods.GET, {});
}
function customReportGroups(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTGROUPS, request.httpMethods.GET, {});
}
function customReportGroup(fieldValueCaptured?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTGROUP, request.httpMethods.POST, fieldValueCaptured);
}
function customReportGroupSecondary(fieldValueCombined?: DynamicValue, fieldValueCompact?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTGROUP, "/").concat(encodeURIComponent(fieldValueCombined)), request.httpMethods.POST, mergeRecords(mergeRecords({}, fieldValueCompact), {}, {
    uuid: fieldValueCombined
  }));
}
function customReportGroupDelete(fieldValueComputed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTGROUPDELETE, request.httpMethods.POST, {
    uuid: fieldValueComputed
  });
}
function customReportEvents(fieldValueContextual?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var selectedValueSecondary: DynamicValue = fieldValueContextual ? "?templateUuid=".concat(encodeURIComponent(fieldValueContextual)) : "";
  return request.request("".concat(routes.CUSTOMREPORTEVENTS).concat(selectedValueSecondary), request.httpMethods.GET, {});
}
function customReportEvent(fieldValueCurrent?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTEVENT, request.httpMethods.POST, fieldValueCurrent);
}
function customReportEventSecondary(fieldValueDerived?: DynamicValue, fieldValueDetailed?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTEVENT, "/").concat(encodeURIComponent(fieldValueDerived)), request.httpMethods.POST, mergeRecords(mergeRecords({}, fieldValueDetailed), {}, {
    uuid: fieldValueDerived
  }));
}
function customReportEventDelete(fieldValueEffective?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTEVENTDELETE, request.httpMethods.POST, {
    uuid: fieldValueEffective
  });
}
function customReportRuns(fieldValueExpanded?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueTertiary: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8,
    urlParamsTertiary: DynamicValue = new URLSearchParams({
      page: String(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1),
      pageSize: String(selectedValueTertiary)
    });
  return fieldValueExpanded && urlParamsTertiary.set("templateUuid", fieldValueExpanded), request.request("".concat(routes.CUSTOMREPORTRUNS, "?").concat(urlParamsTertiary.toString()), request.httpMethods.GET, {});
}
function customReportRun(fieldValueExtended?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTRUNDOWNLOAD, "/").concat(encodeURIComponent(fieldValueExtended), "/Download"), request.httpMethods.GET, {}, {
    responseType: "blob"
  });
}
function customReportTemplateOctonary(fieldValueFallback?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueQuaternary: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return request.request("".concat(routes.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(fieldValueFallback), "/Run"), request.httpMethods.POST, selectedValueQuaternary);
}
function customReportRunsSecondary(fieldValueFiltered?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueQuinary: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return request.request("".concat(routes.CUSTOMREPORTRUNS.replace(/Runs$/, "Run"), "/").concat(encodeURIComponent(fieldValueFiltered), "/Retry"), request.httpMethods.POST, selectedValueQuinary);
}
function customReportRetention(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTRETENTION, request.httpMethods.GET, {});
}
function customReportRetentionSecondary(fieldValueGrouped?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTRETENTION, request.httpMethods.POST, fieldValueGrouped);
}
function customReportArchiveDirs(fieldValueHandled?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTARCHIVEDIRS, "?path=").concat(encodeURIComponent(fieldValueHandled || "")), request.httpMethods.GET, {});
}
function customReportSchemes(fieldValueIncoming?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request("".concat(routes.CUSTOMREPORTSCHEMES, "?templateUuid=").concat(encodeURIComponent(fieldValueIncoming || "")), request.httpMethods.GET, {});
}
function customReportScheme(fieldValueIndexed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.CUSTOMREPORTSCHEME, request.httpMethods.POST, fieldValueIndexed);
}
function customReportSchemeDelete(fieldValueJoined?: DynamicValue, fieldValueKeyed?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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