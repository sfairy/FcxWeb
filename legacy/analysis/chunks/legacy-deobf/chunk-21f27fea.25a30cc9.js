(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-21f27fea"], {
  "0b45": function (arg_1, arg_2, arg_3) {},
  3273: function (arg_7, arg_8, arg_9) {},
  "3d46": function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15("3273");
  },
  "685c": function (arg_19, arg_20, arg_21) {
    'use strict';

    (function (arg_25) {
      arg_21.d(arg_20, "b", function () {
        return v_28;
      }), arg_21.d(arg_20, "a", function () {
        return v_29;
      }), arg_21("d3b7"), arg_21("25f0");
      var v_26 = arg_21("8060"),
        v_27 = "c0a419015e6abb6981662ad51d01b780",
        v_28 = function (arg_35) {
          var v_36 = v_26.sm4.encrypt(arg_35, v_27);
          return arg_25.from(v_36, "hex").toString("base64");
        },
        v_29 = function (arg_39) {
          var v_40 = arg_25.from(arg_39, "base64").toString("hex");
          return v_26.sm4.decrypt(v_40, v_27);
        };
    }).call(this, arg_21("b639").Buffer);
  },
  6945: function (arg_43, arg_44, arg_45) {
    'use strict';

    arg_45.r(arg_44), arg_45("a15b"), arg_45("14d9"), arg_45("b0c0"), arg_45("4c53");
    var v_47 = arg_45("53ca"),
      v_48 = arg_45("c7eb"),
      v_49 = arg_45("1da1"),
      v_50 = (arg_45("d9e2"), arg_45("99af"), arg_45("4de4"), arg_45("caad"), arg_45("d81d"), arg_45("fb6a"), arg_45("4e82"), arg_45("e9c4"), arg_45("a9e3"), arg_45("f00c"), arg_45("8ba4"), arg_45("b680"), arg_45("b64b"), arg_45("d3b7"), arg_45("820e"), arg_45("ac1f"), arg_45("00b4"), arg_45("6062"), arg_45("1e70"), arg_45("79a4"), arg_45("c1a1"), arg_45("8b00"), arg_45("a4e7"), arg_45("1e5a"), arg_45("72c3"), arg_45("3ca3"), arg_45("5319"), arg_45("498a"), arg_45("0643"), arg_45("76d6"), arg_45("2382"), arg_45("4e3e"), arg_45("a573"), arg_45("9a9a"), arg_45("159b"), arg_45("ddb0"), arg_45("1432")),
      v_51 = arg_45("a069"),
      v_52 = arg_45("456a"),
      v_53 = arg_45("d21d"),
      v_54 = arg_45("c2ec"),
      v_55 = arg_45("600d"),
      v_56 = arg_45("3835"),
      v_57 = arg_45("6aea"),
      v_58 = {
        box: "box",
        sphere: "sphere",
        cylinder: "cylinder",
        cone: "cone",
        torus: "torus",
        plane: "plane",
        import: "gltf",
        gltf: "gltf"
      };
    function v_59(arg_117, arg_118) {
      var v_119 = Number(arg_117);
      return Number.isFinite(v_119) ? v_119 : arg_118;
    }
    function v_60(arg_123, arg_124) {
      return Array.isArray(arg_123) ? [v_59(arg_123[0], arg_124), v_59(arg_123[1], arg_124), v_59(arg_123[2], arg_124)] : [arg_124, arg_124, arg_124];
    }
    function v_61(arg_127) {
      return "string" == typeof arg_127 && /^#[0-9a-fA-F]{6}$/.test(arg_127);
    }
    function v_62(arg_129, arg_130) {
      if (!arg_129 || "object" !== Object(v_47.a)(arg_129)) return null;
      var v_131 = arg_129.id || "ai_obj_".concat(arg_130 + 1),
        v_132 = String(arg_129.type || "box").toLowerCase(),
        v_133 = v_58[v_132] || "box",
        v_134 = v_60(arg_129.position, 0),
        v_135 = Object(v_56.a)(v_134, 3),
        v_136 = v_135[0],
        v_137 = v_135[1],
        v_138 = v_135[2],
        v_139 = v_60(arg_129.rotation, 0),
        v_140 = Object(v_56.a)(v_139, 3),
        v_141 = v_140[0],
        v_142 = v_140[1],
        v_143 = v_140[2],
        v_144 = v_60(arg_129.scale, 1),
        v_145 = Object(v_56.a)(v_144, 3),
        v_146 = v_145[0],
        v_147 = v_145[1],
        v_148 = v_145[2],
        v_149 = {
          id: v_131,
          type: v_133,
          name: arg_129.name || v_131,
          x: v_136,
          y: v_137,
          z: v_138,
          rx: v_141,
          ry: v_142,
          rz: v_143,
          sx: v_146,
          sy: v_147,
          sz: v_148,
          color: v_61(arg_129.color) ? arg_129.color : arg_129.color || "#4a90d9",
          visible: !0
        };
      if ("gltf" === v_133) {
        var v_150 = arg_129.assetUrl || "";
        v_149.modelPath = v_150, v_149.modelUrl = v_150, v_149.isExternalModel = !0, v_149.materialOverridden = !1;
      }
      return v_149;
    }
    function v_63(arg_173) {
      if (!arg_173 || !arg_173.scene || !Array.isArray(arg_173.scene.objects)) return null;
      var v_174 = arg_173.scene,
        v_175 = v_174.background,
        v_176 = v_174.objects.map(function (arg_183, arg_184) {
          return v_62(arg_183, arg_184);
        }).filter(Boolean),
        v_177 = Object(v_57.b)();
      return v_61(v_175) && (v_177.backgroundColor = v_175, v_177.backgroundColor2 = v_175), {
        objects: v_176,
        sceneSettings: v_177
      };
    }
    var v_64 = arg_45("685c"),
      v_65 = arg_45("b20c"),
      v_66 = arg_45("8999"),
      v_67 = arg_45("313e"),
      v_68 = ["#13c2c2", "#5b8ff9", "#f6bd16", "#7262fd", "#78d3f8", "#ff9d4d"],
      v_69 = function (arg_187) {
        return arg_187 < 10 ? "0" + arg_187 : "" + arg_187;
      },
      v_70 = {
        name: "AnalysisTrendChart",
        props: {
          series: {
            type: Array,
            default: function () {
              return [];
            }
          },
          unit: {
            type: String,
            default: ""
          }
        },
        data: function () {
          return {
            chart: null
          };
        },
        watch: {
          series: {
            deep: !0,
            handler: function () {
              this.render();
            }
          }
        },
        mounted: function () {
          this.$refs.chartEl && (this.chart = v_67.init(this.$refs.chartEl), this.render(), window.addEventListener("resize", this.onResize));
        },
        beforeUnmount: function () {
          this.disposeChart();
        },
        beforeDestroy: function () {
          this.disposeChart();
        },
        methods: {
          onResize: function () {
            this.chart && this.chart.resize();
          },
          disposeChart: function () {
            window.removeEventListener("resize", this.onResize), this.chart && (this.chart.dispose(), this.chart = null);
          },
          render: function () {
            var v_189 = this;
            if (this.chart) {
              var v_190 = (this.series || []).filter(function (arg_195) {
                return arg_195 && arg_195.data && arg_195.data.length;
              });
              if (v_190.length) {
                var v_191 = v_190.length > 1;
                this.chart.setOption({
                  color: v_68,
                  grid: {
                    left: 8,
                    right: 18,
                    top: v_191 ? 34 : 14,
                    bottom: 6,
                    containLabel: !0
                  },
                  tooltip: {
                    trigger: "axis",
                    confine: !0,
                    backgroundColor: "rgba(13, 27, 42, 0.92)",
                    borderWidth: 0,
                    padding: [8, 12],
                    textStyle: {
                      color: "#e6f4ff",
                      fontSize: 12
                    },
                    axisPointer: {
                      type: "line",
                      lineStyle: {
                        color: "rgba(19,194,194,0.5)"
                      }
                    },
                    formatter: function (arg_197) {
                      return arg_197 && arg_197.length ? (v_198 = arg_197[0].value[0], v_199 = new Date(v_198), v_69(v_199.getMonth() + 1) + "-" + v_69(v_199.getDate()) + " " + v_69(v_199.getHours()) + ":" + v_69(v_199.getMinutes())) + "<br/>" + arg_197.map(function (arg_203) {
                        var v_204 = Array.isArray(arg_203.value) ? arg_203.value[1] : arg_203.value;
                        return arg_203.marker + arg_203.seriesName + "：<b>" + v_189.formatNumber(v_204) + (v_189.unit || "") + "</b>";
                      }).join("<br/>") : "";
                      var v_198, v_199;
                    }
                  },
                  legend: v_191 ? {
                    top: 0,
                    right: 0,
                    icon: "roundRect",
                    itemWidth: 8,
                    itemHeight: 8,
                    itemGap: 12,
                    textStyle: {
                      color: "rgba(0,0,0,0.55)",
                      fontSize: 11
                    }
                  } : {
                    show: !1
                  },
                  xAxis: {
                    type: "time",
                    boundaryGap: !1,
                    axisLine: {
                      lineStyle: {
                        color: "#e8ecef"
                      }
                    },
                    axisTick: {
                      show: !1
                    },
                    axisLabel: {
                      color: "rgba(0,0,0,0.4)",
                      fontSize: 11,
                      hideOverlap: !0
                    },
                    splitLine: {
                      show: !1
                    }
                  },
                  yAxis: {
                    type: "value",
                    scale: !0,
                    axisLine: {
                      show: !1
                    },
                    axisTick: {
                      show: !1
                    },
                    axisLabel: {
                      color: "rgba(0,0,0,0.4)",
                      fontSize: 11
                    },
                    splitLine: {
                      lineStyle: {
                        color: "#f2f5f7"
                      }
                    }
                  },
                  series: v_190.map(function (arg_207, arg_208) {
                    return {
                      name: arg_207.name,
                      type: "line",
                      smooth: !0,
                      showSymbol: !1,
                      connectNulls: !0,
                      sampling: "lttb",
                      lineStyle: {
                        width: 2
                      },
                      areaStyle: 0 === arg_208 ? {
                        color: new v_67.graphic.LinearGradient(0, 0, 0, 1, [{
                          offset: 0,
                          color: "rgba(19,194,194,0.22)"
                        }, {
                          offset: 1,
                          color: "rgba(19,194,194,0.01)"
                        }])
                      } : void 0,
                      data: arg_207.data
                    };
                  })
                }, !0);
              } else this.chart.clear();
            }
          },
          formatNumber: function (arg_211) {
            var v_212 = Number(arg_211);
            return isFinite(v_212) ? Math.abs(v_212) >= 10000 ? v_212.toFixed(0) : Number.isInteger(v_212) ? String(v_212) : v_212.toFixed(2) : "-";
          }
        }
      },
      v_71 = (arg_45("9e61"), arg_45("2877")),
      v_72 = Object(v_71.a)(v_70, function () {
        return (0, this._self._c)("div", {
          ref: "chartEl",
          staticClass: "analysis-trend-chart"
        });
      }, [], !1, null, "622a219a", null).exports,
      v_73 = function (arg_215) {
        return arg_215 < 10 ? "0" + arg_215 : "" + arg_215;
      };
    function v_74(arg_217) {
      var v_218 = new Date(arg_217);
      return v_73(v_218.getMonth() + 1) + "-" + v_73(v_218.getDate()) + " " + v_73(v_218.getHours()) + ":" + v_73(v_218.getMinutes());
    }
    function v_75(arg_221) {
      var v_222 = Number(arg_221);
      return isFinite(v_222) ? Math.abs(v_222) >= 1000 ? v_222.toFixed(0) : Number.isInteger(v_222) ? String(v_222) : v_222.toFixed(2) : "-";
    }
    function v_76(arg_225, arg_226) {
      if (arg_225.length <= arg_226) return arg_225;
      for (var v_227 = Math.ceil(arg_225.length / arg_226), v_228 = [], v_229 = 0; v_229 < arg_225.length; v_229 += v_227) v_228.push(arg_225[v_229]);
      return v_228.push(arg_225[arg_225.length - 1]), v_228;
    }
    var v_77 = {
        name: "AIGenerate",
        components: {
          AnalysisTrendChart: v_72
        },
        data: function () {
          return {
            kind: "2d",
            prompt: "",
            loading: !1,
            rawResult: "",
            parsedScene: null,
            parsedFlow: null,
            flowWarnings: [],
            applyingFlow: !1,
            errorMsg: "",
            clampedCount: 0,
            droppedCount: 0,
            kindOptions: [{
              value: "2d",
              label: "2D 画面"
            }, {
              value: "3d",
              label: "3D 场景"
            }, {
              value: "script",
              label: "脚本"
            }, {
              value: "flow",
              label: "流程编排"
            }, {
              value: "analysis",
              label: "数据分析"
            }],
            devices: [],
            devicesLoading: !1,
            devicesLoaded: !1,
            selectedDevices: [],
            pointOptions: [],
            selectedPoints: [],
            pointsLoading: !1,
            rangeKey: "24h",
            rangeOptions: [{
              key: "1h",
              label: "近 1 小时",
              minutes: 60,
              bucket: 1,
              text: "近 1 小时"
            }, {
              key: "24h",
              label: "近 24 小时",
              minutes: 1440,
              bucket: 10,
              text: "近 24 小时"
            }, {
              key: "7d",
              label: "近 7 天",
              minutes: 10080,
              bucket: 60,
              text: "近 7 天"
            }, {
              key: "30d",
              label: "近 30 天",
              minutes: 43200,
              bucket: 240,
              text: "近 30 天"
            }],
            analysisLoading: !1,
            analysisError: "",
            analysisResult: null
          };
        },
        computed: {
          isAnalysis: function () {
            return "analysis" === this.kind;
          },
          primaryActionText: function () {
            return this.isAnalysis ? this.analysisLoading ? "分析中" : "开始分析" : this.loading ? "生成中" : "生成";
          },
          rangeText: function () {
            var v_235 = this,
              v_236 = this.rangeOptions.filter(function (arg_239) {
                return arg_239.key === v_235.rangeKey;
              })[0];
            return v_236 ? v_236.text : "";
          },
          placeholder: function () {
            return "2d" === this.kind ? "例如：生成一个配电室智能监控大屏，包含6台设备状态卡片、实时数据表和趋势分析面板" : "3d" === this.kind ? "例如：生成一个车间数字孪生场景，包含1台中央设备和4台周边机组，地面网格" : "flow" === this.kind ? "例如：创建高温联动排风流程：1号机组温度超过80℃时触发，读取温度点位并判断阈值，超过阈值开启排风机、记录日志；写入失败重试2次，每次间隔3秒；温度恢复到70℃以下时解除告警；保留 True、False、Failure 分支，未明确的设备和点位使用待替换 UUID。" : "analysis" === this.kind ? "例如：分析 1 号机组近 7 天的电流波动，找出异常时段" : "例如：读取 1号机组->电流，超过 80 时写入 1号机组->告警状态，并输出 result 结果";
          },
          kindLabel: function () {
            return "3d" === this.kind ? "3D 场景" : "script" === this.kind ? "脚本" : "flow" === this.kind ? "流程编排" : "analysis" === this.kind ? "数据分析" : "2D 画面";
          },
          charCount: function () {
            return this.prompt ? this.prompt.length : 0;
          },
          examples: function () {
            return "analysis" === this.kind ? ["分析 1号机组电流近 24 小时的波动情况，找出异常时段", "对比各机组温度近 7 天的均值，看有没有明显偏高"] : "3d" === this.kind ? ["生成车间数字孪生，1 台中央设备 + 4 台周边机组，带地面网格", "做一个压风机房三维场景，含 3 台机组与管道连接"] : "script" === this.kind ? ["读取 1号机组->电流，超过 80 时写入 1号机组->告警状态", "每 5 秒采集一次温度，算出平均值并输出 result"] : "flow" === this.kind ? ["温度超过80℃开启排风机，写入失败重试2次并记录日志", "设备离线时触发告警，恢复在线后解除告警并记录恢复时间"] : ["生成配电室智能监控大屏，含 6 台设备状态卡片与趋势面板", "做主煤流运输系统监控画面，带实时数据表与告警列表"];
          },
          resultMeta: function () {
            if (!this.displayResult) return "";
            var v_241 = this.parsedScene && this.parsedScene.components && this.parsedScene.components.cells;
            if ("2d" === this.kind && Array.isArray(v_241)) return v_241.length + " 个组件";
            if ("flow" === this.kind && this.parsedFlow) {
              var v_242 = this.parsedFlow.metadata || {};
              return (v_242.nodes || []).length + (v_242.endpoints || []).length + " 个节点 · " + (v_242.connections || []).length + " 条连线";
            }
            return this.displayResult.length + " 字符";
          },
          displayResult: function () {
            return "2d" === this.kind && this.parsedScene ? JSON.stringify(this.parsedScene, null, 2) : "flow" === this.kind && this.parsedFlow ? JSON.stringify(this.parsedFlow, null, 2) : this.rawResult;
          },
          canExport2D: function () {
            return "2d" === this.kind && this.parsedScene && Array.isArray(this.parsedScene.components.cells) && this.parsedScene.components.cells.length > 0;
          },
          flowSummaryMessage: function () {
            if (!this.parsedFlow) return "";
            var v_245 = this.parsedFlow.metadata || {};
            return "已识别 " + (Array.isArray(v_245.nodes) ? v_245.nodes.length : 0) + " 个处理节点、" + (Array.isArray(v_245.endpoints) ? v_245.endpoints.length : 0) + " 个入口端点、" + (Array.isArray(v_245.connections) ? v_245.connections.length : 0) + " 条连线";
          }
        },
        watch: {
          kind: function (arg_247) {
            "analysis" !== arg_247 || this.devicesLoaded || this.loadDevices(), this.rawResult = "", this.parsedScene = null, this.parsedFlow = null, this.flowWarnings = [], this.errorMsg = "";
          }
        },
        methods: {
          onPrimaryAction: function () {
            this.isAnalysis ? this.runAnalysis() : this.generate();
          },
          useExample: function (arg_249) {
            this.prompt = arg_249;
          },
          copyResult: function () {
            var v_251 = this,
              v_252 = this.displayResult;
            if (v_252) {
              var v_253 = function () {
                  return v_251.$message.success("已复制到剪贴板");
                },
                v_254 = function () {
                  var v_259 = document.createElement("textarea");
                  v_259.value = v_252, v_259.style.position = "fixed", v_259.style.opacity = "0", document.body.appendChild(v_259), v_259.select();
                  try {
                    document.execCommand("copy"), v_253();
                  } catch (v_261) {
                    v_251.$message.error("复制失败，请手动选择内容复制");
                  }
                  document.body.removeChild(v_259);
                };
              navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(v_252).then(v_253).catch(v_254) : v_254();
            }
          },
          loadDevices: function () {
            var v_263 = this;
            return Object(v_49.a)(Object(v_48.a)().mark(function v_265() {
              var v_266, v_267, v_268, v_269, v_270;
              return Object(v_48.a)().wrap(function (arg_277) {
                for (;;) switch (arg_277.prev = arg_277.next) {
                  case 0:
                    return v_263.devicesLoading = !0, arg_277.prev = 1, arg_277.next = 4, Object(v_55.j)();
                  case 4:
                    v_266 = arg_277.sent, v_267 = v_266 && v_266.data ? v_266.data : v_266, v_268 = v_267 && Array.isArray(v_267.list) ? v_267.list : [], v_269 = [], (v_270 = function (arg_279) {
                      Array.isArray(arg_279) && arg_279.forEach(function (arg_281) {
                        if (arg_281) {
                          var v_282 = Array.isArray(arg_281.children) ? arg_281.children : [];
                          v_282.length ? v_270(v_282) : arg_281.key && v_269.push({
                            value: arg_281.key,
                            label: arg_281.text || arg_281.key
                          });
                        }
                      });
                    })(v_268), v_263.devices = v_269, v_263.devicesLoaded = !0, arg_277.next = 17;
                    break;
                  case 14:
                    arg_277.prev = 14, arg_277.t0 = arg_277.catch(1), v_263.$message.error("读取设备清单失败：" + (arg_277.t0 && arg_277.t0.message ? arg_277.t0.message : arg_277.t0));
                  case 17:
                    return arg_277.prev = 17, v_263.devicesLoading = !1, arg_277.finish(17);
                  case 20:
                  case "end":
                    return arg_277.stop();
                }
              }, v_265, null, [[1, 14, 17, 20]]);
            }))();
          },
          onDevicesChange: function (arg_285) {
            this.selectedDevices = Array.isArray(arg_285) ? arg_285 : [], this.loadDataPoints();
          },
          onPointsChange: function (arg_287) {
            this.selectedPoints = Array.isArray(arg_287) ? arg_287 : [];
          },
          loadDataPoints: function () {
            var v_289 = this;
            return Object(v_49.a)(Object(v_48.a)().mark(function v_291() {
              var v_292, v_293, v_294;
              return Object(v_48.a)().wrap(function (arg_299) {
                for (;;) switch (arg_299.prev = arg_299.next) {
                  case 0:
                    if (v_289.pointOptions = [], v_289.selectedPoints = [], v_289.selectedDevices.length) {
                      arg_299.next = 4;
                      break;
                    }
                    return arg_299.abrupt("return");
                  case 4:
                    v_289.pointsLoading = !0, arg_299.prev = 5, v_292 = [], v_293 = Object(v_48.a)().mark(function v_301() {
                      var v_302, v_303, v_304, v_305;
                      return Object(v_48.a)().wrap(function (arg_311) {
                        for (;;) switch (arg_311.prev = arg_311.next) {
                          case 0:
                            return v_302 = v_289.selectedDevices[v_294], v_303 = (v_289.devices.filter(function (arg_313) {
                              return arg_313.value === v_302;
                            })[0] || {}).label || "", arg_311.next = 4, Object(v_55.b)({
                              SelectDevice: [v_302],
                              getType: 2
                            });
                          case 4:
                            v_304 = arg_311.sent, v_305 = v_304 && v_304.data ? v_304.data : v_304, (v_305 && Array.isArray(v_305.list) ? v_305.list : []).forEach(function (arg_315) {
                              (arg_315 && Array.isArray(arg_315.DataList) ? arg_315.DataList : []).forEach(function (arg_317) {
                                if (arg_317 && arg_317.uuid) {
                                  var v_318 = arg_317.name || arg_317.uuid;
                                  v_292.push({
                                    value: arg_317.uuid,
                                    label: v_303 ? v_303 + " · " + v_318 : v_318,
                                    name: v_318,
                                    unit: arg_317.unit || arg_317.Unit || arg_317.data_unit || "",
                                    deviceUuid: v_302,
                                    modelDataUuid: arg_317.uuid
                                  });
                                }
                              });
                            });
                          case 8:
                          case "end":
                            return arg_311.stop();
                        }
                      }, v_301);
                    }), v_294 = 0;
                  case 9:
                    if (!(v_294 < v_289.selectedDevices.length)) {
                      arg_299.next = 14;
                      break;
                    }
                    return arg_299.delegateYield(v_293(), "t0", 11);
                  case 11:
                    v_294 += 1, arg_299.next = 9;
                    break;
                  case 14:
                    v_289.pointOptions = v_292, v_292.length || v_289.$message.warning("所选设备没有开启「记录」的数据点，无法做历史分析"), arg_299.next = 21;
                    break;
                  case 18:
                    arg_299.prev = 18, arg_299.t1 = arg_299.catch(5), v_289.$message.error("读取数据点失败：" + (arg_299.t1 && arg_299.t1.message ? arg_299.t1.message : arg_299.t1));
                  case 21:
                    return arg_299.prev = 21, v_289.pointsLoading = !1, arg_299.finish(21);
                  case 24:
                  case "end":
                    return arg_299.stop();
                }
              }, v_291, null, [[5, 18, 21, 24]]);
            }))();
          },
          detectRange: function (arg_321) {
            return arg_321 ? /(近|最近|过去)?\s*(30\s*天|30日|一个月)/.test(arg_321) ? "30d" : /(近|最近|过去)?\s*(7\s*天|7日|七日|一周)/.test(arg_321) ? "7d" : /(近|最近|过去)?\s*(24\s*小时|1\s*天|一天|今日|今天|昨天)/.test(arg_321) ? "24h" : /(近|最近|过去)?\s*(1\s*小时|一小时|60\s*分钟)/.test(arg_321) ? "1h" : "" : "";
          },
          autoMatchPoints: function (arg_323) {
            if (!arg_323 || !this.pointOptions.length) return [];
            var v_324 = this.pointOptions.filter(function (arg_327) {
              return arg_327.name && arg_323.indexOf(arg_327.name) > -1;
            });
            return v_324.length ? v_324.map(function (arg_329) {
              return arg_329.value;
            }) : this.pointOptions.filter(function (arg_331) {
              return arg_331.label && arg_323.indexOf(arg_331.label.split(" · ")[0]) > -1;
            }).slice(0, 3).map(function (arg_333) {
              return arg_333.value;
            });
          },
          rerunAnalysis: function () {
            this.runAnalysis();
          },
          runAnalysis: function () {
            var v_335 = this;
            return Object(v_49.a)(Object(v_48.a)().mark(function v_337() {
              var v_338, v_339, v_340, v_341, v_342, v_343, v_344, v_345, v_346;
              return Object(v_48.a)().wrap(function (arg_357) {
                for (;;) switch (arg_357.prev = arg_357.next) {
                  case 0:
                    if (v_335.analysisError = "", !v_335.analysisLoading) {
                      arg_357.next = 3;
                      break;
                    }
                    return arg_357.abrupt("return");
                  case 3:
                    if ((v_338 = v_335.detectRange(v_335.prompt)) && (v_335.rangeKey = v_338), v_335.selectedPoints.length || !v_335.prompt.trim()) {
                      arg_357.next = 17;
                      break;
                    }
                    if (v_335.devicesLoaded) {
                      arg_357.next = 9;
                      break;
                    }
                    return arg_357.next = 9, v_335.loadDevices();
                  case 9:
                    if (v_335.selectedDevices.length) {
                      arg_357.next = 15;
                      break;
                    }
                    if (!(v_339 = v_335.devices.filter(function (arg_359) {
                      return v_335.prompt.indexOf(arg_359.label) > -1;
                    })[0])) {
                      arg_357.next = 15;
                      break;
                    }
                    return v_335.selectedDevices = [v_339.value], arg_357.next = 15, v_335.loadDataPoints();
                  case 15:
                    (v_340 = v_335.autoMatchPoints(v_335.prompt)).length && (v_335.selectedPoints = v_340);
                  case 17:
                    if (v_335.selectedPoints.length) {
                      arg_357.next = 20;
                      break;
                    }
                    return v_335.$message.warning("请先选择要分析的数据点"), arg_357.abrupt("return");
                  case 20:
                    if ((v_341 = v_335.pointOptions.filter(function (arg_361) {
                      return v_335.selectedPoints.indexOf(arg_361.value) > -1;
                    })).length) {
                      arg_357.next = 24;
                      break;
                    }
                    return v_335.$message.warning("所选数据点已失效，请重新选择"), arg_357.abrupt("return");
                  case 24:
                    return v_342 = v_335.rangeOptions.filter(function (arg_363) {
                      return arg_363.key === v_335.rangeKey;
                    })[0] || v_335.rangeOptions[1], v_335.analysisLoading = !0, arg_357.prev = 26, v_343 = v_341.map(function (arg_365) {
                      return {
                        DeviceUuid: arg_365.deviceUuid,
                        ModelDataUuid: arg_365.modelDataUuid
                      };
                    }), arg_357.next = 30, Object(v_54.e)({
                      TimeIn: v_342.bucket || 10,
                      HistoryTime: v_342.minutes,
                      List: v_343
                    });
                  case 30:
                    if (v_344 = arg_357.sent, !(v_345 = v_344 && v_344.data ? v_344.data : v_344) || 0 === v_345.code) {
                      arg_357.next = 36;
                      break;
                    }
                    return v_335.analysisError = v_345 && v_345.msg || "读取历史数据失败", v_335.analysisResult = null, arg_357.abrupt("return");
                  case 36:
                    v_346 = v_345 && Array.isArray(v_345.data) ? v_345.data : [], v_335.analysisResult = v_335.buildAnalysis(v_346, v_341, v_342), v_335.analysisResult.series.length || (v_335.analysisError = "所选时间范围内没有历史数据：请确认数据点已开启「记录」，或换一个更长的时间范围"), arg_357.next = 45;
                    break;
                  case 41:
                    arg_357.prev = 41, arg_357.t0 = arg_357.catch(26), v_335.analysisError = "读取历史数据失败：" + (arg_357.t0 && arg_357.t0.message ? arg_357.t0.message : arg_357.t0), v_335.analysisResult = null;
                  case 45:
                    return arg_357.prev = 45, v_335.analysisLoading = !1, arg_357.finish(45);
                  case 48:
                  case "end":
                    return arg_357.stop();
                }
              }, v_337, null, [[26, 41, 45, 48]]);
            }))();
          },
          buildAnalysis: function (arg_367, arg_368, arg_369) {
            var v_370 = {},
              v_371 = [];
            arg_368.forEach(function (arg_401) {
              var v_402 = arg_401.deviceUuid + "|" + arg_401.modelDataUuid;
              v_370[v_402] = {
                key: v_402,
                name: arg_401.label,
                unit: arg_401.unit || "",
                values: []
              }, v_371.push(v_402);
            }), arg_367.forEach(function (arg_405) {
              if (arg_405) {
                var v_406 = arg_405.DeviceUuid || arg_405.device_uuid,
                  v_407 = arg_405.ModelDataUuid || arg_405.model_data_uuid,
                  v_408 = v_370[v_406 + "|" + v_407];
                if (v_408) {
                  var v_409 = new Date(arg_405.RecordTime || arg_405.record_time).getTime(),
                    v_410 = void 0 !== arg_405.DataValue && null !== arg_405.DataValue ? arg_405.DataValue : arg_405.data_value,
                    v_411 = Number(v_410);
                  isFinite(v_409) && isFinite(v_411) && v_408.values.push([v_409, v_411]);
                }
              }
            });
            var v_372 = [],
              v_373 = [],
              v_374 = 0,
              v_375 = "";
            v_371.forEach(function (arg_419) {
              var v_420 = v_370[arg_419];
              if (v_420.values.sort(function (arg_433, arg_434) {
                return arg_433[0] - arg_434[0];
              }), v_420.values.length) {
                v_374 += v_420.values.length, !v_375 && v_420.unit && (v_375 = v_420.unit);
                var v_421 = 0,
                  v_422 = -1 / 0,
                  v_423 = 1 / 0,
                  v_424 = 0,
                  v_425 = 0;
                v_420.values.forEach(function (arg_437) {
                  v_421 += arg_437[1], arg_437[1] > v_422 && (v_422 = arg_437[1], v_424 = arg_437[0]), arg_437[1] < v_423 && (v_423 = arg_437[1], v_425 = arg_437[0]);
                }), v_420.stats = {
                  avg: v_421 / v_420.values.length,
                  max: v_422,
                  min: v_423,
                  maxTime: v_424,
                  minTime: v_425,
                  count: v_420.values.length,
                  first: v_420.values[0][1],
                  last: v_420.values[v_420.values.length - 1][1]
                }, v_372.push({
                  name: v_420.name,
                  unit: v_420.unit,
                  data: v_76(v_420.values, 400)
                }), v_373.push({
                  key: arg_419,
                  name: v_420.name,
                  avg: v_75(v_420.stats.avg),
                  max: v_75(v_422),
                  min: v_75(v_423),
                  count: v_420.stats.count
                });
              }
            });
            var v_376 = [],
              v_377 = [],
              v_378 = null;
            if (v_371.forEach(function (arg_439) {
              !v_378 && v_370[arg_439].values.length && (v_378 = v_370[arg_439]);
            }), v_378) {
              var v_379 = v_378.stats,
                v_380 = v_379.max - v_379.min,
                v_381 = 0 !== v_379.avg ? v_380 / Math.abs(v_379.avg) * 100 : 0;
              v_376.push({
                label: "平均值",
                value: v_75(v_379.avg),
                unit: v_378.unit,
                sub: v_378.name,
                tone: ""
              }), v_376.push({
                label: "最高值",
                value: v_75(v_379.max),
                unit: v_378.unit,
                sub: v_74(v_379.maxTime),
                tone: "is-high"
              }), v_376.push({
                label: "最低值",
                value: v_75(v_379.min),
                unit: v_378.unit,
                sub: v_74(v_379.minTime),
                tone: "is-low"
              }), v_376.push({
                label: "波动幅度",
                value: v_381.toFixed(1),
                unit: "%",
                sub: "极差 " + v_75(v_380) + (v_378.unit || ""),
                tone: v_381 > 30 ? "is-warn" : ""
              });
              var v_382 = 0 !== v_379.first ? (v_379.last - v_379.first) / Math.abs(v_379.first) * 100 : 0,
                v_383 = "整体保持平稳";
              v_382 > 3 ? v_383 = "整体呈上升趋势" : v_382 < -3 && (v_383 = "整体呈下降趋势"), v_377.push(arg_369.text + "共采集 " + v_379.count + " 条记录，" + v_378.name + " 平均 " + v_75(v_379.avg) + (v_378.unit || "") + "，区间" + v_383 + (Math.abs(v_382) >= 0.1 ? "（" + (v_382 > 0 ? "+" : "") + v_382.toFixed(1) + "%）" : "") + "。"), v_377.push("峰值 " + v_75(v_379.max) + (v_378.unit || "") + " 出现在 " + v_74(v_379.maxTime) + "，谷值 " + v_75(v_379.min) + (v_378.unit || "") + " 出现在 " + v_74(v_379.minTime) + "。"), v_381 > 30 ? v_377.push("波动幅度达 " + v_381.toFixed(1) + "%，波动较大，建议结合工况或告警记录排查异常时段。") : v_381 < 5 && v_377.push("波动幅度仅 " + v_381.toFixed(1) + "%，运行较为稳定。"), v_372.length > 1 && v_377.push("本次共对比 " + v_372.length + " 个数据点，各点的平均/极值见上方统计表。");
            }
            return {
              series: v_372,
              table: v_373,
              kpis: v_376,
              insights: v_377,
              unit: v_375,
              sampleCount: v_374,
              summary: arg_368.length + " 个数据点 · " + arg_369.text
            };
          },
          fetchDataSources: function () {
            return Object(v_49.a)(Object(v_48.a)().mark(function v_441() {
              var v_442, v_443;
              return Object(v_48.a)().wrap(function (arg_447) {
                for (;;) switch (arg_447.prev = arg_447.next) {
                  case 0:
                    return arg_447.prev = 0, arg_447.next = 3, Object(v_50.i)();
                  case 3:
                    if (v_442 = arg_447.sent, !(v_443 = v_442 && v_442.data ? v_442.data : v_442) || 0 !== v_443.code || !Array.isArray(v_443.result)) {
                      arg_447.next = 7;
                      break;
                    }
                    return arg_447.abrupt("return", v_443.result);
                  case 7:
                    arg_447.next = 11;
                    break;
                  case 9:
                    arg_447.prev = 9, arg_447.t0 = arg_447.catch(0);
                  case 11:
                    return arg_447.abrupt("return", []);
                  case 12:
                  case "end":
                    return arg_447.stop();
                }
              }, v_441, null, [[0, 9]]);
            }))();
          },
          fetchFlowContext: function () {
            var v_449 = this;
            return Object(v_49.a)(Object(v_48.a)().mark(function v_451() {
              var v_452, v_453, v_454, v_455, v_456;
              return Object(v_48.a)().wrap(function (arg_463) {
                for (;;) switch (arg_463.prev = arg_463.next) {
                  case 0:
                    return v_452 = {
                      components: [],
                      dataSources: []
                    }, arg_463.next = 3, Promise.allSettled([Object(v_51.d)(), v_449.fetchDataSources()]);
                  case 3:
                    return "fulfilled" === (v_453 = arg_463.sent)[0].status && (v_454 = v_453[0].value, v_455 = v_454 && v_454.data ? v_454.data : v_454, v_456 = v_455 && Array.isArray(v_455.data) ? v_455.data : [], v_452.components = v_456.map(function (arg_465) {
                      var v_466 = {
                        type: arg_465.type,
                        label: arg_465.labelCn || arg_465.label || arg_465.type,
                        description: arg_465.descCn || arg_465.desc || "",
                        category: arg_465.category || arg_465.sourceCategory || "",
                        relationTypes: arg_465.relationTypes || [],
                        componentKind: arg_465.componentKind || "",
                        unsafe: Boolean(arg_465.unsafe),
                        notInput: Boolean(arg_465.notInput),
                        notOutput: Boolean(arg_465.notOutput),
                        fields: (arg_465.fields || []).map(function (arg_469) {
                          return v_449.flowPromptField(arg_469);
                        }),
                        routerForm: arg_465.routerForm || arg_465.router || null
                      };
                      return "ai/agent" === arg_465.type && Array.isArray(arg_465.toolOptions) && (v_466.toolOptions = arg_465.toolOptions), 0 === String(arg_465.type || "").indexOf("ai/") && (v_466.aiProviders = arg_465.aiProviders || [], v_466.aiEmbeddingProviders = arg_465.aiEmbeddingProviders || []), v_466;
                    })), "fulfilled" === v_453[1].status && (v_452.dataSources = v_453[1].value), arg_463.abrupt("return", v_452);
                  case 7:
                  case "end":
                    return arg_463.stop();
                }
              }, v_451);
            }))();
          },
          flowPromptField: function (arg_471) {
            var v_472 = this,
              v_473 = {};
            if (["name", "type", "label", "labelCn", "desc", "descCn", "required", "defaultValue", "rules", "ref", "hide", "multiple", "unique", "caseType", "widget", "group", "dependsOn", "strategy", "providerType", "validate", "placeholder", "rows", "tableColumn", "refCanvasEndpoints", "showWhenRef"].forEach(function (arg_479) {
              arg_471 && void 0 !== arg_471[arg_479] && null !== arg_471[arg_479] && (v_473[arg_479] = arg_471[arg_479]);
            }), arg_471 && arg_471.component) {
              var v_474 = arg_471.component;
              v_473.component = {}, ["type", "options", "multiple", "allowCreate", "filterable", "clearable"].forEach(function (arg_481) {
                void 0 !== v_474[arg_481] && null !== v_474[arg_481] && (v_473.component[arg_481] = v_474[arg_481]);
              });
            }
            return arg_471 && Array.isArray(arg_471.fields) && (v_473.fields = arg_471.fields.map(function (arg_483) {
              return v_472.flowPromptField(arg_483);
            })), v_473;
          },
          generate: function () {
            var v_485 = this;
            return Object(v_49.a)(Object(v_48.a)().mark(function v_487() {
              var v_488, v_489, v_490, v_491;
              return Object(v_48.a)().wrap(function (arg_497) {
                for (;;) switch (arg_497.prev = arg_497.next) {
                  case 0:
                    if (v_485.errorMsg = "", v_485.prompt.trim()) {
                      arg_497.next = 4;
                      break;
                    }
                    return v_485.$message.warning("请输入需求描述"), arg_497.abrupt("return");
                  case 4:
                    if (!v_485.loading) {
                      arg_497.next = 6;
                      break;
                    }
                    return arg_497.abrupt("return");
                  case 6:
                    if (v_485.loading = !0, v_485.rawResult = "", v_485.parsedScene = null, v_485.parsedFlow = null, v_485.flowWarnings = [], v_485.clampedCount = 0, v_485.droppedCount = 0, arg_497.prev = 13, "2d" !== v_485.kind) {
                      arg_497.next = 20;
                      break;
                    }
                    return arg_497.next = 17, Object(v_50.c)({
                      prompt: v_485.prompt,
                      canvas: {
                        width: 1920,
                        height: 1080
                      },
                      mode: "replace",
                      currentLayer: {},
                      currentComponents: {},
                      images: [],
                      availableShapes: []
                    });
                  case 17:
                    v_488 = arg_497.sent, arg_497.next = 43;
                    break;
                  case 20:
                    if ("3d" !== v_485.kind) {
                      arg_497.next = 26;
                      break;
                    }
                    return arg_497.next = 23, Object(v_50.d)({
                      prompt: v_485.prompt,
                      canvas: {
                        width: 1920,
                        height: 1080
                      },
                      mode: "replace",
                      currentScene: {}
                    });
                  case 23:
                    v_488 = arg_497.sent, arg_497.next = 43;
                    break;
                  case 26:
                    if ("flow" !== v_485.kind) {
                      arg_497.next = 37;
                      break;
                    }
                    return arg_497.next = 29, v_485.fetchFlowContext();
                  case 29:
                    if ((v_489 = arg_497.sent).components.length) {
                      arg_497.next = 32;
                      break;
                    }
                    throw new Error("加载流程组件清单失败，请刷新页面后重试");
                  case 32:
                    return arg_497.next = 34, Object(v_50.e)({
                      prompt: v_485.prompt,
                      flowContext: v_489
                    });
                  case 34:
                    v_488 = arg_497.sent, arg_497.next = 43;
                    break;
                  case 37:
                    return arg_497.next = 39, v_485.fetchDataSources();
                  case 39:
                    return v_490 = arg_497.sent, arg_497.next = 42, Object(v_50.g)({
                      prompt: v_485.prompt,
                      scriptType: "custom",
                      dataSources: v_490
                    });
                  case 42:
                    v_488 = arg_497.sent;
                  case 43:
                    (v_491 = v_488 && v_488.data ? v_488.data : v_488).code && 0 !== v_491.code ? v_485.errorMsg = v_491.msg || "生成失败" : (v_485.rawResult = "string" == typeof v_491.result ? v_491.result : JSON.stringify(v_491.result, null, 2), "flow" === v_485.kind ? v_485.applyParsedFlow() : v_485.applyParsedScene()), arg_497.next = 50;
                    break;
                  case 47:
                    arg_497.prev = 47, arg_497.t0 = arg_497.catch(13), v_485.errorMsg = "调用生成服务失败：" + (arg_497.t0 && arg_497.t0.message ? arg_497.t0.message : arg_497.t0);
                  case 50:
                    return arg_497.prev = 50, v_485.loading = !1, arg_497.finish(50);
                  case 53:
                  case "end":
                    return arg_497.stop();
                }
              }, v_487, null, [[13, 47, 50, 53]]);
            }))();
          },
          parseJsonResult: function (arg_499) {
            var v_500 = String(arg_499 || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
            try {
              return JSON.parse(v_500);
            } catch (v_507) {
              var v_501 = v_500.indexOf("{"),
                v_502 = v_500.lastIndexOf("}");
              if (v_501 >= 0 && v_502 > v_501) return JSON.parse(v_500.slice(v_501, v_502 + 1));
              throw v_507;
            }
          },
          applyParsedFlow: function () {
            var v_509;
            try {
              v_509 = this.parseJsonResult(this.rawResult);
            } catch (v_513) {
              return this.parsedFlow = null, this.flowWarnings = [], void (this.errorMsg = "AI 返回的流程不是有效 JSON：" + (v_513 && v_513.message ? v_513.message : v_513));
            }
            var v_510 = this.validateFlowDsl(v_509);
            this.parsedFlow = v_510.flow, this.flowWarnings = v_510.warnings, this.errorMsg = v_510.error || "", v_510.error && (this.parsedFlow = null);
          },
          validateFlowDsl: function (arg_515) {
            var v_516 = this,
              v_517 = [],
              v_518 = arg_515 && "object" === Object(v_47.a)(arg_515) ? JSON.parse(JSON.stringify(arg_515)) : null;
            if (!v_518 || !v_518.ruleChain || !v_518.metadata) return {
              flow: null,
              error: "流程必须包含 ruleChain 和 metadata",
              warnings: v_517
            };
            var v_519 = v_518.metadata;
            Array.isArray(v_519.nodes) || (v_519.nodes = []), Array.isArray(v_519.endpoints) || (v_519.endpoints = []), Array.isArray(v_519.connections) || (v_519.connections = []);
            var v_520 = v_519.nodes.concat(v_519.endpoints);
            if (!v_520.length) return {
              flow: null,
              error: "流程至少需要一个处理节点或入口端点",
              warnings: v_517
            };
            var v_521 = ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/deviceStatusInput", "ism/staleDetector"];
            if (!v_520.some(function (arg_541) {
              return arg_541 && ("ec" === arg_541.componentKind || v_521.indexOf(arg_541.type) >= 0 || 0 === String(arg_541.type || "").indexOf("endpoint/"));
            })) return {
              flow: null,
              error: "流程缺少入口节点，请描述设备数据、告警、状态、定时或外部请求触发方式",
              warnings: v_517
            };
            for (var v_522, v_523 = new Set(), v_524 = function () {
                var v_543 = v_520[v_525];
                if (!v_543 || !String(v_543.id || "").trim()) return {
                  v: {
                    flow: null,
                    error: "流程存在缺少 id 的节点",
                    warnings: v_517
                  }
                };
                if (v_523.has(v_543.id)) return {
                  v: {
                    flow: null,
                    error: "流程存在重复节点 id：" + v_543.id,
                    warnings: v_517
                  }
                };
                if (v_523.add(v_543.id), !String(v_543.type || "").trim()) return {
                  v: {
                    flow: null,
                    error: "节点 " + v_543.id + " 缺少 type",
                    warnings: v_517
                  }
                };
                v_543.name = v_543.name || v_543.id, v_543.debugMode = !1 !== v_543.debugMode, v_543.additionalInfo = Object.assign({}, v_543.additionalInfo || {}), null != v_543.x && null == v_543.additionalInfo.layoutX && (v_543.additionalInfo.layoutX = Number(v_543.x) || 100), null != v_543.y && null == v_543.additionalInfo.layoutY && (v_543.additionalInfo.layoutY = Number(v_543.y) || 140), null == v_543.additionalInfo.layoutX && (v_543.additionalInfo.layoutX = 100 + v_525 % 6 * 220), null == v_543.additionalInfo.layoutY && (v_543.additionalInfo.layoutY = 140 + 120 * Math.floor(v_525 / 6));
                var v_544 = v_543.configuration || {};
                ["deviceUuid", "dataUuid", "dataUuids"].some(function (arg_547) {
                  return v_516.isFlowPlaceholder(v_544[arg_547]);
                }) && v_517.push(v_543.name + " 含待替换设备或点位 UUID");
              }, v_525 = 0; v_525 < v_520.length; v_525 += 1) if (v_522 = v_524()) return v_522.v;
            for (var v_526 = 0; v_526 < v_519.connections.length; v_526 += 1) {
              var v_527 = v_519.connections[v_526];
              if (!v_527 || !v_523.has(v_527.fromId) || !v_523.has(v_527.toId)) return {
                flow: null,
                error: "连线引用了不存在的节点：" + (v_527 && v_527.fromId) + " → " + (v_527 && v_527.toId),
                warnings: v_517
              };
              v_527.type = v_527.type || "Success";
            }
            return v_519.endpoints.forEach(function (arg_549) {
              (arg_549.routers || []).forEach(function (arg_551) {
                var v_552 = arg_551 && arg_551.to && (arg_551.to.path || arg_551.to.to);
                if (v_552 && String(v_552).indexOf(":") >= 0) {
                  var v_553 = String(v_552).split(":").pop();
                  v_553 && !v_523.has(v_553) && v_517.push((arg_549.name || arg_549.id) + " 的路由目标不存在：" + v_553);
                }
              });
            }), v_518.ruleChain = {
              id: String(v_518.ruleChain.id || "ai-flow-" + Date.now()),
              name: String(v_518.ruleChain.name || this.prompt.slice(0, 30) || "AI 流程"),
              root: !1 !== v_518.ruleChain.root
            }, {
              flow: v_518,
              error: "",
              warnings: v_517
            };
          },
          isFlowPlaceholder: function (arg_557) {
            var v_558 = this;
            return Array.isArray(arg_557) ? arg_557.some(function (arg_561) {
              return v_558.isFlowPlaceholder(arg_561);
            }) : "string" == typeof arg_557 && (!arg_557.trim() || /<[^>]+>|待替换|请替换|uuid/i.test(arg_557));
          },
          applyFlow: function () {
            var v_563 = this;
            return Object(v_49.a)(Object(v_48.a)().mark(function v_565() {
              var v_566, v_567, v_568, v_569, v_570, v_571, v_572;
              return Object(v_48.a)().wrap(function (arg_581) {
                for (;;) switch (arg_581.prev = arg_581.next) {
                  case 0:
                    if (v_563.parsedFlow) {
                      arg_581.next = 3;
                      break;
                    }
                    return v_563.$message.error("没有可保存的有效流程"), arg_581.abrupt("return");
                  case 3:
                    return v_563.applyingFlow = !0, arg_581.prev = 4, v_566 = v_563.parsedFlow.metadata || {}, v_567 = (v_566.nodes || []).length + (v_566.endpoints || []).length, arg_581.next = 9, Object(v_51.g)({
                      FlowUuid: "",
                      Name: v_563.parsedFlow.ruleChain.name || v_563.prompt.slice(0, 30) || "AI 流程",
                      Description: "AI 生成流程：" + v_567 + " 个节点，" + (v_566.connections || []).length + " 条连线",
                      Status: 0,
                      Version: 0,
                      DraftJSON: JSON.stringify(v_563.parsedFlow)
                    });
                  case 9:
                    if (v_568 = arg_581.sent, v_569 = v_568 && v_568.data ? v_568.data : v_568, v_570 = v_569 && v_569.data ? v_569.data : v_569, (v_571 = v_570 && (v_570.FlowUuid || v_570.flowUuid || v_570.uuid)) && (!v_569 || void 0 === v_569.code || 0 === v_569.code)) {
                      arg_581.next = 15;
                      break;
                    }
                    throw new Error(v_569 && (v_569.msg || v_569.message) || "保存流程草稿失败");
                  case 15:
                    v_563.$message.success("流程草稿已保存，正在打开设计器"), v_563.$router.push("/FlowDesigner/" + v_571), arg_581.next = 23;
                    break;
                  case 19:
                    arg_581.prev = 19, arg_581.t0 = arg_581.catch(4), v_572 = arg_581.t0 && arg_581.t0.response && arg_581.t0.response.data, v_563.$message.error(v_572 && (v_572.msg || v_572.message) || arg_581.t0.message || "保存流程草稿失败");
                  case 23:
                    return arg_581.prev = 23, v_563.applyingFlow = !1, arg_581.finish(23);
                  case 26:
                  case "end":
                    return arg_581.stop();
                }
              }, v_565, null, [[4, 19, 23, 26]]);
            }))();
          },
          parseScene: function (arg_583) {
            try {
              return Object(v_66.c)(arg_583);
            } catch (v_585) {
              return null;
            }
          },
          validate2DScene: function (arg_587) {
            var v_588 = arg_587 && arg_587.layer ? arg_587.layer : {},
              v_589 = Number(v_588.width) || 1920,
              v_590 = Number(v_588.height) || 1080,
              v_591 = arg_587 && arg_587.components && Array.isArray(arg_587.components.cells) ? arg_587.components.cells : [];
            if (!Number.isFinite(v_589) || !Number.isFinite(v_590) || v_589 <= 0 || v_590 <= 0) return "AI 返回的画布尺寸无效";
            for (var v_592 = 0; v_592 < v_591.length; v_592 += 1) {
              var v_593 = v_591[v_592] || {},
                v_594 = Number(v_593.x),
                v_595 = Number(v_593.y),
                v_596 = Number(v_593.width),
                v_597 = Number(v_593.height);
              if (!v_593.shape || ![v_594, v_595, v_596, v_597].every(Number.isFinite) || v_596 <= 0 || v_597 <= 0) return "第 " + (v_592 + 1) + " 个组件的 shape、坐标或尺寸无效";
              if (v_594 < 0 || v_595 < 0 || v_594 + v_596 > v_589 || v_595 + v_597 > v_590) return "第 " + (v_592 + 1) + " 个组件超出画布边界";
            }
            return "";
          },
          applyParsedScene: function () {
            if ("2d" === this.kind) {
              var v_609;
              try {
                v_609 = Object(v_66.c)(this.rawResult);
              } catch (v_623) {
                return this.parsedScene = null, this.clampedCount = 0, this.droppedCount = 0, void (this.errorMsg = v_623 && v_623.message ? v_623.message : String(v_623));
              }
              if (!v_609 || !v_609.components || !Array.isArray(v_609.components.cells)) return this.parsedScene = null, void (this.errorMsg = "AI 返回的内容不是有效的 2D 场景 JSON（缺少 components.cells），无法导出。原始内容见下方。");
              var v_610 = v_609.layer || {},
                v_611 = {
                  width: Number(v_610.width) || 1920,
                  height: Number(v_610.height) || 1080
                },
                v_612 = Object(v_66.a)(v_609, v_611),
                v_613 = v_612.clamped,
                v_614 = v_612.dropped;
              this.clampedCount = v_613.length, this.droppedCount = v_614.length;
              var v_615 = this.validate2DScene(v_609);
              if (v_615) return this.parsedScene = null, void (this.errorMsg = v_615);
              this.parsedScene = Object(v_65.b)({
                layer: v_610,
                components: v_609.components
              }), this.errorMsg = "";
            } else this.parsedScene = null;
          },
          apply2D: function () {
            var v_625 = this;
            return Object(v_49.a)(Object(v_48.a)().mark(function v_627() {
              return Object(v_48.a)().wrap(function (arg_629) {
                for (;;) switch (arg_629.prev = arg_629.next) {
                  case 0:
                    if (v_625.parsedScene) {
                      arg_629.next = 3;
                      break;
                    }
                    return v_625.$message.error("生成结果不是有效的 2D 场景 JSON"), arg_629.abrupt("return");
                  case 3:
                    return arg_629.next = 5, v_625.createAndOpen2D(v_625.parsedScene);
                  case 5:
                  case "end":
                    return arg_629.stop();
                }
              }, v_627);
            }))();
          },
          createAndOpen2D: function (arg_631) {
            var v_632 = this;
            return Object(v_49.a)(Object(v_48.a)().mark(function v_635() {
              var v_636, v_637, v_638, v_639;
              return Object(v_48.a)().wrap(function (arg_645) {
                for (;;) switch (arg_645.prev = arg_645.next) {
                  case 0:
                    return arg_645.prev = 0, arg_645.next = 3, Object(v_52.m)({
                      name: v_632.prompt.slice(0, 30),
                      DisplayType: 1
                    });
                  case 3:
                    if (v_636 = arg_645.sent, v_637 = v_636 && v_636.data ? v_636.data : v_636, v_638 = v_637.DisplayModelUid) {
                      arg_645.next = 9;
                      break;
                    }
                    return v_632.$message.error("创建组态失败：未返回模型ID（code=" + v_637.code + "）"), arg_645.abrupt("return", !1);
                  case 9:
                    return arg_645.next = 11, v_632.fetchDefaultPageId(v_638);
                  case 11:
                    if (v_639 = arg_645.sent) {
                      arg_645.next = 14;
                      break;
                    }
                    return arg_645.abrupt("return", !1);
                  case 14:
                    return arg_645.next = 16, Object(v_52.t)({
                      muid: v_638,
                      pageid: v_639,
                      saveData: {
                        layer: arg_631.layer || {
                          width: 1920,
                          height: 1080,
                          backColor: "#061321"
                        },
                        components: arg_631.components
                      }
                    });
                  case 16:
                    return v_632.$message.success("已生成，正在打开编辑器"), v_632.$router.push("/DisPlayEditor/" + v_638), arg_645.abrupt("return", !0);
                  case 21:
                    return arg_645.prev = 21, arg_645.t0 = arg_645.catch(0), v_632.$message.error("应用失败：" + (arg_645.t0 && arg_645.t0.message ? arg_645.t0.message : arg_645.t0)), arg_645.abrupt("return", !1);
                  case 25:
                  case "end":
                    return arg_645.stop();
                }
              }, v_635, null, [[0, 21]]);
            }))();
          },
          export2DJson: function () {
            if (this.canExport2D) {
              var v_647 = {
                  GraphView: this.parsedScene.components,
                  GraphElements: {
                    height: this.parsedScene.layer.height,
                    width: this.parsedScene.layer.width,
                    backColor: this.parsedScene.layer.backColor,
                    backgroundImage: this.parsedScene.layer.backgroundImage || ""
                  }
                },
                v_648 = Object(v_64.b)(JSON.stringify(v_647)),
                v_649 = "data:text/csv;charset=utf-8,﻿" + encodeURIComponent(v_648),
                v_650 = document.createElement("a");
              v_650.href = v_649, v_650.download = (this.prompt.slice(0, 30) || "ism-2d") + ".json", document.body.appendChild(v_650), v_650.click(), document.body.removeChild(v_650), this.$message.success("已导出加密 JSON 文件（SM4 加密，可被 2D 编辑器导入）");
            } else this.$message.error("暂无可导出的 2D 场景");
          },
          choiceImportFile: function () {
            this.$refs.importFileElem.dispatchEvent(new MouseEvent("click"));
          },
          import2DJson: function (arg_655) {
            var v_656 = this,
              v_657 = arg_655.target.files && arg_655.target.files[0];
            if (v_657) {
              var v_658 = new FileReader();
              v_658.onload = function (arg_663) {
                try {
                  var v_664 = Object(v_64.a)(arg_663.target.result),
                    v_665 = JSON.parse(v_664),
                    v_666 = "GraphView" in v_665 ? v_665.GraphView : v_665.components || v_665,
                    v_667 = Object(v_65.b)({
                      layer: v_665.GraphElements || {},
                      components: v_666
                    });
                  v_656.kind = "2d", v_656.parsedScene = v_667, v_656.rawResult = JSON.stringify(v_667, null, 2), v_656.errorMsg = "", v_656.$message.success("已解密并载入 2D 场景，可导出或新建组态");
                } catch (v_673) {
                  v_656.$message.error("解密或解析失败：文件可能不是本系统导出的加密 JSON");
                }
              }, v_658.readAsText(v_657), arg_655.target.value = "";
            }
          },
          fetchDefaultPageId: function (arg_675) {
            var v_676 = this;
            return Object(v_49.a)(Object(v_48.a)().mark(function v_679() {
              var v_680, v_681, v_682;
              return Object(v_48.a)().wrap(function (arg_687) {
                for (;;) switch (arg_687.prev = arg_687.next) {
                  case 0:
                    return arg_687.prev = 0, arg_687.next = 3, Object(v_52.q)({
                      muid: arg_675
                    });
                  case 3:
                    if (v_680 = arg_687.sent, v_681 = v_680 && v_680.data && Array.isArray(v_680.data.layer) ? v_680.data.layer : [], v_682 = v_681.length ? v_681[0].PageId || v_681[0].pageUuid || v_681[0].pageid : "") {
                      arg_687.next = 9;
                      break;
                    }
                    return v_676.$message.error("读取页面失败：模型尚未初始化页面"), arg_687.abrupt("return", "");
                  case 9:
                    return arg_687.abrupt("return", v_682);
                  case 12:
                    return arg_687.prev = 12, arg_687.t0 = arg_687.catch(0), v_676.$message.error("读取页面失败：" + (arg_687.t0 && arg_687.t0.message ? arg_687.t0.message : arg_687.t0)), arg_687.abrupt("return", "");
                  case 16:
                  case "end":
                    return arg_687.stop();
                }
              }, v_679, null, [[0, 12]]);
            }))();
          },
          apply3D: function () {
            var v_689 = this;
            return Object(v_49.a)(Object(v_48.a)().mark(function v_691() {
              var v_692, v_693, v_694, v_695, v_696, v_697, v_698;
              return Object(v_48.a)().wrap(function (arg_707) {
                for (;;) switch (arg_707.prev = arg_707.next) {
                  case 0:
                    if ((v_692 = v_689.parseScene(v_689.rawResult)) && v_692.scene) {
                      arg_707.next = 4;
                      break;
                    }
                    return v_689.$message.error("生成结果不是有效的 3D 场景 JSON"), arg_707.abrupt("return");
                  case 4:
                    if (!(v_693 = v_689.validate3DScene(v_692))) {
                      arg_707.next = 8;
                      break;
                    }
                    return v_689.$message.error(v_693), arg_707.abrupt("return");
                  case 8:
                    if ((v_694 = v_63(v_692)) && v_694.objects.length) {
                      arg_707.next = 12;
                      break;
                    }
                    return v_689.$message.error("未解析到任何 3D 对象"), arg_707.abrupt("return");
                  case 12:
                    return arg_707.prev = 12, arg_707.next = 15, Object(v_52.m)({
                      name: v_689.prompt.slice(0, 30),
                      DisplayType: 2
                    });
                  case 15:
                    if (v_695 = arg_707.sent, v_696 = v_695 && v_695.data ? v_695.data : v_695, v_697 = v_696.DisplayModelUid) {
                      arg_707.next = 21;
                      break;
                    }
                    return v_689.$message.error("创建组态失败：未返回模型ID（code=" + v_696.code + "）"), arg_707.abrupt("return");
                  case 21:
                    return arg_707.next = 23, v_689.fetchDefaultPageId(v_697);
                  case 23:
                    if (v_698 = arg_707.sent) {
                      arg_707.next = 26;
                      break;
                    }
                    return arg_707.abrupt("return");
                  case 26:
                    return arg_707.next = 28, Object(v_52.t)({
                      muid: v_697,
                      pageid: v_698,
                      saveData: {
                        layer: {
                          backColor: v_692.scene.background || "#0b1a2b"
                        },
                        components: v_694
                      }
                    });
                  case 28:
                    v_689.$message.success("已生成，正在打开 3D 编辑器"), v_689.$router.push("/DisPlay3DEditor/" + v_697), arg_707.next = 35;
                    break;
                  case 32:
                    arg_707.prev = 32, arg_707.t0 = arg_707.catch(12), v_689.$message.error("应用失败：" + (arg_707.t0 && arg_707.t0.message ? arg_707.t0.message : arg_707.t0));
                  case 35:
                  case "end":
                    return arg_707.stop();
                }
              }, v_691, null, [[12, 32]]);
            }))();
          },
          validate3DScene: function (arg_709) {
            var v_710 = arg_709 && arg_709.scene;
            if (!v_710 || !Array.isArray(v_710.objects) || 0 === v_710.objects.length) return "3D 场景缺少 objects";
            if (v_710.objects.length > 60) return "3D 场景对象数量不能超过 60 个";
            if (void 0 !== v_710.background && !/^#[0-9a-fA-F]{6}$/.test(String(v_710.background))) return "3D 场景 background 必须是六位十六进制颜色";
            for (var v_711 = ["box", "cylinder", "sphere", "cone", "torus", "plane", "import"], v_712 = new Set(), v_713 = 0; v_713 < v_710.objects.length; v_713 += 1) {
              var v_714 = v_710.objects[v_713] || {};
              if (!v_714.id || v_712.has(v_714.id)) return "3D 场景存在重复或缺失的对象 id";
              if (v_712.add(v_714.id), !v_711.includes(String(v_714.type || "").toLowerCase())) return "第 " + (v_713 + 1) + " 个 3D 对象 type 无效";
              if (!Array.isArray(v_714.position) || 3 !== v_714.position.length || !v_714.position.every(Number.isFinite)) return "第 " + (v_713 + 1) + " 个 3D 对象 position 无效";
              if (!Array.isArray(v_714.rotation) || 3 !== v_714.rotation.length || !v_714.rotation.every(Number.isFinite)) return "第 " + (v_713 + 1) + " 个 3D 对象 rotation 无效";
              if (!Array.isArray(v_714.scale) || 3 !== v_714.scale.length || !v_714.scale.every(function (arg_721) {
                return Number.isFinite(arg_721) && arg_721 > 0;
              })) return "第 " + (v_713 + 1) + " 个 3D 对象 scale 无效";
              if (!/^#[0-9a-fA-F]{6}$/.test(String(v_714.color || ""))) return "第 " + (v_713 + 1) + " 个 3D 对象 color 无效";
              if ("import" === String(v_714.type).toLowerCase() && !String(v_714.assetUrl || "").trim()) return "import 类型 3D 对象必须提供 assetUrl";
            }
            return "";
          },
          goWorkbench: function () {
            this.rawResult.trim() ? this.$router.push({
              path: "/ScriptCompare",
              query: {
                script: this.rawResult,
                prompt: this.prompt
              }
            }) : this.$message.error("没有可运行的脚本内容");
          },
          saveScript: function () {
            var v_723 = this;
            return Object(v_49.a)(Object(v_48.a)().mark(function v_725() {
              return Object(v_48.a)().wrap(function (arg_727) {
                for (;;) switch (arg_727.prev = arg_727.next) {
                  case 0:
                    if (v_723.rawResult.trim()) {
                      arg_727.next = 3;
                      break;
                    }
                    return v_723.$message.error("没有可保存的脚本内容"), arg_727.abrupt("return");
                  case 3:
                    return arg_727.prev = 3, arg_727.next = 6, Object(v_53.a)({
                      ScriptName: v_723.prompt.slice(0, 30),
                      ScriptContent: v_723.rawResult,
                      ScriptType: 0
                    });
                  case 6:
                    v_723.$message.success("脚本已保存到脚本库"), arg_727.next = 12;
                    break;
                  case 9:
                    arg_727.prev = 9, arg_727.t0 = arg_727.catch(3), v_723.$message.error("保存失败：" + (arg_727.t0 && arg_727.t0.message ? arg_727.t0.message : arg_727.t0));
                  case 12:
                  case "end":
                    return arg_727.stop();
                }
              }, v_725, null, [[3, 9]]);
            }))();
          }
        }
      },
      v_78 = v_77,
      v_79 = (arg_45("3d46"), Object(v_71.a)(v_78, function () {
        var v_729 = this,
          v_730 = v_729._self._c;
        return v_730("div", {
          staticClass: "ai-generate-page",
          on: {
            keydown: function (arg_733) {
              return !arg_733.type.indexOf("key") && v_729._k(arg_733.keyCode, "enter", 13, arg_733.key, "Enter") ? null : arg_733.ctrlKey ? v_729.onPrimaryAction.apply(null, arguments) : null;
            }
          }
        }, [v_729._m(0), v_730("div", {
          staticClass: "ag-body"
        }, [v_730("section", {
          staticClass: "ag-panel ag-left"
        }, [v_730("header", {
          staticClass: "ag-panel-head"
        }, [v_730("span", {
          staticClass: "ag-panel-title"
        }, [v_729._v(v_729._s(v_729.isAnalysis ? "分析配置" : "生成配置"))]), v_730("span", {
          staticClass: "ag-panel-hint"
        }, [v_729._v("步骤 1 / 2")])]), v_730("div", {
          staticClass: "ag-tabs",
          attrs: {
            role: "tablist"
          }
        }, v_729._l(v_729.kindOptions, function (arg_735) {
          return v_730("button", {
            key: arg_735.value,
            staticClass: "ag-tab",
            class: {
              "is-active": v_729.kind === arg_735.value
            },
            attrs: {
              type: "button",
              role: "tab",
              "aria-selected": v_729.kind === arg_735.value
            },
            on: {
              click: function (arg_737) {
                v_729.kind = arg_735.value;
              }
            }
          }, [v_729._v(" " + v_729._s(arg_735.label) + " ")]);
        }), 0), v_730("div", {
          staticClass: "ag-field"
        }, [v_730("div", {
          staticClass: "ag-field-head"
        }, [v_730("label", [v_729._v(v_729._s(v_729.isAnalysis ? "分析需求" : "需求描述"))]), v_730("span", {
          staticClass: "ag-count",
          class: {
            "is-warn": v_729.charCount > 500
          }
        }, [v_729._v(v_729._s(v_729.charCount) + " / 500")])]), v_730("a-textarea", {
          staticClass: "ag-textarea",
          attrs: {
            rows: v_729.isAnalysis ? 3 : 7,
            maxlength: 500,
            placeholder: v_729.placeholder
          },
          model: {
            value: v_729.prompt,
            callback: function (arg_739) {
              v_729.prompt = arg_739;
            },
            expression: "prompt"
          }
        })], 1), "flow" === v_729.kind ? v_730("a-alert", {
          staticClass: "ag-alert flow-prompt-hint",
          attrs: {
            type: "info",
            "show-icon": "",
            message: "流程提示词写清触发方式、设备/点位、条件、处理、输出动作、异常分支、延迟/重试和告警恢复。未明确的设备与点位会使用待替换 UUID。"
          }
        }) : v_729._e(), v_729.isAnalysis ? [v_730("div", {
          staticClass: "ag-field"
        }, [v_730("div", {
          staticClass: "ag-field-head"
        }, [v_730("label", [v_729._v("分析设备")]), v_730("span", {
          staticClass: "ag-count"
        }, [v_729._v(v_729._s(v_729.selectedDevices.length) + " 台")])]), v_730("a-select", {
          staticClass: "ag-select",
          attrs: {
            mode: "multiple",
            value: v_729.selectedDevices,
            loading: v_729.devicesLoading,
            "max-tag-count": 1,
            "allow-clear": "",
            placeholder: "选择设备",
            "not-found-content": v_729.devicesLoading ? "加载中…" : "暂无设备"
          },
          on: {
            change: v_729.onDevicesChange
          }
        }, v_729._l(v_729.devices, function (arg_741) {
          return v_730("a-select-option", {
            key: arg_741.value,
            attrs: {
              value: arg_741.value
            }
          }, [v_729._v(" " + v_729._s(arg_741.label) + " ")]);
        }), 1)], 1), v_730("div", {
          staticClass: "ag-field"
        }, [v_730("div", {
          staticClass: "ag-field-head"
        }, [v_730("label", [v_729._v("数据点")]), v_730("span", {
          staticClass: "ag-count"
        }, [v_729._v(v_729._s(v_729.selectedPoints.length) + " 个")])]), v_730("a-select", {
          staticClass: "ag-select",
          attrs: {
            mode: "multiple",
            value: v_729.selectedPoints,
            loading: v_729.pointsLoading,
            disabled: !v_729.selectedDevices.length,
            "max-tag-count": 1,
            "allow-clear": "",
            placeholder: v_729.selectedDevices.length ? "仅列出已开启记录的数据点" : "请先选择设备",
            "not-found-content": v_729.pointsLoading ? "加载中…" : "该设备没有开启记录的数据点"
          },
          on: {
            change: v_729.onPointsChange
          }
        }, v_729._l(v_729.pointOptions, function (arg_743) {
          return v_730("a-select-option", {
            key: arg_743.value,
            attrs: {
              value: arg_743.value
            }
          }, [v_729._v(" " + v_729._s(arg_743.label) + " ")]);
        }), 1)], 1), v_730("div", {
          staticClass: "ag-field"
        }, [v_729._m(1), v_730("div", {
          staticClass: "ag-ranges"
        }, v_729._l(v_729.rangeOptions, function (arg_745) {
          return v_730("button", {
            key: arg_745.key,
            staticClass: "ag-range",
            class: {
              "is-active": v_729.rangeKey === arg_745.key
            },
            attrs: {
              type: "button"
            },
            on: {
              click: function (arg_747) {
                v_729.rangeKey = arg_745.key;
              }
            }
          }, [v_729._v(" " + v_729._s(arg_745.label) + " ")]);
        }), 0)]), v_730("div", {
          staticClass: "ag-tips"
        }, [v_730("div", {
          staticClass: "ag-tips-head"
        }, [v_730("a-icon", {
          attrs: {
            type: "info-circle",
            theme: "filled"
          }
        }), v_730("span", [v_729._v("分析说明")])], 1), v_729._m(2)]), v_730("div", {
          staticClass: "ag-examples"
        }, [v_730("span", {
          staticClass: "ag-examples-label"
        }, [v_729._v("试试这些")]), v_729._l(v_729.examples, function (arg_749, arg_750) {
          return v_730("button", {
            key: arg_750,
            staticClass: "ag-chip",
            attrs: {
              type: "button"
            },
            on: {
              click: function (arg_753) {
                return v_729.useExample(arg_749);
              }
            }
          }, [v_729._v(" " + v_729._s(arg_749) + " ")]);
        })], 2)] : v_730("div", {
          staticClass: "ag-examples"
        }, [v_730("span", {
          staticClass: "ag-examples-label"
        }, [v_729._v("试试这些")]), v_729._l(v_729.examples, function (arg_755, arg_756) {
          return v_730("button", {
            key: arg_756,
            staticClass: "ag-chip",
            attrs: {
              type: "button"
            },
            on: {
              click: function (arg_759) {
                return v_729.useExample(arg_755);
              }
            }
          }, [v_729._v(" " + v_729._s(arg_755) + " ")]);
        })], 2), v_730("div", {
          staticClass: "ag-actions"
        }, [v_730("a-button", {
          staticClass: "ag-generate",
          attrs: {
            type: "primary",
            loading: v_729.isAnalysis ? v_729.analysisLoading : v_729.loading
          },
          on: {
            click: v_729.onPrimaryAction
          }
        }, [v_729._v(" " + v_729._s(v_729.primaryActionText) + " ")]), v_730("span", {
          staticClass: "ag-actions-tip"
        }, [v_729._v("Ctrl + Enter")])], 1)], 2), v_730("section", {
          staticClass: "ag-panel ag-right"
        }, [v_730("header", {
          staticClass: "ag-panel-head"
        }, [v_730("div", {
          staticClass: "ag-panel-head-main"
        }, [v_730("span", {
          staticClass: "ag-panel-title"
        }, [v_729._v(v_729._s(v_729.isAnalysis ? "分析结果" : "生成结果"))]), v_729.isAnalysis ? [v_729.analysisResult ? v_730("span", {
          staticClass: "ag-tag"
        }, [v_729._v("数据分析")]) : v_729._e(), v_729.analysisResult ? v_730("span", {
          staticClass: "ag-panel-hint"
        }, [v_729._v(v_729._s(v_729.analysisResult.summary))]) : v_729._e()] : [v_729.displayResult && !v_729.loading ? v_730("span", {
          staticClass: "ag-tag"
        }, [v_729._v(v_729._s(v_729.kindLabel))]) : v_729._e(), v_729.displayResult && !v_729.loading ? v_730("span", {
          staticClass: "ag-panel-hint"
        }, [v_729._v(v_729._s(v_729.resultMeta))]) : v_729._e()]], 2), v_729.isAnalysis ? v_729.analysisResult ? v_730("div", {
          staticClass: "ag-head-tools"
        }, [v_730("a-button", {
          attrs: {
            size: "small"
          },
          on: {
            click: v_729.rerunAnalysis
          }
        }, [v_729._v("刷新数据")])], 1) : v_729._e() : v_730("div", {
          staticClass: "ag-head-tools"
        }, [v_730("a-button", {
          attrs: {
            size: "small"
          },
          on: {
            click: v_729.choiceImportFile
          }
        }, [v_729._v("导入应用模版")]), v_730("a-button", {
          attrs: {
            size: "small",
            disabled: !v_729.displayResult || v_729.loading
          },
          on: {
            click: v_729.copyResult
          }
        }, [v_729._v("复制")])], 1)]), v_729.isAnalysis ? v_730("div", {
          staticClass: "ag-right-body"
        }, [v_729.analysisError && !v_729.analysisLoading ? v_730("a-alert", {
          staticClass: "ag-alert",
          attrs: {
            type: "error",
            "show-icon": "",
            message: v_729.analysisError
          }
        }) : v_729._e(), v_729.analysisLoading ? v_730("div", {
          staticClass: "ag-loading"
        }, [v_730("a-spin", {
          attrs: {
            size: "large"
          }
        }), v_730("p", {
          staticClass: "ag-loading-title"
        }, [v_729._v("正在拉取历史数据…")]), v_730("span", {
          staticClass: "ag-loading-desc"
        }, [v_729._v(v_729._s(v_729.rangeText) + " · " + v_729._s(v_729.selectedPoints.length) + " 个数据点")])], 1) : v_729.analysisResult ? [v_730("div", {
          staticClass: "ag-kpis"
        }, v_729._l(v_729.analysisResult.kpis, function (arg_761) {
          return v_730("div", {
            key: arg_761.label,
            staticClass: "ag-kpi"
          }, [v_730("span", {
            staticClass: "ag-kpi-label"
          }, [v_729._v(v_729._s(arg_761.label))]), v_730("span", {
            staticClass: "ag-kpi-value",
            class: arg_761.tone
          }, [v_729._v(" " + v_729._s(arg_761.value)), arg_761.unit ? v_730("i", [v_729._v(v_729._s(arg_761.unit))]) : v_729._e()]), v_730("span", {
            staticClass: "ag-kpi-sub"
          }, [v_729._v(v_729._s(arg_761.sub))])]);
        }), 0), v_730("div", {
          staticClass: "ag-chart-card"
        }, [v_730("div", {
          staticClass: "ag-chart-head"
        }, [v_730("span", {
          staticClass: "ag-chart-title"
        }, [v_729._v("趋势曲线")]), v_730("span", {
          staticClass: "ag-panel-hint"
        }, [v_729._v(v_729._s(v_729.rangeText) + " · 共 " + v_729._s(v_729.analysisResult.sampleCount) + " 个采样点")])]), v_730("analysis-trend-chart", {
          staticClass: "ag-chart",
          attrs: {
            series: v_729.analysisResult.series,
            unit: v_729.analysisResult.unit
          }
        })], 1), v_730("div", {
          staticClass: "ag-table"
        }, [v_729._m(3), v_729._l(v_729.analysisResult.table, function (arg_763) {
          return v_730("div", {
            key: arg_763.key,
            staticClass: "ag-table-row"
          }, [v_730("span", {
            staticClass: "ag-col-name",
            attrs: {
              title: arg_763.name
            }
          }, [v_729._v(v_729._s(arg_763.name))]), v_730("span", [v_729._v(v_729._s(arg_763.avg))]), v_730("span", [v_729._v(v_729._s(arg_763.max))]), v_730("span", [v_729._v(v_729._s(arg_763.min))]), v_730("span", [v_729._v(v_729._s(arg_763.count))])]);
        })], 2), v_730("div", {
          staticClass: "ag-insights"
        }, [v_729._m(4), v_730("ul", v_729._l(v_729.analysisResult.insights, function (arg_765, arg_766) {
          return v_730("li", {
            key: arg_766
          }, [v_729._v(v_729._s(arg_765))]);
        }), 0)])] : v_730("div", {
          staticClass: "ag-empty"
        }, [v_730("div", {
          staticClass: "ag-empty-icon"
        }, [v_730("a-icon", {
          attrs: {
            type: "bar-chart"
          }
        })], 1), v_730("p", {
          staticClass: "ag-empty-title"
        }, [v_729._v("还没有分析结果")]), v_730("p", {
          staticClass: "ag-empty-desc"
        }, [v_729._v(" 选择设备和数据点、设定时间范围后开始分析，结果会以指标卡、趋势曲线和结论的形式呈现在这里。 ")]), v_729._m(5)])], 2) : v_730("div", {
          staticClass: "ag-right-body"
        }, [v_729.errorMsg && !v_729.loading ? v_730("a-alert", {
          staticClass: "ag-alert",
          attrs: {
            type: "error",
            "show-icon": "",
            message: v_729.errorMsg
          }
        }) : v_729._e(), v_729.clampedCount || v_729.droppedCount ? v_730("a-alert", {
          staticClass: "ag-alert",
          attrs: {
            type: "warning",
            "show-icon": "",
            message: "已自动修正 " + v_729.clampedCount + " 个越界组件" + (v_729.droppedCount ? "，忽略 " + v_729.droppedCount + " 个无效组件" : "")
          }
        }) : v_729._e(), "flow" === v_729.kind && v_729.parsedFlow ? v_730("a-alert", {
          staticClass: "ag-alert",
          attrs: {
            type: v_729.flowWarnings.length ? "warning" : "success",
            "show-icon": "",
            message: v_729.flowSummaryMessage,
            description: v_729.flowWarnings.length ? v_729.flowWarnings.join("；") : "流程结构、节点引用和连线引用已通过检查，可保存为草稿。"
          }
        }) : v_729._e(), v_729.loading ? v_730("div", {
          staticClass: "ag-loading"
        }, [v_730("a-spin", {
          attrs: {
            size: "large"
          }
        }), v_730("p", {
          staticClass: "ag-loading-title"
        }, [v_729._v("AI 正在生成" + v_729._s(v_729.kindLabel) + "…")]), v_730("span", {
          staticClass: "ag-loading-desc"
        }, [v_729._v("通常需要 10 ~ 40 秒，请稍候")])], 1) : v_729.displayResult ? [v_730("div", {
          staticClass: "ag-result-actions"
        }, ["2d" === v_729.kind ? v_730("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_729.apply2D
          }
        }, [v_729._v("新建并打开 2D 组态")]) : v_729._e(), "2d" === v_729.kind && v_729.canExport2D ? v_730("a-button", {
          on: {
            click: v_729.export2DJson
          }
        }, [v_729._v("导出加密 JSON")]) : v_729._e(), "3d" === v_729.kind ? v_730("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_729.apply3D
          }
        }, [v_729._v("新建并打开 3D 组态")]) : v_729._e(), "script" === v_729.kind ? v_730("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_729.saveScript
          }
        }, [v_729._v("保存到脚本库")]) : v_729._e(), "flow" === v_729.kind ? v_730("a-button", {
          attrs: {
            type: "primary",
            disabled: !v_729.parsedFlow,
            loading: v_729.applyingFlow
          },
          on: {
            click: v_729.applyFlow
          }
        }, [v_729._v("保存流程草稿并打开设计器")]) : v_729._e(), "flow" === v_729.kind ? v_730("a-button", {
          on: {
            click: function (arg_769) {
              return v_729.$router.push("/FlowManager");
            }
          }
        }, [v_729._v("打开流程列表")]) : v_729._e()], 1), v_730("pre", {
          staticClass: "result-pre"
        }, [v_729._v(v_729._s(v_729.displayResult))])] : v_730("div", {
          staticClass: "ag-empty"
        }, [v_730("div", {
          staticClass: "ag-empty-icon"
        }, [v_730("a-icon", {
          attrs: {
            type: "thunderbolt"
          }
        })], 1), v_730("p", {
          staticClass: "ag-empty-title"
        }, [v_729._v("还没有生成结果")]), v_730("p", {
          staticClass: "ag-empty-desc"
        }, [v_729._v(" 在左侧描述你的需求，生成的内容会出现在这里，可一键新建为组态或导出加密 JSON。 ")]), v_729._m(6)])], 2), v_730("input", {
          ref: "importFileElem",
          staticStyle: {
            display: "none"
          },
          attrs: {
            type: "file",
            accept: ".json"
          },
          on: {
            change: function (arg_771) {
              return v_729.import2DJson(arg_771);
            }
          }
        })])])]);
      }, [function () {
        var v_773 = this,
          v_774 = v_773._self._c;
        return v_774("div", {
          staticClass: "ag-head"
        }, [v_774("div", {
          staticClass: "ag-head-main"
        }, [v_774("h1", {
          staticClass: "ag-title"
        }, [v_773._v("智创中心")]), v_774("p", {
          staticClass: "ag-subtitle"
        }, [v_773._v("用自然语言描述需求，AI 生成可直接使用的 2D 画面、3D 场景、脚本、流程编排与数据分析")])]), v_774("div", {
          staticClass: "ag-head-side"
        }, [v_774("span", {
          staticClass: "ag-status"
        }, [v_774("i", {
          staticClass: "ag-dot"
        }), v_773._v(" 支持 2D / 3D / 脚本 / 流程编排 / 数据分析 ")])])]);
      }, function () {
        var v_777 = this._self._c;
        return v_777("div", {
          staticClass: "ag-field-head"
        }, [v_777("label", [this._v("时间范围")])]);
      }, function () {
        var v_779 = this,
          v_780 = v_779._self._c;
        return v_780("ul", [v_780("li", [v_779._v("仅统计已开启「记录」的数据点")]), v_780("li", [v_779._v("曲线按所选范围自动聚合，不会过密")]), v_780("li", [v_779._v("结论依据平均值、极值与波动幅度生成")])]);
      }, function () {
        var v_783 = this,
          v_784 = v_783._self._c;
        return v_784("div", {
          staticClass: "ag-table-row ag-table-head"
        }, [v_784("span", {
          staticClass: "ag-col-name"
        }, [v_783._v("数据点")]), v_784("span", [v_783._v("平均")]), v_784("span", [v_783._v("最高")]), v_784("span", [v_783._v("最低")]), v_784("span", [v_783._v("样本")])]);
      }, function () {
        var v_787 = this._self._c;
        return v_787("div", {
          staticClass: "ag-insights-head"
        }, [v_787("i", {
          staticClass: "ag-insights-dot"
        }), this._v(" 分析结论 ")]);
      }, function () {
        var v_789 = this,
          v_790 = v_789._self._c;
        return v_790("ul", {
          staticClass: "ag-empty-list"
        }, [v_790("li", [v_790("b", [v_789._v("数据来源")]), v_789._v("平台历史库中该数据点已记录的采样值")]), v_790("li", [v_790("b", [v_789._v("指标口径")]), v_789._v("平均值、极值、波动幅度与趋势变化")]), v_790("li", [v_790("b", [v_789._v("提示")]), v_789._v("数据点需在设备里勾选「记录」，否则没有历史数据")])]);
      }, function () {
        var v_793 = this,
          v_794 = v_793._self._c;
        return v_794("ul", {
          staticClass: "ag-empty-list"
        }, [v_794("li", [v_794("b", [v_793._v("2D 监控画面")]), v_793._v("设备卡片 / 实时数据表 / 趋势面板")]), v_794("li", [v_794("b", [v_793._v("3D 数字孪生")]), v_793._v("设备模型、材质与场景布局")]), v_794("li", [v_794("b", [v_793._v("脚本")]), v_793._v("数据点读写与逻辑判断")]), v_794("li", [v_794("b", [v_793._v("流程编排")]), v_793._v("触发、条件、处理、动作与异常分支")])]);
      }], !1, null, "12a00d0e", null));
    arg_44.default = v_79.exports;
  },
  "6aea": function (arg_797, arg_798, arg_799) {
    'use strict';

    arg_799.d(arg_798, "b", function () {
      return v_800;
    }), arg_799.d(arg_798, "e", function () {
      return v_801;
    }), arg_799.d(arg_798, "c", function () {
      return v_802;
    }), arg_799.d(arg_798, "a", function () {
      return v_803;
    }), arg_799.d(arg_798, "d", function () {
      return v_804;
    }), arg_799("a9e3");
    function v_800() {
      return {
        size: 260,
        divisions: 100,
        colorCenterLine: "#74d9ef",
        colorGrid: "#4f7e89",
        backgroundColor: "#e3eeee",
        backgroundColor2: "#c7d2ce",
        backgroundImage: "",
        backgroundMode: "gradient",
        sceneEnvironmentPreset: "clearSky",
        environmentPreset: "sky",
        skyboxEnabled: !0,
        skyboxPreset: "blueSky",
        skyboxImage: "",
        skyboxHdri: "",
        groundEnabled: !0,
        groundStyle: "slate",
        sectionLength: 220,
        sectionWidth: 36,
        sectionHeight: 18,
        tunnelRadius: 18,
        lightingPreset: "day",
        floorReflection: "none",
        enhanceDepth: !0,
        modelOptimize: !1,
        lightSettings: {
          envIntensity: 1,
          ambientColor: "#ffffff",
          ambientIntensity: 1,
          directionalColor: "#ffffff",
          directionalIntensity: 0.9
        }
      };
    }
    function v_801(arg_813, arg_814) {
      var v_815 = {
          size: 260,
          divisions: 100,
          colorCenterLine: "#74d9ef",
          colorGrid: "#4f7e89",
          backgroundColor: "#e3eeee",
          backgroundColor2: "#c7d2ce",
          backgroundImage: "",
          backgroundMode: "gradient",
          sceneEnvironmentPreset: "clearSky",
          environmentPreset: "sky",
          skyboxEnabled: !0,
          skyboxPreset: "blueSky",
          skyboxImage: "",
          skyboxHdri: "",
          groundEnabled: !0,
          groundStyle: "slate",
          sectionLength: 220,
          sectionWidth: 36,
          sectionHeight: 18,
          tunnelRadius: 18,
          lightingPreset: "day",
          floorReflection: "none",
          enhanceDepth: !0,
          modelOptimize: !1,
          lightSettings: {
            envIntensity: 1,
            ambientColor: "#ffffff",
            ambientIntensity: 1,
            directionalColor: "#ffffff",
            directionalIntensity: 0.9
          }
        },
        v_816 = arg_814 || {},
        v_817 = Object.assign({}, v_815, arg_813 || {}),
        v_818 = 100 === v_816.gridSize || 100 === v_816.size,
        v_819 = 50 === v_816.gridDivisions || 50 === v_816.divisions,
        v_820 = "#cfd9d3" === v_816.gridColorGrid || "#cfd9d3" === v_816.colorGrid || "#dbe2df" === v_816.gridColorGrid || "#dbe2df" === v_816.colorGrid || "#cccccc" === v_816.gridColorGrid || "#cccccc" === v_816.colorGrid,
        v_821 = "#b8c3bd" === v_816.gridColorCenterLine || "#b8c3bd" === v_816.colorCenterLine || "#c8d1ce" === v_816.gridColorCenterLine || "#c8d1ce" === v_816.colorCenterLine || "#111111" === v_816.gridColorCenterLine || "#111111" === v_816.colorCenterLine,
        v_822 = "#9daf9f" === v_816.backgroundColor2;
      return (v_816.backgroundColor && (v_817.backgroundColor = v_816.backgroundColor), v_816.backgroundColor2 && (v_817.backgroundColor2 = v_822 ? v_815.backgroundColor2 : v_816.backgroundColor2), void 0 !== v_816.backgroundImage && (v_817.backgroundImage = v_816.backgroundImage), v_816.backgroundMode && (v_817.backgroundMode = v_816.backgroundMode), v_816.sceneEnvironmentPreset && (v_817.sceneEnvironmentPreset = v_816.sceneEnvironmentPreset), v_816.environmentPreset && (v_817.environmentPreset = v_816.environmentPreset), void 0 !== v_816.skyboxEnabled && (v_817.skyboxEnabled = v_816.skyboxEnabled), v_816.skyboxPreset) && (v_817.skyboxPreset = ["blueSky", "sunsetGlow", "deepNight", "customImage", "customHdri"].indexOf(v_816.skyboxPreset) >= 0 ? v_816.skyboxPreset : v_815.skyboxPreset), (void 0 !== v_816.skyboxImage && (v_817.skyboxImage = v_816.skyboxImage), void 0 !== v_816.skyboxHdri && (v_817.skyboxHdri = v_816.skyboxHdri), void 0 !== v_816.groundEnabled && (v_817.groundEnabled = v_816.groundEnabled), v_816.groundStyle) && (v_817.groundStyle = ["slate", "sand", "oceanDark"].indexOf(v_816.groundStyle) >= 0 ? v_816.groundStyle : v_815.groundStyle), void 0 !== v_816.sectionLength && (v_817.sectionLength = v_816.sectionLength), void 0 !== v_816.sectionWidth && (v_817.sectionWidth = v_816.sectionWidth), void 0 !== v_816.sectionHeight && (v_817.sectionHeight = v_816.sectionHeight), void 0 !== v_816.tunnelRadius && (v_817.tunnelRadius = v_816.tunnelRadius), v_816.lightingPreset && (v_817.lightingPreset = v_816.lightingPreset), v_816.floorReflection && (v_817.floorReflection = v_816.floorReflection), void 0 !== v_816.enhanceDepth && (v_817.enhanceDepth = v_816.enhanceDepth), void 0 !== v_816.modelOptimize && (v_817.modelOptimize = v_816.modelOptimize), void 0 !== v_816.size && (v_817.size = v_818 ? v_815.size : v_816.size), void 0 !== v_816.divisions && (v_817.divisions = v_819 ? v_815.divisions : v_816.divisions), v_816.colorCenterLine && (v_817.colorCenterLine = v_821 ? v_815.colorCenterLine : v_816.colorCenterLine), v_816.colorGrid && (v_817.colorGrid = v_820 ? v_815.colorGrid : v_816.colorGrid), void 0 !== v_816.gridSize && (v_817.size = v_818 ? v_815.size : v_816.gridSize), void 0 !== v_816.gridDivisions && (v_817.divisions = v_819 ? v_815.divisions : v_816.gridDivisions), v_816.gridColorCenterLine && (v_817.colorCenterLine = v_821 ? v_815.colorCenterLine : v_816.gridColorCenterLine), v_816.gridColorGrid && (v_817.colorGrid = v_820 ? v_815.colorGrid : v_816.gridColorGrid), v_816.lightSettings && (v_817.lightSettings = v_816.lightSettings), v_817;
    }
    function v_802(arg_833) {
      var v_834 = {
        sky: {
          backgroundColor: "#e8f5ff",
          backgroundColor2: "#b7ddff"
        },
        sunset: {
          backgroundColor: "#fff0d9",
          backgroundColor2: "#ffb36f"
        },
        ocean: {
          backgroundColor: "#e5fbff",
          backgroundColor2: "#8fd8ef"
        },
        forest: {
          backgroundColor: "#ecf8ed",
          backgroundColor2: "#9fd6ad"
        },
        twilight: {
          backgroundColor: "#f0ecff",
          backgroundColor2: "#b6a7ff"
        },
        night: {
          backgroundColor: "#101827",
          backgroundColor2: "#273452"
        }
      };
      return v_834[arg_833] || v_834.sky;
    }
    function v_803() {
      return {
        cameraPosition: {
          x: 34,
          y: 16,
          z: 42
        },
        cameraTarget: {
          x: 0,
          y: 0,
          z: 0
        },
        cameraFov: 45
      };
    }
    function v_804(arg_837) {
      if (!arg_837 || !arg_837.cameraPosition) return !0;
      var v_838 = arg_837.cameraPosition,
        v_839 = arg_837.cameraTarget || {};
      return Math.abs(Number(v_838.x) - 6) < 0.001 && Math.abs(Number(v_838.y) - 5) < 0.001 && Math.abs(Number(v_838.z) - 8) < 0.001 && Math.abs(Number(v_839.x || 0)) < 0.001 && Math.abs(Number(v_839.y || 0)) < 0.001 && Math.abs(Number(v_839.z || 0)) < 0.001;
    }
  },
  8999: function (arg_843, arg_844, arg_845) {
    'use strict';

    arg_845.d(arg_844, "c", function () {
      return v_850;
    }), arg_845.d(arg_844, "b", function () {
      return v_851;
    }), arg_845.d(arg_844, "a", function () {
      return v_852;
    });
    var v_846 = arg_845("53ca"),
      v_847 = (arg_845("d9e2"), arg_845("14d9"), arg_845("fb6a"), arg_845("b0c0"), arg_845("a9e3"), arg_845("f00c"), arg_845("b64b"), arg_845("d3b7"), arg_845("ac1f"), arg_845("00b4"), arg_845("5319"), arg_845("498a"), arg_845("0643"), arg_845("76d6"), arg_845("4e3e"), arg_845("159b"), 1920),
      v_848 = 1080;
    function v_849(arg_863) {
      var v_864 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 200,
        v_865 = String(null == arg_863 ? "" : arg_863).replace(/\s+/g, " ").trim();
      return v_865.length > v_864 ? v_865.slice(0, v_864) + "…" : v_865;
    }
    function v_850(arg_869) {
      var v_870 = String(null == arg_869 ? "" : arg_869),
        v_871 = function (arg_879) {
          var v_880 = String(null == arg_879 ? "" : arg_879).replace(/```(?:json)?/gi, "").replace(/```/g, ""),
            v_881 = v_880.indexOf("{");
          if (v_881 < 0) return null;
          for (var v_882 = 0, v_883 = !1, v_884 = !1, v_885 = v_881; v_885 < v_880.length; v_885 += 1) {
            var v_886 = v_880[v_885];
            if (v_883) v_884 ? v_884 = !1 : "\\" === v_886 ? v_884 = !0 : "\"" === v_886 && (v_883 = !1);else {
              if ("\"" === v_886) v_883 = !0;else {
                if ("{" === v_886) v_882 += 1;else {
                  if ("}" === v_886 && 0 == (v_882 -= 1)) return v_880.slice(v_881, v_885 + 1);
                }
              }
            }
          }
          return null;
        }(v_870);
      if (!v_871) throw new Error("AI 输出没有完整的 JSON 对象（可能被长度上限截断或返回了非 JSON 文本）：" + v_849(v_870));
      try {
        return JSON.parse(v_871);
      } catch (v_895) {
        try {
          var v_872 = function (arg_897) {
            for (var v_898 = "", v_899 = !1, v_900 = !1, v_901 = 0; v_901 < arg_897.length; v_901 += 1) {
              var v_902 = arg_897[v_901];
              if (v_899) v_898 += v_902, v_900 ? v_900 = !1 : "\\" === v_902 ? v_900 = !0 : "\"" === v_902 && (v_899 = !1);else {
                if ("\"" !== v_902) {
                  if ("," === v_902) {
                    for (var v_903 = v_901 + 1; v_903 < arg_897.length && /\s/.test(arg_897[v_903]);) v_903 += 1;
                    if ("}" === arg_897[v_903] || "]" === arg_897[v_903]) continue;
                  }
                  v_898 += v_902;
                } else v_899 = !0, v_898 += v_902;
              }
            }
            return v_898;
          }(v_871);
          return JSON.parse(v_872);
        } catch (v_911) {}
        var v_873 = v_895 && v_895.message ? v_895.message : String(v_895);
        throw new Error("AI 输出 JSON 语法错误：" + v_873 + "；片段：" + v_849(v_871));
      }
    }
    function v_851(arg_913) {
      var v_914 = arg_913 && arg_913.data && "object" === Object(v_846.a)(arg_913.data) ? arg_913.data : arg_913 || {};
      if (void 0 !== v_914.code && 0 !== v_914.code && "0" !== v_914.code) throw new Error(v_914.msg || "后端返回错误码 " + v_914.code);
      var v_915 = void 0 !== v_914.result ? v_914.result : v_914;
      if ("string" == typeof v_915 && (v_915 = v_850(v_915)), !v_915 || "object" !== Object(v_846.a)(v_915)) throw new Error("AI 返回内容为空");
      if (v_915.components && Array.isArray(v_915.components.cells) || !v_915.data || !v_915.data.components || !Array.isArray(v_915.data.components.cells) || (v_915 = v_915.data), !v_915.components || !Array.isArray(v_915.components.cells) || 0 === v_915.components.cells.length) throw new Error("AI 返回内容缺少 components.cells");
      return v_915;
    }
    function v_852(arg_919, arg_920) {
      var v_921 = arg_919 && arg_919.layer || {},
        v_922 = Number(arg_920 && arg_920.width) || Number(v_921.width) || v_847,
        v_923 = Number(arg_920 && arg_920.height) || Number(v_921.height) || v_848,
        v_924 = arg_919 && arg_919.components && Array.isArray(arg_919.components.cells) ? arg_919.components.cells : [],
        v_925 = [],
        v_926 = [],
        v_927 = [];
      return v_924.forEach(function (arg_937, arg_938) {
        var v_939 = arg_937 && (arg_937.name || arg_937.shape) || "第 " + (arg_938 + 1) + " 个组件";
        if (arg_937 && "object" === Object(v_846.a)(arg_937) && arg_937.shape) {
          var v_940 = Number(arg_937.x),
            v_941 = Number(arg_937.y),
            v_942 = Number(arg_937.width),
            v_943 = Number(arg_937.height);
          if (![v_940, v_941, v_942, v_943].every(Number.isFinite) || v_942 <= 0 || v_943 <= 0) v_927.push(v_939);else {
            var v_944 = Math.min(v_942, v_922),
              v_945 = Math.min(v_943, v_923),
              v_946 = Math.min(Math.max(0, v_940), v_922 - v_944),
              v_947 = Math.min(Math.max(0, v_941), v_923 - v_945);
            v_946 === v_940 && v_947 === v_941 && v_944 === v_942 && v_945 === v_943 || v_926.push(v_939), arg_937.x = v_946, arg_937.y = v_947, arg_937.width = v_944, arg_937.height = v_945, arg_937.position && "object" === Object(v_846.a)(arg_937.position) && (arg_937.position.x = v_946, arg_937.position.y = v_947), arg_937.size && "object" === Object(v_846.a)(arg_937.size) && (arg_937.size.width = v_944, arg_937.size.height = v_945);
            var v_948 = arg_937.data && arg_937.data.detail && arg_937.data.detail.style ? arg_937.data.detail.style.position : null;
            v_948 && "object" === Object(v_846.a)(v_948) && (v_948.x = v_946, v_948.y = v_947, v_948.w = v_944, v_948.h = v_945), v_925.push(arg_937);
          }
        } else v_927.push(v_939);
      }), arg_919.components.cells = v_925, {
        payload: arg_919,
        clamped: v_926,
        dropped: v_927
      };
    }
  },
  "9e61": function (arg_961, arg_962, arg_963) {
    'use strict';

    arg_963("0b45");
  },
  c2ec: function (arg_967, arg_968, arg_969) {
    'use strict';

    arg_969.d(arg_968, "b", function () {
      return v_974;
    }), arg_969.d(arg_968, "p", function () {
      return v_976;
    }), arg_969.d(arg_968, "f", function () {
      return v_978;
    }), arg_969.d(arg_968, "q", function () {
      return v_980;
    }), arg_969.d(arg_968, "r", function () {
      return v_982;
    }), arg_969.d(arg_968, "a", function () {
      return v_984;
    }), arg_969.d(arg_968, "o", function () {
      return v_986;
    }), arg_969.d(arg_968, "g", function () {
      return v_988;
    }), arg_969.d(arg_968, "h", function () {
      return v_990;
    }), arg_969.d(arg_968, "c", function () {
      return v_992;
    }), arg_969.d(arg_968, "e", function () {
      return v_994;
    }), arg_969.d(arg_968, "k", function () {
      return v_996;
    }), arg_969.d(arg_968, "i", function () {
      return v_998;
    }), arg_969.d(arg_968, "m", function () {
      return v_1000;
    }), arg_969.d(arg_968, "l", function () {
      return v_1002;
    }), arg_969.d(arg_968, "n", function () {
      return v_1004;
    }), arg_969.d(arg_968, "j", function () {
      return v_1006;
    }), arg_969.d(arg_968, "d", function () {
      return v_1008;
    });
    var v_970 = arg_969("c7eb"),
      v_971 = arg_969("1da1"),
      v_972 = arg_969("7424"),
      v_973 = arg_969("b775");
    function v_974(arg_1053) {
      return v_975.apply(this, arguments);
    }
    function v_975() {
      return (v_975 = Object(v_971.a)(Object(v_970.a)().mark(function v_1056(arg_1055) {
        return Object(v_970.a)().wrap(function (arg_1059) {
          for (;;) switch (arg_1059.prev = arg_1059.next) {
            case 0:
              return arg_1059.abrupt("return", Object(v_973.g)(v_972.GETHISTORYALARMLIST, v_973.b.POST, arg_1055, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1059.stop();
          }
        }, v_1056);
      }))).apply(this, arguments);
    }
    function v_976(arg_1061) {
      return v_977.apply(this, arguments);
    }
    function v_977() {
      return (v_977 = Object(v_971.a)(Object(v_970.a)().mark(function v_1064(arg_1063) {
        return Object(v_970.a)().wrap(function (arg_1067) {
          for (;;) switch (arg_1067.prev = arg_1067.next) {
            case 0:
              return arg_1067.abrupt("return", Object(v_973.g)(v_972.GETVIDEOALARMHISTORYLIST, v_973.b.POST, arg_1063, {
                timeout: 600000
              }));
            case 1:
            case "end":
              return arg_1067.stop();
          }
        }, v_1064);
      }))).apply(this, arguments);
    }
    function v_978(arg_1069) {
      return v_979.apply(this, arguments);
    }
    function v_979() {
      return (v_979 = Object(v_971.a)(Object(v_970.a)().mark(function v_1072(arg_1071) {
        return Object(v_970.a)().wrap(function (arg_1075) {
          for (;;) switch (arg_1075.prev = arg_1075.next) {
            case 0:
              return arg_1075.abrupt("return", Object(v_973.g)(v_972.GETHISTORYDATALIST, v_973.b.POST, arg_1071, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1075.stop();
          }
        }, v_1072);
      }))).apply(this, arguments);
    }
    function v_980(arg_1077) {
      return v_981.apply(this, arguments);
    }
    function v_981() {
      return (v_981 = Object(v_971.a)(Object(v_970.a)().mark(function v_1080(arg_1079) {
        return Object(v_970.a)().wrap(function (arg_1083) {
          for (;;) switch (arg_1083.prev = arg_1083.next) {
            case 0:
              return arg_1083.abrupt("return", Object(v_973.g)(v_972.GETHISTORYDATALIST, v_973.b.POST, arg_1079, {
                timeout: 30000
              }));
            case 1:
            case "end":
              return arg_1083.stop();
          }
        }, v_1080);
      }))).apply(this, arguments);
    }
    function v_982(arg_1085) {
      return v_983.apply(this, arguments);
    }
    function v_983() {
      return (v_983 = Object(v_971.a)(Object(v_970.a)().mark(function v_1088(arg_1087) {
        return Object(v_970.a)().wrap(function (arg_1091) {
          for (;;) switch (arg_1091.prev = arg_1091.next) {
            case 0:
              return arg_1091.abrupt("return", Object(v_973.g)(v_972.SAVEREPORTQUERYSCHEME, v_973.b.POST, arg_1087));
            case 1:
            case "end":
              return arg_1091.stop();
          }
        }, v_1088);
      }))).apply(this, arguments);
    }
    function v_984(arg_1093) {
      return v_985.apply(this, arguments);
    }
    function v_985() {
      return (v_985 = Object(v_971.a)(Object(v_970.a)().mark(function v_1096(arg_1095) {
        return Object(v_970.a)().wrap(function (arg_1099) {
          for (;;) switch (arg_1099.prev = arg_1099.next) {
            case 0:
              return arg_1099.abrupt("return", Object(v_973.g)(v_972.DELETEREPORTQUERYSCHEME, v_973.b.POST, arg_1095));
            case 1:
            case "end":
              return arg_1099.stop();
          }
        }, v_1096);
      }))).apply(this, arguments);
    }
    function v_986(arg_1101) {
      return v_987.apply(this, arguments);
    }
    function v_987() {
      return (v_987 = Object(v_971.a)(Object(v_970.a)().mark(function v_1104(arg_1103) {
        return Object(v_970.a)().wrap(function (arg_1107) {
          for (;;) switch (arg_1107.prev = arg_1107.next) {
            case 0:
              return arg_1107.abrupt("return", Object(v_973.g)(v_972.GETREPORTQUERYSCHEMELIST, v_973.b.POST, arg_1103));
            case 1:
            case "end":
              return arg_1107.stop();
          }
        }, v_1104);
      }))).apply(this, arguments);
    }
    function v_988(arg_1109) {
      return v_989.apply(this, arguments);
    }
    function v_989() {
      return (v_989 = Object(v_971.a)(Object(v_970.a)().mark(function v_1112(arg_1111) {
        return Object(v_970.a)().wrap(function (arg_1115) {
          for (;;) switch (arg_1115.prev = arg_1115.next) {
            case 0:
              return arg_1115.abrupt("return", Object(v_973.g)(v_972.GETHISTORYDATAREPORT, v_973.b.POST, arg_1111, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1115.stop();
          }
        }, v_1112);
      }))).apply(this, arguments);
    }
    function v_990(arg_1117) {
      return v_991.apply(this, arguments);
    }
    function v_991() {
      return (v_991 = Object(v_971.a)(Object(v_970.a)().mark(function v_1120(arg_1119) {
        return Object(v_970.a)().wrap(function (arg_1123) {
          for (;;) switch (arg_1123.prev = arg_1123.next) {
            case 0:
              return arg_1123.abrupt("return", Object(v_973.g)(v_972.GETDIYHISTORYDATALIST, v_973.b.POST, arg_1119, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1123.stop();
          }
        }, v_1120);
      }))).apply(this, arguments);
    }
    function v_992(arg_1125) {
      return v_993.apply(this, arguments);
    }
    function v_993() {
      return (v_993 = Object(v_971.a)(Object(v_970.a)().mark(function v_1128(arg_1127) {
        return Object(v_970.a)().wrap(function (arg_1131) {
          for (;;) switch (arg_1131.prev = arg_1131.next) {
            case 0:
              return arg_1131.abrupt("return", Object(v_973.g)(v_972.GETCHARTHISTORYDATALIST, v_973.b.POST, arg_1127, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1131.stop();
          }
        }, v_1128);
      }))).apply(this, arguments);
    }
    function v_994(arg_1133) {
      return v_995.apply(this, arguments);
    }
    function v_995() {
      return (v_995 = Object(v_971.a)(Object(v_970.a)().mark(function v_1136(arg_1135) {
        return Object(v_970.a)().wrap(function (arg_1139) {
          for (;;) switch (arg_1139.prev = arg_1139.next) {
            case 0:
              return arg_1139.abrupt("return", Object(v_973.g)(v_972.GETCHARTHISTORYTRENDDATALIST, v_973.b.POST, arg_1135, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1139.stop();
          }
        }, v_1136);
      }))).apply(this, arguments);
    }
    function v_996(arg_1141) {
      return v_997.apply(this, arguments);
    }
    function v_997() {
      return (v_997 = Object(v_971.a)(Object(v_970.a)().mark(function v_1144(arg_1143) {
        return Object(v_970.a)().wrap(function (arg_1147) {
          for (;;) switch (arg_1147.prev = arg_1147.next) {
            case 0:
              return arg_1147.abrupt("return", Object(v_973.g)(v_972.GETHISTORYHOUR, v_973.b.POST, arg_1143, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1147.stop();
          }
        }, v_1144);
      }))).apply(this, arguments);
    }
    function v_998(arg_1149) {
      return v_999.apply(this, arguments);
    }
    function v_999() {
      return (v_999 = Object(v_971.a)(Object(v_970.a)().mark(function v_1152(arg_1151) {
        return Object(v_970.a)().wrap(function (arg_1155) {
          for (;;) switch (arg_1155.prev = arg_1155.next) {
            case 0:
              return arg_1155.abrupt("return", Object(v_973.g)(v_972.GETHISTORYDIFFERENCEDAY, v_973.b.POST, arg_1151, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1155.stop();
          }
        }, v_1152);
      }))).apply(this, arguments);
    }
    function v_1000(arg_1157) {
      return v_1001.apply(this, arguments);
    }
    function v_1001() {
      return (v_1001 = Object(v_971.a)(Object(v_970.a)().mark(function v_1160(arg_1159) {
        return Object(v_970.a)().wrap(function (arg_1163) {
          for (;;) switch (arg_1163.prev = arg_1163.next) {
            case 0:
              return arg_1163.abrupt("return", Object(v_973.g)(v_972.GETHISTORYDIFFERENCEWEEKLY, v_973.b.POST, arg_1159, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1163.stop();
          }
        }, v_1160);
      }))).apply(this, arguments);
    }
    function v_1002(arg_1165) {
      return v_1003.apply(this, arguments);
    }
    function v_1003() {
      return (v_1003 = Object(v_971.a)(Object(v_970.a)().mark(function v_1168(arg_1167) {
        return Object(v_970.a)().wrap(function (arg_1171) {
          for (;;) switch (arg_1171.prev = arg_1171.next) {
            case 0:
              return arg_1171.abrupt("return", Object(v_973.g)(v_972.GETHISTORYDIFFERENCEMONTH, v_973.b.POST, arg_1167, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1171.stop();
          }
        }, v_1168);
      }))).apply(this, arguments);
    }
    function v_1004(arg_1173) {
      return v_1005.apply(this, arguments);
    }
    function v_1005() {
      return (v_1005 = Object(v_971.a)(Object(v_970.a)().mark(function v_1176(arg_1175) {
        return Object(v_970.a)().wrap(function (arg_1179) {
          for (;;) switch (arg_1179.prev = arg_1179.next) {
            case 0:
              return arg_1179.abrupt("return", Object(v_973.g)(v_972.GETHISTORYDIFFERENCEYEAR, v_973.b.POST, arg_1175, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1179.stop();
          }
        }, v_1176);
      }))).apply(this, arguments);
    }
    function v_1006(arg_1181) {
      return v_1007.apply(this, arguments);
    }
    function v_1007() {
      return (v_1007 = Object(v_971.a)(Object(v_970.a)().mark(function v_1184(arg_1183) {
        return Object(v_970.a)().wrap(function (arg_1187) {
          for (;;) switch (arg_1187.prev = arg_1187.next) {
            case 0:
              return arg_1187.abrupt("return", Object(v_973.g)(v_972.GETHISTORYDIYDIFFERENCEREPORT, v_973.b.POST, arg_1183, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1187.stop();
          }
        }, v_1184);
      }))).apply(this, arguments);
    }
    function v_1008(arg_1189) {
      return v_1009.apply(this, arguments);
    }
    function v_1009() {
      return (v_1009 = Object(v_971.a)(Object(v_970.a)().mark(function v_1192(arg_1191) {
        return Object(v_970.a)().wrap(function (arg_1195) {
          for (;;) switch (arg_1195.prev = arg_1195.next) {
            case 0:
              return arg_1195.abrupt("return", Object(v_973.g)(v_972.GETCHARTHISTORYTRENDDATABYDATE, v_973.b.POST, arg_1191, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_1195.stop();
          }
        }, v_1192);
      }))).apply(this, arguments);
    }
  },
  d21d: function (arg_1197, arg_1198, arg_1199) {
    'use strict';

    arg_1199.d(arg_1198, "a", function () {
      return v_1204;
    }), arg_1199.d(arg_1198, "c", function () {
      return v_1206;
    }), arg_1199.d(arg_1198, "d", function () {
      return v_1208;
    }), arg_1199.d(arg_1198, "e", function () {
      return v_1210;
    }), arg_1199.d(arg_1198, "b", function () {
      return v_1212;
    });
    var v_1200 = arg_1199("c7eb"),
      v_1201 = arg_1199("1da1"),
      v_1202 = arg_1199("7424"),
      v_1203 = arg_1199("b775");
    function v_1204(arg_1231) {
      return v_1205.apply(this, arguments);
    }
    function v_1205() {
      return (v_1205 = Object(v_1201.a)(Object(v_1200.a)().mark(function v_1234(arg_1233) {
        return Object(v_1200.a)().wrap(function (arg_1237) {
          for (;;) switch (arg_1237.prev = arg_1237.next) {
            case 0:
              return arg_1237.abrupt("return", Object(v_1203.g)(v_1202.ADDSCRIPT, v_1203.b.POST, arg_1233));
            case 1:
            case "end":
              return arg_1237.stop();
          }
        }, v_1234);
      }))).apply(this, arguments);
    }
    function v_1206(arg_1239) {
      return v_1207.apply(this, arguments);
    }
    function v_1207() {
      return (v_1207 = Object(v_1201.a)(Object(v_1200.a)().mark(function v_1242(arg_1241) {
        return Object(v_1200.a)().wrap(function (arg_1245) {
          for (;;) switch (arg_1245.prev = arg_1245.next) {
            case 0:
              return arg_1245.abrupt("return", Object(v_1203.g)(v_1202.DELSCRIPT, v_1203.b.POST, arg_1241));
            case 1:
            case "end":
              return arg_1245.stop();
          }
        }, v_1242);
      }))).apply(this, arguments);
    }
    function v_1208(arg_1247) {
      return v_1209.apply(this, arguments);
    }
    function v_1209() {
      return (v_1209 = Object(v_1201.a)(Object(v_1200.a)().mark(function v_1250(arg_1249) {
        return Object(v_1200.a)().wrap(function (arg_1253) {
          for (;;) switch (arg_1253.prev = arg_1253.next) {
            case 0:
              return arg_1253.abrupt("return", Object(v_1203.g)(v_1202.EDITSCRIPT, v_1203.b.POST, arg_1249));
            case 1:
            case "end":
              return arg_1253.stop();
          }
        }, v_1250);
      }))).apply(this, arguments);
    }
    function v_1210() {
      return v_1211.apply(this, arguments);
    }
    function v_1211() {
      return (v_1211 = Object(v_1201.a)(Object(v_1200.a)().mark(function v_1255() {
        return Object(v_1200.a)().wrap(function (arg_1257) {
          for (;;) switch (arg_1257.prev = arg_1257.next) {
            case 0:
              return arg_1257.abrupt("return", Object(v_1203.g)(v_1202.SCRIPTLIST, v_1203.b.POST));
            case 1:
            case "end":
              return arg_1257.stop();
          }
        }, v_1255);
      }))).apply(this, arguments);
    }
    function v_1212(arg_1259) {
      return v_1213.apply(this, arguments);
    }
    function v_1213() {
      return (v_1213 = Object(v_1201.a)(Object(v_1200.a)().mark(function v_1262(arg_1261) {
        return Object(v_1200.a)().wrap(function (arg_1265) {
          for (;;) switch (arg_1265.prev = arg_1265.next) {
            case 0:
              return arg_1265.abrupt("return", Object(v_1203.g)(v_1202.CHECKSCRIPT, v_1203.b.POST, arg_1261));
            case 1:
            case "end":
              return arg_1265.stop();
          }
        }, v_1262);
      }))).apply(this, arguments);
    }
  }
}]);