(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-f30b4c2c"], {
  "41b1": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.d(arg_2, "B", function () {
      return v_7;
    }), arg_3.d(arg_2, "a", function () {
      return v_8;
    }), arg_3.d(arg_2, "l", function () {
      return v_9;
    }), arg_3.d(arg_2, "I", function () {
      return v_10;
    }), arg_3.d(arg_2, "e", function () {
      return v_11;
    }), arg_3.d(arg_2, "v", function () {
      return v_12;
    }), arg_3.d(arg_2, "m", function () {
      return v_13;
    }), arg_3.d(arg_2, "D", function () {
      return v_14;
    }), arg_3.d(arg_2, "u", function () {
      return v_15;
    }), arg_3.d(arg_2, "b", function () {
      return v_16;
    }), arg_3.d(arg_2, "J", function () {
      return v_17;
    }), arg_3.d(arg_2, "f", function () {
      return v_18;
    }), arg_3.d(arg_2, "H", function () {
      return v_19;
    }), arg_3.d(arg_2, "s", function () {
      return v_20;
    }), arg_3.d(arg_2, "r", function () {
      return v_21;
    }), arg_3.d(arg_2, "t", function () {
      return v_22;
    }), arg_3.d(arg_2, "C", function () {
      return v_23;
    }), arg_3.d(arg_2, "E", function () {
      return v_24;
    }), arg_3.d(arg_2, "A", function () {
      return v_25;
    }), arg_3.d(arg_2, "o", function () {
      return v_26;
    }), arg_3.d(arg_2, "p", function () {
      return v_27;
    }), arg_3.d(arg_2, "x", function () {
      return v_28;
    }), arg_3.d(arg_2, "d", function () {
      return v_29;
    }), arg_3.d(arg_2, "L", function () {
      return v_30;
    }), arg_3.d(arg_2, "h", function () {
      return v_31;
    }), arg_3.d(arg_2, "w", function () {
      return v_32;
    }), arg_3.d(arg_2, "c", function () {
      return v_33;
    }), arg_3.d(arg_2, "K", function () {
      return v_34;
    }), arg_3.d(arg_2, "g", function () {
      return v_35;
    }), arg_3.d(arg_2, "y", function () {
      return v_36;
    }), arg_3.d(arg_2, "j", function () {
      return v_37;
    }), arg_3.d(arg_2, "k", function () {
      return v_38;
    }), arg_3.d(arg_2, "F", function () {
      return v_39;
    }), arg_3.d(arg_2, "n", function () {
      return v_40;
    }), arg_3.d(arg_2, "M", function () {
      return v_41;
    }), arg_3.d(arg_2, "q", function () {
      return v_42;
    }), arg_3.d(arg_2, "z", function () {
      return v_43;
    }), arg_3.d(arg_2, "G", function () {
      return v_44;
    }), arg_3.d(arg_2, "i", function () {
      return v_45;
    });
    var v_4 = arg_3("5530"),
      v_5 = (arg_3("99af"), arg_3("d3b7"), arg_3("ac1f"), arg_3("25f0"), arg_3("3ca3"), arg_3("5319"), arg_3("ddb0"), arg_3("9861"), arg_3("88a7"), arg_3("271a"), arg_3("5494"), arg_3("7424")),
      v_6 = arg_3("b775");
    function v_7() {
      return Object(v_6.g)(v_5.CUSTOMREPORTLIST, v_6.b.GET, {});
    }
    function v_8(arg_91) {
      return Object(v_6.g)(v_5.CUSTOMREPORTCREATE, v_6.b.POST, arg_91);
    }
    function v_9(arg_93) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTGET, "/").concat(encodeURIComponent(arg_93)), v_6.b.GET, {});
    }
    function v_10(arg_95, arg_96) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(arg_95)), v_6.b.POST, Object(v_4.a)(Object(v_4.a)({}, arg_96), {}, {
        uuid: arg_95
      }));
    }
    function v_11(arg_99) {
      return Object(v_6.g)(v_5.CUSTOMREPORTDELETE, v_6.b.POST, {
        uuid: arg_99
      });
    }
    function v_12() {
      return Object(v_6.g)(v_5.CUSTOMREPORTDATASETS, v_6.b.GET, {});
    }
    function v_13(arg_101) {
      var v_102 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        v_103 = new URLSearchParams({
          dataset: arg_101 || "history"
        });
      return v_102.table && v_103.set("table", v_102.table), Object(v_6.g)("".concat(v_5.CUSTOMREPORTFIELDS, "?").concat(v_103.toString()), v_6.b.GET, {});
    }
    function v_14(arg_107) {
      return Object(v_6.g)(v_5.CUSTOMREPORTPREVIEW, v_6.b.POST, arg_107, {
        timeout: 120000
      });
    }
    function v_15() {
      return Object(v_6.g)(v_5.CUSTOMREPORTDATASOURCES, v_6.b.GET, {});
    }
    function v_16(arg_109) {
      return Object(v_6.g)(v_5.CUSTOMREPORTDATASOURCE, v_6.b.POST, arg_109);
    }
    function v_17(arg_111, arg_112) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTDATASOURCE, "/").concat(encodeURIComponent(arg_111)), v_6.b.POST, Object(v_4.a)(Object(v_4.a)({}, arg_112), {}, {
        uuid: arg_111
      }));
    }
    function v_18(arg_115) {
      return Object(v_6.g)(v_5.CUSTOMREPORTDATASOURCEDELETE, v_6.b.POST, {
        uuid: arg_115
      });
    }
    function v_19(arg_117) {
      return Object(v_6.g)(v_5.CUSTOMREPORTDATASOURCETEST, v_6.b.POST, arg_117);
    }
    function v_20(arg_119) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTDATASOURCETABLES, "?uuid=").concat(encodeURIComponent(arg_119)), v_6.b.GET, {});
    }
    function v_21(arg_121, arg_122) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTDATASOURCECOLUMNS, "?uuid=").concat(encodeURIComponent(arg_121), "&table=").concat(encodeURIComponent(arg_122 || "")), v_6.b.GET, {});
    }
    function v_22(arg_125, arg_126, arg_127, arg_128) {
      var v_129 = new URLSearchParams({
        uuid: arg_125,
        table: arg_126,
        column: arg_127,
        search: arg_128 || ""
      });
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTDATASOURCEVALUES, "?").concat(v_129.toString()), v_6.b.GET, {});
    }
    function v_23(arg_135) {
      return Object(v_6.g)(v_5.CUSTOMREPORTDATASOURCESQLPREVIEW, v_6.b.POST, arg_135, {
        timeout: 120000
      });
    }
    function v_24(arg_137) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTPUBLISH, "/").concat(encodeURIComponent(arg_137), "/Publish"), v_6.b.POST, {});
    }
    function v_25(arg_139) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(arg_139), "/Versions"), v_6.b.GET, {});
    }
    function v_26(arg_141, arg_142) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(arg_141), "/Version/").concat(encodeURIComponent(arg_142)), v_6.b.GET, {});
    }
    function v_27(arg_145) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(arg_145), "/PublishedVersion"), v_6.b.GET, {});
    }
    function v_28() {
      return Object(v_6.g)(v_5.CUSTOMREPORTGROUPS, v_6.b.GET, {});
    }
    function v_29(arg_147) {
      return Object(v_6.g)(v_5.CUSTOMREPORTGROUP, v_6.b.POST, arg_147);
    }
    function v_30(arg_149, arg_150) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTGROUP, "/").concat(encodeURIComponent(arg_149)), v_6.b.POST, Object(v_4.a)(Object(v_4.a)({}, arg_150), {}, {
        uuid: arg_149
      }));
    }
    function v_31(arg_153) {
      return Object(v_6.g)(v_5.CUSTOMREPORTGROUPDELETE, v_6.b.POST, {
        uuid: arg_153
      });
    }
    function v_32(arg_155) {
      var v_156 = arg_155 ? "?templateUuid=".concat(encodeURIComponent(arg_155)) : "";
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTEVENTS).concat(v_156), v_6.b.GET, {});
    }
    function v_33(arg_159) {
      return Object(v_6.g)(v_5.CUSTOMREPORTEVENT, v_6.b.POST, arg_159);
    }
    function v_34(arg_161, arg_162) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTEVENT, "/").concat(encodeURIComponent(arg_161)), v_6.b.POST, Object(v_4.a)(Object(v_4.a)({}, arg_162), {}, {
        uuid: arg_161
      }));
    }
    function v_35(arg_165) {
      return Object(v_6.g)(v_5.CUSTOMREPORTEVENTDELETE, v_6.b.POST, {
        uuid: arg_165
      });
    }
    function v_36(arg_167) {
      var v_168 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8,
        v_169 = new URLSearchParams({
          page: String(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1),
          pageSize: String(v_168)
        });
      return arg_167 && v_169.set("templateUuid", arg_167), Object(v_6.g)("".concat(v_5.CUSTOMREPORTRUNS, "?").concat(v_169.toString()), v_6.b.GET, {});
    }
    function v_37(arg_173) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTRUNDOWNLOAD, "/").concat(encodeURIComponent(arg_173), "/Download"), v_6.b.GET, {}, {
        responseType: "blob"
      });
    }
    function v_38(arg_175) {
      var v_176 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(arg_175), "/Run"), v_6.b.POST, v_176);
    }
    function v_39(arg_179) {
      var v_180 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTRUNS.replace(/Runs$/, "Run"), "/").concat(encodeURIComponent(arg_179), "/Retry"), v_6.b.POST, v_180);
    }
    function v_40() {
      return Object(v_6.g)(v_5.CUSTOMREPORTRETENTION, v_6.b.GET, {});
    }
    function v_41(arg_183) {
      return Object(v_6.g)(v_5.CUSTOMREPORTRETENTION, v_6.b.POST, arg_183);
    }
    function v_42(arg_185) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTARCHIVEDIRS, "?path=").concat(encodeURIComponent(arg_185 || "")), v_6.b.GET, {});
    }
    function v_43(arg_187) {
      return Object(v_6.g)("".concat(v_5.CUSTOMREPORTSCHEMES, "?templateUuid=").concat(encodeURIComponent(arg_187 || "")), v_6.b.GET, {});
    }
    function v_44(arg_189) {
      return Object(v_6.g)(v_5.CUSTOMREPORTSCHEME, v_6.b.POST, arg_189);
    }
    function v_45(arg_191, arg_192) {
      return Object(v_6.g)(v_5.CUSTOMREPORTSCHEMEDELETE, v_6.b.POST, {
        uuid: arg_191,
        templateUuid: arg_192
      });
    }
  },
  "45d4": function (arg_195, arg_196, arg_197) {
    'use strict';

    arg_197.d(arg_196, "a", function () {
      return v_207;
    }), arg_197.d(arg_196, "b", function () {
      return v_208;
    });
    var v_198 = arg_197("53ca"),
      v_199 = arg_197("b85c"),
      v_200 = arg_197("5530"),
      v_201 = arg_197("3835");
    arg_197("d9e2"), arg_197("99af"), arg_197("4de4"), arg_197("caad"), arg_197("d81d"), arg_197("fb6a"), arg_197("b0c0"), arg_197("a9e3"), arg_197("f00c"), arg_197("8ba4"), arg_197("9129"), arg_197("4fad"), arg_197("d3b7"), arg_197("ac1f"), arg_197("00b4"), arg_197("2532"), arg_197("4d90"), arg_197("1276"), arg_197("2ca0"), arg_197("498a"), arg_197("0643"), arg_197("76d6"), arg_197("2382"), arg_197("a573"), arg_197("9a9a");
    function v_202(arg_223) {
      return Array.isArray(arg_223) ? arg_223.map(function (arg_225) {
        return String(null == arg_225 ? "" : arg_225).trim();
      }).filter(Boolean) : String(arg_223 || "").split(/[,\n]/).map(function (arg_227) {
        return arg_227.trim();
      }).filter(Boolean);
    }
    function v_203(arg_229) {
      var v_230 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 200,
        v_231 = Number(arg_229);
      return Number.isFinite(v_231) ? Math.min(Math.max(Math.floor(v_231), 1), 1000) : v_230;
    }
    function v_204(arg_235) {
      var v_236 = function (arg_239) {
        return String(arg_239).padStart(2, "0");
      };
      return "".concat(arg_235.getFullYear(), "-").concat(v_236(arg_235.getMonth() + 1), "-").concat(v_236(arg_235.getDate()), " ").concat(v_236(arg_235.getHours()), ":").concat(v_236(arg_235.getMinutes()), ":").concat(v_236(arg_235.getSeconds()));
    }
    function v_205(arg_241, arg_242) {
      var v_243 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        v_244 = arg_242 ? new Date("".concat(arg_242, "T12:00:00")) : new Date(v_243.now || Date.now());
      if (Number.isNaN(v_244.getTime()) || arg_242 && v_204(v_244).slice(0, 10) !== arg_242) throw new Error("报表日期无效");
      var v_245 = Number(v_243.periodOffset || 0);
      if (!Number.isInteger(v_245) || Math.abs(v_245) > 1200) throw new Error("周期偏移必须是 -1200 到 1200 的整数");
      "month" === arg_241 || "quarter" === arg_241 || "year" === arg_241 ? (v_244.setDate(1), "year" === arg_241 ? v_244.setFullYear(v_244.getFullYear() + v_245) : v_244.setMonth(v_244.getMonth() + v_245 * ("quarter" === arg_241 ? 3 : 1))) : "custom" !== arg_241 && v_244.setDate(v_244.getDate() + v_245 * ("week" === arg_241 ? 7 : 1));
      var v_246 = new Date(v_244),
        v_247 = new Date(v_244);
      switch (arg_241) {
        case "shift":
          var v_248 = "night" === v_243.shiftName ? {
            start: "20:00",
            end: "08:00"
          } : "day" === v_243.shiftName ? {
            start: "08:00",
            end: "20:00"
          } : v_243.shift || {};
          if (![v_248.start || "08:00", v_248.end || "20:00"].every(function (arg_277) {
            return /^([01]\d|2[0-3]):[0-5]\d$/.test(arg_277);
          })) throw new Error("班次时间无效");
          var v_249 = String(v_248.start || "08:00").split(":").map(Number),
            v_250 = Object(v_201.a)(v_249, 2),
            v_251 = v_250[0],
            v_252 = v_250[1],
            v_253 = String(v_248.end || "20:00").split(":").map(Number),
            v_254 = Object(v_201.a)(v_253, 2),
            v_255 = v_254[0],
            v_256 = v_254[1];
          v_246.setHours(v_251 || 0, v_252 || 0, 0, 0), v_247.setHours(v_255 || 0, v_256 || 0, 59, 999), 60 * v_255 + v_256 <= 60 * v_251 + v_252 && v_247.setDate(v_247.getDate() + 1);
          break;
        case "day":
          v_246.setHours(0, 0, 0, 0), v_247.setHours(23, 59, 59, 999);
          break;
        case "week":
          var v_257 = (v_246.getDay() + 6) % 7;
          v_246.setDate(v_246.getDate() - v_257), v_246.setHours(0, 0, 0, 0), v_247.setTime(v_246.getTime()), v_247.setDate(v_246.getDate() + 7), v_247.setMilliseconds(-1);
          break;
        case "month":
          v_246.setDate(1), v_246.setHours(0, 0, 0, 0), v_247.setMonth(v_247.getMonth() + 1, 0), v_247.setHours(23, 59, 59, 999);
          break;
        case "quarter":
          var v_258 = 3 * Math.floor(v_246.getMonth() / 3);
          v_246.setMonth(v_258, 1), v_246.setHours(0, 0, 0, 0), v_247.setMonth(v_258 + 3, 0), v_247.setHours(23, 59, 59, 999);
          break;
        case "year":
          v_246.setMonth(0, 1), v_246.setHours(0, 0, 0, 0), v_247.setMonth(11, 31), v_247.setHours(23, 59, 59, 999);
          break;
        case "custom":
          if (!v_243.startTime || !v_243.endTime) throw new Error("请选择完整的开始和结束时间");
          if (!Number.isFinite(new Date(v_243.startTime).getTime()) || !Number.isFinite(new Date(v_243.endTime).getTime())) throw new Error("查询时间无效");
          if (new Date(v_243.startTime) > new Date(v_243.endTime)) throw new Error("开始时间不能晚于结束时间");
          return {
            startTime: v_243.startTime,
            endTime: v_243.endTime
          };
        default:
          v_246.setHours(v_246.getHours() - 24);
      }
      return {
        startTime: v_204(v_246),
        endTime: v_204(v_247)
      };
    }
    function v_206(arg_279) {
      var v_280 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date(),
        v_281 = new Date(v_280),
        v_282 = new Date(v_281);
      return "today" === arg_279 ? v_282.setHours(0, 0, 0, 0) : "last7d" === arg_279 ? v_282.setDate(v_282.getDate() - 7) : "last30d" === arg_279 ? v_282.setDate(v_282.getDate() - 30) : v_282.setHours(v_282.getHours() - 24), {
        startTime: v_282.toISOString(),
        endTime: v_281.toISOString()
      };
    }
    function v_207(arg_287) {
      var v_288 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        v_289 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        v_290 = "realtime" !== arg_287 && v_288.periodType ? v_205(v_288.periodType, v_288.periodDate, {
          shift: v_288.shift,
          shiftName: v_288.shiftName,
          periodOffset: v_288.periodOffset,
          now: v_289.now,
          startTime: v_288.startTime,
          endTime: v_288.endTime
        }) : null,
        v_291 = v_289.range || v_288.range || "last24h",
        v_292 = v_290 || ("custom" === v_291 && v_288.startTime && v_288.endTime ? {
          startTime: v_288.startTime,
          endTime: v_288.endTime
        } : v_206(v_291, v_289.now)),
        v_293 = Object(v_200.a)({
          dataset: arg_287 || "history",
          limit: v_203(v_288.limit, v_289.limit || 200),
          deviceUuids: v_202(void 0 !== v_288.deviceUuids ? v_288.deviceUuids : v_288.deviceUuidsText),
          dataUuids: v_202(void 0 !== v_288.dataUuids ? v_288.dataUuids : v_288.dataUuidsText)
        }, v_292),
        v_294 = v_288.timeZone || v_289.timeZone || function () {
          try {
            return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
          } catch (v_303) {
            return "";
          }
        }();
      return v_294 && (v_293.timeZone = String(v_294).trim()), Number(v_288.sampleIntervalSeconds) > 0 && (v_293.sampleIntervalSeconds = Math.floor(Number(v_288.sampleIntervalSeconds))), v_288.aggregate && "none" !== v_288.aggregate && (v_293.aggregate = v_288.aggregate, v_293.groupBy = v_288.groupBy || "none", v_293.aggregateField = v_288.aggregateField || "dataValue"), String(arg_287).startsWith("external:") && (v_293.table = v_288.externalTable || "", v_293.sql = v_288.externalSql || "", v_293.columns = Array.isArray(v_288.externalColumns) ? v_288.externalColumns : [], v_293.deviceColumn = v_288.externalDeviceColumn || "", v_293.dataColumn = v_288.externalDataColumn || "", v_293.timeColumn = v_288.externalTimeColumn || ""), v_293;
    }
    function v_208() {
      var v_305,
        v_306 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        v_307 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        v_308 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        v_309 = Object(v_200.a)({}, v_306),
        v_310 = Object(v_199.a)(v_307 || []);
      try {
        var v_311 = function () {
          var v_325 = v_305.value,
            v_326 = v_325.name;
          if (!v_326) return 0;
          var v_327 = Object.prototype.hasOwnProperty.call(v_308, v_326) ? v_308[v_326] : void 0 !== v_325.defaultValue ? v_325.defaultValue : v_325.default;
          if (null == v_327 || "" === v_327 || Array.isArray(v_327) && !v_327.length) {
            if (v_325.required) throw new Error("请填写参数：".concat(v_325.label || v_326));
            return 0;
          }
          if ("number" === v_325.type) {
            if (v_327 = Number(v_327), !Number.isFinite(v_327)) throw new Error("参数“".concat(v_325.label || v_326, "”必须是有效数值"));
          } else {
            if ("boolean" === v_325.type) {
              if (![!0, !1, 1, 0, "true", "false", "1", "0"].includes(v_327)) throw new Error("参数“".concat(v_325.label || v_326, "”必须是开关值"));
              v_327 = !0 === v_327 || 1 === v_327 || "true" === v_327 || "1" === v_327;
            } else {
              if ("multiSelect" === v_325.type) v_327 = v_202(v_327);else {
                if (("date" === v_325.type || "datetime" === v_325.type) && !Number.isFinite(new Date(v_327).getTime())) throw new Error("参数“".concat(v_325.label || v_326, "”日期无效"));
              }
            }
          }
          if (("select" === v_325.type || "multiSelect" === v_325.type) && Array.isArray(v_325.options) && v_325.options.length) {
            var v_328 = v_325.options.map(function (arg_333) {
              return String(arg_333 && "object" === Object(v_198.a)(arg_333) ? arg_333.value : arg_333);
            });
            if ((Array.isArray(v_327) ? v_327 : [v_327]).some(function (arg_335) {
              return !v_328.includes(String(arg_335));
            })) throw new Error("参数“".concat(v_325.label || v_326, "”包含无效选项"));
          }
          v_309[v_326] = v_327;
        };
        for (v_310.s(); !(v_305 = v_310.n()).done;) v_311();
      } catch (v_337) {
        v_310.e(v_337);
      } finally {
        v_310.f();
      }
      for (var v_312 = function () {
          var v_339 = Object(v_201.a)(v_314[v_313], 2),
            v_340 = v_339[0],
            v_341 = v_339[1];
          (v_307 || []).some(function (arg_345) {
            return arg_345.name === v_340;
          }) || null == v_341 || "" === v_341 || (v_309[v_340] = v_341);
        }, v_313 = 0, v_314 = Object.entries(v_308 || {}); v_313 < v_314.length; v_313++) v_312();
      return v_309;
    }
  },
  "8ea8": function (arg_347, arg_348, arg_349) {}
}]);