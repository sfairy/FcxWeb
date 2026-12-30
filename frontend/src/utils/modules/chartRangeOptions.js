import typeofValue from "@babel/runtime/helpers/esm/typeof"; // Recovered webpack module 45d4 from chunk-f30b4c2c.
// Extracted shared module 45d4
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
function stringResult(mapValue) {
  return Array.isArray(mapValue) ? mapValue.map(function (item) {
    return String(null == item ? "" : item).trim();
  }).filter(Boolean) : String(mapValue || "").split(/[,\n]/).map(function (item2) {
    return item2.trim();
  }).filter(Boolean);
}
function isFiniteResult(itemValue) {
  var selectedValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 200,
    numericValue = Number(itemValue);
  return Number.isFinite(numericValue) ? Math.min(Math.max(Math.floor(numericValue), 1), 1000) : selectedValue;
}
function stringResult2(getFullYearValue) {
  var handleAction = function (currentValue) {
    return String(currentValue).padStart(2, "0");
  };
  return "".concat(getFullYearValue.getFullYear(), "-").concat(handleAction(getFullYearValue.getMonth() + 1), "-").concat(handleAction(getFullYearValue.getDate()), " ").concat(handleAction(getFullYearValue.getHours()), ":").concat(handleAction(getFullYearValue.getMinutes()), ":").concat(handleAction(getFullYearValue.getSeconds()));
}
function createResult(entryValue, dataValue) {
  var selectedValue2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    selectedValue3 = dataValue ? new Date("".concat(dataValue, "T12:00:00")) : new Date(selectedValue2.now || Date.now());
  if (Number.isNaN(selectedValue3.getTime()) || dataValue && stringResult2(selectedValue3).slice(0, 10) !== dataValue) throw new Error("报表日期无效");
  var numericValue2 = Number(selectedValue2.periodOffset || 0);
  if (!Number.isInteger(numericValue2) || Math.abs(numericValue2) > 1200) throw new Error("周期偏移必须是 -1200 到 1200 的整数");
  "month" === entryValue || "quarter" === entryValue || "year" === entryValue ? (selectedValue3.setDate(1), "year" === entryValue ? selectedValue3.setFullYear(selectedValue3.getFullYear() + numericValue2) : selectedValue3.setMonth(selectedValue3.getMonth() + numericValue2 * ("quarter" === entryValue ? 3 : 1))) : "custom" !== entryValue && selectedValue3.setDate(selectedValue3.getDate() + numericValue2 * ("week" === entryValue ? 7 : 1));
  var dateValue = new Date(selectedValue3),
    dateValue2 = new Date(selectedValue3);
  switch (entryValue) {
    case "shift":
      var selectedValue4 = "night" === selectedValue2.shiftName ? {
        start: "20:00",
        end: "08:00"
      } : "day" === selectedValue2.shiftName ? {
        start: "08:00",
        end: "20:00"
      } : selectedValue2.shift || {};
      if (![selectedValue4.start || "08:00", selectedValue4.end || "20:00"].every(function (item3) {
        return /^([01]\d|2[0-3]):[0-5]\d$/.test(item3);
      })) throw new Error("班次时间无效");
      var derivedList = String(selectedValue4.start || "08:00").split(":").map(Number),
        computedValue = slicedToArray(derivedList, 2),
        memberValue = computedValue[0],
        memberValue2 = computedValue[1],
        derivedList2 = String(selectedValue4.end || "20:00").split(":").map(Number),
        computedValue2 = slicedToArray(derivedList2, 2),
        memberValue3 = computedValue2[0],
        memberValue4 = computedValue2[1];
      dateValue.setHours(memberValue || 0, memberValue2 || 0, 0, 0);
      dateValue2.setHours(memberValue3 || 0, memberValue4 || 0, 59, 999);
      60 * memberValue3 + memberValue4 <= 60 * memberValue + memberValue2 && dateValue2.setDate(dateValue2.getDate() + 1);
      break;
    case "day":
      dateValue.setHours(0, 0, 0, 0);
      dateValue2.setHours(23, 59, 59, 999);
      break;
    case "week":
      var computedValue3 = (dateValue.getDay() + 6) % 7;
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
      var computedValue4 = 3 * Math.floor(dateValue.getMonth() / 3);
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
      if (!selectedValue2.startTime || !selectedValue2.endTime) throw new Error("请选择完整的开始和结束时间");
      if (!Number.isFinite(new Date(selectedValue2.startTime).getTime()) || !Number.isFinite(new Date(selectedValue2.endTime).getTime())) throw new Error("查询时间无效");
      if (new Date(selectedValue2.startTime) > new Date(selectedValue2.endTime)) throw new Error("开始时间不能晚于结束时间");
      return {
        startTime: selectedValue2.startTime,
        endTime: selectedValue2.endTime
      };
    default:
      dateValue.setHours(dateValue.getHours() - 24);
  }
  return {
    startTime: stringResult2(dateValue),
    endTime: stringResult2(dateValue2)
  };
}
function formattedText(optionValue) {
  var selectedValue5 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date(),
    dateValue3 = new Date(selectedValue5),
    dateValue4 = new Date(dateValue3);
  return "today" === optionValue ? dateValue4.setHours(0, 0, 0, 0) : "last7d" === optionValue ? dateValue4.setDate(dateValue4.getDate() - 7) : "last30d" === optionValue ? dateValue4.setDate(dateValue4.getDate() - 30) : dateValue4.setHours(dateValue4.getHours() - 24), {
    startTime: dateValue4.toISOString(),
    endTime: dateValue3.toISOString()
  };
}
function buildChartRangeParams2(inputValue) {
  var selectedValue6 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    selectedValue7 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    selectedValue8 = "realtime" !== inputValue && selectedValue6.periodType ? createResult(selectedValue6.periodType, selectedValue6.periodDate, {
      shift: selectedValue6.shift,
      shiftName: selectedValue6.shiftName,
      periodOffset: selectedValue6.periodOffset,
      now: selectedValue7.now,
      startTime: selectedValue6.startTime,
      endTime: selectedValue6.endTime
    }) : null,
    selectedValue9 = selectedValue7.range || selectedValue6.range || "last24h",
    selectedValue10 = selectedValue8 || ("custom" === selectedValue9 && selectedValue6.startTime && selectedValue6.endTime ? {
      startTime: selectedValue6.startTime,
      endTime: selectedValue6.endTime
    } : formattedText(selectedValue9, selectedValue7.now)),
    computedValue5 = extendsHelper({
      dataset: inputValue || "history",
      limit: isFiniteResult(selectedValue6.limit, selectedValue7.limit || 200),
      deviceUuids: stringResult(void 0 !== selectedValue6.deviceUuids ? selectedValue6.deviceUuids : selectedValue6.deviceUuidsText),
      dataUuids: stringResult(void 0 !== selectedValue6.dataUuids ? selectedValue6.dataUuids : selectedValue6.dataUuidsText)
    }, selectedValue10),
    selectedValue11 = selectedValue6.timeZone || selectedValue7.timeZone || function () {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      } catch (localValue) {
        return "";
      }
    }();
  return selectedValue11 && (computedValue5.timeZone = String(selectedValue11).trim()), Number(selectedValue6.sampleIntervalSeconds) > 0 && (computedValue5.sampleIntervalSeconds = Math.floor(Number(selectedValue6.sampleIntervalSeconds))), selectedValue6.aggregate && "none" !== selectedValue6.aggregate && (computedValue5.aggregate = selectedValue6.aggregate, computedValue5.groupBy = selectedValue6.groupBy || "none", computedValue5.aggregateField = selectedValue6.aggregateField || "dataValue"), String(inputValue).startsWith("external:") && (computedValue5.table = selectedValue6.externalTable || "", computedValue5.sql = selectedValue6.externalSql || "", computedValue5.columns = Array.isArray(selectedValue6.externalColumns) ? selectedValue6.externalColumns : [], computedValue5.deviceColumn = selectedValue6.externalDeviceColumn || "", computedValue5.dataColumn = selectedValue6.externalDataColumn || "", computedValue5.timeColumn = selectedValue6.externalTimeColumn || ""), computedValue5;
}
function createChartRangeSelection2() {
  var localValue2,
    selectedValue12 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    selectedValue13 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    selectedValue14 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    computedValue6 = extendsHelper({}, selectedValue12),
    computedValue7 = createForOfIteratorHelper(selectedValue13 || []);
  try {
    var handleAction2 = function () {
      var fieldValue = localValue2.value,
        nameValue = fieldValue.name;
      if (!nameValue) return 0;
      var selectedValue15 = Object.prototype.hasOwnProperty.call(selectedValue14, nameValue) ? selectedValue14[nameValue] : void 0 !== fieldValue.defaultValue ? fieldValue.defaultValue : fieldValue.default;
      if (null == selectedValue15 || "" === selectedValue15 || Array.isArray(selectedValue15) && !selectedValue15.length) {
        if (fieldValue.required) throw new Error("请填写参数：".concat(fieldValue.label || nameValue));
        return 0;
      }
      if ("number" === fieldValue.type) {
        if (selectedValue15 = Number(selectedValue15), !Number.isFinite(selectedValue15)) throw new Error("参数“".concat(fieldValue.label || nameValue, "”必须是有效数值"));
      } else {
        if ("boolean" === fieldValue.type) {
          if (![true, false, 1, 0, "true", "false", "1", "0"].includes(selectedValue15)) throw new Error("参数“".concat(fieldValue.label || nameValue, "”必须是开关值"));
          selectedValue15 = true === selectedValue15 || selectedValue15 === 1 || "true" === selectedValue15 || "1" === selectedValue15;
        } else {
          if ("multiSelect" === fieldValue.type) selectedValue15 = stringResult(selectedValue15);else {
            if (("date" === fieldValue.type || "datetime" === fieldValue.type) && !Number.isFinite(new Date(selectedValue15).getTime())) throw new Error("参数“".concat(fieldValue.label || nameValue, "”日期无效"));
          }
        }
      }
      if (("select" === fieldValue.type || "multiSelect" === fieldValue.type) && Array.isArray(fieldValue.options) && fieldValue.options.length) {
        var derivedList3 = fieldValue.options.map(function (item4) {
          return String(item4 && "object" === typeofValue(item4) ? item4.value : item4);
        });
        if ((Array.isArray(selectedValue15) ? selectedValue15 : [selectedValue15]).some(function (item5) {
          return !derivedList3.includes(String(item5));
        })) throw new Error("参数“".concat(fieldValue.label || nameValue, "”包含无效选项"));
      }
      computedValue6[nameValue] = selectedValue15;
    };
    for (computedValue7.s(); !(localValue2 = computedValue7.n()).done;) handleAction2();
  } catch (localValue3) {
    computedValue7.e(localValue3);
  } finally {
    computedValue7.f();
  }
  for (var handleAction3 = function () {
      var computedValue8 = slicedToArray(objectEntries[numericValue3], 2),
        memberValue5 = computedValue8[0],
        memberValue6 = computedValue8[1];
      (selectedValue13 || []).some(function (item6) {
        return item6.name === memberValue5;
      }) || null == memberValue6 || "" === memberValue6 || (computedValue6[memberValue5] = memberValue6);
    }, numericValue3 = 0, objectEntries = Object.entries(selectedValue14 || {}); numericValue3 < objectEntries.length; numericValue3++) handleAction3();
  return computedValue6;
}
export { buildChartRangeParams2 as buildChartRangeParams };
export { createChartRangeSelection2 as createChartRangeSelection };