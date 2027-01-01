// Recovered webpack module c2ec from chunk-ba6231fc.
// Extracted shared module c2ec
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function getAlarmHistoryList(itemValue?: DynamicValue) {
  return request.request(routes.GETHISTORYALARMLIST, request.httpMethods.POST, itemValue, {
    timeout: 600000000
  });
}
function getVideoAlarmHistoryList(fieldValue?: DynamicValue) {
  return request.request(routes.GETVIDEOALARMHISTORYLIST, request.httpMethods.POST, fieldValue, {
    timeout: 600000
  });
}
function getDataHistoryList(dataValue?: DynamicValue) {
  return request.request(routes.GETHISTORYDATALIST, request.httpMethods.POST, dataValue, {
    timeout: 600000000
  });
}
function getDataHistoryListWithShortTimeout(inputValue?: DynamicValue) {
  return request.request(routes.GETHISTORYDATALIST, request.httpMethods.POST, inputValue, {
    timeout: 30000
  });
}
function saveReportQueryScheme(selectedValue?: DynamicValue) {
  return request.request(routes.SAVEREPORTQUERYSCHEME, request.httpMethods.POST, selectedValue);
}
function deleteReportQueryScheme(rowValue?: DynamicValue) {
  return request.request(routes.DELETEREPORTQUERYSCHEME, request.httpMethods.POST, rowValue);
}
function getReportQuerySchemeList(fieldValue?: DynamicValue) {
  return request.request(routes.GETREPORTQUERYSCHEMELIST, request.httpMethods.POST, fieldValue);
}
function getDataHistoryReport(fieldValue?: DynamicValue) {
  return request.request(routes.GETHISTORYDATAREPORT, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
function getDiyDataHistoryList(fieldValue?: DynamicValue) {
  return request.request(routes.GETDIYHISTORYDATALIST, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
function getChartDataHistoryList(fieldValue?: DynamicValue) {
  return request.request(routes.GETCHARTHISTORYDATALIST, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
function getTrendChartData(fieldValue?: DynamicValue) {
  return request.request(routes.GETCHARTHISTORYTRENDDATALIST, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
function getHistoryHour(fieldValue?: DynamicValue) {
  return request.request(routes.GETHISTORYHOUR, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
function getHistoryDayDifferenceReport(fieldValue?: DynamicValue) {
  return request.request(routes.GETHISTORYDIFFERENCEDAY, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
function getHistoryWeeklyDifferenceReport(fieldValue?: DynamicValue) {
  return request.request(routes.GETHISTORYDIFFERENCEWEEKLY, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
function getHistoryMonthDifferenceReport(fieldValue?: DynamicValue) {
  return request.request(routes.GETHISTORYDIFFERENCEMONTH, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
function getHistoryYearDifferenceReport(fieldValue?: DynamicValue) {
  return request.request(routes.GETHISTORYDIFFERENCEYEAR, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
function getHistoryDiyDifferenceReport(fieldValue?: DynamicValue) {
  return request.request(routes.GETHISTORYDIYDIFFERENCEREPORT, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
function getTrendChartDataByDate(fieldValue?: DynamicValue) {
  return request.request(routes.GETCHARTHISTORYTRENDDATABYDATE, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
export { getAlarmHistoryList };
export { getVideoAlarmHistoryList };
export { getDataHistoryList };
export { getDataHistoryListWithShortTimeout };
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