<template>
  <Teleport to="body">
    <div v-if="open" class="tpl-overlay" @click.self="close">
      <div aria-hidden="true" class="tpl-scanlines"></div>
      <div class="tpl-panel">
        <div class="tpl-header">
          <div class="tpl-header-left">
            <span class="tpl-header-dot tpl-dot-red"></span>
            <span class="tpl-header-dot tpl-dot-yellow"></span>
            <span class="tpl-header-dot tpl-dot-green"></span>
          </div>
          <div class="tpl-header-title">
            <i class="fas fa-layer-group tpl-header-icon"></i>
            <span>{{ $t('editor.auto.sceneTemplateLibrary') }}</span>
            <span class="tpl-header-badge">{{ templates.length }}</span>
          </div>
          <div class="tpl-header-right">
            <button type="button" :title="$t('editor.auto.close')" class="tpl-close-btn" @click="close">
              <i class="fas fa-times"></i>
            </button>
          </div>
        </div>
        <div class="tpl-toolbar">
          <div class="tpl-search-wrap">
            <i class="fas fa-search tpl-search-icon"></i>
            <input v-model="keyword" :placeholder="$t('editor.auto.searchSceneTemplates')" autocomplete="off" class="tpl-search" />
          </div>
          <div class="tpl-cats">
            <button type="button" class="tpl-cat-btn" :class="{ active: activeCategory === '全部' }" @click="activeCategory = '全部'">{{ $t('editor.auto.all') }}</button>
            <button
              v-for="cat in categories"
              :key="cat"
              type="button"
              class="tpl-cat-btn"
              :class="{ active: activeCategory === cat }"
              @click="activeCategory = cat"
            >
              {{ cat }}
            </button>
          </div>
        </div>
        <div class="tpl-grid-wrap scrollbar">
          <div class="tpl-grid">
            <div v-for="tpl in filteredTemplates" :key="tpl.id" class="tpl-card" @click="applyTemplate(tpl.id)">
              <span class="tpl-card-border tpl-b-tl"></span>
              <span class="tpl-card-border tpl-b-tr"></span>
              <span class="tpl-card-border tpl-b-bl"></span>
              <span class="tpl-card-border tpl-b-br"></span>
              <div class="tpl-card-preview" :style="{ background: previewBackground(tpl) }">
                <i class="tpl-card-preview-icon" :class="tpl.icon || 'fas fa-cube'"></i>
                <div class="tpl-card-count">
                  <i class="fas fa-cubes" style="margin-right: 4px"></i> {{ templateCount(tpl) }}{{ $t('editor.auto.objectCountSuffix') }}</div>
              </div>
              <div class="tpl-card-body">
                <div class="tpl-card-name">{{ tpl.name }}</div>
                <div class="tpl-card-desc">{{ tpl.description }}</div>
                <div class="tpl-card-meta">
                  <span class="tpl-card-category">
                    <i class="fas fa-tag" style="margin-right: 3px"></i>{{ tpl.category }}
                  </span>
                  <button type="button" class="tpl-card-apply-btn" @click.stop="applyTemplate(tpl.id)">
                    <i class="fas fa-play" style="margin-right: 4px; font-size: 9px"></i>{{ $t('editor.auto.apply') }}</button>
                </div>
              </div>
            </div>
            <div v-if="!filteredTemplates.length" class="tpl-empty">{{ $t('editor.auto.noMatchingTemplates') }}</div>
          </div>
        </div>
        <div class="tpl-footer">
          <span class="tpl-footer-hint">
            <i class="fas fa-info-circle" style="margin-right: 5px"></i>{{ $t('editor.auto.templateReplaceHint') }}</span>
          <span class="tpl-footer-count">{{ filteredTemplates.length }} / {{ templates.length }}{{ $t('editor.auto.templates') }}</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { THREE_D_TEMPLATES } from "@/views/device/editor/shared/componentRegistry";

defineOptions({ name: "Editor3DSceneTemplatePicker" });

defineProps<{ open: boolean }>();
const emit = defineEmits<{
  (e: "update:open", value: boolean): void;
  (e: "select", templateId: string): void;
}>();

const keyword = ref("");
const activeCategory = ref("全部");

const templates = computed(() => THREE_D_TEMPLATES || []);
const categories = computed(() => Array.from(new Set(templates.value.map((t: any) => t.category).filter(Boolean))) as string[]);

const filteredTemplates = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  return templates.value.filter((t: any) => {
    if (activeCategory.value !== "全部" && t.category !== activeCategory.value) return false;
    if (!kw) return true;
    return `${t.name} ${t.description} ${t.category}`.toLowerCase().includes(kw);
  });
});

function templateCount(tpl: any): number {
  return Number(tpl?.previewCount) || 20;
}

function previewBackground(tpl: any): string {
  return tpl?.previewBackground || "radial-gradient(at 60% 40%, rgba(224, 238, 245, 0.933) 0%, rgb(240, 245, 248) 100%)";
}

function applyTemplate(templateId: string) {
  emit("select", templateId);
  close();
}

function close() {
  emit("update:open", false);
}
</script>

<style src="@/styles/views/device/editor3d/SceneTemplatePicker.css" scoped></style>
