// Recovered webpack module 52ae from chunk-e95054a0.
// Extracted shared module 52ae
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function snmpmodeladd(fieldValueSecondary) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.SNMPMODELADD, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function snmpmodelget(currentValue) {
  return aResultSecondary.apply(this, arguments);
}
function aResultSecondary() {
  return (aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(fieldValue) {
    return regeneratorRuntime.a().wrap(function (iteratorState) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.SNMPMODELSINGLE, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary);
  }))).apply(this, arguments);
}
function snmpmodeledit(entryValue) {
  return aResultTertiary.apply(this, arguments);
}
function aResultTertiary() {
  return (aResultTertiary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(dataValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.SNMPMODELEDIT, request.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueTertiary);
  }))).apply(this, arguments);
}
function snmpmodelsavemib(optionValue) {
  return aResultQuaternary.apply(this, arguments);
}
function aResultQuaternary() {
  return (aResultQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(inputValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.SAVEMIB, request.httpMethods.POST, inputValue, {
            timeout: 600000000
          }));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueQuaternary);
  }))).apply(this, arguments);
}
function snmpmodellist(resultValue) {
  return aResultQuinary.apply(this, arguments);
}
function aResultQuinary() {
  return (aResultQuinary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(selectedValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return iteratorStateQuaternary.abrupt("return", request.request(routes.SNMPMODELLIST, request.httpMethods.POST, selectedValue));
        case 1:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueQuinary);
  }))).apply(this, arguments);
}
function snmpmodeldel(cellValue) {
  return aResultSenary.apply(this, arguments);
}
function aResultSenary() {
  return (aResultSenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(rowValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
      for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
        case 0:
          return iteratorStateQuinary.abrupt("return", request.request(routes.SNMPMODELDELETE, request.httpMethods.POST, rowValue));
        case 1:
        case "end":
          return iteratorStateQuinary.stop();
      }
    }, resolveValueSenary);
  }))).apply(this, arguments);
}
function snmpmodelgetmibs(payloadValue) {
  return aResultSeptenary.apply(this, arguments);
}
function aResultSeptenary() {
  return (aResultSeptenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(fieldValueTertiary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
      for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
        case 0:
          return iteratorStateSenary.abrupt("return", request.request(routes.GETMIBS, request.httpMethods.POST, fieldValueTertiary));
        case 1:
        case "end":
          return iteratorStateSenary.stop();
      }
    }, resolveValueSeptenary);
  }))).apply(this, arguments);
}
function snmpmodeldeletemibs(fieldValueQuaternary) {
  return aResultOctonary.apply(this, arguments);
}
function aResultOctonary() {
  return (aResultOctonary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(fieldValueQuinary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
      for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
        case 0:
          return iteratorStateSeptenary.abrupt("return", request.request(routes.DELETEMIBS, request.httpMethods.POST, fieldValueQuinary));
        case 1:
        case "end":
          return iteratorStateSeptenary.stop();
      }
    }, resolveValueOctonary);
  }))).apply(this, arguments);
}
function modelDataEdit(fieldValueSenary) {
  return aResultNonary.apply(this, arguments);
}
function aResultNonary() {
  return (aResultNonary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(fieldValueSeptenary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateOctonary) {
      for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
        case 0:
          return iteratorStateOctonary.abrupt("return", request.request(routes.MODELDATAEDIT, request.httpMethods.POST, fieldValueSeptenary));
        case 1:
        case "end":
          return iteratorStateOctonary.stop();
      }
    }, resolveValueNonary);
  }))).apply(this, arguments);
}
function snmpmodelgetmibsSecondary(fieldValueOctonary) {
  return aResultDenary.apply(this, arguments);
}
function aResultDenary() {
  return (aResultDenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(fieldValueNonary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateNonary) {
      for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
        case 0:
          return iteratorStateNonary.abrupt("return", request.request(routes.GETMIBS, request.httpMethods.POST, fieldValueNonary));
        case 1:
        case "end":
          return iteratorStateNonary.stop();
      }
    }, resolveValueDenary);
  }))).apply(this, arguments);
}
function snmpmodelgethistorymibs(fieldValueDenary) {
  return aResultAuxiliary.apply(this, arguments);
}
function aResultAuxiliary() {
  return (aResultAuxiliary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(fieldValueAuxiliary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateDenary) {
      for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
        case 0:
          return iteratorStateDenary.abrupt("return", request.request(routes.GETHistoryMIBS, request.httpMethods.POST, fieldValueAuxiliary));
        case 1:
        case "end":
          return iteratorStateDenary.stop();
      }
    }, resolveValueAuxiliary);
  }))).apply(this, arguments);
}
export { snmpmodeladd };
export { snmpmodelget };
export { snmpmodeledit };
export { snmpmodelsavemib };
export { snmpmodellist };
export { snmpmodeldel };
export { snmpmodelgetmibs };
export { snmpmodeldeletemibs };
export { modelDataEdit };
export { snmpmodelgetmibsSecondary };
export { snmpmodelgethistorymibs };