import extendsHelper from "@babel/runtime/helpers/esm/extends"; // Recovered webpack module 41b1 from chunk-f30b4c2c.
// Extracted shared module 41b1
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
function customReportTemplates2() {
  return request2.request(routes.CUSTOMREPORTLIST, request2.httpMethods.GET, {});
}
function customReportTemplate9(value) {
  return request2.request(routes.CUSTOMREPORTCREATE, request2.httpMethods.POST, value);
}
function customReportTemplate22(itemValue) {
  return request2.request("".concat(routes.CUSTOMREPORTGET, "/").concat(encodeURIComponent(itemValue)), request2.httpMethods.GET, {});
}
function customReportTemplate32(currentValue, fieldValue) {
  return request2.request("".concat(routes.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(currentValue)), request2.httpMethods.POST, extendsHelper(extendsHelper({}, fieldValue), {}, {
    uuid: currentValue
  }));
}
function customReportTemplateDelete2(entryValue) {
  return request2.request(routes.CUSTOMREPORTDELETE, request2.httpMethods.POST, {
    uuid: entryValue
  });
}
function customReportDatasets2() {
  return request2.request(routes.CUSTOMREPORTDATASETS, request2.httpMethods.GET, {});
}
function customReportDatasetFields2(dataValue) {
  var selectedValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    urlParams = new URLSearchParams({
      dataset: dataValue || "history"
    });
  return selectedValue.table && urlParams.set("table", selectedValue.table), request2.request("".concat(routes.CUSTOMREPORTFIELDS, "?").concat(urlParams.toString()), request2.httpMethods.GET, {});
}
function customReportDatasetPreview2(optionValue) {
  return request2.request(routes.CUSTOMREPORTPREVIEW, request2.httpMethods.POST, optionValue, {
    timeout: 120000
  });
}
function customReportDataSources2() {
  return request2.request(routes.CUSTOMREPORTDATASOURCES, request2.httpMethods.GET, {});
}
function customReportDataSource3(inputValue) {
  return request2.request(routes.CUSTOMREPORTDATASOURCE, request2.httpMethods.POST, inputValue);
}
function customReportDataSource22(resultValue, cellValue) {
  return request2.request("".concat(routes.CUSTOMREPORTDATASOURCE, "/").concat(encodeURIComponent(resultValue)), request2.httpMethods.POST, extendsHelper(extendsHelper({}, cellValue), {}, {
    uuid: resultValue
  }));
}
function customReportDataSourceDelete2(rowValue) {
  return request2.request(routes.CUSTOMREPORTDATASOURCEDELETE, request2.httpMethods.POST, {
    uuid: rowValue
  });
}
function customReportDataSourceTest2(payloadValue) {
  return request2.request(routes.CUSTOMREPORTDATASOURCETEST, request2.httpMethods.POST, payloadValue);
}
function customReportDataSourceTables2(valueA) {
  return request2.request("".concat(routes.CUSTOMREPORTDATASOURCETABLES, "?uuid=").concat(encodeURIComponent(valueA)), request2.httpMethods.GET, {});
}
function customReportDataSourceColumns2(valueB, valueC) {
  return request2.request("".concat(routes.CUSTOMREPORTDATASOURCECOLUMNS, "?uuid=").concat(encodeURIComponent(valueB), "&table=").concat(encodeURIComponent(valueC || "")), request2.httpMethods.GET, {});
}
function customReportDataSourceValues2(valueD, valueE, valueF, valueG) {
  var urlParams2 = new URLSearchParams({
    uuid: valueD,
    table: valueE,
    column: valueF,
    search: valueG || ""
  });
  return request2.request("".concat(routes.CUSTOMREPORTDATASOURCEVALUES, "?").concat(urlParams2.toString()), request2.httpMethods.GET, {});
}
function customReportDataSourceSQLPreview2(valueH) {
  return request2.request(routes.CUSTOMREPORTDATASOURCESQLPREVIEW, request2.httpMethods.POST, valueH, {
    timeout: 120000
  });
}
function customReportTemplate42(valueJ) {
  return request2.request("".concat(routes.CUSTOMREPORTPUBLISH, "/").concat(encodeURIComponent(valueJ), "/Publish"), request2.httpMethods.POST, {});
}
function customReportTemplate52(valueK) {
  return request2.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(valueK), "/Versions"), request2.httpMethods.GET, {});
}
function customReportTemplate62(valueL, valueM) {
  return request2.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(valueL), "/Version/").concat(encodeURIComponent(valueM)), request2.httpMethods.GET, {});
}
function customReportTemplate72(valueN) {
  return request2.request("".concat(routes.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(valueN), "/PublishedVersion"), request2.httpMethods.GET, {});
}
function customReportGroups2() {
  return request2.request(routes.CUSTOMREPORTGROUPS, request2.httpMethods.GET, {});
}
function customReportGroup3(valueP) {
  return request2.request(routes.CUSTOMREPORTGROUP, request2.httpMethods.POST, valueP);
}
function customReportGroup22(valueQ, valueR) {
  return request2.request("".concat(routes.CUSTOMREPORTGROUP, "/").concat(encodeURIComponent(valueQ)), request2.httpMethods.POST, extendsHelper(extendsHelper({}, valueR), {}, {
    uuid: valueQ
  }));
}
function customReportGroupDelete2(valueS) {
  return request2.request(routes.CUSTOMREPORTGROUPDELETE, request2.httpMethods.POST, {
    uuid: valueS
  });
}
function customReportEvents2(valueT) {
  var selectedValue2 = valueT ? "?templateUuid=".concat(encodeURIComponent(valueT)) : "";
  return request2.request("".concat(routes.CUSTOMREPORTEVENTS).concat(selectedValue2), request2.httpMethods.GET, {});
}
function customReportEvent3(valueU) {
  return request2.request(routes.CUSTOMREPORTEVENT, request2.httpMethods.POST, valueU);
}
function customReportEvent22(valueV, valueW) {
  return request2.request("".concat(routes.CUSTOMREPORTEVENT, "/").concat(encodeURIComponent(valueV)), request2.httpMethods.POST, extendsHelper(extendsHelper({}, valueW), {}, {
    uuid: valueV
  }));
}
function customReportEventDelete2(valueX) {
  return request2.request(routes.CUSTOMREPORTEVENTDELETE, request2.httpMethods.POST, {
    uuid: valueX
  });
}
function customReportRuns3(valueY) {
  var selectedValue3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8,
    urlParams3 = new URLSearchParams({
      page: String(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1),
      pageSize: String(selectedValue3)
    });
  return valueY && urlParams3.set("templateUuid", valueY), request2.request("".concat(routes.CUSTOMREPORTRUNS, "?").concat(urlParams3.toString()), request2.httpMethods.GET, {});
}
function customReportRun2(valueZ) {
  return request2.request("".concat(routes.CUSTOMREPORTRUNDOWNLOAD, "/").concat(encodeURIComponent(valueZ), "/Download"), request2.httpMethods.GET, {}, {
    responseType: "blob"
  });
}
function customReportTemplate82(valueAA) {
  var selectedValue4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return request2.request("".concat(routes.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(valueAA), "/Run"), request2.httpMethods.POST, selectedValue4);
}
function customReportRuns22(valueAB) {
  var selectedValue5 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return request2.request("".concat(routes.CUSTOMREPORTRUNS.replace(/Runs$/, "Run"), "/").concat(encodeURIComponent(valueAB), "/Retry"), request2.httpMethods.POST, selectedValue5);
}
function customReportRetention3() {
  return request2.request(routes.CUSTOMREPORTRETENTION, request2.httpMethods.GET, {});
}
function customReportRetention22(valueAC) {
  return request2.request(routes.CUSTOMREPORTRETENTION, request2.httpMethods.POST, valueAC);
}
function customReportArchiveDirs2(valueAD) {
  return request2.request("".concat(routes.CUSTOMREPORTARCHIVEDIRS, "?path=").concat(encodeURIComponent(valueAD || "")), request2.httpMethods.GET, {});
}
function customReportSchemes2(valueAE) {
  return request2.request("".concat(routes.CUSTOMREPORTSCHEMES, "?templateUuid=").concat(encodeURIComponent(valueAE || "")), request2.httpMethods.GET, {});
}
function customReportScheme2(valueAF) {
  return request2.request(routes.CUSTOMREPORTSCHEME, request2.httpMethods.POST, valueAF);
}
function customReportSchemeDelete2(valueAG, valueAH) {
  return request2.request(routes.CUSTOMREPORTSCHEMEDELETE, request2.httpMethods.POST, {
    uuid: valueAG,
    templateUuid: valueAH
  });
}
export { customReportTemplates2 as customReportTemplates };
export { customReportTemplate9 as customReportTemplate };
export { customReportTemplate22 as customReportTemplate2 };
export { customReportTemplate32 as customReportTemplate3 };
export { customReportTemplateDelete2 as customReportTemplateDelete };
export { customReportDatasets2 as customReportDatasets };
export { customReportDatasetFields2 as customReportDatasetFields };
export { customReportDatasetPreview2 as customReportDatasetPreview };
export { customReportDataSources2 as customReportDataSources };
export { customReportDataSource3 as customReportDataSource };
export { customReportDataSource22 as customReportDataSource2 };
export { customReportDataSourceDelete2 as customReportDataSourceDelete };
export { customReportDataSourceTest2 as customReportDataSourceTest };
export { customReportDataSourceTables2 as customReportDataSourceTables };
export { customReportDataSourceColumns2 as customReportDataSourceColumns };
export { customReportDataSourceValues2 as customReportDataSourceValues };
export { customReportDataSourceSQLPreview2 as customReportDataSourceSQLPreview };
export { customReportTemplate42 as customReportTemplate4 };
export { customReportTemplate52 as customReportTemplate5 };
export { customReportTemplate62 as customReportTemplate6 };
export { customReportTemplate72 as customReportTemplate7 };
export { customReportGroups2 as customReportGroups };
export { customReportGroup3 as customReportGroup };
export { customReportGroup22 as customReportGroup2 };
export { customReportGroupDelete2 as customReportGroupDelete };
export { customReportEvents2 as customReportEvents };
export { customReportEvent3 as customReportEvent };
export { customReportEvent22 as customReportEvent2 };
export { customReportEventDelete2 as customReportEventDelete };
export { customReportRuns3 as customReportRuns };
export { customReportRun2 as customReportRun };
export { customReportTemplate82 as customReportTemplate8 };
export { customReportRuns22 as customReportRuns2 };
export { customReportRetention3 as customReportRetention };
export { customReportRetention22 as customReportRetention2 };
export { customReportArchiveDirs2 as customReportArchiveDirs };
export { customReportSchemes2 as customReportSchemes };
export { customReportScheme2 as customReportScheme };
export { customReportSchemeDelete2 as customReportSchemeDelete };