// Recovered webpack module 8cea from chunk-113db975.
// Extracted shared module 8cea

var instance1982 = new Set(["ABS", "AND", "AVG", "AVERAGE", "AVERAGEIF", "AVERAGEIFS", "CEILING", "CEILING.MATH", "CONCAT", "CONCATENATE", "COUNT", "COUNTA", "COUNTIF", "COUNTIFS", "DATE", "DAY", "DELTA", "FALSE", "FIRST", "FLOOR", "FLOOR.MATH", "IF", "IFERROR", "IFNA", "INDEX", "INT", "ISBLANK", "ISERROR", "ISNA", "ISNUMBER", "ISTEXT", "LAST", "LEFT", "LEN", "LOWER", "MATCH", "MAX", "MIN", "MOD", "MONTH", "NA", "NOT", "NOW", "NULL", "OR", "PI", "POWER", "RIGHT", "ROUND", "ROUNDDOWN", "ROUNDUP", "SIGN", "SQRT", "SUM", "SUMIF", "SUMIFS", "SWITCH", "TAG", "TAGTIME", "TEXT", "TODAY", "TRIM", "TRUE", "UPPER", "VALUE", "VLOOKUP", "YEAR"]);
function fn1983(param2011, param2012) {
  var local2013 = Number(param2011);
  return Number.isFinite(local2013) ? local2013 : param2012;
}
function fn1984(param2017) {
  for (var local2018 = "", local2019 = fn1983(param2017, -1) + 1; local2019 > 0;) {
    var local2020 = (local2019 - 1) % 26;
    local2018 = String.fromCharCode(65 + local2020) + local2018;
    local2019 = Math.floor((local2019 - 1) / 26);
  }
  return local2018;
}
function fn1985(param2025) {
  return /^\$?[A-Z]{1,3}\$?\d+$/i.test(String(param2025 || ""));
}
function fn1986(param2027) {
  var local2028 = String(param2027 || "");
  return /^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_\u0080-\uFFFF]*$/.test(local2028) && !fn1985(local2028) && !instance1982.has(local2028.toUpperCase());
}
function fn1987(param2031) {
  var local2032 = String(param2031 || "").replace(/[^A-Za-z0-9_\u0080-\uFFFF]/g, "_").replace(/^_+/, "") || "value";
  return "field_".concat(local2032);
}
function fn1988(param2035) {
  var instance2036 = new Map();
  return (param2035 && param2035.fields || []).forEach(function (param2039) {
    var local2040 = function (param2047) {
        return param2047 && (param2047.field || param2047.name || param2047.key);
      }(param2039),
      local2041 = fn1983(param2039 && param2039.column, -1);
    if (local2040 && !(local2041 < 0)) {
      var record2042 = {
        field: String(local2040),
        column: local2041,
        name: fn1986(local2040) ? String(local2040) : fn1987(local2040)
      };
      instance2036.set(record2042.field, record2042);
      instance2036.set(record2042.field.toLowerCase(), record2042);
      instance2036.set(record2042.name, record2042);
      instance2036.set(record2042.name.toLowerCase(), record2042);
    }
  }), instance2036;
}
function fn1989(param2049, param2050) {
  return param2049.get(param2050) || param2049.get(String(param2050).toLowerCase());
}
function fn1990(param2053, param2054) {
  var local2055 = Math.max(fn1983(param2054, 0), 0);
  return "".concat(fn1984(param2053.column)).concat(local2055 + 1);
}
function fn1991(param2059, param2060) {
  var local2061 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  return "string" == typeof param2059 && param2059 ? function (param2065, param2066, param2067, param2068) {
    for (var local2069 = "", local2070 = 0; local2070 < param2065.length;) {
      var local2071 = param2065[local2070];
      if ("\"" !== local2071 && "'" !== local2071) {
        var local2072 = param2065.slice(local2070).match(/^\{\{\s*([^{}]+?)\s*\}\}/);
        if (local2072) {
          var local2073 = fn1989(param2066, local2072[1].trim());
          local2069 += local2073 ? fn1990(local2073, param2067) : local2072[0];
          local2070 += local2072[0].length;
        } else {
          if (/[A-Za-z_\u0080-\uFFFF]/.test(local2071)) {
            var local2074 = param2065.slice(local2070).match(/^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*/),
              local2075 = local2074 ? local2074[0] : local2071,
              local2076 = fn1989(param2066, local2075),
              local2077 = param2065.slice(local2070 + local2075.length).trimStart(),
              local2078 = param2065.slice(0, local2070).trimEnd();
            !param2068 || !local2076 || fn1985(local2075) || instance1982.has(local2075.toUpperCase()) || local2077.startsWith("(") || local2077.startsWith("!") || local2078.endsWith("!") || local2078.endsWith("$") ? local2069 += local2075 : local2069 += fn1990(local2076, param2067);
            local2070 += local2075.length;
          } else {
            local2069 += local2071;
            local2070 += 1;
          }
        }
      } else {
        for (var local2079 = local2071, local2080 = local2070++; local2070 < param2065.length;) if (param2065[local2070++] === local2079) {
          if (param2065[local2070] !== local2079) break;
          local2070 += 1;
        }
        local2069 += param2065.slice(local2080, local2070);
      }
    }
    return local2069;
  }(param2059, fn1988(param2060), fn1983(local2061.row, fn1983(param2060 && param2060.detailRow, 0)), false !== local2061.replaceNames) : param2059;
}
function fn1992(param2097, param2098) {
  var local2099 = fn1983(param2098, param2097);
  return local2099 >= param2097 ? local2099 : param2097;
}
function fn1993(param2103, param2104) {
  var local2105 = Math.max(fn1983(param2104 && param2104.detailRow, 2), 0);
  return Object.keys(param2103 && param2103.sheets || {}).forEach(function (param2109) {
    var local2110 = param2103.sheets[param2109];
    Object.keys(local2110 && local2110.cellData || {}).forEach(function (param2113) {
      var local2114 = fn1983(param2113, -1);
      local2114 < 0 || Object.keys(local2110.cellData[local2114] || {}).forEach(function (param2117) {
        var local2118 = local2110.cellData[local2114][param2117];
        if (local2118) {
          var local2119 = "string" == typeof local2118.f ? local2118.f : "string" == typeof local2118.v && local2118.v.trim().startsWith("=") ? local2118.v : "";
          if (local2119) {
            var local2120 = fn1991(local2119, param2104, {
              row: fn1992(local2105, local2114)
            });
            local2120 === local2119 && local2118.f || (local2118.f = local2120, (!local2118.v || local2118.v === local2119 || "string" == typeof local2118.v && local2118.v.trim().startsWith("=")) && delete local2118.v);
          }
        }
      });
    });
  }), param2103;
}
function fn1994(param2125, param2126) {
  if (param2125 && param2126 && Array.isArray(param2126.fields)) {
    var local2127 = "function" == typeof param2125.getActiveSheet ? param2125.getActiveSheet() : null;
    if (local2127) {
      var local2128 = Math.max(fn1983(param2126.detailRow, 2), 0),
        local2129 = "function" == typeof local2127.getSheetName ? local2127.getSheetName() : "报表",
        local2130 = fn1988(param2126),
        instance2131 = new Set();
      local2130.forEach(function (param2139) {
        instance2131.has(param2139.name.toLowerCase()) || (instance2131.add(param2139.name.toLowerCase()), function (param2141, param2142, param2143) {
          if (param2141 && param2142 && param2143) try {
            var local2144 = "function" == typeof param2141.getDefinedName ? param2141.getDefinedName(param2142) : null;
            if (!local2144) return void ("function" == typeof param2141.insertDefinedName && param2141.insertDefinedName(param2142, param2143));
            var local2145 = "function" == typeof local2144.getFormulaOrRefString ? local2144.getFormulaOrRefString() : "";
            if (local2145 === param2143 || local2145 === "=".concat(param2143)) return;
            "function" == typeof local2144.toBuilder && "function" == typeof param2141.updateDefinedNameBuilder && param2141.updateDefinedNameBuilder(local2144.toBuilder().setName(param2142).setRef(param2143).build());
          } catch (local2151) {}
        }(param2125, param2139.name, function (param2153, param2154, param2155) {
          var local2156 = String(param2153 || "报表").replace(/'/g, "''");
          return "'".concat(local2156, "'!$").concat(fn1984(param2154.column), "$").concat(param2155 + 1);
        }(local2129, param2139, local2128)));
      });
    }
  }
}
export { fn1991 as c };
export { fn1993 as a };
export { fn1994 as b };
