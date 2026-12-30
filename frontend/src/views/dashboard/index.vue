<template>
<div id="WaterMarkShow" class="ds-page">
  <a-spin :tip="$t('dashBoard.loading')" size="large" :spinning="OptLoading">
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
                          <div ref="onlineDonut" class="ds-donut">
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
                                        <i :style="{width:cpuPercent+'%'}">
                                        </i>
                                      </div>
                                      <b>
                                        {{ cpuPercent+"%" }}</b>
                                      </div>
                                      <div class="ds-res-row">
                                        <span>
                                          {{ $t("dashBoard.MemoryShort") }}</span>
                                          <div class="ds-res-bar">
                                            <i :style="{width:memPercent+'%'}" class="g">
                                            </i>
                                          </div>
                                          <b>
                                            {{ memPercent+"%" }}</b>
                                          </div>
                                          <div class="ds-res-row">
                                            <span>
                                              {{ $t("dashBoard.Disk") }}</span>
                                              <div class="ds-res-bar">
                                                <i :style="{width:diskPercent+'%'}" class="o">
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
                                                <div ref="trendChart" class="ds-trend">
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
                                                                <div class="ds-collapse-bar" @click="(clickEvent) => { runtimeOpen=!runtimeOpen; }">
                                                                  <b>
                                                                    {{ $t("dashBoard.RuntimeInfo") }}</b>
                                                                    <span>
                                                                      {{ (runtimeOpen?L.collapse:L.expand)+" " }}
                                                                      <a-icon :type="runtimeOpen?'up':'down'">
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

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as echarts from "@/constants/modules/echarts.js";
import * as systemApi from "@/api/services/systemApi.js";
import * as alarmApi from "@/api/services/alarmApi.js";
import * as maintenanceApi from "@/api/services/maintenanceApi.js";
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
import * as dateTime from "@/utils/modules/dateTime.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
var resultRecord = {},
  flagValue = false,
  handleAction = function (itemValue, currentValue) {
    var textValue = "1.23452384164.123412416";
    null !== document.getElementById(textValue) && document.body.removeChild(document.getElementById(textValue));
    (function () {
      if (!flagValue) {
        var createElementValue2 = document.createElement("style");
        createElementValue2.id = "wm-anim-styles";
        createElementValue2.textContent = "@keyframes wm-breathe {  0%, 100% { opacity: 0.85; border-color: rgba(24, 144, 255, 0.10); box-shadow: 0 4px 12px rgba(20, 35, 52, 0.06); }  50% { opacity: 1; border-color: rgba(24, 144, 255, 0.55); box-shadow: 0 6px 24px rgba(24, 144, 255, 0.18); }}@keyframes wm-text-glow {  0%, 100% { text-shadow: 0 0 0 transparent, 0 1px 0 rgba(255,255,255,0.50); color: rgba(46,55,70,0.72); }  50% { text-shadow: 0 0 14px rgba(24,144,255,0.35), 0 0 4px rgba(24,144,255,0.20), 0 1px 0 rgba(255,255,255,0.55); color: rgba(24,100,220,0.85); }}.wm-container {  animation: wm-breathe 3s ease-in-out infinite;}.wm-text {  animation: wm-text-glow 2.5s ease-in-out infinite;}";
        document.head.appendChild(createElementValue2);
        flagValue = true;
      }
    })();
    var createElementValue = document.createElement("div");
    createElementValue.id = textValue;
    createElementValue.className = "wm-container";
    createElementValue.innerHTML = "<div class=\"wm-text\">" + itemValue + "</div><div class=\"wm-text\">" + currentValue + "</div>";
    createElementValue.style.pointerEvents = "none";
    createElementValue.style.right = "18px";
    createElementValue.style.bottom = "18px";
    createElementValue.style.position = "fixed";
    createElementValue.style.zIndex = "100000";
    createElementValue.style.padding = "8px 12px";
    createElementValue.style.border = "1px solid rgba(24,144,255,0.28)";
    createElementValue.style.borderRadius = "6px";
    createElementValue.style.background = "rgba(255,255,255,0.75)";
    createElementValue.style.boxShadow = "0 6px 18px rgba(20,35,52,0.12)";
    createElementValue.style.backdropFilter = "blur(6px)";
    createElementValue.style.color = "rgba(46,55,70,0.72)";
    createElementValue.style.fontSize = "12px";
    createElementValue.style.fontWeight = "600";
    createElementValue.style.letterSpacing = "0.3px";
    createElementValue.style.lineHeight = "1.35";
    createElementValue.style.textAlign = "right";
    createElementValue.style.userSelect = "none";
    createElementValue.style.opacity = "1";
    var getElementByIdValue = document.getElementById("WaterMarkShow");
    return null != getElementByIdValue && getElementByIdValue.appendChild(createElementValue), textValue;
  };
var localValue = resultRecord;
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
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["langList", "isMobile", "systemVersion", "ProtectedID"])), {}, {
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
      var systemInfoValue = this.SystemInfo,
        selectedValue = this.systemVersion || "";
      return [{
        label: this.L.accessDevice,
        value: this.deviceCount,
        unit: this.L.online,
        icon: "appstore",
        footNum: String(systemInfoValue.AppCount || 0),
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
        value: systemInfoValue.DataCount || 0,
        unit: "点",
        icon: "database",
        footNum: String(systemInfoValue.VideoCount || 0),
        footText: " 路视频",
        footTone: ""
      }, {
        label: this.L.todayAlarm,
        value: systemInfoValue.AlarmCount || 0,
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
        value: (Number(systemInfoValue.HostInfo.uptime || 0) / 24).toFixed(0),
        unit: "天",
        icon: "clock-circle",
        footNum: selectedValue ? "版本 " + selectedValue : "",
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
    formatSiteTimeZone: function (fieldValue) {
      return dateTime.getCurrentTimezoneMoment(fieldValue, this.$i18n.locale);
    },
    createPercentTooltipFormatter: function (entryValue) {
      var componentInstance = this;
      return function (lengthValue) {
        return lengthValue.length ? lengthValue[0].axisValue + "<br/>" + componentInstance.$t(entryValue) + ": " + lengthValue[0].value + "%" : "";
      };
    },
    updateChartLocale: function () {
      this.optionTrend.series[0].name = this.$t("dashBoard.CPU");
      this.optionTrend.series[1].name = this.$t("dashBoard.MemoryShort");
      this.echartsViewTrend && this.echartsViewTrend.setOption(this.optionTrend, true);
    },
    startClock: function () {
      var componentInstance2 = this;
      this.stopClock();
      this.updateClock();
      this.clockTimer = setInterval(function () {
        return componentInstance2.updateClock();
      }, 1000);
    },
    stopClock: function () {
      this.clockTimer && (clearInterval(this.clockTimer), this.clockTimer = null);
    },
    updateClock: function () {
      this.nowLabel = dateTime.formatDateTime(Date.now(), "MM-DD HH:mm:ss");
    },
    updateCpuChart: function (dataValue) {
      var numericValue = Number(parseFloat(dataValue).toFixed(2));
      this.cpuHistoryLabels.push(this.getCurrentTimeLabel());
      this.cpuHistoryValues.push(numericValue);
      this.cpuHistoryLabels.length > this.cpuHistoryLimit && (this.cpuHistoryLabels.shift(), this.cpuHistoryValues.shift());
    },
    updateMemChart: function (optionValue) {
      var numericValue2 = Number(parseFloat(optionValue).toFixed(2));
      this.memHistoryLabels.push(this.getCurrentTimeLabel());
      this.memHistoryValues.push(numericValue2);
      this.memHistoryLabels.length > this.memHistoryLimit && (this.memHistoryLabels.shift(), this.memHistoryValues.shift());
    },
    updateTrend: function () {
      this.optionTrend.xAxis.data = toConsumableArray(this.cpuHistoryLabels);
      this.optionTrend.series[0].data = toConsumableArray(this.cpuHistoryValues);
      this.optionTrend.series[1].data = toConsumableArray(this.memHistoryValues);
      this.echartsViewTrend && this.echartsViewTrend.setOption(this.optionTrend, true);
    },
    getCurrentTimeLabel: function () {
      return dateTime.formatDateTime(Date.now(), "HH:mm:ss");
    },
    startAutoRefresh: function () {
      var componentInstance3 = this;
      this.stopAutoRefresh();
      this.refreshTimer = setInterval(function () {
        componentInstance3.GetSystemAnalysis();
      }, 3000);
    },
    stopAutoRefresh: function () {
      this.refreshTimer && (clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    resizeCharts: function () {
      var componentInstance4 = this;
      this.$nextTick(function () {
        componentInstance4.echartsViewOnline && componentInstance4.echartsViewOnline.resize();
        componentInstance4.echartsViewTrend && componentInstance4.echartsViewTrend.resize();
      });
    },
    GetSystemAnalysis: function () {
      var selectedValue2 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        componentInstance5 = this;
      selectedValue2 && (componentInstance5.OptLoading = true);
      systemApi.getSystemAnalysis().then(function (response) {
        selectedValue2 && (componentInstance5.OptLoading = false);
        var listValue = response.data.list;
        componentInstance5.SystemInfo = Object.assign({}, componentInstance5.SystemInfo, listValue);
        componentInstance5.SystemInfo.CpuInfo.UsedPercent[0] = parseFloat(componentInstance5.SystemInfo.CpuInfo.UsedPercent[0]).toFixed(2);
        componentInstance5.SystemInfo.CpuInfo.Load.load1 = parseFloat(componentInstance5.SystemInfo.CpuInfo.Load.load1).toFixed(2);
        componentInstance5.SystemInfo.CpuInfo.Load.load5 = parseFloat(componentInstance5.SystemInfo.CpuInfo.Load.load5).toFixed(2);
        componentInstance5.SystemInfo.CpuInfo.Load.load15 = parseFloat(componentInstance5.SystemInfo.CpuInfo.Load.load15).toFixed(2);
        componentInstance5.SystemInfo.DiskInfo.total = (parseFloat(componentInstance5.SystemInfo.DiskInfo.total) / 1073741824).toFixed(0);
        componentInstance5.SystemInfo.DiskInfo.free = (parseFloat(componentInstance5.SystemInfo.DiskInfo.free) / 1073741824).toFixed(0);
        componentInstance5.SystemInfo.DiskInfo.used = (parseFloat(componentInstance5.SystemInfo.DiskInfo.used) / 1073741824).toFixed(0);
        componentInstance5.SystemInfo.DiskInfo.usedPercent = parseFloat(componentInstance5.SystemInfo.DiskInfo.usedPercent).toFixed(0);
        componentInstance5.SystemInfo.MemInfo.total = (parseFloat(componentInstance5.SystemInfo.MemInfo.total) / 1073741824).toFixed(0);
        componentInstance5.SystemInfo.MemInfo.used = (parseFloat(componentInstance5.SystemInfo.MemInfo.used) / 1073741824).toFixed(0);
        componentInstance5.SystemInfo.MemInfo.free = (parseFloat(componentInstance5.SystemInfo.MemInfo.free) / 1073741824).toFixed(0);
        componentInstance5.SystemInfo.MemInfo.goUsed = (parseFloat(componentInstance5.SystemInfo.MemInfo.goUsed) / 1048576).toFixed(0);
        componentInstance5.SystemInfo.MemInfo.usedPercent = parseFloat(componentInstance5.SystemInfo.MemInfo.usedPercent).toFixed(0);
        componentInstance5.SystemInfo.NetWork.Receive = (parseFloat(componentInstance5.SystemInfo.NetWork.Receive) / 1048576).toFixed(0);
        componentInstance5.SystemInfo.NetWork.Sent = (parseFloat(componentInstance5.SystemInfo.NetWork.Sent) / 1048576).toFixed(0);
        componentInstance5.SystemInfo.HostInfo.uptime = (parseInt(componentInstance5.SystemInfo.HostInfo.uptime) / 3600).toFixed(0);
        componentInstance5.SystemInfo.HostInfo.bootTime = componentInstance5.SystemInfo.BootTime || componentInstance5.SystemInfo.HostInfo.bootTime;
        componentInstance5.updateCpuChart(componentInstance5.SystemInfo.CpuInfo.UsedPercent[0]);
        componentInstance5.updateMemChart(componentInstance5.SystemInfo.MemInfo.usedPercent);
        componentInstance5.updateTrend();
        componentInstance5.lastUpdatedLabel = componentInstance5.getCurrentTimeLabel();
        componentInstance5.optionOnlineDonut.series[0].data[0] = Number(componentInstance5.onlineRatePct);
        componentInstance5.echartsViewOnline && componentInstance5.echartsViewOnline.setOption(componentInstance5.optionOnlineDonut, true);
        componentInstance5.resizeCharts();
      }).catch(function () {
        selectedValue2 && (componentInstance5.OptLoading = false);
      });
    },
    loadOrders: function () {
      var componentInstance6 = this;
      maintenanceApi.actiona.myWorkOrderList({
        keyword: "",
        status: ""
      }).then(function (response2) {
        var selectedValue3 = response2.data || {},
          selectedValue4 = selectedValue3.list || selectedValue3.data || [],
          pendingRecord = {
            pending: componentInstance6.$t("maintenance.status.pending"),
            assigned: componentInstance6.$t("maintenance.status.assigned"),
            in_progress: componentInstance6.$t("maintenance.status.inProgress"),
            paused: componentInstance6.$t("maintenance.status.paused"),
            closed: componentInstance6.$t("maintenance.status.completed")
          },
          resultRecord2 = {
            1: componentInstance6.L.pri1,
            2: componentInstance6.L.pri2,
            3: componentInstance6.L.pri3
          };
        componentInstance6.todoOrders = selectedValue4.filter(function (item) {
          return "closed" !== item.status;
        }).slice(0, 5).map(function (item2) {
          return {
            title: item2.title || "-",
            status: item2.status || "pending",
            statusText: pendingRecord[item2.status] || item2.status || "-",
            device: item2.device_name || "",
            priorityText: resultRecord2[item2.priority] || ""
          };
        });
      }).catch(function () {});
    },
    loadAlarms: function () {
      var componentInstance7 = this;
      alarmApi.getCurrentAlarmList({
        deviceList: [],
        dataList: []
      }).then(function (response3) {
        if (response3.data.code === 0 && Array.isArray(response3.data.list)) {
          var resultRecord3 = {
            0: componentInstance7.L.lv0,
            1: componentInstance7.L.lv1,
            2: componentInstance7.L.lv2,
            3: componentInstance7.L.lv3,
            4: componentInstance7.L.lv4
          };
          componentInstance7.alarms = response3.data.list.slice(0, 5).map(function (item3) {
            var numericValue3 = Number(void 0 !== item3.AlarmLevel ? item3.AlarmLevel : void 0 !== item3.alarmLevel ? item3.alarmLevel : 0);
            return {
              level: numericValue3,
              levelText: resultRecord3[numericValue3] || resultRecord3[0],
              name: item3.AlarmName || item3.name || "-",
              value: item3.AlarmMessage || item3.message || "",
              device: item3.DeviceName || item3.deviceName || "",
              time: item3.HappenTime ? dateTime.formatDateTime(item3.HappenTime, "HH:mm:ss") : ""
            };
          });
        }
      }).catch(function () {});
    },
    loadTodo: function () {
      var componentInstance8 = this;
      maintenanceApi.actiona.stats().then(function (response4) {
        var selectedValue5 = response4.data || {},
          selectedValue6 = selectedValue5.data && !Array.isArray(selectedValue5.data) ? selectedValue5.data : selectedValue5;
        componentInstance8.todoCount = Number(selectedValue6.open_orders || 0);
        componentInstance8.overdueCount = Number(selectedValue6.overdue_plans || 0);
      }).catch(function () {});
    },
    initMap: function () {
      var componentInstance9 = this;
      this.echartsViewOnline && (this.echartsViewOnline.dispose(), this.echartsViewOnline = null);
      this.echartsViewTrend && (this.echartsViewTrend.dispose(), this.echartsViewTrend = null);
      var onlineDonutValue = this.$refs.onlineDonut,
        trendChartValue = this.$refs.trendChart;
      onlineDonutValue && (this.echartsViewOnline = echarts.init(onlineDonutValue, null), this.optionOnlineDonut.series[0].data[0] = Number(this.onlineRatePct), this.echartsViewOnline.setOption(this.optionOnlineDonut, true));
      trendChartValue && (this.echartsViewTrend = echarts.init(trendChartValue, null), this.updateChartLocale(), this.updateTrend(), this.echartsViewTrend.setOption(this.optionTrend, true));
      this.resizeCharts();
      setTimeout(function () {
        return componentInstance9.resizeCharts();
      }, 100);
    },
    GetSystemParams: function () {
      var componentInstance10 = this;
      systemApi.getSystemParams().then(function (response5) {
        componentInstance10.$store.state.setting.IsOEM = response5.data.list.IsOEM;
        componentInstance10.IsLicense = componentInstance10.$store.state.setting.IsOEM;
        componentInstance10.IsLicense || localValue.set("www.ismctl.com", componentInstance10.$t("previewWatermark.trial"));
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
    goQuick: function (record) {
      "videoDetection" === record.key ? this.$router.push("/VideoManager/videoAnalysis") : "report" === record.key ? this.$router.push("/Reporting") : "alarm" === record.key ? this.goAlarm() : "myOrder" === record.key && this.$router.push("/MaintenanceMyWorkOrder");
    },
    refreshDashboard: function () {
      var componentInstance11 = this;
      this.loadAlarms();
      this.loadTodo();
      this.$nextTick(function () {
        componentInstance11.initMap();
        componentInstance11.GetSystemAnalysis(true);
        componentInstance11.startAutoRefresh();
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
