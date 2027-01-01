import type { DynamicValue } from "@/types/dynamic";
import { toPair } from "@/utils/common/collection"; // Recovered webpack module 2a66 from chunk-113db975.
// Extracted shared module 2a66
import { toArray } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
function cloneValue(fieldValue?: DynamicValue) {
  return fieldValue ? JSON.parse(JSON.stringify(fieldValue)) : fieldValue;
}
function toLowerCaseResult(itemValue?: DynamicValue, fieldValue?: DynamicValue) {
  if (itemValue && fieldValue) {
    if (Object.prototype.hasOwnProperty.call(itemValue, fieldValue)) return itemValue[fieldValue];
    var findValue: DynamicValue = Object.keys(itemValue).find(function (entryItem?: DynamicValue) {
      return entryItem.toLowerCase() === String(fieldValue).toLowerCase();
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
function buildHistoryDataSeries(filterValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    endpointMap: DynamicValue = Array.isArray(filterValue) ? filterValue.filter(Boolean) : [],
    selectedValue2: DynamicValue = selectedValue.groupBy || "none",
    selectedValue3: DynamicValue = selectedValue.aggregate || "none",
    selectedValue4: DynamicValue = selectedValue.aggregateField || "dataValue";
  if ("none" === selectedValue3) return endpointMap.map(cloneValue);
  var valueMap: DynamicValue = new Map();
  return endpointMap.forEach(function (entryItem?: DynamicValue) {
    var selectedValue: DynamicValue = "none" === selectedValue2 ? "全部" : function (rowValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue) {
      var selectedValue: DynamicValue = itemIndex2.externalDeviceColumn || "deviceUuid",
        selectedValue2: DynamicValue = itemIndex2.externalDataColumn || "modelDataUuid";
      switch (itemIndex) {
        case "device":
          return toLowerCaseResult(rowValue, selectedValue) || toLowerCaseResult(rowValue, "deviceName") || "未分组设备";
        case "data":
          return toLowerCaseResult(rowValue, selectedValue2) || toLowerCaseResult(rowValue, "modelDataUuid") || toLowerCaseResult(rowValue, "dataName") || "未分组数据";
        case "hour":
        case "day":
          return JSON.stringify([toLowerCaseResult(rowValue, selectedValue) || "", toLowerCaseResult(rowValue, selectedValue2) || "", stringResult(resolveValue(rowValue, itemIndex2), itemIndex) || "未分组时间"]);
        default:
          return String(rowValue && void 0 !== rowValue._row ? rowValue._row : "");
      }
    }(entryItem, selectedValue2, selectedValue);
    valueMap.has(selectedValue) || valueMap.set(selectedValue, []);
    valueMap.get(selectedValue).push(entryItem);
  }), Array.from(valueMap.entries()).map(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
    var computedValue: DynamicValue = toPair(entryItem, 2),
      memberValue: DynamicValue = computedValue[0],
      memberValue2: DynamicValue = computedValue[1],
      selectedValue: DynamicValue = memberValue2[0] || {},
      resultRecord: DynamicValue = {};
    if (resultRecord._row = itemIndex, resultRecord._groupKey = memberValue, resultRecord._groupCount = memberValue2.length, "none" === selectedValue2) resultRecord.dataName = "合计";else {
      if ("hour" === selectedValue2 || "day" === selectedValue2) {
        var parsedData: DynamicValue = JSON.parse(memberValue),
          computedValue2: DynamicValue = toPair(parsedData, 3),
          memberValue3: DynamicValue = computedValue2[0],
          memberValue4: DynamicValue = computedValue2[1],
          memberValue5: DynamicValue = computedValue2[2];
        resultRecord.deviceUuid = memberValue3;
        resultRecord.modelDataUuid = memberValue4;
        resultRecord.deviceName = toLowerCaseResult(selectedValue, "deviceName");
        resultRecord.dataName = toLowerCaseResult(selectedValue, "dataName");
        resultRecord.recordTime = memberValue5;
        resultRecord.happenTime = memberValue5;
        selectedValue.externalDeviceColumn && (resultRecord[selectedValue.externalDeviceColumn] = memberValue3);
        selectedValue.externalDataColumn && (resultRecord[selectedValue.externalDataColumn] = memberValue4);
        selectedValue.externalTimeColumn && (resultRecord[selectedValue.externalTimeColumn] = memberValue5);
      } else "device" === selectedValue2 ? (resultRecord.deviceUuid = toLowerCaseResult(selectedValue, selectedValue.externalDeviceColumn) || toLowerCaseResult(selectedValue, "deviceUuid") || memberValue, resultRecord.deviceName = toLowerCaseResult(selectedValue, "deviceName") || memberValue, resultRecord.dataName = toLowerCaseResult(selectedValue, "dataName") || "", resultRecord._groupKey = "".concat(resultRecord.deviceName).concat(resultRecord.dataName ? " / ".concat(resultRecord.dataName) : ""), selectedValue.externalDeviceColumn && (resultRecord[selectedValue.externalDeviceColumn] = toLowerCaseResult(selectedValue, selectedValue.externalDeviceColumn) || memberValue)) : "data" === selectedValue2 && (resultRecord.modelDataUuid = toLowerCaseResult(selectedValue, selectedValue.externalDataColumn) || toLowerCaseResult(selectedValue, "modelDataUuid"), resultRecord.dataName = toLowerCaseResult(selectedValue, "dataName") || memberValue, selectedValue.externalDataColumn && (resultRecord[selectedValue.externalDataColumn] = toLowerCaseResult(selectedValue, selectedValue.externalDataColumn) || memberValue));
    }
    var valueSet: DynamicValue = new Set(memberValue2.map(function (entryItem?: DynamicValue) {
      return toLowerCaseResult(entryItem, "dataUnit");
    }).filter(Boolean));
    if (valueSet.size === 1 && (resultRecord.dataUnit = Array.from(valueSet)[0]), "none" !== selectedValue3) {
      var computedValue3: DynamicValue = function (sliceValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue, itemIndex3?: DynamicValue) {
        ["first", "last", "delta"].includes(itemIndex2) && (sliceValue = sliceValue.slice().sort(function (leftItem?: DynamicValue, leftItem2?: DynamicValue) {
          var getTimeValue: DynamicValue = new Date(resolveValue(leftItem, itemIndex3)).getTime(),
            getTimeValue2: DynamicValue = new Date(resolveValue(leftItem2, itemIndex3)).getTime();
          return Number.isFinite(getTimeValue) && Number.isFinite(getTimeValue2) ? getTimeValue - getTimeValue2 : 0;
        }));
        var derivedList: DynamicValue = sliceValue.map(function (entryItem?: DynamicValue) {
          return toLowerCaseResult(entryItem, itemIndex);
        }).filter(function (entryItem?: DynamicValue) {
          return null != entryItem && "" !== entryItem;
        }).map(isFiniteResult).filter(function (entryItem?: DynamicValue) {
          return null !== entryItem;
        });
        return derivedList.length ? "count" === itemIndex2 ? sliceValue.length : "sum" === itemIndex2 ? derivedList.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
          return accumulator + currentItem;
        }, 0) : "min" === itemIndex2 ? Math.min.apply(Math, toArray(derivedList)) : "max" === itemIndex2 ? Math.max.apply(Math, toArray(derivedList)) : "avg" === itemIndex2 ? derivedList.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
          return accumulator + currentItem;
        }, 0) / derivedList.length : "first" === itemIndex2 ? derivedList[0] : "last" === itemIndex2 ? derivedList[derivedList.length - 1] : "delta" === itemIndex2 ? derivedList[derivedList.length - 1] - derivedList[0] : derivedList[0] : "count" === itemIndex2 ? sliceValue.length : "";
      }(memberValue2, selectedValue4, selectedValue3, selectedValue);
      resultRecord[selectedValue4] = computedValue3;
      resultRecord.aggregateValue = computedValue3;
      resultRecord.aggregateMethod = selectedValue3;
    }
    return resultRecord;
  });
}
export { buildHistoryDataSeries };