// Recovered webpack module ca4c from chunk-df2dd9fc.
// Extracted shared module ca4c
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
function getJournal2(value) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.JOURNALGET, request2.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function getRuntimeLog2(currentValue) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.RUNTIMELOGGET, request2.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue2);
  }))).apply(this, arguments);
}
function getRuntimeLogModules2(entryValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3(dataValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.RUNTIMELOGMODULES, request2.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue3);
  }))).apply(this, arguments);
}
function getRuntimeLogConfig2() {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.RUNTIMELOGCONFIGGET, request2.httpMethods.POST, {}));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue4);
  }))).apply(this, arguments);
}
function saveRuntimeLogConfig2(optionValue) {
  return aResult5.apply(this, arguments);
}
function aResult5() {
  return (aResult5 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5(inputValue) {
    return regeneratorRuntime.a().wrap(function (prevValue5) {
      for (;;) switch (prevValue5.prev = prevValue5.next) {
        case 0:
          return prevValue5.abrupt("return", request2.request(routes.RUNTIMELOGCONFIGSAVE, request2.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return prevValue5.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
export { getJournal2 as getJournal };
export { getRuntimeLog2 as getRuntimeLog };
export { getRuntimeLogModules2 as getRuntimeLogModules };
export { getRuntimeLogConfig2 as getRuntimeLogConfig };
export { saveRuntimeLogConfig2 as saveRuntimeLogConfig };