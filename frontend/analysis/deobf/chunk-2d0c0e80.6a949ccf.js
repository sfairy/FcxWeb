(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-2d0c0e80"], {
  "447a": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3.d(arg_2, "createReportEditor", function () {
      return v_45;
    }), arg_3.d(arg_2, "createReportPreview", function () {
      return v_46;
    });
    var v_4 = arg_3("c7eb"),
      v_5 = arg_3("53ca"),
      v_6 = arg_3("1da1"),
      v_7 = arg_3("5530"),
      v_8 = arg_3("ade3"),
      v_9 = (arg_3("d9e2"), arg_3("99af"), arg_3("4de4"), arg_3("7db0"), arg_3("c740"), arg_3("a630"), arg_3("d81d"), arg_3("14d9"), arg_3("13d5"), arg_3("4e82"), arg_3("a434"), arg_3("b0c0"), arg_3("e9c4"), arg_3("a9e3"), arg_3("f00c"), arg_3("8ba4"), arg_3("b64b"), arg_3("d3b7"), arg_3("ac1f"), arg_3("00b4"), arg_3("3ca3"), arg_3("466d"), arg_3("5319"), arg_3("498a"), arg_3("18a5"), arg_3("cc71"), arg_3("c5d0"), arg_3("0643"), arg_3("2382"), arg_3("fffc"), arg_3("4e3e"), arg_3("a573"), arg_3("9d4a"), arg_3("9a9a"), arg_3("159b"), arg_3("cc1e")),
      v_10 = arg_3("96e1"),
      v_11 = arg_3("702b"),
      v_12 = (arg_3("6634"), arg_3("18df")),
      v_13 = arg_3("2e97"),
      v_14 = {
        width: 320,
        height: 180
      };
    function v_15(arg_95) {
      return arg_95 ? JSON.parse(JSON.stringify(arg_95)) : arg_95;
    }
    function v_16(arg_97, arg_98) {
      var v_99 = Number(arg_97);
      return Number.isFinite(v_99) ? v_99 : arg_98;
    }
    function v_17(arg_103, arg_104) {
      var v_105 = arg_103.anchor || {};
      if (v_105.freeform) return "function" == typeof arg_104.getFreeformRect ? arg_104.getFreeformRect(v_105) : {
        left: v_16(v_105.left, 16),
        top: v_16(v_105.top, 16),
        width: Math.max(v_16(v_105.width, v_14.width), 80),
        height: Math.max(v_16(v_105.height, v_14.height), 80)
      };
      if ("function" == typeof arg_104.getAnchorRect) {
        var v_106 = arg_104.getAnchorRect(v_105);
        if (v_106) return {
          left: v_16(v_106.left, 16),
          top: v_16(v_106.top, 16),
          width: Math.max(v_16(v_106.width, v_14.width), 80),
          height: Math.max(v_16(v_106.height, v_14.height), 80)
        };
      }
      return {
        left: v_16(v_105.left, 16),
        top: v_16(v_105.top, 16),
        width: Math.max(v_16(v_105.width, v_14.width), 80),
        height: Math.max(v_16(v_105.height, v_14.height), 80)
      };
    }
    function v_18(arg_111, arg_112) {
      arg_111.rect && ["left", "top", "width", "height"].every(function (arg_115) {
        return arg_111.rect[arg_115] === arg_112[arg_115];
      }) || (arg_111.rect = Object(v_7.a)({}, arg_112), arg_111.element.style.left = "".concat(arg_112.left, "px"), arg_111.element.style.top = "".concat(arg_112.top, "px"), arg_111.element.style.width = "".concat(arg_112.width, "px"), arg_111.element.style.height = "".concat(arg_112.height, "px"));
    }
    function v_19(arg_117) {
      var v_118 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        v_119 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if (!arg_117 || "undefined" == typeof document) return {
        update: function () {},
        resize: function () {},
        destroy: function () {}
      };
      var v_120 = arg_117.style.position;
      v_120 && "static" !== v_120 || (arg_117.style.position = "relative");
      var v_121 = document.createElement("div");
      v_121.className = "report-image-overlay-layer", v_121.style.position = "absolute", v_121.style.inset = "0", v_121.style.zIndex = "100001", v_121.style.overflow = "visible", v_121.style.pointerEvents = "none", arg_117.appendChild(v_121);
      var v_122 = [],
        v_123 = null,
        v_124 = null,
        v_125 = !1,
        v_126 = null,
        v_127 = function (arg_149, arg_150, arg_151) {
          v_123 && v_123(), arg_149.preventDefault(), arg_149.stopPropagation();
          var v_152 = arg_149.clientX,
            v_153 = arg_149.clientY,
            v_154 = {
              left: parseFloat(arg_150.element.style.left) || 0,
              top: parseFloat(arg_150.element.style.top) || 0,
              width: parseFloat(arg_150.element.style.width) || v_14.width,
              height: parseFloat(arg_150.element.style.height) || v_14.height
            },
            v_155 = function (arg_165) {
              var v_166 = arg_165.clientX - v_152,
                v_167 = arg_165.clientY - v_153,
                v_168 = "move" === arg_151 ? Object(v_7.a)(Object(v_7.a)({}, v_154), {}, {
                  left: v_154.left + v_166,
                  top: v_154.top + v_167
                }) : Object(v_7.a)(Object(v_7.a)({}, v_154), {}, {
                  width: Math.max(80, v_154.width + v_166),
                  height: Math.max(80, v_154.height + v_167)
                });
              !function (arg_173, arg_174) {
                var v_175 = Object(v_7.a)(Object(v_7.a)({}, arg_173.image), {}, {
                  anchor: Object(v_7.a)(Object(v_7.a)({}, arg_173.image.anchor), {}, {
                    freeform: !0,
                    left: arg_174.left,
                    top: arg_174.top,
                    width: arg_174.width,
                    height: arg_174.height
                  })
                });
                arg_173.image = "function" == typeof v_119.onChange && v_119.onChange(v_15(v_175), arg_174) || v_175, v_18(arg_173, arg_174);
              }(arg_150, v_168);
            },
            v_156 = function () {
              document.removeEventListener("pointermove", v_155), document.removeEventListener("pointerup", v_156), document.removeEventListener("pointercancel", v_156), v_123 === v_156 && (v_123 = null);
            };
          document.addEventListener("pointermove", v_155), document.addEventListener("pointerup", v_156, {
            once: !0
          }), document.addEventListener("pointercancel", v_156, {
            once: !0
          }), v_123 = v_156;
        },
        v_128 = function () {
          v_123 && v_123(), v_122 = [], v_121.innerHTML = "";
        },
        v_129 = function () {
          v_125 || (v_121.parentNode || arg_117.appendChild(v_121), v_122.forEach(function (arg_179) {
            return v_18(arg_179, v_17(arg_179.image, v_119));
          }));
        },
        v_130 = function (arg_181) {
          v_125 || (v_128(), v_122 = (Array.isArray(arg_181) ? arg_181 : []).filter(function (arg_183) {
            return arg_183 && arg_183.dataUrl;
          }).map(function (arg_185, arg_186) {
            return function (arg_189, arg_190) {
              var v_191 = arg_189 && arg_189.anchor ? arg_189.anchor : {};
              return Object(v_7.a)(Object(v_7.a)({}, v_15(arg_189 || {})), {}, {
                id: arg_189 && arg_189.id ? arg_189.id : "image-".concat(Date.now(), "-").concat(arg_190),
                dataUrl: arg_189 && arg_189.dataUrl ? arg_189.dataUrl : "",
                name: arg_189 && arg_189.name ? arg_189.name : "图片 ".concat(arg_190 + 1),
                anchor: {
                  row: Math.max(v_16(v_191.row, 4), 0),
                  column: Math.max(v_16(v_191.column, 0), 0),
                  rowSpan: Math.max(v_16(v_191.rowSpan, 6), 1),
                  columnSpan: Math.max(v_16(v_191.columnSpan, 4), 1),
                  freeform: Boolean(v_191.freeform),
                  left: v_16(v_191.left, 16),
                  top: v_16(v_191.top, 16),
                  width: Math.max(v_16(v_191.width, v_14.width), 80),
                  height: Math.max(v_16(v_191.height, v_14.height), 80)
                }
              });
            }(arg_185, arg_186);
          }).map(function (arg_195) {
            return function (arg_197, arg_198, arg_199, arg_200, arg_201) {
              var v_202 = document.createElement("div");
              v_202.className = "report-image-overlay-item", v_202.dataset.imageId = arg_198.id, v_202.style.position = "absolute", v_202.style.boxSizing = "border-box", v_202.style.left = "".concat(arg_199.left, "px"), v_202.style.top = "".concat(arg_199.top, "px"), v_202.style.width = "".concat(arg_199.width, "px"), v_202.style.height = "".concat(arg_199.height, "px"), v_202.style.overflow = "hidden", arg_200 && (v_202.style.background = "#fff", v_202.style.border = "1px solid #bcc8d0", v_202.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)");
              var v_203 = document.createElement("img");
              v_203.src = arg_198.dataUrl, v_203.alt = arg_198.name || "报表图片", v_203.draggable = !1, v_203.style.display = "block", v_203.style.width = "100%", v_203.style.height = "100%", v_203.style.objectFit = "contain", v_202.appendChild(v_203);
              var v_204 = {
                image: arg_198,
                element: v_202
              };
              if (arg_200) {
                v_202.style.pointerEvents = "auto";
                var v_205 = document.createElement("div");
                v_205.textContent = arg_198.name || "图片", v_205.style.position = "absolute", v_205.style.zIndex = "2", v_205.style.top = "0", v_205.style.left = "0", v_205.style.right = "0", v_205.style.height = "25px", v_205.style.padding = "0 28px 0 7px", v_205.style.boxSizing = "border-box", v_205.style.overflow = "hidden", v_205.style.background = "rgba(255, 255, 255, 0.92)", v_205.style.borderBottom = "1px solid #e6eaf0", v_205.style.color = "#52606d", v_205.style.fontSize = "11px", v_205.style.lineHeight = "25px", v_205.style.cursor = "move", v_205.style.userSelect = "none", v_202.appendChild(v_205);
                var v_206 = document.createElement("button");
                v_206.type = "button", v_206.title = "删除图片", v_206.textContent = "×", v_206.style.position = "absolute", v_206.style.zIndex = "4", v_206.style.top = "1px", v_206.style.right = "3px", v_206.style.width = "21px", v_206.style.height = "21px", v_206.style.padding = "0", v_206.style.border = "0", v_206.style.background = "transparent", v_206.style.color = "#8c8c8c", v_206.style.fontSize = "17px", v_206.style.cursor = "pointer", v_206.addEventListener("pointerdown", function (arg_219) {
                  arg_219.preventDefault(), arg_219.stopPropagation(), arg_201.onRemove && arg_201.onRemove(v_204.image);
                }), v_202.appendChild(v_206);
                var v_207 = document.createElement("div");
                v_207.style.position = "absolute", v_207.style.zIndex = "3", v_207.style.right = "1px", v_207.style.bottom = "1px", v_207.style.width = "15px", v_207.style.height = "15px", v_207.style.background = "linear-gradient(135deg, transparent 48%, #1677ff 49%, #1677ff 58%, transparent 59%), linear-gradient(135deg, transparent 63%, #1677ff 64%, #1677ff 73%, transparent 74%)", v_207.style.cursor = "nwse-resize", v_207.style.userSelect = "none", v_202.appendChild(v_207), v_204.interaction = {
                  toolbar: v_205,
                  resizeHandle: v_207,
                  removeButton: v_206
                };
              }
              return v_202.addEventListener("pointerdown", function (arg_221) {
                arg_201.onSelect && arg_201.onSelect(v_204.image), arg_200 && arg_221.target !== v_204.interaction.removeButton && arg_221.target !== v_204.interaction.resizeHandle && arg_201.beginMove(arg_221, v_204);
              }), arg_200 && v_204.interaction.resizeHandle.addEventListener("pointerdown", function (arg_223) {
                return arg_201.beginResize(arg_223, v_204);
              }), arg_197.appendChild(v_202), v_204;
            }(v_121, arg_195, v_17(arg_195, v_119), v_119.editable, {
              beginMove: function (arg_225, arg_226) {
                return v_127(arg_225, arg_226, "move");
              },
              beginResize: function (arg_229, arg_230) {
                return v_127(arg_229, arg_230, "resize");
              },
              onSelect: v_119.onSelect,
              onRemove: function (arg_233) {
                v_119.onRemove && v_119.onRemove(arg_233);
              }
            });
          }), v_129());
        },
        v_131 = function () {
          null === v_126 && (v_126 = window.requestAnimationFrame(function () {
            v_126 = null, v_129();
          }));
        };
      window.addEventListener("resize", v_131), arg_117.addEventListener("scroll", v_131, !0);
      var v_132 = v_119.observeContainer || arg_117;
      return "undefined" != typeof MutationObserver && (v_124 = new MutationObserver(v_129)).observe(v_132, {
        childList: !0,
        subtree: !0
      }), v_130(v_118), {
        update: v_130,
        resize: v_129,
        destroy: function () {
          v_125 || (v_125 = !0, null !== v_126 && window.cancelAnimationFrame(v_126), window.removeEventListener("resize", v_131), arg_117.removeEventListener("scroll", v_131, !0), v_124 && v_124.disconnect(), v_128(), v_121.remove(), v_120 && "static" !== v_120 || (arg_117.style.position = v_120));
        }
      };
    }
    var v_20 = arg_3("1f00"),
      v_21 = arg_3("8cea"),
      v_22 = arg_3("dd2d"),
      v_23 = "1.0.2",
      v_24 = "report";
    function v_25(arg_235) {
      return arg_235 ? JSON.parse(JSON.stringify(arg_235)) : arg_235;
    }
    function v_26(arg_237) {
      if ("string" != typeof arg_237 || !/^[A-Za-z]{1,3}$/.test(arg_237)) return -1;
      for (var v_238 = arg_237.toUpperCase(), v_239 = 0, v_240 = 0; v_240 < v_238.length; v_240++) v_239 = 26 * v_239 + (v_238.charCodeAt(v_240) - 64);
      return v_239 - 1;
    }
    function v_27(arg_245) {
      if ("string" != typeof arg_245) return null;
      var v_246 = arg_245.trim().toUpperCase().match(/^\$?([A-Z]{1,3})\$?(\d{1,7})$/);
      if (!v_246) return null;
      var v_247 = v_26(v_246[1]),
        v_248 = Number(v_246[2]) - 1;
      return v_247 < 0 || !Number.isFinite(v_248) || v_248 < 0 ? null : {
        row: v_248,
        column: v_247
      };
    }
    function v_28(arg_253, arg_254, arg_255) {
      return arg_253 && "univer" === arg_253.editor && arg_253.workbook && arg_253.workbook.sheets ? v_25(arg_253.workbook) : function (arg_259, arg_260) {
        var v_261 = Array.isArray(arg_260) && arg_260.length ? arg_260 : [{
            name: "dataValue",
            label: "数据值",
            type: "number"
          }],
          v_262 = Math.max(v_261.length, 8),
          v_263 = {
            0: {
              0: {
                v: arg_259 || "未命名报表"
              }
            },
            1: v_261.reduce(function (arg_269, arg_270, arg_271) {
              return arg_269[arg_271] = {
                v: arg_270.label || arg_270.name
              }, arg_269;
            }, {}),
            2: v_261.reduce(function (arg_275, arg_276, arg_277) {
              return arg_275[arg_277] = {
                v: "{{".concat(arg_276.name, "}}")
              }, arg_275;
            }, {})
          };
        return {
          id: "report-".concat(Date.now()),
          name: arg_259 || "自定义报表",
          appVersion: v_23,
          locale: "zhCN",
          styles: {},
          sheetOrder: [v_24],
          sheets: Object(v_8.a)({}, v_24, {
            id: v_24,
            name: "报表",
            tabColor: "",
            hidden: 0,
            freeze: {
              startRow: 0,
              startColumn: 0,
              xSplit: 0,
              ySplit: 0
            },
            rowCount: 40,
            columnCount: v_262,
            zoomRatio: 1,
            scrollTop: 0,
            scrollLeft: 0,
            defaultColumnWidth: 120,
            defaultRowHeight: 28,
            mergeData: [],
            cellData: v_263,
            rowData: {},
            columnData: {},
            rowHeader: {
              width: 46
            },
            columnHeader: {
              height: 20
            },
            showGridlines: 1,
            rightToLeft: 0
          })
        };
      }(arg_254, arg_255);
    }
    function v_29(arg_281, arg_282, arg_283, arg_284) {
      if (arg_281 && arg_282 && "function" == typeof arg_281.getMaxColumns && "function" == typeof arg_281.getColumnWidth && "function" == typeof arg_281.setColumnWidth) {
        var v_285 = arg_282.clientWidth,
          v_286 = function (arg_307, arg_308) {
            var v_309 = arg_307 && Array.isArray(arg_307.sheetOrder) && arg_307.sheetOrder.length ? arg_307.sheetOrder[0] : arg_307 && arg_307.sheets ? Object.keys(arg_307.sheets)[0] : null,
              v_310 = v_309 && arg_307.sheets ? arg_307.sheets[v_309] : null;
            if (!v_310) return arg_308;
            var v_311 = -1;
            return Object.keys(v_310.cellData || {}).forEach(function (arg_317) {
              Object.keys(v_310.cellData[arg_317] || {}).forEach(function (arg_319) {
                v_311 = Math.max(v_311, Number(arg_319));
              });
            }), (v_310.mergeData || []).forEach(function (arg_321) {
              v_311 = Math.max(v_311, Number(arg_321.endColumn));
            }), Object.keys(v_310.columnData || {}).forEach(function (arg_323) {
              v_311 = Math.max(v_311, Number(arg_323));
            }), v_311 >= 0 ? v_311 + 1 : arg_308;
          }(arg_283, 0),
          v_287 = Math.max(Number(arg_284) || 0, v_286),
          v_288 = Math.min(arg_281.getMaxColumns(), v_287 > 0 ? v_287 : arg_281.getMaxColumns());
        if (v_285 && v_288) {
          var v_289 = Array.from({
              length: v_288
            }, function (arg_325, arg_326) {
              var v_327 = Number(arg_281.getColumnWidth(arg_326));
              return Number.isFinite(v_327) && v_327 > 0 ? v_327 : 120;
            }),
            v_290 = v_289.reduce(function (arg_331, arg_332) {
              return arg_331 + arg_332;
            }, 0),
            v_291 = Math.max(v_285 - 52, 0);
          if (v_290 && v_291) {
            var v_292 = v_291 / v_290,
              v_293 = v_292 < 1 ? 56 : 72;
            v_289.forEach(function (arg_335, arg_336) {
              var v_337 = Math.min(600, Math.max(v_293, Math.round(arg_335 * v_292)));
              Math.abs(v_337 - arg_335) > 1 && arg_281.setColumnWidth(arg_336, v_337);
            });
          }
        }
      }
    }
    function v_30(arg_341, arg_342, arg_343, arg_344) {
      if (!arg_341 || "function" != typeof arg_341[arg_342]) return !1;
      try {
        return arg_341[arg_342](arg_343), !0;
      } catch (v_349) {
        return Array.isArray(arg_344) && arg_344.push("".concat(arg_342, ": ").concat(v_349 && v_349.message ? v_349.message : v_349)), !1;
      }
    }
    function v_31(arg_351) {
      return arg_351 && "function" == typeof arg_351.querySelectorAll && Array.from(arg_351.querySelectorAll("canvas")).filter(function (arg_353) {
        return arg_353 && arg_353.parentElement;
      }).sort(function (arg_355, arg_356) {
        var v_357 = (arg_355.clientWidth || 0) * (arg_355.clientHeight || 0);
        return (arg_356.clientWidth || 0) * (arg_356.clientHeight || 0) - v_357;
      })[0] || null;
    }
    function v_32(arg_361, arg_362) {
      if (!arg_361 || !arg_362 || "function" != typeof arg_361.getBoundingClientRect || "function" != typeof arg_362.getBoundingClientRect) return {
        left: 0,
        top: 0
      };
      var v_363 = arg_361.getBoundingClientRect(),
        v_364 = arg_362.getBoundingClientRect();
      return {
        left: v_364.left - v_363.left,
        top: v_364.top - v_363.top
      };
    }
    function v_33(arg_369, arg_370, arg_371, arg_372) {
      if (!arg_369 || "function" != typeof arg_369[arg_370]) return arg_372;
      try {
        var v_373 = Number(arg_369[arg_370](arg_371));
        return Number.isFinite(v_373) && v_373 > 0 ? v_373 : arg_372;
      } catch (v_379) {
        return arg_372;
      }
    }
    function v_34(arg_381) {
      if (!arg_381 || "function" != typeof arg_381.getScrollState) return {
        x: 0,
        y: 0
      };
      try {
        var v_382 = arg_381.getScrollState() || {};
        return {
          x: Number(v_382.offsetX) || 0,
          y: Number(v_382.offsetY) || 0
        };
      } catch (v_385) {
        return {
          x: 0,
          y: 0
        };
      }
    }
    function v_35(arg_387, arg_388, arg_389, arg_390, arg_391, arg_392) {
      var v_393 = arg_387 && arg_387.anchor ? arg_387.anchor : {},
        v_394 = Math.max(Number(v_393.row) || 0, 0),
        v_395 = Math.max(Number(v_393.column) || 0, 0),
        v_396 = Math.max(Number(v_393.rowSpan) || 10, 1),
        v_397 = Math.max(Number(v_393.columnSpan) || 5, 1),
        v_398 = function (arg_427) {
          return v_33(arg_388, "getColumnWidth", arg_427, 120);
        },
        v_399 = function (arg_429) {
          return v_33(arg_388, "getRowHeight", arg_429, 28);
        },
        v_400 = Array.from({
          length: v_395
        }, function (arg_431, arg_432) {
          return v_398(arg_432);
        }).reduce(function (arg_435, arg_436) {
          return arg_435 + arg_436;
        }, 0),
        v_401 = Array.from({
          length: v_394
        }, function (arg_439, arg_440) {
          return v_399(arg_440);
        }).reduce(function (arg_443, arg_444) {
          return arg_443 + arg_444;
        }, 0),
        v_402 = Array.from({
          length: v_397
        }, function (arg_447, arg_448) {
          return v_398(v_395 + arg_448);
        }).reduce(function (arg_451, arg_452) {
          return arg_451 + arg_452;
        }, 0),
        v_403 = Array.from({
          length: v_396
        }, function (arg_455, arg_456) {
          return v_399(v_394 + arg_456);
        }).reduce(function (arg_459, arg_460) {
          return arg_459 + arg_460;
        }, 0),
        v_404 = v_32(arg_390 || arg_389, arg_391 || v_31(arg_389)),
        v_405 = v_34(arg_388),
        v_406 = function (arg_463) {
          var v_464 = arg_463 && Array.isArray(arg_463.sheetOrder) && arg_463.sheetOrder.length ? arg_463.sheetOrder[0] : arg_463 && arg_463.sheets ? Object.keys(arg_463.sheets)[0] : null,
            v_465 = v_464 && arg_463 && arg_463.sheets ? arg_463.sheets[v_464] : null;
          return {
            rowHeaderWidth: Math.max(Number(v_465 && v_465.rowHeader && v_465.rowHeader.width) || 46, 0),
            columnHeaderHeight: Math.max(Number(v_465 && v_465.columnHeader && v_465.columnHeader.height) || 20, 0)
          };
        }(arg_392);
      return {
        left: v_400 - v_405.x + v_404.left + v_406.rowHeaderWidth,
        top: v_401 - v_405.y + v_404.top + v_406.columnHeaderHeight,
        width: Math.max(v_402, Number(v_393.width) || 160),
        height: Math.max(v_403, Number(v_393.height) || 120)
      };
    }
    function v_36(arg_469, arg_470, arg_471, arg_472, arg_473, arg_474) {
      return v_35(arg_469, arg_470, arg_471, arg_472, arg_473, arg_474);
    }
    function v_37(arg_481) {
      if (!arg_481) return null;
      var v_482 = "function" == typeof arg_481.getActiveRange ? arg_481.getActiveRange() : null,
        v_483 = v_482 && "function" == typeof v_482.getRange ? v_482.getRange() : null;
      if (v_483 && Number.isFinite(Number(v_483.startRow)) && Number.isFinite(Number(v_483.startColumn))) return v_483;
      var v_484 = "function" == typeof arg_481.getActiveCell ? arg_481.getActiveCell() : null,
        v_485 = v_484 && "function" == typeof v_484.getRange ? v_484.getRange() : null;
      return v_485 && Number.isFinite(Number(v_485.startRow)) && Number.isFinite(Number(v_485.startColumn)) ? v_485 : null;
    }
    function v_38(arg_491, arg_492, arg_493) {
      if (arg_492 && "function" == typeof arg_492.createWorkbook) return arg_492.createWorkbook(arg_493);
      if (arg_492 && "function" == typeof arg_492.createUniverSheet) return arg_492.createUniverSheet(arg_493);
      if (arg_491 && "function" == typeof arg_491.createUniverSheet) {
        if (arg_491.createUniverSheet(arg_493), arg_492 && "function" == typeof arg_492.getWorkbook) return arg_492.getWorkbook(arg_493.id);
        if (arg_492 && "function" == typeof arg_492.getUniverSheet) return arg_492.getUniverSheet(arg_493.id);
      }
      throw new Error("Univer Sheets facade is not available. Check the Univer facade aliases.");
    }
    function v_39(arg_497, arg_498) {
      var v_499 = Object(v_9.a)({
          locale: "zhCN",
          presets: [Object(v_10.a)({
            container: arg_497,
            header: !arg_498,
            toolbar: !arg_498,
            footer: !arg_498,
            formulaBar: !arg_498,
            formula: {
              initialFormulaComputing: 0
            }
          })]
        }),
        v_500 = v_499.univer,
        v_501 = v_499.univerAPI;
      return v_501.loadLocales("zhCN", v_11.a), v_501.setLocale("zhCN"), {
        univer: v_500,
        univerAPI: v_501
      };
    }
    function v_40(arg_507) {
      return "function" == typeof arg_507 ? arg_507 : function (arg_509, arg_510) {};
    }
    function v_41(arg_513, arg_514) {
      return v_42.apply(this, arguments);
    }
    function v_42() {
      return v_42 = Object(v_6.a)(Object(v_4.a)().mark(function v_519(arg_517, arg_518) {
        var v_520,
          v_521 = arguments;
        return Object(v_4.a)().wrap(function (arg_527) {
          for (;;) switch (arg_527.prev = arg_527.next) {
            case 0:
              if (v_520 = v_521.length > 2 && void 0 !== v_521[2] ? v_521[2] : function () {}, arg_517 && "function" == typeof arg_517.executeCommand && arg_518 && "function" == typeof arg_518.getId) {
                arg_527.next = 3;
                break;
              }
              return arg_527.abrupt("return");
            case 3:
              return arg_527.prev = 3, arg_527.next = 6, arg_517.executeCommand("sheet.operation.set-cell-edit-visible", {
                visible: !1,
                unitId: arg_518.getId()
              });
            case 6:
              arg_527.next = 11;
              break;
            case 8:
              arg_527.prev = 8, arg_527.t0 = arg_527.catch(3), v_520("[Univer] failed to commit the active cell edit:", arg_527.t0);
            case 11:
            case "end":
              return arg_527.stop();
          }
        }, v_519, null, [[3, 8]]);
      })), v_42.apply(this, arguments);
    }
    function v_43(arg_529) {
      return v_44.apply(this, arguments);
    }
    function v_44() {
      return v_44 = Object(v_6.a)(Object(v_4.a)().mark(function v_532(arg_531) {
        var v_533,
          v_534,
          v_535 = arguments;
        return Object(v_4.a)().wrap(function (arg_541) {
          for (;;) switch (arg_541.prev = arg_541.next) {
            case 0:
              if (v_533 = v_535.length > 1 && void 0 !== v_535[1] ? v_535[1] : function () {}, (v_534 = arg_531 && "function" == typeof arg_531.getFormula ? arg_531.getFormula() : null) && "function" == typeof v_534.executeCalculation) {
                arg_541.next = 4;
                break;
              }
              return arg_541.abrupt("return");
            case 4:
              if (v_534.executeCalculation(), "function" != typeof v_534.onCalculationResultApplied) {
                arg_541.next = 14;
                break;
              }
              return arg_541.prev = 6, arg_541.next = 9, v_534.onCalculationResultApplied(1500);
            case 9:
              arg_541.next = 14;
              break;
            case 11:
              arg_541.prev = 11, arg_541.t0 = arg_541.catch(6), v_533("[Univer] formula calculation did not finish before snapshot:", arg_541.t0);
            case 14:
            case "end":
              return arg_541.stop();
          }
        }, v_532, null, [[6, 11]]);
      })), v_44.apply(this, arguments);
    }
    function v_45(arg_543, arg_544) {
      var v_545 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        v_546 = v_40(v_545.onWarn),
        v_547 = Array.isArray(v_545.fields) ? v_545.fields : [],
        v_548 = Array.isArray(v_545.previewRows) ? v_545.previewRows : [],
        v_549 = v_28(arg_544, v_545.title, v_547),
        v_550 = function (arg_597, arg_598) {
          return arg_597 && "univer" === arg_597.editor && arg_597.bindings && Array.isArray(arg_597.bindings.fields) ? v_25(arg_597.bindings) : {
            detailRow: 2,
            fields: (arg_598 || []).map(function (arg_601, arg_602) {
              return {
                field: arg_601.name,
                label: arg_601.label || arg_601.name,
                column: arg_602
              };
            })
          };
        }(arg_544, v_547),
        v_551 = 0,
        v_552 = !(arg_544 && "univer" === arg_544.editor && arg_544.workbook),
        v_553 = v_39(arg_543, !1),
        v_554 = v_553.univer,
        v_555 = v_553.univerAPI,
        v_556 = v_38(v_554, v_555, v_549);
      v_552 && function (arg_605, arg_606) {
        var v_607 = arg_605.getActiveSheet();
        if (v_607) {
          var v_608 = Array.isArray(arg_606) && arg_606.length ? arg_606 : [],
            v_609 = Math.max(v_608.length - 1, 0);
          v_607.getRange(0, 0, 1, v_609 + 1).merge(), v_607.getRange(0, 0).setFontSize(16).setFontWeight("bold").setHorizontalAlignment("center"), v_607.getRange(1, 0, 1, v_609 + 1).setFontWeight("bold").setBackgroundColor("#eaf3fb"), v_607.getRange(0, 0, 3, v_609 + 1).setWrapStrategy("wrap"), v_609 >= 0 && v_607.setColumnWidths(0, v_609 + 1, 150), v_607.setRowHeight(0, 34), v_607.setRowHeight(1, 30), v_607.setRowHeight(2, 30);
        }
      }(v_556, v_547), Object(v_21.b)(v_556, v_550);
      var v_557 = v_556.getActiveSheet(),
        v_558 = (v_31(arg_543), v_545.overlayContainer || arg_543),
        v_559 = Array.isArray(arg_544 && arg_544.charts) ? v_25(arg_544.charts) : [],
        v_560 = Array.isArray(arg_544 && arg_544.images) ? v_25(arg_544.images) : [],
        v_561 = function () {
          return v_556.getActiveSheet() || v_557;
        },
        v_562 = function () {
          var v_615 = v_561();
          return v_615 && "function" == typeof v_615.getSheetId ? v_615.getSheetId() : "";
        },
        v_563 = function (arg_617) {
          return arg_617.filter(function (arg_619) {
            return !arg_619.sheetId || arg_619.sheetId === v_562();
          });
        },
        v_564 = function (arg_621) {
          return v_36({
            anchor: arg_621
          }, v_561(), arg_543, v_558, v_31(arg_543), v_549);
        },
        v_565 = Object(v_13.b)(v_558, v_563(v_559), v_548, {
          fields: v_547,
          observeContainer: arg_543,
          editable: !0,
          onSelect: v_545.onChartSelect,
          onChange: function (arg_623) {
            var v_624 = v_559.findIndex(function (arg_627) {
              return arg_627 && arg_627.id === arg_623.id;
            });
            return v_624 >= 0 && (v_559[v_624] = v_25(arg_623)), "function" == typeof v_545.onChartsChange && v_545.onChartsChange(v_25(v_559)), arg_623;
          },
          onRemove: function (arg_629) {
            var v_630 = v_559.findIndex(function (arg_633) {
              return arg_633 && arg_633.id === arg_629.id;
            });
            v_630 >= 0 && v_559.splice(v_630, 1), v_565.update(v_563(v_559), v_548, v_547), v_565.clearSelection(), "function" == typeof v_545.onChartsChange && v_545.onChartsChange(v_25(v_559)), "function" == typeof v_545.onChartSelect && v_545.onChartSelect(null);
          },
          getAnchorRect: v_564
        }),
        v_566 = v_19(v_558, v_563(v_560), {
          fields: v_547,
          observeContainer: arg_543,
          editable: !0,
          getAnchorRect: v_564,
          onChange: function (arg_635) {
            var v_636 = v_560.findIndex(function (arg_639) {
              return arg_639 && arg_639.id === arg_635.id;
            });
            return v_636 >= 0 && (v_560[v_636] = v_25(arg_635)), "function" == typeof v_545.onImagesChange && v_545.onImagesChange(v_25(v_560)), arg_635;
          },
          onRemove: function (arg_641) {
            var v_642 = v_560.findIndex(function (arg_645) {
              return arg_645 && arg_645.id === arg_641.id;
            });
            v_642 >= 0 && v_560.splice(v_642, 1), v_566.update(v_563(v_560)), "function" == typeof v_545.onImagesChange && v_545.onImagesChange(v_25(v_560));
          }
        });
      v_557 && v_557.getRange(v_550.detailRow, 0).activate();
      var v_567 = v_562(),
        v_568 = "undefined" == typeof MutationObserver ? null : new MutationObserver(function () {
          var v_647 = v_562();
          v_647 !== v_567 && (v_567 = v_647, v_565.update(v_563(v_559), v_548, v_547), v_566.update(v_563(v_560)), v_29(v_561(), arg_543, v_549, v_551));
        });
      v_568 && v_568.observe(arg_543, {
        childList: !0,
        subtree: !0
      });
      var v_569 = function () {
        return v_29(v_561(), arg_543, v_549, v_551);
      };
      return v_569(), "undefined" != typeof window && (window.addEventListener("resize", v_569), "function" == typeof window.requestAnimationFrame && window.requestAnimationFrame(v_569)), {
        layoutVersion: 2,
        insertField: function (arg_649) {
          var v_650 = v_556.getActiveSheet();
          if (v_650) {
            var v_651 = v_650.getSelection(),
              v_652 = v_651 && v_651.getCurrentCell(),
              v_653 = v_652 && Number.isInteger(v_652.actualRow) ? v_652.actualRow : v_550.detailRow,
              v_654 = Math.max(v_653, v_550.detailRow),
              v_655 = v_652 && Number.isInteger(v_652.actualColumn) ? v_652.actualColumn : 0;
            v_650.getRange(v_654, v_655).setValue("{{".concat(arg_649.name, "}}")).activate(), v_550.fields.some(function (arg_663) {
              return arg_663.field === arg_649.name;
            }) || v_550.fields.push({
              field: arg_649.name,
              label: arg_649.label || arg_649.name,
              column: v_655
            }), Object(v_21.b)(v_556, v_550);
          }
        },
        insertFormula: function (arg_665) {
          var v_666 = v_556.getActiveSheet();
          if (v_666 && arg_665) {
            var v_667 = v_666.getSelection(),
              v_668 = v_667 && v_667.getCurrentCell(),
              v_669 = v_668 && Number.isInteger(v_668.actualRow) ? v_668.actualRow : v_550.detailRow,
              v_670 = v_668 && Number.isInteger(v_668.actualColumn) ? v_668.actualColumn : 0,
              v_671 = v_666.getRange(v_669, v_670);
            "function" == typeof v_671.setFormula ? v_671.setFormula(arg_665) : v_671.setValue(arg_665), v_671.activate();
          }
        },
        applyLayout: function () {
          var v_679 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            v_680 = v_556.getActiveSheet();
          if (!v_680) return {
            cells: 0,
            merges: 0,
            fields: 0,
            error: "工作表未就绪"
          };
          var v_681 = null;
          try {
            v_681 = Object(v_22.a)(v_679);
          } catch (v_703) {
            return {
              cells: 0,
              merges: 0,
              fields: 0,
              error: "buildLayoutCells: ".concat(v_703 && v_703.message ? v_703.message : v_703)
            };
          }
          try {
            var v_682 = "function" == typeof v_680.getMaxColumns ? Number(v_680.getMaxColumns()) : 0,
              v_683 = (Number(v_681.lastColumn) || 0) + 1;
            v_682 > 0 && v_683 > v_682 && "function" == typeof v_680.setColumnCount && v_680.setColumnCount(v_683);
            var v_684 = "function" == typeof v_680.getMaxRows ? Number(v_680.getMaxRows()) : 0,
              v_685 = Object.keys(v_681.cellData || {}).reduce(function (arg_705, arg_706) {
                return Math.max(arg_705, Number(arg_706) || 0);
              }, 0) + 1;
            v_684 > 0 && v_685 > v_684 && "function" == typeof v_680.setRowCount && v_680.setRowCount(v_685);
          } catch (v_709) {}
          !function (arg_711) {
            if (arg_711 && "function" == typeof arg_711.getRange) {
              var v_712 = 300,
                v_713 = 40;
              try {
                if ("function" == typeof arg_711.getMaxRows) {
                  var v_714 = Number(arg_711.getMaxRows());
                  Number.isFinite(v_714) && v_714 > 0 && (v_712 = Math.min(v_714, 400));
                }
                if ("function" == typeof arg_711.getMaxColumns) {
                  var v_715 = Number(arg_711.getMaxColumns());
                  Number.isFinite(v_715) && v_715 > 0 && (v_713 = Math.min(v_715, 40));
                }
              } catch (v_735) {}
              var v_716 = null;
              try {
                v_716 = arg_711.getRange(0, 0, v_712, v_713);
              } catch (v_737) {
                v_716 = null;
              }
              var v_717 = !1;
              try {
                v_716 && "function" == typeof v_716.clearContent && (v_716.clearContent(), v_717 = !0);
              } catch (v_739) {}
              try {
                v_716 && "function" == typeof v_716.clear && (v_716.clear(), v_717 = !0);
              } catch (v_741) {}
              if (!v_717) try {
                for (var v_718 = Math.min(v_712, 120), v_719 = Math.min(v_713, 30), v_720 = 0; v_720 < v_718; v_720++) for (var v_721 = 0; v_721 < v_719; v_721++) {
                  var v_722 = arg_711.getRange(v_720, v_721);
                  v_722 && "function" == typeof v_722.setValue && v_722.setValue("");
                }
              } catch (v_743) {}
            }
          }(v_680);
          var v_686 = [],
            v_687 = "",
            v_688 = 0;
          Object.keys(v_681.cellData || {}).forEach(function (arg_745) {
            var v_746 = Number(arg_745);
            Object.keys(v_681.cellData[arg_745] || {}).forEach(function (arg_749) {
              var v_750 = v_681.cellData[arg_745][arg_749];
              if (v_750) {
                var v_751 = null;
                try {
                  v_751 = v_680.getRange(v_746, Number(arg_749));
                } catch (v_761) {
                  return void (v_687 || (v_687 = "getRange(".concat(v_746, ",").concat(arg_749, "): ").concat(v_761 && v_761.message ? v_761.message : v_761)));
                }
                if (v_751) {
                  try {
                    if ("string" == typeof v_750.f && v_750.f) "function" == typeof v_751.setFormula ? v_751.setFormula(v_750.f) : v_751.setValue(v_750.f);else {
                      if (void 0 === v_750.v || null === v_750.v || "" === v_750.v) return;
                      v_751.setValue(String(v_750.v));
                    }
                    v_688++;
                  } catch (v_763) {
                    return void (v_687 || (v_687 = "setValue(".concat(v_746, ",").concat(arg_749, "): ").concat(v_763 && v_763.message ? v_763.message : v_763)));
                  }
                  v_750.bold && v_30(v_751, "setFontWeight", "bold", v_686), void 0 !== v_750.fontSize && v_30(v_751, "setFontSize", Number(v_750.fontSize), v_686), v_750.fontColor && (v_30(v_751, "setFontColor", v_750.fontColor, v_686) || v_30(v_751, "setForegroundColor", v_750.fontColor, v_686));
                  var v_752 = v_750.backgroundColor || (v_750.header ? "#EAF3FB" : "");
                  v_752 && v_30(v_751, "setBackgroundColor", v_752, v_686), v_750.italic && v_30(v_751, "setFontStyle", "italic", v_686);
                  var v_753 = void 0 !== v_750.align ? 2 === v_750.align ? "center" : 3 === v_750.align ? "right" : "left" : v_750.header ? "center" : "";
                  v_753 && v_30(v_751, "setHorizontalAlignment", v_753, v_686);
                  var v_754 = v_750.numberFormat || (v_750.numeric ? "0.00" : "");
                  v_754 && (v_30(v_751, "setNumberFormat", v_754, v_686) || v_30(v_751, "setNumberFormatString", v_754, v_686));
                }
              }
            });
          });
          var v_689 = 0;
          if ((v_681.mergeData || []).forEach(function (arg_765) {
            try {
              var v_766 = v_680.getRange(arg_765.startRow, arg_765.startColumn, arg_765.endRow - arg_765.startRow + 1, arg_765.endColumn - arg_765.startColumn + 1);
              if (v_766 && "function" == typeof v_766.merge) {
                try {
                  v_766.merge({
                    isForceMerge: !0
                  });
                } catch (v_769) {
                  v_766.merge();
                }
                v_689++;
              }
            } catch (v_771) {}
          }), v_681.borderInfo && "function" == typeof v_680.getRange) try {
            var v_690 = v_680.getRange(v_681.borderInfo.startRow, v_681.borderInfo.startColumn, v_681.borderInfo.endRow - v_681.borderInfo.startRow + 1, v_681.borderInfo.endColumn - v_681.borderInfo.startColumn + 1);
            v_690 && "function" == typeof v_690.setBorder && v_690.setBorder("thin", "solid", "#d9d9d9");
          } catch (v_773) {}
          (v_681.columnWidths || []).forEach(function (arg_775, arg_776) {
            if ("function" == typeof v_680.setColumnWidth) try {
              v_680.setColumnWidth(arg_776, Math.min(Math.max(Math.round(Number(arg_775) || 100), 40), 600));
            } catch (v_779) {}
          }), v_551 = Number(v_681.lastColumn) + 1;
          try {
            v_29(v_680, arg_543, v_549, v_551);
          } catch (v_781) {}
          v_550.detailRow = v_681.detailRow, v_550.fields = (v_681.fields || []).map(function (arg_783) {
            return Object(v_7.a)({}, arg_783);
          });
          try {
            Object(v_21.b)(v_556, v_550);
          } catch (v_785) {}
          return {
            cells: v_688,
            merges: v_689,
            fields: v_550.fields.length,
            layout: v_681.layout,
            detailRow: v_681.detailRow,
            error: v_687 || (v_688 ? "" : v_686[0] || "")
          };
        },
        applyAICells: function () {
          var v_787 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            v_788 = v_556.getActiveSheet();
          if (!v_788) return {
            cells: 0,
            fields: 0
          };
          var v_789 = Array.isArray(v_787.cells) ? v_787.cells : [],
            v_790 = 0,
            v_791 = 0;
          v_789.forEach(function (arg_799) {
            if (arg_799 && "object" === Object(v_5.a)(arg_799)) {
              var v_800 = v_27(arg_799.cell);
              if (v_800) {
                var v_801 = v_788.getRange(v_800.row, v_800.column);
                if (v_801) {
                  var v_802 = "string" == typeof arg_799.formula ? arg_799.formula.trim() : "";
                  if (v_802) "function" == typeof v_801.setFormula ? v_801.setFormula(v_802) : v_801.setValue(v_802);else {
                    if (void 0 === arg_799.value || null === arg_799.value) return;
                    var v_803 = String(arg_799.value);
                    v_801.setValue(v_803), (v_803.match(/\{\{[^{}]+\}\}/g) || []).forEach(function (arg_809) {
                      var v_810 = arg_809.replace(/[{}]/g, "").trim(),
                        v_811 = v_547.find(function (arg_815) {
                          return arg_815 && arg_815.name === v_810;
                        });
                      v_811 && !v_550.fields.some(function (arg_817) {
                        return arg_817.field === v_810;
                      }) && (v_550.fields.push({
                        field: v_810,
                        label: v_811.label || v_810,
                        column: v_800.column
                      }), v_791++);
                    });
                  }
                  v_790++;
                }
              }
            }
          });
          var v_792 = v_787.columnWidths && "object" === Object(v_5.a)(v_787.columnWidths) ? v_787.columnWidths : {};
          return Object.keys(v_792).forEach(function (arg_819) {
            var v_820 = v_26(arg_819),
              v_821 = Number(v_792[arg_819]);
            v_820 < 0 || !Number.isFinite(v_821) || "function" == typeof v_788.setColumnWidth && v_788.setColumnWidth(v_820, Math.min(Math.max(Math.round(v_821), 40), 600));
          }), (Array.isArray(v_787.merges) ? v_787.merges : []).forEach(function (arg_825) {
            var v_826 = function (arg_831) {
              if ("string" != typeof arg_831 || -1 === arg_831.indexOf(":")) return null;
              var v_832 = arg_831.split(":");
              if (2 !== v_832.length) return null;
              var v_833 = v_27(v_832[0]),
                v_834 = v_27(v_832[1]);
              return v_833 && v_834 ? {
                startRow: Math.min(v_833.row, v_834.row),
                startColumn: Math.min(v_833.column, v_834.column),
                endRow: Math.max(v_833.row, v_834.row),
                endColumn: Math.max(v_833.column, v_834.column)
              } : null;
            }(arg_825);
            if (v_826) {
              var v_827 = v_788.getRange(v_826.startRow, v_826.startColumn, v_826.endRow - v_826.startRow + 1, v_826.endColumn - v_826.startColumn + 1);
              if (v_827 && "function" == typeof v_827.merge) try {
                v_827.merge();
              } catch (v_839) {}
            }
          }), (v_790 > 0 || v_791 > 0) && Object(v_21.b)(v_556, v_550), {
            cells: v_790,
            fields: v_791
          };
        },
        freezeRows: function () {
          var v_841 = v_556.getActiveSheet(),
            v_842 = v_37(v_841);
          return !(!v_841 || !v_842 || "function" != typeof v_841.setFrozenRows) && (v_841.setFrozenRows(Math.max(Number(v_842.endRow) + 1, 1)), !0);
        },
        freezeColumns: function () {
          var v_845 = v_556.getActiveSheet(),
            v_846 = v_37(v_845);
          return !(!v_845 || !v_846 || "function" != typeof v_845.setFrozenColumns) && (v_845.setFrozenColumns(Math.max(Number(v_846.endColumn) + 1, 1)), !0);
        },
        cancelFreeze: function () {
          var v_849 = v_556.getActiveSheet();
          return !(!v_849 || "function" != typeof v_849.cancelFreeze) && (v_849.cancelFreeze(), !0);
        },
        insertChart: function () {
          var v_851 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            v_852 = v_556.getActiveSheet(),
            v_853 = v_37(v_852),
            v_854 = {
              row: v_853 && Number.isFinite(Number(v_853.startRow)) ? v_853.startRow : 4,
              column: v_853 && Number.isFinite(Number(v_853.startColumn)) ? v_853.startColumn : 0,
              rowSpan: Math.max(v_853 ? Number(v_853.endRow) - Number(v_853.startRow) + 1 : 10, 8),
              columnSpan: Math.max(v_853 ? Number(v_853.endColumn) - Number(v_853.startColumn) + 1 : 5, 5)
            },
            v_855 = Object(v_7.a)(Object(v_7.a)({}, v_854), v_851.anchor || {}),
            v_856 = v_36({
              anchor: v_855
            }, v_852, arg_543, v_558, v_31(arg_543), v_549),
            v_857 = {
              id: v_851.id || "chart-".concat(Date.now(), "-").concat(v_559.length),
              sheetId: v_852 && "function" == typeof v_852.getSheetId ? v_852.getSheetId() : "",
              type: v_851.type || "line",
              title: v_851.title || "报表图表",
              categoryField: v_851.categoryField || "recordTime",
              valueFields: Array.isArray(v_851.valueFields) ? v_851.valueFields : [],
              anchor: Object(v_7.a)(Object(v_7.a)({}, v_855), {}, {
                freeform: !0,
                left: v_856.left,
                top: v_856.top,
                width: v_856.width,
                height: v_856.height
              })
            };
          return v_559.push(v_857), v_565.update(v_563(v_559), v_548, v_547), "function" == typeof v_545.onChartsChange && v_545.onChartsChange(v_25(v_559)), v_25(v_857);
        },
        updateChart: function (arg_865) {
          var v_866 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            v_867 = v_559.findIndex(function (arg_871) {
              return arg_871 && arg_871.id === arg_865;
            });
          return v_867 < 0 ? null : (v_559[v_867] = Object(v_7.a)(Object(v_7.a)(Object(v_7.a)({}, v_559[v_867]), v_25(v_866)), {}, {
            id: arg_865,
            anchor: Object(v_7.a)(Object(v_7.a)({}, v_559[v_867].anchor), v_866.anchor || {})
          }), v_565.update(v_563(v_559), v_548, v_547), v_565.select(arg_865), "function" == typeof v_545.onChartsChange && v_545.onChartsChange(v_25(v_559)), v_25(v_559[v_867]));
        },
        getCharts: function () {
          return v_25(v_559);
        },
        insertImage: function (arg_873) {
          var v_874 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "图片";
          if (!arg_873) return null;
          var v_875 = v_556.getActiveSheet(),
            v_876 = v_37(v_875),
            v_877 = {
              row: v_876 && Number.isFinite(Number(v_876.startRow)) ? v_876.startRow : 4,
              column: v_876 && Number.isFinite(Number(v_876.startColumn)) ? v_876.startColumn : 0,
              rowSpan: 6,
              columnSpan: 4
            },
            v_878 = v_36({
              anchor: v_877
            }, v_875, arg_543, v_558, v_31(arg_543), v_549),
            v_879 = function (arg_889, arg_890) {
              var v_891 = {
                id: "image-".concat(Date.now(), "-").concat(v_560.length),
                name: v_874,
                dataUrl: arg_873,
                sheetId: v_875 && "function" == typeof v_875.getSheetId ? v_875.getSheetId() : (v_549.sheetOrder || [])[0],
                anchor: Object(v_7.a)(Object(v_7.a)({}, v_877), {}, {
                  freeform: !0,
                  left: v_878.left,
                  top: v_878.top,
                  width: arg_889,
                  height: arg_890
                })
              };
              return v_560.push(v_891), v_566.update(v_563(v_560)), "function" == typeof v_545.onImagesChange && v_545.onImagesChange(v_25(v_560)), v_25(v_891);
            },
            v_880 = new window.Image();
          return v_880.onload = function () {
            var v_895 = Number(v_880.naturalWidth) || 0,
              v_896 = Number(v_880.naturalHeight) || 0,
              v_897 = Math.max(v_878.width, 80),
              v_898 = v_895 > 0 && v_896 > 0 ? Math.max(Math.round(v_897 * v_896 / v_895), 80) : Math.max(v_878.height, 80);
            v_879(v_897, v_898);
          }, v_880.onerror = function () {
            return v_879(Math.max(v_878.width, 80), Math.max(v_878.height, 80));
          }, v_880.src = arg_873, null;
        },
        selectChart: function (arg_903) {
          v_565.select(arg_903);
        },
        clearChartSelection: function () {
          v_565.clearSelection();
        },
        setFields: function (arg_905) {
          v_547 = Array.isArray(arg_905) ? arg_905 : [], Object(v_21.b)(v_556, v_550), v_565.update(v_563(v_559), v_548, v_547), v_566.resize();
        },
        updatePreviewRows: function (arg_907) {
          v_548 = Array.isArray(arg_907) ? arg_907 : [], v_565.update(v_563(v_559), v_548, v_547);
        },
        save: function () {
          var v_909 = arguments;
          return Object(v_6.a)(Object(v_4.a)().mark(function v_911() {
            var v_912, v_913, v_914;
            return Object(v_4.a)().wrap(function (arg_919) {
              for (;;) switch (arg_919.prev = arg_919.next) {
                case 0:
                  return v_912 = v_909.length > 0 && void 0 !== v_909[0] ? v_909[0] : {}, arg_919.next = 3, v_41(v_555, v_556, v_546);
                case 3:
                  return arg_919.next = 5, v_43(v_555, v_546);
                case 5:
                  return v_913 = v_556.save(), v_912.title && (v_913.name = v_912.title), Object(v_21.a)(v_913, v_550), Object(v_12.c)(v_913, Object(v_12.a)(v_548, v_550.detailRow, {
                    identityFields: [(v_912.datasetOptions || {}).externalDataColumn]
                  })), v_914 = Object(v_20.j)(v_913, arg_544, Object(v_7.a)(Object(v_7.a)({}, v_550), {}, {
                    dataset: v_912.dataset || v_550.dataset,
                    fields: v_550.fields
                  })), arg_919.abrupt("return", {
                    version: 3,
                    editor: "univer",
                    dataset: v_912.dataset || arg_544.dataset || "history",
                    datasetOptions: v_912.datasetOptions || arg_544.datasetOptions || {
                      range: "last24h"
                    },
                    parameters: v_912.parameters || arg_544.parameters || [],
                    print: v_912.print || arg_544.print || {},
                    runtime: v_912.runtime || arg_544.runtime || {},
                    bindings: v_914,
                    charts: v_25(v_559),
                    images: v_25(v_560),
                    workbook: v_913
                  });
                case 11:
                case "end":
                  return arg_919.stop();
              }
            }, v_911);
          }))();
        },
        destroy: function () {
          "undefined" != typeof window && window.removeEventListener("resize", v_569), v_568 && v_568.disconnect(), v_565.destroy(), v_566.destroy();
          var v_921 = v_556.getId();
          v_921 && v_555.disposeUnit(v_921), v_554.dispose();
        },
        getWorkbook: function () {
          return v_556;
        },
        getColumnName: function (arg_923) {
          return function (arg_925) {
            for (var v_926 = "", v_927 = arg_925 + 1; v_927 > 0;) {
              var v_928 = (v_927 - 1) % 26;
              v_926 = String.fromCharCode(65 + v_928) + v_926, v_927 = Math.floor((v_927 - 1) / 26);
            }
            return v_926;
          }(arg_923);
        }
      };
    }
    function v_46(arg_933, arg_934, arg_935) {
      return v_47.apply(this, arguments);
    }
    function v_47() {
      return v_47 = Object(v_6.a)(Object(v_4.a)().mark(function v_942(arg_939, arg_940, arg_941) {
        var v_943,
          v_944,
          v_945,
          v_946,
          v_947,
          v_948,
          v_949,
          v_950,
          v_951,
          v_952,
          v_953,
          v_954,
          v_955,
          v_956,
          v_957,
          v_958,
          v_959,
          v_960,
          v_961,
          v_962,
          v_963,
          v_964,
          v_965,
          v_966,
          v_967,
          v_968,
          v_969,
          v_970,
          v_971 = arguments;
        return Object(v_4.a)().wrap(function (arg_1005) {
          for (;;) switch (arg_1005.prev = arg_1005.next) {
            case 0:
              if (v_943 = v_971.length > 3 && void 0 !== v_971[3] ? v_971[3] : {}, v_944 = Object(v_20.c)(arg_940, arg_941)) {
                arg_1005.next = 4;
                break;
              }
              throw new Error("Univer workbook snapshot is empty.");
            case 4:
              return v_945 = Boolean(v_943.editable), v_946 = v_40(v_943.onWarn), v_947 = v_39(arg_939, !v_945), v_948 = v_947.univer, v_949 = v_947.univerAPI, v_950 = null, v_951 = null, v_952 = null, v_953 = null, arg_1005.prev = 11, v_950 = v_38(v_948, v_949, v_944), v_954 = Object(v_20.f)(arg_940, arg_941), v_955 = v_950.getActiveSheet(), v_956 = v_943.overlayContainer || arg_939, v_957 = function (arg_1007) {
                var v_1008 = Object(v_20.e)(arg_940, arg_1007, arg_941, v_944);
                if (!v_1008) return arg_1007;
                var v_1009 = v_944.sheets[v_1008.sheetId];
                return Object(v_7.a)(Object(v_7.a)({}, arg_1007), {}, {
                  sheetId: v_1008.sheetId,
                  anchor: Object(v_7.a)(Object(v_7.a)({}, arg_1007.anchor), {}, {
                    freeform: !0,
                    left: v_1008.left + Number(v_1009.rowHeader && v_1009.rowHeader.width || 46),
                    top: v_1008.top + Number(v_1009.columnHeader && v_1009.columnHeader.height || 20),
                    row: v_1008.row,
                    column: v_1008.column,
                    width: v_1008.width,
                    height: v_1008.height
                  })
                });
              }, v_958 = (Array.isArray(arg_940.charts) ? v_25(arg_940.charts) : []).map(v_957), v_959 = (Array.isArray(arg_940.images) ? v_25(arg_940.images) : []).map(v_957), v_960 = function () {
                return v_950.getActiveSheet() || v_955;
              }, v_961 = function () {
                var v_1013 = v_960();
                return v_1013 && "function" == typeof v_1013.getSheetId ? v_1013.getSheetId() : "";
              }, v_962 = function (arg_1015) {
                return arg_1015.filter(function (arg_1017) {
                  return !arg_1017.sheetId || arg_1017.sheetId === v_961();
                });
              }, v_963 = function (arg_1019) {
                return v_36({
                  anchor: arg_1019
                }, v_960(), arg_939, v_956, v_31(arg_939), v_944);
              }, v_964 = function (arg_1021) {
                var v_1022 = v_34(v_960()),
                  v_1023 = v_32(v_956, v_31(arg_939));
                return {
                  left: arg_1021.left - v_1022.x + v_1023.left,
                  top: arg_1021.top - v_1022.y + v_1023.top,
                  width: arg_1021.width,
                  height: arg_1021.height
                };
              }, v_951 = Object(v_13.b)(v_956, v_962(v_958), arg_941, {
                fields: arg_940.bindings && arg_940.bindings.fields || [],
                observeContainer: arg_939,
                getAnchorRect: v_963,
                getFreeformRect: v_964
              }), v_952 = v_19(v_956, v_962(v_959), {
                observeContainer: arg_939,
                getAnchorRect: v_963,
                getFreeformRect: v_964
              }), v_965 = v_961(), (v_953 = "undefined" == typeof MutationObserver ? null : new MutationObserver(function () {
                var v_1027 = v_961();
                v_1027 !== v_965 && (v_965 = v_1027, v_951.update(v_962(v_958), arg_941, arg_940.bindings && arg_940.bindings.fields || []), v_952.update(v_962(v_959)));
              })) && v_953.observe(arg_939, {
                childList: !0,
                subtree: !0
              }), v_954.length && v_954.forEach(function (arg_1029) {
                var v_1030 = "function" == typeof v_950.getSheetBySheetId ? v_950.getSheetBySheetId(arg_1029.sheetId) : v_955;
                v_1030 && v_1030.getRange(arg_1029.row, arg_1029.column).setValue(arg_1029.cellData);
              }), arg_1005.next = 32, v_41(v_949, v_950, v_946);
            case 32:
              return arg_1005.next = 34, v_43(v_949, v_946);
            case 34:
              if ("function" == typeof v_950.setEditable && v_950.setEditable(v_945), !(v_966 = "function" == typeof v_950.getWorkbookPermission ? v_950.getWorkbookPermission() : null) || !v_945 || "function" != typeof v_966.setEditable) {
                arg_1005.next = 47;
                break;
              }
              return arg_1005.prev = 37, arg_1005.next = 40, v_966.setEditable();
            case 40:
              arg_1005.next = 45;
              break;
            case 42:
              arg_1005.prev = 42, arg_1005.t0 = arg_1005.catch(37), v_946("[Univer] failed to enable runtime layout editing:", arg_1005.t0);
            case 45:
              arg_1005.next = 56;
              break;
            case 47:
              if (!v_966 || "function" != typeof v_966.setReadOnly) {
                arg_1005.next = 56;
                break;
              }
              return arg_1005.prev = 48, arg_1005.next = 51, v_966.setReadOnly();
            case 51:
              arg_1005.next = 56;
              break;
            case 53:
              arg_1005.prev = 53, arg_1005.t1 = arg_1005.catch(48), v_946("[Univer] failed to apply viewer permission:", arg_1005.t1);
            case 56:
              return v_967 = !1, v_968 = null, v_969 = function () {
                v_967 || (v_951.resize(), v_952.resize());
              }, "undefined" != typeof window && (window.addEventListener("resize", v_969), "function" == typeof window.requestAnimationFrame && (v_968 = window.requestAnimationFrame(v_969))), arg_1005.abrupt("return", {
                getWorkbook: function () {
                  return v_950;
                },
                getChartImages: function () {
                  return v_951.getImages();
                },
                getImages: function () {
                  return v_25(v_959);
                },
                destroy: function () {
                  if (!v_967) {
                    v_967 = !0, null !== v_968 && window.cancelAnimationFrame(v_968), "undefined" != typeof window && window.removeEventListener("resize", v_969), v_953 && v_953.disconnect(), v_951.destroy(), v_952.destroy();
                    var v_1033 = v_950.getId();
                    v_1033 && v_949.disposeUnit(v_1033), v_948.dispose();
                  }
                }
              });
            case 63:
              throw arg_1005.prev = 63, arg_1005.t2 = arg_1005.catch(11), v_951 && v_951.destroy(), v_952 && v_952.destroy(), v_953 && v_953.disconnect(), v_950 && "function" == typeof v_950.getId && (v_970 = v_950.getId()) && v_949.disposeUnit(v_970), v_948.dispose(), arg_1005.t2;
            case 71:
            case "end":
              return arg_1005.stop();
          }
        }, v_942, null, [[11, 63], [37, 42], [48, 53]]);
      })), v_47.apply(this, arguments);
    }
    arg_2.default = {
      createReportEditor: v_45,
      createReportPreview: v_46
    };
  }
}]);