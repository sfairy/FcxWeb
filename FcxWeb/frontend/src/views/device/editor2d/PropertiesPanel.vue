<template>
  <div class="ism-properties-panel">
    <template v-if="!cell">
      <PagePropertiesTab
        v-if="page"
        :page="page"
        @change="emit('change')"
        @open-gallery="(dir: string) => emit('open-gallery', dir)"
      />
    </template>
    <template v-else>
      <div class="ism-properties-header">
        <span class="prop-shape-badge">{{ cell.shape }}</span>
        <span class="prop-sel-name">{{ cell.data?.detail?.name || cell.shape }}</span>
        <span v-if="multiple" class="prop-multi-count">{{ $t('editor.auto.selectedCountPrefix') }}{{ selectedCount }}{{ $t('editor.auto.selectedCountSuffix') }}</span>
      </div>
      <div class="ism-properties-tabs">
        <button
          v-for="tab in visibleTabs"
          :key="tab.key"
          type="button"
          class="ism-properties-tab"
          :class="{ active: activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>
      <div class="ism-properties-content">
        <StylePropertiesTab
          v-if="activeTab === 'style'"
          :detail="cell.data?.detail"
          :cell="cell"
          :pages="pages"
          :scripts="scripts"
          :sql-reports="sqlReports"
          @change="emit('change')"
        />
        <DataPropertiesTab
          v-else-if="activeTab === 'data'"
          :detail="cell.data?.detail"
          @change="emit('change')"
          @open-device-data="(p: any) => emit('open-device-data', p)"
        />
        <BehaviorPropertiesTab
          v-else-if="activeTab === 'behavior'"
          :detail="cell.data?.detail"
          :pages="pages"
          :cells="page?.cells || []"
          :scripts="scripts"
          @change="emit('change')"
          @open-link-dialog="(act: any) => emit('open-link-dialog', act)"
        />
        <ActivePropertiesTab
          v-else-if="activeTab === 'active'"
          :detail="cell.data?.detail"
          :pages="pages"
          @change="emit('change')"
          @open-device-data="(p: any) => emit('open-device-data', p)"
        />
        <AnimatePropertiesTab
          v-else-if="activeTab === 'animate'"
          :detail="cell.data?.detail"
          @change="emit('change')"
          @open-device-data="(p: any) => emit('open-device-data', p)"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import StylePropertiesTab from "./tabs/StylePropertiesTab.vue";
import DataPropertiesTab from "./tabs/DataPropertiesTab.vue";
import BehaviorPropertiesTab from "./tabs/BehaviorPropertiesTab.vue";
import ActivePropertiesTab from "./tabs/ActivePropertiesTab.vue";
import AnimatePropertiesTab from "./tabs/AnimatePropertiesTab.vue";
import PagePropertiesTab from "./tabs/PagePropertiesTab.vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Editor2DPropertiesPanel" });

const props = withDefaults(
  defineProps<{
    page: any;
    selectedIds?: string[];
    pages?: any[];
    scripts?: any[];
    sqlReports?: any[];
  }>(),
  { selectedIds: () => [], pages: () => [], scripts: () => [], sqlReports: () => [] }
);

const emit = defineEmits<{
  (e: "change"): void;
  (e: "open-gallery", dir: string): void;
  (e: "open-device-data", payload: any): void;
  (e: "open-link-dialog", act: any): void;
}>();

const activeTab = ref("style");
const cell = computed<any>(() => {
  const ids = props.selectedIds || [];
  if (!ids.length) return null;
  return (props.page?.cells || []).find((c: any) => c.id === ids[0]) || null;
});
const multiple = computed(() => (props.selectedIds || []).length > 1);
const selectedCount = computed(() => (props.selectedIds || []).length);

const tabs = [
  { key: "style", get label() { return t('editor.auto.styleTab'); } },
  { key: "data", get label() { return t('editor.auto.data'); } },
  { key: "behavior", get label() { return t('editor.auto.behavior'); } },
  { key: "active", get label() { return t('editor.auto.status'); } },
  { key: "animate", get label() { return t('editor.auto.animation'); } }
];

const visibleTabs = computed(() => {
  const isRemote = cell.value?.shape === "ism-remote-component" || cell.value?.data?.detail?.type === "ism-remote-component";
  return tabs.filter((t) => (t.key === "data" ? isRemote : true));
});

watch(
  () => cell.value?.id,
  () => {
    if (!visibleTabs.value.some((t) => t.key === activeTab.value)) activeTab.value = "style";
  }
);
</script>
