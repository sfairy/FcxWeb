// Recovered webpack module 45d4 from chunk-f30b4c2c.
// Extracted shared module 45d4
import * as module_198 from "@/utils/modules/53ca";
import * as module_199 from "@/utils/modules/b85c";
import * as module_200 from "@/constants/modules/5530";
import * as module_201 from "@/utils/modules/3835";
function fn202(param223) {
  return Array.isArray(param223) ? param223.map(function (param225) {
    return String(null == param225 ? "" : param225).trim();
  }).filter(Boolean) : String(param223 || "").split(/[,\n]/).map(function (param227) {
    return param227.trim();
  }).filter(Boolean);
}
function fn203(param229) {
  var local230 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 200,
    local231 = Number(param229);
  return Number.isFinite(local231) ? Math.min(Math.max(Math.floor(local231), 1), 1000) : local230;
}
function fn204(param235) {
  var handler236 = function (param239) {
    return String(param239).padStart(2, "0");
  };
  return "".concat(param235.getFullYear(), "-").concat(handler236(param235.getMonth() + 1), "-").concat(handler236(param235.getDate()), " ").concat(handler236(param235.getHours()), ":").concat(handler236(param235.getMinutes()), ":").concat(handler236(param235.getSeconds()));
}
function fn205(param241, param242) {
  var local243 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    local244 = param242 ? new Date("".concat(param242, "T12:00:00")) : new Date(local243.now || Date.now());
  if (Number.isNaN(local244.getTime()) || param242 && fn204(local244).slice(0, 10) !== param242) throw new Error("报表日期无效");
  var local245 = Number(local243.periodOffset || 0);
  if (!Number.isInteger(local245) || Math.abs(local245) > 1200) throw new Error("周期偏移必须是 -1200 到 1200 的整数");
  "month" === param241 || "quarter" === param241 || "year" === param241 ? (local244.setDate(1), "year" === param241 ? local244.setFullYear(local244.getFullYear() + local245) : local244.setMonth(local244.getMonth() + local245 * ("quarter" === param241 ? 3 : 1))) : "custom" !== param241 && local244.setDate(local244.getDate() + local245 * ("week" === param241 ? 7 : 1));
  var instance246 = new Date(local244),
    instance247 = new Date(local244);
  switch (param241) {
    case "shift":
      var local248 = "night" === local243.shiftName ? {
        start: "20:00",
        end: "08:00"
      } : "day" === local243.shiftName ? {
        start: "08:00",
        end: "20:00"
      } : local243.shift || {};
      if (![local248.start || "08:00", local248.end || "20:00"].every(function (param277) {
        return /^([01]\d|2[0-3]):[0-5]\d$/.test(param277);
      })) throw new Error("班次时间无效");
      var local249 = String(local248.start || "08:00").split(":").map(Number),
        local250 = module_201.a(local249, 2),
        local251 = local250[0],
        local252 = local250[1],
        local253 = String(local248.end || "20:00").split(":").map(Number),
        local254 = module_201.a(local253, 2),
        local255 = local254[0],
        local256 = local254[1];
      instance246.setHours(local251 || 0, local252 || 0, 0, 0);
      instance247.setHours(local255 || 0, local256 || 0, 59, 999);
      60 * local255 + local256 <= 60 * local251 + local252 && instance247.setDate(instance247.getDate() + 1);
      break;
    case "day":
      instance246.setHours(0, 0, 0, 0);
      instance247.setHours(23, 59, 59, 999);
      break;
    case "week":
      var local257 = (instance246.getDay() + 6) % 7;
      instance246.setDate(instance246.getDate() - local257);
      instance246.setHours(0, 0, 0, 0);
      instance247.setTime(instance246.getTime());
      instance247.setDate(instance246.getDate() + 7);
      instance247.setMilliseconds(-1);
      break;
    case "month":
      instance246.setDate(1);
      instance246.setHours(0, 0, 0, 0);
      instance247.setMonth(instance247.getMonth() + 1, 0);
      instance247.setHours(23, 59, 59, 999);
      break;
    case "quarter":
      var local258 = 3 * Math.floor(instance246.getMonth() / 3);
      instance246.setMonth(local258, 1);
      instance246.setHours(0, 0, 0, 0);
      instance247.setMonth(local258 + 3, 0);
      instance247.setHours(23, 59, 59, 999);
      break;
    case "year":
      instance246.setMonth(0, 1);
      instance246.setHours(0, 0, 0, 0);
      instance247.setMonth(11, 31);
      instance247.setHours(23, 59, 59, 999);
      break;
    case "custom":
      if (!local243.startTime || !local243.endTime) throw new Error("请选择完整的开始和结束时间");
      if (!Number.isFinite(new Date(local243.startTime).getTime()) || !Number.isFinite(new Date(local243.endTime).getTime())) throw new Error("查询时间无效");
      if (new Date(local243.startTime) > new Date(local243.endTime)) throw new Error("开始时间不能晚于结束时间");
      return {
        startTime: local243.startTime,
        endTime: local243.endTime
      };
    default:
      instance246.setHours(instance246.getHours() - 24);
  }
  return {
    startTime: fn204(instance246),
    endTime: fn204(instance247)
  };
}
function fn206(param279) {
  var local280 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date(),
    instance281 = new Date(local280),
    instance282 = new Date(instance281);
  return "today" === param279 ? instance282.setHours(0, 0, 0, 0) : "last7d" === param279 ? instance282.setDate(instance282.getDate() - 7) : "last30d" === param279 ? instance282.setDate(instance282.getDate() - 30) : instance282.setHours(instance282.getHours() - 24), {
    startTime: instance282.toISOString(),
    endTime: instance281.toISOString()
  };
}
function fn207(param287) {
  var local288 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    local289 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    local290 = "realtime" !== param287 && local288.periodType ? fn205(local288.periodType, local288.periodDate, {
      shift: local288.shift,
      shiftName: local288.shiftName,
      periodOffset: local288.periodOffset,
      now: local289.now,
      startTime: local288.startTime,
      endTime: local288.endTime
    }) : null,
    local291 = local289.range || local288.range || "last24h",
    local292 = local290 || ("custom" === local291 && local288.startTime && local288.endTime ? {
      startTime: local288.startTime,
      endTime: local288.endTime
    } : fn206(local291, local289.now)),
    local293 = module_200.a({
      dataset: param287 || "history",
      limit: fn203(local288.limit, local289.limit || 200),
      deviceUuids: fn202(void 0 !== local288.deviceUuids ? local288.deviceUuids : local288.deviceUuidsText),
      dataUuids: fn202(void 0 !== local288.dataUuids ? local288.dataUuids : local288.dataUuidsText)
    }, local292),
    local294 = local288.timeZone || local289.timeZone || function () {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      } catch (local303) {
        return "";
      }
    }();
  return local294 && (local293.timeZone = String(local294).trim()), Number(local288.sampleIntervalSeconds) > 0 && (local293.sampleIntervalSeconds = Math.floor(Number(local288.sampleIntervalSeconds))), local288.aggregate && "none" !== local288.aggregate && (local293.aggregate = local288.aggregate, local293.groupBy = local288.groupBy || "none", local293.aggregateField = local288.aggregateField || "dataValue"), String(param287).startsWith("external:") && (local293.table = local288.externalTable || "", local293.sql = local288.externalSql || "", local293.columns = Array.isArray(local288.externalColumns) ? local288.externalColumns : [], local293.deviceColumn = local288.externalDeviceColumn || "", local293.dataColumn = local288.externalDataColumn || "", local293.timeColumn = local288.externalTimeColumn || ""), local293;
}
function fn208() {
  var local305,
    local306 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    local307 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    local308 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    local309 = module_200.a({}, local306),
    local310 = module_199.a(local307 || []);
  try {
    var handler311 = function () {
      var local325 = local305.value,
        local326 = local325.name;
      if (!local326) return 0;
      var local327 = Object.prototype.hasOwnProperty.call(local308, local326) ? local308[local326] : void 0 !== local325.defaultValue ? local325.defaultValue : local325.default;
      if (null == local327 || "" === local327 || Array.isArray(local327) && !local327.length) {
        if (local325.required) throw new Error("请填写参数：".concat(local325.label || local326));
        return 0;
      }
      if ("number" === local325.type) {
        if (local327 = Number(local327), !Number.isFinite(local327)) throw new Error("参数“".concat(local325.label || local326, "”必须是有效数值"));
      } else {
        if ("boolean" === local325.type) {
          if (![true, false, 1, 0, "true", "false", "1", "0"].includes(local327)) throw new Error("参数“".concat(local325.label || local326, "”必须是开关值"));
          local327 = true === local327 || local327 === 1 || "true" === local327 || "1" === local327;
        } else {
          if ("multiSelect" === local325.type) local327 = fn202(local327);else {
            if (("date" === local325.type || "datetime" === local325.type) && !Number.isFinite(new Date(local327).getTime())) throw new Error("参数“".concat(local325.label || local326, "”日期无效"));
          }
        }
      }
      if (("select" === local325.type || "multiSelect" === local325.type) && Array.isArray(local325.options) && local325.options.length) {
        var local328 = local325.options.map(function (param333) {
          return String(param333 && "object" === module_198.a(param333) ? param333.value : param333);
        });
        if ((Array.isArray(local327) ? local327 : [local327]).some(function (param335) {
          return !local328.includes(String(param335));
        })) throw new Error("参数“".concat(local325.label || local326, "”包含无效选项"));
      }
      local309[local326] = local327;
    };
    for (local310.s(); !(local305 = local310.n()).done;) handler311();
  } catch (local337) {
    local310.e(local337);
  } finally {
    local310.f();
  }
  for (var handler312 = function () {
      var local339 = module_201.a(local314[local313], 2),
        local340 = local339[0],
        local341 = local339[1];
      (local307 || []).some(function (param345) {
        return param345.name === local340;
      }) || null == local341 || "" === local341 || (local309[local340] = local341);
    }, local313 = 0, local314 = Object.entries(local308 || {}); local313 < local314.length; local313++) handler312();
  return local309;
}
export { fn207 as a };
export { fn208 as b };
