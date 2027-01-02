<template>
  <a-modal :open="open" title="2D 场景模板中心" width="1020px" :footer="null" @cancel="close">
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
        <a-input v-model:value="keyword" size="small" allow-clear placeholder="搜索模板" style="width: 200px" />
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
      <div class="tpl-footer">
        <div class="tpl-footer-actions">
          <a-radio-group v-model:value="mode" size="small">
            <a-radio-button value="replace">替换当前画面</a-radio-button>
            <a-radio-button value="append">追加到当前画面</a-radio-button>
          </a-radio-group>
        </div>
        <div class="tpl-window-dots"><span></span><span></span><span></span></div>
        <div>
          <a-button @click="close">取消</a-button>
          <a-button type="primary" :disabled="!selectedId" style="margin-left: 8px" @click="applySelected">使用模板</a-button>
        </div>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { TWO_D_TEMPLATES } from "@/views/device/editor/shared/componentRegistry";

defineOptions({ name: "Template2DPicker" });

const props = defineProps<{ open?: boolean }>();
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
      activeCategory.value = "全部";
      keyword.value = "";
    }
  }
);

const templates = computed<any[]>(() => (TWO_D_TEMPLATES.length ? TWO_D_TEMPLATES : [
  { id: "drainage-flood-control", name: "智慧城市排水防涝", category: "智慧城市", description: "排水防涝一张图" },
  { id: "factory-dashboard", name: "智慧工厂监控", category: "工业制造", description: "产线设备运行状态" }
]));

const categories = computed(() => ["全部", ...new Set(templates.value.map((t: any) => t.category).filter(Boolean))]);
const filteredTemplates = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  return templates.value.filter((t: any) => {
    if (activeCategory.value !== "全部" && t.category !== activeCategory.value) return false;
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
