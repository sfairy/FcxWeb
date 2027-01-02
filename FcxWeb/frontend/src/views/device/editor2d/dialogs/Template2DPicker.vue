<template>
  <a-modal :open="open" :title="$t('editor.template.title')" width="1020px" :footer="null" @cancel="close">
    <div class="tpl-dialog">
      <div class="tpl-toolbar">
        <div class="tpl-category-list">
          <button
            v-for="c in categories"
            :key="c"
            type="button"
            class="tpl-category-btn"
            :class="{ active: activeCategory === c }"
            @click="activeCategory = c"
          >
            {{ c }}
          </button>
        </div>
        <a-input v-model:value="keyword" size="small" allow-clear :placeholder="$t('editor.template.search')" style="width: 200px" />
      </div>
      <div class="tpl-grid">
        <div
          v-for="tpl in filteredTemplates"
          :key="tpl.id"
          class="tpl-item"
          :class="{ active: selectedId === tpl.id }"
          @click="selectedId = tpl.id"
          @dblclick="apply(tpl)"
        >
          <div class="tpl-thumb">
            <div class="tpl-thumb-grid"></div>
            <span class="tpl-thumb-title">{{ tpl.name }}</span>
            <span class="tpl-thumb-badge">{{ tpl.category }}</span>
          </div>
          <div class="tpl-name">{{ tpl.name }}</div>
          <div class="tpl-desc">{{ tpl.description }}</div>
        </div>
      </div>
      <div v-if="selectedTemplate" class="preview-panel">
        <div class="preview-panel-head">
          <b>{{ selectedTemplate.name }}</b>
          <span>{{ selectedTemplate.category }}</span>
        </div>
        <div class="preview-panel-body">
          <div class="preview-panel-thumb">
            <div class="tpl-thumb-grid"></div>
          </div>
          <div class="preview-panel-meta">
            <p>{{ selectedTemplate.description || '-' }}</p>
            <p v-if="mode === 'replace'" class="preview-panel-warning">{{ $t('editor.template.replaceWarning') }}</p>
          </div>
        </div>
      </div>
      <div class="tpl-footer">
        <div class="tpl-footer-actions">
          <a-radio-group v-model:value="mode" size="small">
            <a-radio-button value="replace">{{ $t('editor.template.replace') }}</a-radio-button>
            <a-radio-button value="append">{{ $t('editor.template.append') }}</a-radio-button>
          </a-radio-group>
        </div>
        <div class="tpl-window-dots"><span></span><span></span><span></span></div>
        <div>
          <a-button @click="close">{{ $t('common.cancel') }}</a-button>
          <a-button type="primary" :disabled="!selectedId" style="margin-left: 8px" @click="applySelected">{{ $t('editor.template.use') }}</a-button>
        </div>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { TWO_D_TEMPLATES } from "@/views/device/editor/shared/componentRegistry";
import { useI18nLocale } from "@/composables/useI18nLocale";

defineOptions({ name: "Template2DPicker" });

const props = defineProps<{ open?: boolean }>();
const { locale } = useI18nLocale();
const emit = defineEmits<{
  (e: "update:open", v: boolean): void;
  (e: "apply", payload: { id: string; mode: "replace" | "append" }): void;
}>();

const keyword = ref("");
const activeCategory = ref("全部");
const selectedId = ref("");
const mode = ref<"replace" | "append">("replace");

watch(
  () => props.open,
  (v) => {
    if (v) {
      selectedId.value = "";
      activeCategory.value = allCategory.value;
      keyword.value = "";
    }
  }
);

const templates = computed<any[]>(() => (TWO_D_TEMPLATES.length ? TWO_D_TEMPLATES : [
  { id: "drainage-flood-control", name: "智慧城市排水防涝", category: "智慧城市", description: "排水防涝一张图" },
  { id: "factory-dashboard", name: "智慧工厂监控", category: "工业制造", description: "产线设备运行状态" }
]));

const selectedTemplate = computed(() => templates.value.find((t: any) => t.id === selectedId.value) || null);
const allCategory = computed(() => (locale.value === "US" ? "All" : locale.value === "HK" ? "全部" : "全部"));
const categories = computed(() => [allCategory.value, ...new Set(templates.value.map((t: any) => t.category).filter(Boolean))].filter((v, i, arr) => arr.indexOf(v) === i));
const filteredTemplates = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  return templates.value.filter((t: any) => {
    if (activeCategory.value !== allCategory.value && t.category !== activeCategory.value) return false;
    return !kw || `${t.name} ${t.description} ${t.category}`.toLowerCase().includes(kw);
  });
});

function apply(tpl: any) {
  emit("apply", { id: tpl.id, mode: mode.value });
  close();
}
function applySelected() {
  const tpl = templates.value.find((t: any) => t.id === selectedId.value);
  if (tpl) apply(tpl);
}
function close() {
  emit("update:open", false);
}
</script>

<style src="@/styles/views/device/editor2d/Template2DPicker.css"></style>
