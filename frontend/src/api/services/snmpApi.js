// Recovered webpack module 52ae from chunk-e95054a0.
// Extracted shared module 52ae
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator";
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
function snmpmodeladd2(value) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.SNMPMODELADD, request2.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function snmpmodelget2(currentValue) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.SNMPMODELSINGLE, request2.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue2);
  }))).apply(this, arguments);
}
function snmpmodeledit2(entryValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3(dataValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.SNMPMODELEDIT, request2.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue3);
  }))).apply(this, arguments);
}
function snmpmodelsavemib2(optionValue) {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4(inputValue) {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.SAVEMIB, request2.httpMethods.POST, inputValue, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue4);
  }))).apply(this, arguments);
}
function snmpmodellist2(resultValue) {
  return aResult5.apply(this, arguments);
}
function aResult5() {
  return (aResult5 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5(selectedValue) {
    return regeneratorRuntime.a().wrap(function (prevValue5) {
      for (;;) switch (prevValue5.prev = prevValue5.next) {
        case 0:
          return prevValue5.abrupt("return", request2.request(routes.SNMPMODELLIST, request2.httpMethods.POST, selectedValue));
        case 1:
        case "end":
          return prevValue5.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
function snmpmodeldel2(cellValue) {
  return aResult6.apply(this, arguments);
}
function aResult6() {
  return (aResult6 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6(rowValue) {
    return regeneratorRuntime.a().wrap(function (prevValue6) {
      for (;;) switch (prevValue6.prev = prevValue6.next) {
        case 0:
          return prevValue6.abrupt("return", request2.request(routes.SNMPMODELDELETE, request2.httpMethods.POST, rowValue));
        case 1:
        case "end":
          return prevValue6.stop();
      }
    }, resolveValue6);
  }))).apply(this, arguments);
}
function snmpmodelgetmibs3(payloadValue) {
  return aResult7.apply(this, arguments);
}
function aResult7() {
  return (aResult7 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7(valueA) {
    return regeneratorRuntime.a().wrap(function (prevValue7) {
      for (;;) switch (prevValue7.prev = prevValue7.next) {
        case 0:
          return prevValue7.abrupt("return", request2.request(routes.GETMIBS, request2.httpMethods.POST, valueA));
        case 1:
        case "end":
          return prevValue7.stop();
      }
    }, resolveValue7);
  }))).apply(this, arguments);
}
function snmpmodeldeletemibs2(valueB) {
  return aResult8.apply(this, arguments);
}
function aResult8() {
  return (aResult8 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8(valueC) {
    return regeneratorRuntime.a().wrap(function (prevValue8) {
      for (;;) switch (prevValue8.prev = prevValue8.next) {
        case 0:
          return prevValue8.abrupt("return", request2.request(routes.DELETEMIBS, request2.httpMethods.POST, valueC));
        case 1:
        case "end":
          return prevValue8.stop();
      }
    }, resolveValue8);
  }))).apply(this, arguments);
}
function modelDataEdit2(valueD) {
  return aResult9.apply(this, arguments);
}
function aResult9() {
  return (aResult9 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9(valueE) {
    return regeneratorRuntime.a().wrap(function (prevValue9) {
      for (;;) switch (prevValue9.prev = prevValue9.next) {
        case 0:
          return prevValue9.abrupt("return", request2.request(routes.MODELDATAEDIT, request2.httpMethods.POST, valueE));
        case 1:
        case "end":
          return prevValue9.stop();
      }
    }, resolveValue9);
  }))).apply(this, arguments);
}
function snmpmodelgetmibs22(valueF) {
  return aResult10.apply(this, arguments);
}
function aResult10() {
  return (aResult10 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10(valueG) {
    return regeneratorRuntime.a().wrap(function (prevValue10) {
      for (;;) switch (prevValue10.prev = prevValue10.next) {
        case 0:
          return prevValue10.abrupt("return", request2.request(routes.GETMIBS, request2.httpMethods.POST, valueG));
        case 1:
        case "end":
          return prevValue10.stop();
      }
    }, resolveValue10);
  }))).apply(this, arguments);
}
function snmpmodelgethistorymibs2(valueH) {
  return aResult11.apply(this, arguments);
}
function aResult11() {
  return (aResult11 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11(valueJ) {
    return regeneratorRuntime.a().wrap(function (prevValue11) {
      for (;;) switch (prevValue11.prev = prevValue11.next) {
        case 0:
          return prevValue11.abrupt("return", request2.request(routes.GETHistoryMIBS, request2.httpMethods.POST, valueJ));
        case 1:
        case "end":
          return prevValue11.stop();
      }
    }, resolveValue11);
  }))).apply(this, arguments);
}
export { snmpmodeladd2 as snmpmodeladd };
export { snmpmodelget2 as snmpmodelget };
export { snmpmodeledit2 as snmpmodeledit };
export { snmpmodelsavemib2 as snmpmodelsavemib };
export { snmpmodellist2 as snmpmodellist };
export { snmpmodeldel2 as snmpmodeldel };
export { snmpmodelgetmibs3 as snmpmodelgetmibs };
export { snmpmodeldeletemibs2 as snmpmodeldeletemibs };
export { modelDataEdit2 as modelDataEdit };
export { snmpmodelgetmibs22 as snmpmodelgetmibs2 };
export { snmpmodelgethistorymibs2 as snmpmodelgethistorymibs };