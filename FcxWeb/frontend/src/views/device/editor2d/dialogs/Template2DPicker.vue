<template>
  <a-modal :open="open" :title="$t('editor.template.title')" width="1120px" :footer="null" @cancel="close">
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

      <div class="preview-panel">
        <div class="preview-panel-left">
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
        </div>

        <div class="preview-panel-main">
          <template v-if="selectedTemplate">
            <div class="tpl-preview" :class="`tpl-preview-${selectedTemplate.id}`">
              <div class="tpl-preview-layout">
                <div class="preview-panel preview-panel-left"><span class="preview-line"></span></div>
                <div class="preview-panel preview-panel-main">
                  <span v-for="(block, index) in previewBlocks" :key="index" class="preview-bar" :style="block"></span>
                </div>
                <div class="preview-panel preview-panel-right"><span class="preview-line"></span></div>
              </div>
              <span class="tpl-preview-count">{{ previewBlocks.length }} {{ $t('editor.auto.componentLabel') }}</span>
            </div>
            <div class="preview-panel-head">
              <b>{{ selectedTemplate.name }}</b>
              <span>{{ selectedTemplate.category }}</span>
            </div>
          </template>
          <div v-else class="tpl-preview-empty">{{ $t('editor.auto.selectATemplateToPreview') }}</div>
        </div>

        <div class="preview-panel-right">
          <template v-if="selectedTemplate">
            <div class="tpl-highlights">
              <span v-for="(highlight, index) in highlights" :key="index">{{ highlight }}</span>
            </div>
            <div class="tpl-meta">
              <span>{{ selectedTemplate.category }}</span>
              <button type="button" @click="applySelected"><i>▶</i>{{ $t('editor.template.use') }}</button>
            </div>
            <p class="tpl-desc-text">{{ selectedTemplate.description || '-' }}</p>
            <p v-if="mode === 'replace' && hasComponents" class="tpl-confirm-warning">{{ $t('editor.template.replaceWarning') }}</p>
          </template>
          <div v-else class="tpl-preview-empty">{{ $t('editor.auto.selectATemplateToPreview') }}</div>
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
import { TWO_D_TEMPLATES, build2DTemplateScene } from "@/views/device/editor/shared/componentRegistry";
import { useI18nLocale } from "@/composables/useI18nLocale";

defineOptions({ name: "Template2DPicker" });

const props = withDefaults(defineProps<{ open?: boolean; hasComponents?: boolean }>(), { open: false, hasComponents: false });
const { t, locale } = useI18nLocale();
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
  { id: "drainage-flood-control", get name() { return t('editor.auto.smartCityDrainageTitle'); }, get category() { return t('editor.auto.smartCity'); }, get description() { return t('editor.auto.urbanDrainageMapTitle'); } },
  { id: "factory-dashboard", get name() { return t('editor.auto.smartFactoryMonitoring'); }, get category() { return t('editor.auto.industrialManufacturing'); }, get description() { return t('editor.auto.productionLineStatus'); } }
]));

const selectedTemplate = computed(() => templates.value.find((t: any) => t.id === selectedId.value) || null);
const selectedSceneCells = computed<any[]>(() => {
  const tpl = selectedTemplate.value;
  if (!tpl) return [];
  try {
    return build2DTemplateScene(String(tpl.id)).components.cells || [];
  } catch {
    return [];
  }
});
const previewBlocks = computed<Array<Record<string, string>>>(() => {
  return selectedSceneCells.value.slice(1, 7).map((cell: any, index: number) => {
    const pos = cell?.position || {};
    const size = cell?.size || {};
    return {
      left: `${Math.max(4, Math.min(80, Number(pos.x) / 24 || index * 14 + 6))}%`,
      top: `${Math.max(6, Math.min(72, Number(pos.y) / 14 || 14 + (index % 3) * 20))}%`,
      width: `${Math.max(10, Math.min(42, Number(size.width) / 50 || 18))}%`,
      height: `${Math.max(8, Math.min(30, Number(size.height) / 5 || 12))}%`
    };
  });
});
const highlights = computed<string[]>(() => {
  const cells = selectedSceneCells.value;
  const shapes = cells.map((cell: any) => String(cell?.shape || cell?.data?.detail?.type || "")).join(" ");
  const list: string[] = [];
  if (/chart|line|bar|pie|gauge|radar|funnel/.test(shapes)) list.push(t('editor.auto.chart'));
  if (/table|mes-/.test(shapes)) list.push(t('editor.auto.table'));
  if (/alarm/.test(shapes)) list.push(t('editor.auto.alarm'));
  if (/video/.test(shapes)) list.push(t('editor.auto.videoSurveillance'));
  if (/map/.test(shapes)) list.push(t('editor.auto.map'));
  if (/svg-rect|svg-text|button|input|switch|progress/.test(shapes)) list.push(t('editor.auto.controls'));
  if (cells.some((cell: any) => Array.isArray(cell?.data?.detail?.dataBind) && cell.data.detail.dataBind.length)) list.push(t('editor.auto.dataBinding'));
  if (selectedTemplate.value?.category) list.push(String(selectedTemplate.value.category));
  return list.slice(0, 6);
});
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
