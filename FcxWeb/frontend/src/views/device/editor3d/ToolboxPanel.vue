<template>
  <div class="panel-tabs">
    <div class="tab-item" :class="{ active: activeTab === 'model3d' }" @click="activeTab = 'model3d'">
      <i class="fas fa-th"></i>{{ $t('editor.auto.componentLibrary') }}</div>
    <div class="tab-item" :class="{ active: activeTab === 'component2d' }" @click="activeTab = 'component2d'">
      <i class="fas fa-layer-group"></i> 2D
    </div>
    <div class="tab-item" :class="{ active: activeTab === 'sceneTree' }" @click="activeTab = 'sceneTree'">
      <i class="fas fa-sitemap"></i>{{ $t('editor.auto.sceneTree') }}</div>
  </div>

  <!-- 3D 组件库 -->
  <div v-if="activeTab === 'model3d'" class="tab-content component-tab-layout">
    <div class="component-side-nav">
      <button
        v-for="family in families"
        :key="family.key"
        type="button"
        class="component-side-nav-item"
        :class="{ active: activeFamily === family.key }"
        :title="family.label"
        @click="activeFamily = family.key"
      >
        <i :class="family.icon"></i>
      </button>
    </div>

    <div class="component-main-pane">
      <!-- 外部模型：PolyHaven 在线素材库 -->
      <template v-if="activeFamily === 'external'">
        <PolyHavenPanel
          @model-ready="(payload: any) => emit('polyhaven-ready', payload)"
          @notify="(msg: string, type?: any) => emit('notify', msg, type)"
        />
      </template>

      <!-- 本地模型库 -->
      <template v-else-if="activeFamily === 'local'">
        <div class="local-model-browser">
          <div class="lmb-toolbar">
            <button type="button" class="ant-btn ant-btn-primary ant-btn-sm" @click="emit('upload-model')">
              <i class="fas fa-folder-open" style="margin-right: 4px"></i><span>{{ $t('editor.auto.selectModelFile') }}</span>
            </button>
            <button type="button" class="ant-btn ant-btn-sm" @click="refreshLocalModels">
              <i class="fas fa-sync-alt" style="margin-right: 4px"></i><span>{{ $t('editor.auto.refreshList') }}</span>
            </button>
            <input type="file" accept=".glb,.gltf" multiple style="display: none" />
          </div>
          <div
            class="lmb-dropzone"
            :class="{ dragover: dragOverLocal }"
            @click="emit('upload-model')"
            @dragover.prevent="dragOverLocal = true"
            @dragleave.prevent="dragOverLocal = false"
            @drop.prevent="onDropLocalFiles"
          >
            <i class="fas fa-cloud-upload-alt" style="font-size: 24px; color: #13c2c2; display: block; margin-bottom: 6px"></i>
            <div style="font-size: 12px; color: #666">{{ $t('editor.auto.dragGlbGltfFilesHere') }}</div>
            <div style="font-size: 11px; color: #999; margin-top: 3px">{{ $t('editor.auto.uploadModelHint') }}</div>
          </div>
          <template v-if="localModels.length">
            <div class="lmb-section-title">{{ $t('editor.auto.savedModelsPrefix') }}{{ localModels.length }}）</div>
            <div class="lmb-grid scrollbar">
              <div
                v-for="m in localModels"
                :key="m.id"
                class="lmb-card"
                :title="m.name"
                @click="emit('add-local', m)"
              >
                <div class="lmb-card-thumb">
                  <i class="fas fa-cube lmb-card-placeholder"></i>
                </div>
                <div class="lmb-card-label">{{ m.name }}</div>
              </div>
            </div>
          </template>
        </div>
      </template>

      <template v-else>
        <div class="component-search">
          <a-input v-model:value="keyword" size="small" :placeholder="$t('editor.auto.search3dComponent')">
            <template #prefix><SearchOutlined style="color: #555588" /></template>
          </a-input>
        </div>

        <div class="component-library-collapse ant-collapse ant-collapse-borderless ant-collapse-icon-position-left">
          <template v-if="keyword.trim()">
            <div class="search-result-count">{{ $t('editor.auto.match') }}{{ searchResults.length }}{{ $t('editor.auto.componentCountSuffix') }}</div>
            <div class="search-grid">
              <div
                v-for="entry in searchResults"
                :key="`${entry.groupKey}-${entry.item.type}`"
                class="toolbox-item"
                :class="`color-${entry.item.color || 'blue'}`"
                :title="$t('editor.auto.clickOrDragToAddHint', { p0: entry.item.label, p1: entry.item.desc ? ' - ' + entry.item.desc : '' })"
                draggable="true"
                @click="addCatalogItem(entry.item)"
                @dragstart="onDragStart($event, entry.item)"
              >
                <div class="toolbox-item-icon toolbox-thumb">
                  <img v-if="entry.item.thumb" :src="entry.item.thumb" :alt="entry.item.label" />
                  <i v-else :class="entry.item.icon || 'fas fa-cube'"></i>
                </div>
                <div class="toolbox-item-text">{{ entry.item.label }}</div>
              </div>
              <div v-if="!searchResults.length" class="catalog-empty">{{ $t('editor.auto.noMatching3dComponents') }}</div>
            </div>
          </template>

          <template v-else>
            <div
              v-for="group in familyGroups"
              :key="group.key"
              role="tablist"
              class="ant-collapse-item"
              :class="{ 'ant-collapse-item-active': !collapsed[group.key] }"
              :style="collapseItemStyle"
            >
              <div
                role="button"
                tabindex="0"
                :aria-expanded="!collapsed[group.key]"
                class="ant-collapse-header"
                @click="toggleGroup(group.key)"
              >
                <RightOutlined class="ant-collapse-arrow" :class="{ 'arrow-open': !collapsed[group.key] }" />
                {{ group.name }}
              </div>
              <div
                v-show="!collapsed[group.key]"
                class="ant-collapse-content"
                :class="{ 'ant-collapse-content-active': !collapsed[group.key] }"
              >
                <div class="ant-collapse-content-box">
                  <div class="ism-toolbox component-library-group">
                    <div class="toolbox-group scrollbar">
                      <div
                        v-for="item in group.items"
                        :key="item.type"
                        class="toolbox-item"
                        :class="`color-${item.color || 'blue'}`"
                        :title="$t('editor.auto.clickOrDragToAddHint', { p0: item.label, p1: item.desc ? ' - ' + item.desc : '' })"
                        draggable="true"
                        @click="addCatalogItem(item)"
                        @dragstart="onDragStart($event, item)"
                      >
                        <div class="toolbox-item-icon toolbox-thumb">
                          <img v-if="item.thumb" :src="item.thumb" :alt="item.label" />
                          <i v-else :class="item.icon || 'fas fa-cube'"></i>
                        </div>
                        <div class="toolbox-item-text">{{ item.label }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div v-if="!familyGroups.length" class="catalog-empty">{{ $t('editor.auto.noComponentsInThisCategory') }}</div>
          </template>
        </div>
      </template>
    </div>
  </div>

  <!-- 2D 组件库 -->
  <div v-else-if="activeTab === 'component2d'" class="tab-content tab-content-2d-wrapper">
    <Editor2DToolboxPanel menu-key="ISMToolBox" @add="(item: any) => emit('add-2d', item)" />
  </div>

  <!-- 场景树 -->
  <div v-else class="tab-content scene-tree-tab">
    <SceneTree
      :objects="objects"
      :selected-id="selectedId"
      @select="(id: string) => emit('select-object', id)"
      @focus="(id: string) => emit('focus-object', id)"
      @toggle-visible="(id: string) => emit('toggle-visible', id)"
      @toggle-lock="(id: string) => emit('toggle-lock', id)"
      @delete="(id: string) => emit('delete-object', id)"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { RightOutlined, SearchOutlined } from "@ant-design/icons-vue";
import {
  THREE_D_GROUPS,
  catalogItemsForFamily,
  groupsForFamily
} from "@/views/device/editor/shared/componentRegistry";
import Editor2DToolboxPanel from "@/views/device/editor2d/ToolboxPanel.vue";
import SceneTree from "./SceneTree.vue";
import PolyHavenPanel from "./PolyHavenPanel.vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Editor3DToolboxPanel" });

const props = withDefaults(
  defineProps<{
    objects?: any[];
    selectedId?: string | null;
    localModels?: Array<{ id: string; name: string; url: string; dataUrl?: string; format?: string; source?: string }>;
  }>(),
  { objects: () => [], selectedId: null, localModels: () => [] }
);

const emit = defineEmits<{
  (e: "add", item: any): void;
  (e: "add-2d", item: any): void;
  (e: "draw-pipe"): void;
  (e: "load-model"): void;
  (e: "upload-model"): void;
  (e: "upload-model-file", file: File): void;
  (e: "add-local", model: any): void;
  (e: "remove-local", id: string): void;
  (e: "polyhaven-ready", payload: any): void;
  (e: "notify", message: string, type?: string): void;
  (e: "select-object", id: string): void;
  (e: "focus-object", id: string): void;
  (e: "toggle-visible", id: string): void;
  (e: "toggle-lock", id: string): void;
  (e: "delete-object", id: string): void;
}>();

const activeTab = ref<"model3d" | "component2d" | "sceneTree">("model3d");
const activeFamily = ref("basic");
const keyword = ref("");
const dragOverLocal = ref(false);
const collapsed = reactive<Record<string, boolean>>({});
const collapseItemStyle = {
  background: "#ffffff",
  borderRadius: "4px",
  marginBottom: "1px",
  border: "0",
  overflow: "hidden"
};

const families = [
  { key: "basic", get label() { return t('editor.auto.basic'); }, icon: "fas fa-plus" },
  { key: "industrial", get label() { return t('editor.auto.industrial'); }, icon: "fas fa-layer-group" },
  { key: "city", get label() { return t('editor.auto.city'); }, icon: "fas fa-building" },
  { key: "domain", get label() { return t('editor.auto.industry'); }, icon: "fas fa-seedling" },
  { key: "effect", get label() { return t('editor.auto.effects'); }, icon: "fas fa-magic" },
  { key: "external", get label() { return t('editor.auto.external'); }, icon: "fas fa-download" },
  { key: "local", get label() { return t('editor.auto.local'); }, icon: "fas fa-hdd" }
];

const familyGroups = computed(() => groupsForFamily(activeFamily.value));

const searchResults = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  if (!kw) return [];
  const results: Array<{ item: any; groupKey: string }> = [];
  for (const group of THREE_D_GROUPS) {
    for (const item of group.items || []) {
      const text = `${item.label || ""} ${item.type || ""} ${item.typeName || ""} ${group.name} ${group.key}`.toLowerCase();
      if (text.includes(kw)) results.push({ item, groupKey: group.key });
    }
  }
  // 补充内置特效与灯光
  for (const item of catalogItemsForFamily("effect")) {
    if (results.some((r) => r.item.type === item.type)) continue;
    const text = `${item.label || ""} ${item.type || ""} ${item.group || ""}`.toLowerCase();
    if (text.includes(kw)) results.push({ item, groupKey: "digitalTwinEffects" });
  }
  return results.slice(0, 120);
});

function toggleGroup(key: string) {
  collapsed[key] = !collapsed[key];
}

function addCatalogItem(item: any) {
  emit("add", item);
}

function refreshLocalModels() {
  emit("notify", t('editor.auto.localModelListRefreshed'), "info");
}

function onDropLocalFiles(event: DragEvent) {
  dragOverLocal.value = false;
  const files = Array.from(event.dataTransfer?.files || []);
  if (!files.length) return;
  for (const file of files) {
    emit("upload-model-file", file);
  }
}

function onDragStart(event: DragEvent, item: any) {
  try {
    event.dataTransfer?.setData("application/x-ism3d-component", JSON.stringify(item));
    event.dataTransfer!.effectAllowed = "copy";
  } catch {
    /* ignore */
  }
}
</script>

<style src="@/styles/views/device/editor3d/ToolboxPanel.css" scoped></style>
