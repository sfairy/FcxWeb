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
  __state
} = useOpsDashboardLogic(__emitDecl);

defineExpose(__state);
</script>

<style src="@/styles/views/ops/Dashboard.css"></style>
