// Recovered webpack module 2a66 from chunk-113db975.
// Extracted shared module 2a66
import * as module_1532 from "@/utils/modules/3835";
import * as module_1533 from "@/utils/modules/2909";
import * as module_1534 from "@/utils/modules/53ca";
function fn1535(param1553) {
  return param1553 ? JSON.parse(JSON.stringify(param1553)) : param1553;
}
function fn1536(param1555, param1556) {
  if (param1555 && param1556) {
    if (Object.prototype.hasOwnProperty.call(param1555, param1556)) return param1555[param1556];
    var local1557 = Object.keys(param1555).find(function (param1561) {
      return param1561.toLowerCase() === String(param1556).toLowerCase();
    });
    return local1557 ? param1555[local1557] : void 0;
  }
}
function fn1537(param1563) {
  if (null == param1563 || "boolean" == typeof param1563 || "string" == typeof param1563 && !param1563.trim() || "object" === module_1534.a(param1563)) return null;
  var local1564 = Number(param1563);
  return Number.isFinite(local1564) ? local1564 : null;
}
function fn1538(param1567, param1568) {
  return fn1536(param1567, param1568.externalTimeColumn) || fn1536(param1567, "recordTime") || fn1536(param1567, "happenTime") || "";
}
function fn1539(param1571, param1572) {
  var instance1573 = new Date(param1571);
  if (Number.isNaN(instance1573.getTime())) return String(param1571 || "");
  "day" === param1572 && instance1573.setHours(0, 0, 0, 0);
  "hour" === param1572 && instance1573.setMinutes(0, 0, 0);
  var handler1574 = function (param1581) {
      return String(param1581).padStart(2, "0");
    },
    local1575 = "".concat(instance1573.getFullYear(), "-").concat(handler1574(instance1573.getMonth() + 1), "-").concat(handler1574(instance1573.getDate()));
  return "day" === param1572 ? local1575 : "".concat(local1575, " ").concat(handler1574(instance1573.getHours()), ":00:00");
}
function fn1540(param1583) {
  var local1584 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    local1585 = Array.isArray(param1583) ? param1583.filter(Boolean) : [],
    local1586 = local1584.groupBy || "none",
    local1587 = local1584.aggregate || "none",
    local1588 = local1584.aggregateField || "dataValue";
  if ("none" === local1587) return local1585.map(fn1535);
  var instance1589 = new Map();
  return local1585.forEach(function (param1597) {
    var local1598 = "none" === local1586 ? "全部" : function (param1601, param1602, param1603) {
      var local1604 = param1603.externalDeviceColumn || "deviceUuid",
        local1605 = param1603.externalDataColumn || "modelDataUuid";
      switch (param1602) {
        case "device":
          return fn1536(param1601, local1604) || fn1536(param1601, "deviceName") || "未分组设备";
        case "data":
          return fn1536(param1601, local1605) || fn1536(param1601, "modelDataUuid") || fn1536(param1601, "dataName") || "未分组数据";
        case "hour":
        case "day":
          return JSON.stringify([fn1536(param1601, local1604) || "", fn1536(param1601, local1605) || "", fn1539(fn1538(param1601, param1603), param1602) || "未分组时间"]);
        default:
          return String(param1601 && void 0 !== param1601._row ? param1601._row : "");
      }
    }(param1597, local1586, local1584);
    instance1589.has(local1598) || instance1589.set(local1598, []);
    instance1589.get(local1598).push(param1597);
  }), Array.from(instance1589.entries()).map(function (param1611, param1612) {
    var local1613 = module_1532.a(param1611, 2),
      local1614 = local1613[0],
      local1615 = local1613[1],
      local1616 = local1615[0] || {},
      record1617 = {};
    if (record1617._row = param1612, record1617._groupKey = local1614, record1617._groupCount = local1615.length, "none" === local1586) record1617.dataName = "合计";else {
      if ("hour" === local1586 || "day" === local1586) {
        var local1618 = JSON.parse(local1614),
          local1619 = module_1532.a(local1618, 3),
          local1620 = local1619[0],
          local1621 = local1619[1],
          local1622 = local1619[2];
        record1617.deviceUuid = local1620;
        record1617.modelDataUuid = local1621;
        record1617.deviceName = fn1536(local1616, "deviceName");
        record1617.dataName = fn1536(local1616, "dataName");
        record1617.recordTime = local1622;
        record1617.happenTime = local1622;
        local1584.externalDeviceColumn && (record1617[local1584.externalDeviceColumn] = local1620);
        local1584.externalDataColumn && (record1617[local1584.externalDataColumn] = local1621);
        local1584.externalTimeColumn && (record1617[local1584.externalTimeColumn] = local1622);
      } else "device" === local1586 ? (record1617.deviceUuid = fn1536(local1616, local1584.externalDeviceColumn) || fn1536(local1616, "deviceUuid") || local1614, record1617.deviceName = fn1536(local1616, "deviceName") || local1614, record1617.dataName = fn1536(local1616, "dataName") || "", record1617._groupKey = "".concat(record1617.deviceName).concat(record1617.dataName ? " / ".concat(record1617.dataName) : ""), local1584.externalDeviceColumn && (record1617[local1584.externalDeviceColumn] = fn1536(local1616, local1584.externalDeviceColumn) || local1614)) : "data" === local1586 && (record1617.modelDataUuid = fn1536(local1616, local1584.externalDataColumn) || fn1536(local1616, "modelDataUuid"), record1617.dataName = fn1536(local1616, "dataName") || local1614, local1584.externalDataColumn && (record1617[local1584.externalDataColumn] = fn1536(local1616, local1584.externalDataColumn) || local1614));
    }
    var instance1623 = new Set(local1615.map(function (param1639) {
      return fn1536(param1639, "dataUnit");
    }).filter(Boolean));
    if (instance1623.size === 1 && (record1617.dataUnit = Array.from(instance1623)[0]), "none" !== local1587) {
      var local1624 = function (param1641, param1642, param1643, param1644) {
        ["first", "last", "delta"].includes(param1643) && (param1641 = param1641.slice().sort(function (param1651, param1652) {
          var local1653 = new Date(fn1538(param1651, param1644)).getTime(),
            local1654 = new Date(fn1538(param1652, param1644)).getTime();
          return Number.isFinite(local1653) && Number.isFinite(local1654) ? local1653 - local1654 : 0;
        }));
        var local1645 = param1641.map(function (param1659) {
          return fn1536(param1659, param1642);
        }).filter(function (param1661) {
          return null != param1661 && "" !== param1661;
        }).map(fn1537).filter(function (param1663) {
          return null !== param1663;
        });
        return local1645.length ? "count" === param1643 ? param1641.length : "sum" === param1643 ? local1645.reduce(function (param1665, param1666) {
          return param1665 + param1666;
        }, 0) : "min" === param1643 ? Math.min.apply(Math, module_1533.a(local1645)) : "max" === param1643 ? Math.max.apply(Math, module_1533.a(local1645)) : "avg" === param1643 ? local1645.reduce(function (param1669, param1670) {
          return param1669 + param1670;
        }, 0) / local1645.length : "first" === param1643 ? local1645[0] : "last" === param1643 ? local1645[local1645.length - 1] : "delta" === param1643 ? local1645[local1645.length - 1] - local1645[0] : local1645[0] : "count" === param1643 ? param1641.length : "";
      }(local1615, local1588, local1587, local1584);
      record1617[local1588] = local1624;
      record1617.aggregateValue = local1624;
      record1617.aggregateMethod = local1587;
    }
    return record1617;
  });
}
export { fn1540 as a };
