<template>
  <div class="ds-page view-dashboard" id="WaterMarkShow">
    <a-spin :spinning="OptLoading" size="large" :tip="$t('dashBoard.loading')">
      <div class="ds-inner">
        <header class="ds-head">
          <div class="ds-head-main">
            <h1 class="ds-title">{{ $t("dashBoard.title") }}</h1>
            <p class="ds-subtitle">{{ $t("dashBoard.subtitle") }}</p>
          </div>
          <div class="ds-head-side">
            <span class="ds-updated">{{ $t("dashBoard.updated") }} {{ lastUpdatedLabel }}</span>
            <span class="ds-status"><i class="ds-dot"></i>{{ $t("dashBoard.live") }} </span>
          </div>
        </header>

        <section class="ds-section ds-cockpit">
          <div class="ds-grid">
            <div class="ds-card">
              <div class="ds-card-h">
                <b>{{ $t("dashboard.cockpit.workOrders") }}</b>
                <a class="ds-link" @click="openCockpitLink('/Maintenance/MaintenanceWorkOrder')">{{ $t("dashboard.cockpit.viewAll") }}</a>
              </div>
              <div class="ds-card-b">
                <div v-if="cockpitWorkOrders.length" class="ds-plist">
                  <div v-for="(item, index) in cockpitWorkOrders" :key="item.uuid || item.ID || index" class="ds-pi" @click="openCockpitLink('/Maintenance/MaintenanceWorkOrder')">
                    <span class="ds-pi-ic" :class="'pi-' + ((index % 3) + 1)"><AppIcon name="tool" /></span>
                    <div class="ds-pi-main">
                      <div class="ds-pi-t">
                        <b>{{ item.title || item.order_no || item.uuid || '-' }}</b>
                        <span :class="'st-' + (item.status || 'pending')">{{ orderStatusLabel(item.status) }}</span>
                      </div>
                      <div class="ds-pi-sub">{{ item.device_name || item.device_uuid || '-' }} · {{ item.created_at || item.created_time || '-' }}</div>
                    </div>
                  </div>
                </div>
                <div v-else class="ds-empty">{{ $t("dashboard.cockpit.noWorkOrder") }}</div>
              </div>
            </div>

            <div class="ds-card">
              <div class="ds-card-h">
                <b>{{ $t("dashboard.cockpit.alarms") }}</b>
                <a class="ds-link" @click="openCockpitLink('/RealTimeAlarm')">{{ $t("dashboard.cockpit.viewAll") }}</a>
              </div>
              <div class="ds-card-b">
                <div v-if="cockpitAlarms.length" class="ds-alist">
                  <div v-for="(item, index) in cockpitAlarms" :key="item.uuid || item.ID || index" class="ds-arow" @click="openCockpitLink('/RealTimeAlarm')">
                    <span class="ds-lv" :class="'lv' + (item.AlarmLevel || 0)">{{ alarmLevelLabel(item.AlarmLevel) }}</span>
                    <div class="ds-a-main">
                      <b>{{ alarmTitle(item) }}</b>
                      <span> · {{ item.DeviceName || '-' }}</span>
                      <div class="ds-a-dev">{{ item.DataName || item.AlarmMessage || '-' }}</div>
                    </div>
                    <span class="ds-a-time">{{ item.HappenTime || '-' }}</span>
                  </div>
                </div>
                <div v-else class="ds-empty">{{ $t("dashboard.cockpit.noAlarm") }}</div>
              </div>
            </div>

            <div class="ds-card">
              <div class="ds-card-h">
                <b>{{ $t("dashboard.cockpit.quick") }}</b>
                <span>{{ $t("dashboard.cockpit.shortcut") }}</span>
              </div>
              <div class="ds-card-b">
                <div class="ds-quick">
                  <div class="ds-qi" @click="openCockpitLink('/Device/DeviceList')">
                    <span class="ds-qi-ic"><AppIcon name="laptop" /></span>
                    <b>{{ $t("dashboard.cockpit.deviceManage") }}</b>
                    <span>{{ cockpitDeviceStats.total }} {{ $t("dashBoard.CountUnit") }}</span>
                  </div>
                  <div class="ds-qi" @click="openCockpitLink('/RealTimeAlarm')">
                    <span class="ds-qi-ic qi-3"><AppIcon name="exclamation-circle" /></span>
                    <b>{{ $t("dashboard.cockpit.realtimeAlarm") }}</b>
                    <span>{{ cockpitAlarms.length }} {{ $t("dashBoard.CountUnit") }}</span>
                  </div>
                  <div class="ds-qi" @click="openCockpitLink('/Maintenance/MaintenanceRepair')">
                    <span class="ds-qi-ic qi-1"><AppIcon name="tool" /></span>
                    <b>{{ $t("dashboard.cockpit.repair") }}</b>
                    <span>{{ cockpitStats[0].value + cockpitStats[1].value }} {{ $t("dashBoard.CountUnit") }}</span>
                  </div>
                  <div class="ds-qi" @click="openCockpitLink('/DataHistory')">
                    <span class="ds-qi-ic qi-2"><AppIcon name="database" /></span>
                    <b>{{ $t("dashboard.cockpit.history") }}</b>
                    <span>{{ cockpitDeviceStats.online }}/{{ cockpitDeviceStats.total }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="ds-grid2">
            <div class="ds-card">
              <div class="ds-card-h">
                <b>{{ $t("dashboard.cockpit.deviceRatio") }}</b>
                <span>{{ cockpitDeviceStats.online }} / {{ cockpitDeviceStats.total }}</span>
              </div>
              <div class="ds-dev-lg">
                <div><b class="lg-dot"></b><span>{{ $t("dashboard.cockpit.online") }}</span><em>{{ cockpitDeviceStats.online }}</em></div>
                <div><b class="lg-dot off"></b><span>{{ $t("dashboard.cockpit.offline") }}</span><em>{{ cockpitDeviceStats.offline }}</em></div>
              </div>
              <div class="ds-res">
                <div class="ds-res-row">
                  <span>{{ $t("dashboard.cockpit.online") }} {{ $t("dashboard.cockpit.ratio") }}</span>
                  <div class="ds-res-bar"><i class="g" :style="{ width: (cockpitDeviceStats.total ? (cockpitDeviceStats.online / cockpitDeviceStats.total) * 100 : 0) + '%' }"></i></div>
                  <b>{{ cockpitDeviceStats.total ? Math.round((cockpitDeviceStats.online / cockpitDeviceStats.total) * 100) : 0 }}%</b>
                </div>
                <div class="ds-res-row">
                  <span>{{ $t("dashboard.cockpit.offline") }} {{ $t("dashboard.cockpit.ratio") }}</span>
                  <div class="ds-res-bar"><i class="o" :style="{ width: (cockpitDeviceStats.total ? (cockpitDeviceStats.offline / cockpitDeviceStats.total) * 100 : 0) + '%' }"></i></div>
                  <b>{{ cockpitDeviceStats.total ? Math.round((cockpitDeviceStats.offline / cockpitDeviceStats.total) * 100) : 0 }}%</b>
                </div>
              </div>
            </div>

            <div class="ds-card">
              <div class="ds-card-h">
                <b>{{ $t("dashboard.cockpit.trend") }}</b>
                <span>{{ $t("dashboard.cockpit.last30min") }}</span>
              </div>
              <div class="ds-card-b">
                <div class="ds-lg2">
                  <span><i class="lg-dot"></i>{{ $t("dashBoard.CPU") }}</span>
                  <span><i class="lg-dot off"></i>{{ $t("dashBoard.Memory") }}</span>
                </div>
                <div class="ds-chart-wrap">
                  <div ref="memCharts" class="ds-trend"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="ds-section">
          <div class="ds-section-head">
            <span class="ds-section-title">{{ $t("dashBoard.overview") }}</span>
            <span class="ds-section-hint">{{ SystemInfo.HostInfo.hostname }}</span>
          </div>
          <div class="ds-kpis">
            <div v-for="(item, index) in metricsList" :key="index" class="ds-kpi">
              <div class="ds-kpi-head">
                <span class="ds-kpi-label">{{ $t(item.i18nKey) }}</span>
                <AppIcon class="ds-kpi-icon" :type="item.icon" />
              </div>
              <div class="ds-kpi-value" :class="{ 'is-alert': item.type === 'danger' && Number(SystemInfo[item.dataKey]) > 0 }">
                {{ SystemInfo[item.dataKey] }}<i>{{ $t(item.unitI18nKey) }}</i>
              </div>
            </div>
          </div>
        </section>

        <section class="ds-section">
          <div class="ds-section-head">
            <span class="ds-section-title">{{ $t("dashBoard.resources") }}</span>
            <span class="ds-section-hint">{{ SystemInfo.HostInfo.platform }}</span>
          </div>
          <div class="ds-resources">
            <div class="ds-card">
              <div class="ds-card-head">
                <span class="ds-card-title">{{ $t("dashBoard.CPU") }}</span>
                <span class="ds-tag">{{ SystemInfo.CpuInfo.UsedPercent[0] }}%</span>
              </div>
              <div ref="cpuCharts" class="ds-chart"></div>
              <div class="ds-meta">
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.CUPCount") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.CpuInfo.Number }}</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.CUPKernelCount") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.CpuInfo.Cores }}</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.LA5") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.CpuInfo.Load.load5 }} %</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.LA15") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.CpuInfo.Load.load15 }} %</span>
                </div>
              </div>
            </div>

            <div class="ds-card">
              <div class="ds-card-head">
                <span class="ds-card-title">{{ $t("dashBoard.Disk") }}</span>
                <span class="ds-tag">{{ SystemInfo.DiskInfo.used }} / {{ SystemInfo.DiskInfo.total }} GB</span>
              </div>
              <div ref="viewDisk" class="ds-chart ds-chart-donut"></div>
              <div class="ds-meta">
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.DiskCap") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.DiskInfo.total }} GB</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.UsedDisk") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.DiskInfo.used }} GB</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.MemRem") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.DiskInfo.free }} GB</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.UsedDiskPro") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.DiskInfo.usedPercent }} %</span>
                </div>
              </div>
            </div>

            <div class="ds-card">
              <div class="ds-card-head">
                <span class="ds-card-title">{{ $t("dashBoard.Memory") }}</span>
                <span class="ds-tag">{{ SystemInfo.MemInfo.usedPercent }}%</span>
              </div>
              <div ref="memCharts" class="ds-chart"></div>
              <div class="ds-meta">
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.MemCap") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.MemInfo.total }} GB</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.UsedMem") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.MemInfo.used }} GB</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.MemRem") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.MemInfo.free }} GB</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.ProgramUsed") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.MemInfo.goUsed }} MB</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="ds-section">
          <div class="ds-card ds-runtime">
            <div class="ds-card-head">
              <span class="ds-card-title">{{ $t("dashBoard.RuntimeInfo") }}</span>
              <span class="ds-tag ds-tag-plain">{{ systemVersion }}</span>
            </div>
            <div class="ds-runtime-grid">
              <div class="ds-meta ds-runtime-col">
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.system") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.HostInfo.platform }}</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.BootTime") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.HostInfo.bootTime }}</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.RunTime") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.HostInfo.uptime }} {{ $t("dashBoard.HourUnit") }}</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.TimeZone") }}</span>
                  <span class="ds-meta-value">{{ formatSiteTimeZone(SystemInfo.TimeZone) }}</span>
                </div>
              </div>
              <div class="ds-meta ds-runtime-col">
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.systemType") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.HostInfo.kernelArch }}</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.ProCount") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.HostInfo.procs }}</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.MacID") }}</span>
                  <span class="ds-meta-value">{{ ProtectedID }}</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("SystemUpgrade.Version") }}</span>
                  <span class="ds-meta-value">{{ systemVersion }}</span>
                </div>
              </div>
              <div class="ds-meta ds-runtime-col">
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.Goroutine") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.Goroutine }}</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.netRecvied") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.NetWork.Receive }} MB</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.netSend") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.NetWork.Sent }} MB</span>
                </div>
                <div class="ds-meta-row">
                  <span class="ds-meta-label">{{ $t("dashBoard.ProgramUsed") }}</span>
                  <span class="ds-meta-value">{{ SystemInfo.MemInfo.goUsed }} MB</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </a-spin>
    <div v-if="!IsLicense" class="wm-container" aria-hidden="true">
      <div class="wm-text">www.fcxweb.com</div>
      <div class="wm-text">{{ $t("previewWatermark.trial") }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useOpsDashboardLogic } from "@/features/ops/dashboard/DashboardLogic";

defineOptions({ name: "Analysis" });

const __emitDecl = defineEmits([]);
const {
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
  orderStatusLabel,
  alarmLevelLabel,
  alarmTitle,
  openCockpitLink,
  state
} = useOpsDashboardLogic(__emitDecl);

defineExpose(state);
</script>

<style src="@/styles/views/ops/Dashboard.css"></style>
