// Recovered webpack module 6878 from chunk-ecf3f2d0.
// Extracted shared module 6878
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator";
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
function getSQLReportTemplete2(value) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.GETSQLREPORTTEMPLETE, request2.httpMethods.POST, itemValue, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function addSQLReportTemplete2(currentValue) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.ADDSQLREPORTTEMPLETE, request2.httpMethods.POST, fieldValue, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue2);
  }))).apply(this, arguments);
}
function delSQLReportTemplete2(entryValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3(dataValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.DelSQLREPORTTEMPLETE, request2.httpMethods.POST, dataValue, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue3);
  }))).apply(this, arguments);
}
function editSQLReportTemplete2(optionValue) {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4(inputValue) {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.EDITSQLREPORTTEMPLETE, request2.httpMethods.POST, inputValue, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue4);
  }))).apply(this, arguments);
}
function exportSQLTemplate2(resultValue) {
  return aResult5.apply(this, arguments);
}
function aResult5() {
  return (aResult5 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5(selectedValue) {
    return regeneratorRuntime.a().wrap(function (prevValue5) {
      for (;;) switch (prevValue5.prev = prevValue5.next) {
        case 0:
          return prevValue5.abrupt("return", request2.request(routes.EXPORTSQLREPORTTEMPLETE, request2.httpMethods.POST, selectedValue, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue5.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
function sqlcreateAndView2(cellValue) {
  return aResult6.apply(this, arguments);
}
function aResult6() {
  return (aResult6 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6(rowValue) {
    return regeneratorRuntime.a().wrap(function (prevValue6) {
      for (;;) switch (prevValue6.prev = prevValue6.next) {
        case 0:
          return prevValue6.abrupt("return", request2.request(routes.VIEWSQLREPORTTEMPLETE, request2.httpMethods.POST, rowValue, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue6.stop();
      }
    }, resolveValue6);
  }))).apply(this, arguments);
}
export { getSQLReportTemplete2 as getSQLReportTemplete };
export { addSQLReportTemplete2 as addSQLReportTemplete };
export { delSQLReportTemplete2 as delSQLReportTemplete };
export { editSQLReportTemplete2 as editSQLReportTemplete };
export { exportSQLTemplate2 as exportSQLTemplate };
export { sqlcreateAndView2 as sqlcreateAndView };