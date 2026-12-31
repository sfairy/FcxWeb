<template>
<div class="ds-page" id="WaterMarkShow">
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
                  {{ $t('dashBoard.live') }}</span>
                </div>
              </header>
              <section class="ds-kpis">
                <template v-for="(item, index) in kpiList">
                  <div class="ds-kpi" :class="'kpi-'+index" :key="index">
                    <div class="ds-kpi-h">
                      <span class="ds-kpi-l">
                        {{ item.label }}</span>
                        <span class="ds-kpi-ic">
                          <a-icon :type="item.icon">
                          </a-icon>
                        </span>
                      </div>
                      <div class="ds-kpi-v">
                        {{ item.value }}
                        <small>
                          {{ item.unit }}</small>
                        </div>
                        <div class="ds-kpi-f">
                          <span :class="'ft-'+item.footTone">
                            {{ item.footNum }}</span>
                            {{ item.footText }}</div>
                          </div>
                        </template>
                      </section>
                      <section class="ds-grid">
                        <div class="ds-card">
                          <div class="ds-card-h">
                            <b>
                              {{ L.deviceStatus }}</b>
                              <span>
                                {{ $t('dashBoard.updated') }} {{ lastUpdatedLabel }}</span>
                              </div>
                              <div class="ds-card-b">
                                <div class="ds-donut-wrap">
                                  <div class="ds-donut" ref="onlineDonut">
                                  </div>
                                  <div class="ds-donut-c">
                                    <b>
                                      {{ onlineRatePct }}%</b>
                                      <span>
                                        {{ L.onlineRate }}</span>
                                      </div>
                                    </div>
                                    <div class="ds-dev-lg">
                                      <div>
                                        <i class="lg-dot on">
                                        </i>
                                        {{ L.online }}
                                        <b>
                                          {{ onlineCount }}</b>
                                        </div>
                                        <div>
                                          <i class="lg-dot off">
                                          </i>
                                          {{ L.offline }}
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
                                                {{ cpuPercent }}%</b>
                                              </div>
                                              <div class="ds-res-row">
                                                <span>
                                                  {{ $t('dashBoard.MemoryShort') }}</span>
                                                  <div class="ds-res-bar">
                                                    <i class="g" :style="{width:memPercent+'%'}">
                                                    </i>
                                                  </div>
                                                  <b>
                                                    {{ memPercent }}%</b>
                                                  </div>
                                                  <div class="ds-res-row">
                                                    <span>
                                                      {{ $t('dashBoard.Disk') }}</span>
                                                      <div class="ds-res-bar">
                                                        <i class="o" :style="{width:diskPercent+'%'}">
                                                        </i>
                                                      </div>
                                                      <b>
                                                        {{ diskPercent }}%</b>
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
                                                        <div class="ds-trend" ref="trendChart">
                                                        </div>
                                                        <div class="ds-lg2">
                                                          <span>
                                                            <i class="lg-dot on">
                                                            </i>
                                                            {{ $t('dashBoard.CPU') }}</span>
                                                            <span>
                                                              <i class="lg-dot cyan">
                                                              </i>
                                                              {{ $t('dashBoard.MemoryShort') }}</span>
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div class="ds-card">
                                                          <div class="ds-card-h">
                                                            <b>
                                                              {{ L.todoOrders }}</b>
                                                              <a class="ds-link" @click="goMyOrder">
                                                                {{ L.viewAll }} →</a>
                                                              </div>
                                                              <div class="ds-card-b">
                                                                <template v-if="todoOrders.length">
                                                                  <div class="ds-plist">
                                                                    <template v-for="(item, index) in todoOrders">
                                                                      <div class="ds-pi" :key="index" @click="goMyOrder">
                                                                        <div class="ds-pi-ic" :class="'pi-'+index">
                                                                          <a-icon :type="['tool','alert','clock-circle','schedule'][index%4]">
                                                                          </a-icon>
                                                                        </div>
                                                                        <div class="ds-pi-main">
                                                                          <div class="ds-pi-t">
                                                                            <b :title="item.title">
                                                                              {{ item.title }}</b>
                                                                              <span :class="'st-'+item.status">
                                                                                {{ item.statusText }}</span>
                                                                              </div>
                                                                              <div class="ds-pi-sub">
                                                                                {{ item.device }}
                                                                                <template v-if="item.priorityText">
                                                                                  <em>
                                                                                    · {{ item.priorityText }}</em>
                                                                                  </template>
                                                                                </div>
                                                                              </div>
                                                                            </div>
                                                                          </template>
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
                                                                            {{ L.viewAll }} →</a>
                                                                          </div>
                                                                          <template v-if="alarms.length">
                                                                            <div class="ds-alist">
                                                                              <template v-for="(item, index) in alarms">
                                                                                <div class="ds-arow" :key="index" @click="goAlarm">
                                                                                  <span class="ds-lv" :class="'lv'+item.level">
                                                                                    {{ item.levelText }}</span>
                                                                                    <div class="ds-a-main">
                                                                                      <b>
                                                                                        {{ $t(item.name) }}</b>
                                                                                        <template v-if="item.value">
                                                                                          <span>
                                                                                            · {{ $t(item.value) }}</span>
                                                                                          </template>
                                                                                          <div class="ds-a-dev">
                                                                                            {{ item.device }}</div>
                                                                                          </div>
                                                                                          <div class="ds-a-time">
                                                                                            {{ item.time }}</div>
                                                                                          </div>
                                                                                        </template>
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
                                                                                            <template v-for="(item, index) in quickList">
                                                                                              <div class="ds-qi" :key="index" @click="goQuick(item)">
                                                                                                <div class="ds-qi-ic" :class="'qi-'+index">
                                                                                                  <a-icon :type="item.icon">
                                                                                                  </a-icon>
                                                                                                </div>
                                                                                                <b>
                                                                                                  {{ item.name }}</b>
                                                                                                  <span>
                                                                                                    {{ item.desc }}</span>
                                                                                                  </div>
                                                                                                </template>
                                                                                              </div>
                                                                                            </div>
                                                                                          </section>
                                                                                          <section class="ds-runtime-sec">
                                                                                            <div class="ds-collapse-bar" @click="(event) => { runtimeOpen=!runtimeOpen; }">
                                                                                              <b>
                                                                                                {{ $t('dashBoard.RuntimeInfo') }}</b>
                                                                                                <span>
                                                                                                  {{ runtimeOpen?L.collapse:L.expand }}
                                                                                                  <a-icon :type="runtimeOpen?'up':'down'">
                                                                                                  </a-icon>
                                                                                                </span>
                                                                                              </div>
                                                                                              <div class="ds-card ds-runtime" v-show="runtimeOpen">
                                                                                                <div class="ds-runtime-grid">
                                                                                                  <div class="ds-runtime-col">
                                                                                                    <div class="ds-meta-row">
                                                                                                      <span>
                                                                                                        {{ $t('dashBoard.system') }}</span>
                                                                                                        <b>
                                                                                                          {{ SystemInfo.HostInfo.platform }}</b>
                                                                                                        </div>
                                                                                                        <div class="ds-meta-row">
                                                                                                          <span>
                                                                                                            {{ $t('dashBoard.BootTime') }}</span>
                                                                                                            <b>
                                                                                                              {{ SystemInfo.HostInfo.bootTime }}</b>
                                                                                                            </div>
                                                                                                            <div class="ds-meta-row">
                                                                                                              <span>
                                                                                                                {{ $t('dashBoard.RunTime') }}</span>
                                                                                                                <b>
                                                                                                                  {{ SystemInfo.HostInfo.uptime }} {{ $t('dashBoard.HourUnit') }}
                                                                                                                </b>
                                                                                                              </div>
                                                                                                              <div class="ds-meta-row">
                                                                                                                <span>
                                                                                                                  {{ $t('dashBoard.TimeZone') }}</span>
                                                                                                                  <b>
                                                                                                                    {{ formatSiteTimeZone(SystemInfo.TimeZone) }}</b>
                                                                                                                  </div>
                                                                                                                </div>
                                                                                                                <div class="ds-runtime-col">
                                                                                                                  <div class="ds-meta-row">
                                                                                                                    <span>
                                                                                                                      {{ $t('dashBoard.systemType') }}</span>
                                                                                                                      <b>
                                                                                                                        {{ SystemInfo.HostInfo.kernelArch }}</b>
                                                                                                                      </div>
                                                                                                                      <div class="ds-meta-row">
                                                                                                                        <span>
                                                                                                                          {{ $t('dashBoard.ProCount') }}</span>
                                                                                                                          <b>
                                                                                                                            {{ SystemInfo.HostInfo.procs }}</b>
                                                                                                                          </div>
                                                                                                                          <div class="ds-meta-row">
                                                                                                                            <span>
                                                                                                                              {{ $t('dashBoard.MacID') }}</span>
                                                                                                                              <b>
                                                                                                                                {{ ProtectedID }}</b>
                                                                                                                              </div>
                                                                                                                              <div class="ds-meta-row">
                                                                                                                                <span>
                                                                                                                                  {{ $t('SystemUpgrade.Version') }}</span>
                                                                                                                                  <b>
                                                                                                                                    {{ systemVersion }}</b>
                                                                                                                                  </div>
                                                                                                                                </div>
                                                                                                                                <div class="ds-runtime-col">
                                                                                                                                  <div class="ds-meta-row">
                                                                                                                                    <span>
                                                                                                                                      {{ $t('dashBoard.Goroutine') }}</span>
                                                                                                                                      <b>
                                                                                                                                        {{ SystemInfo.Goroutine }}</b>
                                                                                                                                      </div>
                                                                                                                                      <div class="ds-meta-row">
                                                                                                                                        <span>
                                                                                                                                          {{ $t('dashBoard.netRecvied') }}</span>
                                                                                                                                          <b>
                                                                                                                                            {{ SystemInfo.NetWork.Receive }} MB</b>
                                                                                                                                          </div>
                                                                                                                                          <div class="ds-meta-row">
                                                                                                                                            <span>
                                                                                                                                              {{ $t('dashBoard.netSend') }}</span>
                                                                                                                                              <b>
                                                                                                                                                {{ SystemInfo.NetWork.Sent }} MB</b>
                                                                                                                                              </div>
                                                                                                                                              <div class="ds-meta-row">
                                                                                                                                                <span>
                                                                                                                                                  {{ $t('dashBoard.ProgramUsed') }}</span>
                                                                                                                                                  <b>
                                                                                                                                                    {{ SystemInfo.MemInfo.goUsed }} MB</b>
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
import * as echarts from "echarts";
import * as systemApi from "@/api/services/SystemApi";
import * as alarmApi from "@/api/services/AlarmApi";
import * as maintenanceApi from "@/api/services/MaintenanceApi";
import * as vuexHelpers from "vuex";
import * as dateTime from "@/utils/modules/DateTime";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
var resultRecord = {},
  flagValue = false,
  handleAction = function (itemValue, currentValue) {
    var textValue = "1.23452384164.123412416";
    null !== document.getElementById(textValue) && document.body.removeChild(document.getElementById(textValue));
    (function () {
      if (!flagValue) {
        var createElementValueSecondary = document.createElement("style");
        createElementValueSecondary.id = "wm-anim-styles";
        createElementValueSecondary.textContent = "@keyframes wm-breathe {  0%, 100% { opacity: 0.85; border-color: rgba(24, 144, 255, 0.10); box-shadow: 0 4px 12px rgba(20, 35, 52, 0.06); }  50% { opacity: 1; border-color: rgba(24, 144, 255, 0.55); box-shadow: 0 6px 24px rgba(24, 144, 255, 0.18); }}@keyframes wm-text-glow {  0%, 100% { text-shadow: 0 0 0 transparent, 0 1px 0 rgba(255,255,255,0.50); color: rgba(46,55,70,0.72); }  50% { text-shadow: 0 0 14px rgba(24,144,255,0.35), 0 0 4px rgba(24,144,255,0.20), 0 1px 0 rgba(255,255,255,0.55); color: rgba(24,100,220,0.85); }}.wm-container {  animation: wm-breathe 3s ease-in-out infinite;}.wm-text {  animation: wm-text-glow 2.5s ease-in-out infinite;}";
        document.head.appendChild(createElementValueSecondary);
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
      var componentInstanceSecondary = this;
      this.stopClock();
      this.updateClock();
      this.clockTimer = setInterval(function () {
        return componentInstanceSecondary.updateClock();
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
      var numericValueSecondary = Number(parseFloat(optionValue).toFixed(2));
      this.memHistoryLabels.push(this.getCurrentTimeLabel());
      this.memHistoryValues.push(numericValueSecondary);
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
      var componentInstanceTertiary = this;
      this.stopAutoRefresh();
      this.refreshTimer = setInterval(function () {
        componentInstanceTertiary.GetSystemAnalysis();
      }, 3000);
    },
    stopAutoRefresh: function () {
      this.refreshTimer && (clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    resizeCharts: function () {
      var componentInstanceQuaternary = this;
      this.$nextTick(function () {
        componentInstanceQuaternary.echartsViewOnline && componentInstanceQuaternary.echartsViewOnline.resize();
        componentInstanceQuaternary.echartsViewTrend && componentInstanceQuaternary.echartsViewTrend.resize();
      });
    },
    GetSystemAnalysis: function () {
      var selectedValueSecondary = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        componentInstanceQuinary = this;
      selectedValueSecondary && (componentInstanceQuinary.OptLoading = true);
      systemApi.getSystemAnalysis().then(function (response) {
        selectedValueSecondary && (componentInstanceQuinary.OptLoading = false);
        var listValue = response.data.list;
        componentInstanceQuinary.SystemInfo = Object.assign({}, componentInstanceQuinary.SystemInfo, listValue);
        componentInstanceQuinary.SystemInfo.CpuInfo.UsedPercent[0] = parseFloat(componentInstanceQuinary.SystemInfo.CpuInfo.UsedPercent[0]).toFixed(2);
        componentInstanceQuinary.SystemInfo.CpuInfo.Load.load1 = parseFloat(componentInstanceQuinary.SystemInfo.CpuInfo.Load.load1).toFixed(2);
        componentInstanceQuinary.SystemInfo.CpuInfo.Load.load5 = parseFloat(componentInstanceQuinary.SystemInfo.CpuInfo.Load.load5).toFixed(2);
        componentInstanceQuinary.SystemInfo.CpuInfo.Load.load15 = parseFloat(componentInstanceQuinary.SystemInfo.CpuInfo.Load.load15).toFixed(2);
        componentInstanceQuinary.SystemInfo.DiskInfo.total = (parseFloat(componentInstanceQuinary.SystemInfo.DiskInfo.total) / 1073741824).toFixed(0);
        componentInstanceQuinary.SystemInfo.DiskInfo.free = (parseFloat(componentInstanceQuinary.SystemInfo.DiskInfo.free) / 1073741824).toFixed(0);
        componentInstanceQuinary.SystemInfo.DiskInfo.used = (parseFloat(componentInstanceQuinary.SystemInfo.DiskInfo.used) / 1073741824).toFixed(0);
        componentInstanceQuinary.SystemInfo.DiskInfo.usedPercent = parseFloat(componentInstanceQuinary.SystemInfo.DiskInfo.usedPercent).toFixed(0);
        componentInstanceQuinary.SystemInfo.MemInfo.total = (parseFloat(componentInstanceQuinary.SystemInfo.MemInfo.total) / 1073741824).toFixed(0);
        componentInstanceQuinary.SystemInfo.MemInfo.used = (parseFloat(componentInstanceQuinary.SystemInfo.MemInfo.used) / 1073741824).toFixed(0);
        componentInstanceQuinary.SystemInfo.MemInfo.free = (parseFloat(componentInstanceQuinary.SystemInfo.MemInfo.free) / 1073741824).toFixed(0);
        componentInstanceQuinary.SystemInfo.MemInfo.goUsed = (parseFloat(componentInstanceQuinary.SystemInfo.MemInfo.goUsed) / 1048576).toFixed(0);
        componentInstanceQuinary.SystemInfo.MemInfo.usedPercent = parseFloat(componentInstanceQuinary.SystemInfo.MemInfo.usedPercent).toFixed(0);
        componentInstanceQuinary.SystemInfo.NetWork.Receive = (parseFloat(componentInstanceQuinary.SystemInfo.NetWork.Receive) / 1048576).toFixed(0);
        componentInstanceQuinary.SystemInfo.NetWork.Sent = (parseFloat(componentInstanceQuinary.SystemInfo.NetWork.Sent) / 1048576).toFixed(0);
        componentInstanceQuinary.SystemInfo.HostInfo.uptime = (parseInt(componentInstanceQuinary.SystemInfo.HostInfo.uptime) / 3600).toFixed(0);
        componentInstanceQuinary.SystemInfo.HostInfo.bootTime = componentInstanceQuinary.SystemInfo.BootTime || componentInstanceQuinary.SystemInfo.HostInfo.bootTime;
        componentInstanceQuinary.updateCpuChart(componentInstanceQuinary.SystemInfo.CpuInfo.UsedPercent[0]);
        componentInstanceQuinary.updateMemChart(componentInstanceQuinary.SystemInfo.MemInfo.usedPercent);
        componentInstanceQuinary.updateTrend();
        componentInstanceQuinary.lastUpdatedLabel = componentInstanceQuinary.getCurrentTimeLabel();
        componentInstanceQuinary.optionOnlineDonut.series[0].data[0] = Number(componentInstanceQuinary.onlineRatePct);
        componentInstanceQuinary.echartsViewOnline && componentInstanceQuinary.echartsViewOnline.setOption(componentInstanceQuinary.optionOnlineDonut, true);
        componentInstanceQuinary.resizeCharts();
      }).catch(function () {
        selectedValueSecondary && (componentInstanceQuinary.OptLoading = false);
      });
    },
    loadOrders: function () {
      var componentInstanceSenary = this;
      maintenanceApi.actiona.myWorkOrderList({
        keyword: "",
        status: ""
      }).then(function (responseSecondary) {
        var selectedValueTertiary = responseSecondary.data || {},
          selectedValueQuaternary = selectedValueTertiary.list || selectedValueTertiary.data || [],
          pendingRecord = {
            pending: componentInstanceSenary.$t("maintenance.status.pending"),
            assigned: componentInstanceSenary.$t("maintenance.status.assigned"),
            in_progress: componentInstanceSenary.$t("maintenance.status.inProgress"),
            paused: componentInstanceSenary.$t("maintenance.status.paused"),
            closed: componentInstanceSenary.$t("maintenance.status.completed")
          },
          resultRecordSecondary = {
            1: componentInstanceSenary.L.pri1,
            2: componentInstanceSenary.L.pri2,
            3: componentInstanceSenary.L.pri3
          };
        componentInstanceSenary.todoOrders = selectedValueQuaternary.filter(function (entryItem) {
          return "closed" !== entryItem.status;
        }).slice(0, 5).map(function (entryItemSecondary) {
          return {
            title: entryItemSecondary.title || "-",
            status: entryItemSecondary.status || "pending",
            statusText: pendingRecord[entryItemSecondary.status] || entryItemSecondary.status || "-",
            device: entryItemSecondary.device_name || "",
            priorityText: resultRecordSecondary[entryItemSecondary.priority] || ""
          };
        });
      }).catch(function () {});
    },
    loadAlarms: function () {
      var componentInstanceSeptenary = this;
      alarmApi.getCurrentAlarmList({
        deviceList: [],
        dataList: []
      }).then(function (responseTertiary) {
        if (responseTertiary.data.code === 0 && Array.isArray(responseTertiary.data.list)) {
          var resultRecordTertiary = {
            0: componentInstanceSeptenary.L.lv0,
            1: componentInstanceSeptenary.L.lv1,
            2: componentInstanceSeptenary.L.lv2,
            3: componentInstanceSeptenary.L.lv3,
            4: componentInstanceSeptenary.L.lv4
          };
          componentInstanceSeptenary.alarms = responseTertiary.data.list.slice(0, 5).map(function (entryItemTertiary) {
            var numericValueTertiary = Number(void 0 !== entryItemTertiary.AlarmLevel ? entryItemTertiary.AlarmLevel : void 0 !== entryItemTertiary.alarmLevel ? entryItemTertiary.alarmLevel : 0);
            return {
              level: numericValueTertiary,
              levelText: resultRecordTertiary[numericValueTertiary] || resultRecordTertiary[0],
              name: entryItemTertiary.AlarmName || entryItemTertiary.name || "-",
              value: entryItemTertiary.AlarmMessage || entryItemTertiary.message || "",
              device: entryItemTertiary.DeviceName || entryItemTertiary.deviceName || "",
              time: entryItemTertiary.HappenTime ? dateTime.formatDateTime(entryItemTertiary.HappenTime, "HH:mm:ss") : ""
            };
          });
        }
      }).catch(function () {});
    },
    loadTodo: function () {
      var componentInstanceOctonary = this;
      maintenanceApi.actiona.stats().then(function (responseQuaternary) {
        var selectedValueQuinary = responseQuaternary.data || {},
          selectedValueSenary = selectedValueQuinary.data && !Array.isArray(selectedValueQuinary.data) ? selectedValueQuinary.data : selectedValueQuinary;
        componentInstanceOctonary.todoCount = Number(selectedValueSenary.open_orders || 0);
        componentInstanceOctonary.overdueCount = Number(selectedValueSenary.overdue_plans || 0);
      }).catch(function () {});
    },
    initMap: function () {
      var componentInstanceNonary = this;
      this.echartsViewOnline && (this.echartsViewOnline.dispose(), this.echartsViewOnline = null);
      this.echartsViewTrend && (this.echartsViewTrend.dispose(), this.echartsViewTrend = null);
      var onlineDonutValue = this.$refs.onlineDonut,
        trendChartValue = this.$refs.trendChart;
      onlineDonutValue && (this.echartsViewOnline = echarts.init(onlineDonutValue, null), this.optionOnlineDonut.series[0].data[0] = Number(this.onlineRatePct), this.echartsViewOnline.setOption(this.optionOnlineDonut, true));
      trendChartValue && (this.echartsViewTrend = echarts.init(trendChartValue, null), this.updateChartLocale(), this.updateTrend(), this.echartsViewTrend.setOption(this.optionTrend, true));
      this.resizeCharts();
      setTimeout(function () {
        return componentInstanceNonary.resizeCharts();
      }, 100);
    },
    GetSystemParams: function () {
      var componentInstanceDenary = this;
      systemApi.getSystemParams().then(function (responseQuinary) {
        componentInstanceDenary.$store.state.setting.IsOEM = responseQuinary.data.list.IsOEM;
        componentInstanceDenary.IsLicense = componentInstanceDenary.$store.state.setting.IsOEM;
        componentInstanceDenary.IsLicense || localValue.set("www.ismctl.com", componentInstanceDenary.$t("previewWatermark.trial"));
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
    goQuick: function (recordItem) {
      "videoDetection" === recordItem.key ? this.$router.push("/VideoManager/videoAnalysis") : "report" === recordItem.key ? this.$router.push("/Reporting") : "alarm" === recordItem.key ? this.goAlarm() : "myOrder" === recordItem.key && this.$router.push("/MaintenanceMyWorkOrder");
    },
    refreshDashboard: function () {
      var componentInstanceAuxiliary = this;
      this.loadAlarms();
      this.loadTodo();
      this.$nextTick(function () {
        componentInstanceAuxiliary.initMap();
        componentInstanceAuxiliary.GetSystemAnalysis(true);
        componentInstanceAuxiliary.startAutoRefresh();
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
<style>
/* 反编译自原项目编译样式 chunk-4647540c.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
  animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.permission-block {
  margin-bottom: 8px;
}
.permission-title {
  margin-bottom: 10px;
  color: #606266;
  font-weight: 500;
}
.menu-permission-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
}
.menu-operation-pane,
.menu-tree-pane {
  max-height: 470px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
}
.menu-tree-pane {
  padding: 8px 8px 8px 4px;
  min-height: 310px;
}
.menu-operation-pane {
  padding: 10px 12px;
  max-height: none;
}
.menu-operation-title {
  margin-bottom: 10px;
  color: #606266;
  font-size: 13px;
  font-weight: 500;
}
.menu-operation-list {
  display: block;
}
.menu-operation-row {
  display: grid;
  grid-template-columns: minmax(120px, 160px) 1fr;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-height: 38px;
  padding: 4px 0;
}
.menu-operation-name {
  min-width: 0;
  overflow: hidden;
  color: #303133;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-operation-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  -webkit-column-gap: 22px;
  -moz-column-gap: 22px;
  column-gap: 22px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.menu-operation-group .ant-checkbox-wrapper {
  margin-left: 0;
  line-height: 24px;
  white-space: nowrap;
}
.device-permission-block {
  height: 100%;
  margin-bottom: 0;
}
.device-permission-tip {
  margin-bottom: 8px;
  color: #909399;
  font-size: 12px;
}
.device-tree-pane {
  height: 430px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 8px 8px 8px 4px;
  background: #fff;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-6b2ec940.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-d872e492 0.4s linear infinite;
  animation: nprogress-spinner-d872e492 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-d872e492 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-d872e492 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.ds-page {
  --ds-primary: #13c2c2;
  --ds-primary-deep: #0e9c9c;
  --ds-primary-soft: #e8fafa;
  --ds-text: rgba(0, 0, 0, 0.88);
  --ds-text-2: rgba(0, 0, 0, 0.5);
  --ds-text-3: rgba(0, 0, 0, 0.32);
  --ds-border: #e8eef0;
  --ds-bg-subtle: #f6fafb;
  --ds-shadow: 0 1px 2px rgba(14, 156, 156, 0.04), 0 8px 22px rgba(14, 156, 156, 0.05);
  position: relative;
  z-index: 99;
  min-height: calc(100vh - 142px);
  padding: 2px 16px 20px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  background: transparent;
}
.ds-inner {
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ds-inner,
.ds-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 16px;
}
.ds-head {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  padding: 2px 2px 0;
}
.ds-head-main {
  min-width: 0;
}
.ds-crumb {
  font-size: 12px;
  color: var(--ds-text-3);
  margin-bottom: 4px;
}
.ds-crumb b {
  color: var(--ds-text-2);
  font-weight: 600;
}
.ds-title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.35;
  color: var(--ds-text);
}
.ds-head-side {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
}
.ds-clock {
  font-size: 12px;
  color: var(--ds-text-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ds-status {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 13px;
  border: 1px solid rgba(19, 194, 194, 0.28);
  border-radius: 16px;
  background: -webkit-gradient(linear, left top, left bottom, from(#ffffff), to(var(--ds-primary-soft)));
  background: linear-gradient(180deg, #ffffff, var(--ds-primary-soft));
  font-size: 12px;
  font-weight: 600;
  color: var(--ds-primary-deep);
  white-space: nowrap;
}
.ds-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ds-primary);
  -webkit-animation: ds-pulse-d872e492 1.8s ease-in-out infinite;
  animation: ds-pulse-d872e492 1.8s ease-in-out infinite;
}
@-webkit-keyframes ds-pulse-d872e492 {
  0%,
  to {
    -webkit-box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
    box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
  }
  50% {
    -webkit-box-shadow: 0 0 0 6px rgba(19, 194, 194, 0);
    box-shadow: 0 0 0 6px rgba(19, 194, 194, 0);
  }
}
@keyframes ds-pulse-d872e492 {
  0%,
  to {
    -webkit-box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
    box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
  }
  50% {
    -webkit-box-shadow: 0 0 0 6px rgba(19, 194, 194, 0);
    box-shadow: 0 0 0 6px rgba(19, 194, 194, 0);
  }
}
.ds-kpis {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px;
}
.ds-kpi {
  position: relative;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 10px;
  padding: 15px 15px 13px;
  border: 1px solid var(--ds-border);
  border-radius: 11px;
  background: #fff;
  -webkit-box-shadow: var(--ds-shadow);
  box-shadow: var(--ds-shadow);
  overflow: hidden;
}
.ds-kpi:after {
  content: "";
  position: absolute;
  right: -18px;
  top: -18px;
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: var(--ds-primary-soft);
  opacity: 0.55;
}
.ds-kpi-h {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  position: relative;
  z-index: 1;
}
.ds-kpi-l {
  font-size: 12px;
  font-weight: 600;
  color: var(--ds-text-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ds-kpi-ic {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--ds-primary-soft);
  color: var(--ds-primary-deep);
  font-size: 14px;
  position: relative;
  z-index: 1;
}
.ds-kpi.kpi-1 .ds-kpi-ic {
  background: rgba(22, 163, 74, 0.1);
  color: #16a34a;
}
.ds-kpi.kpi-3 .ds-kpi-ic {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}
.ds-kpi.kpi-4 .ds-kpi-ic {
  background: rgba(245, 158, 11, 0.12);
  color: #f59e0b;
}
.ds-kpi-v {
  font-size: 27px;
  font-weight: 750;
  line-height: 1.1;
  letter-spacing: -0.6px;
  color: var(--ds-text);
  font-variant-numeric: tabular-nums;
  position: relative;
  z-index: 1;
}
.ds-kpi-v small {
  margin-left: 3px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ds-text-3);
}
.ds-kpi-f {
  font-size: 11.5px;
  color: var(--ds-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  position: relative;
  z-index: 1;
}
.ds-kpi-f .ft-ok {
  color: #16a34a;
  font-weight: 700;
}
.ds-kpi-f .ft-down {
  color: #ef4444;
  font-weight: 700;
}
.ds-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.ds-grid2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.ds-card {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  padding: 16px 18px;
  border: 1px solid var(--ds-border);
  border-radius: 12px;
  background: #fff;
  -webkit-box-shadow: var(--ds-shadow);
  box-shadow: var(--ds-shadow);
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  -webkit-transition: -webkit-box-shadow 0.18s;
  transition: -webkit-box-shadow 0.18s;
  transition: box-shadow 0.18s;
  transition: box-shadow 0.18s, -webkit-box-shadow 0.18s;
}
.ds-card:hover {
  -webkit-box-shadow: 0 8px 24px rgba(14, 156, 156, 0.1);
  box-shadow: 0 8px 24px rgba(14, 156, 156, 0.1);
}
.ds-card-h {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  min-height: 22px;
}
.ds-card-h b {
  font-size: 14px;
  font-weight: 700;
  color: var(--ds-text);
}
.ds-card-h > span {
  font-size: 11.5px;
  color: var(--ds-text-3);
}
.ds-card-b {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
}
.ds-link {
  font-size: 11.5px;
  color: var(--ds-primary-deep);
  cursor: pointer;
  text-decoration: none;
}
.ds-link:hover {
  color: var(--ds-primary);
}
.ds-empty {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-height: 180px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  font-size: 12px;
  color: var(--ds-text-3);
}
.ds-donut-wrap {
  position: relative;
  width: 150px;
  height: 150px;
  margin: 2px auto 0;
}
.ds-donut {
  width: 150px;
  height: 150px;
}
.ds-donut-c {
  position: absolute;
  inset: 0;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  pointer-events: none;
}
.ds-donut-c b {
  font-size: 26px;
  font-weight: 700;
  line-height: 1;
  color: var(--ds-text);
  font-variant-numeric: tabular-nums;
}
.ds-donut-c span {
  margin-top: 6px;
  font-size: 11px;
  color: var(--ds-text-3);
}
.ds-dev-lg {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  gap: 22px;
  font-size: 12px;
  color: var(--ds-text-2);
}
.ds-dev-lg div {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
}
.ds-dev-lg b {
  color: var(--ds-text);
}
.lg-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  display: inline-block;
}
.lg-dot.on {
  background: #13c2c2;
}
.lg-dot.off {
  background: #f59e0b;
}
.lg-dot.cyan {
  background: #08979c;
}
.ds-mini-hr {
  height: 1px;
  background: var(--ds-border);
}
.ds-res {
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ds-res,
.ds-res-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 10px;
}
.ds-res-row {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  font-size: 12px;
  color: var(--ds-text-2);
}
.ds-res-row > span {
  width: 40px;
  -ms-flex-negative: 0;
  flex-shrink: 0;
}
.ds-res-row > b {
  width: 38px;
  text-align: right;
  color: var(--ds-text);
  font-variant-numeric: tabular-nums;
}
.ds-res-bar {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  height: 7px;
  border-radius: 4px;
  background: #eef1f3;
  overflow: hidden;
}
.ds-res-bar i {
  display: block;
  height: 100%;
  border-radius: 4px;
  background: #13c2c2;
  -webkit-transition: width 0.4s;
  transition: width 0.4s;
}
.ds-res-bar i.g {
  background: #08979c;
}
.ds-res-bar i.o {
  background: #f59e0b;
}
.ds-chart-wrap {
  position: relative;
  min-height: 260px;
}
.ds-trend {
  width: 100%;
  height: 240px;
  border-radius: 8px;
  background: -webkit-gradient(
    linear,
    left top,
    left bottom,
    from(rgba(246, 250, 251, 0.7)),
    to(rgba(255, 255, 255, 0))
  );
  background: linear-gradient(180deg, rgba(246, 250, 251, 0.7), rgba(255, 255, 255, 0));
}
.ds-lg2 {
  position: absolute;
  left: 12px;
  bottom: 0;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 18px;
  font-size: 11.5px;
  color: var(--ds-text-2);
}
.ds-lg2 span {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
}
.ds-plist {
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 14px;
}
.ds-plist,
.ds-pi {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
}
.ds-pi {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 4px;
  border-radius: 8px;
  -webkit-transition: background 0.15s;
  transition: background 0.15s;
}
.ds-pi:hover {
  background: var(--ds-bg-subtle);
}
.ds-pi-ic {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  font-size: 15px;
  background: #e8fafa;
  color: #0e9c9c;
}
.ds-pi-ic.pi-1 {
  background: rgba(54, 207, 201, 0.12);
  color: #0fb9b1;
}
.ds-pi-ic.pi-2 {
  background: rgba(245, 158, 11, 0.12);
  color: #f59e0b;
}
.ds-pi-ic.pi-3 {
  background: rgba(167, 139, 250, 0.12);
  color: #a78bfa;
}
.ds-pi-main {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 0;
}
.ds-pi-t {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 7px;
}
.ds-pi-t b {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ds-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ds-pi-t span {
  font-size: 12px;
  font-weight: 700;
  color: var(--ds-primary-deep);
}
.ds-pi-sub {
  font-size: 11px;
  color: var(--ds-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ds-pi-sub em {
  font-style: normal;
}
.ds-pi-t span {
  font-size: 11px;
  font-weight: 600;
  padding: 1px 7px;
  border-radius: 9px;
  background: #e8fafa;
  color: #0e9c9c;
}
.ds-pi-t span.st-in_progress {
  background: #e6f7ff;
  color: #1677ff;
}
.ds-pi-t span.st-paused {
  background: #fff7e6;
  color: #d46b08;
}
.ds-pi-t span.st-assigned,
.ds-pi-t span.st-pending {
  background: #f5f5f5;
  color: #8c8c8c;
}
.ds-alist {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ds-arow {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  min-height: 52px;
  padding: 8px 4px;
  border-top: 1px dashed var(--ds-border);
  cursor: pointer;
  -webkit-transition: background 0.15s;
  transition: background 0.15s;
}
.ds-arow:hover {
  background: var(--ds-bg-subtle);
}
.ds-arow:first-child {
  border-top: 0;
}
.ds-lv {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  min-width: 40px;
  height: 22px;
  padding: 0 8px;
  border-radius: 11px;
  font-size: 11px;
  font-weight: 700;
}
.ds-lv.lv0 {
  background: #e6f7ff;
  color: #1890ff;
}
.ds-lv.lv1 {
  background: #f0f5ff;
  color: #2f54eb;
}
.ds-lv.lv2 {
  background: #fff7e6;
  color: #d46b08;
}
.ds-lv.lv3 {
  background: #fff2e8;
  color: #d4380d;
}
.ds-lv.lv4 {
  background: #fff1f0;
  color: #cf1322;
}
.ds-a-main {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  color: var(--ds-text);
}
.ds-a-main b {
  font-weight: 600;
}
.ds-a-main span {
  color: var(--ds-text-2);
}
.ds-a-dev {
  margin-top: 3px;
  font-size: 11px;
  color: var(--ds-text-3);
}
.ds-a-time {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  font-size: 11.5px;
  color: var(--ds-text-3);
  font-variant-numeric: tabular-nums;
}
.ds-quick {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  -ms-flex-line-pack: center;
  align-content: center;
}
.ds-qi {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 7px;
  padding: 16px 6px;
  border: 1px solid var(--ds-border);
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
  text-align: center;
  -webkit-transition: border-color 0.18s, -webkit-transform 0.18s, -webkit-box-shadow 0.18s;
  transition: border-color 0.18s, -webkit-transform 0.18s, -webkit-box-shadow 0.18s;
  transition: transform 0.18s, border-color 0.18s, box-shadow 0.18s;
  transition: transform 0.18s, border-color 0.18s, box-shadow 0.18s, -webkit-transform 0.18s, -webkit-box-shadow 0.18s;
}
.ds-qi:hover {
  -webkit-transform: translateY(-2px);
  transform: translateY(-2px);
  border-color: rgba(19, 194, 194, 0.42);
  -webkit-box-shadow: 0 6px 16px rgba(14, 156, 156, 0.1);
  box-shadow: 0 6px 16px rgba(14, 156, 156, 0.1);
}
.ds-qi b {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ds-text);
}
.ds-qi span {
  font-size: 11px;
  color: var(--ds-text-3);
}
.ds-qi-ic {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  font-size: 18px;
  background: #e8fafa;
  color: #0e9c9c;
}
.ds-qi-ic.qi-1 {
  background: rgba(167, 139, 250, 0.12);
  color: #a78bfa;
}
.ds-qi-ic.qi-2 {
  background: rgba(22, 163, 74, 0.1);
  color: #16a34a;
}
.ds-qi-ic.qi-3 {
  background: rgba(245, 158, 11, 0.13);
  color: #f59e0b;
}
.ds-runtime-sec {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 10px;
}
.ds-collapse-bar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 8px 12px;
  border: 1px solid var(--ds-border);
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
}
.ds-collapse-bar b {
  font-size: 13px;
  font-weight: 700;
  color: var(--ds-text);
}
.ds-collapse-bar span {
  font-size: 11.5px;
  color: var(--ds-text-3);
}
.ds-collapse-bar:hover {
  border-color: rgba(19, 194, 194, 0.42);
}
.ds-runtime-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  -webkit-column-gap: 36px;
  -moz-column-gap: 36px;
  column-gap: 36px;
}
.ds-runtime-col {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ds-runtime-col .ds-meta-row,
.ds-runtime .ds-meta-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  min-height: 32px;
  font-size: 12px;
  border-top: 1px dashed var(--ds-border);
}
.ds-runtime-col .ds-meta-row:first-child,
.ds-runtime .ds-meta-row:first-child {
  border-top: 0;
}
.ds-runtime-col .ds-meta-row span,
.ds-runtime .ds-meta-row span {
  color: var(--ds-text-2);
  white-space: nowrap;
}
.ds-runtime-col .ds-meta-row b,
.ds-runtime .ds-meta-row b {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ds-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
@media screen and (max-width: 1440px) {
  .ds-kpis {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .ds-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media screen and (max-width: 1180px) {
  .ds-page {
    padding: 0 12px 16px;
  }
  .ds-grid2,
  .ds-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .ds-runtime-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    -webkit-column-gap: 24px;
    -moz-column-gap: 24px;
    column-gap: 24px;
  }
}
@media screen and (max-width: 768px) {
  .ds-kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ds-runtime-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .ds-head-side {
    width: 100%;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }
  .ds-title {
    font-size: 19px;
  }
  .ds-kpi-v {
    font-size: 24px;
  }
  .ds-quick {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
