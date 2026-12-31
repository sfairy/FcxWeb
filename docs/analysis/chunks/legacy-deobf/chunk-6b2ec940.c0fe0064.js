(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-6b2ec940"], {
  "4f0b": function (arg_1, arg_2, arg_3) {},
  "8a21": function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.d(arg_8, "a", function () {
      return v_12;
    });
    var v_10 = arg_9("7424"),
      v_11 = arg_9("b775"),
      v_12 = {
        options: function () {
          return Object(v_11.g)(v_10.MAINTENANCEOPTIONS, v_11.b.POST);
        },
        stats: function () {
          return Object(v_11.g)(v_10.MAINTENANCESTATS, v_11.b.POST);
        },
        planList: function (arg_19) {
          return Object(v_11.g)(v_10.MAINTENANCEPLANLIST, v_11.b.POST, arg_19);
        },
        planAdd: function (arg_21) {
          return Object(v_11.g)(v_10.MAINTENANCEPLANADD, v_11.b.POST, arg_21);
        },
        planEdit: function (arg_23) {
          return Object(v_11.g)(v_10.MAINTENANCEPLANEDIT, v_11.b.POST, arg_23);
        },
        planDelete: function (arg_25) {
          return Object(v_11.g)(v_10.MAINTENANCEPLANDELETE, v_11.b.POST, arg_25);
        },
        repairList: function (arg_27) {
          return Object(v_11.g)(v_10.MAINTENANCEREPAIRLIST, v_11.b.POST, arg_27);
        },
        repairAdd: function (arg_29) {
          return Object(v_11.g)(v_10.MAINTENANCEREPAIRADD, v_11.b.POST, arg_29);
        },
        repairDelete: function (arg_31) {
          return Object(v_11.g)(v_10.MAINTENANCEREPAIRDELETE, v_11.b.POST, arg_31);
        },
        repairCreateOrder: function (arg_33) {
          return Object(v_11.g)(v_10.MAINTENANCEREPAIRCREATEORDER, v_11.b.POST, arg_33);
        },
        workOrderList: function (arg_35) {
          return Object(v_11.g)(v_10.MAINTENANCEWORKORDERLIST, v_11.b.POST, arg_35);
        },
        workOrderEdit: function (arg_37) {
          return Object(v_11.g)(v_10.MAINTENANCEWORKORDEREDIT, v_11.b.POST, arg_37);
        },
        workOrderDelete: function (arg_39) {
          return Object(v_11.g)(v_10.MAINTENANCEWORKORDERDELETE, v_11.b.POST, arg_39);
        },
        myWorkOrderList: function (arg_41) {
          return Object(v_11.g)(v_10.MAINTENANCEMYWORKORDERLIST, v_11.b.POST, arg_41);
        },
        myWorkOrderEdit: function (arg_43) {
          return Object(v_11.g)(v_10.MAINTENANCEMYWORKORDEREDIT, v_11.b.POST, arg_43);
        },
        archiveList: function (arg_45) {
          return Object(v_11.g)(v_10.MAINTENANCEARCHIVELIST, v_11.b.POST, arg_45);
        },
        archiveAdd: function (arg_47) {
          return Object(v_11.g)(v_10.MAINTENANCEARCHIVEADD, v_11.b.POST, arg_47);
        },
        archiveEdit: function (arg_49) {
          return Object(v_11.g)(v_10.MAINTENANCEARCHIVEEDIT, v_11.b.POST, arg_49);
        },
        archiveDelete: function (arg_51) {
          return Object(v_11.g)(v_10.MAINTENANCEARCHIVEDELETE, v_11.b.POST, arg_51);
        }
      };
  },
  e041: function (arg_53, arg_54, arg_55) {
    'use strict';

    arg_55("4f0b");
  },
  e913: function (arg_59, arg_60, arg_61) {
    'use strict';

    arg_61.r(arg_60), arg_61("b0c0");
    var v_62 = arg_61("2909"),
      v_63 = arg_61("5530"),
      v_64 = (arg_61("4de4"), arg_61("d81d"), arg_61("14d9"), arg_61("fb6a"), arg_61("a9e3"), arg_61("b680"), arg_61("d3b7"), arg_61("0643"), arg_61("2382"), arg_61("a573"), arg_61("313e")),
      v_65 = arg_61("1d40"),
      v_66 = arg_61("3d15"),
      v_67 = arg_61("8a21"),
      v_68 = arg_61("2f62"),
      v_69 = {},
      v_70 = !1,
      v_71 = function (arg_97, arg_98) {
        var v_99 = "1.23452384164.123412416";
        null !== document.getElementById(v_99) && document.body.removeChild(document.getElementById(v_99)), function () {
          if (!v_70) {
            var v_107 = document.createElement("style");
            v_107.id = "wm-anim-styles", v_107.textContent = "@keyframes wm-breathe {  0%, 100% { opacity: 0.85; border-color: rgba(24, 144, 255, 0.10); box-shadow: 0 4px 12px rgba(20, 35, 52, 0.06); }  50% { opacity: 1; border-color: rgba(24, 144, 255, 0.55); box-shadow: 0 6px 24px rgba(24, 144, 255, 0.18); }}@keyframes wm-text-glow {  0%, 100% { text-shadow: 0 0 0 transparent, 0 1px 0 rgba(255,255,255,0.50); color: rgba(46,55,70,0.72); }  50% { text-shadow: 0 0 14px rgba(24,144,255,0.35), 0 0 4px rgba(24,144,255,0.20), 0 1px 0 rgba(255,255,255,0.55); color: rgba(24,100,220,0.85); }}.wm-container {  animation: wm-breathe 3s ease-in-out infinite;}.wm-text {  animation: wm-text-glow 2.5s ease-in-out infinite;}", document.head.appendChild(v_107), v_70 = !0;
          }
        }();
        var v_100 = document.createElement("div");
        v_100.id = v_99, v_100.className = "wm-container", v_100.innerHTML = "<div class=\"wm-text\">" + arg_97 + "</div><div class=\"wm-text\">" + arg_98 + "</div>", v_100.style.pointerEvents = "none", v_100.style.right = "18px", v_100.style.bottom = "18px", v_100.style.position = "fixed", v_100.style.zIndex = "100000", v_100.style.padding = "8px 12px", v_100.style.border = "1px solid rgba(24,144,255,0.28)", v_100.style.borderRadius = "6px", v_100.style.background = "rgba(255,255,255,0.75)", v_100.style.boxShadow = "0 6px 18px rgba(20,35,52,0.12)", v_100.style.backdropFilter = "blur(6px)", v_100.style.color = "rgba(46,55,70,0.72)", v_100.style.fontSize = "12px", v_100.style.fontWeight = "600", v_100.style.letterSpacing = "0.3px", v_100.style.lineHeight = "1.35", v_100.style.textAlign = "right", v_100.style.userSelect = "none", v_100.style.opacity = "1";
        var v_101 = document.getElementById("WaterMarkShow");
        return null != v_101 && v_101.appendChild(v_100), v_99;
      };
    v_69.set = function (arg_109, arg_110) {
      var v_111 = v_71(arg_109, arg_110);
      setInterval(function () {
        null === document.getElementById(v_111) && (v_111 = v_71(arg_109, arg_110));
      }, 500), window.onresize = function () {
        v_71(arg_109, arg_110);
      };
    };
    var v_72 = v_69,
      v_73 = arg_61("cadb"),
      v_74 = {
        name: "Analysis",
        i18n: arg_61("89fe"),
        data: function () {
          return {
            loading: !0,
            OptLoading: !0,
            echartsViewOnline: null,
            echartsViewTrend: null,
            refreshTimer: null,
            clockTimer: null,
            nowLabel: "--",
            runtimeOpen: !1,
            cpuHistoryLimit: 20,
            cpuHistoryLabels: [],
            cpuHistoryValues: [],
            memHistoryLimit: 20,
            memHistoryLabels: [],
            memHistoryValues: [],
            optionOnlineDonut: {
              animation: !1,
              polar: {
                radius: ["86%", "70%"],
                center: ["50%", "50%"]
              },
              angleAxis: {
                max: 100,
                show: !1
              },
              radiusAxis: {
                type: "category",
                show: !0,
                axisLabel: {
                  show: !1
                },
                axisLine: {
                  show: !1
                },
                axisTick: {
                  show: !1
                }
              },
              series: [{
                type: "bar",
                roundCap: !0,
                barWidth: 12,
                showBackground: !0,
                backgroundStyle: {
                  color: "#eef1f3"
                },
                data: [0],
                coordinateSystem: "polar",
                itemStyle: {
                  normal: {
                    color: "#13c2c2"
                  }
                }
              }]
            },
            optionTrend: {
              animation: !1,
              grid: {
                top: 18,
                left: 8,
                right: 12,
                bottom: 10,
                containLabel: !0
              },
              tooltip: {
                trigger: "axis"
              },
              xAxis: {
                type: "category",
                boundaryGap: !1,
                data: [],
                axisLine: {
                  lineStyle: {
                    color: "#eef1f3"
                  }
                },
                axisLabel: {
                  color: "rgba(0,0,0,0.35)",
                  fontSize: 10
                }
              },
              yAxis: {
                type: "value",
                min: 0,
                max: 100,
                splitNumber: 4,
                axisLabel: {
                  color: "rgba(0,0,0,0.35)",
                  fontSize: 10,
                  formatter: "{value}%"
                },
                splitLine: {
                  lineStyle: {
                    color: "#f4f6f8"
                  }
                }
              },
              series: [{
                name: "CPU",
                type: "line",
                smooth: !0,
                symbol: "none",
                data: [],
                lineStyle: {
                  width: 2,
                  color: "#13c2c2"
                },
                areaStyle: {
                  color: "rgba(19, 194, 194, 0.14)"
                }
              }, {
                name: "MEM",
                type: "line",
                smooth: !0,
                symbol: "none",
                data: [],
                lineStyle: {
                  width: 2,
                  color: "#08979c",
                  type: "dashed"
                },
                areaStyle: {
                  color: "rgba(8, 151, 156, 0.08)"
                }
              }]
            },
            SystemInfo: {
              CpuInfo: {
                Number: 0,
                Cores: 0,
                UsedPercent: ["00.00"],
                Load: {
                  load1: 0,
                  load5: 0,
                  load15: 0
                }
              },
              DiskInfo: {
                total: 40,
                free: 20,
                used: 10,
                usedPercent: 0
              },
              MemInfo: {
                available: 0,
                free: 0,
                goUsed: 0,
                total: 0,
                used: 0,
                usedPercent: 0
              },
              HostInfo: {
                hostname: "DESKTOP-VDQD76M",
                uptime: 0,
                bootTime: 0,
                procs: 0,
                os: "windows",
                platform: "Microsoft Windows 10 Pro",
                platformFamily: "Standalone Workstation",
                platformVersion: "10.0.19045",
                kernelVersion: "10.0.19045",
                kernelArch: "x86_64",
                virtualizationSystem: "",
                virtualizationRole: "",
                hostId: ""
              },
              NetWork: {
                Receive: 0,
                Sent: 0
              },
              TimeZone: "Asia/Shanghai",
              Goroutine: 0,
              AppCount: 0,
              DeviceCount: 0,
              DeviceOffCount: 0,
              AlarmCount: 0,
              DataCount: 0,
              VideoCount: 0
            },
            IsLicense: !0,
            lastUpdatedLabel: "--",
            todoOrders: [],
            alarms: [],
            todoCount: 0,
            overdueCount: 0,
            L: {
              dashboard: "数据驾驶舱",
              refresh: "刷新",
              deviceStatus: "设备运行状态",
              onlineRate: "设备在线率",
              online: "在线",
              offline: "离线",
              throughput: "资源吞吐趋势",
              sampleHint: "近 20 次采样",
              todoOrders: "待办工单",
              realtimeAlarm: "实时告警",
              quickEntry: "快捷入口",
              commonUse: "常用功能",
              viewAll: "查看全部",
              noOrder: "暂无待办工单",
              noAlarm: "暂无实时告警",
              expand: "展开",
              collapse: "收起",
              videoDetection: "视频检测模型",
              videoDetectionDesc: "AI 视频分析",
              report: "数据报表",
              reportDesc: "查看统计报表",
              alarmCenter: "实时告警",
              alarmDesc: "监控当前告警",
              myOrder: "我的工单",
              myOrderDesc: "处理待办工单",
              accessDevice: "接入设备",
              onlineDevice: "在线设备",
              dataPoint: "实时数据点",
              todayAlarm: "今日告警",
              todoOrder: "待办工单",
              runDuration: "服务运行时长",
              pri1: "低",
              pri2: "中",
              pri3: "高",
              lv0: "提示",
              lv1: "次要",
              lv2: "重要",
              lv3: "紧急",
              lv4: "致命"
            }
          };
        },
        computed: Object(v_63.a)(Object(v_63.a)({}, Object(v_68.e)("setting", ["langList", "isMobile", "systemVersion", "ProtectedID"])), {}, {
          deviceCount: function () {
            return Number(this.SystemInfo.DeviceCount || 0);
          },
          offlineCount: function () {
            return Number(this.SystemInfo.DeviceOffCount || 0);
          },
          onlineCount: function () {
            return Math.max(this.deviceCount - this.offlineCount, 0);
          },
          onlineRatePct: function () {
            return this.deviceCount ? (this.onlineCount / this.deviceCount * 100).toFixed(1) : 0;
          },
          cpuPercent: function () {
            return parseFloat(this.SystemInfo.CpuInfo.UsedPercent[0]) || 0;
          },
          memPercent: function () {
            return Number(this.SystemInfo.MemInfo.usedPercent) || 0;
          },
          diskPercent: function () {
            return Number(this.SystemInfo.DiskInfo.usedPercent) || 0;
          },
          kpiList: function () {
            var v_115 = this.SystemInfo,
              v_116 = this.systemVersion || "";
            return [{
              label: this.L.accessDevice,
              value: this.deviceCount,
              unit: this.L.online,
              icon: "appstore",
              footNum: String(v_115.AppCount || 0),
              footText: " 个应用",
              footTone: "ok"
            }, {
              label: this.L.onlineDevice,
              value: this.onlineCount,
              unit: this.L.online,
              icon: "laptop",
              footNum: this.onlineRatePct + "%",
              footText: " 在线率",
              footTone: "ok"
            }, {
              label: this.L.dataPoint,
              value: v_115.DataCount || 0,
              unit: "点",
              icon: "database",
              footNum: String(v_115.VideoCount || 0),
              footText: " 路视频",
              footTone: ""
            }, {
              label: this.L.todayAlarm,
              value: v_115.AlarmCount || 0,
              unit: "条",
              icon: "exclamation-circle",
              footNum: "▲",
              footText: " 实时告警",
              footTone: "down"
            }, {
              label: this.L.todoOrder,
              value: this.todoCount,
              unit: "单",
              icon: "tool",
              footNum: String(this.overdueCount),
              footText: " 单已超时",
              footTone: "down"
            }, {
              label: this.L.runDuration,
              value: (Number(v_115.HostInfo.uptime || 0) / 24).toFixed(0),
              unit: "天",
              icon: "clock-circle",
              footNum: v_116 ? "版本 " + v_116 : "",
              footText: "",
              footTone: ""
            }];
          },
          quickList: function () {
            return [{
              name: this.L.videoDetection,
              desc: this.L.videoDetectionDesc,
              icon: "deployment-unit",
              key: "videoDetection"
            }, {
              name: this.L.report,
              desc: this.L.reportDesc,
              icon: "bar-chart",
              key: "report"
            }, {
              name: this.L.alarmCenter,
              desc: this.L.alarmDesc,
              icon: "alert",
              key: "alarm"
            }, {
              name: this.L.myOrder,
              desc: this.L.myOrderDesc,
              icon: "schedule",
              key: "myOrder"
            }];
          }
        }),
        watch: {
          "$i18n.locale": function () {
            this.updateChartLocale();
          }
        },
        methods: {
          formatSiteTimeZone: function (arg_119) {
            return Object(v_73.c)(arg_119, this.$i18n.locale);
          },
          createPercentTooltipFormatter: function (arg_121) {
            var v_122 = this;
            return function (arg_125) {
              return arg_125.length ? arg_125[0].axisValue + "<br/>" + v_122.$t(arg_121) + ": " + arg_125[0].value + "%" : "";
            };
          },
          updateChartLocale: function () {
            this.optionTrend.series[0].name = this.$t("dashBoard.CPU"), this.optionTrend.series[1].name = this.$t("dashBoard.MemoryShort"), this.echartsViewTrend && this.echartsViewTrend.setOption(this.optionTrend, !0);
          },
          startClock: function () {
            var v_127 = this;
            this.stopClock(), this.updateClock(), this.clockTimer = setInterval(function () {
              return v_127.updateClock();
            }, 1000);
          },
          stopClock: function () {
            this.clockTimer && (clearInterval(this.clockTimer), this.clockTimer = null);
          },
          updateClock: function () {
            this.nowLabel = Object(v_73.a)(Date.now(), "MM-DD HH:mm:ss");
          },
          updateCpuChart: function (arg_129) {
            var v_130 = Number(parseFloat(arg_129).toFixed(2));
            this.cpuHistoryLabels.push(this.getCurrentTimeLabel()), this.cpuHistoryValues.push(v_130), this.cpuHistoryLabels.length > this.cpuHistoryLimit && (this.cpuHistoryLabels.shift(), this.cpuHistoryValues.shift());
          },
          updateMemChart: function (arg_133) {
            var v_134 = Number(parseFloat(arg_133).toFixed(2));
            this.memHistoryLabels.push(this.getCurrentTimeLabel()), this.memHistoryValues.push(v_134), this.memHistoryLabels.length > this.memHistoryLimit && (this.memHistoryLabels.shift(), this.memHistoryValues.shift());
          },
          updateTrend: function () {
            this.optionTrend.xAxis.data = Object(v_62.a)(this.cpuHistoryLabels), this.optionTrend.series[0].data = Object(v_62.a)(this.cpuHistoryValues), this.optionTrend.series[1].data = Object(v_62.a)(this.memHistoryValues), this.echartsViewTrend && this.echartsViewTrend.setOption(this.optionTrend, !0);
          },
          getCurrentTimeLabel: function () {
            return Object(v_73.a)(Date.now(), "HH:mm:ss");
          },
          startAutoRefresh: function () {
            var v_137 = this;
            this.stopAutoRefresh(), this.refreshTimer = setInterval(function () {
              v_137.GetSystemAnalysis();
            }, 3000);
          },
          stopAutoRefresh: function () {
            this.refreshTimer && (clearInterval(this.refreshTimer), this.refreshTimer = null);
          },
          resizeCharts: function () {
            var v_139 = this;
            this.$nextTick(function () {
              v_139.echartsViewOnline && v_139.echartsViewOnline.resize(), v_139.echartsViewTrend && v_139.echartsViewTrend.resize();
            });
          },
          GetSystemAnalysis: function () {
            var v_141 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              v_142 = this;
            v_141 && (v_142.OptLoading = !0), Object(v_65.u)().then(function (arg_145) {
              v_141 && (v_142.OptLoading = !1);
              var v_146 = arg_145.data.list;
              v_142.SystemInfo = Object.assign({}, v_142.SystemInfo, v_146), v_142.SystemInfo.CpuInfo.UsedPercent[0] = parseFloat(v_142.SystemInfo.CpuInfo.UsedPercent[0]).toFixed(2), v_142.SystemInfo.CpuInfo.Load.load1 = parseFloat(v_142.SystemInfo.CpuInfo.Load.load1).toFixed(2), v_142.SystemInfo.CpuInfo.Load.load5 = parseFloat(v_142.SystemInfo.CpuInfo.Load.load5).toFixed(2), v_142.SystemInfo.CpuInfo.Load.load15 = parseFloat(v_142.SystemInfo.CpuInfo.Load.load15).toFixed(2), v_142.SystemInfo.DiskInfo.total = (parseFloat(v_142.SystemInfo.DiskInfo.total) / 1073741824).toFixed(0), v_142.SystemInfo.DiskInfo.free = (parseFloat(v_142.SystemInfo.DiskInfo.free) / 1073741824).toFixed(0), v_142.SystemInfo.DiskInfo.used = (parseFloat(v_142.SystemInfo.DiskInfo.used) / 1073741824).toFixed(0), v_142.SystemInfo.DiskInfo.usedPercent = parseFloat(v_142.SystemInfo.DiskInfo.usedPercent).toFixed(0), v_142.SystemInfo.MemInfo.total = (parseFloat(v_142.SystemInfo.MemInfo.total) / 1073741824).toFixed(0), v_142.SystemInfo.MemInfo.used = (parseFloat(v_142.SystemInfo.MemInfo.used) / 1073741824).toFixed(0), v_142.SystemInfo.MemInfo.free = (parseFloat(v_142.SystemInfo.MemInfo.free) / 1073741824).toFixed(0), v_142.SystemInfo.MemInfo.goUsed = (parseFloat(v_142.SystemInfo.MemInfo.goUsed) / 1048576).toFixed(0), v_142.SystemInfo.MemInfo.usedPercent = parseFloat(v_142.SystemInfo.MemInfo.usedPercent).toFixed(0), v_142.SystemInfo.NetWork.Receive = (parseFloat(v_142.SystemInfo.NetWork.Receive) / 1048576).toFixed(0), v_142.SystemInfo.NetWork.Sent = (parseFloat(v_142.SystemInfo.NetWork.Sent) / 1048576).toFixed(0), v_142.SystemInfo.HostInfo.uptime = (parseInt(v_142.SystemInfo.HostInfo.uptime) / 3600).toFixed(0), v_142.SystemInfo.HostInfo.bootTime = v_142.SystemInfo.BootTime || v_142.SystemInfo.HostInfo.bootTime, v_142.updateCpuChart(v_142.SystemInfo.CpuInfo.UsedPercent[0]), v_142.updateMemChart(v_142.SystemInfo.MemInfo.usedPercent), v_142.updateTrend(), v_142.lastUpdatedLabel = v_142.getCurrentTimeLabel(), v_142.optionOnlineDonut.series[0].data[0] = Number(v_142.onlineRatePct), v_142.echartsViewOnline && v_142.echartsViewOnline.setOption(v_142.optionOnlineDonut, !0), v_142.resizeCharts();
            }).catch(function () {
              v_141 && (v_142.OptLoading = !1);
            });
          },
          loadOrders: function () {
            var v_149 = this;
            v_67.a.myWorkOrderList({
              keyword: "",
              status: ""
            }).then(function (arg_151) {
              var v_152 = arg_151.data || {},
                v_153 = v_152.list || v_152.data || [],
                v_154 = {
                  pending: v_149.$t("maintenance.status.pending"),
                  assigned: v_149.$t("maintenance.status.assigned"),
                  in_progress: v_149.$t("maintenance.status.inProgress"),
                  paused: v_149.$t("maintenance.status.paused"),
                  closed: v_149.$t("maintenance.status.completed")
                },
                v_155 = {
                  1: v_149.L.pri1,
                  2: v_149.L.pri2,
                  3: v_149.L.pri3
                };
              v_149.todoOrders = v_153.filter(function (arg_161) {
                return "closed" !== arg_161.status;
              }).slice(0, 5).map(function (arg_163) {
                return {
                  title: arg_163.title || "-",
                  status: arg_163.status || "pending",
                  statusText: v_154[arg_163.status] || arg_163.status || "-",
                  device: arg_163.device_name || "",
                  priorityText: v_155[arg_163.priority] || ""
                };
              });
            }).catch(function () {});
          },
          loadAlarms: function () {
            var v_165 = this;
            Object(v_66.e)({
              deviceList: [],
              dataList: []
            }).then(function (arg_167) {
              if (0 === arg_167.data.code && Array.isArray(arg_167.data.list)) {
                var v_168 = {
                  0: v_165.L.lv0,
                  1: v_165.L.lv1,
                  2: v_165.L.lv2,
                  3: v_165.L.lv3,
                  4: v_165.L.lv4
                };
                v_165.alarms = arg_167.data.list.slice(0, 5).map(function (arg_171) {
                  var v_172 = Number(void 0 !== arg_171.AlarmLevel ? arg_171.AlarmLevel : void 0 !== arg_171.alarmLevel ? arg_171.alarmLevel : 0);
                  return {
                    level: v_172,
                    levelText: v_168[v_172] || v_168[0],
                    name: arg_171.AlarmName || arg_171.name || "-",
                    value: arg_171.AlarmMessage || arg_171.message || "",
                    device: arg_171.DeviceName || arg_171.deviceName || "",
                    time: arg_171.HappenTime ? Object(v_73.a)(arg_171.HappenTime, "HH:mm:ss") : ""
                  };
                });
              }
            }).catch(function () {});
          },
          loadTodo: function () {
            var v_175 = this;
            v_67.a.stats().then(function (arg_177) {
              var v_178 = arg_177.data || {},
                v_179 = v_178.data && !Array.isArray(v_178.data) ? v_178.data : v_178;
              v_175.todoCount = Number(v_179.open_orders || 0), v_175.overdueCount = Number(v_179.overdue_plans || 0);
            }).catch(function () {});
          },
          initMap: function () {
            var v_183 = this;
            this.echartsViewOnline && (this.echartsViewOnline.dispose(), this.echartsViewOnline = null), this.echartsViewTrend && (this.echartsViewTrend.dispose(), this.echartsViewTrend = null);
            var v_184 = this.$refs.onlineDonut,
              v_185 = this.$refs.trendChart;
            v_184 && (this.echartsViewOnline = v_64.init(v_184, null), this.optionOnlineDonut.series[0].data[0] = Number(this.onlineRatePct), this.echartsViewOnline.setOption(this.optionOnlineDonut, !0)), v_185 && (this.echartsViewTrend = v_64.init(v_185, null), this.updateChartLocale(), this.updateTrend(), this.echartsViewTrend.setOption(this.optionTrend, !0)), this.resizeCharts(), setTimeout(function () {
              return v_183.resizeCharts();
            }, 100);
          },
          GetSystemParams: function () {
            var v_189 = this;
            Object(v_65.D)().then(function (arg_191) {
              v_189.$store.state.setting.IsOEM = arg_191.data.list.IsOEM, v_189.IsLicense = v_189.$store.state.setting.IsOEM, v_189.IsLicense || v_72.set("www.ismctl.com", v_189.$t("previewWatermark.trial"));
            }).catch(function () {});
          },
          goAlarm: function () {
            this.$router.push("/Real-timeAlarm");
          },
          goMyOrder: function () {
            this.$router.push("/MaintenanceMyWorkOrder");
          },
          goProjectMgr: function () {
            this.$router.push("/Project");
          },
          goQuick: function (arg_193) {
            "videoDetection" === arg_193.key ? this.$router.push("/VideoManager/videoAnalysis") : "report" === arg_193.key ? this.$router.push("/Reporting") : "alarm" === arg_193.key ? this.goAlarm() : "myOrder" === arg_193.key && this.$router.push("/MaintenanceMyWorkOrder");
          },
          refreshDashboard: function () {
            var v_195 = this;
            this.loadAlarms(), this.loadTodo(), this.$nextTick(function () {
              v_195.initMap(), v_195.GetSystemAnalysis(!0), v_195.startAutoRefresh();
            }), this.loadOrders();
          }
        },
        created: function () {
          this.GetSystemParams();
        },
        mounted: function () {
          this.startClock(), this.refreshDashboard();
        },
        deactivated: function () {
          this.stopAutoRefresh(), this.stopClock();
        },
        activated: function () {
          this._hasBeenActivated && (this.startClock(), this.refreshDashboard()), this._hasBeenActivated = !0;
        },
        beforeDestroy: function () {
          this.stopAutoRefresh(), this.stopClock(), this.echartsViewOnline && (this.echartsViewOnline.dispose(), this.echartsViewOnline = null), this.echartsViewTrend && (this.echartsViewTrend.dispose(), this.echartsViewTrend = null);
        }
      },
      v_75 = v_74,
      v_76 = (arg_61("e041"), arg_61("2877")),
      v_77 = Object(v_76.a)(v_75, function () {
        var v_197 = this,
          v_198 = v_197._self._c;
        return v_198("div", {
          staticClass: "ds-page",
          attrs: {
            id: "WaterMarkShow"
          }
        }, [v_198("a-spin", {
          attrs: {
            tip: v_197.$t("dashBoard.loading"),
            size: "large",
            spinning: v_197.OptLoading
          }
        }, [v_198("div", {
          staticClass: "ds-inner"
        }, [v_198("header", {
          staticClass: "ds-head"
        }, [v_198("div", {
          staticClass: "ds-head-main"
        }, [v_198("div", {
          staticClass: "ds-crumb"
        }, [v_197._v("工作台 / "), v_198("b", [v_197._v(v_197._s(v_197.L.dashboard))])]), v_198("h1", {
          staticClass: "ds-title"
        }, [v_197._v(v_197._s(v_197.L.dashboard))])]), v_198("div", {
          staticClass: "ds-head-side"
        }, [v_198("span", {
          staticClass: "ds-clock"
        }, [v_197._v(v_197._s(v_197.nowLabel))]), v_198("span", {
          staticClass: "ds-status"
        }, [v_198("i", {
          staticClass: "ds-dot"
        }), v_197._v(v_197._s(v_197.$t("dashBoard.live")))])])]), v_198("section", {
          staticClass: "ds-kpis"
        }, v_197._l(v_197.kpiList, function (arg_201, arg_202) {
          return v_198("div", {
            key: arg_202,
            staticClass: "ds-kpi",
            class: "kpi-" + arg_202
          }, [v_198("div", {
            staticClass: "ds-kpi-h"
          }, [v_198("span", {
            staticClass: "ds-kpi-l"
          }, [v_197._v(v_197._s(arg_201.label))]), v_198("span", {
            staticClass: "ds-kpi-ic"
          }, [v_198("a-icon", {
            attrs: {
              type: arg_201.icon
            }
          })], 1)]), v_198("div", {
            staticClass: "ds-kpi-v"
          }, [v_197._v(v_197._s(arg_201.value)), v_198("small", [v_197._v(v_197._s(arg_201.unit))])]), v_198("div", {
            staticClass: "ds-kpi-f"
          }, [v_198("span", {
            class: "ft-" + arg_201.footTone
          }, [v_197._v(v_197._s(arg_201.footNum))]), v_197._v(v_197._s(arg_201.footText))])]);
        }), 0), v_198("section", {
          staticClass: "ds-grid"
        }, [v_198("div", {
          staticClass: "ds-card"
        }, [v_198("div", {
          staticClass: "ds-card-h"
        }, [v_198("b", [v_197._v(v_197._s(v_197.L.deviceStatus))]), v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.updated")) + " " + v_197._s(v_197.lastUpdatedLabel))])]), v_198("div", {
          staticClass: "ds-card-b"
        }, [v_198("div", {
          staticClass: "ds-donut-wrap"
        }, [v_198("div", {
          ref: "onlineDonut",
          staticClass: "ds-donut"
        }), v_198("div", {
          staticClass: "ds-donut-c"
        }, [v_198("b", [v_197._v(v_197._s(v_197.onlineRatePct) + "%")]), v_198("span", [v_197._v(v_197._s(v_197.L.onlineRate))])])]), v_198("div", {
          staticClass: "ds-dev-lg"
        }, [v_198("div", [v_198("i", {
          staticClass: "lg-dot on"
        }), v_197._v(v_197._s(v_197.L.online) + " "), v_198("b", [v_197._v(v_197._s(v_197.onlineCount))])]), v_198("div", [v_198("i", {
          staticClass: "lg-dot off"
        }), v_197._v(v_197._s(v_197.L.offline) + " "), v_198("b", [v_197._v(v_197._s(v_197.offlineCount))])])]), v_198("div", {
          staticClass: "ds-mini-hr"
        }), v_198("div", {
          staticClass: "ds-res"
        }, [v_198("div", {
          staticClass: "ds-res-row"
        }, [v_198("span", [v_197._v("CPU")]), v_198("div", {
          staticClass: "ds-res-bar"
        }, [v_198("i", {
          style: {
            width: v_197.cpuPercent + "%"
          }
        })]), v_198("b", [v_197._v(v_197._s(v_197.cpuPercent) + "%")])]), v_198("div", {
          staticClass: "ds-res-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.MemoryShort")))]), v_198("div", {
          staticClass: "ds-res-bar"
        }, [v_198("i", {
          staticClass: "g",
          style: {
            width: v_197.memPercent + "%"
          }
        })]), v_198("b", [v_197._v(v_197._s(v_197.memPercent) + "%")])]), v_198("div", {
          staticClass: "ds-res-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.Disk")))]), v_198("div", {
          staticClass: "ds-res-bar"
        }, [v_198("i", {
          staticClass: "o",
          style: {
            width: v_197.diskPercent + "%"
          }
        })]), v_198("b", [v_197._v(v_197._s(v_197.diskPercent) + "%")])])])])]), v_198("div", {
          staticClass: "ds-card"
        }, [v_198("div", {
          staticClass: "ds-card-h"
        }, [v_198("b", [v_197._v(v_197._s(v_197.L.throughput))]), v_198("span", [v_197._v(v_197._s(v_197.L.sampleHint))])]), v_198("div", {
          staticClass: "ds-card-b ds-chart-wrap"
        }, [v_198("div", {
          ref: "trendChart",
          staticClass: "ds-trend"
        }), v_198("div", {
          staticClass: "ds-lg2"
        }, [v_198("span", [v_198("i", {
          staticClass: "lg-dot on"
        }), v_197._v(v_197._s(v_197.$t("dashBoard.CPU")))]), v_198("span", [v_198("i", {
          staticClass: "lg-dot cyan"
        }), v_197._v(v_197._s(v_197.$t("dashBoard.MemoryShort")))])])])]), v_198("div", {
          staticClass: "ds-card"
        }, [v_198("div", {
          staticClass: "ds-card-h"
        }, [v_198("b", [v_197._v(v_197._s(v_197.L.todoOrders))]), v_198("a", {
          staticClass: "ds-link",
          on: {
            click: v_197.goMyOrder
          }
        }, [v_197._v(v_197._s(v_197.L.viewAll) + " →")])]), v_198("div", {
          staticClass: "ds-card-b"
        }, [v_197.todoOrders.length ? v_198("div", {
          staticClass: "ds-plist"
        }, v_197._l(v_197.todoOrders, function (arg_205, arg_206) {
          return v_198("div", {
            key: arg_206,
            staticClass: "ds-pi",
            on: {
              click: v_197.goMyOrder
            }
          }, [v_198("div", {
            staticClass: "ds-pi-ic",
            class: "pi-" + arg_206
          }, [v_198("a-icon", {
            attrs: {
              type: ["tool", "alert", "clock-circle", "schedule"][arg_206 % 4]
            }
          })], 1), v_198("div", {
            staticClass: "ds-pi-main"
          }, [v_198("div", {
            staticClass: "ds-pi-t"
          }, [v_198("b", {
            attrs: {
              title: arg_205.title
            }
          }, [v_197._v(v_197._s(arg_205.title))]), v_198("span", {
            class: "st-" + arg_205.status
          }, [v_197._v(v_197._s(arg_205.statusText))])]), v_198("div", {
            staticClass: "ds-pi-sub"
          }, [v_197._v(v_197._s(arg_205.device)), arg_205.priorityText ? v_198("em", [v_197._v(" · " + v_197._s(arg_205.priorityText))]) : v_197._e()])])]);
        }), 0) : v_198("div", {
          staticClass: "ds-empty"
        }, [v_197._v(v_197._s(v_197.L.noOrder))])])])]), v_198("section", {
          staticClass: "ds-grid2"
        }, [v_198("div", {
          staticClass: "ds-card"
        }, [v_198("div", {
          staticClass: "ds-card-h"
        }, [v_198("b", [v_197._v(v_197._s(v_197.L.realtimeAlarm))]), v_198("a", {
          staticClass: "ds-link",
          on: {
            click: v_197.goAlarm
          }
        }, [v_197._v(v_197._s(v_197.L.viewAll) + " →")])]), v_197.alarms.length ? v_198("div", {
          staticClass: "ds-alist"
        }, v_197._l(v_197.alarms, function (arg_209, arg_210) {
          return v_198("div", {
            key: arg_210,
            staticClass: "ds-arow",
            on: {
              click: v_197.goAlarm
            }
          }, [v_198("span", {
            staticClass: "ds-lv",
            class: "lv" + arg_209.level
          }, [v_197._v(v_197._s(arg_209.levelText))]), v_198("div", {
            staticClass: "ds-a-main"
          }, [v_198("b", [v_197._v(v_197._s(v_197.$t(arg_209.name)))]), arg_209.value ? v_198("span", [v_197._v(" · " + v_197._s(v_197.$t(arg_209.value)))]) : v_197._e(), v_198("div", {
            staticClass: "ds-a-dev"
          }, [v_197._v(v_197._s(arg_209.device))])]), v_198("div", {
            staticClass: "ds-a-time"
          }, [v_197._v(v_197._s(arg_209.time))])]);
        }), 0) : v_198("div", {
          staticClass: "ds-empty"
        }, [v_197._v(v_197._s(v_197.L.noAlarm))])]), v_198("div", {
          staticClass: "ds-card"
        }, [v_198("div", {
          staticClass: "ds-card-h"
        }, [v_198("b", [v_197._v(v_197._s(v_197.L.quickEntry))]), v_198("span", [v_197._v(v_197._s(v_197.L.commonUse))])]), v_198("div", {
          staticClass: "ds-quick"
        }, v_197._l(v_197.quickList, function (arg_213, arg_214) {
          return v_198("div", {
            key: arg_214,
            staticClass: "ds-qi",
            on: {
              click: function (arg_217) {
                return v_197.goQuick(arg_213);
              }
            }
          }, [v_198("div", {
            staticClass: "ds-qi-ic",
            class: "qi-" + arg_214
          }, [v_198("a-icon", {
            attrs: {
              type: arg_213.icon
            }
          })], 1), v_198("b", [v_197._v(v_197._s(arg_213.name))]), v_198("span", [v_197._v(v_197._s(arg_213.desc))])]);
        }), 0)])]), v_198("section", {
          staticClass: "ds-runtime-sec"
        }, [v_198("div", {
          staticClass: "ds-collapse-bar",
          on: {
            click: function (arg_219) {
              v_197.runtimeOpen = !v_197.runtimeOpen;
            }
          }
        }, [v_198("b", [v_197._v(v_197._s(v_197.$t("dashBoard.RuntimeInfo")))]), v_198("span", [v_197._v(v_197._s(v_197.runtimeOpen ? v_197.L.collapse : v_197.L.expand) + " "), v_198("a-icon", {
          attrs: {
            type: v_197.runtimeOpen ? "up" : "down"
          }
        })], 1)]), v_198("div", {
          directives: [{
            name: "show",
            rawName: "v-show",
            value: v_197.runtimeOpen,
            expression: "runtimeOpen"
          }],
          staticClass: "ds-card ds-runtime"
        }, [v_198("div", {
          staticClass: "ds-runtime-grid"
        }, [v_198("div", {
          staticClass: "ds-runtime-col"
        }, [v_198("div", {
          staticClass: "ds-meta-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.system")))]), v_198("b", [v_197._v(v_197._s(v_197.SystemInfo.HostInfo.platform))])]), v_198("div", {
          staticClass: "ds-meta-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.BootTime")))]), v_198("b", [v_197._v(v_197._s(v_197.SystemInfo.HostInfo.bootTime))])]), v_198("div", {
          staticClass: "ds-meta-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.RunTime")))]), v_198("b", [v_197._v(v_197._s(v_197.SystemInfo.HostInfo.uptime) + " " + v_197._s(v_197.$t("dashBoard.HourUnit")))])]), v_198("div", {
          staticClass: "ds-meta-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.TimeZone")))]), v_198("b", [v_197._v(v_197._s(v_197.formatSiteTimeZone(v_197.SystemInfo.TimeZone)))])])]), v_198("div", {
          staticClass: "ds-runtime-col"
        }, [v_198("div", {
          staticClass: "ds-meta-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.systemType")))]), v_198("b", [v_197._v(v_197._s(v_197.SystemInfo.HostInfo.kernelArch))])]), v_198("div", {
          staticClass: "ds-meta-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.ProCount")))]), v_198("b", [v_197._v(v_197._s(v_197.SystemInfo.HostInfo.procs))])]), v_198("div", {
          staticClass: "ds-meta-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.MacID")))]), v_198("b", [v_197._v(v_197._s(v_197.ProtectedID))])]), v_198("div", {
          staticClass: "ds-meta-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("SystemUpgrade.Version")))]), v_198("b", [v_197._v(v_197._s(v_197.systemVersion))])])]), v_198("div", {
          staticClass: "ds-runtime-col"
        }, [v_198("div", {
          staticClass: "ds-meta-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.Goroutine")))]), v_198("b", [v_197._v(v_197._s(v_197.SystemInfo.Goroutine))])]), v_198("div", {
          staticClass: "ds-meta-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.netRecvied")))]), v_198("b", [v_197._v(v_197._s(v_197.SystemInfo.NetWork.Receive) + " MB")])]), v_198("div", {
          staticClass: "ds-meta-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.netSend")))]), v_198("b", [v_197._v(v_197._s(v_197.SystemInfo.NetWork.Sent) + " MB")])]), v_198("div", {
          staticClass: "ds-meta-row"
        }, [v_198("span", [v_197._v(v_197._s(v_197.$t("dashBoard.ProgramUsed")))]), v_198("b", [v_197._v(v_197._s(v_197.SystemInfo.MemInfo.goUsed) + " MB")])])])])])])])])], 1);
      }, [], !1, null, "d872e492", null);
    arg_60.default = v_77.exports;
  }
}]);