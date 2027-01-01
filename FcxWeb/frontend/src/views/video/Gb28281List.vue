<template>
  <a-card class="gb28281-list-page">
    <a-button :disabled="loading" type="default" @click="loadVideoList">{{ t("configComponent.video.VideoRefresh") }}</a-button>
    <div class="u-margin-top-5px">
      <a-table
        row-key="TableVideoIndex"
        :pagination="pagination"
        :columns="columns"
        :data-source="videoList"
        :loading="loading"
      >
        <template #headerCell="{ column }">
          <span>{{ column.title || t(column.slotName) }}</span>
        </template>
        <template #bodyCell="{ column, record, index }">
          <template v-if="column.key === 'TableVideoIndex'">{{ Number(index) + 1 }}</template>
          <template v-else-if="column.key === 'TableVideoName'">{{ record.Name }}</template>
          <template v-else-if="column.key === 'Manufacturer'">{{ record.Manufacturer }}</template>
          <template v-else-if="column.key === 'Model'">{{ record.Model }}</template>
          <template v-else-if="column.key === 'RegisterTime'">{{ record.RegisterTime }}</template>
          <template v-else-if="column.key === 'UpdateTime'">{{ record.UpdateTime }}</template>
          <template v-else-if="column.key === 'Opt'">
            <a class="u-cursor-pointer-color-13c2c2-1" @click="openPlayer(record)">
              <AppIcon name="youtube" />
              <span class="u-margin-left-2px">{{ t("configComponent.video.Play") }}</span>
            </a>
          </template>
        </template>
      </a-table>
    </div>
    <a-modal
      v-model:open="playVisible"
      :title="t('configComponent.video.VideoView')"
      :footer="null"
      destroy-on-close
      @cancel="closePlayer"
    >
      <div class="gb28281-player">
        <VideoPlayer :src="playUrl" type="flv" height="420px" />
      </div>
    </a-modal>
  </a-card>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
import { useSettingStore } from "@/stores/setting";
import { getMonibucaVideoList } from "@/api/services/VideoApi";
import AppIcon from "@/components/base/AppIcon.vue";
import VideoPlayer from "@/components/VideoPlayer.vue";
import dayjs from "dayjs";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

defineOptions({ name: "GB28281List" });

interface VideoRow extends DynamicRecord {
  TableVideoIndex: number;
  Name: string;
  Manufacturer: string;
  Model: string;
  RegisterTime: string;
  UpdateTime: string;
  Status?: DynamicValue;
  LiveSubSP: string;
}

const { t } = useI18nLocale();
const settingStore = useSettingStore();
const loading = ref(false);
const videoList = ref<VideoRow[]>([]);
const playVisible = ref(false);
const playUrl = ref("");
const monibucaServer = ref("");
const pagination = { pageSize: 15, showSizeChanger: true };

const columns = [
  { width: "5%", key: "TableVideoIndex", slotName: "configComponent.video.TableVideoIndex", dataIndex: "TableVideoIndex" },
  { width: "10%", key: "TableVideoName", slotName: "configComponent.video.TableVideoName", dataIndex: "Name" },
  { width: "10%", key: "Manufacturer", slotName: "configComponent.video.Manufacturer", dataIndex: "Manufacturer" },
  { width: "15%", key: "Model", slotName: "configComponent.video.Model", dataIndex: "Model" },
  { width: "10%", key: "RegisterTime", slotName: "configComponent.video.RegisterTime", dataIndex: "RegisterTime" },
  { width: "10%", key: "UpdateTime", slotName: "configComponent.video.UpdateTime", dataIndex: "UpdateTime" },
  { width: "5%", key: "Opt", slotName: "configComponent.video.TableVideoOpt", dataIndex: "Opt" }
];

function normalizeServer(server: DynamicValue): string {
  const value = String(server || "");
  if (typeof window !== "undefined" && window.location.protocol === "https:" && value.startsWith("http://")) {
    return window.location.origin + "/monibuca";
  }
  return value.replace(/\/+$/, "");
}

function buildLiveUrl(server: string, liveSubSP: string): string {
  const normalized = normalizeServer(server);
  const path = `hdl/${encodeURIComponent(liveSubSP)}.flv`;
  if (!normalized) return path;
  return normalized.endsWith("/") ? normalized + path : normalized + "/" + path;
}

function loadVideoList(): void {
  loading.value = true;
  videoList.value = [];
  getMonibucaVideoList()
    .then((response) => {
      const payload = response as unknown as DynamicRecord;
      const body = (payload?.data || payload) as DynamicRecord;
      if (Number(body?.code ?? 1000) !== 0 && Number(body?.code ?? 1000) !== 1000) return;
      monibucaServer.value = String(body?.MonibucaServer || "");
      const parsed: DynamicValue = typeof body?.data === "string" ? JSON.parse(body.data || "[]") : body?.data;
      const devices = Array.isArray(parsed) ? (parsed as DynamicRecord[]) : [];
      let rowIndex = 0;
      for (const device of devices) {
        const channels = Array.isArray(device.Channels) ? (device.Channels as DynamicRecord[]) : [];
        for (const channel of channels) {
          videoList.value.push({
            TableVideoIndex: rowIndex,
            Name: !channel.Name ? String(device.Name || "") : String(channel.Name),
            Manufacturer: String(device.Manufacturer || ""),
            RegisterTime: device.RegisterTime ? dayjs(device.RegisterTime as string).format("YYYY-MM-DD HH:mm:ss") : "",
            UpdateTime: device.UpdateTime ? dayjs(device.UpdateTime as string).format("YYYY-MM-DD HH:mm:ss") : "",
            Model: String(channel.Model || ""),
            Status: channel.Status,
            LiveSubSP: `${String(device.ID || "")}/${String(channel.DeviceID || "")}`
          });
          rowIndex += 1;
        }
      }
    })
    .catch(() => {
      videoList.value = [];
    })
    .finally(() => {
      loading.value = false;
    });
}

function openPlayer(row: DynamicRecord): void {
  const server = monibucaServer.value || settingStore.videoServer;
  playUrl.value = buildLiveUrl(server, String(row.LiveSubSP || ""));
  playVisible.value = true;
}

function closePlayer(): void {
  playUrl.value = "";
  playVisible.value = false;
}

onMounted(loadVideoList);
onUnmounted(closePlayer);
</script>

<style>
.gb28281-list-page .ant-card-body {
  min-height: 360px;
}
.gb28281-player {
  min-height: 420px;
  background: #000;
}
</style>
