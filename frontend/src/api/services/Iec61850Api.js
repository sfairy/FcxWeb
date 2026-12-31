// Recovered webpack module 95ad from chunk-9d01ef58.
// Extracted shared module 95ad
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function iec61850ModelAdd2(fieldValueSecondary) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.IEC61850MODELADD, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function iec61850ModelDel2(currentValue) {
  return aResultSecondary.apply(this, arguments);
}
function aResultSecondary() {
  return (aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(fieldValue) {
    return regeneratorRuntime.a().wrap(function (iteratorState) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.IEC61850MODELDEL, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary);
  }))).apply(this, arguments);
}
function iec61850ModelEdit2(entryValue) {
  return aResultTertiary.apply(this, arguments);
}
function aResultTertiary() {
  return (aResultTertiary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(dataValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.IEC61850MODELEDIT, request.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueTertiary);
  }))).apply(this, arguments);
}
function iec61850ModelList2(optionValue) {
  return aResultQuaternary.apply(this, arguments);
}
function aResultQuaternary() {
  return (aResultQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(inputValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.IEC61850MODELLIST, request.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueQuaternary);
  }))).apply(this, arguments);
}
function iec61850ModelNodeIDAdd2(resultValue) {
  return aResultQuinary.apply(this, arguments);
}
function aResultQuinary() {
  return (aResultQuinary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(selectedValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return iteratorStateQuaternary.abrupt("return", request.request(routes.IEC61850MODELNODEIDADD, request.httpMethods.POST, selectedValue));
        case 1:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueQuinary);
  }))).apply(this, arguments);
}
function iec61850ModelNodeIDDel2(cellValue) {
  return aResultSenary.apply(this, arguments);
}
function aResultSenary() {
  return (aResultSenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(rowValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
      for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
        case 0:
          return iteratorStateQuinary.abrupt("return", request.request(routes.IEC61850MODELNODEIDDEL, request.httpMethods.POST, rowValue));
        case 1:
        case "end":
          return iteratorStateQuinary.stop();
      }
    }, resolveValueSenary);
  }))).apply(this, arguments);
}
function iec61850ModelNodeIDEdit2(payloadValue) {
  return aResultSeptenary.apply(this, arguments);
}
function aResultSeptenary() {
  return (aResultSeptenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(fieldValueTertiary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
      for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
        case 0:
          return iteratorStateSenary.abrupt("return", request.request(routes.IEC61850MODELNODEIDEDIT, request.httpMethods.POST, fieldValueTertiary));
        case 1:
        case "end":
          return iteratorStateSenary.stop();
      }
    }, resolveValueSeptenary);
  }))).apply(this, arguments);
}
function iec61850ModelNodeIDList2(fieldValueQuaternary) {
  return aResultOctonary.apply(this, arguments);
}
function aResultOctonary() {
  return (aResultOctonary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(fieldValueQuinary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
      for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
        case 0:
          return iteratorStateSeptenary.abrupt("return", request.request(routes.IEC61850MODELNODEIDLIST, request.httpMethods.POST, fieldValueQuinary));
        case 1:
        case "end":
          return iteratorStateSeptenary.stop();
      }
    }, resolveValueOctonary);
  }))).apply(this, arguments);
}
export { iec61850ModelAdd2 as iec61850ModelAdd };
export { iec61850ModelDel2 as iec61850ModelDel };
export { iec61850ModelEdit2 as iec61850ModelEdit };
export { iec61850ModelList2 as iec61850ModelList };
export { iec61850ModelNodeIDAdd2 as iec61850ModelNodeIDAdd };
export { iec61850ModelNodeIDDel2 as iec61850ModelNodeIDDel };
export { iec61850ModelNodeIDEdit2 as iec61850ModelNodeIDEdit };
export { iec61850ModelNodeIDList2 as iec61850ModelNodeIDList };