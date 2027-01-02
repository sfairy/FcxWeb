<template>
  <a-modal :open="open" title="场景模板" width="860px" :footer="null" @cancel="emit('update:open', false)">
    <div class="template-picker">
      <div class="template-toolbar">
        <div class="category-pills">
          <button type="button" class="category-pill" :class="{ active: activeCategory === '全部' }" @click="activeCategory = '全部'">全部</button>
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="category-pill"
            :class="{ active: activeCategory === cat }"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
        <a-input v-model:value="keyword" size="small" allow-clear placeholder="搜索模板..." style="width: 200px" />
      </div>

      <div class="template-grid">
        <div
          v-for="tpl in filteredTemplates"
          :key="tpl.id"
          class="template-card"
          :class="{ selected: selectedId === tpl.id }"
          @click="selectedId = tpl.id"
          @dblclick="applySelected"
        >
          <div class="template-preview" :class="{ blank: tpl.id === '__blank__' }">
            <span class="template-glyph">{{ tpl.id === "__blank__" ? "＋" : glyphForTemplate(tpl) }}</span>
            <span v-if="tpl.category" class="template-category">{{ tpl.category }}</span>
          </div>
          <div class="template-info">
            <div class="template-name">{{ tpl.name }}</div>
            <div class="template-desc">{{ tpl.description || "空白场景，自由发挥" }}</div>
          </div>
        </div>
        <div v-if="!filteredTemplates.length" class="template-empty">未找到匹配的模板</div>
      </div>

      <div class="template-footer">
        <div class="template-tip">应用模板将替换当前页面场景中的全部对象与场景设置（可撤销）。</div>
        <div class="template-actions">
          <a-button @click="emit('update:open', false)">取消</a-button>
          <a-button type="primary" :disabled="!selectedId" @click="applySelected">应用模板</a-button>
        </div>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { THREE_D_TEMPLATES } from "@/views/device/editor/shared/componentRegistry";

defineOptions({ name: "Editor3DSceneTemplatePicker" });

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{
  (e: "update:open", value: boolean): void;
  (e: "select", templateId: string): void;
}>();

const keyword = ref("");
const activeCategory = ref("全部");
const selectedId = ref("");

const blankTemplate = { id: "__blank__", name: "空白场景", category: "", description: "" };
const templates = computed(() => [blankTemplate, ...(THREE_D_TEMPLATES || [])]);
const categories = computed(() => Array.from(new Set((THREE_D_TEMPLATES || []).map((t: any) => t.category).filter(Boolean))) as string[]);

const filteredTemplates = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  return templates.value.filter((t: any) => {
    if (activeCategory.value !== "全部" && t.category !== activeCategory.value) return false;
    if (!kw) return true;
    return `${t.name} ${t.description} ${t.category}`.toLowerCase().includes(kw);
  });
});

watch(
  () => props.open,
  (open) => {
    if (open && !selectedId.value) {
      selectedId.value = (THREE_D_TEMPLATES && THREE_D_TEMPLATES[0]?.id) || "__blank__";
    }
  }
);

function glyphForTemplate(tpl: any) {
  const icon = String(tpl.icon || "");
  if (icon.includes("city")) return "🏙";
  if (icon.includes("industry")) return "🏭";
  if (icon.includes("server") || icon.includes("database")) return "🖥";
  if (icon.includes("bolt") || icon.includes("tower")) return "⚡";
  if (icon.includes("warehouse") || icon.includes("box")) return "📦";
  if (icon.includes("road") || icon.includes("car")) return "🛣";
  if (icon.includes("tree")) return "🌳";
  if (icon.includes("hospital")) return "🏥";
  if (icon.includes("water")) return "💧";
  if (icon.includes("flask")) return "🧪";
  return "🧩";
}

function applySelected() {
  if (!selectedId.value) return;
  emit("select", selectedId.value);
  emit("update:open", false);
}
</script>

<style src="@/styles/views/device/editor3d/SceneTemplatePicker.css" scoped></style>
