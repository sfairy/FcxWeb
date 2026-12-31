// Recovered webpack module c2ec from chunk-ba6231fc.
// Extracted shared module c2ec
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function getAlarmHistoryList(fieldValueSecondary) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.GETHISTORYALARMLIST, request.httpMethods.POST, itemValue, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function getVideoAlarmHistoryList(currentValue) {
  return aResultSecondary.apply(this, arguments);
}
function aResultSecondary() {
  return (aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(fieldValue) {
    return regeneratorRuntime.a().wrap(function (iteratorState) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.GETVIDEOALARMHISTORYLIST, request.httpMethods.POST, fieldValue, {
            timeout: 600000
          }));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary);
  }))).apply(this, arguments);
}
function getDataHistoryList(entryValue) {
  return aResultTertiary.apply(this, arguments);
}
function aResultTertiary() {
  return (aResultTertiary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(dataValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.GETHISTORYDATALIST, request.httpMethods.POST, dataValue, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueTertiary);
  }))).apply(this, arguments);
}
function getDataHistoryListSecondary(optionValue) {
  return aResultQuaternary.apply(this, arguments);
}
function aResultQuaternary() {
  return (aResultQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(inputValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.GETHISTORYDATALIST, request.httpMethods.POST, inputValue, {
            timeout: 30000
          }));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueQuaternary);
  }))).apply(this, arguments);
}
function saveReportQueryScheme(resultValue) {
  return aResultQuinary.apply(this, arguments);
}
function aResultQuinary() {
  return (aResultQuinary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(selectedValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return iteratorStateQuaternary.abrupt("return", request.request(routes.SAVEREPORTQUERYSCHEME, request.httpMethods.POST, selectedValue));
        case 1:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueQuinary);
  }))).apply(this, arguments);
}
function deleteReportQueryScheme(cellValue) {
  return aResultSenary.apply(this, arguments);
}
function aResultSenary() {
  return (aResultSenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(rowValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
      for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
        case 0:
          return iteratorStateQuinary.abrupt("return", request.request(routes.DELETEREPORTQUERYSCHEME, request.httpMethods.POST, rowValue));
        case 1:
        case "end":
          return iteratorStateQuinary.stop();
      }
    }, resolveValueSenary);
  }))).apply(this, arguments);
}
function getReportQuerySchemeList(payloadValue) {
  return aResultSeptenary.apply(this, arguments);
}
function aResultSeptenary() {
  return (aResultSeptenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(fieldValueTertiary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
      for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
        case 0:
          return iteratorStateSenary.abrupt("return", request.request(routes.GETREPORTQUERYSCHEMELIST, request.httpMethods.POST, fieldValueTertiary));
        case 1:
        case "end":
          return iteratorStateSenary.stop();
      }
    }, resolveValueSeptenary);
  }))).apply(this, arguments);
}
function getDataHistoryReport(fieldValueQuaternary) {
  return aResultOctonary.apply(this, arguments);
}
function aResultOctonary() {
  return (aResultOctonary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(fieldValueQuinary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
      for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
        case 0:
          return iteratorStateSeptenary.abrupt("return", request.request(routes.GETHISTORYDATAREPORT, request.httpMethods.POST, fieldValueQuinary, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateSeptenary.stop();
      }
    }, resolveValueOctonary);
  }))).apply(this, arguments);
}
function getDiyDataHistoryList(fieldValueSenary) {
  return aResultNonary.apply(this, arguments);
}
function aResultNonary() {
  return (aResultNonary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(fieldValueSeptenary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateOctonary) {
      for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
        case 0:
          return iteratorStateOctonary.abrupt("return", request.request(routes.GETDIYHISTORYDATALIST, request.httpMethods.POST, fieldValueSeptenary, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateOctonary.stop();
      }
    }, resolveValueNonary);
  }))).apply(this, arguments);
}
function getChartDataHistoryList(fieldValueOctonary) {
  return aResultDenary.apply(this, arguments);
}
function aResultDenary() {
  return (aResultDenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(fieldValueNonary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateNonary) {
      for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
        case 0:
          return iteratorStateNonary.abrupt("return", request.request(routes.GETCHARTHISTORYDATALIST, request.httpMethods.POST, fieldValueNonary, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateNonary.stop();
      }
    }, resolveValueDenary);
  }))).apply(this, arguments);
}
function getTrendChartData(fieldValueDenary) {
  return aResultAuxiliary.apply(this, arguments);
}
function aResultAuxiliary() {
  return (aResultAuxiliary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(fieldValueAuxiliary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateDenary) {
      for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
        case 0:
          return iteratorStateDenary.abrupt("return", request.request(routes.GETCHARTHISTORYTRENDDATALIST, request.httpMethods.POST, fieldValueAuxiliary, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateDenary.stop();
      }
    }, resolveValueAuxiliary);
  }))).apply(this, arguments);
}
function getHistoryHour(fieldValueAlternate) {
  return aResultAlternate.apply(this, arguments);
}
function aResultAlternate() {
  return (aResultAlternate = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(fieldValueBackup) {
    return regeneratorRuntime.a().wrap(function (iteratorStateAuxiliary) {
      for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
        case 0:
          return iteratorStateAuxiliary.abrupt("return", request.request(routes.GETHISTORYHOUR, request.httpMethods.POST, fieldValueBackup, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateAuxiliary.stop();
      }
    }, resolveValueAlternate);
  }))).apply(this, arguments);
}
function getHistoryDayDifferenceReport(fieldValueCached) {
  return aResultBackup.apply(this, arguments);
}
function aResultBackup() {
  return (aResultBackup = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup(fieldValueCandidate) {
    return regeneratorRuntime.a().wrap(function (iteratorStateAlternate) {
      for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
        case 0:
          return iteratorStateAlternate.abrupt("return", request.request(routes.GETHISTORYDIFFERENCEDAY, request.httpMethods.POST, fieldValueCandidate, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateAlternate.stop();
      }
    }, resolveValueBackup);
  }))).apply(this, arguments);
}
function getHistoryWeeklyDifferenceReport(fieldValueCaptured) {
  return aResultCached.apply(this, arguments);
}
function aResultCached() {
  return (aResultCached = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached(fieldValueCombined) {
    return regeneratorRuntime.a().wrap(function (iteratorStateBackup) {
      for (;;) switch (iteratorStateBackup.prev = iteratorStateBackup.next) {
        case 0:
          return iteratorStateBackup.abrupt("return", request.request(routes.GETHISTORYDIFFERENCEWEEKLY, request.httpMethods.POST, fieldValueCombined, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateBackup.stop();
      }
    }, resolveValueCached);
  }))).apply(this, arguments);
}
function getHistoryMonthDifferenceReport(fieldValueCompact) {
  return aResultCandidate.apply(this, arguments);
}
function aResultCandidate() {
  return (aResultCandidate = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate(fieldValueComputed) {
    return regeneratorRuntime.a().wrap(function (iteratorStateCached) {
      for (;;) switch (iteratorStateCached.prev = iteratorStateCached.next) {
        case 0:
          return iteratorStateCached.abrupt("return", request.request(routes.GETHISTORYDIFFERENCEMONTH, request.httpMethods.POST, fieldValueComputed, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateCached.stop();
      }
    }, resolveValueCandidate);
  }))).apply(this, arguments);
}
function getHistoryYearDifferenceReport(fieldValueContextual) {
  return aResultCaptured.apply(this, arguments);
}
function aResultCaptured() {
  return (aResultCaptured = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured(fieldValueCurrent) {
    return regeneratorRuntime.a().wrap(function (iteratorStateCandidate) {
      for (;;) switch (iteratorStateCandidate.prev = iteratorStateCandidate.next) {
        case 0:
          return iteratorStateCandidate.abrupt("return", request.request(routes.GETHISTORYDIFFERENCEYEAR, request.httpMethods.POST, fieldValueCurrent, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateCandidate.stop();
      }
    }, resolveValueCaptured);
  }))).apply(this, arguments);
}
function getHistoryDiyDifferenceReport(fieldValueDerived) {
  return aResultCombined.apply(this, arguments);
}
function aResultCombined() {
  return (aResultCombined = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCombined(fieldValueDetailed) {
    return regeneratorRuntime.a().wrap(function (iteratorStateCaptured) {
      for (;;) switch (iteratorStateCaptured.prev = iteratorStateCaptured.next) {
        case 0:
          return iteratorStateCaptured.abrupt("return", request.request(routes.GETHISTORYDIYDIFFERENCEREPORT, request.httpMethods.POST, fieldValueDetailed, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateCaptured.stop();
      }
    }, resolveValueCombined);
  }))).apply(this, arguments);
}
function getTrendChartDataByDate(fieldValueEffective) {
  return aResultCompact.apply(this, arguments);
}
function aResultCompact() {
  return (aResultCompact = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCompact(fieldValueExpanded) {
    return regeneratorRuntime.a().wrap(function (iteratorStateCombined) {
      for (;;) switch (iteratorStateCombined.prev = iteratorStateCombined.next) {
        case 0:
          return iteratorStateCombined.abrupt("return", request.request(routes.GETCHARTHISTORYTRENDDATABYDATE, request.httpMethods.POST, fieldValueExpanded, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateCombined.stop();
      }
    }, resolveValueCompact);
  }))).apply(this, arguments);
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