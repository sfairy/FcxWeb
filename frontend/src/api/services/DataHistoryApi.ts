// Recovered webpack module c2ec from chunk-ba6231fc.
// Extracted shared module c2ec
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function getAlarmHistoryList(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETHISTORYALARMLIST, request.httpMethods.POST, itemValue, {
    timeout: 600000000
  });
}
function getVideoAlarmHistoryList(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETVIDEOALARMHISTORYLIST, request.httpMethods.POST, fieldValue, {
    timeout: 600000
  });
}
function getDataHistoryList(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETHISTORYDATALIST, request.httpMethods.POST, dataValue, {
    timeout: 600000000
  });
}
function getDataHistoryListSecondary(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETHISTORYDATALIST, request.httpMethods.POST, inputValue, {
    timeout: 30000
  });
}
function saveReportQueryScheme(selectedValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.SAVEREPORTQUERYSCHEME, request.httpMethods.POST, selectedValue);
}
function deleteReportQueryScheme(rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.DELETEREPORTQUERYSCHEME, request.httpMethods.POST, rowValue);
}
function getReportQuerySchemeList(fieldValueTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETREPORTQUERYSCHEMELIST, request.httpMethods.POST, fieldValueTertiary);
}
function getDataHistoryReport(fieldValueQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETHISTORYDATAREPORT, request.httpMethods.POST, fieldValueQuinary, {
    timeout: 600000000
  });
}
function getDiyDataHistoryList(fieldValueSeptenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETDIYHISTORYDATALIST, request.httpMethods.POST, fieldValueSeptenary, {
    timeout: 600000000
  });
}
function getChartDataHistoryList(fieldValueNonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETCHARTHISTORYDATALIST, request.httpMethods.POST, fieldValueNonary, {
    timeout: 600000000
  });
}
function getTrendChartData(fieldValueAuxiliary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETCHARTHISTORYTRENDDATALIST, request.httpMethods.POST, fieldValueAuxiliary, {
    timeout: 600000000
  });
}
function getHistoryHour(fieldValueBackup?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETHISTORYHOUR, request.httpMethods.POST, fieldValueBackup, {
    timeout: 600000000
  });
}
function getHistoryDayDifferenceReport(fieldValueCandidate?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETHISTORYDIFFERENCEDAY, request.httpMethods.POST, fieldValueCandidate, {
    timeout: 600000000
  });
}
function getHistoryWeeklyDifferenceReport(fieldValueCombined?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETHISTORYDIFFERENCEWEEKLY, request.httpMethods.POST, fieldValueCombined, {
    timeout: 600000000
  });
}
function getHistoryMonthDifferenceReport(fieldValueComputed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETHISTORYDIFFERENCEMONTH, request.httpMethods.POST, fieldValueComputed, {
    timeout: 600000000
  });
}
function getHistoryYearDifferenceReport(fieldValueCurrent?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETHISTORYDIFFERENCEYEAR, request.httpMethods.POST, fieldValueCurrent, {
    timeout: 600000000
  });
}
function getHistoryDiyDifferenceReport(fieldValueDetailed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETHISTORYDIYDIFFERENCEREPORT, request.httpMethods.POST, fieldValueDetailed, {
    timeout: 600000000
  });
}
function getTrendChartDataByDate(fieldValueExpanded?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETCHARTHISTORYTRENDDATABYDATE, request.httpMethods.POST, fieldValueExpanded, {
    timeout: 600000000
  });
}
export { getAlarmHistoryList };
export { getVideoAlarmHistoryList };
export { getDataHistoryList };
export { getDataHistoryListSecondary };
export { saveReportQueryScheme };
export { deleteReportQueryScheme };
export { getReportQuerySchemeList };
export { getDataHistoryReport };
export { getDiyDataHistoryList };
export { getChartDataHistoryList };
export { getTrendChartData };
export { getHistoryHour };
export { getHistoryDayDifferenceReport };
export { getHistoryWeeklyDifferenceReport };
export { getHistoryMonthDifferenceReport };
export { getHistoryYearDifferenceReport };
export { getHistoryDiyDifferenceReport };
export { getTrendChartDataByDate };