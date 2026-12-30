import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray"; // Recovered webpack module 2a66 from chunk-113db975.
// Extracted shared module 2a66
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
function cloneValue(value) {
  return value ? JSON.parse(JSON.stringify(value)) : value;
}
function toLowerCaseResult(itemValue, currentValue) {
  if (itemValue && currentValue) {
    if (Object.prototype.hasOwnProperty.call(itemValue, currentValue)) return itemValue[currentValue];
    var findValue = Object.keys(itemValue).find(function (item) {
      return item.toLowerCase() === String(currentValue).toLowerCase();
    });
    return findValue ? itemValue[findValue] : void 0;
  }
}
function isFiniteResult(trimValue) {
  if (null == trimValue || "boolean" == typeof trimValue || "string" == typeof trimValue && !trimValue.trim() || "object" === typeofValue(trimValue)) return null;
  var numericValue = Number(trimValue);
  return Number.isFinite(numericValue) ? numericValue : null;
}
function resolveValue(fieldValue, externalTimeColumnValue) {
  return toLowerCaseResult(fieldValue, externalTimeColumnValue.externalTimeColumn) || toLowerCaseResult(fieldValue, "recordTime") || toLowerCaseResult(fieldValue, "happenTime") || "";
}
function stringResult(entryValue, dataValue) {
  var dateValue = new Date(entryValue);
  if (Number.isNaN(dateValue.getTime())) return String(entryValue || "");
  "day" === dataValue && dateValue.setHours(0, 0, 0, 0);
  "hour" === dataValue && dateValue.setMinutes(0, 0, 0);
  var handleAction = function (optionValue) {
      return String(optionValue).padStart(2, "0");
    },
    derivedList = "".concat(dateValue.getFullYear(), "-").concat(handleAction(dateValue.getMonth() + 1), "-").concat(handleAction(dateValue.getDate()));
  return "day" === dataValue ? derivedList : "".concat(derivedList, " ").concat(handleAction(dateValue.getHours()), ":00:00");
}
function buildHistoryDataSeries2(filterValue) {
  var selectedValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    selectedValue2 = Array.isArray(filterValue) ? filterValue.filter(Boolean) : [],
    selectedValue3 = selectedValue.groupBy || "none",
    selectedValue4 = selectedValue.aggregate || "none",
    selectedValue5 = selectedValue.aggregateField || "dataValue";
  if ("none" === selectedValue4) return selectedValue2.map(cloneValue);
  var valueMap = new Map();
  return selectedValue2.forEach(function (item2) {
    var selectedValue6 = "none" === selectedValue3 ? "全部" : function (rowValue, itemIndex, itemIndex2) {
      var selectedValue7 = itemIndex2.externalDeviceColumn || "deviceUuid",
        selectedValue8 = itemIndex2.externalDataColumn || "modelDataUuid";
      switch (itemIndex) {
        case "device":
          return toLowerCaseResult(rowValue, selectedValue7) || toLowerCaseResult(rowValue, "deviceName") || "未分组设备";
        case "data":
          return toLowerCaseResult(rowValue, selectedValue8) || toLowerCaseResult(rowValue, "modelDataUuid") || toLowerCaseResult(rowValue, "dataName") || "未分组数据";
        case "hour":
        case "day":
          return JSON.stringify([toLowerCaseResult(rowValue, selectedValue7) || "", toLowerCaseResult(rowValue, selectedValue8) || "", stringResult(resolveValue(rowValue, itemIndex2), itemIndex) || "未分组时间"]);
        default:
          return String(rowValue && void 0 !== rowValue._row ? rowValue._row : "");
      }
    }(item2, selectedValue3, selectedValue);
    valueMap.has(selectedValue6) || valueMap.set(selectedValue6, []);
    valueMap.get(selectedValue6).push(item2);
  }), Array.from(valueMap.entries()).map(function (item3, itemIndex3) {
    var computedValue = slicedToArray(item3, 2),
      memberValue = computedValue[0],
      memberValue2 = computedValue[1],
      selectedValue9 = memberValue2[0] || {},
      resultRecord = {};
    if (resultRecord._row = itemIndex3, resultRecord._groupKey = memberValue, resultRecord._groupCount = memberValue2.length, "none" === selectedValue3) resultRecord.dataName = "合计";else {
      if ("hour" === selectedValue3 || "day" === selectedValue3) {
        var parsedData = JSON.parse(memberValue),
          computedValue2 = slicedToArray(parsedData, 3),
          memberValue3 = computedValue2[0],
          memberValue4 = computedValue2[1],
          memberValue5 = computedValue2[2];
        resultRecord.deviceUuid = memberValue3;
        resultRecord.modelDataUuid = memberValue4;
        resultRecord.deviceName = toLowerCaseResult(selectedValue9, "deviceName");
        resultRecord.dataName = toLowerCaseResult(selectedValue9, "dataName");
        resultRecord.recordTime = memberValue5;
        resultRecord.happenTime = memberValue5;
        selectedValue.externalDeviceColumn && (resultRecord[selectedValue.externalDeviceColumn] = memberValue3);
        selectedValue.externalDataColumn && (resultRecord[selectedValue.externalDataColumn] = memberValue4);
        selectedValue.externalTimeColumn && (resultRecord[selectedValue.externalTimeColumn] = memberValue5);
      } else "device" === selectedValue3 ? (resultRecord.deviceUuid = toLowerCaseResult(selectedValue9, selectedValue.externalDeviceColumn) || toLowerCaseResult(selectedValue9, "deviceUuid") || memberValue, resultRecord.deviceName = toLowerCaseResult(selectedValue9, "deviceName") || memberValue, resultRecord.dataName = toLowerCaseResult(selectedValue9, "dataName") || "", resultRecord._groupKey = "".concat(resultRecord.deviceName).concat(resultRecord.dataName ? " / ".concat(resultRecord.dataName) : ""), selectedValue.externalDeviceColumn && (resultRecord[selectedValue.externalDeviceColumn] = toLowerCaseResult(selectedValue9, selectedValue.externalDeviceColumn) || memberValue)) : "data" === selectedValue3 && (resultRecord.modelDataUuid = toLowerCaseResult(selectedValue9, selectedValue.externalDataColumn) || toLowerCaseResult(selectedValue9, "modelDataUuid"), resultRecord.dataName = toLowerCaseResult(selectedValue9, "dataName") || memberValue, selectedValue.externalDataColumn && (resultRecord[selectedValue.externalDataColumn] = toLowerCaseResult(selectedValue9, selectedValue.externalDataColumn) || memberValue));
    }
    var valueSet = new Set(memberValue2.map(function (item4) {
      return toLowerCaseResult(item4, "dataUnit");
    }).filter(Boolean));
    if (valueSet.size === 1 && (resultRecord.dataUnit = Array.from(valueSet)[0]), "none" !== selectedValue4) {
      var computedValue3 = function (sliceValue, itemIndex4, itemIndex5, itemIndex6) {
        ["first", "last", "delta"].includes(itemIndex5) && (sliceValue = sliceValue.slice().sort(function (leftItem, leftItem2) {
          var getTimeValue = new Date(resolveValue(leftItem, itemIndex6)).getTime(),
            getTimeValue2 = new Date(resolveValue(leftItem2, itemIndex6)).getTime();
          return Number.isFinite(getTimeValue) && Number.isFinite(getTimeValue2) ? getTimeValue - getTimeValue2 : 0;
        }));
        var derivedList2 = sliceValue.map(function (item5) {
          return toLowerCaseResult(item5, itemIndex4);
        }).filter(function (item6) {
          return null != item6 && "" !== item6;
        }).map(isFiniteResult).filter(function (item7) {
          return null !== item7;
        });
        return derivedList2.length ? "count" === itemIndex5 ? sliceValue.length : "sum" === itemIndex5 ? derivedList2.reduce(function (accumulator, currentItem) {
          return accumulator + currentItem;
        }, 0) : "min" === itemIndex5 ? Math.min.apply(Math, toConsumableArray(derivedList2)) : "max" === itemIndex5 ? Math.max.apply(Math, toConsumableArray(derivedList2)) : "avg" === itemIndex5 ? derivedList2.reduce(function (accumulator2, currentItem2) {
          return accumulator2 + currentItem2;
        }, 0) / derivedList2.length : "first" === itemIndex5 ? derivedList2[0] : "last" === itemIndex5 ? derivedList2[derivedList2.length - 1] : "delta" === itemIndex5 ? derivedList2[derivedList2.length - 1] - derivedList2[0] : derivedList2[0] : "count" === itemIndex5 ? sliceValue.length : "";
      }(memberValue2, selectedValue5, selectedValue4, selectedValue);
      resultRecord[selectedValue5] = computedValue3;
      resultRecord.aggregateValue = computedValue3;
      resultRecord.aggregateMethod = selectedValue4;
    }
    return resultRecord;
  });
}
export { buildHistoryDataSeries2 as buildHistoryDataSeries };