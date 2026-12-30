// Recovered webpack module ce9d from chunk-113db975.
// Extracted shared module ce9d
import * as module_2540 from "@/utils/modules/2909";
var local2541 = /^\{\{\s*([A-Za-z_$][\w$.]*)\s*\}\}$/,
  local2542 = /^([A-Za-z_$][\w$]*?)(\d+)$/;
function fn2543(param2557) {
  if (null == param2557 || "" === param2557) return null;
  if (param2557 instanceof Date) return param2557.getHours();
  var local2558 = String(param2557).trim(),
    local2559 = local2558.match(/(?:^|[\sT])(\d{1,2}):\d{2}/);
  if (local2559) {
    var local2560 = Number(local2559[1]);
    return local2560 >= 0 && local2560 <= 23 ? local2560 : null;
  }
  if (/^\d{10,13}$/.test(local2558)) {
    var local2561 = Number(local2558),
      instance2562 = new Date(local2558.length > 10 ? local2561 : 1000 * local2561);
    return Number.isNaN(instance2562.getTime()) ? null : instance2562.getHours();
  }
  return null;
}
function fn2544(param2569, param2570) {
  var local2571 = param2569 && param2569.workbook && param2569.workbook.sheets ? param2569.workbook.sheets[(param2569.workbook.sheetOrder || [])[0]] || Object.values(param2569.workbook.sheets)[0] : null,
    local2572 = local2571 && local2571.cellData && local2571.cellData[param2570] || {},
    list2573 = [],
    list2574 = [];
  if (Object.keys(local2572).sort(function (param2593, param2594) {
    return Number(param2593) - Number(param2594);
  }).forEach(function (param2597) {
    var local2598,
      local2599 = (local2598 = local2572[param2597], local2598 ? "string" == typeof local2598.v ? local2598.v : "string" != typeof local2598.f || local2598.f.startsWith("=") ? "" : local2598.f : "").trim().match(local2541);
    if (local2599) {
      var local2600 = local2599[1],
        local2601 = local2600.match(local2542);
      local2601 ? list2573.push({
        key: local2600,
        hour: Number(local2601[2]),
        column: Number(param2597)
      }) : list2574.push({
        key: local2600,
        column: Number(param2597)
      });
    }
  }), list2573.length < 2 || !list2574.length) return null;
  var local2575 = list2573[0].key.replace(/\d+$/, "");
  if (!/^h(our)?$|^t$/i.test(local2575)) return null;
  if (!list2573.every(function (param2607) {
    return param2607.key === "".concat(local2575).concat(param2607.hour);
  })) return null;
  var local2576 = param2569 && param2569.datasetOptions || {},
    local2577 = Array.isArray(param2569 && param2569.datasetFields) ? param2569.datasetFields : [],
    local2578 = String(local2576.matrixTimeField || "").trim() || (local2577.find(function (param2609) {
      return "time" === String(param2609.type || "").toLowerCase();
    }) || {}).name || "recordTime",
    local2579 = String(local2576.aggregateField || "").trim() || (local2577.find(function (param2611) {
      return /value|num|val/i.test(String(param2611.name || ""));
    }) || {}).name || "dataValue",
    local2580 = String(local2576.aggregate || "avg").toLowerCase();
  return {
    buckets: list2573.sort(function (param2613, param2614) {
      return param2613.hour - param2614.hour;
    }),
    dimensions: list2574,
    hourField: local2578,
    valueField: local2579,
    aggregate: local2580
  };
}
function fn2545(param2617, param2618) {
  if (!(Array.isArray(param2617) && param2617.length && param2618 && param2618.buckets.length)) return null;
  var local2619 = param2618.buckets[0].key;
  if (param2617[0] && void 0 !== param2617[0][local2619]) return null;
  var instance2620 = new Map();
  return param2617.forEach(function (param2625) {
    if (param2625) {
      var local2626 = fn2543(param2625[param2618.hourField]);
      if (null !== local2626) {
        var local2627 = param2618.buckets.find(function (param2639) {
          return param2639.hour === local2626;
        });
        if (local2627) {
          var local2628 = param2618.dimensions.map(function (param2641) {
              return String(void 0 === param2625[param2641.key] ? "" : param2625[param2641.key]);
            }).join(""),
            local2629 = instance2620.get(local2628);
          local2629 || (local2629 = {
            values: {}
          }, param2618.dimensions.forEach(function (param2643) {
            local2629[param2643.key] = param2625[param2643.key];
          }), instance2620.set(local2628, local2629));
          var local2630 = local2629.values[local2627.key] || (local2629.values[local2627.key] = []),
            local2631 = Number(param2625[param2618.valueField]);
          Number.isFinite(local2631) && local2630.push(local2631);
        }
      }
    }
  }), instance2620.size ? Array.from(instance2620.values()).map(function (param2645) {
    var record2646 = {};
    return param2618.dimensions.forEach(function (param2649) {
      record2646[param2649.key] = param2645[param2649.key];
    }), param2618.buckets.forEach(function (param2651) {
      var local2652 = function (param2655, param2656) {
        if (!param2655.length) return null;
        switch (param2656) {
          case "sum":
            return param2655.reduce(function (param2659, param2660) {
              return param2659 + param2660;
            }, 0);
          case "max":
            return Math.max.apply(Math, module_2540.a(param2655));
          case "min":
            return Math.min.apply(Math, module_2540.a(param2655));
          case "count":
            return param2655.length;
          case "first":
            return param2655[0];
          case "last":
            return param2655[param2655.length - 1];
          default:
            return param2655.reduce(function (param2663, param2664) {
              return param2663 + param2664;
            }, 0) / param2655.length;
        }
      }(param2645.values[param2651.key] || [], param2618.aggregate);
      record2646[param2651.key] = null === local2652 ? "" : Math.round(10000 * local2652) / 10000;
    }), record2646;
  }) : null;
}
function fn2546(param2667) {
  var local2668 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (!Array.isArray(param2667) || !param2667.length) return null;
  var local2669 = local2668.hourField || "recordTime",
    local2670 = local2668.keyPrefix || "h",
    local2671 = local2668.labelPrefix || "",
    local2672 = void 0 === local2668.labelSuffix ? "h" : local2668.labelSuffix,
    local2673 = Number(local2668.width) || 64,
    instance2674 = new Set();
  if (param2667.forEach(function (param2693) {
    var local2694 = fn2543(param2693 && param2693[local2669]);
    null !== local2694 && instance2674.add(local2694);
  }), instance2674.size < 2) return null;
  var local2675 = Array.from(instance2674).sort(function (param2697, param2698) {
      return param2697 - param2698;
    }),
    local2676 = local2675[0],
    local2677 = local2675[local2675.length - 1];
  if (local2677 - local2676 + 1 > 48) return null;
  for (var list2678 = [], local2679 = local2676; local2679 <= local2677; local2679 += 1) list2678.push({
    key: "".concat(local2670).concat(local2679),
    label: "".concat(local2671).concat(local2679).concat(local2672),
    width: local2673,
    empty: !instance2674.has(local2679)
  });
  return {
    buckets: list2678,
    from: local2676,
    to: local2677,
    hours: local2675.length
  };
}
export { fn2544 as b };
export { fn2545 as c };
export { fn2546 as a };
