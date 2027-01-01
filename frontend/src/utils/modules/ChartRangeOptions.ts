// any-boundary: restored decompiled module surface
import typeofValue from "@babel/runtime/helpers/esm/typeof"; // Recovered webpack module 45d4 from chunk-f30b4c2c.
// Extracted shared module 45d4
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
function stringResult(mapValue?: any) {
  return Array.isArray(mapValue) ? mapValue.map(function(entryItem?: any) {
    return String(null == entryItem ? "" : entryItem).trim();
  }).filter(Boolean) : String(mapValue || "").split(/[,\n]/).map(function(entryItemSecondary?: any) {
    return entryItemSecondary.trim();
  }).filter(Boolean);
}
function isFiniteResult(itemValue?: any, ..._extraArgs: any[]) {
  var  selectedValue: any = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 200, 
    numericValue: any = Number(itemValue);
  return Number.isFinite(numericValue) ? Math.min(Math.max(Math.floor(numericValue), 1), 1000) : selectedValue;
}
function stringResultSecondary(getFullYearValue?: any) {
  var  handleAction: any = function(currentValue?: any) {
    return String(currentValue).padStart(2, "0");
  };
  return "".concat(getFullYearValue.getFullYear(), "-").concat(handleAction(getFullYearValue.getMonth() + 1), "-").concat(handleAction(getFullYearValue.getDate()), " ").concat(handleAction(getFullYearValue.getHours()), ":").concat(handleAction(getFullYearValue.getMinutes()), ":").concat(handleAction(getFullYearValue.getSeconds()));
}
function createResult(entryValue?: any, dataValue?: any, ..._extraArgs: any[]) {
  var  selectedValueSecondary: any = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, 
    selectedValueTertiary: any = dataValue ? new Date("".concat(dataValue, "T12:00:00")) : new Date(selectedValueSecondary.now || Date.now());
  if (Number.isNaN(selectedValueTertiary.getTime()) || dataValue && stringResultSecondary(selectedValueTertiary).slice(0, 10) !== dataValue) throw new Error("报表日期无效");
  var  numericValueSecondary: any = Number(selectedValueSecondary.periodOffset || 0);
  if (!Number.isInteger(numericValueSecondary) || Math.abs(numericValueSecondary) > 1200) throw new Error("周期偏移必须是 -1200 到 1200 的整数");
  "month" === entryValue || "quarter" === entryValue || "year" === entryValue ? (selectedValueTertiary.setDate(1), "year" === entryValue ? selectedValueTertiary.setFullYear(selectedValueTertiary.getFullYear() + numericValueSecondary) : selectedValueTertiary.setMonth(selectedValueTertiary.getMonth() + numericValueSecondary * ("quarter" === entryValue ? 3 : 1))) : "custom" !== entryValue && selectedValueTertiary.setDate(selectedValueTertiary.getDate() + numericValueSecondary * ("week" === entryValue ? 7 : 1));
  var  dateValue: any = new Date(selectedValueTertiary), 
    dateValueSecondary: any = new Date(selectedValueTertiary);
  switch (entryValue) {
    case "shift":
      var  selectedValueQuaternary: any = "night" === selectedValueSecondary.shiftName ? {
        start: "20:00",
        end: "08:00"
      } : "day" === selectedValueSecondary.shiftName ? {
        start: "08:00",
        end: "20:00"
      } : selectedValueSecondary.shift || {};
      if (![selectedValueQuaternary.start || "08:00", selectedValueQuaternary.end || "20:00"].every(function(entryItemTertiary?: any) {
        return /^([01]\d|2[0-3]):[0-5]\d$/.test(entryItemTertiary);
      })) throw new Error("班次时间无效");
      var  derivedList: any = String(selectedValueQuaternary.start || "08:00").split(":").map(Number), 
        computedValue: any = slicedToArray(derivedList, 2), 
        memberValue: any = computedValue[0], 
        memberValueSecondary: any = computedValue[1], 
        derivedListSecondary: any = String(selectedValueQuaternary.end || "20:00").split(":").map(Number), 
        computedValueSecondary: any = slicedToArray(derivedListSecondary, 2), 
        memberValueTertiary: any = computedValueSecondary[0], 
        memberValueQuaternary: any = computedValueSecondary[1];
      dateValue.setHours(memberValue || 0, memberValueSecondary || 0, 0, 0);
      dateValueSecondary.setHours(memberValueTertiary || 0, memberValueQuaternary || 0, 59, 999);
      60 * memberValueTertiary + memberValueQuaternary <= 60 * memberValue + memberValueSecondary && dateValueSecondary.setDate(dateValueSecondary.getDate() + 1);
      break;
    case "day":
      dateValue.setHours(0, 0, 0, 0);
      dateValueSecondary.setHours(23, 59, 59, 999);
      break;
    case "week":
      var  computedValueTertiary: any = (dateValue.getDay() + 6) % 7;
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
      var  computedValueQuaternary: any = 3 * Math.floor(dateValue.getMonth() / 3);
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
function formattedText(optionValue?: any, ..._extraArgs: any[]) {
  var  selectedValueQuinary: any = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date(), 
    dateValueTertiary: any = new Date(selectedValueQuinary), 
    dateValueQuaternary: any = new Date(dateValueTertiary);
  return "today" === optionValue ? dateValueQuaternary.setHours(0, 0, 0, 0) : "last7d" === optionValue ? dateValueQuaternary.setDate(dateValueQuaternary.getDate() - 7) : "last30d" === optionValue ? dateValueQuaternary.setDate(dateValueQuaternary.getDate() - 30) : dateValueQuaternary.setHours(dateValueQuaternary.getHours() - 24), {
    startTime: dateValueQuaternary.toISOString(),
    endTime: dateValueTertiary.toISOString()
  };
}
function buildChartRangeParams(inputValue?: any, ..._extraArgs: any[]) {
  var  selectedValueSenary: any = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, 
    selectedValueSeptenary: any = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, 
    selectedValueOctonary: any = "realtime" !== inputValue && selectedValueSenary.periodType ? createResult(selectedValueSenary.periodType, selectedValueSenary.periodDate, {
      shift: selectedValueSenary.shift,
      shiftName: selectedValueSenary.shiftName,
      periodOffset: selectedValueSenary.periodOffset,
      now: selectedValueSeptenary.now,
      startTime: selectedValueSenary.startTime,
      endTime: selectedValueSenary.endTime
    }) : null, 
    selectedValueNonary: any = selectedValueSeptenary.range || selectedValueSenary.range || "last24h", 
    selectedValueDenary: any = selectedValueOctonary || ("custom" === selectedValueNonary && selectedValueSenary.startTime && selectedValueSenary.endTime ? {
      startTime: selectedValueSenary.startTime,
      endTime: selectedValueSenary.endTime
    } : formattedText(selectedValueNonary, selectedValueSeptenary.now)), 
    computedValueQuinary: any = extendsHelper({
      dataset: inputValue || "history",
      limit: isFiniteResult(selectedValueSenary.limit, selectedValueSeptenary.limit || 200),
      deviceUuids: stringResult(void 0 !== selectedValueSenary.deviceUuids ? selectedValueSenary.deviceUuids : selectedValueSenary.deviceUuidsText),
      dataUuids: stringResult(void 0 !== selectedValueSenary.dataUuids ? selectedValueSenary.dataUuids : selectedValueSenary.dataUuidsText)
    }, selectedValueDenary), 
    selectedValueAuxiliary: any = selectedValueSenary.timeZone || selectedValueSeptenary.timeZone || function() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      } catch (localValue: any) {
        return "";
      }
    }();
  return selectedValueAuxiliary && (computedValueQuinary.timeZone = String(selectedValueAuxiliary).trim()), Number(selectedValueSenary.sampleIntervalSeconds) > 0 && (computedValueQuinary.sampleIntervalSeconds = Math.floor(Number(selectedValueSenary.sampleIntervalSeconds))), selectedValueSenary.aggregate && "none" !== selectedValueSenary.aggregate && (computedValueQuinary.aggregate = selectedValueSenary.aggregate, computedValueQuinary.groupBy = selectedValueSenary.groupBy || "none", computedValueQuinary.aggregateField = selectedValueSenary.aggregateField || "dataValue"), String(inputValue).startsWith("external:") && (computedValueQuinary.table = selectedValueSenary.externalTable || "", computedValueQuinary.sql = selectedValueSenary.externalSql || "", computedValueQuinary.columns = Array.isArray(selectedValueSenary.externalColumns) ? selectedValueSenary.externalColumns : [], computedValueQuinary.deviceColumn = selectedValueSenary.externalDeviceColumn || "", computedValueQuinary.dataColumn = selectedValueSenary.externalDataColumn || "", computedValueQuinary.timeColumn = selectedValueSenary.externalTimeColumn || ""), computedValueQuinary;
}
function createChartRangeSelection(..._extraArgs: any[]) {
  var  currentValueSecondary: any, 
    selectedValueAlternate: any = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, 
    selectedValueBackup: any = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], 
    selectedValueCached: any = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, 
    computedValueSenary: any = extendsHelper({}, selectedValueAlternate), 
    computedValueSeptenary: any = createForOfIteratorHelper(selectedValueBackup || []);
  try {
    var  handleActionSecondary: any = function() {
      var fieldValue: any = currentValueSecondary.value, 
        nameValue: any = fieldValue.name;
      if (!nameValue) return 0;
      var selectedValueCandidate: any = Object.prototype.hasOwnProperty.call(selectedValueCached, nameValue) ? selectedValueCached[nameValue] : void 0 !== fieldValue.defaultValue ? fieldValue.defaultValue : fieldValue.default;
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
        var derivedListTertiary: any = fieldValue.options.map(function(entryItemQuaternary?: any) {
          return String(entryItemQuaternary && "object" === typeofValue(entryItemQuaternary) ? entryItemQuaternary.value : entryItemQuaternary);
        });
        if ((Array.isArray(selectedValueCandidate) ? selectedValueCandidate : [selectedValueCandidate]).some(function(entryItemQuinary?: any) {
          return !derivedListTertiary.includes(String(entryItemQuinary));
        })) throw new Error("参数“".concat(fieldValue.label || nameValue, "”包含无效选项"));
      }
      computedValueSenary[nameValue] = selectedValueCandidate;
    };
    for (computedValueSeptenary.s(); !(currentValueSecondary = computedValueSeptenary.n()).done;) handleActionSecondary();
  } catch (currentValueTertiary: any) {
    computedValueSeptenary.e(currentValueTertiary);
  } finally {
    computedValueSeptenary.f();
  }
  for (var  handleActionTertiary: any = function() {
      var computedValueOctonary: any = slicedToArray(objectEntries[numericValueTertiary], 2), 
        memberValueQuinary: any = computedValueOctonary[0], 
        memberValueSenary: any = computedValueOctonary[1];
      (selectedValueBackup || []).some(function(entryItemSenary?: any) {
        return entryItemSenary.name === memberValueQuinary;
      }) || null == memberValueSenary || "" === memberValueSenary || (computedValueSenary[memberValueQuinary] = memberValueSenary);
    }, numericValueTertiary = 0, objectEntries = Object.entries(selectedValueCached || {}); numericValueTertiary < objectEntries.length; numericValueTertiary++) handleActionTertiary();
  return computedValueSenary;
}
export { buildChartRangeParams };
export { createChartRangeSelection };