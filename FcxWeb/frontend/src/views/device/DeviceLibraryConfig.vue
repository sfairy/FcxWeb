<template>
  <div class="device-library-config-page">
    <div class="TreeBox">
      <a-input-search v-model:value="keyword" placeholder="Search" allow-clear />
      <a-tree
        v-if="treeData.length"
        v-model:selectedKeys="selectedKeys"
        :tree-data="treeData"
        :default-expand-all="true"
      />
    </div>
    <div class="device-library-content">
      <a-card :bordered="false">
        <a-space class="operator">
          <a-button icon="plus" @click="openZoneModal">{{ $t("monitor.newZone") }}</a-button>
          <a-button type="primary" icon="plus" @click="openDeviceModal">{{ $t("monitor.newDevice") }}</a-button>
          <a-button type="danger" icon="delete" :disabled="selectedRowKeys.length === 0" @click="removeSelected">
            {{ $t("monitor.DelAllDevice") }}
          </a-button>
          <a-input-search class="u-width-220px" v-model:value="keyword" placeholder="Search" />
        </a-space>
        <a-table
          :row-key="rowKey"
          :columns="columns"
          :data-source="rows"
          :pagination="pagination"
          :row-selection="{ selectedRowKeys, onChange: onSelectChange }"
          :locale="{ emptyText: $t('displaySupport.emptyText') }"
        />
      </a-card>
    </div>

    <a-modal v-model:open="zoneVisible" :title="$t('monitor.newZone')" @ok="addZone">
      <a-form layout="vertical">
        <a-form-item :label="$t('monitor.ZoneName')">
          <a-input v-model:value="zoneForm.name" />
        </a-form-item>
        <a-form-item :label="$t('monitor.ZoneDes')">
          <a-textarea v-model:value="zoneForm.description" />
        </a-form-item>
      </a-form>
    </a-modal>

    <a-modal v-model:open="deviceVisible" :title="$t('monitor.newDevice')" @ok="addDevice">
      <a-form layout="vertical">
        <a-form-item :label="$t('monitor.nodeName')">
          <a-input v-model:value="deviceForm.name" />
        </a-form-item>
        <a-form-item :label="$t('monitor.DeviceFlag')">
          <a-input v-model:value="deviceForm.flag" />
        </a-form-item>
        <a-form-item :label="$t('monitor.DeviceType')">
          <a-select v-model:value="deviceForm.deviceType">
            <a-select-option v-for="item in supportDevices" :key="deviceOptionValue(item)" :value="deviceOptionValue(item)">
              {{ deviceOptionLabel(item) }}
            </a-select-option>
          </a-select>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from "vue";
import { message } from "@/utils/feedback";
import { useI18nLocale } from "@/composables/useI18nLocale";
import { monitorTree, supportDeviceList } from "@/api/services/DeviceLibraryApi";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

defineOptions({ name: "DeviceLibraryConfig" });

const { t } = useI18nLocale();
const keyword = ref("");
const treeData = ref<DynamicValue[]>([]);
const selectedKeys = ref<string[]>([]);
const rows = ref<DynamicRecord[]>([]);
const selectedRowKeys = ref<string[]>([]);
const supportDevices = ref<DynamicRecord[]>([]);
const pagination = reactive({ pageSize: 15, showSizeChanger: true });
const zoneVisible = ref(false);
const deviceVisible = ref(false);
const zoneForm = reactive({ name: "", description: "" });
const deviceForm = reactive({ name: "", flag: "", deviceType: "" });

const columns = computed(() => [
  { title: t("monitor.nodeIndex"), dataIndex: "no", key: "no", width: "5%" },
  { title: t("monitor.nodeName"), dataIndex: "name", key: "name", width: "15%" },
  { title: t("monitor.nodeType"), dataIndex: "nodeType", key: "nodeType", width: "7%" },
  { title: t("monitor.DeviceType"), dataIndex: "deviceType", key: "deviceType", width: "10%" },
  { title: t("monitor.Status"), dataIndex: "status", key: "status", width: "5%" },
  { title: t("monitor.nodeEdit"), dataIndex: "action", key: "action", width: "20%" }
]);

function deviceOptionValue(item: DynamicRecord): string {
  return String(item.uuid || item.id || item.value || item.name || "");
}

function deviceOptionLabel(item: DynamicRecord): string {
  return String(item.name || item.label || item.title || item.value || "");
}

function rowKey(record: DynamicRecord): string {
  return String(record.uuid || record.id || record.key || "");
}

function onSelectChange(keys: DynamicValue[]): void {
  selectedRowKeys.value = keys.map((key) => String(key));
}

function flattenTree(nodes: DynamicValue[]): DynamicRecord[] {
  const out: DynamicRecord[] = [];
  const walk = (list: DynamicValue[], level = 0) => {
    (Array.isArray(list) ? list : []).forEach((node, index) => {
      if (!node || typeof node !== "object") return;
      const rec = node as DynamicRecord;
      out.push({
        ...rec,
        no: out.length + 1,
        key: rowKey(rec) || `${level}-${index}`,
        nodeType: rec.children && (rec.children as DynamicValue[]).length ? t("monitor.ZoneType", "区域") : rec.nodeType || t("monitor.DeivceType", "设备"),
        status: rec.status || rec.Status || rec.enable || ""
      });
      if (Array.isArray(rec.children)) walk(rec.children as DynamicValue[], level + 1);
    });
  };
  walk(nodes);
  return out;
}

async function load(): Promise<void> {
  try {
    const response = (await monitorTree({})) as DynamicRecord;
    const data = (response?.data as DynamicRecord) || {};
    const list = (Array.isArray(data.data) ? data.data : data.list || data.tree || []) as DynamicValue[];
    treeData.value = list;
    rows.value = flattenTree(list);
  } catch {
    treeData.value = [];
    rows.value = [];
  }
}

async function loadSupportDevices(): Promise<void> {
  try {
    const response = (await supportDeviceList({})) as DynamicRecord;
    const data = (response?.data as DynamicRecord) || {};
    const list = (data.list || data.data || data.items || []) as DynamicRecord[];
    supportDevices.value = Array.isArray(list) ? list : [];
  } catch {
    supportDevices.value = [];
  }
}

function openZoneModal(): void {
  zoneForm.name = "";
  zoneForm.description = "";
  zoneVisible.value = true;
}

function openDeviceModal(): void {
  deviceForm.name = "";
  deviceForm.flag = "";
  deviceForm.deviceType = "";
  deviceVisible.value = true;
}

function addZone(): void {
  zoneVisible.value = false;
  message.info(t("monitor.ZoneDes", "区域描述"));
}

function addDevice(): void {
  deviceVisible.value = false;
  message.info(t("monitor.newDevice", "创建设备"));
}

function removeSelected(): void {
  selectedRowKeys.value = [];
}

onMounted(() => {
  loadSupportDevices();
  load();
});
</script>

<style scoped>
.device-library-config-page {
  display: flex;
  gap: 12px;
  min-height: 560px;
}

.TreeBox {
  width: 240px;
  flex: 0 0 240px;
  padding: 12px;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 2px;
}

.device-library-content {
  flex: 1;
  min-width: 0;
}

.device-library-content .operator {
  margin-bottom: 12px;
}
</style>
