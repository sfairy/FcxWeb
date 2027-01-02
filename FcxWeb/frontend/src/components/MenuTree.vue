<template>
  <span class="menu-tree">
    <template v-for="node in visibleNodes" :key="node.key || node.path">
      <a-sub-menu v-if="node.children && node.children.length" :key="node.path || node.key">
        <template #title>
          <AppIcon v-if="node.icon" :name="node.icon" />
          <span>{{ node.title }}</span>
        </template>
        <menu-tree :nodes="node.children" :parent-path="node.path" />
      </a-sub-menu>
      <a-menu-item v-else :key="node.path || node.key">
        <AppIcon v-if="node.icon" :name="node.icon" />
        <span>{{ node.title }}</span>
      </a-menu-item>
    </template>
  </span>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";
import AppIcon from "@/components/base/AppIcon.vue";

defineOptions({ name: "MenuTree" });

const props = defineProps<{
  nodes?: DynamicValue[];
  parentPath?: string;
}>();

const visibleNodes = computed<DynamicRecord[]>(() => {
  const walk = (nodes?: DynamicValue[]): DynamicRecord[] =>
    (nodes || [])
      .filter((node) => node && typeof node === "object" && !(node as DynamicRecord).invisible)
      .map((node) => {
        const item = node as DynamicRecord;
        return {
          ...item,
          children: walk(item.children as DynamicValue[])
        };
      });
  return walk(props.nodes);
});
</script>
