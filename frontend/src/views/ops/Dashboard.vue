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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as echarts from "echarts";
import * as systemApi from "@/api/services/SystemApi";
import * as alarmApi from "@/api/services/AlarmApi";
import * as maintenanceApi from "@/api/services/MaintenanceApi";
import * as vuexHelpers from "vuex";
import * as dateTime from "@/utils/modules/DateTime";
var resultRecord: any = {},
  flagValue = false,
  handleAction = function(this: any, itemValue?: any, currentValue?: any) {
    var textValue = "1.23452384164.123412416";
    null !== document.getElementById(textValue) && document.body.removeChild(document.getElementById(textValue)!);
    (function(this: any) {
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
void handleAction;
export default defineLooseComponent({
  name: "Analysis",
  data: function(this: any) {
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
    deviceCount: function(this: any) {
      return Number(this.SystemInfo.DeviceCount || 0);
    },
    offlineCount: function(this: any) {
      return Number(this.SystemInfo.DeviceOffCount || 0);
    },
    onlineCount: function(this: any) {
      return Math.max(this.deviceCount - this.offlineCount, 0);
    },
    onlineRatePct: function(this: any) {
      return this.deviceCount ? (this.onlineCount / this.deviceCount * 100).toFixed(1) : 0;
    },
    cpuPercent: function(this: any) {
      return parseFloat(this.SystemInfo.CpuInfo.UsedPercent[0]) || 0;
    },
    memPercent: function(this: any) {
      return Number(this.SystemInfo.MemInfo.usedPercent) || 0;
    },
    diskPercent: function(this: any) {
      return Number(this.SystemInfo.DiskInfo.usedPercent) || 0;
    },
    kpiList: function(this: any) {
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
    quickList: function(this: any) {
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
    "$i18n.locale": function(this: any) {
      this.updateChartLocale();
    }
  },
  methods: {
    formatSiteTimeZone: function(this: any, fieldValue?: any) {
      return dateTime.getCurrentTimezoneMoment(fieldValue, this.$i18n.locale);
    },
    createPercentTooltipFormatter: function(this: any, entryValue?: any) {
      var componentInstance = this;
      return function(this: any, lengthValue?: any) {
        return lengthValue.length ? lengthValue[0].axisValue + "<br/>" + componentInstance.$t(entryValue) + ": " + lengthValue[0].value + "%" : "";
      };
    },
    updateChartLocale: function(this: any) {
      this.optionTrend.series[0].name = this.$t("dashBoard.CPU");
      this.optionTrend.series[1].name = this.$t("dashBoard.MemoryShort");
      this.echartsViewTrend && this.echartsViewTrend.setOption(this.optionTrend, true);
    },
    startClock: function(this: any) {
      var componentInstanceSecondary = this;
      this.stopClock();
      this.updateClock();
      this.clockTimer = setInterval(function(this: any) {
        return componentInstanceSecondary.updateClock();
      }, 1000);
    },
    stopClock: function(this: any) {
      this.clockTimer && (clearInterval(this.clockTimer), this.clockTimer = null);
    },
    updateClock: function(this: any) {
      this.nowLabel = dateTime.formatDateTime(Date.now(), "MM-DD HH:mm:ss");
    },
    updateCpuChart: function(this: any, dataValue?: any) {
      var numericValue = Number(parseFloat(dataValue).toFixed(2));
      this.cpuHistoryLabels.push(this.getCurrentTimeLabel());
      this.cpuHistoryValues.push(numericValue);
      this.cpuHistoryLabels.length > this.cpuHistoryLimit && (this.cpuHistoryLabels.shift(), this.cpuHistoryValues.shift());
    },
    updateMemChart: function(this: any, optionValue?: any) {
      var numericValueSecondary = Number(parseFloat(optionValue).toFixed(2));
      this.memHistoryLabels.push(this.getCurrentTimeLabel());
      this.memHistoryValues.push(numericValueSecondary);
      this.memHistoryLabels.length > this.memHistoryLimit && (this.memHistoryLabels.shift(), this.memHistoryValues.shift());
    },
    updateTrend: function(this: any) {
      this.optionTrend.xAxis.data = toConsumableArray(this.cpuHistoryLabels);
      this.optionTrend.series[0].data = toConsumableArray(this.cpuHistoryValues);
      this.optionTrend.series[1].data = toConsumableArray(this.memHistoryValues);
      this.echartsViewTrend && this.echartsViewTrend.setOption(this.optionTrend, true);
    },
    getCurrentTimeLabel: function(this: any) {
      return dateTime.formatDateTime(Date.now(), "HH:mm:ss");
    },
    startAutoRefresh: function(this: any) {
      var componentInstanceTertiary = this;
      this.stopAutoRefresh();
      this.refreshTimer = setInterval(function(this: any) {
        componentInstanceTertiary.GetSystemAnalysis();
      }, 3000);
    },
    stopAutoRefresh: function(this: any) {
      this.refreshTimer && (clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    resizeCharts: function(this: any) {
      var componentInstanceQuaternary = this;
      this.$nextTick(function(this: any) {
        componentInstanceQuaternary.echartsViewOnline && componentInstanceQuaternary.echartsViewOnline.resize();
        componentInstanceQuaternary.echartsViewTrend && componentInstanceQuaternary.echartsViewTrend.resize();
      });
    },
    GetSystemAnalysis: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueSecondary = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        componentInstanceQuinary = this;
      selectedValueSecondary && (componentInstanceQuinary.OptLoading = true);
      systemApi.getSystemAnalysis().then(function(this: any, response?: any) {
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
      }).catch(function(this: any) {
        selectedValueSecondary && (componentInstanceQuinary.OptLoading = false);
      });
    },
    loadOrders: function(this: any) {
      var componentInstanceSenary = this;
      maintenanceApi.actiona.myWorkOrderList({
        keyword: "",
        status: ""
      }).then(function(this: any, responseSecondary?: any) {
        var selectedValueTertiary = responseSecondary.data || {},
          selectedValueQuaternary = selectedValueTertiary.list || selectedValueTertiary.data || [],
          pendingRecord: Record<string, any> = {
            pending: componentInstanceSenary.$t("maintenance.status.pending"),
            assigned: componentInstanceSenary.$t("maintenance.status.assigned"),
            in_progress: componentInstanceSenary.$t("maintenance.status.inProgress"),
            paused: componentInstanceSenary.$t("maintenance.status.paused"),
            closed: componentInstanceSenary.$t("maintenance.status.completed")
          },
          resultRecordSecondary: Record<string, any> = {
            1: componentInstanceSenary.L.pri1,
            2: componentInstanceSenary.L.pri2,
            3: componentInstanceSenary.L.pri3
          };
        componentInstanceSenary.todoOrders = selectedValueQuaternary.filter(function(this: any, entryItem?: any) {
          return "closed" !== entryItem.status;
        }).slice(0, 5).map(function(this: any, entryItemSecondary?: any) {
          return {
            title: entryItemSecondary.title || "-",
            status: entryItemSecondary.status || "pending",
            statusText: pendingRecord[entryItemSecondary.status] || entryItemSecondary.status || "-",
            device: entryItemSecondary.device_name || "",
            priorityText: resultRecordSecondary[entryItemSecondary.priority] || ""
          };
        });
      }).catch(function(this: any) {});
    },
    loadAlarms: function(this: any) {
      var componentInstanceSeptenary = this;
      alarmApi.getCurrentAlarmList({
        deviceList: [],
        dataList: []
      }).then(function(this: any, responseTertiary?: any) {
        if (responseTertiary.data.code === 0 && Array.isArray(responseTertiary.data.list)) {
          var resultRecordTertiary: Record<string, any> = {
            0: componentInstanceSeptenary.L.lv0,
            1: componentInstanceSeptenary.L.lv1,
            2: componentInstanceSeptenary.L.lv2,
            3: componentInstanceSeptenary.L.lv3,
            4: componentInstanceSeptenary.L.lv4
          };
          componentInstanceSeptenary.alarms = responseTertiary.data.list.slice(0, 5).map(function(this: any, entryItemTertiary?: any) {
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
      }).catch(function(this: any) {});
    },
    loadTodo: function(this: any) {
      var componentInstanceOctonary = this;
      maintenanceApi.actiona.stats().then(function(this: any, responseQuaternary?: any) {
        var selectedValueQuinary = responseQuaternary.data || {},
          selectedValueSenary = selectedValueQuinary.data && !Array.isArray(selectedValueQuinary.data) ? selectedValueQuinary.data : selectedValueQuinary;
        componentInstanceOctonary.todoCount = Number(selectedValueSenary.open_orders || 0);
        componentInstanceOctonary.overdueCount = Number(selectedValueSenary.overdue_plans || 0);
      }).catch(function(this: any) {});
    },
    initMap: function(this: any) {
      var componentInstanceNonary = this;
      this.echartsViewOnline && (this.echartsViewOnline.dispose(), this.echartsViewOnline = null);
      this.echartsViewTrend && (this.echartsViewTrend.dispose(), this.echartsViewTrend = null);
      var onlineDonutValue = this.$refs.onlineDonut,
        trendChartValue = this.$refs.trendChart;
      onlineDonutValue && (this.echartsViewOnline = echarts.init(onlineDonutValue, null), this.optionOnlineDonut.series[0].data[0] = Number(this.onlineRatePct), this.echartsViewOnline.setOption(this.optionOnlineDonut, true));
      trendChartValue && (this.echartsViewTrend = echarts.init(trendChartValue, null), this.updateChartLocale(), this.updateTrend(), this.echartsViewTrend.setOption(this.optionTrend, true));
      this.resizeCharts();
      setTimeout(function(this: any) {
        return componentInstanceNonary.resizeCharts();
      }, 100);
    },
    GetSystemParams: function(this: any) {
      var componentInstanceDenary = this;
      systemApi.getSystemParams().then(function(this: any, responseQuinary?: any) {
        componentInstanceDenary.$store.state.setting.IsOEM = responseQuinary.data.list.IsOEM;
        componentInstanceDenary.IsLicense = componentInstanceDenary.$store.state.setting.IsOEM;
        componentInstanceDenary.IsLicense || localValue.set("www.ismctl.com", componentInstanceDenary.$t("previewWatermark.trial"));
      }).catch(function(this: any) {});
    },
    goAlarm: function(this: any) {
      this.$router.push("/Real-timeAlarm");
    },
    goMyOrder: function(this: any) {
      this.$router.push("/MaintenanceMyWorkOrder");
    },
    goProjectMgr: function(this: any) {
      this.$router.push("/Project");
    },
    goQuick: function(this: any, recordItem?: any) {
      "videoDetection" === recordItem.key ? this.$router.push("/VideoManager/videoAnalysis") : "report" === recordItem.key ? this.$router.push("/Reporting") : "alarm" === recordItem.key ? this.goAlarm() : "myOrder" === recordItem.key && this.$router.push("/MaintenanceMyWorkOrder");
    },
    refreshDashboard: function(this: any) {
      var componentInstanceAuxiliary = this;
      this.loadAlarms();
      this.loadTodo();
      this.$nextTick(function(this: any) {
        componentInstanceAuxiliary.initMap();
        componentInstanceAuxiliary.GetSystemAnalysis(true);
        componentInstanceAuxiliary.startAutoRefresh();
      });
      this.loadOrders();
    }
  },
  created: function(this: any) {
    this.GetSystemParams();
  },
  mounted: function(this: any) {
    this.startClock();
    this.refreshDashboard();
  },
  deactivated: function(this: any) {
    this.stopAutoRefresh();
    this.stopClock();
  },
  activated: function(this: any) {
    this._hasBeenActivated && (this.startClock(), this.refreshDashboard());
    this._hasBeenActivated = true;
  },
  beforeDestroy: function(this: any) {
    this.stopAutoRefresh();
    this.stopClock();
    this.echartsViewOnline && (this.echartsViewOnline.dispose(), this.echartsViewOnline = null);
    this.echartsViewTrend && (this.echartsViewTrend.dispose(), this.echartsViewTrend = null);
  }
});
</script>
<style src="@/styles/views/ops/Dashboard.css"></style>
