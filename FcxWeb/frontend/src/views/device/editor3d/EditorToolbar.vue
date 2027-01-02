<template>
  <div class="editor-header">
    <button type="button" class="toolbar-btn" :disabled="saving || disabled" :title="$t('editor.auto.1916286076')" @click="emit('action', 'save')">
      <i class="fas fa-save"></i>{{ $t('editor.auto.fadf24dbc5') }}</button>
    <button type="button" class="toolbar-btn" :disabled="saving || disabled" :title="$t('editor.auto.ac6db58fe4')" @click="emit('action', 'import')">
      <i class="fas fa-file-import"></i>{{ $t('editor.auto.60e2bcad85') }}</button>
    <button type="button" class="toolbar-btn" :disabled="disabled" :title="$t('editor.auto.c77243aea8')" @click="emit('action', 'export')">
      <i class="fas fa-file-export"></i>{{ $t('editor.auto.188896795f') }}</button>
    <button type="button" class="toolbar-btn" :disabled="saving || disabled" :title="$t('editor.auto.ad7c374d82')" @click="emit('action', 'loadModel')">
      <i class="fas fa-cube"></i>{{ $t('editor.auto.997772ced1') }}</button>
    <div class="toolbar-divider"></div>
    <button type="button" class="toolbar-btn" :disabled="!canUndo" :title="$t('editor.auto.a9ad21c6bb')" @click="emit('action', 'undo')">
      <i class="fas fa-undo"></i>{{ $t('editor.auto.9fcefd8dc8') }}</button>
    <button type="button" class="toolbar-btn" :disabled="!canRedo" :title="$t('editor.auto.2b95241905')" @click="emit('action', 'redo')">
      <i class="fas fa-redo"></i>{{ $t('editor.auto.79748ca1c6') }}</button>
    <div class="toolbar-divider"></div>
    <button type="button" class="toolbar-btn" :disabled="!hasSelection" :title="$t('editor.auto.8f9e8f559b')" @click="emit('action', 'duplicate')">
      <i class="fas fa-copy"></i>{{ $t('editor.auto.4edd1d0087') }}</button>
    <button type="button" class="toolbar-btn" :disabled="!hasSelection" :title="$t('editor.auto.9135a9418b')" @click="emit('action', 'focus')">
      <i class="fas fa-crosshairs"></i>{{ $t('editor.auto.c759b0a055') }}</button>
    <button type="button" class="toolbar-btn" :disabled="!hasSelection" :title="$t('editor.auto.0f48d5fd71')" @click="emit('action', 'delete')">
      <i class="fas fa-trash"></i>{{ $t('editor.auto.3755f56f2f') }}</button>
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
    <button type="button" class="toolbar-btn" :class="{ active: activePanel === 'sceneSettings' }" :title="$t('editor.auto.6ff2d68ec3')" @click="emit('action', 'sceneSettings')">
      <i class="fas fa-cog"></i>{{ $t('editor.auto.6ff2d68ec3') }}</button>
    <button type="button" class="toolbar-btn" :class="{ active: activePanel === 'lightSettings' }" :title="$t('editor.auto.ec29b67f67')" @click="emit('action', 'lightSettings')">
      <i class="fas fa-lightbulb"></i>{{ $t('editor.auto.ec29b67f67') }}</button>
    <button type="button" class="toolbar-btn" :class="{ active: activePanel === 'inspect' }" :title="$t('editor.auto.40ffb34860')" @click="emit('action', 'inspect')">
      <i class="fas fa-search"></i>{{ $t('editor.auto.40ffb34860') }}</button>
    <button type="button" class="toolbar-btn toolbar-advanced-btn" :class="{ active: activePanel === 'advanced' }" :title="$t('editor.auto.c009d0ab82')" @click="emit('action', 'advanced')">
      <i class="fas fa-sliders-h"></i>{{ $t('editor.auto.c009d0ab82') }}</button>
    <div class="toolbar-spacer"></div>
    <button type="button" class="toolbar-btn" :disabled="disabled" :title="$t('editor.auto.dddeb49dea')" @click="emit('action', 'templates')">
      <i class="fas fa-palette"></i>{{ $t('editor.auto.06d0f38dd2') }}</button>
    <div class="toolbar-divider"></div>
    <button type="button" class="toolbar-btn" :disabled="disabled" :title="$t('editor.auto.819411723d')" @click="emit('action', 'preview')">
      <i class="fas fa-eye"></i>{{ $t('editor.auto.de61aa8e1c') }}</button>
    <button type="button" class="toolbar-btn" :title="$t('editor.auto.f88a9402a6')" @click="emit('action', 'help')">
      <i class="fas fa-question-circle"></i>
    </button>
  </div>
</template>

<script setup lang="ts">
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
    saveStatus: "已保存",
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
  { mode: "select", label: "选择", shortcut: "W", icon: "fas fa-mouse-pointer" },
  { mode: "translate", label: "移动", shortcut: "E", icon: "fas fa-arrows-alt" },
  { mode: "rotate", label: "旋转", shortcut: "R", icon: "fas fa-sync-alt" },
  { mode: "scale", label: "缩放", shortcut: "S", icon: "fas fa-expand-arrows-alt" }
];
</script>

<style src="@/styles/views/device/editor3d/EditorToolbar.css" scoped></style>
