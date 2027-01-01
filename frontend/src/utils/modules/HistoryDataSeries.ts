// any-boundary: restored decompiled module surface
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray"; // Recovered webpack module 2a66 from chunk-113db975.
// Extracted shared module 2a66
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
function cloneValue(fieldValueSecondary?: any) {
  return fieldValueSecondary ? JSON.parse(JSON.stringify(fieldValueSecondary)) : fieldValueSecondary;
}
function toLowerCaseResult(itemValue?: any, currentValue?: any) {
  if (itemValue && currentValue) {
    if (Object.prototype.hasOwnProperty.call(itemValue, currentValue)) return itemValue[currentValue];
    var  findValue: any = Object.keys(itemValue).find(function(entryItem?: any) {
      return entryItem.toLowerCase() === String(currentValue).toLowerCase();
    });
    return findValue ? itemValue[findValue] : void 0;
  }
}
function isFiniteResult(trimValue?: any) {
  if (null == trimValue || "boolean" == typeof trimValue || "string" == typeof trimValue && !trimValue.trim() || "object" === typeofValue(trimValue)) return null;
  var  numericValue: any = Number(trimValue);
  return Number.isFinite(numericValue) ? numericValue : null;
}
function resolveValue(fieldValue?: any, externalTimeColumnValue?: any) {
  return toLowerCaseResult(fieldValue, externalTimeColumnValue.externalTimeColumn) || toLowerCaseResult(fieldValue, "recordTime") || toLowerCaseResult(fieldValue, "happenTime") || "";
}
function stringResult(entryValue?: any, dataValue?: any) {
  var  dateValue: any = new Date(entryValue);
  if (Number.isNaN(dateValue.getTime())) return String(entryValue || "");
  "day" === dataValue && dateValue.setHours(0, 0, 0, 0);
  "hour" === dataValue && dateValue.setMinutes(0, 0, 0);
  var  handleAction: any = function(optionValue?: any) {
      return String(optionValue).padStart(2, "0");
    }, 
    derivedList: any = "".concat(dateValue.getFullYear(), "-").concat(handleAction(dateValue.getMonth() + 1), "-").concat(handleAction(dateValue.getDate()));
  return "day" === dataValue ? derivedList : "".concat(derivedList, " ").concat(handleAction(dateValue.getHours()), ":00:00");
}
function buildHistoryDataSeries(filterValue?: any, ..._extraArgs: any[]) {
  var  selectedValue: any = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, 
    selectedValueSecondary: any = Array.isArray(filterValue) ? filterValue.filter(Boolean) : [], 
    selectedValueTertiary: any = selectedValue.groupBy || "none", 
    selectedValueQuaternary: any = selectedValue.aggregate || "none", 
    selectedValueQuinary: any = selectedValue.aggregateField || "dataValue";
  if ("none" === selectedValueQuaternary) return selectedValueSecondary.map(cloneValue);
  var  valueMap: any = new Map();
  return selectedValueSecondary.forEach(function(entryItemSecondary?: any) {
    var  selectedValueSenary: any = "none" === selectedValueTertiary ? "全部" : function(rowValue?: any, itemIndex?: any, itemIndexSecondary?: any) {
      var selectedValueSeptenary: any = itemIndexSecondary.externalDeviceColumn || "deviceUuid", 
        selectedValueOctonary: any = itemIndexSecondary.externalDataColumn || "modelDataUuid";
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
  }), Array.from(valueMap.entries()).map(function(entryItemTertiary?: any, itemIndexTertiary?: any) {
    var  computedValue: any = slicedToArray(entryItemTertiary, 2), 
      memberValue: any = computedValue[0], 
      memberValueSecondary: any = computedValue[1], 
      selectedValueNonary: any = memberValueSecondary[0] || {}, 
      resultRecord: any = {};
    if (resultRecord._row = itemIndexTertiary, resultRecord._groupKey = memberValue, resultRecord._groupCount = memberValueSecondary.length, "none" === selectedValueTertiary) resultRecord.dataName = "合计";else {
      if ("hour" === selectedValueTertiary || "day" === selectedValueTertiary) {
        var  parsedData: any = JSON.parse(memberValue), 
          computedValueSecondary: any = slicedToArray(parsedData, 3), 
          memberValueTertiary: any = computedValueSecondary[0], 
          memberValueQuaternary: any = computedValueSecondary[1], 
          memberValueQuinary: any = computedValueSecondary[2];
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
    var  valueSet: any = new Set(memberValueSecondary.map(function(entryItemQuaternary?: any) {
      return toLowerCaseResult(entryItemQuaternary, "dataUnit");
    }).filter(Boolean));
    if (valueSet.size === 1 && (resultRecord.dataUnit = Array.from(valueSet)[0]), "none" !== selectedValueQuaternary) {
      var  computedValueTertiary: any = function(sliceValue?: any, itemIndexQuaternary?: any, itemIndexQuinary?: any, itemIndexSenary?: any) {
        ["first", "last", "delta"].includes(itemIndexQuinary) && (sliceValue = sliceValue.slice().sort(function(leftItem?: any, leftItemSecondary?: any) {
          var getTimeValue: any = new Date(resolveValue(leftItem, itemIndexSenary)).getTime(), 
            getTimeValueSecondary: any = new Date(resolveValue(leftItemSecondary, itemIndexSenary)).getTime();
          return Number.isFinite(getTimeValue) && Number.isFinite(getTimeValueSecondary) ? getTimeValue - getTimeValueSecondary : 0;
        }));
        var derivedListSecondary: any = sliceValue.map(function(entryItemQuinary?: any) {
          return toLowerCaseResult(entryItemQuinary, itemIndexQuaternary);
        }).filter(function(entryItemSenary?: any) {
          return null != entryItemSenary && "" !== entryItemSenary;
        }).map(isFiniteResult).filter(function(entryItemSeptenary?: any) {
          return null !== entryItemSeptenary;
        });
        return derivedListSecondary.length ? "count" === itemIndexQuinary ? sliceValue.length : "sum" === itemIndexQuinary ? derivedListSecondary.reduce(function(accumulator?: any, currentItem?: any) {
          return accumulator + currentItem;
        }, 0) : "min" === itemIndexQuinary ? Math.min.apply(Math, toConsumableArray(derivedListSecondary)) : "max" === itemIndexQuinary ? Math.max.apply(Math, toConsumableArray(derivedListSecondary)) : "avg" === itemIndexQuinary ? derivedListSecondary.reduce(function(accumulatorSecondary?: any, currentItemSecondary?: any) {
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