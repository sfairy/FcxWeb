import type { DynamicValue } from "@/types/dynamic";
import { toPair } from "@/utils/common/collection"; // Recovered webpack module 2a66 from chunk-113db975.
// Extracted shared module 2a66
import { toArray } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
function cloneValue(fieldValueSecondary?: DynamicValue) {
  return fieldValueSecondary ? JSON.parse(JSON.stringify(fieldValueSecondary)) : fieldValueSecondary;
}
function toLowerCaseResult(itemValue?: DynamicValue, currentFieldValue?: DynamicValue) {
  if (itemValue && currentFieldValue) {
    if (Object.prototype.hasOwnProperty.call(itemValue, currentFieldValue)) return itemValue[currentFieldValue];
    var findValue: DynamicValue = Object.keys(itemValue).find(function (entryItem?: DynamicValue) {
      return entryItem.toLowerCase() === String(currentFieldValue).toLowerCase();
    });
    return findValue ? itemValue[findValue] : void 0;
  }
}
function isFiniteResult(trimValue?: DynamicValue) {
  if (null == trimValue || "boolean" == typeof trimValue || "string" == typeof trimValue && !trimValue.trim() || "object" === typeOfValue(trimValue)) return null;
  var numericValue: DynamicValue = Number(trimValue);
  return Number.isFinite(numericValue) ? numericValue : null;
}
function resolveValue(fieldValue?: DynamicValue, externalTimeColumnValue?: DynamicValue) {
  return toLowerCaseResult(fieldValue, externalTimeColumnValue.externalTimeColumn) || toLowerCaseResult(fieldValue, "recordTime") || toLowerCaseResult(fieldValue, "happenTime") || "";
}
function stringResult(entryValue?: DynamicValue, dataValue?: DynamicValue) {
  var dateValue: DynamicValue = new Date(entryValue);
  if (Number.isNaN(dateValue.getTime())) return String(entryValue || "");
  "day" === dataValue && dateValue.setHours(0, 0, 0, 0);
  "hour" === dataValue && dateValue.setMinutes(0, 0, 0);
  var handleAction: DynamicValue = function (optionValue?: DynamicValue) {
      return String(optionValue).padStart(2, "0");
    },
    derivedList: DynamicValue = "".concat(dateValue.getFullYear(), "-").concat(handleAction(dateValue.getMonth() + 1), "-").concat(handleAction(dateValue.getDate()));
  return "day" === dataValue ? derivedList : "".concat(derivedList, " ").concat(handleAction(dateValue.getHours()), ":00:00");
}
function buildHistoryDataSeries(filterValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    selectedValueSecondary: DynamicValue = Array.isArray(filterValue) ? filterValue.filter(Boolean) : [],
    selectedValueTertiary: DynamicValue = selectedValue.groupBy || "none",
    selectedValueQuaternary: DynamicValue = selectedValue.aggregate || "none",
    selectedValueQuinary: DynamicValue = selectedValue.aggregateField || "dataValue";
  if ("none" === selectedValueQuaternary) return selectedValueSecondary.map(cloneValue);
  var valueMap: DynamicValue = new Map();
  return selectedValueSecondary.forEach(function (entryItemSecondary?: DynamicValue) {
    var selectedValueSenary: DynamicValue = "none" === selectedValueTertiary ? "全部" : function (rowValue?: DynamicValue, itemIndex?: DynamicValue, itemIndexSecondary?: DynamicValue) {
      var selectedValueSeptenary: DynamicValue = itemIndexSecondary.externalDeviceColumn || "deviceUuid",
        selectedValueOctonary: DynamicValue = itemIndexSecondary.externalDataColumn || "modelDataUuid";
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
  }), Array.from(valueMap.entries()).map(function (entryItemTertiary?: DynamicValue, itemIndexTertiary?: DynamicValue) {
    var computedValue: DynamicValue = toPair(entryItemTertiary, 2),
      memberValue: DynamicValue = computedValue[0],
      memberValueSecondary: DynamicValue = computedValue[1],
      selectedValueNonary: DynamicValue = memberValueSecondary[0] || {},
      resultRecord: DynamicValue = {};
    if (resultRecord._row = itemIndexTertiary, resultRecord._groupKey = memberValue, resultRecord._groupCount = memberValueSecondary.length, "none" === selectedValueTertiary) resultRecord.dataName = "合计";else {
      if ("hour" === selectedValueTertiary || "day" === selectedValueTertiary) {
        var parsedData: DynamicValue = JSON.parse(memberValue),
          computedValueSecondary: DynamicValue = toPair(parsedData, 3),
          memberValueTertiary: DynamicValue = computedValueSecondary[0],
          memberValueQuaternary: DynamicValue = computedValueSecondary[1],
          memberValueQuinary: DynamicValue = computedValueSecondary[2];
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
    var valueSet: DynamicValue = new Set(memberValueSecondary.map(function (entryItemQuaternary?: DynamicValue) {
      return toLowerCaseResult(entryItemQuaternary, "dataUnit");
    }).filter(Boolean));
    if (valueSet.size === 1 && (resultRecord.dataUnit = Array.from(valueSet)[0]), "none" !== selectedValueQuaternary) {
      var computedValueTertiary: DynamicValue = function (sliceValue?: DynamicValue, itemIndexQuaternary?: DynamicValue, itemIndexQuinary?: DynamicValue, itemIndexSenary?: DynamicValue) {
        ["first", "last", "delta"].includes(itemIndexQuinary) && (sliceValue = sliceValue.slice().sort(function (leftItem?: DynamicValue, leftItemSecondary?: DynamicValue) {
          var getTimeValue: DynamicValue = new Date(resolveValue(leftItem, itemIndexSenary)).getTime(),
            getTimeValueSecondary: DynamicValue = new Date(resolveValue(leftItemSecondary, itemIndexSenary)).getTime();
          return Number.isFinite(getTimeValue) && Number.isFinite(getTimeValueSecondary) ? getTimeValue - getTimeValueSecondary : 0;
        }));
        var derivedListSecondary: DynamicValue = sliceValue.map(function (entryItemQuinary?: DynamicValue) {
          return toLowerCaseResult(entryItemQuinary, itemIndexQuaternary);
        }).filter(function (entryItemSenary?: DynamicValue) {
          return null != entryItemSenary && "" !== entryItemSenary;
        }).map(isFiniteResult).filter(function (entryItemSeptenary?: DynamicValue) {
          return null !== entryItemSeptenary;
        });
        return derivedListSecondary.length ? "count" === itemIndexQuinary ? sliceValue.length : "sum" === itemIndexQuinary ? derivedListSecondary.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
          return accumulator + currentItem;
        }, 0) : "min" === itemIndexQuinary ? Math.min.apply(Math, toArray(derivedListSecondary)) : "max" === itemIndexQuinary ? Math.max.apply(Math, toArray(derivedListSecondary)) : "avg" === itemIndexQuinary ? derivedListSecondary.reduce(function (accumulatorSecondary?: DynamicValue, currentItemSecondary?: DynamicValue) {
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