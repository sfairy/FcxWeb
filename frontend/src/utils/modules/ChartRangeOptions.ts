import type { DynamicValue } from "@/types/dynamic";
import { typeOfValue } from "@/utils/common/collection"; // Recovered webpack module 45d4 from chunk-f30b4c2c.
// Extracted shared module 45d4
import { createIterator } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import { toPair } from "@/utils/common/collection";
function stringResult(mapValue?: DynamicValue) {
  return Array.isArray(mapValue) ? mapValue.map(function (entryItem?: DynamicValue) {
    return String(null == entryItem ? "" : entryItem).trim();
  }).filter(Boolean) : String(mapValue || "").split(/[,\n]/).map(function (entryItemSecondary?: DynamicValue) {
    return entryItemSecondary.trim();
  }).filter(Boolean);
}
function isFiniteResult(itemValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 200,
    numericValue: DynamicValue = Number(itemValue);
  return Number.isFinite(numericValue) ? Math.min(Math.max(Math.floor(numericValue), 1), 1000) : selectedValue;
}
function stringResultSecondary(getFullYearValue?: DynamicValue) {
  var handleAction: DynamicValue = function (currentFieldValue?: DynamicValue) {
    return String(currentFieldValue).padStart(2, "0");
  };
  return "".concat(getFullYearValue.getFullYear(), "-").concat(handleAction(getFullYearValue.getMonth() + 1), "-").concat(handleAction(getFullYearValue.getDate()), " ").concat(handleAction(getFullYearValue.getHours()), ":").concat(handleAction(getFullYearValue.getMinutes()), ":").concat(handleAction(getFullYearValue.getSeconds()));
}
function createResult(entryValue?: DynamicValue, dataValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueSecondary: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    selectedValueTertiary: DynamicValue = dataValue ? new Date("".concat(dataValue, "T12:00:00")) : new Date(selectedValueSecondary.now || Date.now());
  if (Number.isNaN(selectedValueTertiary.getTime()) || dataValue && stringResultSecondary(selectedValueTertiary).slice(0, 10) !== dataValue) throw new Error("报表日期无效");
  var numericValueSecondary: DynamicValue = Number(selectedValueSecondary.periodOffset || 0);
  if (!Number.isInteger(numericValueSecondary) || Math.abs(numericValueSecondary) > 1200) throw new Error("周期偏移必须是 -1200 到 1200 的整数");
  "month" === entryValue || "quarter" === entryValue || "year" === entryValue ? (selectedValueTertiary.setDate(1), "year" === entryValue ? selectedValueTertiary.setFullYear(selectedValueTertiary.getFullYear() + numericValueSecondary) : selectedValueTertiary.setMonth(selectedValueTertiary.getMonth() + numericValueSecondary * ("quarter" === entryValue ? 3 : 1))) : "custom" !== entryValue && selectedValueTertiary.setDate(selectedValueTertiary.getDate() + numericValueSecondary * ("week" === entryValue ? 7 : 1));
  var dateValue: DynamicValue = new Date(selectedValueTertiary),
    dateValueSecondary: DynamicValue = new Date(selectedValueTertiary);
  switch (entryValue) {
    case "shift":
      var selectedValueQuaternary: DynamicValue = "night" === selectedValueSecondary.shiftName ? {
        start: "20:00",
        end: "08:00"
      } : "day" === selectedValueSecondary.shiftName ? {
        start: "08:00",
        end: "20:00"
      } : selectedValueSecondary.shift || {};
      if (![selectedValueQuaternary.start || "08:00", selectedValueQuaternary.end || "20:00"].every(function (entryItemTertiary?: DynamicValue) {
        return /^([01]\d|2[0-3]):[0-5]\d$/.test(entryItemTertiary);
      })) throw new Error("班次时间无效");
      var derivedList: DynamicValue = String(selectedValueQuaternary.start || "08:00").split(":").map(Number),
        computedValue: DynamicValue = toPair(derivedList, 2),
        memberValue: DynamicValue = computedValue[0],
        memberValueSecondary: DynamicValue = computedValue[1],
        derivedListSecondary: DynamicValue = String(selectedValueQuaternary.end || "20:00").split(":").map(Number),
        computedValueSecondary: DynamicValue = toPair(derivedListSecondary, 2),
        memberValueTertiary: DynamicValue = computedValueSecondary[0],
        memberValueQuaternary: DynamicValue = computedValueSecondary[1];
      dateValue.setHours(memberValue || 0, memberValueSecondary || 0, 0, 0);
      dateValueSecondary.setHours(memberValueTertiary || 0, memberValueQuaternary || 0, 59, 999);
      60 * memberValueTertiary + memberValueQuaternary <= 60 * memberValue + memberValueSecondary && dateValueSecondary.setDate(dateValueSecondary.getDate() + 1);
      break;
    case "day":
      dateValue.setHours(0, 0, 0, 0);
      dateValueSecondary.setHours(23, 59, 59, 999);
      break;
    case "week":
      var computedValueTertiary: DynamicValue = (dateValue.getDay() + 6) % 7;
      dateValue.setDate(dateValue.getDate() - computedValueTertiary);
      dateValue.setHours(0, 0, 0, 0);
      dateValueSecondary.setTime(dateValue.getTime());
      dateValueSecondary.setDate(dateValue.getDate() + 7);
      dateValueSecondary.setMilliseconds(-1);
      break;
    case "month":
      dateValue.setDate(1);
      dateValue.setHours(0, 0, 0, 0);
      dateValueSecondary.setMonth(dateValueSecondary.getMonth() + 1, 0);
      dateValueSecondary.setHours(23, 59, 59, 999);
      break;
    case "quarter":
      var computedValueQuaternary: DynamicValue = 3 * Math.floor(dateValue.getMonth() / 3);
      dateValue.setMonth(computedValueQuaternary, 1);
      dateValue.setHours(0, 0, 0, 0);
      dateValueSecondary.setMonth(computedValueQuaternary + 3, 0);
      dateValueSecondary.setHours(23, 59, 59, 999);
      break;
    case "year":
      dateValue.setMonth(0, 1);
      dateValue.setHours(0, 0, 0, 0);
      dateValueSecondary.setMonth(11, 31);
      dateValueSecondary.setHours(23, 59, 59, 999);
      break;
    case "custom":
      if (!selectedValueSecondary.startTime || !selectedValueSecondary.endTime) throw new Error("请选择完整的开始和结束时间");
      if (!Number.isFinite(new Date(selectedValueSecondary.startTime).getTime()) || !Number.isFinite(new Date(selectedValueSecondary.endTime).getTime())) throw new Error("查询时间无效");
      if (new Date(selectedValueSecondary.startTime) > new Date(selectedValueSecondary.endTime)) throw new Error("开始时间不能晚于结束时间");
      return {
        startTime: selectedValueSecondary.startTime,
        endTime: selectedValueSecondary.endTime
      };
    default:
      dateValue.setHours(dateValue.getHours() - 24);
  }
  return {
    startTime: stringResultSecondary(dateValue),
    endTime: stringResultSecondary(dateValueSecondary)
  };
}
function formattedText(optionValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueQuinary: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date(),
    dateValueTertiary: DynamicValue = new Date(selectedValueQuinary),
    dateValueQuaternary: DynamicValue = new Date(dateValueTertiary);
  return "today" === optionValue ? dateValueQuaternary.setHours(0, 0, 0, 0) : "last7d" === optionValue ? dateValueQuaternary.setDate(dateValueQuaternary.getDate() - 7) : "last30d" === optionValue ? dateValueQuaternary.setDate(dateValueQuaternary.getDate() - 30) : dateValueQuaternary.setHours(dateValueQuaternary.getHours() - 24), {
    startTime: dateValueQuaternary.toISOString(),
    endTime: dateValueTertiary.toISOString()
  };
}
function buildChartRangeParams(inputValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueSenary: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    selectedValueSeptenary: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    selectedValueOctonary: DynamicValue = "realtime" !== inputValue && selectedValueSenary.periodType ? createResult(selectedValueSenary.periodType, selectedValueSenary.periodDate, {
      shift: selectedValueSenary.shift,
      shiftName: selectedValueSenary.shiftName,
      periodOffset: selectedValueSenary.periodOffset,
      now: selectedValueSeptenary.now,
      startTime: selectedValueSenary.startTime,
      endTime: selectedValueSenary.endTime
    }) : null,
    selectedValueNonary: DynamicValue = selectedValueSeptenary.range || selectedValueSenary.range || "last24h",
    selectedValueDenary: DynamicValue = selectedValueOctonary || ("custom" === selectedValueNonary && selectedValueSenary.startTime && selectedValueSenary.endTime ? {
      startTime: selectedValueSenary.startTime,
      endTime: selectedValueSenary.endTime
    } : formattedText(selectedValueNonary, selectedValueSeptenary.now)),
    computedValueQuinary: DynamicValue = mergeRecords({
      dataset: inputValue || "history",
      limit: isFiniteResult(selectedValueSenary.limit, selectedValueSeptenary.limit || 200),
      deviceUuids: stringResult(void 0 !== selectedValueSenary.deviceUuids ? selectedValueSenary.deviceUuids : selectedValueSenary.deviceUuidsText),
      dataUuids: stringResult(void 0 !== selectedValueSenary.dataUuids ? selectedValueSenary.dataUuids : selectedValueSenary.dataUuidsText)
    }, selectedValueDenary),
    selectedValueAuxiliary: DynamicValue = selectedValueSenary.timeZone || selectedValueSeptenary.timeZone || function () {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      } catch (localValue: DynamicValue) {
        return "";
      }
    }();
  return selectedValueAuxiliary && (computedValueQuinary.timeZone = String(selectedValueAuxiliary).trim()), Number(selectedValueSenary.sampleIntervalSeconds) > 0 && (computedValueQuinary.sampleIntervalSeconds = Math.floor(Number(selectedValueSenary.sampleIntervalSeconds))), selectedValueSenary.aggregate && "none" !== selectedValueSenary.aggregate && (computedValueQuinary.aggregate = selectedValueSenary.aggregate, computedValueQuinary.groupBy = selectedValueSenary.groupBy || "none", computedValueQuinary.aggregateField = selectedValueSenary.aggregateField || "dataValue"), String(inputValue).startsWith("external:") && (computedValueQuinary.table = selectedValueSenary.externalTable || "", computedValueQuinary.sql = selectedValueSenary.externalSql || "", computedValueQuinary.columns = Array.isArray(selectedValueSenary.externalColumns) ? selectedValueSenary.externalColumns : [], computedValueQuinary.deviceColumn = selectedValueSenary.externalDeviceColumn || "", computedValueQuinary.dataColumn = selectedValueSenary.externalDataColumn || "", computedValueQuinary.timeColumn = selectedValueSenary.externalTimeColumn || ""), computedValueQuinary;
}
function createChartRangeSelection(..._extraArgs: DynamicValue[]) {
  var currentFieldValueSecondary: DynamicValue,
    selectedValueAlternate: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    selectedValueBackup: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    selectedValueCached: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    computedValueSenary: DynamicValue = mergeRecords({}, selectedValueAlternate),
    computedValueSeptenary: DynamicValue = createIterator(selectedValueBackup || []);
  try {
    var handleActionSecondary: DynamicValue = function () {
      var fieldValue: DynamicValue = currentFieldValueSecondary.value,
        nameValue: DynamicValue = fieldValue.name;
      if (!nameValue) return 0;
      var selectedValueCandidate: DynamicValue = Object.prototype.hasOwnProperty.call(selectedValueCached, nameValue) ? selectedValueCached[nameValue] : void 0 !== fieldValue.defaultValue ? fieldValue.defaultValue : fieldValue.default;
      if (null == selectedValueCandidate || "" === selectedValueCandidate || Array.isArray(selectedValueCandidate) && !selectedValueCandidate.length) {
        if (fieldValue.required) throw new Error("请填写参数：".concat(fieldValue.label || nameValue));
        return 0;
      }
      if ("number" === fieldValue.type) {
        if (selectedValueCandidate = Number(selectedValueCandidate), !Number.isFinite(selectedValueCandidate)) throw new Error("参数“".concat(fieldValue.label || nameValue, "”必须是有效数值"));
      } else {
        if ("boolean" === fieldValue.type) {
          if (![true, false, 1, 0, "true", "false", "1", "0"].includes(selectedValueCandidate)) throw new Error("参数“".concat(fieldValue.label || nameValue, "”必须是开关值"));
          selectedValueCandidate = true === selectedValueCandidate || selectedValueCandidate === 1 || "true" === selectedValueCandidate || "1" === selectedValueCandidate;
        } else {
          if ("multiSelect" === fieldValue.type) selectedValueCandidate = stringResult(selectedValueCandidate);else {
            if (("date" === fieldValue.type || "datetime" === fieldValue.type) && !Number.isFinite(new Date(selectedValueCandidate).getTime())) throw new Error("参数“".concat(fieldValue.label || nameValue, "”日期无效"));
          }
        }
      }
      if (("select" === fieldValue.type || "multiSelect" === fieldValue.type) && Array.isArray(fieldValue.options) && fieldValue.options.length) {
        var derivedListTertiary: DynamicValue = fieldValue.options.map(function (entryItemQuaternary?: DynamicValue) {
          return String(entryItemQuaternary && "object" === typeOfValue(entryItemQuaternary) ? entryItemQuaternary.value : entryItemQuaternary);
        });
        if ((Array.isArray(selectedValueCandidate) ? selectedValueCandidate : [selectedValueCandidate]).some(function (entryItemQuinary?: DynamicValue) {
          return !derivedListTertiary.includes(String(entryItemQuinary));
        })) throw new Error("参数“".concat(fieldValue.label || nameValue, "”包含无效选项"));
      }
      computedValueSenary[nameValue] = selectedValueCandidate;
    };
    for (computedValueSeptenary.s(); !(currentFieldValueSecondary = computedValueSeptenary.n()).done;) handleActionSecondary();
  } catch (currentFieldValueTertiary: DynamicValue) {
    computedValueSeptenary.e(currentFieldValueTertiary);
  } finally {
    computedValueSeptenary.f();
  }
  for (var handleActionTertiary: DynamicValue = function () {
      var computedValueOctonary: DynamicValue = toPair(objectEntries[numericValueTertiary], 2),
        memberValueQuinary: DynamicValue = computedValueOctonary[0],
        memberValueSenary: DynamicValue = computedValueOctonary[1];
      (selectedValueBackup || []).some(function (entryItemSenary?: DynamicValue) {
        return entryItemSenary.name === memberValueQuinary;
      }) || null == memberValueSenary || "" === memberValueSenary || (computedValueSenary[memberValueQuinary] = memberValueSenary);
    }, numericValueTertiary = 0, objectEntries = Object.entries(selectedValueCached || {}); numericValueTertiary < objectEntries.length; numericValueTertiary++) handleActionTertiary();
  return computedValueSenary;
}
export { buildChartRangeParams };
export { createChartRangeSelection };