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
                <template :key="index" v-for="(item, index) in kpiList">
                  <div class="ds-kpi" :class="'kpi-'+index" >
                    <div class="ds-kpi-h">
                      <span class="ds-kpi-l">
                        {{ item.label }}</span>
                        <span class="ds-kpi-ic">
                          <AppIcon :name="item.icon">
                          </AppIcon>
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
                                  <div class="ds-donut" ref="__ref_onlineDonut">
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
                                                        <div class="ds-trend" ref="__ref_trendChart">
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
                                                                    <template :key="index" v-for="(item, index) in todoOrders">
                                                                      <div class="ds-pi"  @click="goMyOrder">
                                                                        <div class="ds-pi-ic" :class="'pi-'+index">
                                                                          <AppIcon :name="['tool','alert','clock-circle','schedule'][index%4]">
                                                                          </AppIcon>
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
                                                                              <template :key="index" v-for="(item, index) in alarms">
                                                                                <div class="ds-arow"  @click="goAlarm">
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
                                                                                            <template :key="index" v-for="(item, index) in quickList">
                                                                                              <div class="ds-qi"  @click="goQuick(item)">
                                                                                                <div class="ds-qi-ic" :class="'qi-'+index">
                                                                                                  <AppIcon :name="item.icon">
                                                                                                  </AppIcon>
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
                                                                                                  <AppIcon :name="runtimeOpen?'up':'down'">
                                                                                                  </AppIcon>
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

<script setup lang="ts">
import { ref as __ref, shallowRef as __shallowRef, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as echarts from "echarts";
import * as systemApi from "@/api/services/SystemApi";
import * as alarmApi from "@/api/services/AlarmApi";
import * as maintenanceApi from "@/api/services/MaintenanceApi";
import * as dateTime from "@/utils/modules/DateTime";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale as __getLocale } from "@/locales";
defineOptions({ name: "Analysis" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var resultRecord: DynamicValue = {},
  flagValue = false,
  handleAction = function (itemValue?: DynamicValue, currentValue?: DynamicValue) {
    var textValue = "1.23452384164.123412416";
    null !== document.getElementById(textValue) && document.body.removeChild(document.getElementById(textValue)!);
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
void handleAction;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __ref_onlineDonut = __ref(null);
const __ref_trendChart = __ref(null);
const loading = __ref(undefined);
const OptLoading = __ref(undefined);
const echartsViewOnline = __shallowRef(undefined);
const echartsViewTrend = __shallowRef(undefined);
const refreshTimer = __ref(undefined);
const clockTimer = __ref(undefined);
const nowLabel = __ref(undefined);
const runtimeOpen = __ref(undefined);
const cpuHistoryLimit = __ref(undefined);
const cpuHistoryLabels = __ref(undefined);
const cpuHistoryValues = __ref(undefined);
const memHistoryLimit = __ref(undefined);
const memHistoryLabels = __ref(undefined);
const memHistoryValues = __ref(undefined);
const optionOnlineDonut = __shallowRef(undefined);
const optionTrend = __shallowRef(undefined);
const SystemInfo = __ref(undefined);
const IsLicense = __ref(undefined);
const lastUpdatedLabel = __ref(undefined);
const todoOrders = __ref(undefined);
const alarms = __ref(undefined);
const todoCount = __ref(undefined);
const overdueCount = __ref(undefined);
const L = __ref(undefined);
const langList = __computed(() => __vuex.state["setting"]["langList"]);
const isMobile = __computed(() => __vuex.state["setting"]["isMobile"]);
const systemVersion = __computed(() => __vuex.state["setting"]["systemVersion"]);
const ProtectedID = __computed(() => __vuex.state["setting"]["ProtectedID"]);
const deviceCount = __computed(function () {
  return Number(__vm.SystemInfo.DeviceCount || 0);
});
const offlineCount = __computed(function () {
  return Number(__vm.SystemInfo.DeviceOffCount || 0);
});
const onlineCount = __computed(function () {
  return Math.max(__vm.deviceCount - __vm.offlineCount, 0);
});
const onlineRatePct = __computed(function () {
  return __vm.deviceCount ? (__vm.onlineCount / __vm.deviceCount * 100).toFixed(1) : 0;
});
const cpuPercent = __computed(function () {
  return parseFloat(__vm.SystemInfo.CpuInfo.UsedPercent[0]) || 0;
});
const memPercent = __computed(function () {
  return Number(__vm.SystemInfo.MemInfo.usedPercent) || 0;
});
const diskPercent = __computed(function () {
  return Number(__vm.SystemInfo.DiskInfo.usedPercent) || 0;
});
const kpiList = __computed(function () {
  var systemInfoValue = __vm.SystemInfo,
    selectedValue = __vm.systemVersion || "";
  return [{
    label: __vm.L.accessDevice,
    value: __vm.deviceCount,
    unit: __vm.L.online,
    icon: "appstore",
    footNum: String(systemInfoValue.AppCount || 0),
    footText: " 个应用",
    footTone: "ok"
  }, {
    label: __vm.L.onlineDevice,
    value: __vm.onlineCount,
    unit: __vm.L.online,
    icon: "laptop",
    footNum: __vm.onlineRatePct + "%",
    footText: " 在线率",
    footTone: "ok"
  }, {
    label: __vm.L.dataPoint,
    value: systemInfoValue.DataCount || 0,
    unit: "点",
    icon: "database",
    footNum: String(systemInfoValue.VideoCount || 0),
    footText: " 路视频",
    footTone: ""
  }, {
    label: __vm.L.todayAlarm,
    value: systemInfoValue.AlarmCount || 0,
    unit: "条",
    icon: "exclamation-circle",
    footNum: "▲",
    footText: " 实时告警",
    footTone: "down"
  }, {
    label: __vm.L.todoOrder,
    value: __vm.todoCount,
    unit: "单",
    icon: "tool",
    footNum: String(__vm.overdueCount),
    footText: " 单已超时",
    footTone: "down"
  }, {
    label: __vm.L.runDuration,
    value: (Number(systemInfoValue.HostInfo.uptime || 0) / 24).toFixed(0),
    unit: "天",
    icon: "clock-circle",
    footNum: selectedValue ? "版本 " + selectedValue : "",
    footText: "",
    footTone: ""
  }];
});
const quickList = __computed(function () {
  return [{
    name: __vm.L.videoDetection,
    desc: __vm.L.videoDetectionDesc,
    icon: "deployment-unit",
    key: "videoDetection"
  }, {
    name: __vm.L.report,
    desc: __vm.L.reportDesc,
    icon: "bar-chart",
    key: "report"
  }, {
    name: __vm.L.alarmCenter,
    desc: __vm.L.alarmDesc,
    icon: "alert",
    key: "alarm"
  }, {
    name: __vm.L.myOrder,
    desc: __vm.L.myOrderDesc,
    icon: "schedule",
    key: "myOrder"
  }];
});
function formatSiteTimeZone(fieldValue) {
  return dateTime.getCurrentTimezoneMoment(fieldValue, __getLocale());
}
function createPercentTooltipFormatter(entryValue) {
  var componentInstance = __vm;
  return function (lengthValue?: DynamicValue) {
    return lengthValue.length ? lengthValue[0].axisValue + "<br/>" + componentInstance.$t(entryValue) + ": " + lengthValue[0].value + "%" : "";
  };
}
function updateChartLocale() {
  __vm.optionTrend.series[0].name = __vm.$t("dashBoard.CPU");
  __vm.optionTrend.series[1].name = __vm.$t("dashBoard.MemoryShort");
  __vm.echartsViewTrend && __vm.echartsViewTrend.setOption(__vm.optionTrend, true);
}
function startClock() {
  var componentInstanceSecondary = __vm;
  __vm.stopClock();
  __vm.updateClock();
  __vm.clockTimer = setInterval(function () {
    return componentInstanceSecondary.updateClock();
  }, 1000);
}
function stopClock() {
  __vm.clockTimer && (clearInterval(__vm.clockTimer), __vm.clockTimer = null);
}
function updateClock() {
  __vm.nowLabel = dateTime.formatDateTime(Date.now(), "MM-DD HH:mm:ss");
}
function updateCpuChart(dataValue) {
  var numericValue = Number(parseFloat(dataValue).toFixed(2));
  __vm.cpuHistoryLabels.push(__vm.getCurrentTimeLabel());
  __vm.cpuHistoryValues.push(numericValue);
  __vm.cpuHistoryLabels.length > __vm.cpuHistoryLimit && (__vm.cpuHistoryLabels.shift(), __vm.cpuHistoryValues.shift());
}
function updateMemChart(optionValue) {
  var numericValueSecondary = Number(parseFloat(optionValue).toFixed(2));
  __vm.memHistoryLabels.push(__vm.getCurrentTimeLabel());
  __vm.memHistoryValues.push(numericValueSecondary);
  __vm.memHistoryLabels.length > __vm.memHistoryLimit && (__vm.memHistoryLabels.shift(), __vm.memHistoryValues.shift());
}
function updateTrend() {
  __vm.optionTrend.xAxis.data = toArray(__vm.cpuHistoryLabels);
  __vm.optionTrend.series[0].data = toArray(__vm.cpuHistoryValues);
  __vm.optionTrend.series[1].data = toArray(__vm.memHistoryValues);
  __vm.echartsViewTrend && __vm.echartsViewTrend.setOption(__vm.optionTrend, true);
}
function getCurrentTimeLabel() {
  return dateTime.formatDateTime(Date.now(), "HH:mm:ss");
}
function startAutoRefresh() {
  var componentInstanceTertiary = __vm;
  __vm.stopAutoRefresh();
  __vm.refreshTimer = setInterval(function () {
    componentInstanceTertiary.GetSystemAnalysis();
  }, 3000);
}
function stopAutoRefresh() {
  __vm.refreshTimer && (clearInterval(__vm.refreshTimer), __vm.refreshTimer = null);
}
function resizeCharts() {
  var componentInstanceQuaternary = __vm;
  __nextTick(function () {
    componentInstanceQuaternary.echartsViewOnline && componentInstanceQuaternary.echartsViewOnline.resize();
    componentInstanceQuaternary.echartsViewTrend && componentInstanceQuaternary.echartsViewTrend.resize();
  });
}
function GetSystemAnalysis(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var selectedValueSecondary = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
    componentInstanceQuinary = __vm;
  selectedValueSecondary && (componentInstanceQuinary.OptLoading = true);
  systemApi.getSystemAnalysis().then(function (response?: DynamicValue) {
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
}
function loadOrders() {
  var componentInstanceSenary = __vm;
  maintenanceApi.actiona.myWorkOrderList({
    keyword: "",
    status: ""
  }).then(function (responseSecondary?: DynamicValue) {
    var selectedValueTertiary = responseSecondary.data || {},
      selectedValueQuaternary = selectedValueTertiary.list || selectedValueTertiary.data || [],
      pendingRecord: Record<string, DynamicValue> = {
        pending: componentInstanceSenary.$t("maintenance.status.pending"),
        assigned: componentInstanceSenary.$t("maintenance.status.assigned"),
        in_progress: componentInstanceSenary.$t("maintenance.status.inProgress"),
        paused: componentInstanceSenary.$t("maintenance.status.paused"),
        closed: componentInstanceSenary.$t("maintenance.status.completed")
      },
      resultRecordSecondary: Record<string, DynamicValue> = {
        1: componentInstanceSenary.L.pri1,
        2: componentInstanceSenary.L.pri2,
        3: componentInstanceSenary.L.pri3
      };
    componentInstanceSenary.todoOrders = selectedValueQuaternary.filter(function (entryItem?: DynamicValue) {
      return "closed" !== entryItem.status;
    }).slice(0, 5).map(function (entryItemSecondary?: DynamicValue) {
      return {
        title: entryItemSecondary.title || "-",
        status: entryItemSecondary.status || "pending",
        statusText: pendingRecord[entryItemSecondary.status] || entryItemSecondary.status || "-",
        device: entryItemSecondary.device_name || "",
        priorityText: resultRecordSecondary[entryItemSecondary.priority] || ""
      };
    });
  }).catch(function () {});
}
function loadAlarms() {
  var componentInstanceSeptenary = __vm;
  alarmApi.getCurrentAlarmList({
    deviceList: [],
    dataList: []
  }).then(function (responseTertiary?: DynamicValue) {
    if (responseTertiary.data.code === 0 && Array.isArray(responseTertiary.data.list)) {
      var resultRecordTertiary: Record<string, DynamicValue> = {
        0: componentInstanceSeptenary.L.lv0,
        1: componentInstanceSeptenary.L.lv1,
        2: componentInstanceSeptenary.L.lv2,
        3: componentInstanceSeptenary.L.lv3,
        4: componentInstanceSeptenary.L.lv4
      };
      componentInstanceSeptenary.alarms = responseTertiary.data.list.slice(0, 5).map(function (entryItemTertiary?: DynamicValue) {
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
}
function loadTodo() {
  var componentInstanceOctonary = __vm;
  maintenanceApi.actiona.stats().then(function (responseQuaternary?: DynamicValue) {
    var selectedValueQuinary = responseQuaternary.data || {},
      selectedValueSenary = selectedValueQuinary.data && !Array.isArray(selectedValueQuinary.data) ? selectedValueQuinary.data : selectedValueQuinary;
    componentInstanceOctonary.todoCount = Number(selectedValueSenary.open_orders || 0);
    componentInstanceOctonary.overdueCount = Number(selectedValueSenary.overdue_plans || 0);
  }).catch(function () {});
}
function initMap() {
  var componentInstanceNonary = __vm;
  __vm.echartsViewOnline && (__vm.echartsViewOnline.dispose(), __vm.echartsViewOnline = null);
  __vm.echartsViewTrend && (__vm.echartsViewTrend.dispose(), __vm.echartsViewTrend = null);
  var onlineDonutValue = __vm.$refs.onlineDonut,
    trendChartValue = __vm.$refs.trendChart;
  onlineDonutValue && (__vm.echartsViewOnline = echarts.init(onlineDonutValue, null), __vm.optionOnlineDonut.series[0].data[0] = Number(__vm.onlineRatePct), __vm.echartsViewOnline.setOption(__vm.optionOnlineDonut, true));
  trendChartValue && (__vm.echartsViewTrend = echarts.init(trendChartValue, null), __vm.updateChartLocale(), __vm.updateTrend(), __vm.echartsViewTrend.setOption(__vm.optionTrend, true));
  __vm.resizeCharts();
  setTimeout(function () {
    return componentInstanceNonary.resizeCharts();
  }, 100);
}
function GetSystemParams() {
  var componentInstanceDenary = __vm;
  systemApi.getSystemParams().then(function (responseQuinary?: DynamicValue) {
    componentInstanceDenary.$store.state.setting.IsOEM = responseQuinary.data.list.IsOEM;
    componentInstanceDenary.IsLicense = componentInstanceDenary.$store.state.setting.IsOEM;
    componentInstanceDenary.IsLicense || localValue.set("www.ismctl.com", componentInstanceDenary.$t("previewWatermark.trial"));
  }).catch(function () {});
}
function goAlarm() {
  __vm.$router.push("/Real-timeAlarm");
}
function goMyOrder() {
  __vm.$router.push("/MaintenanceMyWorkOrder");
}
function goProjectMgr() {
  __vm.$router.push("/Project");
}
function goQuick(recordItem) {
  "videoDetection" === recordItem.key ? __vm.$router.push("/VideoManager/videoAnalysis") : "report" === recordItem.key ? __vm.$router.push("/Reporting") : "alarm" === recordItem.key ? __vm.goAlarm() : "myOrder" === recordItem.key && __vm.$router.push("/MaintenanceMyWorkOrder");
}
function refreshDashboard() {
  var componentInstanceAuxiliary = __vm;
  __vm.loadAlarms();
  __vm.loadTodo();
  __nextTick(function () {
    componentInstanceAuxiliary.initMap();
    componentInstanceAuxiliary.GetSystemAnalysis(true);
    componentInstanceAuxiliary.startAutoRefresh();
  });
  __vm.loadOrders();
}
const __state: Record<string, DynamicValue> = {
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get OptLoading() {return OptLoading.value;},
  set OptLoading(v: DynamicValue) {OptLoading.value = v;},
  get echartsViewOnline() {return echartsViewOnline.value;},
  set echartsViewOnline(v: DynamicValue) {echartsViewOnline.value = v;},
  get echartsViewTrend() {return echartsViewTrend.value;},
  set echartsViewTrend(v: DynamicValue) {echartsViewTrend.value = v;},
  get refreshTimer() {return refreshTimer.value;},
  set refreshTimer(v: DynamicValue) {refreshTimer.value = v;},
  get clockTimer() {return clockTimer.value;},
  set clockTimer(v: DynamicValue) {clockTimer.value = v;},
  get nowLabel() {return nowLabel.value;},
  set nowLabel(v: DynamicValue) {nowLabel.value = v;},
  get runtimeOpen() {return runtimeOpen.value;},
  set runtimeOpen(v: DynamicValue) {runtimeOpen.value = v;},
  get cpuHistoryLimit() {return cpuHistoryLimit.value;},
  set cpuHistoryLimit(v: DynamicValue) {cpuHistoryLimit.value = v;},
  get cpuHistoryLabels() {return cpuHistoryLabels.value;},
  set cpuHistoryLabels(v: DynamicValue) {cpuHistoryLabels.value = v;},
  get cpuHistoryValues() {return cpuHistoryValues.value;},
  set cpuHistoryValues(v: DynamicValue) {cpuHistoryValues.value = v;},
  get memHistoryLimit() {return memHistoryLimit.value;},
  set memHistoryLimit(v: DynamicValue) {memHistoryLimit.value = v;},
  get memHistoryLabels() {return memHistoryLabels.value;},
  set memHistoryLabels(v: DynamicValue) {memHistoryLabels.value = v;},
  get memHistoryValues() {return memHistoryValues.value;},
  set memHistoryValues(v: DynamicValue) {memHistoryValues.value = v;},
  get optionOnlineDonut() {return optionOnlineDonut.value;},
  set optionOnlineDonut(v: DynamicValue) {optionOnlineDonut.value = v;},
  get optionTrend() {return optionTrend.value;},
  set optionTrend(v: DynamicValue) {optionTrend.value = v;},
  get SystemInfo() {return SystemInfo.value;},
  set SystemInfo(v: DynamicValue) {SystemInfo.value = v;},
  get IsLicense() {return IsLicense.value;},
  set IsLicense(v: DynamicValue) {IsLicense.value = v;},
  get lastUpdatedLabel() {return lastUpdatedLabel.value;},
  set lastUpdatedLabel(v: DynamicValue) {lastUpdatedLabel.value = v;},
  get todoOrders() {return todoOrders.value;},
  set todoOrders(v: DynamicValue) {todoOrders.value = v;},
  get alarms() {return alarms.value;},
  set alarms(v: DynamicValue) {alarms.value = v;},
  get todoCount() {return todoCount.value;},
  set todoCount(v: DynamicValue) {todoCount.value = v;},
  get overdueCount() {return overdueCount.value;},
  set overdueCount(v: DynamicValue) {overdueCount.value = v;},
  get L() {return L.value;},
  set L(v: DynamicValue) {L.value = v;},
  get langList() {return langList.value;},
  get isMobile() {return isMobile.value;},
  get systemVersion() {return systemVersion.value;},
  get ProtectedID() {return ProtectedID.value;},
  get deviceCount() {return deviceCount.value;},
  get offlineCount() {return offlineCount.value;},
  get onlineCount() {return onlineCount.value;},
  get onlineRatePct() {return onlineRatePct.value;},
  get cpuPercent() {return cpuPercent.value;},
  get memPercent() {return memPercent.value;},
  get diskPercent() {return diskPercent.value;},
  get kpiList() {return kpiList.value;},
  get quickList() {return quickList.value;},
  formatSiteTimeZone: formatSiteTimeZone,
  createPercentTooltipFormatter: createPercentTooltipFormatter,
  updateChartLocale: updateChartLocale,
  startClock: startClock,
  stopClock: stopClock,
  updateClock: updateClock,
  updateCpuChart: updateCpuChart,
  updateMemChart: updateMemChart,
  updateTrend: updateTrend,
  getCurrentTimeLabel: getCurrentTimeLabel,
  startAutoRefresh: startAutoRefresh,
  stopAutoRefresh: stopAutoRefresh,
  resizeCharts: resizeCharts,
  GetSystemAnalysis: GetSystemAnalysis,
  loadOrders: loadOrders,
  loadAlarms: loadAlarms,
  loadTodo: loadTodo,
  initMap: initMap,
  GetSystemParams: GetSystemParams,
  goAlarm: goAlarm,
  goMyOrder: goMyOrder,
  goProjectMgr: goProjectMgr,
  goQuick: goQuick,
  refreshDashboard: refreshDashboard
};
const __refsList: Record<string, DynamicValue> = { "onlineDonut": __ref_onlineDonut, "trendChart": __ref_trendChart };
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const __vm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
loading.value = true;
OptLoading.value = true;
echartsViewOnline.value = null;
echartsViewTrend.value = null;
refreshTimer.value = null;
clockTimer.value = null;
nowLabel.value = "--";
runtimeOpen.value = false;
cpuHistoryLimit.value = 20;
cpuHistoryLabels.value = [];
cpuHistoryValues.value = [];
memHistoryLimit.value = 20;
memHistoryLabels.value = [];
memHistoryValues.value = [];
optionOnlineDonut.value = {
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
};
optionTrend.value = {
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
};
SystemInfo.value = {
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
};
IsLicense.value = true;
lastUpdatedLabel.value = "--";
todoOrders.value = [];
alarms.value = [];
todoCount.value = 0;
overdueCount.value = 0;
L.value = {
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
};
__watch(() => __locale.value, function (newValue: DynamicValue, oldValue: DynamicValue) {
  __vm.updateChartLocale();
});
__onMounted(function () {
  __vm.startClock();
  __vm.refreshDashboard();
});
__onActivated(function () {
  __vm._hasBeenActivated && (__vm.startClock(), __vm.refreshDashboard());
  __vm._hasBeenActivated = true;
});
__onBeforeUnmount(function () {
  __vm.stopAutoRefresh();
  __vm.stopClock();
  __vm.echartsViewOnline && (__vm.echartsViewOnline.dispose(), __vm.echartsViewOnline = null);
  __vm.echartsViewTrend && (__vm.echartsViewTrend.dispose(), __vm.echartsViewTrend = null);
});
__onDeactivated(function () {
  __vm.stopAutoRefresh();
  __vm.stopClock();
});
(() => {
  __vm.GetSystemParams();
})();
defineExpose(__vm);</script>
<style src="@/styles/views/ops/Dashboard.css"></style>
