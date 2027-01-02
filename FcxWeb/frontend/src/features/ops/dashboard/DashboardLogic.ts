/* eslint-disable */
// Frontend logic for frontend/src/views/ops/Dashboard.vue (aligned with demo chunk-15affcd2).
import {
  ref,
  shallowRef,
  computed,
  watch,
  onMounted,
  onActivated,
  onDeactivated,
  onBeforeUnmount,
  nextTick
} from "vue";
import * as echarts from "echarts";
import type { EChartsType } from "echarts";
import * as systemApi from "@/api/services/SystemApi";
import * as alarmApi from "@/api/services/AlarmApi";
import * as maintenanceApi from "@/api/services/MaintenanceApi";
import { useRouter } from "vue-router";
import { useI18nLocale } from "@/composables/useI18nLocale";
import { useSettingStore } from "@/stores/setting";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import * as dateUtils from "@/utils/date";

function extractList(response: Value): Value {
  if (!response) return {};
  if (response.list && typeof response.list === "object") return response.list;
  if (response.data) {
    if (response.data.list && typeof response.data.list === "object") return response.data.list;
    if (typeof response.data === "object") return response.data;
  }
  return {};
}

function createDefaultSystemInfo(): Value {
  return {
    CpuInfo: {
      Number: 0,
      Cores: 0,
      UsedPercent: ["00.00"],
      Load: { load1: 0, load5: 0, load15: 0 }
    },
    DiskInfo: { total: 40, free: 20, used: 10, usedPercent: 0 },
    MemInfo: { available: 0, free: 0, goUsed: 0, total: 0, used: 0, usedPercent: 0 },
    HostInfo: {
      hostname: "",
      uptime: 0,
      bootTime: "",
      procs: 0,
      os: "",
      platform: "",
      platformFamily: "",
      platformVersion: "",
      kernelVersion: "",
      kernelArch: "",
      virtualizationSystem: "",
      virtualizationRole: "",
      hostId: ""
    },
    NetWork: { Receive: 0, Sent: 0 },
    TimeZone: "Asia/Shanghai",
    Goroutine: 0,
    AppCount: 0,
    DeviceCount: 0,
    DeviceOffCount: 0,
    AlarmCount: 0,
    DataCount: 0,
    VideoCount: 0,
    BootTime: 0
  };
}

function num(value: Value, fallback: DynamicValue = 0): number {
  const parsed: DynamicValue = parseFloat(String(value));
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function useOpsDashboardLogic(__emitDecl?: Value) {
  const { t: __t, locale: __locale } = useI18nLocale();
  const settingStore: DynamicValue = useSettingStore();
  const router = useRouter();

  const cockpitWorkOrders: DynamicValue = ref<Value[]>([]);
  const cockpitAlarms: DynamicValue = ref<Value[]>([]);
  const cockpitDeviceStats: DynamicValue = ref({ online: 0, offline: 0, total: 0 });
  const cockpitTrend: DynamicValue = ref<Value[]>([]);
  const cockpitLoading: DynamicValue = ref(false);

  const cockpitStats: DynamicValue = computed(() => {
    const orders = cockpitWorkOrders.value || [];
    const activeOrders = orders.filter((item: Value) => !["closed", "completed", "done"].includes(String(item.status || "")));
    return [
      { key: "pending", value: activeOrders.filter((item: Value) => ["pending", "assigned"].includes(String(item.status || ""))).length, tone: "warn" },
      { key: "processing", value: activeOrders.filter((item: Value) => String(item.status || "") === "in_progress").length, tone: "info" },
      { key: "alarms", value: cockpitAlarms.value.length, tone: "danger" },
      { key: "devices", value: Number(cockpitDeviceStats.value.online || 0), tone: "ok" }
    ];
  });

  function orderStatusLabel(status: DynamicValue): string {
    const value = String(status || "pending");
    const keyMap: Record<string, string> = {
      pending: "maintenance.status.pending",
      assigned: "maintenance.status.assigned",
      in_progress: "maintenance.status.inProgress",
      paused: "maintenance.status.paused",
      closed: "maintenance.status.completed",
      completed: "maintenance.status.completed"
    };
    const translated = (__t as Value)(keyMap[value] || keyMap.pending);
    return String(translated);
  }

  function alarmLevelLabel(level: DynamicValue): string {
    const numeric = Number(level || 0);
    const key = numeric >= 4 ? "dataModel.alarm.Deadly" : numeric === 3 ? "dataModel.alarm.Urgency" : numeric === 2 ? "dataModel.alarm.Importance" : numeric === 1 ? "dataModel.alarm.Minor" : "dataModel.alarm.Tips";
    return String((__t as Value)(key));
  }

  function alarmTitle(record: Value): string {
    const raw = record?.AlarmName || record?.AlarmMessage || "-";
    const translated = (__t as Value)(raw);
    return translated === raw ? String(raw) : String(translated);
  }

  function openCockpitLink(path: string, query?: DynamicValue) {
    void router.push({ path, query: query || {} });
  }

  function loadCockpit() {
    cockpitLoading.value = true;
    Promise.all([
      maintenanceApi.actiona.workOrderList({ page: 1, page_size: 8 }).then((response: Value) => {
        const list = response?.data?.list?.list || response?.data?.list || response?.list?.list || response?.list || [];
        cockpitWorkOrders.value = Array.isArray(list) ? list.slice(0, 8) : [];
      }).catch(() => { cockpitWorkOrders.value = []; }),
      alarmApi.getCurrentAlarmList({ deviceList: [], dataList: [] }).then((response: Value) => {
        const list = response?.data?.list || response?.list || [];
        cockpitAlarms.value = Array.isArray(list) ? list.slice(0, 6) : [];
      }).catch(() => { cockpitAlarms.value = []; })
    ]).finally(() => { cockpitLoading.value = false; });
  }

  const cpuCharts: DynamicValue = ref(null);
  const memCharts: DynamicValue = ref(null);
  const viewDisk: DynamicValue = ref(null);
  const OptLoading: DynamicValue = ref(true);
  const echartsView: DynamicValue = shallowRef<EChartsType | null>(null);
  const echartsViewMem: DynamicValue = shallowRef<EChartsType | null>(null);
  const echartsViewDisk: DynamicValue = shallowRef<EChartsType | null>(null);
  const refreshTimer: DynamicValue = ref<number | null>(null);
  const cpuHistoryLimit: DynamicValue = 20;
  const cpuHistoryLabels: DynamicValue = ref<string[]>([]);
  const cpuHistoryValues: DynamicValue = ref<number[]>([]);
  const memHistoryLimit: DynamicValue = 20;
  const memHistoryLabels: DynamicValue = ref<string[]>([]);
  const memHistoryValues: DynamicValue = ref<number[]>([]);
  const SystemInfo: DynamicValue = ref(createDefaultSystemInfo());
  const IsLicense: DynamicValue = ref(Boolean(settingStore.IsLicense));
  const lastUpdatedLabel: DynamicValue = ref("--");

  const systemVersion: DynamicValue = computed(() => settingStore.systemVersion || "");
  const ProtectedID: DynamicValue = computed(() => settingStore.ProtectedID || "--");

  const metricsList: DynamicValue = [
    { type: "info", i18nKey: "dashboard.APPCount", dataKey: "AppCount", unitI18nKey: "dashBoard.CountUnit", icon: "appstore" },
    { type: "info", i18nKey: "dashboard.DeviceCount", dataKey: "DeviceCount", unitI18nKey: "dashBoard.CountUnit", icon: "laptop" },
    { type: "danger", i18nKey: "dashboard.DeviceOfflineCount", dataKey: "DeviceOffCount", unitI18nKey: "dashBoard.CountUnit", icon: "wifi-off" },
    { type: "danger", i18nKey: "dashboard.alarmCount", dataKey: "AlarmCount", unitI18nKey: "dashBoard.CountUnit", icon: "exclamation-circle" },
    { type: "success", i18nKey: "dashboard.DeviceDataCount", dataKey: "DataCount", unitI18nKey: "dashBoard.CountUnit", icon: "database" },
    { type: "success", i18nKey: "dashboard.VideoCount", dataKey: "VideoCount", unitI18nKey: "dashBoard.CountUnit", icon: "play-circle" }
  ];

  function currentT(key: string): string {
    const translated: DynamicValue = (__t as Value)(key);
    return translated === key ? key : translated;
  }

  const optionCpu: Value = {
    animation: false,
    grid: { top: 18, left: 8, right: 8, bottom: 10, containLabel: true },
    tooltip: {
      trigger: "axis",
      formatter: (params: Value[]) =>
        params.length ? params[0].axisValue + "<br/>" + currentT("dashBoard.CPU") + ": " + params[0].value + "%" : ""
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: [],
      axisLine: { lineStyle: { color: "#eef1f3" } },
      axisLabel: { color: "rgba(0,0,0,0.3)", fontSize: 10 }
    },
    yAxis: {
      type: "value",
      min: 0,
      max: 100,
      splitNumber: 4,
      axisLabel: { color: "rgba(0,0,0,0.3)", fontSize: 10, formatter: "{value}%" },
      splitLine: { lineStyle: { color: "#f4f6f8" } }
    },
    series: [
      {
        name: "CPU",
        type: "line",
        smooth: true,
        symbol: "none",
        data: [],
        lineStyle: { width: 2, color: "#13c2c2" },
        areaStyle: { color: "rgba(19, 194, 194, 0.12)" }
      }
    ]
  };

  const optionDisk: Value = {
    title: [
      {
        text: "00%",
        x: "center",
        top: "40%",
        left: "50%",
        textStyle: {
          fontSize: 26,
          color: "rgba(0, 0, 0, 0.85)",
          fontFamily: "DINAlternate-Bold, DINAlternate",
          fontWeight: "600"
        },
        textAlign: "center"
      }
    ],
    backgroundColor: "",
    polar: { radius: ["88%", "72%"], center: ["50%", "50%"] },
    angleAxis: { max: 100, show: false },
    radiusAxis: {
      type: "category",
      show: true,
      axisLabel: { show: false },
      axisLine: { show: false },
      axisTick: { show: false }
    },
    series: [
      {
        type: "bar",
        roundCap: true,
        barWidth: 10,
        showBackground: true,
        backgroundStyle: { color: "#eef1f3" },
        data: [0],
        coordinateSystem: "polar",
        itemStyle: { color: "#13c2c2" }
      }
    ]
  };

  const optionMem: Value = {
    animation: false,
    grid: { top: 18, left: 8, right: 8, bottom: 10, containLabel: true },
    tooltip: {
      trigger: "axis",
      formatter: (params: Value[]) =>
        params.length ? params[0].axisValue + "<br/>" + currentT("dashBoard.MemoryShort") + ": " + params[0].value + "%" : ""
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: [],
      axisLine: { lineStyle: { color: "#eef1f3" } },
      axisLabel: { color: "rgba(0,0,0,0.3)", fontSize: 10 }
    },
    yAxis: {
      type: "value",
      min: 0,
      max: 100,
      splitNumber: 4,
      axisLabel: { color: "rgba(0,0,0,0.3)", fontSize: 10, formatter: "{value}%" },
      splitLine: { lineStyle: { color: "#f4f6f8" } }
    },
    series: [
      {
        name: "MEM",
        type: "line",
        smooth: true,
        symbol: "none",
        data: [],
        lineStyle: { width: 2, color: "#08979c" },
        areaStyle: { color: "rgba(8, 151, 156, 0.12)" }
      }
    ]
  };

  function formatSiteTimeZone(timeZone?: Value): string {
    const zone: DynamicValue = String(timeZone || "Asia/Shanghai");
    try {
      const locale: DynamicValue = String(__locale.value || "zh").startsWith("en") ? "en-US" : "zh-CN";
      const parts: DynamicValue = new Intl.DateTimeFormat(locale, { timeZone: zone, timeZoneName: "long" }).formatToParts(new Date());
      const zoneName: DynamicValue = parts.find((part?: DynamicValue) => part.type === "timeZoneName")?.value || zone;
      return `${zoneName} (${zone})`;
    } catch {
      return zone;
    }
  }

  function getCurrentTimeLabel(): string {
    return dateUtils.formatDateTime(Date.now(), "HH:mm:ss");
  }

  function updateCpuChart(value: Value) {
    const numeric: DynamicValue = Number(parseFloat(String(value)).toFixed(2));
    cpuHistoryLabels.value.push(getCurrentTimeLabel());
    cpuHistoryValues.value.push(numeric);
    if (cpuHistoryLabels.value.length > cpuHistoryLimit) {
      cpuHistoryLabels.value.shift();
      cpuHistoryValues.value.shift();
    }
    optionCpu.xAxis.data = [...cpuHistoryLabels.value];
    optionCpu.series[0].data = [...cpuHistoryValues.value];
    if (echartsView.value) echartsView.value.setOption(optionCpu, true);
  }

  function updateMemChart(value: Value) {
    const numeric: DynamicValue = Number(parseFloat(String(value)).toFixed(2));
    memHistoryLabels.value.push(getCurrentTimeLabel());
    memHistoryValues.value.push(numeric);
    if (memHistoryLabels.value.length > memHistoryLimit) {
      memHistoryLabels.value.shift();
      memHistoryValues.value.shift();
    }
    optionMem.xAxis.data = [...memHistoryLabels.value];
    optionMem.series[0].data = [...memHistoryValues.value];
    if (echartsViewMem.value) echartsViewMem.value.setOption(optionMem, true);
  }

  function updateChartLocale() {
    optionCpu.tooltip.formatter = (params: Value[]) =>
      params.length ? params[0].axisValue + "<br/>" + currentT("dashBoard.CPU") + ": " + params[0].value + "%" : "";
    optionCpu.series[0].name = currentT("dashBoard.CPU");
    optionMem.tooltip.formatter = (params: Value[]) =>
      params.length ? params[0].axisValue + "<br/>" + currentT("dashBoard.MemoryShort") + ": " + params[0].value + "%" : "";
    optionMem.series[0].name = currentT("dashBoard.MemoryShort");
    if (echartsView.value) echartsView.value.setOption(optionCpu, true);
    if (echartsViewMem.value) echartsViewMem.value.setOption(optionMem, true);
  }

  function startAutoRefresh() {
    stopAutoRefresh();
    refreshTimer.value = window.setInterval(() => GetSystemAnalysis(), 3000);
  }

  function stopAutoRefresh() {
    if (refreshTimer.value) {
      window.clearInterval(refreshTimer.value);
      refreshTimer.value = null;
    }
  }

  function resizeCharts() {
    nextTick(() => {
      echartsView.value?.resize();
      echartsViewMem.value?.resize();
      echartsViewDisk.value?.resize();
    });
  }

  function GetSystemParams() {
    return systemApi
      .getSystemParams()
      .then((response: Value) => {
        const payload: DynamicValue = extractList(response);
        const isOem: DynamicValue = payload.IsOEM;
        settingStore.IsOEM = isOem === undefined ? settingStore.IsOEM : Boolean(isOem);
        IsLicense.value = payload.IsLicense === undefined ? Boolean(settingStore.IsLicense) : Boolean(payload.IsLicense);
        settingStore.IsLicense = IsLicense.value;
        settingStore.IsAuthLimit = Boolean(payload.IsAuthLimit);
        settingStore.IsAuthTimeLimit = Boolean(payload.IsAuthTimeLimit);
        settingStore.AuthRemainingTimeDays = Number(payload.AuthRemainingTimeDays || 0);
        settingStore.AuthRemainingTimeHours = Number(payload.AuthRemainingTimeHours || 0);
        settingStore.AuthRemainingTimeMinutes = Number(payload.AuthRemainingTimeMinutes || 0);
        if (payload.ProtectedID) settingStore.ProtectedID = String(payload.ProtectedID);
      })
      .catch(() => {});
  }

  function GetSystemAnalysis(showLoading: DynamicValue = false) {
    if (showLoading) OptLoading.value = true;
    return systemApi
      .getSystemAnalysis()
      .then((response: Value) => {
        const raw: DynamicValue = extractList(response);
        const defaults: DynamicValue = createDefaultSystemInfo();
        const next: DynamicValue = Object.assign({}, defaults, raw);
        next.CpuInfo = Object.assign({}, defaults.CpuInfo, raw.CpuInfo || {});
        next.CpuInfo.Load = Object.assign({}, defaults.CpuInfo.Load, (raw.CpuInfo && raw.CpuInfo.Load) || {});
        next.CpuInfo.UsedPercent = Array.isArray(next.CpuInfo.UsedPercent) && next.CpuInfo.UsedPercent.length
          ? next.CpuInfo.UsedPercent
          : ["00.00"];
        next.DiskInfo = Object.assign({}, defaults.DiskInfo, raw.DiskInfo || {});
        next.MemInfo = Object.assign({}, defaults.MemInfo, raw.MemInfo || {});
        next.HostInfo = Object.assign({}, defaults.HostInfo, raw.HostInfo || {});
        next.NetWork = Object.assign({}, defaults.NetWork, raw.NetWork || {});

        next.CpuInfo.UsedPercent[0] = num(next.CpuInfo.UsedPercent[0]).toFixed(2);
        next.CpuInfo.Load.load1 = num(next.CpuInfo.Load.load1).toFixed(2);
        next.CpuInfo.Load.load5 = num(next.CpuInfo.Load.load5).toFixed(2);
        next.CpuInfo.Load.load15 = num(next.CpuInfo.Load.load15).toFixed(2);
        next.DiskInfo.total = (num(next.DiskInfo.total) / 1073741824).toFixed(0);
        next.DiskInfo.free = (num(next.DiskInfo.free) / 1073741824).toFixed(0);
        next.DiskInfo.used = (num(next.DiskInfo.used) / 1073741824).toFixed(0);
        next.DiskInfo.usedPercent = num(next.DiskInfo.usedPercent).toFixed(0);
        next.MemInfo.total = (num(next.MemInfo.total) / 1073741824).toFixed(0);
        next.MemInfo.used = (num(next.MemInfo.used) / 1073741824).toFixed(0);
        next.MemInfo.free = (num(next.MemInfo.free) / 1073741824).toFixed(0);
        next.MemInfo.goUsed = (num(next.MemInfo.goUsed) / 1048576).toFixed(0);
        next.MemInfo.usedPercent = num(next.MemInfo.usedPercent).toFixed(0);
        next.NetWork.Receive = (num(next.NetWork.Receive) / 1048576).toFixed(0);
        next.NetWork.Sent = (num(next.NetWork.Sent) / 1048576).toFixed(0);
        next.HostInfo.uptime = (parseInt(String(next.HostInfo.uptime || 0), 10) / 3600).toFixed(0);
        const rawBootTime: DynamicValue = Number(raw.BootTime ?? next.HostInfo.bootTime ?? 0);
        next.HostInfo.bootTime =
          rawBootTime > 0
            ? dateUtils.formatDateTime(rawBootTime > 1e12 ? rawBootTime : rawBootTime * 1000, "YYYY-MM-DD HH:mm:ss")
            : "--";

        SystemInfo.value = next;
        const totalDevices = num(next.DeviceCount);
        const offlineDevices = num(next.DeviceOffCount);
        cockpitDeviceStats.value = { online: Math.max(0, totalDevices - offlineDevices), offline: offlineDevices, total: totalDevices };
        updateCpuChart(next.CpuInfo.UsedPercent[0]);
        updateMemChart(next.MemInfo.usedPercent);
        lastUpdatedLabel.value = getCurrentTimeLabel();
        optionDisk.series[0].data[0] = Number(next.DiskInfo.usedPercent);
        optionDisk.title[0].text = next.DiskInfo.usedPercent + "%";
        if (echartsViewDisk.value) echartsViewDisk.value.setOption(optionDisk, true);
        resizeCharts();
      })
      .catch(() => {})
      .finally(() => {
        if (showLoading) OptLoading.value = false;
      });
  }

  function initMap() {
    if (echartsView.value) echartsView.value.dispose();
    if (echartsViewMem.value) echartsViewMem.value.dispose();
    if (echartsViewDisk.value) echartsViewDisk.value.dispose();
    echartsView.value = null;
    echartsViewMem.value = null;
    echartsViewDisk.value = null;
    if (cpuCharts.value) {
      echartsView.value = echarts.init(cpuCharts.value, null);
      updateChartLocale();
      echartsView.value.setOption(optionCpu, true);
    }
    if (memCharts.value) {
      echartsViewMem.value = echarts.init(memCharts.value, null);
      echartsViewMem.value.setOption(optionMem, true);
    }
    if (viewDisk.value) {
      echartsViewDisk.value = echarts.init(viewDisk.value, null);
      echartsViewDisk.value.setOption(optionDisk, true);
    }
    resizeCharts();
    setTimeout(() => resizeCharts(), 100);
  }

  function refreshDashboard() {
    nextTick(() => {
      initMap();
      GetSystemAnalysis(true);
      startAutoRefresh();
    });
  }

  function destroyCharts() {
    stopAutoRefresh();
    if (echartsView.value) {
      echartsView.value.dispose();
      echartsView.value = null;
    }
    if (echartsViewMem.value) {
      echartsViewMem.value.dispose();
      echartsViewMem.value = null;
    }
    if (echartsViewDisk.value) {
      echartsViewDisk.value.dispose();
      echartsViewDisk.value = null;
    }
  }

  watch(
    () => __locale.value,
    () => updateChartLocale()
  );

  onMounted(() => {
    GetSystemParams();
    loadCockpit();
    refreshDashboard();
  });
  onActivated(() => {
    refreshDashboard();
  });
  onDeactivated(() => stopAutoRefresh());
  onBeforeUnmount(() => destroyCharts());

  const state: Value = {
    OptLoading: computed(() => OptLoading.value),
    SystemInfo,
    IsLicense,
    lastUpdatedLabel,
    metricsList,
    systemVersion,
    ProtectedID,
    formatSiteTimeZone,
    cpuCharts,
    memCharts,
    viewDisk,
    cockpitWorkOrders,
    cockpitAlarms,
    cockpitDeviceStats,
    cockpitStats,
    cockpitLoading,
    loadCockpit,
    GetSystemAnalysis,
    GetSystemParams,
    refreshDashboard,
    stopAutoRefresh
  };

  return {
    __emitDecl,
    OptLoading,
    SystemInfo,
    IsLicense,
    lastUpdatedLabel,
    metricsList,
    systemVersion,
    ProtectedID,
    formatSiteTimeZone,
    cpuCharts,
    memCharts,
    viewDisk,
    cockpitWorkOrders,
    cockpitAlarms,
    cockpitDeviceStats,
    cockpitStats,
    cockpitLoading,
    orderStatusLabel,
    alarmLevelLabel,
    alarmTitle,
    openCockpitLink,
    loadCockpit,
    state
  };
}
