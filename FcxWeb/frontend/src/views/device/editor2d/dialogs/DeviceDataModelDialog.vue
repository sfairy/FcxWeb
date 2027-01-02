<template>
  <a-modal :open="open" :title="$t('editor.auto.selectDeviceDataPoint')" width="760px" :footer="null" @cancel="emit('update:open', false)">
    <div class="device-data-dialog">
      <div class="device-data-left">
        <a-input v-model:value="keyword" size="small" allow-clear :placeholder="$t('editor.auto.searchDevice')" style="margin-bottom: 8px" />
        <div class="device-tree-list">
          <div
            v-for="device in filteredDevices"
            :key="device.id"
            class="device-tree-item"
            :class="{ active: device.id === activeDeviceId }"
            @click="selectDevice(device)"
          >
            <span class="device-tree-icon">🖥</span>
            <span class="device-tree-name">{{ device.name }}</span>
            <span class="device-tree-sn">{{ device.sn }}</span>
          </div>
          <div v-if="!filteredDevices.length" class="prop-empty">{{ loadingDevices ? $t('editor.auto.loading') : $t('editor.auto.noDevices') }}</div>
        </div>
      </div>
      <div class="device-data-right">
        <div class="device-data-header">
          <span>{{ $t('editor.auto.dataPoint') }}</span>
          <a-input v-model:value="pointKeyword" size="small" allow-clear :placeholder="$t('editor.auto.searchDataPoints')" style="width: 180px" />
        </div>
        <div class="device-point-list">
          <div
            v-for="point in filteredPoints"
            :key="point.id"
            class="device-point-item"
            :class="{ active: point.id === activePointId }"
            @click="activePointId = point.id"
            @dblclick="confirmPoint(point)"
          >
            <span class="point-name">{{ point.name }}</span>
            <span class="point-id">{{ point.id }}</span>
            <span class="point-unit">{{ point.unit }}</span>
          </div>
          <div v-if="!filteredPoints.length" class="prop-empty">{{ loadingPoints ? $t('editor.auto.loading') : $t('editor.auto.pleaseSelectADeviceOnTheLeft') }}</div>
        </div>
        <div class="dialog-footer">
          <a-button @click="emit('update:open', false)">{{ $t('editor.auto.cancel') }}</a-button>
          <a-button type="primary" :disabled="!activePoint" @click="confirmPoint(activePoint)">{{ $t('editor.auto.confirm') }}</a-button>
        </div>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import * as monitorApi from "@/api/services/MonitorApi";
import { message } from "@/utils/feedback";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "DeviceDataModelDialog" });

const props = withDefaults(defineProps<{ open?: boolean; deviceSN?: string }>(), { open: false, deviceSN: "" });
const emit = defineEmits<{
  (e: "update:open", v: boolean): void;
  (e: "select", payload: any): void;
  (e: "update:deviceSN", v: string): void;
}>();

const keyword = ref("");
const pointKeyword = ref("");
const loadingDevices = ref(false);
const loadingPoints = ref(false);
const devices = ref<any[]>([]);
const points = ref<any[]>([]);
const activeDeviceId = ref("");
const activePointId = ref("");

const filteredDevices = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  return devices.value.filter((d) => !kw || `${d.name} ${d.sn} ${d.id}`.toLowerCase().includes(kw));
});
const filteredPoints = computed(() => {
  const kw = pointKeyword.value.trim().toLowerCase();
  return points.value.filter((p) => !kw || `${p.name} ${p.id} ${p.unit}`.toLowerCase().includes(kw));
});
const activePoint = computed(() => points.value.find((p) => p.id === activePointId.value) || null);

watch(
  () => props.open,
  (v) => {
    if (v) loadDevices();
  }
);

function flattenTree(nodes: any[], out: any[] = []) {
  for (const n of nodes || []) {
    const id = String(n.id || n.uuid || n.key || "");
    const name = String(n.name || n.text || n.DeviceName || id);
    const sn = String(n.sn || n.deviceSN || n.DeviceSN || n.serialNo || "");
    const isLeaf = !Array.isArray(n.children) || !n.children.length;
    if (isLeaf) out.push({ id, name, sn: sn || id });
    if (Array.isArray(n.children)) flattenTree(n.children, out);
  }
  return out;
}

async function loadDevices() {
  loadingDevices.value = true;
  try {
    const res: any = await monitorApi.monitorTree();
    const data = res?.data || {};
    const raw = data.list || data.data || data.items || data.rows || [];
    const list = Array.isArray(raw) ? flattenTree(raw) : [];
    devices.value = list;
    const match = list.find((d: any) => d.sn === props.deviceSN) || list[0];
    if (match) selectDevice(match);
  } catch {
    devices.value = [];
  } finally {
    loadingDevices.value = false;
  }
}

async function selectDevice(device: any) {
  activeDeviceId.value = device.id;
  activePointId.value = "";
  loadingPoints.value = true;
  emit("update:deviceSN", device.sn);
  try {
    const res: any = await monitorApi.getDeviceModelDataList({ deviceSN: device.sn, sn: device.sn, uuid: device.id, DeviceSN: device.sn });
    const data = res?.data || {};
    const raw = data.list || data.data || data.items || data.rows || data.DataModelList || [];
    const mapped = (Array.isArray(raw) ? raw : []).map((p: any) => ({
      id: String(p.dataID || p.DataID || p.id || p.key || p.DataName || p.name || ""),
      name: String(p.dataName || p.DataName || p.name || p.text || p.id || ""),
      unit: String(p.dataUnit || p.DataUnit || p.unit || ""),
      sn: device.sn,
      raw: p
    }));
    points.value = mapped;
    if (mapped[0]) activePointId.value = mapped[0].id;
  } catch {
    points.value = [];
  } finally {
    loadingPoints.value = false;
  }
}

function confirmPoint(point: any) {
  const device = devices.value.find((d) => d.id === activeDeviceId.value);
  if (!point) {
    message.warning(t('editor.auto.pleaseSelectADataPoint'));
    return;
  }
  emit("select", {
    dataID: point.id,
    dataName: point.name,
    dataUnit: point.unit,
    deviceSN: device?.sn || point.sn || "",
    DeviceName: device?.name || "",
    raw: point.raw
  });
  emit("update:open", false);
}
</script>
