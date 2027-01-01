import type { DynamicValue } from "@/types/dynamic";
import { typeOfValue } from "@/utils/common/collection"; // Recovered webpack module 45d4 from chunk-f30b4c2c.
// Extracted shared module 45d4
import { createIterator } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import { toPair } from "@/utils/common/collection";
function stringResult(mapValue?: DynamicValue) {
  return Array.isArray(mapValue) ? mapValue.map(function (entryItem?: DynamicValue) {
    return String(null == entryItem ? "" : entryItem).trim();
  }).filter(Boolean) : String(mapValue || "").split(/[,\n]/).map(function (entryItem?: DynamicValue) {
    return entryItem.trim();
  }).filter(Boolean);
}
function isFiniteResult(itemValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 200,
    numericValue: DynamicValue = Number(itemValue);
  return Number.isFinite(numericValue) ? Math.min(Math.max(Math.floor(numericValue), 1), 1000) : selectedValue;
}
function stringResult2(getFullYearValue?: DynamicValue) {
  var handleAction: DynamicValue = function (fieldValue?: DynamicValue) {
    return String(fieldValue).padStart(2, "0");
  };
  return "".concat(getFullYearValue.getFullYear(), "-").concat(handleAction(getFullYearValue.getMonth() + 1), "-").concat(handleAction(getFullYearValue.getDate()), " ").concat(handleAction(getFullYearValue.getHours()), ":").concat(handleAction(getFullYearValue.getMinutes()), ":").concat(handleAction(getFullYearValue.getSeconds()));
}
function createResult(entryValue?: DynamicValue, dataValue?: DynamicValue, ...args: DynamicValue[]) {
  var endpointMap: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    selectedValue: DynamicValue = dataValue ? new Date("".concat(dataValue, "T12:00:00")) : new Date(endpointMap.now || Date.now());
  if (Number.isNaN(selectedValue.getTime()) || dataValue && stringResult2(selectedValue).slice(0, 10) !== dataValue) throw new Error("报表日期无效");
  var numericValue: DynamicValue = Number(endpointMap.periodOffset || 0);
  if (!Number.isInteger(numericValue) || Math.abs(numericValue) > 1200) throw new Error("周期偏移必须是 -1200 到 1200 的整数");
  "month" === entryValue || "quarter" === entryValue || "year" === entryValue ? (selectedValue.setDate(1), "year" === entryValue ? selectedValue.setFullYear(selectedValue.getFullYear() + numericValue) : selectedValue.setMonth(selectedValue.getMonth() + numericValue * ("quarter" === entryValue ? 3 : 1))) : "custom" !== entryValue && selectedValue.setDate(selectedValue.getDate() + numericValue * ("week" === entryValue ? 7 : 1));
  var dateValue: DynamicValue = new Date(selectedValue),
    dateValue2: DynamicValue = new Date(selectedValue);
  switch (entryValue) {
    case "shift":
      var selectedValue2: DynamicValue = "night" === endpointMap.shiftName ? {
        start: "20:00",
        end: "08:00"
      } : "day" === endpointMap.shiftName ? {
        start: "08:00",
        end: "20:00"
      } : endpointMap.shift || {};
      if (![selectedValue2.start || "08:00", selectedValue2.end || "20:00"].every(function (entryItem?: DynamicValue) {
        return /^([01]\d|2[0-3]):[0-5]\d$/.test(entryItem);
      })) throw new Error("班次时间无效");
      var derivedList: DynamicValue = String(selectedValue2.start || "08:00").split(":").map(Number),
        computedValue: DynamicValue = toPair(derivedList, 2),
        memberValue: DynamicValue = computedValue[0],
        memberValue2: DynamicValue = computedValue[1],
        derivedList2: DynamicValue = String(selectedValue2.end || "20:00").split(":").map(Number),
        computedValue2: DynamicValue = toPair(derivedList2, 2),
        memberValue3: DynamicValue = computedValue2[0],
        memberValue4: DynamicValue = computedValue2[1];
      dateValue.setHours(memberValue || 0, memberValue2 || 0, 0, 0);
      dateValue2.setHours(memberValue3 || 0, memberValue4 || 0, 59, 999);
      60 * memberValue3 + memberValue4 <= 60 * memberValue + memberValue2 && dateValue2.setDate(dateValue2.getDate() + 1);
      break;
    case "day":
      dateValue.setHours(0, 0, 0, 0);
      dateValue2.setHours(23, 59, 59, 999);
      break;
    case "week":
      var computedValue3: DynamicValue = (dateValue.getDay() + 6) % 7;
      dateValue.setDate(dateValue.getDate() - computedValue3);
      dateValue.setHours(0, 0, 0, 0);
      dateValue2.setTime(dateValue.getTime());
      dateValue2.setDate(dateValue.getDate() + 7);
      dateValue2.setMilliseconds(-1);
      break;
    case "month":
      dateValue.setDate(1);
      dateValue.setHours(0, 0, 0, 0);
      dateValue2.setMonth(dateValue2.getMonth() + 1, 0);
      dateValue2.setHours(23, 59, 59, 999);
      break;
    case "quarter":
      var computedValue4: DynamicValue = 3 * Math.floor(dateValue.getMonth() / 3);
      dateValue.setMonth(computedValue4, 1);
      dateValue.setHours(0, 0, 0, 0);
      dateValue2.setMonth(computedValue4 + 3, 0);
      dateValue2.setHours(23, 59, 59, 999);
      break;
    case "year":
      dateValue.setMonth(0, 1);
      dateValue.setHours(0, 0, 0, 0);
      dateValue2.setMonth(11, 31);
      dateValue2.setHours(23, 59, 59, 999);
      break;
    case "custom":
      if (!endpointMap.startTime || !endpointMap.endTime) throw new Error("请选择完整的开始和结束时间");
      if (!Number.isFinite(new Date(endpointMap.startTime).getTime()) || !Number.isFinite(new Date(endpointMap.endTime).getTime())) throw new Error("查询时间无效");
      if (new Date(endpointMap.startTime) > new Date(endpointMap.endTime)) throw new Error("开始时间不能晚于结束时间");
      return {
        startTime: endpointMap.startTime,
        endTime: endpointMap.endTime
      };
    default:
      dateValue.setHours(dateValue.getHours() - 24);
  }
  return {
    startTime: stringResult2(dateValue),
    endTime: stringResult2(dateValue2)
  };
}
function formattedText(optionValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date(),
    dateValue: DynamicValue = new Date(selectedValue),
    dateValue2: DynamicValue = new Date(dateValue);
  return "today" === optionValue ? dateValue2.setHours(0, 0, 0, 0) : "last7d" === optionValue ? dateValue2.setDate(dateValue2.getDate() - 7) : "last30d" === optionValue ? dateValue2.setDate(dateValue2.getDate() - 30) : dateValue2.setHours(dateValue2.getHours() - 24), {
    startTime: dateValue2.toISOString(),
    endTime: dateValue.toISOString()
  };
}
function buildChartRangeParams(inputValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    selectedValue2: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    selectedValue3: DynamicValue = "realtime" !== inputValue && selectedValue.periodType ? createResult(selectedValue.periodType, selectedValue.periodDate, {
      shift: selectedValue.shift,
      shiftName: selectedValue.shiftName,
      periodOffset: selectedValue.periodOffset,
      now: selectedValue2.now,
      startTime: selectedValue.startTime,
      endTime: selectedValue.endTime
    }) : null,
    selectedValue4: DynamicValue = selectedValue2.range || selectedValue.range || "last24h",
    selectedValue5: DynamicValue = selectedValue3 || ("custom" === selectedValue4 && selectedValue.startTime && selectedValue.endTime ? {
      startTime: selectedValue.startTime,
      endTime: selectedValue.endTime
    } : formattedText(selectedValue4, selectedValue2.now)),
    computedValue: DynamicValue = mergeRecords({
      dataset: inputValue || "history",
      limit: isFiniteResult(selectedValue.limit, selectedValue2.limit || 200),
      deviceUuids: stringResult(void 0 !== selectedValue.deviceUuids ? selectedValue.deviceUuids : selectedValue.deviceUuidsText),
      dataUuids: stringResult(void 0 !== selectedValue.dataUuids ? selectedValue.dataUuids : selectedValue.dataUuidsText)
    }, selectedValue5),
    selectedValue6: DynamicValue = selectedValue.timeZone || selectedValue2.timeZone || function () {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      } catch (localValue: DynamicValue) {
        return "";
      }
    }();
  return selectedValue6 && (computedValue.timeZone = String(selectedValue6).trim()), Number(selectedValue.sampleIntervalSeconds) > 0 && (computedValue.sampleIntervalSeconds = Math.floor(Number(selectedValue.sampleIntervalSeconds))), selectedValue.aggregate && "none" !== selectedValue.aggregate && (computedValue.aggregate = selectedValue.aggregate, computedValue.groupBy = selectedValue.groupBy || "none", computedValue.aggregateField = selectedValue.aggregateField || "dataValue"), String(inputValue).startsWith("external:") && (computedValue.table = selectedValue.externalTable || "", computedValue.sql = selectedValue.externalSql || "", computedValue.columns = Array.isArray(selectedValue.externalColumns) ? selectedValue.externalColumns : [], computedValue.deviceColumn = selectedValue.externalDeviceColumn || "", computedValue.dataColumn = selectedValue.externalDataColumn || "", computedValue.timeColumn = selectedValue.externalTimeColumn || ""), computedValue;
}
function createChartRangeSelection(...args: DynamicValue[]) {
  var fieldValue: DynamicValue,
    selectedValue: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    selectedValue2: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    selectedValue3: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    computedValue: DynamicValue = mergeRecords({}, selectedValue),
    computedValue2: DynamicValue = createIterator(selectedValue2 || []);
  try {
    var handleAction: DynamicValue = function () {
      var fieldValue: DynamicValue = fieldValue.value,
        nameValue: DynamicValue = fieldValue.name;
      if (!nameValue) return 0;
      var selectedValue: DynamicValue = Object.prototype.hasOwnProperty.call(selectedValue3, nameValue) ? selectedValue3[nameValue] : void 0 !== fieldValue.defaultValue ? fieldValue.defaultValue : fieldValue.default;
      if (null == selectedValue || "" === selectedValue || Array.isArray(selectedValue) && !selectedValue.length) {
        if (fieldValue.required) throw new Error("请填写参数：".concat(fieldValue.label || nameValue));
        return 0;
      }
      if ("number" === fieldValue.type) {
        if (selectedValue = Number(selectedValue), !Number.isFinite(selectedValue)) throw new Error("参数“".concat(fieldValue.label || nameValue, "”必须是有效数值"));
      } else {
        if ("boolean" === fieldValue.type) {
          if (![true, false, 1, 0, "true", "false", "1", "0"].includes(selectedValue)) throw new Error("参数“".concat(fieldValue.label || nameValue, "”必须是开关值"));
          selectedValue = true === selectedValue || selectedValue === 1 || "true" === selectedValue || "1" === selectedValue;
        } else {
          if ("multiSelect" === fieldValue.type) selectedValue = stringResult(selectedValue);else {
            if (("date" === fieldValue.type || "datetime" === fieldValue.type) && !Number.isFinite(new Date(selectedValue).getTime())) throw new Error("参数“".concat(fieldValue.label || nameValue, "”日期无效"));
          }
        }
      }
      if (("select" === fieldValue.type || "multiSelect" === fieldValue.type) && Array.isArray(fieldValue.options) && fieldValue.options.length) {
        var derivedList: DynamicValue = fieldValue.options.map(function (entryItem?: DynamicValue) {
          return String(entryItem && "object" === typeOfValue(entryItem) ? entryItem.value : entryItem);
        });
        if ((Array.isArray(selectedValue) ? selectedValue : [selectedValue]).some(function (entryItem?: DynamicValue) {
          return !derivedList.includes(String(entryItem));
        })) throw new Error("参数“".concat(fieldValue.label || nameValue, "”包含无效选项"));
      }
      computedValue[nameValue] = selectedValue;
    };
    for (computedValue2.s(); !(fieldValue = computedValue2.n()).done;) handleAction();
  } catch (fieldValue) {
    computedValue2.e(fieldValue);
  } finally {
    computedValue2.f();
  }
  for (var handleAction2: DynamicValue = function () {
      var computedValue: DynamicValue = toPair(objectEntries[numericValue], 2),
        memberValue: DynamicValue = computedValue[0],
        memberValue2: DynamicValue = computedValue[1];
      (selectedValue2 || []).some(function (entryItem?: DynamicValue) {
        return entryItem.name === memberValue;
      }) || null == memberValue2 || "" === memberValue2 || (computedValue[memberValue] = memberValue2);
    }, numericValue: DynamicValue = 0, objectEntries: DynamicValue = Object.entries(selectedValue3 || {}); numericValue < objectEntries.length; numericValue++) handleAction2();
  return computedValue;
}
export { buildChartRangeParams };
export { createChartRangeSelection };