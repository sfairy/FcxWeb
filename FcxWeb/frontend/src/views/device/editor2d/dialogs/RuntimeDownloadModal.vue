<template>
  <a-modal :open="open" :title="$t('editor.auto.6696b0f40f')" width="760px" :footer="null" @cancel="close">
    <div class="runtime-download-modal">
      <div class="prop-grid-2">
        <div class="prop-row"><label>{{ $t('editor.auto.22e989d963') }}</label><a-input v-model:value="account" size="small" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.5f9180978c') }}</label><a-input-password v-model:value="password" size="small" /></div>
      </div>
      <div class="runtime-actions">
        <a-button size="small" :loading="discovering" @click="discover">{{ $t('editor.auto.7e33b59810') }}</a-button>
        <a-button size="small" type="primary" :disabled="!selectedIds.length" :loading="downloading" @click="download(false)">{{ $t('editor.auto.3cdc8bff19') }}</a-button>
        <a-button size="small" :disabled="!selectedIds.length" :loading="downloading" @click="download(true)">{{ $t('editor.auto.0d69a41c97') }}</a-button>
      </div>
      <a-alert v-if="errorText" type="error" :message="errorText" show-icon style="margin: 8px 0" />
      <a-table
        size="small"
        :data-source="devices"
        :loading="discovering"
        :row-key="(r: any) => r.id"
        :pagination="false"
        :row-selection="{ selectedRowKeys: selectedIds, onChange: (keys: any[]) => (selectedIds = keys) }"
        :columns="columns"
      />
      <div v-if="progress" class="runtime-progress">
        <a-progress :percent="progress" size="small" />
        <span>{{ progressText }}</span>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { ref } from "vue";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import { message } from "@/utils/feedback";

defineOptions({ name: "RuntimeDownloadModal" });

const props = withDefaults(defineProps<{ open?: boolean; modelId?: string }>(), { open: false, modelId: "" });
const emit = defineEmits<{ (e: "update:open", v: boolean): void }>();

const account = ref("");
const password = ref("");
const discovering = ref(false);
const downloading = ref(false);
const devices = ref<any[]>([]);
const selectedIds = ref<string[]>([]);
const errorText = ref("");
const progress = ref(0);
const progressText = ref("");

const columns = [
  { title: "名称", dataIndex: "name", key: "name" },
  { title: "IP", dataIndex: "ip", key: "ip" },
  { title: "版本", dataIndex: "version", key: "version" },
  { title: "类型", dataIndex: "type", key: "type" }
];

async function discover() {
  discovering.value = true;
  errorText.value = "";
  try {
    const res: any = await displayModelApi.discoverLvglRuntimeDevices({ account: account.value, password: password.value });
    const data = res?.data || {};
    if (data.code !== undefined && Number(data.code) < 0) {
      errorText.value = String(data.msg || "搜索设备失败");
      devices.value = [];
      return;
    }
    const raw = data.list || data.devices || data.data || data.rows || [];
    devices.value = (Array.isArray(raw) ? raw : []).map((d: any, i: number) => ({
      id: String(d.id || d.uuid || d.DeviceId || d.ip || i),
      name: String(d.name || d.Name || d.DeviceName || "LVGL 设备"),
      ip: String(d.ip || d.IP || d.Address || ""),
      version: String(d.version || d.Version || d.FirmwareVersion || ""),
      type: String(d.type || d.Type || d.DeviceType || "")
    }));
    if (!devices.value.length) errorText.value = "未发现可用的 LVGL 运行时设备";
  } catch (e: any) {
    errorText.value = e?.response?.data?.msg || e?.message || "搜索设备失败，请检查 LVGL 服务配置";
    devices.value = [];
  } finally {
    discovering.value = false;
  }
}

async function download(upgrade: boolean) {
  downloading.value = true;
  progress.value = 10;
  progressText.value = upgrade ? "正在下发升级..." : "正在下载运行时...";
  try {
    const res: any = await displayModelApi.downloadDisplayModelToRuntime({
      muid: props.modelId,
      modelId: props.modelId,
      account: account.value,
      password: password.value,
      devices: selectedIds.value,
      deviceIds: selectedIds.value,
      upgrade
    });
    const data = res?.data || {};
    if (data.code !== undefined && Number(data.code) < 0) {
      throw new Error(String(data.msg || "操作失败"));
    }
    progress.value = 100;
    progressText.value = upgrade ? "升级完成" : "下载完成";
    message.success(progressText.value);
  } catch (e: any) {
    progress.value = 0;
    errorText.value = e?.response?.data?.msg || e?.message || "LVGL 运行时服务不可用";
    message.error(errorText.value);
  } finally {
    downloading.value = false;
  }
}

function close() {
  emit("update:open", false);
}
</script>
