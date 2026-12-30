<template>
<div id="WaterMarkShow" class="ds-page">
  <a-spin :tip="$t(&quot;dashBoard.loading&quot;)" size="large" :spinning="OptLoading">
    <div class="ds-inner">
      <header class="ds-head">
        <div class="ds-head-main">
          <div class="ds-crumb">
            工作台 /
            <b>
              {{ L.dashboard }}</b>
            </div>
            <h1 class="ds-title">
              {{ L.dashboard }}</h1>
            </div>
            <div class="ds-head-side">
              <span class="ds-clock">
                {{ nowLabel }}</span>
                <span class="ds-status">
                  <i class="ds-dot">
                  </i>
                  {{ $t("dashBoard.live") }}</span>
                </div>
              </header>
              <section class="ds-kpis">
              </section>
              <section class="ds-grid">
                <div class="ds-card">
                  <div class="ds-card-h">
                    <b>
                      {{ L.deviceStatus }}</b>
                      <span>
                        {{ $t("dashBoard.updated")+" "+lastUpdatedLabel }}</span>
                      </div>
                      <div class="ds-card-b">
                        <div class="ds-donut-wrap">
                          <div ref="&quot;onlineDonut&quot;" class="ds-donut">
                          </div>
                          <div class="ds-donut-c">
                            <b>
                              {{ onlineRatePct+"%" }}</b>
                              <span>
                                {{ L.onlineRate }}</span>
                              </div>
                            </div>
                            <div class="ds-dev-lg">
                              <div>
                                <i class="lg-dot on">
                                </i>
                                {{ L.online+" " }}
                                <b>
                                  {{ onlineCount }}</b>
                                </div>
                                <div>
                                  <i class="lg-dot off">
                                  </i>
                                  {{ L.offline+" " }}
                                  <b>
                                    {{ offlineCount }}</b>
                                  </div>
                                </div>
                                <div class="ds-mini-hr">
                                </div>
                                <div class="ds-res">
                                  <div class="ds-res-row">
                                    <span>
                                      CPU</span>
                                      <div class="ds-res-bar">
                                        <i :style="{width:cpuPercent+&quot;%&quot;}">
                                        </i>
                                      </div>
                                      <b>
                                        {{ cpuPercent+"%" }}</b>
                                      </div>
                                      <div class="ds-res-row">
                                        <span>
                                          {{ $t("dashBoard.MemoryShort") }}</span>
                                          <div class="ds-res-bar">
                                            <i :style="{width:memPercent+&quot;%&quot;}" class="g">
                                            </i>
                                          </div>
                                          <b>
                                            {{ memPercent+"%" }}</b>
                                          </div>
                                          <div class="ds-res-row">
                                            <span>
                                              {{ $t("dashBoard.Disk") }}</span>
                                              <div class="ds-res-bar">
                                                <i :style="{width:diskPercent+&quot;%&quot;}" class="o">
                                                </i>
                                              </div>
                                              <b>
                                                {{ diskPercent+"%" }}</b>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div class="ds-card">
                                          <div class="ds-card-h">
                                            <b>
                                              {{ L.throughput }}</b>
                                              <span>
                                                {{ L.sampleHint }}</span>
                                              </div>
                                              <div class="ds-card-b ds-chart-wrap">
                                                <div ref="&quot;trendChart&quot;" class="ds-trend">
                                                </div>
                                                <div class="ds-lg2">
                                                  <span>
                                                    <i class="lg-dot on">
                                                    </i>
                                                    {{ $t("dashBoard.CPU") }}</span>
                                                    <span>
                                                      <i class="lg-dot cyan">
                                                      </i>
                                                      {{ $t("dashBoard.MemoryShort") }}</span>
                                                    </div>
                                                  </div>
                                                </div>
                                                <div class="ds-card">
                                                  <div class="ds-card-h">
                                                    <b>
                                                      {{ L.todoOrders }}</b>
                                                      <a class="ds-link" @click="goMyOrder">
                                                        {{ L.viewAll+" →" }}</a>
                                                      </div>
                                                      <div class="ds-card-b">
                                                        <template v-if="todoOrders.length">
                                                          <div class="ds-plist">
                                                          </div>
                                                        </template>
                                                        <template v-else>
                                                          <div class="ds-empty">
                                                            {{ L.noOrder }}</div>
                                                          </template>
                                                        </div>
                                                      </div>
                                                    </section>
                                                    <section class="ds-grid2">
                                                      <div class="ds-card">
                                                        <div class="ds-card-h">
                                                          <b>
                                                            {{ L.realtimeAlarm }}</b>
                                                            <a class="ds-link" @click="goAlarm">
                                                              {{ L.viewAll+" →" }}</a>
                                                            </div>
                                                            <template v-if="alarms.length">
                                                              <div class="ds-alist">
                                                              </div>
                                                            </template>
                                                            <template v-else>
                                                              <div class="ds-empty">
                                                                {{ L.noAlarm }}</div>
                                                              </template>
                                                            </div>
                                                            <div class="ds-card">
                                                              <div class="ds-card-h">
                                                                <b>
                                                                  {{ L.quickEntry }}</b>
                                                                  <span>
                                                                    {{ L.commonUse }}</span>
                                                                  </div>
                                                                  <div class="ds-quick">
                                                                  </div>
                                                                </div>
                                                              </section>
                                                              <section class="ds-runtime-sec">
                                                                <div class="ds-collapse-bar" @click="(event219) => { runtimeOpen=!runtimeOpen; }">
                                                                  <b>
                                                                    {{ $t("dashBoard.RuntimeInfo") }}</b>
                                                                    <span>
                                                                      {{ (runtimeOpen?L.collapse:L.expand)+" " }}
                                                                      <a-icon :type="runtimeOpen?&quot;up&quot;:&quot;down&quot;">
                                                                      </a-icon>
                                                                    </span>
                                                                  </div>
                                                                  <div v-show="runtimeOpen" class="ds-card ds-runtime">
                                                                    <div class="ds-runtime-grid">
                                                                      <div class="ds-runtime-col">
                                                                        <div class="ds-meta-row">
                                                                          <span>
                                                                            {{ $t("dashBoard.system") }}</span>
                                                                            <b>
                                                                              {{ SystemInfo.HostInfo.platform }}</b>
                                                                            </div>
                                                                            <div class="ds-meta-row">
                                                                              <span>
                                                                                {{ $t("dashBoard.BootTime") }}</span>
                                                                                <b>
                                                                                  {{ SystemInfo.HostInfo.bootTime }}</b>
                                                                                </div>
                                                                                <div class="ds-meta-row">
                                                                                  <span>
                                                                                    {{ $t("dashBoard.RunTime") }}</span>
                                                                                    <b>
                                                                                      {{ SystemInfo.HostInfo.uptime+" "+$t("dashBoard.HourUnit") }}
                                                                                    </b>
                                                                                  </div>
                                                                                  <div class="ds-meta-row">
                                                                                    <span>
                                                                                      {{ $t("dashBoard.TimeZone") }}</span>
                                                                                      <b>
                                                                                        {{ formatSiteTimeZone(SystemInfo.TimeZone) }}</b>
                                                                                      </div>
                                                                                    </div>
                                                                                    <div class="ds-runtime-col">
                                                                                      <div class="ds-meta-row">
                                                                                        <span>
                                                                                          {{ $t("dashBoard.systemType") }}</span>
                                                                                          <b>
                                                                                            {{ SystemInfo.HostInfo.kernelArch }}</b>
                                                                                          </div>
                                                                                          <div class="ds-meta-row">
                                                                                            <span>
                                                                                              {{ $t("dashBoard.ProCount") }}</span>
                                                                                              <b>
                                                                                                {{ SystemInfo.HostInfo.procs }}</b>
                                                                                              </div>
                                                                                              <div class="ds-meta-row">
                                                                                                <span>
                                                                                                  {{ $t("dashBoard.MacID") }}</span>
                                                                                                  <b>
                                                                                                    {{ ProtectedID }}</b>
                                                                                                  </div>
                                                                                                  <div class="ds-meta-row">
                                                                                                    <span>
                                                                                                      {{ $t("SystemUpgrade.Version") }}</span>
                                                                                                      <b>
                                                                                                        {{ systemVersion }}</b>
                                                                                                      </div>
                                                                                                    </div>
                                                                                                    <div class="ds-runtime-col">
                                                                                                      <div class="ds-meta-row">
                                                                                                        <span>
                                                                                                          {{ $t("dashBoard.Goroutine") }}</span>
                                                                                                          <b>
                                                                                                            {{ SystemInfo.Goroutine }}</b>
                                                                                                          </div>
                                                                                                          <div class="ds-meta-row">
                                                                                                            <span>
                                                                                                              {{ $t("dashBoard.netRecvied") }}</span>
                                                                                                              <b>
                                                                                                                {{ SystemInfo.NetWork.Receive+" MB" }}</b>
                                                                                                              </div>
                                                                                                              <div class="ds-meta-row">
                                                                                                                <span>
                                                                                                                  {{ $t("dashBoard.netSend") }}</span>
                                                                                                                  <b>
                                                                                                                    {{ SystemInfo.NetWork.Sent+" MB" }}</b>
                                                                                                                  </div>
                                                                                                                  <div class="ds-meta-row">
                                                                                                                    <span>
                                                                                                                      {{ $t("dashBoard.ProgramUsed") }}</span>
                                                                                                                      <b>
                                                                                                                        {{ SystemInfo.MemInfo.goUsed+" MB" }}</b>
                                                                                                                      </div>
                                                                                                                    </div>
                                                                                                                  </div>
                                                                                                                </div>
                                                                                                              </section>
                                                                                                            </div>
                                                                                                          </a-spin>
                                                                                                        </div>
</template>

<script>import * as module_62 from "@/utils/modules/2909.js";
import * as module_63 from "@/constants/modules/5530.js";
import * as module_64 from "@/constants/modules/313e.js";
import * as module_65 from "@/constants/modules/1d40.js";
import * as module_66 from "@/constants/modules/3d15.js";
import * as module_67 from "@/api/services/8a21.js";
import * as module_68 from "@/constants/modules/2f62.js";
import * as module_73 from "@/utils/modules/cadb.js";
import * as module_76 from "@/utils/modules/2877.js";
import * as __inline_8a21 from "@/api/services/8a21.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_e041 from "@/constants/modules/e041.js";
var record69 = {},
  local70 = false,
  handler71 = function (param97, param98) {
    var local99 = "1.23452384164.123412416";
    null !== document.getElementById(local99) && document.body.removeChild(document.getElementById(local99));
    (function () {
      if (!local70) {
        var local107 = document.createElement("style");
        local107.id = "wm-anim-styles";
        local107.textContent = "@keyframes wm-breathe {  0%, 100% { opacity: 0.85; border-color: rgba(24, 144, 255, 0.10); box-shadow: 0 4px 12px rgba(20, 35, 52, 0.06); }  50% { opacity: 1; border-color: rgba(24, 144, 255, 0.55); box-shadow: 0 6px 24px rgba(24, 144, 255, 0.18); }}@keyframes wm-text-glow {  0%, 100% { text-shadow: 0 0 0 transparent, 0 1px 0 rgba(255,255,255,0.50); color: rgba(46,55,70,0.72); }  50% { text-shadow: 0 0 14px rgba(24,144,255,0.35), 0 0 4px rgba(24,144,255,0.20), 0 1px 0 rgba(255,255,255,0.55); color: rgba(24,100,220,0.85); }}.wm-container {  animation: wm-breathe 3s ease-in-out infinite;}.wm-text {  animation: wm-text-glow 2.5s ease-in-out infinite;}";
        document.head.appendChild(local107);
        local70 = true;
      }
    })();
    var local100 = document.createElement("div");
    local100.id = local99;
    local100.className = "wm-container";
    local100.innerHTML = "<div class=\"wm-text\">" + param97 + "</div><div class=\"wm-text\">" + param98 + "</div>";
    local100.style.pointerEvents = "none";
    local100.style.right = "18px";
    local100.style.bottom = "18px";
    local100.style.position = "fixed";
    local100.style.zIndex = "100000";
    local100.style.padding = "8px 12px";
    local100.style.border = "1px solid rgba(24,144,255,0.28)";
    local100.style.borderRadius = "6px";
    local100.style.background = "rgba(255,255,255,0.75)";
    local100.style.boxShadow = "0 6px 18px rgba(20,35,52,0.12)";
    local100.style.backdropFilter = "blur(6px)";
    local100.style.color = "rgba(46,55,70,0.72)";
    local100.style.fontSize = "12px";
    local100.style.fontWeight = "600";
    local100.style.letterSpacing = "0.3px";
    local100.style.lineHeight = "1.35";
    local100.style.textAlign = "right";
    local100.style.userSelect = "none";
    local100.style.opacity = "1";
    var local101 = document.getElementById("WaterMarkShow");
    return null != local101 && local101.appendChild(local100), local99;
  };
var local72 = record69;
export default {
  name: "Analysis",
  data: function () {
    return {
      loading: true,
      OptLoading: true,
      echartsViewOnline: null,
      echartsViewTrend: null,
      refreshTimer: null,
      clockTimer: null,
      nowLabel: "--",
      runtimeOpen: false,
      cpuHistoryLimit: 20,
      cpuHistoryLabels: [],
      cpuHistoryValues: [],
      memHistoryLimit: 20,
      memHistoryLabels: [],
      memHistoryValues: [],
      optionOnlineDonut: {
        animation: false,
        polar: {
          radius: ["86%", "70%"],
          center: ["50%", "50%"]
        },
        angleAxis: {
          max: 100,
          show: false
        },
        radiusAxis: {
          type: "category",
          show: true,
          axisLabel: {
            show: false
          },
          axisLine: {
            show: false
          },
          axisTick: {
            show: false
          }
        },
        series: [{
          type: "bar",
          roundCap: true,
          barWidth: 12,
          showBackground: true,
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
        animation: false,
        grid: {
          top: 18,
          left: 8,
          right: 12,
          bottom: 10,
          containLabel: true
        },
        tooltip: {
          trigger: "axis"
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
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
          smooth: true,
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
          smooth: true,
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
      IsLicense: true,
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
  computed: module_63.a(module_63.a({}, module_68.e("setting", ["langList", "isMobile", "systemVersion", "ProtectedID"])), {}, {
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
      var local115 = this.SystemInfo,
        local116 = this.systemVersion || "";
      return [{
        label: this.L.accessDevice,
        value: this.deviceCount,
        unit: this.L.online,
        icon: "appstore",
        footNum: String(local115.AppCount || 0),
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
        value: local115.DataCount || 0,
        unit: "点",
        icon: "database",
        footNum: String(local115.VideoCount || 0),
        footText: " 路视频",
        footTone: ""
      }, {
        label: this.L.todayAlarm,
        value: local115.AlarmCount || 0,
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
        value: (Number(local115.HostInfo.uptime || 0) / 24).toFixed(0),
        unit: "天",
        icon: "clock-circle",
        footNum: local116 ? "版本 " + local116 : "",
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
    formatSiteTimeZone: function (param119) {
      return module_73.c(param119, this.$i18n.locale);
    },
    createPercentTooltipFormatter: function (param121) {
      var vm122 = this;
      return function (param125) {
        return param125.length ? param125[0].axisValue + "<br/>" + vm122.$t(param121) + ": " + param125[0].value + "%" : "";
      };
    },
    updateChartLocale: function () {
      this.optionTrend.series[0].name = this.$t("dashBoard.CPU");
      this.optionTrend.series[1].name = this.$t("dashBoard.MemoryShort");
      this.echartsViewTrend && this.echartsViewTrend.setOption(this.optionTrend, true);
    },
    startClock: function () {
      var vm127 = this;
      this.stopClock();
      this.updateClock();
      this.clockTimer = setInterval(function () {
        return vm127.updateClock();
      }, 1000);
    },
    stopClock: function () {
      this.clockTimer && (clearInterval(this.clockTimer), this.clockTimer = null);
    },
    updateClock: function () {
      this.nowLabel = module_73.a(Date.now(), "MM-DD HH:mm:ss");
    },
    updateCpuChart: function (param129) {
      var local130 = Number(parseFloat(param129).toFixed(2));
      this.cpuHistoryLabels.push(this.getCurrentTimeLabel());
      this.cpuHistoryValues.push(local130);
      this.cpuHistoryLabels.length > this.cpuHistoryLimit && (this.cpuHistoryLabels.shift(), this.cpuHistoryValues.shift());
    },
    updateMemChart: function (param133) {
      var local134 = Number(parseFloat(param133).toFixed(2));
      this.memHistoryLabels.push(this.getCurrentTimeLabel());
      this.memHistoryValues.push(local134);
      this.memHistoryLabels.length > this.memHistoryLimit && (this.memHistoryLabels.shift(), this.memHistoryValues.shift());
    },
    updateTrend: function () {
      this.optionTrend.xAxis.data = module_62.a(this.cpuHistoryLabels);
      this.optionTrend.series[0].data = module_62.a(this.cpuHistoryValues);
      this.optionTrend.series[1].data = module_62.a(this.memHistoryValues);
      this.echartsViewTrend && this.echartsViewTrend.setOption(this.optionTrend, true);
    },
    getCurrentTimeLabel: function () {
      return module_73.a(Date.now(), "HH:mm:ss");
    },
    startAutoRefresh: function () {
      var vm137 = this;
      this.stopAutoRefresh();
      this.refreshTimer = setInterval(function () {
        vm137.GetSystemAnalysis();
      }, 3000);
    },
    stopAutoRefresh: function () {
      this.refreshTimer && (clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    resizeCharts: function () {
      var vm139 = this;
      this.$nextTick(function () {
        vm139.echartsViewOnline && vm139.echartsViewOnline.resize();
        vm139.echartsViewTrend && vm139.echartsViewTrend.resize();
      });
    },
    GetSystemAnalysis: function () {
      var local141 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        vm142 = this;
      local141 && (vm142.OptLoading = true);
      module_65.u().then(function (param145) {
        local141 && (vm142.OptLoading = false);
        var local146 = param145.data.list;
        vm142.SystemInfo = Object.assign({}, vm142.SystemInfo, local146);
        vm142.SystemInfo.CpuInfo.UsedPercent[0] = parseFloat(vm142.SystemInfo.CpuInfo.UsedPercent[0]).toFixed(2);
        vm142.SystemInfo.CpuInfo.Load.load1 = parseFloat(vm142.SystemInfo.CpuInfo.Load.load1).toFixed(2);
        vm142.SystemInfo.CpuInfo.Load.load5 = parseFloat(vm142.SystemInfo.CpuInfo.Load.load5).toFixed(2);
        vm142.SystemInfo.CpuInfo.Load.load15 = parseFloat(vm142.SystemInfo.CpuInfo.Load.load15).toFixed(2);
        vm142.SystemInfo.DiskInfo.total = (parseFloat(vm142.SystemInfo.DiskInfo.total) / 1073741824).toFixed(0);
        vm142.SystemInfo.DiskInfo.free = (parseFloat(vm142.SystemInfo.DiskInfo.free) / 1073741824).toFixed(0);
        vm142.SystemInfo.DiskInfo.used = (parseFloat(vm142.SystemInfo.DiskInfo.used) / 1073741824).toFixed(0);
        vm142.SystemInfo.DiskInfo.usedPercent = parseFloat(vm142.SystemInfo.DiskInfo.usedPercent).toFixed(0);
        vm142.SystemInfo.MemInfo.total = (parseFloat(vm142.SystemInfo.MemInfo.total) / 1073741824).toFixed(0);
        vm142.SystemInfo.MemInfo.used = (parseFloat(vm142.SystemInfo.MemInfo.used) / 1073741824).toFixed(0);
        vm142.SystemInfo.MemInfo.free = (parseFloat(vm142.SystemInfo.MemInfo.free) / 1073741824).toFixed(0);
        vm142.SystemInfo.MemInfo.goUsed = (parseFloat(vm142.SystemInfo.MemInfo.goUsed) / 1048576).toFixed(0);
        vm142.SystemInfo.MemInfo.usedPercent = parseFloat(vm142.SystemInfo.MemInfo.usedPercent).toFixed(0);
        vm142.SystemInfo.NetWork.Receive = (parseFloat(vm142.SystemInfo.NetWork.Receive) / 1048576).toFixed(0);
        vm142.SystemInfo.NetWork.Sent = (parseFloat(vm142.SystemInfo.NetWork.Sent) / 1048576).toFixed(0);
        vm142.SystemInfo.HostInfo.uptime = (parseInt(vm142.SystemInfo.HostInfo.uptime) / 3600).toFixed(0);
        vm142.SystemInfo.HostInfo.bootTime = vm142.SystemInfo.BootTime || vm142.SystemInfo.HostInfo.bootTime;
        vm142.updateCpuChart(vm142.SystemInfo.CpuInfo.UsedPercent[0]);
        vm142.updateMemChart(vm142.SystemInfo.MemInfo.usedPercent);
        vm142.updateTrend();
        vm142.lastUpdatedLabel = vm142.getCurrentTimeLabel();
        vm142.optionOnlineDonut.series[0].data[0] = Number(vm142.onlineRatePct);
        vm142.echartsViewOnline && vm142.echartsViewOnline.setOption(vm142.optionOnlineDonut, true);
        vm142.resizeCharts();
      }).catch(function () {
        local141 && (vm142.OptLoading = false);
      });
    },
    loadOrders: function () {
      var vm149 = this;
      module_67.a.myWorkOrderList({
        keyword: "",
        status: ""
      }).then(function (param151) {
        var local152 = param151.data || {},
          local153 = local152.list || local152.data || [],
          record154 = {
            pending: vm149.$t("maintenance.status.pending"),
            assigned: vm149.$t("maintenance.status.assigned"),
            in_progress: vm149.$t("maintenance.status.inProgress"),
            paused: vm149.$t("maintenance.status.paused"),
            closed: vm149.$t("maintenance.status.completed")
          },
          record155 = {
            1: vm149.L.pri1,
            2: vm149.L.pri2,
            3: vm149.L.pri3
          };
        vm149.todoOrders = local153.filter(function (param161) {
          return "closed" !== param161.status;
        }).slice(0, 5).map(function (param163) {
          return {
            title: param163.title || "-",
            status: param163.status || "pending",
            statusText: record154[param163.status] || param163.status || "-",
            device: param163.device_name || "",
            priorityText: record155[param163.priority] || ""
          };
        });
      }).catch(function () {});
    },
    loadAlarms: function () {
      var vm165 = this;
      module_66.e({
        deviceList: [],
        dataList: []
      }).then(function (param167) {
        if (param167.data.code === 0 && Array.isArray(param167.data.list)) {
          var record168 = {
            0: vm165.L.lv0,
            1: vm165.L.lv1,
            2: vm165.L.lv2,
            3: vm165.L.lv3,
            4: vm165.L.lv4
          };
          vm165.alarms = param167.data.list.slice(0, 5).map(function (param171) {
            var local172 = Number(void 0 !== param171.AlarmLevel ? param171.AlarmLevel : void 0 !== param171.alarmLevel ? param171.alarmLevel : 0);
            return {
              level: local172,
              levelText: record168[local172] || record168[0],
              name: param171.AlarmName || param171.name || "-",
              value: param171.AlarmMessage || param171.message || "",
              device: param171.DeviceName || param171.deviceName || "",
              time: param171.HappenTime ? module_73.a(param171.HappenTime, "HH:mm:ss") : ""
            };
          });
        }
      }).catch(function () {});
    },
    loadTodo: function () {
      var vm175 = this;
      module_67.a.stats().then(function (param177) {
        var local178 = param177.data || {},
          local179 = local178.data && !Array.isArray(local178.data) ? local178.data : local178;
        vm175.todoCount = Number(local179.open_orders || 0);
        vm175.overdueCount = Number(local179.overdue_plans || 0);
      }).catch(function () {});
    },
    initMap: function () {
      var vm183 = this;
      this.echartsViewOnline && (this.echartsViewOnline.dispose(), this.echartsViewOnline = null);
      this.echartsViewTrend && (this.echartsViewTrend.dispose(), this.echartsViewTrend = null);
      var local184 = this.$refs.onlineDonut,
        local185 = this.$refs.trendChart;
      local184 && (this.echartsViewOnline = module_64.init(local184, null), this.optionOnlineDonut.series[0].data[0] = Number(this.onlineRatePct), this.echartsViewOnline.setOption(this.optionOnlineDonut, true));
      local185 && (this.echartsViewTrend = module_64.init(local185, null), this.updateChartLocale(), this.updateTrend(), this.echartsViewTrend.setOption(this.optionTrend, true));
      this.resizeCharts();
      setTimeout(function () {
        return vm183.resizeCharts();
      }, 100);
    },
    GetSystemParams: function () {
      var vm189 = this;
      module_65.D().then(function (param191) {
        vm189.$store.state.setting.IsOEM = param191.data.list.IsOEM;
        vm189.IsLicense = vm189.$store.state.setting.IsOEM;
        vm189.IsLicense || local72.set("www.ismctl.com", vm189.$t("previewWatermark.trial"));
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
    goQuick: function (param193) {
      "videoDetection" === param193.key ? this.$router.push("/VideoManager/videoAnalysis") : "report" === param193.key ? this.$router.push("/Reporting") : "alarm" === param193.key ? this.goAlarm() : "myOrder" === param193.key && this.$router.push("/MaintenanceMyWorkOrder");
    },
    refreshDashboard: function () {
      var vm195 = this;
      this.loadAlarms();
      this.loadTodo();
      this.$nextTick(function () {
        vm195.initMap();
        vm195.GetSystemAnalysis(true);
        vm195.startAutoRefresh();
      });
      this.loadOrders();
    }
  },
  created: function () {
    this.GetSystemParams();
  },
  mounted: function () {
    this.startClock();
    this.refreshDashboard();
  },
  deactivated: function () {
    this.stopAutoRefresh();
    this.stopClock();
  },
  activated: function () {
    this._hasBeenActivated && (this.startClock(), this.refreshDashboard());
    this._hasBeenActivated = true;
  },
  beforeDestroy: function () {
    this.stopAutoRefresh();
    this.stopClock();
    this.echartsViewOnline && (this.echartsViewOnline.dispose(), this.echartsViewOnline = null);
    this.echartsViewTrend && (this.echartsViewTrend.dispose(), this.echartsViewTrend = null);
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-6b2ec940.css"></style>
