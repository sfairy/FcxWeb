// Recovered webpack module ff68 from chunk-cbfe987c.
// Extracted shared module ff68
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
function addS7Model2(value) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.SimS7MODELADD, request2.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function delS7Model2(currentValue) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.SimS7MODELDEL, request2.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue2);
  }))).apply(this, arguments);
}
function editS7Model2(entryValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3(dataValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.SimS7MODELEDIT, request2.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue3);
  }))).apply(this, arguments);
}
function getS7ModelList2(optionValue) {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4(inputValue) {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.SimS7MODELLIST, request2.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue4);
  }))).apply(this, arguments);
}
function addS7Data2(resultValue) {
  return aResult5.apply(this, arguments);
}
function aResult5() {
  return (aResult5 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5(selectedValue) {
    return regeneratorRuntime.a().wrap(function (prevValue5) {
      for (;;) switch (prevValue5.prev = prevValue5.next) {
        case 0:
          return prevValue5.abrupt("return", request2.request(routes.SimS7MODELDATAADD, request2.httpMethods.POST, selectedValue));
        case 1:
        case "end":
          return prevValue5.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
function delS7Data2(cellValue) {
  return aResult6.apply(this, arguments);
}
function aResult6() {
  return (aResult6 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6(rowValue) {
    return regeneratorRuntime.a().wrap(function (prevValue6) {
      for (;;) switch (prevValue6.prev = prevValue6.next) {
        case 0:
          return prevValue6.abrupt("return", request2.request(routes.SimS7MODELDATADEL, request2.httpMethods.POST, rowValue));
        case 1:
        case "end":
          return prevValue6.stop();
      }
    }, resolveValue6);
  }))).apply(this, arguments);
}
function editS7Data2(payloadValue) {
  return aResult7.apply(this, arguments);
}
function aResult7() {
  return (aResult7 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7(valueA) {
    return regeneratorRuntime.a().wrap(function (prevValue7) {
      for (;;) switch (prevValue7.prev = prevValue7.next) {
        case 0:
          return prevValue7.abrupt("return", request2.request(routes.SimS7MODELDATAEDIT, request2.httpMethods.POST, valueA));
        case 1:
        case "end":
          return prevValue7.stop();
      }
    }, resolveValue7);
  }))).apply(this, arguments);
}
function getS7DataList2(valueB) {
  return aResult8.apply(this, arguments);
}
function aResult8() {
  return (aResult8 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8(valueC) {
    return regeneratorRuntime.a().wrap(function (prevValue8) {
      for (;;) switch (prevValue8.prev = prevValue8.next) {
        case 0:
          return prevValue8.abrupt("return", request2.request(routes.SimS7MODELDATALIST, request2.httpMethods.POST, valueC));
        case 1:
        case "end":
          return prevValue8.stop();
      }
    }, resolveValue8);
  }))).apply(this, arguments);
}
export { addS7Model2 as addS7Model };
export { delS7Model2 as delS7Model };
export { editS7Model2 as editS7Model };
export { getS7ModelList2 as getS7ModelList };
export { addS7Data2 as addS7Data };
export { delS7Data2 as delS7Data };
export { editS7Data2 as editS7Data };
export { getS7DataList2 as getS7DataList };