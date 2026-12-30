// Recovered webpack module 2e97 from chunk-113db975.
// Extracted shared module 2e97
import * as module_1682 from "@/constants/modules/5530";
import * as module_1683 from "@/utils/modules/2909";
import * as module_1684 from "@/constants/modules/313e";
var record1685 = {
    width: 560,
    height: 300
  },
  record1686 = {
    line: "折线图",
    bar: "柱状图",
    pie: "饼图",
    scatter: "散点图"
  };
function fn1687(param1721) {
  return param1721 ? JSON.parse(JSON.stringify(param1721)) : param1721;
}
function fn1688(param1723, param1724) {
  var local1725 = Number(param1723);
  return Number.isFinite(local1725) ? local1725 : param1724;
}
function fn1689(param1729) {
  if (null == param1729 || "" === param1729 || "boolean" == typeof param1729) return null;
  var local1730 = Number(param1729);
  return Number.isFinite(local1730) ? local1730 : null;
}
function fn1690(param1733, param1734) {
  var local1735 = (param1734 || []).find(function (param1739) {
    return param1739 && param1739.name === param1733;
  });
  return local1735 ? local1735.label || local1735.name : param1733;
}
function fn1691(param1741) {
  return Array.isArray(param1741) ? param1741.filter(Boolean) : [];
}
function fn1692(param1743, param1744) {
  return param1743.map(function (param1747, param1748) {
    var local1749 = param1744 ? param1747[param1744] : void 0;
    return function (param1753) {
      return null == param1753 ? "" : String(param1753);
    }(null == local1749 || "" === local1749 ? param1747._groupKey || param1748 + 1 : local1749);
  });
}
function fn1693(param1755, param1756, param1757) {
  var local1758 = Array.isArray(param1755.valueFields) ? param1755.valueFields.filter(Boolean) : [];
  if (local1758.length) return local1758;
  var local1759 = (param1757 || []).find(function (param1767) {
    return param1767 && param1756.some(function (param1769) {
      return null !== fn1689(param1769[param1767.name]);
    });
  });
  if (local1759) return [local1759.name];
  var local1760 = module_1683.a(new Set(param1756.flatMap(function (param1771) {
    return Object.keys(param1771);
  }))).find(function (param1773) {
    return !param1773.startsWith("_") && param1756.some(function (param1775) {
      return null !== fn1689(param1775[param1773]);
    });
  });
  return local1760 ? [local1760] : [];
}
function fn1694(param1777, param1778, param1779) {
  return fn1693(param1777, param1778, param1779).map(function (param1783) {
    return {
      name: fn1690(param1783, param1779),
      type: "bar" === param1777.type ? "bar" : "scatter" === param1777.type ? "scatter" : "line",
      smooth: "line" === param1777.type,
      showSymbol: "scatter" === param1777.type,
      label: param1777.showLabels ? {
        show: true
      } : void 0,
      data: param1778.map(function (param1785) {
        return fn1689(param1785[param1783]);
      })
    };
  });
}
function fn1695() {
  var local1787 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    local1788 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    local1789 = fn1691(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []),
    local1790 = fn1692(local1789, local1787.categoryField || "recordTime"),
    local1791 = fn1693(local1787, local1789, local1788),
    record1792 = {
      animation: false,
      title: {
        text: local1787.title || "".concat(record1686[local1787.type] || "图表"),
        left: "center",
        top: 8,
        textStyle: {
          fontSize: 14,
          fontWeight: 600
        }
      },
      grid: {
        left: 48,
        right: 20,
        top: 48,
        bottom: 42,
        containLabel: true
      },
      tooltip: {
        trigger: "pie" === local1787.type ? "item" : "axis"
      },
      legend: local1791.length > 1 ? {
        type: "scroll",
        bottom: 4
      } : void 0,
      graphic: local1789.length ? void 0 : {
        type: "text",
        left: "center",
        top: "middle",
        style: {
          text: "暂无数据",
          fill: "#8c8c8c",
          fontSize: 14
        }
      }
    };
  if ("pie" === local1787.type) {
    var local1793 = local1791[0];
    return module_1682.a(module_1682.a({}, record1792), {}, {
      series: [{
        type: "pie",
        radius: ["35%", "68%"],
        center: ["50%", "55%"],
        data: local1789.map(function (param1801, param1802) {
          return {
            name: local1790[param1802],
            value: fn1689(param1801[local1793])
          };
        }).filter(function (param1805) {
          return null !== param1805.value;
        }),
        label: {
          show: false !== local1787.showLabels,
          formatter: "{b}: {c}"
        }
      }]
    });
  }
  return module_1682.a(module_1682.a({}, record1792), {}, {
    xAxis: {
      type: "category",
      data: local1790,
      axisLabel: {
        hideOverlap: true
      }
    },
    yAxis: {
      type: "value"
    },
    series: fn1694(local1787, local1789, local1788)
  });
}
function fn1696(param1807, param1808) {
  var local1809 = ["line", "bar", "pie", "scatter"].includes(param1807 && param1807.type) ? param1807.type : "line",
    local1810 = param1807 && param1807.anchor ? param1807.anchor : {};
  return module_1682.a(module_1682.a({}, fn1687(param1807 || {})), {}, {
    id: param1807 && param1807.id ? param1807.id : "chart-".concat(Date.now(), "-").concat(param1808),
    type: local1809,
    title: param1807 && param1807.title ? param1807.title : "".concat(record1686[local1809], " ").concat(param1808 + 1),
    categoryField: param1807 && param1807.categoryField ? param1807.categoryField : "recordTime",
    valueFields: Array.isArray(param1807 && param1807.valueFields) ? param1807.valueFields : [],
    showLabels: Boolean(param1807 && param1807.showLabels),
    anchor: {
      row: Math.max(fn1688(local1810.row, 4), 0),
      column: Math.max(fn1688(local1810.column, 0), 0),
      rowSpan: Math.max(fn1688(local1810.rowSpan, 10), 1),
      columnSpan: Math.max(fn1688(local1810.columnSpan, 5), 1),
      freeform: Boolean(local1810.freeform),
      left: fn1688(local1810.left, 16),
      top: fn1688(local1810.top, 16),
      width: Math.max(fn1688(local1810.width, record1685.width), 160),
      height: Math.max(fn1688(local1810.height, record1685.height), 120)
    }
  });
}
function fn1697(param1815, param1816, param1817) {
  var local1818 = param1815 && param1815.anchor ? param1815.anchor : {};
  if (local1818.freeform) return "function" == typeof param1816.getFreeformRect ? param1816.getFreeformRect(local1818) : {
    left: fn1688(local1818.left, 16),
    top: fn1688(local1818.top, 16),
    width: Math.max(fn1688(local1818.width, record1685.width), 160),
    height: Math.max(fn1688(local1818.height, record1685.height), 120)
  };
  if ("function" == typeof param1816.getAnchorRect) try {
    var local1819 = param1816.getAnchorRect(param1815.anchor);
    if (local1819 && Number.isFinite(Number(local1819.left)) && Number.isFinite(Number(local1819.top))) return {
      left: Number(local1819.left),
      top: Number(local1819.top),
      width: Math.max(Number(local1819.width) || 0, 160),
      height: Math.max(Number(local1819.height) || 0, 120)
    };
  } catch (local1827) {}
  var local1820 = param1815.anchor || {};
  return {
    left: fn1688(local1820.left, 16),
    top: fn1688(local1820.top, 16),
    width: fn1688(local1820.width, record1685.width),
    height: fn1688(local1820.height, record1685.height)
  };
}
function fn1698(param1829, param1830) {
  param1829.rect && ["left", "top", "width", "height"].every(function (param1833) {
    return param1829.rect[param1833] === param1830[param1833];
  }) || (param1829.rect = module_1682.a({}, param1830), param1829.element.style.left = "".concat(param1830.left, "px"), param1829.element.style.top = "".concat(param1830.top, "px"), param1829.element.style.width = "".concat(param1830.width, "px"), param1829.element.style.height = "".concat(param1830.height, "px"), param1829.instance.resize({
    width: Math.max(Number(param1830.width) || record1685.width, 160),
    height: Math.max(Number(param1830.height) || record1685.height, 120)
  }));
}
function fn1699(param1835) {
  var local1836 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    local1837 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    local1838 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
  if (!param1835 || "undefined" == typeof document) return {
    update: function () {},
    resize: function () {},
    getImages: function () {
      return [];
    },
    destroy: function () {}
  };
  var local1839 = param1835.style.position;
  local1839 && "static" !== local1839 || (param1835.style.position = "relative");
  var local1840 = document.createElement("div");
  local1840.className = "report-chart-overlay-layer";
  local1840.style.position = "absolute";
  local1840.style.inset = "0";
  local1840.style.zIndex = "100000";
  local1840.style.overflow = "visible";
  local1840.style.pointerEvents = "none";
  param1835.appendChild(local1840);
  var list1841 = [],
    list1842 = [],
    list1843 = [],
    list1844 = [],
    local1845 = null,
    local1846 = null,
    local1847 = "",
    local1848 = false,
    local1849 = null,
    handler1850 = function () {
      local1848 || local1840.parentNode || param1835.appendChild(local1840);
    },
    handler1851 = function () {
      local1848 || (handler1850(), list1841.forEach(function (param1883) {
        fn1698(param1883, fn1697(param1883.chart, local1838));
      }));
    },
    handler1852 = function (param1885) {
      if (local1838.editable && param1885.interaction) {
        var handler1886 = function (param1889, param1890) {
          local1846 && local1846();
          param1889.preventDefault();
          param1889.stopPropagation();
          var local1891 = param1889.clientX,
            local1892 = param1889.clientY,
            record1893 = {
              left: parseFloat(param1885.element.style.left) || 0,
              top: parseFloat(param1885.element.style.top) || 0,
              width: parseFloat(param1885.element.style.width) || record1685.width,
              height: parseFloat(param1885.element.style.height) || record1685.height
            },
            handler1894 = function (param1903) {
              var local1904 = param1903.clientX - local1891,
                local1905 = param1903.clientY - local1892,
                local1906 = "move" === param1890 ? module_1682.a(module_1682.a({}, record1893), {}, {
                  left: record1893.left + local1904,
                  top: record1893.top + local1905
                }) : module_1682.a(module_1682.a({}, record1893), {}, {
                  width: Math.max(240, record1893.width + local1904),
                  height: Math.max(160, record1893.height + local1905)
                });
              !function (param1911, param1912) {
                var local1913 = module_1682.a(module_1682.a({}, param1911.chart), {}, {
                    anchor: module_1682.a(module_1682.a({}, param1911.chart.anchor || {}), {}, {
                      freeform: true,
                      left: param1912.left,
                      top: param1912.top,
                      width: param1912.width,
                      height: param1912.height
                    })
                  }),
                  local1914 = "function" == typeof local1838.onChange ? local1838.onChange(fn1687(local1913), param1912) : local1913;
                param1911.chart = fn1696(local1914 || local1913, 0);
                fn1698(param1911, param1912);
              }(param1885, local1906);
            },
            handler1895 = function () {
              document.removeEventListener("pointermove", handler1894);
              document.removeEventListener("pointerup", handler1895);
              document.removeEventListener("pointercancel", handler1895);
              local1846 === handler1895 && (local1846 = null);
            };
          document.addEventListener("pointermove", handler1894);
          document.addEventListener("pointerup", handler1895, {
            once: true
          });
          document.addEventListener("pointercancel", handler1895, {
            once: true
          });
          local1846 = handler1895;
        };
        param1885.element.addEventListener("pointerdown", function (param1919) {
          param1919.target !== param1885.interaction.resizeHandle && param1919.target !== param1885.interaction.deleteButton && handler1886(param1919, "move");
        });
        param1885.interaction.resizeHandle.addEventListener("pointerdown", function (param1921) {
          return handler1886(param1921, "resize");
        });
      }
    },
    handler1853 = function () {
      local1846 && (local1846(), local1846 = null);
      list1841.forEach(function (param1923) {
        return param1923.instance.dispose();
      });
      list1841 = [];
      local1840.innerHTML = "";
    },
    handler1854 = function (param1925) {
      local1847 = param1925 || "";
      local1838.editable && list1841.forEach(function (param1927) {
        param1927.element.style.border = param1927.chart.id === local1847 ? "2px solid #1677ff" : "1px solid #d9dfe8";
      });
    },
    handler1855 = function () {
      var local1929 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        local1930 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        local1931 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      local1848 || (handler1850(), list1842 = (Array.isArray(local1929) ? local1929 : []).map(fn1696), list1843 = fn1691(local1930), list1844 = Array.isArray(local1931) ? local1931 : [], handler1853(), list1841 = list1842.map(function (param1935) {
        return function (param1937, param1938, param1939, param1940, param1941, param1942, param1943, param1944, param1945) {
          var local1946 = document.createElement("div");
          local1946.className = "report-chart-overlay-item";
          local1946.dataset.chartId = param1938.id;
          local1946.style.position = "absolute";
          local1946.style.boxSizing = "border-box";
          local1946.style.left = "".concat(param1941.left, "px");
          local1946.style.top = "".concat(param1941.top, "px");
          local1946.style.width = "".concat(param1941.width, "px");
          local1946.style.height = "".concat(param1941.height, "px");
          local1946.style.overflow = "hidden";
          param1942 && (local1946.style.background = "#fff", local1946.style.border = param1945 ? "2px solid #1677ff" : "1px solid #d9dfe8", local1946.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)");
          param1937.appendChild(local1946);
          var local1947 = module_1684.init(local1946, null, {
            width: Math.max(Number(param1941.width) || record1685.width, 160),
            height: Math.max(Number(param1941.height) || record1685.height, 120)
          });
          local1947.setOption(fn1695(param1938, param1939, param1940), true);
          var record1948 = {
            chart: param1938,
            element: local1946,
            instance: local1947
          };
          if (param1942) {
            local1946.style.pointerEvents = "auto";
            local1946.style.cursor = "default";
            var local1949 = document.createElement("div");
            local1949.style.position = "absolute";
            local1949.style.zIndex = "2";
            local1949.style.top = "0";
            local1949.style.left = "0";
            local1949.style.right = "0";
            local1949.style.height = "28px";
            local1949.style.display = "flex";
            local1949.style.alignItems = "center";
            local1949.style.padding = "0 8px";
            local1949.style.boxSizing = "border-box";
            local1949.style.background = "rgba(255, 255, 255, 0.94)";
            local1949.style.borderBottom = "1px solid #e6eaf0";
            local1949.style.color = "#52606d";
            local1949.style.fontSize = "12px";
            local1949.style.cursor = "move";
            local1949.style.userSelect = "none";
            local1949.textContent = param1938.title || "图表";
            local1946.appendChild(local1949);
            var local1950 = document.createElement("button");
            local1950.type = "button";
            local1950.title = "删除图表";
            local1950.textContent = "×";
            local1950.style.position = "absolute";
            local1950.style.zIndex = "4";
            local1950.style.top = "3px";
            local1950.style.right = "5px";
            local1950.style.width = "22px";
            local1950.style.height = "22px";
            local1950.style.padding = "0";
            local1950.style.border = "0";
            local1950.style.borderRadius = "3px";
            local1950.style.background = "transparent";
            local1950.style.color = "#8c8c8c";
            local1950.style.fontSize = "18px";
            local1950.style.lineHeight = "20px";
            local1950.style.cursor = "pointer";
            local1950.style.userSelect = "none";
            local1950.addEventListener("mouseenter", function () {
              local1950.style.color = "#ff4d4f";
              local1950.style.background = "#fff1f0";
            });
            local1950.addEventListener("mouseleave", function () {
              local1950.style.color = "#8c8c8c";
              local1950.style.background = "transparent";
            });
            local1950.addEventListener("pointerdown", function (param1967) {
              param1967.preventDefault();
              param1967.stopPropagation();
              "function" == typeof param1943 && param1943(record1948.chart);
            });
            local1946.appendChild(local1950);
            var local1951 = document.createElement("div");
            local1951.style.position = "absolute";
            local1951.style.zIndex = "3";
            local1951.style.right = "1px";
            local1951.style.bottom = "1px";
            local1951.style.width = "16px";
            local1951.style.height = "16px";
            local1951.style.background = "linear-gradient(135deg, transparent 48%, #1677ff 49%, #1677ff 58%, transparent 59%), linear-gradient(135deg, transparent 63%, #1677ff 64%, #1677ff 73%, transparent 74%)";
            local1951.style.cursor = "nwse-resize";
            local1951.style.userSelect = "none";
            local1946.appendChild(local1951);
            record1948.interaction = {
              toolbar: local1949,
              resizeHandle: local1951,
              deleteButton: local1950
            };
          }
          return local1946.addEventListener("pointerdown", function () {
            param1942 && "function" == typeof param1944 && param1944(record1948.chart);
          }, true), record1948;
        }(local1840, param1935, list1843, list1844, fn1697(param1935, local1838), local1838.editable, local1838.onRemove, function (param1969) {
          local1847 = param1969.id;
          handler1854(local1847);
          "function" == typeof local1838.onSelect && local1838.onSelect(fn1687(param1969));
        }, local1847 === param1935.id);
      }), list1841.forEach(handler1852), handler1851(), "undefined" != typeof window && "function" == typeof window.requestAnimationFrame && (null !== local1849 && window.cancelAnimationFrame(local1849), local1849 = window.requestAnimationFrame(function () {
        local1849 = null;
        handler1851();
      })), handler1854(local1847));
    },
    handler1856 = function () {
      handler1851();
    },
    handler1857 = function () {
      "undefined" != typeof window && "function" == typeof window.requestAnimationFrame ? null === local1849 && (local1849 = window.requestAnimationFrame(function () {
        local1849 = null;
        handler1851();
      })) : handler1851();
    };
  window.addEventListener("resize", handler1856);
  param1835.addEventListener("scroll", handler1857, true);
  var local1858 = local1838.observeContainer || param1835;
  return "undefined" != typeof MutationObserver && local1858 && (local1845 = new MutationObserver(function () {
    list1841.length && !local1840.parentNode && param1835.appendChild(local1840);
    list1841.length && handler1851();
  })).observe(local1858, {
    childList: true,
    subtree: true
  }), handler1855(local1836, local1837, local1838.fields), {
    update: handler1855,
    resize: handler1851,
    select: function (param1971) {
      handler1854(param1971);
      var local1972 = list1841.find(function (param1975) {
        return param1975.chart.id === param1971;
      });
      local1972 && "function" == typeof local1838.onSelect && local1838.onSelect(fn1687(local1972.chart));
    },
    clearSelection: function () {
      handler1854("");
      "function" == typeof local1838.onSelect && local1838.onSelect(null);
    },
    getImages: function () {
      return handler1850(), list1841.map(function (param1977) {
        return {
          chart: fn1687(param1977.chart),
          sheetId: param1977.chart && param1977.chart.sheetId ? param1977.chart.sheetId : "",
          dataUrl: param1977.instance.getDataURL({
            type: "png",
            pixelRatio: 2,
            backgroundColor: "#fff"
          })
        };
      });
    },
    destroy: function () {
      local1848 || (local1848 = true, null !== local1849 && window.cancelAnimationFrame(local1849), window.removeEventListener("resize", handler1856), param1835.removeEventListener("scroll", handler1857, true), local1845 && local1845.disconnect(), handler1853(), local1840.remove(), local1839 && "static" !== local1839 || (param1835.style.position = local1839));
    }
  };
}
export { fn1695 as a };
export { fn1699 as b };
