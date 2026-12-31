// Recovered webpack module 8448 from chunk-90d7de00.
// Extracted shared module 8448
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
function opcuaModelAdd2(value) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.OPCUAMODELADD, request2.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function opcuaModelDel2(currentValue) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.OPCUAMODELDEL, request2.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue2);
  }))).apply(this, arguments);
}
function opcuaModelEdit2(entryValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3(dataValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.OPCUAMODELEDIT, request2.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue3);
  }))).apply(this, arguments);
}
function opcuaModelList2(optionValue) {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4(inputValue) {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.OPCUAMODELLIST, request2.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue4);
  }))).apply(this, arguments);
}
function opcuaModelNodeIDAdd2(resultValue) {
  return aResult5.apply(this, arguments);
}
function aResult5() {
  return (aResult5 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5(selectedValue) {
    return regeneratorRuntime.a().wrap(function (prevValue5) {
      for (;;) switch (prevValue5.prev = prevValue5.next) {
        case 0:
          return prevValue5.abrupt("return", request2.request(routes.OPCUAMODELNODEIDADD, request2.httpMethods.POST, selectedValue));
        case 1:
        case "end":
          return prevValue5.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
function opcuaModelNodeIDDel2(cellValue) {
  return aResult6.apply(this, arguments);
}
function aResult6() {
  return (aResult6 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6(rowValue) {
    return regeneratorRuntime.a().wrap(function (prevValue6) {
      for (;;) switch (prevValue6.prev = prevValue6.next) {
        case 0:
          return prevValue6.abrupt("return", request2.request(routes.OPCUAMODELNODEIDDEL, request2.httpMethods.POST, rowValue));
        case 1:
        case "end":
          return prevValue6.stop();
      }
    }, resolveValue6);
  }))).apply(this, arguments);
}
function opcuaModelNodeIDEdit2(payloadValue) {
  return aResult7.apply(this, arguments);
}
function aResult7() {
  return (aResult7 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7(valueA) {
    return regeneratorRuntime.a().wrap(function (prevValue7) {
      for (;;) switch (prevValue7.prev = prevValue7.next) {
        case 0:
          return prevValue7.abrupt("return", request2.request(routes.OPCUAMODELNODEIDEDIT, request2.httpMethods.POST, valueA));
        case 1:
        case "end":
          return prevValue7.stop();
      }
    }, resolveValue7);
  }))).apply(this, arguments);
}
function opcuaModelNodeIDList2(valueB) {
  return aResult8.apply(this, arguments);
}
function aResult8() {
  return (aResult8 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8(valueC) {
    return regeneratorRuntime.a().wrap(function (prevValue8) {
      for (;;) switch (prevValue8.prev = prevValue8.next) {
        case 0:
          return prevValue8.abrupt("return", request2.request(routes.OPCUAMODELNODEIDLIST, request2.httpMethods.POST, valueC));
        case 1:
        case "end":
          return prevValue8.stop();
      }
    }, resolveValue8);
  }))).apply(this, arguments);
}
export { opcuaModelAdd2 as opcuaModelAdd };
export { opcuaModelDel2 as opcuaModelDel };
export { opcuaModelEdit2 as opcuaModelEdit };
export { opcuaModelList2 as opcuaModelList };
export { opcuaModelNodeIDAdd2 as opcuaModelNodeIDAdd };
export { opcuaModelNodeIDDel2 as opcuaModelNodeIDDel };
export { opcuaModelNodeIDEdit2 as opcuaModelNodeIDEdit };
export { opcuaModelNodeIDList2 as opcuaModelNodeIDList };