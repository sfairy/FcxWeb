<template>
  <div class="scene-tree-panel">
    <div class="tree-toolbar">
      <a-input v-model:value="keyword" size="small" allow-clear :placeholder="$t('editor.auto.searchSceneObjects')" />
    </div>
    <div class="tree-count">
      <span>{{ $t('editor.auto.total') }}{{ objects.length }}{{ $t('editor.auto.objectCountSuffix') }}</span>
      <span class="tree-selected-tip">{{ selectedId ? $t('editor.auto.selectedOneStatus') : $t('editor.auto.noObjectSelected') }}</span>
    </div>
    <div class="tree-list">
      <div v-if="!filtered.length" class="tree-empty">{{ $t('editor.auto.noObjectsInTheScene') }}</div>
      <div
        v-for="obj in filtered"
        :key="obj.id"
        class="tree-row"
        :class="{ selected: obj.id === selectedId, hidden: obj.visible === false, locked: obj.locked }"
        :data-object-id="obj.id"
        @click="emit('select', obj.id)"
        @dblclick="emit('focus', obj.id)"
      >
        <span class="tree-glyph" :title="obj.type">{{ glyphOf(obj) }}</span>
        <span class="tree-name" :title="obj.name">{{ obj.name || obj.type }}</span>
        <button
          v-if="obj.isExternalModel || obj.type === 'gltf'"
          type="button"
          class="tree-action-btn"
          :title="$t('editor.auto.externalModels')"
          disabled
        >📦</button>
        <button
          type="button"
          class="tree-action-btn"
          :title="obj.visible === false ? $t('editor.auto.showObject') : $t('editor.auto.hideObject')"
          @click.stop="emit('toggle-visible', obj.id)"
        >{{ obj.visible === false ? "🚫" : "👁" }}</button>
        <button
          type="button"
          class="tree-action-btn"
          :title="obj.locked ? $t('editor.auto.unlockObject') : $t('editor.auto.lockObject')"
          @click.stop="emit('toggle-lock', obj.id)"
        >{{ obj.locked ? "🔒" : "🔓" }}</button>
        <button
          type="button"
          class="tree-action-btn danger"
          :title="$t('editor.auto.deleteObject')"
          @click.stop="emit('delete', obj.id)"
        >✕</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

defineOptions({ name: "Editor3DSceneTree" });

const props = withDefaults(
  defineProps<{
    objects?: any[];
    selectedId?: string | null;
  }>(),
  { objects: () => [], selectedId: null }
);

const emit = defineEmits<{
  (e: "select", id: string): void;
  (e: "focus", id: string): void;
  (e: "toggle-visible", id: string): void;
  (e: "toggle-lock", id: string): void;
  (e: "delete", id: string): void;
}>();

const keyword = ref("");
const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  const list = props.objects || [];
  if (!kw) return list;
  return list.filter((o: any) => `${o.name || ""} ${o.type} ${o.id}`.toLowerCase().includes(kw));
});

function glyphOf(obj: any) {
  const type = String(obj?.type || "");
  if (obj?.isExternalModel || type === "gltf") return "📦";
  if (obj?.is2DComponent || type === "2dComponent") return "🧩";
  if (type.startsWith("text") || type === "dataText") return "🅣";
  if (type === "uiLabel") return "🏷";
  if (type === "uiImage") return "🖼";
  if (type === "webEmbed") return "🌐";
  if (type === "video3d") return "🎥";
  if (type === "light" || type.endsWith("_light")) return "💡";
  if (type === "flowPipe") return "🛣";
  if (type === "image3d") return "🖼";
  if (type.startsWith("dt")) return "✨";
  return "🧱";
}
</script>

<style src="@/styles/views/device/editor3d/SceneTree.css" scoped></style>
