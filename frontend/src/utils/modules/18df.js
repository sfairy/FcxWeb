// Recovered webpack module 18df from chunk-113db975.
// Extracted shared module 18df
import * as module_10 from "@/constants/modules/5530";
import * as module_11 from "@/utils/modules/2909";
import * as module_12 from "@/utils/modules/3835";
var local13 = /^\$?([A-Z]{1,3})\$?(\d+)$/,
  local14 = /^#(?:ERROR!|VALUE!|REF!|DIV\/0!|NAME[!?]|N\/A!?|NUM!|NULL!|SPILL!|CALC!|CYCLE!)$/i;
function fn15(param67) {
  return "string" == typeof param67 && local14.test(param67);
}
function fn16(param69) {
  return param69.split("").reduce(function (param71, param72) {
    return 26 * param71 + param72.charCodeAt(0) - 64;
  }, 0) - 1;
}
function fn17(param75) {
  var local76 = local13.exec(String(param75 || "").toUpperCase());
  return !local76 || Number(local76[2]) < 1 || Number(local76[2]) > 1048576 || fn16(local76[1]) > 16383 ? null : {
    row: Number(local76[2]) - 1,
    column: fn16(local76[1])
  };
}
function fn18(param79) {
  var local80 = function (param107) {
      for (var list108 = [], local109 = 0, local110 = String(param107 || "").trim().replace(/^=/, ""); local109 < local110.length;) {
        var local111 = local110[local109];
        if (/\s/.test(local111)) local109 += 1;else {
          if ("\"" !== local111) {
            var local112 = local110.slice(local109).match(/^#(?:DIV\/0!|N\/A!?|NAME[!?]|[A-Z]+!)/i);
            if (local112) {
              list108.push({
                type: "value",
                value: local112[0].toUpperCase()
              });
              local109 += local112[0].length;
            } else {
              var local113 = local110.slice(local109).match(/^'((?:[^']|'')*)'!\s*/) || local110.slice(local109).match(/^([A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*)!\s*/);
              if (local113) {
                list108.push({
                  type: "sheet",
                  value: local113[1].replace(/''/g, "'")
                });
                local109 += local113[0].length;
              } else {
                var local114 = local110.slice(local109).match(/^\$?[A-Za-z]{1,3}\$?\d+(?![A-Za-z0-9_.$\u0080-\uFFFF])/);
                if (local114) {
                  list108.push({
                    type: "reference",
                    value: local114[0]
                  });
                  local109 += local114[0].length;
                } else {
                  var local115 = local110.slice(local109).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?/);
                  if (local115) {
                    list108.push({
                      type: "value",
                      value: Number(local115[0])
                    });
                    local109 += local115[0].length;
                  } else {
                    var local116 = local110.slice(local109).match(/^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*/);
                    if (local116) {
                      list108.push({
                        type: "identifier",
                        value: local116[0]
                      });
                      local109 += local116[0].length;
                    } else {
                      var local117 = local110.slice(local109).match(/^(<=|>=|<>|=)/);
                      if (local117) {
                        list108.push({
                          type: "operator",
                          value: local117[0]
                        });
                        local109 += local117[0].length;
                      } else {
                        if (!"+-*/^(),:<>%&;".includes(local111)) throw new Error("unexpected character: ".concat(local111));
                        list108.push({
                          type: "operator",
                          value: ";" === local111 ? "," : local111
                        });
                        local109 += 1;
                      }
                    }
                  }
                }
              }
            }
          } else {
            var local118 = "";
            for (local109 += 1; local109 < local110.length;) if ("\"" !== local110[local109] || "\"" !== local110[local109 + 1]) {
              if ("\"" === local110[local109]) break;
              local118 += local110[local109];
              local109 += 1;
            } else {
              local118 += "\"";
              local109 += 2;
            }
            if ("\"" !== local110[local109]) throw new Error("unterminated string");
            local109 += 1;
            list108.push({
              type: "value",
              value: local118
            });
          }
        }
      }
      return list108.push({
        type: "eof",
        value: ""
      }), list108;
    }(param79),
    local81 = 0,
    handler82 = function () {
      return local80[local81];
    },
    handler83 = function (param131) {
      return handler82().value === param131 && (local81 += 1, true);
    },
    handler84 = function (param133) {
      if (!handler83(param133)) throw new Error("expected ".concat(param133));
    };
  function fn85(param135) {
    var local136 = handler82();
    if ("reference" !== local136.type) throw new Error("cell reference expected");
    local81 += 1;
    var local137 = fn17(local136.value);
    if (!local137) return {
      type: "literal",
      value: "#REF!"
    };
    if (!handler83(":")) return {
      type: "reference",
      reference: local137,
      sheet: param135
    };
    var local138 = param135;
    "sheet" === handler82().type && (local138 = handler82().value, local81 += 1);
    var local139 = handler82();
    if ("reference" !== local139.type) throw new Error("range end expected");
    local81 += 1;
    var local140 = fn17(local139.value);
    return local140 && (param135 || "").toLowerCase() === (local138 || "").toLowerCase() ? {
      type: "range",
      start: local137,
      end: local140,
      sheet: param135
    } : {
      type: "literal",
      value: "#REF!"
    };
  }
  function fn86() {
    if (handler83("+")) return {
      type: "unary",
      operator: "+",
      value: fn86()
    };
    if (handler83("-")) return {
      type: "unary",
      operator: "-",
      value: fn86()
    };
    for (var local147 = function () {
      if (handler83("(")) {
        var local149 = fn90();
        return handler84(")"), local149;
      }
      var local150 = handler82();
      if ("sheet" === local150.type) return local81 += 1, fn85(local150.value);
      if ("reference" === local150.type) return fn85();
      if ("value" === local150.type) return local81 += 1, {
        type: "literal",
        value: local150.value
      };
      if ("identifier" !== local150.type) throw new Error("value expected");
      if (local81 += 1, handler83("(")) {
        var list151 = [];
        if (!handler83(")")) {
          do {
            list151.push("," === handler82().value || ")" === handler82().value ? {
              type: "literal",
              value: void 0
            } : fn90());
          } while (handler83(","));
          handler84(")");
        }
        return {
          type: "function",
          name: local150.value.toUpperCase(),
          args: list151
        };
      }
      return "TRUE" === local150.value.toUpperCase() ? {
        type: "literal",
        value: true
      } : "FALSE" === local150.value.toUpperCase() ? {
        type: "literal",
        value: false
      } : "NULL" === local150.value.toUpperCase() ? {
        type: "literal",
        value: null
      } : {
        type: "name",
        value: local150.value
      };
    }(); handler83("%");) local147 = {
      type: "binary",
      operator: "/",
      left: local147,
      right: {
        type: "literal",
        value: 100
      }
    };
    return local147;
  }
  function fn87() {
    var local155 = fn86();
    return handler83("^") && (local155 = {
      type: "binary",
      operator: "^",
      left: local155,
      right: fn87()
    }), local155;
  }
  function fn88() {
    for (var local157 = fn87(); "*" === handler82().value || "/" === handler82().value;) {
      var local158 = handler82().value;
      local81 += 1;
      local157 = {
        type: "binary",
        operator: local158,
        left: local157,
        right: fn87()
      };
    }
    return local157;
  }
  function fn89() {
    for (var local161 = fn88(); "+" === handler82().value || "-" === handler82().value;) {
      var local162 = handler82().value;
      local81 += 1;
      local161 = {
        type: "binary",
        operator: local162,
        left: local161,
        right: fn88()
      };
    }
    return local161;
  }
  function fn90() {
    for (var local165 = fn91(); ["=", "<>", "<", ">", "<=", ">="].includes(handler82().value);) {
      var local166 = handler82().value;
      local81 += 1;
      local165 = {
        type: "binary",
        operator: local166,
        left: local165,
        right: fn91()
      };
    }
    return local165;
  }
  function fn91() {
    for (var local169 = fn89(); handler83("&");) local169 = {
      type: "binary",
      operator: "&",
      left: local169,
      right: fn89()
    };
    return local169;
  }
  var local92 = fn90();
  if ("eof" !== handler82().type) throw new Error("unexpected token");
  return local92;
}
function fn19(param171) {
  for (var list172 = [], list173 = [param171]; list173.length;) {
    var local174 = list173.pop();
    if (Array.isArray(local174)) {
      for (var local175 = local174.length - 1; local175 >= 0; local175 -= 1) list173.push(local174[local175]);
    } else list172.push(local174);
  }
  return list172;
}
function fn20(param181) {
  if (Array.isArray(param181)) return fn20(fn19(param181)[0]);
  if ("boolean" == typeof param181) return param181 ? 1 : 0;
  if (null == param181 || "" === param181) return 0;
  var local182 = Number(param181);
  return Number.isFinite(local182) ? local182 : NaN;
}
function fn21(param185) {
  return "number" != typeof param185 ? param185 : Number.isNaN(param185) ? "#VALUE!" : Number.isFinite(param185) ? Object.is(param185, -0) ? 0 : param185 : "#NUM!";
}
function fn22(param187, param188) {
  var local189 = String(param187).split("e"),
    local190 = module_12.a(local189, 2),
    local191 = local190[0],
    local192 = local190[1],
    local193 = void 0 === local192 ? "0" : local192;
  return Number("".concat(local191, "e").concat(Number(local193) + param188));
}
function fn23(param201, param202, param203) {
  var local204 = fn20(param201),
    local205 = Math.trunc(fn20(void 0 === param202 ? 0 : param202));
  if (!Number.isFinite(local204) || !Number.isFinite(local205)) return "#VALUE!";
  if (local205 > 308) return local204;
  if (local205 < -308) return 0;
  var local206 = fn22(Math.abs(local204), local205);
  if (!Number.isFinite(local206)) return local204;
  var local207 = "up" === param203 ? Math.ceil(local206) : "down" === param203 ? Math.floor(local206) : Math.round(local206);
  return fn21(Math.sign(local204) * fn22(local207, -local205));
}
function fn24(param215) {
  return fn19(param215).filter(function (param217) {
    return !fn15(param217) && "" !== param217 && null != param217;
  }).map(fn20).filter(function (param219) {
    return !Number.isNaN(param219);
  });
}
function fn25(param221, param222, param223) {
  var local224 = "string" == typeof param221 ? param221.toLowerCase() : param221,
    local225 = "string" == typeof param222 ? param222.toLowerCase() : param222;
  return "=" === param223 ? local224 === local225 : "<>" === param223 ? local224 !== local225 : "<" === param223 ? local224 < local225 : ">" === param223 ? local224 > local225 : "<=" === param223 ? local224 <= local225 : local224 >= local225;
}
function fn26(param231, param232) {
  var local233 = String(null == param232 ? "" : param232),
    local234 = /^(<>|<=|>=|=|<|>)(.*)$/.exec(local233),
    local235 = local234 ? local234[2] : local233,
    local236 = Number(param231),
    local237 = Number(local235),
    local238 = Number.isFinite(local236) && "" !== local235.trim() ? local236 : param231,
    local239 = Number.isFinite(local237) && "" !== local235.trim() ? local237 : local235;
  if ((!local234 || "=" === local234[1] || "<>" === local234[1]) && /[*?~]/.test(local235)) {
    var local240 = fn28(param231, local235);
    return local234 && "<>" === local234[1] ? !local240 : local240;
  }
  return fn25(local238, local239, local234 ? local234[1] : "=");
}
function fn27(param251) {
  if (null == param251 || "" === param251) return null;
  var local252 = "number" == typeof param251 ? new Date(new Date(1899, 11, 30).getTime() + 86400000 * param251) : new Date(param251);
  return Number.isNaN(local252.getTime()) ? null : local252;
}
function fn28(param255, param256) {
  for (var local257 = "", local258 = String(param256), local259 = 0; local259 < local258.length; local259 += 1) {
    var local260 = local258[local259];
    if ("~" === local260 && local259 + 1 < local258.length) local260 = local258[++local259];else {
      if ("*" === local260 || "?" === local260) {
        local257 += "*" === local260 ? ".*" : ".";
        continue;
      }
    }
    local257 += local260.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp("^".concat(local257, "$"), "i").test(String(param255));
}
function fn29(param267, param268) {
  var local269 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    local270 = fn19(param268);
  switch (param267) {
    case "TAG":
      return local269.getTag ? local269.getTag(param268[0], local269.formulaRow) : "#N/A!";
    case "TAGTIME":
      return local269.getTagTime ? local269.getTagTime(param268[0], local269.formulaRow) : "";
    case "SUM":
      return fn24(local270).reduce(function (param375, param376) {
        return param375 + param376;
      }, 0);
    case "AVG":
    case "AVERAGE":
      var local271 = fn24(local270);
      return local271.length ? local271.reduce(function (param379, param380) {
        return param379 + param380;
      }, 0) / local271.length : "#DIV/0!";
    case "MIN":
      var local272 = fn24(local270);
      return local272.length ? local272.reduce(function (param383, param384) {
        return Math.min(param383, param384);
      }, 1 / 0) : 0;
    case "MAX":
      var local273 = fn24(local270);
      return local273.length ? local273.reduce(function (param387, param388) {
        return Math.max(param387, param388);
      }, -1 / 0) : 0;
    case "COUNT":
      return local270.filter(function (param391) {
        return null != param391 && "" !== param391 && !fn15(param391) && !Number.isNaN(fn20(param391));
      }).length;
    case "COUNTA":
      return local270.filter(function (param393) {
        return null != param393 && "" !== param393;
      }).length;
    case "COUNTIF":
      return fn15(param268[1]) ? param268[1] : fn19(param268[0]).filter(function (param395) {
        return fn26(param395, param268[1]);
      }).length;
    case "SUMIF":
      var local274 = fn19(param268[0]),
        local275 = void 0 === param268[2] ? local274 : fn19(param268[2]);
      if (fn15(param268[1])) return param268[1];
      var local276 = local274.flatMap(function (param397, param398) {
        return fn26(param397, param268[1]) ? [local275[param398]] : [];
      });
      return local276.find(fn15) || fn24(local276).reduce(function (param401, param402) {
        return param401 + param402;
      }, 0);
    case "COUNTIFS":
      if (param268.length < 2 || param268.length % 2 != 0) return "#VALUE!";
      for (var list277 = [], local278 = 0; local278 + 1 < param268.length; local278 += 2) list277.push({
        range: fn19(param268[local278]),
        criteria: param268[local278 + 1]
      });
      if (list277.some(function (param405) {
        return fn15(param405.criteria);
      })) return list277.find(function (param407) {
        return fn15(param407.criteria);
      }).criteria;
      if (list277.some(function (param409) {
        return param409.range.length !== list277[0].range.length;
      })) return "#VALUE!";
      var local279 = list277.length ? Math.max.apply(Math, module_11.a(list277.map(function (param411) {
        return param411.range.length;
      }))) : 0;
      return Array.from({
        length: local279
      }, function (param413, param414) {
        return list277.every(function (param417) {
          return fn26(param417.range[param414], param417.criteria);
        });
      }).filter(Boolean).length;
    case "SUMIFS":
      if (param268.length < 3 || param268.length % 2 != 1) return "#VALUE!";
      for (var local280 = fn19(param268[0]), list281 = [], local282 = 1; local282 + 1 < param268.length; local282 += 2) list281.push({
        range: fn19(param268[local282]),
        criteria: param268[local282 + 1]
      });
      if (list281.some(function (param419) {
        return fn15(param419.criteria);
      })) return list281.find(function (param421) {
        return fn15(param421.criteria);
      }).criteria;
      if (list281.some(function (param423) {
        return param423.range.length !== local280.length;
      })) return "#VALUE!";
      var local283 = local280.filter(function (param425, param426) {
        return list281.every(function (param429) {
          return fn26(param429.range[param426], param429.criteria);
        });
      });
      return local283.find(fn15) || fn24(local283).reduce(function (param431, param432) {
        return param431 + param432;
      }, 0);
    case "AVERAGEIF":
      var local284 = fn19(param268[0]),
        local285 = void 0 === param268[2] ? local284 : fn19(param268[2]);
      if (fn15(param268[1])) return param268[1];
      var local286 = local284.flatMap(function (param435, param436) {
        return fn26(param435, param268[1]) ? [local285[param436]] : [];
      });
      if (local286.some(fn15)) return local286.find(fn15);
      var local287 = fn24(local286);
      return local287.length ? local287.reduce(function (param439, param440) {
        return param439 + param440;
      }, 0) / local287.length : "#DIV/0!";
    case "AVERAGEIFS":
      if (param268.length < 3 || param268.length % 2 != 1) return "#VALUE!";
      for (var local288 = fn19(param268[0]), list289 = [], local290 = 1; local290 + 1 < param268.length; local290 += 2) list289.push({
        range: fn19(param268[local290]),
        criteria: param268[local290 + 1]
      });
      if (list289.some(function (param443) {
        return fn15(param443.criteria);
      })) return list289.find(function (param445) {
        return fn15(param445.criteria);
      }).criteria;
      if (list289.some(function (param447) {
        return param447.range.length !== local288.length;
      })) return "#VALUE!";
      var local291 = local288.filter(function (param449, param450) {
        return list289.every(function (param453) {
          return fn26(param453.range[param450], param453.criteria);
        });
      });
      if (local291.some(fn15)) return local291.find(fn15);
      var local292 = fn24(local291);
      return local292.length ? local292.reduce(function (param455, param456) {
        return param455 + param456;
      }, 0) / local292.length : "#DIV/0!";
    case "AND":
      return fn19(param268).every(Boolean);
    case "OR":
      return fn19(param268).some(Boolean);
    case "NOT":
      return !param268[0];
    case "TRUE":
      return true;
    case "FALSE":
      return false;
    case "IFERROR":
      return fn15(param268[0]) ? param268[1] : param268[0];
    case "IFNA":
      return /^#N\/A!?$/i.test(param268[0]) ? param268[1] : param268[0];
    case "SWITCH":
      for (var local293 = param268[0], local294 = 1; local294 + 1 < param268.length; local294 += 2) if (fn25(local293, param268[local294], "=")) return param268[local294 + 1];
      return param268.length % 2 == 0 ? param268[param268.length - 1] : "#N/A!";
    case "ABS":
      return Math.abs(fn20(param268[0]));
    case "SIGN":
      return Math.sign(fn20(param268[0]));
    case "MOD":
      return fn20(param268[1]) === 0 ? "#DIV/0!" : fn20(param268[0]) - fn20(param268[1]) * Math.floor(fn20(param268[0]) / fn20(param268[1]));
    case "POWER":
      return Math.pow(fn20(param268[0]), fn20(param268[1]));
    case "SQRT":
      return fn20(param268[0]) < 0 ? "#NUM!" : Math.sqrt(fn20(param268[0]));
    case "PI":
      return Math.PI;
    case "INT":
      return Math.floor(fn20(param268[0]));
    case "CEILING":
    case "CEILING.MATH":
      var local295 = Math.abs(fn20(param268[1] || 1));
      return local295 ? Math.ceil(fn20(param268[0]) / local295) * local295 : 0;
    case "FLOOR":
    case "FLOOR.MATH":
      var local296 = Math.abs(fn20(param268[1] || 1));
      return local296 ? Math.floor(fn20(param268[0]) / local296) * local296 : 0;
    case "ROUND":
      return fn23(param268[0], param268[1], "nearest");
    case "ROUNDDOWN":
      return fn23(param268[0], param268[1], "down");
    case "ROUNDUP":
      return fn23(param268[0], param268[1], "up");
    case "CONCAT":
    case "CONCATENATE":
      return local270.map(function (param459) {
        return null == param459 ? "" : String(param459);
      }).join("");
    case "LEN":
      return String(null === param268[0] || void 0 === param268[0] ? "" : param268[0]).length;
    case "LEFT":
      return fn20(param268[1]) < 0 ? "#VALUE!" : String(void 0 === param268[0] || null === param268[0] ? "" : param268[0]).slice(0, void 0 === param268[1] ? 1 : fn20(param268[1]));
    case "RIGHT":
      var local297 = String(void 0 === param268[0] || null === param268[0] ? "" : param268[0]),
        local298 = void 0 === param268[1] ? 1 : fn20(param268[1]);
      return local298 < 0 ? "#VALUE!" : local297.slice(Math.max(local297.length - local298, 0));
    case "LOWER":
      return String(null === param268[0] || void 0 === param268[0] ? "" : param268[0]).toLowerCase();
    case "UPPER":
      return String(null === param268[0] || void 0 === param268[0] ? "" : param268[0]).toUpperCase();
    case "TRIM":
      return String(null === param268[0] || void 0 === param268[0] ? "" : param268[0]).trim().replace(/\s+/g, " ");
    case "YEAR":
      return fn27(param268[0]) ? fn27(param268[0]).getFullYear() : "#VALUE!";
    case "MONTH":
      return fn27(param268[0]) ? fn27(param268[0]).getMonth() + 1 : "#VALUE!";
    case "DAY":
      return fn27(param268[0]) ? fn27(param268[0]).getDate() : "#VALUE!";
    case "DATE":
      var instance299 = new Date(fn20(param268[0]), fn20(param268[1]) - 1, fn20(param268[2]));
      return Number.isNaN(instance299.getTime()) ? "#VALUE!" : instance299.toISOString();
    case "NOW":
      return new Date().toISOString();
    case "TODAY":
      var instance300 = new Date();
      return instance300.setHours(0, 0, 0, 0), instance300.toISOString();
    case "TEXT":
      var local301 = param268[0],
        local302 = String(param268[1] || "");
      if (fn27(local301) && /[ymdhHs]/i.test(local302)) {
        var local303 = fn27(local301);
        return local302.replace(/yyyy|yy|mm|m|dd|d|hh|h|ss|s/gi, function (param461, param462) {
          var local463 = param461[0].toLowerCase(),
            local464 = "m" === local463 && (/h[^ymd]*$/i.test(local302.slice(0, param462)) || /^[^ymdh]*s/i.test(local302.slice(param462 + param461.length))),
            local465 = "y" === local463 ? local303.getFullYear() : "m" === local463 ? local464 ? local303.getMinutes() : local303.getMonth() + 1 : "d" === local463 ? local303.getDate() : "h" === local463 ? local303.getHours() : local303.getSeconds();
          return "y" === local463 && param461.length === 2 ? String(local465).slice(-2) : String(local465).padStart(param461.length, "0");
        });
      }
      var local304 = /^(#,##)?0(?:\.([0#]+))?(%)?$/.exec(local302);
      if (local304 && Number.isFinite(fn20(local301))) {
        var local305 = local304[2] || "";
        return (fn20(local301) * (local304[3] ? 100 : 1)).toLocaleString("en-US", {
          useGrouping: Boolean(local304[1]),
          minimumFractionDigits: local305.replace(/#/g, "").length,
          maximumFractionDigits: local305.length
        }) + (local304[3] || "");
      }
      return String(null == local301 ? "" : local301);
    case "VALUE":
      return fn20(param268[0]);
    case "ISNUMBER":
      return "number" == typeof param268[0] && Number.isFinite(param268[0]);
    case "ISTEXT":
      return "string" == typeof param268[0] && !fn15(param268[0]);
    case "ISBLANK":
      return null === param268[0] || void 0 === param268[0] || "" === param268[0];
    case "ISERROR":
      return fn15(param268[0]);
    case "ISNA":
      return /^#N\/A!?$/i.test(param268[0]);
    case "NA":
      return "#N/A!";
    case "MATCH":
      var local306 = param268[0],
        local307 = fn19(param268[1]),
        local308 = void 0 === param268[2] ? 1 : fn20(param268[2]),
        local309 = -1;
      if (local308 === 0) local309 = local307.findIndex(function (param471) {
        return "string" == typeof local306 ? fn28(param471, local306) : fn25(param471, local306, "=");
      });else {
        if (local308 !== 1 && -1 !== local308) return "#N/A!";
        local307.forEach(function (param473, param474) {
          fn25(param473, local306, local308 === 1 ? "<=" : ">=") && (local309 = param474);
        });
      }
      return local309 < 0 ? "#N/A!" : local309 + 1;
    case "INDEX":
      var local310 = Array.isArray(param268[0]) ? param268[0] : [[param268[0]]],
        local311 = local310.some(Array.isArray) ? local310 : local310.map(function (param477) {
          return [param477];
        }),
        local312 = Math.trunc(fn20(param268[1])) - 1,
        local313 = void 0 === param268[2] ? 0 : Math.trunc(fn20(param268[2])) - 1;
      return local311.length === 1 && void 0 === param268[2] && (local313 = local312, local312 = 0), local312 >= 0 && local312 < local311.length && local313 >= 0 && local313 < local311[local312].length ? local311[local312][local313] : "#REF!";
    case "VLOOKUP":
      var local314 = param268[0],
        local315 = Array.isArray(param268[1]) ? param268[1] : [],
        local316 = Math.floor(fn20(param268[2])) - 1,
        local317 = void 0 !== param268[3] && fn20(param268[3]) === 0,
        local318 = local315.filter(function (param479) {
          return Array.isArray(param479);
        }),
        local319 = local317 ? local318.find(function (param481) {
          return "string" == typeof local314 ? fn28(param481[0], local314) : fn25(param481[0], local314, "=");
        }) : local318.filter(function (param483) {
          return fn25(param483[0], local314, "<=");
        }).pop();
      return local316 < 0 ? "#VALUE!" : local318.length && local316 >= local318[0].length ? "#REF!" : local319 ? local319[local316] : "#N/A!";
    case "FIRST":
      return void 0 === local270[0] ? "" : local270[0];
    case "LAST":
      return void 0 === local270[local270.length - 1] ? "" : local270[local270.length - 1];
    case "DELTA":
      var local320 = fn24(local270);
      return local320.length ? local320[local320.length - 1] - local320[0] : "";
    default:
      return "#NAME!";
  }
}
function fn30(param485, param486) {
  if (!param485) return false;
  if ("literal" === param485.type) return param485.value;
  if ("name" === param485.type) return param486.getName ? param486.getName(param485.value) : "#NAME!";
  if ("reference" === param485.type) return param486.getCell(param485.reference.row, param485.reference.column, param485.sheet);
  if ("range" === param485.type) return param486.getRange(param485.start, param485.end, param485.sheet);
  if ("unary" === param485.type) {
    var local487 = fn30(param485.value, param486);
    return fn15(local487) ? local487 : fn21("-" === param485.operator ? -fn20(local487) : fn20(local487));
  }
  if ("function" === param485.type) {
    if ("IF" === param485.name) {
      var local488 = fn30(param485.args[0], param486);
      return fn15(local488) ? local488 : fn30(local488 ? param485.args[1] : param485.args[2], param486);
    }
    if ("IFERROR" === param485.name || "IFNA" === param485.name) {
      var local489 = fn30(param485.args[0], param486);
      return ("IFERROR" === param485.name ? fn15(local489) : /^#N\/A!?$/i.test(local489)) ? fn30(param485.args[1], param486) : local489;
    }
    if ("SWITCH" === param485.name) {
      var local490 = fn30(param485.args[0], param486);
      if (fn15(local490)) return local490;
      for (var local491 = 1; local491 + 1 < param485.args.length; local491 += 2) {
        var local492 = fn30(param485.args[local491], param486);
        if (fn15(local492)) return local492;
        if (fn25(local490, local492, "=")) return fn30(param485.args[local491 + 1], param486);
      }
      return param485.args.length % 2 == 0 ? fn30(param485.args[param485.args.length - 1], param486) : "#N/A!";
    }
    if ("TAG" === param485.name || "TAGTIME" === param485.name) {
      var local493 = param485.args.map(function (param511) {
        return "name" === param511.type ? param511.value : fn30(param511, param486);
      });
      return fn19(local493).find(fn15) || fn21(fn29(param485.name, local493, param486));
    }
    var local494 = param485.args.map(function (param513) {
      return fn30(param513, param486);
    });
    if (!["ISERROR", "ISNA", "ISNUMBER", "ISTEXT", "ISBLANK", "COUNT", "COUNTA", "COUNTIF", "COUNTIFS", "SUMIF", "SUMIFS", "AVERAGEIF", "AVERAGEIFS", "INDEX"].includes(param485.name)) {
      var local495 = fn19(local494).find(fn15);
      if (local495) return local495;
    }
    return fn21(fn29(param485.name, local494, param486));
  }
  var local496 = fn30(param485.left, param486),
    local497 = fn30(param485.right, param486);
  return fn15(local496) ? local496 : fn15(local497) ? local497 : ["=", "<>", "<", ">", "<=", ">="].includes(param485.operator) ? fn25(local496, local497, param485.operator) : "&" === param485.operator ? "".concat(null == local496 ? "" : local496).concat(null == local497 ? "" : local497) : "+" === param485.operator ? fn21(fn20(local496) + fn20(local497)) : "-" === param485.operator ? fn21(fn20(local496) - fn20(local497)) : "*" === param485.operator ? fn21(fn20(local496) * fn20(local497)) : "/" === param485.operator ? fn20(local497) === 0 ? "#DIV/0!" : fn21(fn20(local496) / fn20(local497)) : fn21(Math.pow(fn20(local496), fn20(local497)));
}
function fn31(param515) {
  var local516 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  try {
    return fn21(fn30(fn18(param515), module_10.a(module_10.a({}, local516), {}, {
      getCell: local516.getCell || function (param519, param520, param521) {
        return param521 ? "#REF!" : "";
      },
      getRange: local516.getRange || function (param525, param526, param527) {
        var list528 = [];
        if ((Math.abs(param526.row - param525.row) + 1) * (Math.abs(param526.column - param525.column) + 1) > 1000000) return "#NUM!";
        for (var local529 = Math.min(param525.row, param526.row); local529 <= Math.max(param525.row, param526.row); local529 += 1) {
          for (var list530 = [], local531 = Math.min(param525.column, param526.column); local531 <= Math.max(param525.column, param526.column); local531 += 1) list530.push(local516.getCell ? local516.getCell(local529, local531, param527) : param527 ? "#REF!" : "");
          list528.push(list530);
        }
        return list528;
      }
    })));
  } catch (local539) {
    return "#ERROR!";
  }
}
function fn32(param541, param542) {
  return Object.prototype.hasOwnProperty.call(param541 || {}, param542);
}
function fn33(param545, param546) {
  var local547 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
  return Array.from(new Set(["modelDataUuid", "dataUuid", "tagUuid", "tagId", "pointUuid", "dataName", "tagName"].concat(module_11.a(Array.isArray(local547) ? local547 : [])))).some(function (param551) {
    return fn32(param545, param551) && String(param545[param551]) === String(param546);
  });
}
function fn34(param553, param554, param555, param556, param557) {
  var local558 = Array.isArray(param553) ? param553 : [],
    local559 = local558[Math.min(Math.max(Number(param555) - param556, 0), Math.max(local558.length - 1, 0))] || local558[0] || {};
  return null == param554 || "" === param554 || "string" != typeof param554 || fn32(local559, param554) || fn33(local559, param554, param557) ? local559 : local558.find(function (param567) {
    return fn33(param567, param554, param557);
  }) || null;
}
function fn35(param569) {
  var local570 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
    local571 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  return {
    getTag: function (param575, param576) {
      var local577 = fn34(param569, param575, param576, local570, local571.identityFields);
      return local577 ? function (param581, param582) {
        if (!param581) return "";
        if (param582 && "string" == typeof param582 && fn32(param581, param582)) return param581[param582];
        for (var local583 = 0, list584 = ["dataValue", "value", "currentValue", "realValue", "aggregateValue"]; local583 < list584.length; local583++) {
          var local585 = list584[local583];
          if (fn32(param581, local585)) return param581[local585];
        }
        var local586 = Object.keys(param581 || {}).find(function (param593) {
          return !param593.startsWith("_") && Number.isFinite(Number(param581[param593]));
        });
        return local586 ? param581[local586] : "";
      }(local577, param575) : "#N/A!";
    },
    getTagTime: function (param595, param596) {
      var local597 = fn34(param569, param595, param596, local570, local571.identityFields);
      return local597 ? function (param601, param602) {
        if (!param601) return "";
        if (param602 && "string" == typeof param602 && /time|date/i.test(param602) && fn32(param601, param602)) return param601[param602];
        for (var local603 = 0, list604 = ["recordTime", "updateTime", "happenTime", "time", "timestamp"]; local603 < list604.length; local603++) {
          var local605 = list604[local603];
          if (fn32(param601, local605)) return param601[local605];
        }
        return "";
      }(local597, param595) : "#N/A!";
    }
  };
}
function fn36(param611) {
  var local612 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    local613 = param611 && param611.sheets || {},
    instance614 = new Map(),
    instance615 = new Set(),
    instance616 = new Map();
  Object.keys(local613).forEach(function (param625) {
    instance616.set(String(param625).toLowerCase(), param625);
    local613[param625] && local613[param625].name && instance616.set(String(local613[param625].name).toLowerCase(), param625);
  });
  var handler617 = function (param627, param628, param629) {
    var local630 = local613[param627];
    if (!local630 || param628 < 0 || param629 < 0 || param628 > 1048575 || param629 > 16383) return "#REF!";
    var local631 = JSON.stringify([param627, param628, param629]);
    if (instance614.has(local631)) return instance614.get(local631);
    if (instance615.has(local631)) return "#REF!";
    instance615.add(local631);
    var local632,
      local633 = local630.cellData && local630.cellData[param628] ? local630.cellData[param628][param629] : null,
      local634 = (local632 = local633) ? Object.prototype.hasOwnProperty.call(local632, "v") ? local632.v : local632.p && local632.p.body && "string" == typeof local632.p.body.dataStream ? local632.p.body.dataStream.replace(/\r\n$/, "") : "" : "",
      handler635 = function (param647) {
        return void 0 === param647 ? param627 : instance616.get(String(param647).toLowerCase());
      },
      handler636 = function (param649, param650, param651) {
        return handler617(handler635(param651), param649, param650);
      };
    return local633 && local633.f && (local634 = fn31(local633.f, module_10.a(module_10.a({}, local612), {}, {
      formulaRow: param628,
      formulaSheet: param627,
      getCell: handler636,
      getRange: function (param655, param656, param657) {
        if ((Math.abs(param656.row - param655.row) + 1) * (Math.abs(param656.column - param655.column) + 1) > 1000000) return "#NUM!";
        if (!local613[handler635(param657)]) return "#REF!";
        for (var list658 = [], local659 = Math.min(param655.row, param656.row); local659 <= Math.max(param655.row, param656.row); local659 += 1) {
          for (var list660 = [], local661 = Math.min(param655.column, param656.column); local661 <= Math.max(param655.column, param656.column); local661 += 1) list660.push(handler636(local659, local661, param657));
          list658.push(list660);
        }
        return list658;
      }
    }))), instance615.delete(local631), instance614.set(local631, local634), local634;
  };
  return Object.keys(local613).forEach(function (param669) {
    var local670 = local613[param669];
    local670 && Object.keys(local670.cellData || {}).forEach(function (param673) {
      Object.keys(local670.cellData[param673] || {}).forEach(function (param675) {
        var local676 = local670.cellData[param673][param675];
        local676 && local676.f && (local676.v = handler617(param669, Number(param673), Number(param675)));
      });
    });
  }), param611;
}
export { fn31 as b };
export { fn35 as a };
export { fn36 as c };
