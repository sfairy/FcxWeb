<template>
  <div class="data-warehouse-page">
    <div class="TreeBox">
      <a-input-search v-model:value="keyword" placeholder="Search" allow-clear />
      <a-tree
        v-if="treeData.length"
        :tree-data="treeData"
        :default-expand-all="true"
      />
    </div>
    <div class="data-warehouse-content">
      <a-spin v-if="loading" tip="Loading..." />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { monitorTree } from "@/api/services/DeviceLibraryApi";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

defineOptions({ name: "DataWarehouse" });

const keyword = ref("");
const treeData = ref<DynamicValue[]>([]);
const loading = ref(false);

function mapTreeNodes(list: DynamicValue[]): DynamicValue[] {
  return (Array.isArray(list) ? list : []).map((node) => {
    const record = (node || {}) as DynamicRecord;
    const children = Array.isArray(record.children) ? mapTreeNodes(record.children) : [];
    return {
      ...record,
      key: String(record.uuid || record.id || record.key || record.name || record.Name || ""),
      title: String(record.title || record.name || record.Name || record.label || record.uuid || ""),
      children: children.length ? children : undefined
    };
  });
}

onMounted(async () => {
  loading.value = true;
  try {
    const response = (await monitorTree({})) as DynamicRecord;
    const data = (response?.data as DynamicRecord) || {};
    const list = (Array.isArray(data.data) ? data.data : data.list || data.tree || []) as DynamicValue[];
    var mappedNodes = mapTreeNodes(list);
    treeData.value = mappedNodes.length ? mappedNodes : [{ key: "RootZone", title: "RootZone" }];
  } catch {
    treeData.value = [{ key: "RootZone", title: "RootZone" }];
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.data-warehouse-page {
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

.data-warehouse-content {
  flex: 1;
  min-width: 0;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 2px;
}
</style>
