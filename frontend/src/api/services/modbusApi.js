// Recovered webpack module 63c5 from chunk-ecf3f2d0.
// Extracted shared module 63c5
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator";
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
function comlist2() {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.COMLIST, request2.httpMethods.POST));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function modbusModelAdd2(value) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.MODBUSMODELADD, request2.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue2);
  }))).apply(this, arguments);
}
function modbusModelList2(currentValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.MODBUSMODELLIST, request2.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue3);
  }))).apply(this, arguments);
}
function modbusModelDel2(entryValue) {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4(dataValue) {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.MODBUSMODELDEL, request2.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue4);
  }))).apply(this, arguments);
}
function modbusModelEdit2(optionValue) {
  return aResult5.apply(this, arguments);
}
function aResult5() {
  return (aResult5 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5(inputValue) {
    return regeneratorRuntime.a().wrap(function (prevValue5) {
      for (;;) switch (prevValue5.prev = prevValue5.next) {
        case 0:
          return prevValue5.abrupt("return", request2.request(routes.MODBUSMODELEDIT, request2.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return prevValue5.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
function modbusModelRegisterGroupAdd2(resultValue) {
  return aResult6.apply(this, arguments);
}
function aResult6() {
  return (aResult6 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6(selectedValue) {
    return regeneratorRuntime.a().wrap(function (prevValue6) {
      for (;;) switch (prevValue6.prev = prevValue6.next) {
        case 0:
          return prevValue6.abrupt("return", request2.request(routes.MODBUSMODELGROUPADD, request2.httpMethods.POST, selectedValue));
        case 1:
        case "end":
          return prevValue6.stop();
      }
    }, resolveValue6);
  }))).apply(this, arguments);
}
function modbusModelRegisterGroupEdit2(cellValue) {
  return aResult7.apply(this, arguments);
}
function aResult7() {
  return (aResult7 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7(rowValue) {
    return regeneratorRuntime.a().wrap(function (prevValue7) {
      for (;;) switch (prevValue7.prev = prevValue7.next) {
        case 0:
          return prevValue7.abrupt("return", request2.request(routes.MODBUSMODELGROUPEDIT, request2.httpMethods.POST, rowValue));
        case 1:
        case "end":
          return prevValue7.stop();
      }
    }, resolveValue7);
  }))).apply(this, arguments);
}
function modbusModelRegisterGroupDel2(payloadValue) {
  return aResult8.apply(this, arguments);
}
function aResult8() {
  return (aResult8 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8(valueA) {
    return regeneratorRuntime.a().wrap(function (prevValue8) {
      for (;;) switch (prevValue8.prev = prevValue8.next) {
        case 0:
          return prevValue8.abrupt("return", request2.request(routes.MODBUSMODELGROUPDEL, request2.httpMethods.POST, valueA));
        case 1:
        case "end":
          return prevValue8.stop();
      }
    }, resolveValue8);
  }))).apply(this, arguments);
}
function modbusModelRegisterGroupList2(valueB) {
  return aResult9.apply(this, arguments);
}
function aResult9() {
  return (aResult9 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9(valueC) {
    return regeneratorRuntime.a().wrap(function (prevValue9) {
      for (;;) switch (prevValue9.prev = prevValue9.next) {
        case 0:
          return prevValue9.abrupt("return", request2.request(routes.MODBUSMODELGROUPLIST, request2.httpMethods.POST, valueC));
        case 1:
        case "end":
          return prevValue9.stop();
      }
    }, resolveValue9);
  }))).apply(this, arguments);
}
function modbusModelRegisterList2(valueD) {
  return aResult10.apply(this, arguments);
}
function aResult10() {
  return (aResult10 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10(valueE) {
    return regeneratorRuntime.a().wrap(function (prevValue10) {
      for (;;) switch (prevValue10.prev = prevValue10.next) {
        case 0:
          return prevValue10.abrupt("return", request2.request(routes.MODBUSMODELREGISTERADDRESSLIST, request2.httpMethods.POST, valueE));
        case 1:
        case "end":
          return prevValue10.stop();
      }
    }, resolveValue10);
  }))).apply(this, arguments);
}
function modbusModelRegisterEdit2(valueF) {
  return aResult11.apply(this, arguments);
}
function aResult11() {
  return (aResult11 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11(valueG) {
    return regeneratorRuntime.a().wrap(function (prevValue11) {
      for (;;) switch (prevValue11.prev = prevValue11.next) {
        case 0:
          return prevValue11.abrupt("return", request2.request(routes.MODBUSMODELREGISTERADDRESSEDIT, request2.httpMethods.POST, valueG));
        case 1:
        case "end":
          return prevValue11.stop();
      }
    }, resolveValue11);
  }))).apply(this, arguments);
}
function modbusModelRegisterAdd2(valueH) {
  return aResult12.apply(this, arguments);
}
function aResult12() {
  return (aResult12 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue12(valueJ) {
    return regeneratorRuntime.a().wrap(function (prevValue12) {
      for (;;) switch (prevValue12.prev = prevValue12.next) {
        case 0:
          return prevValue12.abrupt("return", request2.request(routes.MODBUSMODELREGISTERADDRESSADD, request2.httpMethods.POST, valueJ));
        case 1:
        case "end":
          return prevValue12.stop();
      }
    }, resolveValue12);
  }))).apply(this, arguments);
}
function modbusModelRegisterDel2(valueK) {
  return aResult13.apply(this, arguments);
}
function aResult13() {
  return (aResult13 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue13(valueL) {
    return regeneratorRuntime.a().wrap(function (prevValue13) {
      for (;;) switch (prevValue13.prev = prevValue13.next) {
        case 0:
          return prevValue13.abrupt("return", request2.request(routes.MODBUSMODELREGISTERADDRESSDEL, request2.httpMethods.POST, valueL));
        case 1:
        case "end":
          return prevValue13.stop();
      }
    }, resolveValue13);
  }))).apply(this, arguments);
}
export { comlist2 as comlist };
export { modbusModelAdd2 as modbusModelAdd };
export { modbusModelList2 as modbusModelList };
export { modbusModelDel2 as modbusModelDel };
export { modbusModelEdit2 as modbusModelEdit };
export { modbusModelRegisterGroupAdd2 as modbusModelRegisterGroupAdd };
export { modbusModelRegisterGroupEdit2 as modbusModelRegisterGroupEdit };
export { modbusModelRegisterGroupDel2 as modbusModelRegisterGroupDel };
export { modbusModelRegisterGroupList2 as modbusModelRegisterGroupList };
export { modbusModelRegisterList2 as modbusModelRegisterList };
export { modbusModelRegisterEdit2 as modbusModelRegisterEdit };
export { modbusModelRegisterAdd2 as modbusModelRegisterAdd };
export { modbusModelRegisterDel2 as modbusModelRegisterDel };