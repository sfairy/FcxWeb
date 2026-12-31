import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray"; // Recovered webpack module 2a66 from chunk-113db975.
// Extracted shared module 2a66
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
function cloneValue(fieldValueSecondary) {
  return fieldValueSecondary ? JSON.parse(JSON.stringify(fieldValueSecondary)) : fieldValueSecondary;
}
function toLowerCaseResult(itemValue, currentValue) {
  if (itemValue && currentValue) {
    if (Object.prototype.hasOwnProperty.call(itemValue, currentValue)) return itemValue[currentValue];
    var findValue = Object.keys(itemValue).find(function (entryItem) {
      return entryItem.toLowerCase() === String(currentValue).toLowerCase();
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
function buildHistoryDataSeries(filterValue) {
  var selectedValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    selectedValueSecondary = Array.isArray(filterValue) ? filterValue.filter(Boolean) : [],
    selectedValueTertiary = selectedValue.groupBy || "none",
    selectedValueQuaternary = selectedValue.aggregate || "none",
    selectedValueQuinary = selectedValue.aggregateField || "dataValue";
  if ("none" === selectedValueQuaternary) return selectedValueSecondary.map(cloneValue);
  var valueMap = new Map();
  return selectedValueSecondary.forEach(function (entryItemSecondary) {
    var selectedValueSenary = "none" === selectedValueTertiary ? "全部" : function (rowValue, itemIndex, itemIndexSecondary) {
      var selectedValueSeptenary = itemIndexSecondary.externalDeviceColumn || "deviceUuid",
        selectedValueOctonary = itemIndexSecondary.externalDataColumn || "modelDataUuid";
      switch (itemIndex) {
        case "device":
          return toLowerCaseResult(rowValue, selectedValueSeptenary) || toLowerCaseResult(rowValue, "deviceName") || "未分组设备";
        case "data":
          return toLowerCaseResult(rowValue, selectedValueOctonary) || toLowerCaseResult(rowValue, "modelDataUuid") || toLowerCaseResult(rowValue, "dataName") || "未分组数据";
        case "hour":
        case "day":
          return JSON.stringify([toLowerCaseResult(rowValue, selectedValueSeptenary) || "", toLowerCaseResult(rowValue, selectedValueOctonary) || "", stringResult(resolveValue(rowValue, itemIndexSecondary), itemIndex) || "未分组时间"]);
        default:
          return String(rowValue && void 0 !== rowValue._row ? rowValue._row : "");
      }
    }(entryItemSecondary, selectedValueTertiary, selectedValue);
    valueMap.has(selectedValueSenary) || valueMap.set(selectedValueSenary, []);
    valueMap.get(selectedValueSenary).push(entryItemSecondary);
  }), Array.from(valueMap.entries()).map(function (entryItemTertiary, itemIndexTertiary) {
    var computedValue = slicedToArray(entryItemTertiary, 2),
      memberValue = computedValue[0],
      memberValueSecondary = computedValue[1],
      selectedValueNonary = memberValueSecondary[0] || {},
      resultRecord = {};
    if (resultRecord._row = itemIndexTertiary, resultRecord._groupKey = memberValue, resultRecord._groupCount = memberValueSecondary.length, "none" === selectedValueTertiary) resultRecord.dataName = "合计";else {
      if ("hour" === selectedValueTertiary || "day" === selectedValueTertiary) {
        var parsedData = JSON.parse(memberValue),
          computedValueSecondary = slicedToArray(parsedData, 3),
          memberValueTertiary = computedValueSecondary[0],
          memberValueQuaternary = computedValueSecondary[1],
          memberValueQuinary = computedValueSecondary[2];
        resultRecord.deviceUuid = memberValueTertiary;
        resultRecord.modelDataUuid = memberValueQuaternary;
        resultRecord.deviceName = toLowerCaseResult(selectedValueNonary, "deviceName");
        resultRecord.dataName = toLowerCaseResult(selectedValueNonary, "dataName");
        resultRecord.recordTime = memberValueQuinary;
        resultRecord.happenTime = memberValueQuinary;
        selectedValue.externalDeviceColumn && (resultRecord[selectedValue.externalDeviceColumn] = memberValueTertiary);
        selectedValue.externalDataColumn && (resultRecord[selectedValue.externalDataColumn] = memberValueQuaternary);
        selectedValue.externalTimeColumn && (resultRecord[selectedValue.externalTimeColumn] = memberValueQuinary);
      } else "device" === selectedValueTertiary ? (resultRecord.deviceUuid = toLowerCaseResult(selectedValueNonary, selectedValue.externalDeviceColumn) || toLowerCaseResult(selectedValueNonary, "deviceUuid") || memberValue, resultRecord.deviceName = toLowerCaseResult(selectedValueNonary, "deviceName") || memberValue, resultRecord.dataName = toLowerCaseResult(selectedValueNonary, "dataName") || "", resultRecord._groupKey = "".concat(resultRecord.deviceName).concat(resultRecord.dataName ? " / ".concat(resultRecord.dataName) : ""), selectedValue.externalDeviceColumn && (resultRecord[selectedValue.externalDeviceColumn] = toLowerCaseResult(selectedValueNonary, selectedValue.externalDeviceColumn) || memberValue)) : "data" === selectedValueTertiary && (resultRecord.modelDataUuid = toLowerCaseResult(selectedValueNonary, selectedValue.externalDataColumn) || toLowerCaseResult(selectedValueNonary, "modelDataUuid"), resultRecord.dataName = toLowerCaseResult(selectedValueNonary, "dataName") || memberValue, selectedValue.externalDataColumn && (resultRecord[selectedValue.externalDataColumn] = toLowerCaseResult(selectedValueNonary, selectedValue.externalDataColumn) || memberValue));
    }
    var valueSet = new Set(memberValueSecondary.map(function (entryItemQuaternary) {
      return toLowerCaseResult(entryItemQuaternary, "dataUnit");
    }).filter(Boolean));
    if (valueSet.size === 1 && (resultRecord.dataUnit = Array.from(valueSet)[0]), "none" !== selectedValueQuaternary) {
      var computedValueTertiary = function (sliceValue, itemIndexQuaternary, itemIndexQuinary, itemIndexSenary) {
        ["first", "last", "delta"].includes(itemIndexQuinary) && (sliceValue = sliceValue.slice().sort(function (leftItem, leftItemSecondary) {
          var getTimeValue = new Date(resolveValue(leftItem, itemIndexSenary)).getTime(),
            getTimeValueSecondary = new Date(resolveValue(leftItemSecondary, itemIndexSenary)).getTime();
          return Number.isFinite(getTimeValue) && Number.isFinite(getTimeValueSecondary) ? getTimeValue - getTimeValueSecondary : 0;
        }));
        var derivedListSecondary = sliceValue.map(function (entryItemQuinary) {
          return toLowerCaseResult(entryItemQuinary, itemIndexQuaternary);
        }).filter(function (entryItemSenary) {
          return null != entryItemSenary && "" !== entryItemSenary;
        }).map(isFiniteResult).filter(function (entryItemSeptenary) {
          return null !== entryItemSeptenary;
        });
        return derivedListSecondary.length ? "count" === itemIndexQuinary ? sliceValue.length : "sum" === itemIndexQuinary ? derivedListSecondary.reduce(function (accumulator, currentItem) {
          return accumulator + currentItem;
        }, 0) : "min" === itemIndexQuinary ? Math.min.apply(Math, toConsumableArray(derivedListSecondary)) : "max" === itemIndexQuinary ? Math.max.apply(Math, toConsumableArray(derivedListSecondary)) : "avg" === itemIndexQuinary ? derivedListSecondary.reduce(function (accumulatorSecondary, currentItemSecondary) {
          return accumulatorSecondary + currentItemSecondary;
        }, 0) / derivedListSecondary.length : "first" === itemIndexQuinary ? derivedListSecondary[0] : "last" === itemIndexQuinary ? derivedListSecondary[derivedListSecondary.length - 1] : "delta" === itemIndexQuinary ? derivedListSecondary[derivedListSecondary.length - 1] - derivedListSecondary[0] : derivedListSecondary[0] : "count" === itemIndexQuinary ? sliceValue.length : "";
      }(memberValueSecondary, selectedValueQuinary, selectedValueQuaternary, selectedValue);
      resultRecord[selectedValueQuinary] = computedValueTertiary;
      resultRecord.aggregateValue = computedValueTertiary;
      resultRecord.aggregateMethod = selectedValueQuaternary;
    }
    return resultRecord;
  });
}
export { buildHistoryDataSeries };