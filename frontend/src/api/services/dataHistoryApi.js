// Recovered webpack module c2ec from chunk-ba6231fc.
// Extracted shared module c2ec
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator";
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
function getAlarmHistoryList2(value) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.GETHISTORYALARMLIST, request2.httpMethods.POST, itemValue, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function getVideoAlarmHistoryList2(currentValue) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.GETVIDEOALARMHISTORYLIST, request2.httpMethods.POST, fieldValue, {
            timeout: 600000
          }));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue2);
  }))).apply(this, arguments);
}
function getDataHistoryList3(entryValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3(dataValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.GETHISTORYDATALIST, request2.httpMethods.POST, dataValue, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue3);
  }))).apply(this, arguments);
}
function getDataHistoryList22(optionValue) {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4(inputValue) {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.GETHISTORYDATALIST, request2.httpMethods.POST, inputValue, {
            timeout: 30000
          }));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue4);
  }))).apply(this, arguments);
}
function saveReportQueryScheme2(resultValue) {
  return aResult5.apply(this, arguments);
}
function aResult5() {
  return (aResult5 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5(selectedValue) {
    return regeneratorRuntime.a().wrap(function (prevValue5) {
      for (;;) switch (prevValue5.prev = prevValue5.next) {
        case 0:
          return prevValue5.abrupt("return", request2.request(routes.SAVEREPORTQUERYSCHEME, request2.httpMethods.POST, selectedValue));
        case 1:
        case "end":
          return prevValue5.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
function deleteReportQueryScheme2(cellValue) {
  return aResult6.apply(this, arguments);
}
function aResult6() {
  return (aResult6 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6(rowValue) {
    return regeneratorRuntime.a().wrap(function (prevValue6) {
      for (;;) switch (prevValue6.prev = prevValue6.next) {
        case 0:
          return prevValue6.abrupt("return", request2.request(routes.DELETEREPORTQUERYSCHEME, request2.httpMethods.POST, rowValue));
        case 1:
        case "end":
          return prevValue6.stop();
      }
    }, resolveValue6);
  }))).apply(this, arguments);
}
function getReportQuerySchemeList2(payloadValue) {
  return aResult7.apply(this, arguments);
}
function aResult7() {
  return (aResult7 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7(valueA) {
    return regeneratorRuntime.a().wrap(function (prevValue7) {
      for (;;) switch (prevValue7.prev = prevValue7.next) {
        case 0:
          return prevValue7.abrupt("return", request2.request(routes.GETREPORTQUERYSCHEMELIST, request2.httpMethods.POST, valueA));
        case 1:
        case "end":
          return prevValue7.stop();
      }
    }, resolveValue7);
  }))).apply(this, arguments);
}
function getDataHistoryReport2(valueB) {
  return aResult8.apply(this, arguments);
}
function aResult8() {
  return (aResult8 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8(valueC) {
    return regeneratorRuntime.a().wrap(function (prevValue8) {
      for (;;) switch (prevValue8.prev = prevValue8.next) {
        case 0:
          return prevValue8.abrupt("return", request2.request(routes.GETHISTORYDATAREPORT, request2.httpMethods.POST, valueC, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue8.stop();
      }
    }, resolveValue8);
  }))).apply(this, arguments);
}
function getDiyDataHistoryList2(valueD) {
  return aResult9.apply(this, arguments);
}
function aResult9() {
  return (aResult9 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9(valueE) {
    return regeneratorRuntime.a().wrap(function (prevValue9) {
      for (;;) switch (prevValue9.prev = prevValue9.next) {
        case 0:
          return prevValue9.abrupt("return", request2.request(routes.GETDIYHISTORYDATALIST, request2.httpMethods.POST, valueE, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue9.stop();
      }
    }, resolveValue9);
  }))).apply(this, arguments);
}
function getChartDataHistoryList2(valueF) {
  return aResult10.apply(this, arguments);
}
function aResult10() {
  return (aResult10 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10(valueG) {
    return regeneratorRuntime.a().wrap(function (prevValue10) {
      for (;;) switch (prevValue10.prev = prevValue10.next) {
        case 0:
          return prevValue10.abrupt("return", request2.request(routes.GETCHARTHISTORYDATALIST, request2.httpMethods.POST, valueG, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue10.stop();
      }
    }, resolveValue10);
  }))).apply(this, arguments);
}
function getTrendChartData2(valueH) {
  return aResult11.apply(this, arguments);
}
function aResult11() {
  return (aResult11 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11(valueJ) {
    return regeneratorRuntime.a().wrap(function (prevValue11) {
      for (;;) switch (prevValue11.prev = prevValue11.next) {
        case 0:
          return prevValue11.abrupt("return", request2.request(routes.GETCHARTHISTORYTRENDDATALIST, request2.httpMethods.POST, valueJ, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue11.stop();
      }
    }, resolveValue11);
  }))).apply(this, arguments);
}
function getHistoryHour2(valueK) {
  return aResult12.apply(this, arguments);
}
function aResult12() {
  return (aResult12 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue12(valueL) {
    return regeneratorRuntime.a().wrap(function (prevValue12) {
      for (;;) switch (prevValue12.prev = prevValue12.next) {
        case 0:
          return prevValue12.abrupt("return", request2.request(routes.GETHISTORYHOUR, request2.httpMethods.POST, valueL, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue12.stop();
      }
    }, resolveValue12);
  }))).apply(this, arguments);
}
function getHistoryDayDifferenceReport2(valueM) {
  return aResult13.apply(this, arguments);
}
function aResult13() {
  return (aResult13 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue13(valueN) {
    return regeneratorRuntime.a().wrap(function (prevValue13) {
      for (;;) switch (prevValue13.prev = prevValue13.next) {
        case 0:
          return prevValue13.abrupt("return", request2.request(routes.GETHISTORYDIFFERENCEDAY, request2.httpMethods.POST, valueN, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue13.stop();
      }
    }, resolveValue13);
  }))).apply(this, arguments);
}
function getHistoryWeeklyDifferenceReport2(valueP) {
  return aResult14.apply(this, arguments);
}
function aResult14() {
  return (aResult14 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue14(valueQ) {
    return regeneratorRuntime.a().wrap(function (prevValue14) {
      for (;;) switch (prevValue14.prev = prevValue14.next) {
        case 0:
          return prevValue14.abrupt("return", request2.request(routes.GETHISTORYDIFFERENCEWEEKLY, request2.httpMethods.POST, valueQ, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue14.stop();
      }
    }, resolveValue14);
  }))).apply(this, arguments);
}
function getHistoryMonthDifferenceReport2(valueR) {
  return aResult15.apply(this, arguments);
}
function aResult15() {
  return (aResult15 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue15(valueS) {
    return regeneratorRuntime.a().wrap(function (prevValue15) {
      for (;;) switch (prevValue15.prev = prevValue15.next) {
        case 0:
          return prevValue15.abrupt("return", request2.request(routes.GETHISTORYDIFFERENCEMONTH, request2.httpMethods.POST, valueS, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue15.stop();
      }
    }, resolveValue15);
  }))).apply(this, arguments);
}
function getHistoryYearDifferenceReport2(valueT) {
  return aResult16.apply(this, arguments);
}
function aResult16() {
  return (aResult16 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue16(valueU) {
    return regeneratorRuntime.a().wrap(function (prevValue16) {
      for (;;) switch (prevValue16.prev = prevValue16.next) {
        case 0:
          return prevValue16.abrupt("return", request2.request(routes.GETHISTORYDIFFERENCEYEAR, request2.httpMethods.POST, valueU, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue16.stop();
      }
    }, resolveValue16);
  }))).apply(this, arguments);
}
function getHistoryDiyDifferenceReport2(valueV) {
  return aResult17.apply(this, arguments);
}
function aResult17() {
  return (aResult17 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue17(valueW) {
    return regeneratorRuntime.a().wrap(function (prevValue17) {
      for (;;) switch (prevValue17.prev = prevValue17.next) {
        case 0:
          return prevValue17.abrupt("return", request2.request(routes.GETHISTORYDIYDIFFERENCEREPORT, request2.httpMethods.POST, valueW, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue17.stop();
      }
    }, resolveValue17);
  }))).apply(this, arguments);
}
function getTrendChartDataByDate2(valueX) {
  return aResult18.apply(this, arguments);
}
function aResult18() {
  return (aResult18 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue18(valueY) {
    return regeneratorRuntime.a().wrap(function (prevValue18) {
      for (;;) switch (prevValue18.prev = prevValue18.next) {
        case 0:
          return prevValue18.abrupt("return", request2.request(routes.GETCHARTHISTORYTRENDDATABYDATE, request2.httpMethods.POST, valueY, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue18.stop();
      }
    }, resolveValue18);
  }))).apply(this, arguments);
}
export { getAlarmHistoryList2 as getAlarmHistoryList };
export { getVideoAlarmHistoryList2 as getVideoAlarmHistoryList };
export { getDataHistoryList3 as getDataHistoryList };
export { getDataHistoryList22 as getDataHistoryList2 };
export { saveReportQueryScheme2 as saveReportQueryScheme };
export { deleteReportQueryScheme2 as deleteReportQueryScheme };
export { getReportQuerySchemeList2 as getReportQuerySchemeList };
export { getDataHistoryReport2 as getDataHistoryReport };
export { getDiyDataHistoryList2 as getDiyDataHistoryList };
export { getChartDataHistoryList2 as getChartDataHistoryList };
export { getTrendChartData2 as getTrendChartData };
export { getHistoryHour2 as getHistoryHour };
export { getHistoryDayDifferenceReport2 as getHistoryDayDifferenceReport };
export { getHistoryWeeklyDifferenceReport2 as getHistoryWeeklyDifferenceReport };
export { getHistoryMonthDifferenceReport2 as getHistoryMonthDifferenceReport };
export { getHistoryYearDifferenceReport2 as getHistoryYearDifferenceReport };
export { getHistoryDiyDifferenceReport2 as getHistoryDiyDifferenceReport };
export { getTrendChartDataByDate2 as getTrendChartDataByDate };