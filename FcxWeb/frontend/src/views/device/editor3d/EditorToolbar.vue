<template>
  <div class="editor-header">
    <button type="button" class="toolbar-btn" :disabled="saving || disabled" :title="$t('editor.auto.saveCtrlS')" @click="emit('action', 'save')">
      <i class="fas fa-save"></i>{{ $t('editor.auto.save') }}</button>
    <button type="button" class="toolbar-btn" :disabled="saving || disabled" :title="$t('editor.auto.importSceneJson')" @click="emit('action', 'import')">
      <i class="fas fa-file-import"></i>{{ $t('editor.auto.import') }}</button>
    <button type="button" class="toolbar-btn" :disabled="disabled" :title="$t('editor.auto.exportSceneJson')" @click="emit('action', 'export')">
      <i class="fas fa-file-export"></i>{{ $t('editor.auto.exportToolbar') }}</button>
    <button type="button" class="toolbar-btn" :disabled="saving || disabled" :title="$t('editor.auto.loadGlbGltfModel')" @click="emit('action', 'loadModel')">
      <i class="fas fa-cube"></i>{{ $t('editor.auto.loadModel') }}</button>
    <div class="toolbar-divider"></div>
    <button type="button" class="toolbar-btn" :disabled="!canUndo" :title="$t('editor.auto.undoShortcut')" @click="emit('action', 'undo')">
      <i class="fas fa-undo"></i>{{ $t('editor.auto.undo') }}</button>
    <button type="button" class="toolbar-btn" :disabled="!canRedo" :title="$t('editor.auto.redoShortcut')" @click="emit('action', 'redo')">
      <i class="fas fa-redo"></i>{{ $t('editor.auto.redo3d') }}</button>
    <div class="toolbar-divider"></div>
    <button type="button" class="toolbar-btn" :disabled="!hasSelection" :title="$t('editor.auto.copyShortcut')" @click="emit('action', 'duplicate')">
      <i class="fas fa-copy"></i>{{ $t('editor.auto.copy') }}</button>
    <button type="button" class="toolbar-btn" :disabled="!hasSelection" :title="$t('editor.auto.focusObject')" @click="emit('action', 'focus')">
      <i class="fas fa-crosshairs"></i>{{ $t('editor.auto.focus') }}</button>
    <button type="button" class="toolbar-btn" :disabled="!hasSelection" :title="$t('editor.auto.deleteShortcut')" @click="emit('action', 'delete')">
      <i class="fas fa-trash"></i>{{ $t('editor.auto.delete') }}</button>
    <div class="toolbar-divider"></div>
    <div class="mode-group">
      <button
        v-for="tool in tools"
        :key="tool.mode"
        type="button"
        class="toolbar-btn"
        :class="{ active: toolMode === tool.mode }"
        :title="`${tool.label} (${tool.shortcut})`"
        @click="emit('action', tool.mode)"
      >
        <i :class="tool.icon"></i> {{ tool.label }}
      </button>
    </div>
    <div class="toolbar-divider"></div>
    <button type="button" class="toolbar-btn" :class="{ active: activePanel === 'sceneSettings' }" :title="$t('editor.auto.sceneSettings')" @click="emit('action', 'sceneSettings')">
      <i class="fas fa-cog"></i>{{ $t('editor.auto.sceneSettings') }}</button>
    <button type="button" class="toolbar-btn" :class="{ active: activePanel === 'lightSettings' }" :title="$t('editor.auto.lightSettings')" @click="emit('action', 'lightSettings')">
      <i class="fas fa-lightbulb"></i>{{ $t('editor.auto.lightSettings') }}</button>
    <button type="button" class="toolbar-btn" :class="{ active: activePanel === 'inspect' }" :title="$t('editor.auto.inspect')" @click="emit('action', 'inspect')">
      <i class="fas fa-search"></i>{{ $t('editor.auto.inspect') }}</button>
    <button type="button" class="toolbar-btn toolbar-advanced-btn" :class="{ active: activePanel === 'advanced' }" :title="$t('editor.auto.advanced')" @click="emit('action', 'advanced')">
      <i class="fas fa-sliders-h"></i>{{ $t('editor.auto.advanced') }}</button>
    <div class="toolbar-spacer"></div>
    <button type="button" class="toolbar-btn" :disabled="disabled" :title="$t('editor.auto.sceneTemplates')" @click="emit('action', 'templates')">
      <i class="fas fa-palette"></i>{{ $t('editor.auto.template') }}</button>
    <div class="toolbar-divider"></div>
    <button type="button" class="toolbar-btn" :disabled="disabled" :title="$t('editor.auto.previewAndRun')" @click="emit('action', 'preview')">
      <i class="fas fa-eye"></i>{{ $t('editor.auto.preview') }}</button>
    <button type="button" class="toolbar-btn" :title="$t('editor.auto.helpAndShortcuts')" @click="emit('action', 'help')">
      <i class="fas fa-question-circle"></i>
    </button>
  </div>
</template>

<script setup lang="ts">import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Editor3DToolbar" });

withDefaults(
  defineProps<{
    modelName?: string;
    dirty?: boolean;
    saveStatus?: string;
    saving?: boolean;
    disabled?: boolean;
    canUndo?: boolean;
    canRedo?: boolean;
    hasSelection?: boolean;
    toolMode?: string;
    activePanel?: string;
  }>(),
  {
    modelName: "",
    dirty: false,
    saveStatus: "",
    saving: false,
    disabled: false,
    canUndo: false,
    canRedo: false,
    hasSelection: false,
    toolMode: "select",
    activePanel: ""
  }
);

const emit = defineEmits<{
  (e: "action", action: string): void;
}>();

const tools = [
  { mode: "select", get label() { return t('editor.auto.select'); }, shortcut: "W", icon: "fas fa-mouse-pointer" },
  { mode: "translate", get label() { return t('editor.auto.move'); }, shortcut: "E", icon: "fas fa-arrows-alt" },
  { mode: "rotate", get label() { return t('editor.auto.rotate'); }, shortcut: "R", icon: "fas fa-sync-alt" },
  { mode: "scale", get label() { return t('editor.auto.scale'); }, shortcut: "S", icon: "fas fa-expand-arrows-alt" }
];
</script>

<style src="@/styles/views/device/editor3d/EditorToolbar.css" scoped></style>
