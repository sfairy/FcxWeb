// Recovered webpack module 63c5 from chunk-ecf3f2d0.
// Extracted shared module 63c5
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function comlist() {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.COMLIST, request.httpMethods.POST));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function modbusModelAdd(fieldValueSecondary) {
  return aResultSecondary.apply(this, arguments);
}
function aResultSecondary() {
  return (aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(itemValue) {
    return regeneratorRuntime.a().wrap(function (iteratorState) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.MODBUSMODELADD, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary);
  }))).apply(this, arguments);
}
function modbusModelList(currentValue) {
  return aResultTertiary.apply(this, arguments);
}
function aResultTertiary() {
  return (aResultTertiary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(fieldValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.MODBUSMODELLIST, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueTertiary);
  }))).apply(this, arguments);
}
function modbusModelDel(entryValue) {
  return aResultQuaternary.apply(this, arguments);
}
function aResultQuaternary() {
  return (aResultQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(dataValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.MODBUSMODELDEL, request.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueQuaternary);
  }))).apply(this, arguments);
}
function modbusModelEdit(optionValue) {
  return aResultQuinary.apply(this, arguments);
}
function aResultQuinary() {
  return (aResultQuinary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(inputValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return iteratorStateQuaternary.abrupt("return", request.request(routes.MODBUSMODELEDIT, request.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueQuinary);
  }))).apply(this, arguments);
}
function modbusModelRegisterGroupAdd(resultValue) {
  return aResultSenary.apply(this, arguments);
}
function aResultSenary() {
  return (aResultSenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(selectedValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
      for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
        case 0:
          return iteratorStateQuinary.abrupt("return", request.request(routes.MODBUSMODELGROUPADD, request.httpMethods.POST, selectedValue));
        case 1:
        case "end":
          return iteratorStateQuinary.stop();
      }
    }, resolveValueSenary);
  }))).apply(this, arguments);
}
function modbusModelRegisterGroupEdit(cellValue) {
  return aResultSeptenary.apply(this, arguments);
}
function aResultSeptenary() {
  return (aResultSeptenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(rowValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
      for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
        case 0:
          return iteratorStateSenary.abrupt("return", request.request(routes.MODBUSMODELGROUPEDIT, request.httpMethods.POST, rowValue));
        case 1:
        case "end":
          return iteratorStateSenary.stop();
      }
    }, resolveValueSeptenary);
  }))).apply(this, arguments);
}
function modbusModelRegisterGroupDel(payloadValue) {
  return aResultOctonary.apply(this, arguments);
}
function aResultOctonary() {
  return (aResultOctonary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(fieldValueTertiary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
      for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
        case 0:
          return iteratorStateSeptenary.abrupt("return", request.request(routes.MODBUSMODELGROUPDEL, request.httpMethods.POST, fieldValueTertiary));
        case 1:
        case "end":
          return iteratorStateSeptenary.stop();
      }
    }, resolveValueOctonary);
  }))).apply(this, arguments);
}
function modbusModelRegisterGroupList(fieldValueQuaternary) {
  return aResultNonary.apply(this, arguments);
}
function aResultNonary() {
  return (aResultNonary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(fieldValueQuinary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateOctonary) {
      for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
        case 0:
          return iteratorStateOctonary.abrupt("return", request.request(routes.MODBUSMODELGROUPLIST, request.httpMethods.POST, fieldValueQuinary));
        case 1:
        case "end":
          return iteratorStateOctonary.stop();
      }
    }, resolveValueNonary);
  }))).apply(this, arguments);
}
function modbusModelRegisterList(fieldValueSenary) {
  return aResultDenary.apply(this, arguments);
}
function aResultDenary() {
  return (aResultDenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(fieldValueSeptenary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateNonary) {
      for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
        case 0:
          return iteratorStateNonary.abrupt("return", request.request(routes.MODBUSMODELREGISTERADDRESSLIST, request.httpMethods.POST, fieldValueSeptenary));
        case 1:
        case "end":
          return iteratorStateNonary.stop();
      }
    }, resolveValueDenary);
  }))).apply(this, arguments);
}
function modbusModelRegisterEdit(fieldValueOctonary) {
  return aResultAuxiliary.apply(this, arguments);
}
function aResultAuxiliary() {
  return (aResultAuxiliary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(fieldValueNonary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateDenary) {
      for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
        case 0:
          return iteratorStateDenary.abrupt("return", request.request(routes.MODBUSMODELREGISTERADDRESSEDIT, request.httpMethods.POST, fieldValueNonary));
        case 1:
        case "end":
          return iteratorStateDenary.stop();
      }
    }, resolveValueAuxiliary);
  }))).apply(this, arguments);
}
function modbusModelRegisterAdd(fieldValueDenary) {
  return aResultAlternate.apply(this, arguments);
}
function aResultAlternate() {
  return (aResultAlternate = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(fieldValueAuxiliary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateAuxiliary) {
      for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
        case 0:
          return iteratorStateAuxiliary.abrupt("return", request.request(routes.MODBUSMODELREGISTERADDRESSADD, request.httpMethods.POST, fieldValueAuxiliary));
        case 1:
        case "end":
          return iteratorStateAuxiliary.stop();
      }
    }, resolveValueAlternate);
  }))).apply(this, arguments);
}
function modbusModelRegisterDel(fieldValueAlternate) {
  return aResultBackup.apply(this, arguments);
}
function aResultBackup() {
  return (aResultBackup = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup(fieldValueBackup) {
    return regeneratorRuntime.a().wrap(function (iteratorStateAlternate) {
      for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
        case 0:
          return iteratorStateAlternate.abrupt("return", request.request(routes.MODBUSMODELREGISTERADDRESSDEL, request.httpMethods.POST, fieldValueBackup));
        case 1:
        case "end":
          return iteratorStateAlternate.stop();
      }
    }, resolveValueBackup);
  }))).apply(this, arguments);
}
export { comlist };
export { modbusModelAdd };
export { modbusModelList };
export { modbusModelDel };
export { modbusModelEdit };
export { modbusModelRegisterGroupAdd };
export { modbusModelRegisterGroupEdit };
export { modbusModelRegisterGroupDel };
export { modbusModelRegisterGroupList };
export { modbusModelRegisterList };
export { modbusModelRegisterEdit };
export { modbusModelRegisterAdd };
export { modbusModelRegisterDel };