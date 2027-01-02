<template>
  <div class="editor-header">
    <button type="button" class="toolbar-btn" :disabled="saving || disabled" title="保存 (Ctrl+S)" @click="emit('action', 'save')">
      <i class="fas fa-save"></i> 保存
    </button>
    <button type="button" class="toolbar-btn" :disabled="saving || disabled" title="导入场景 JSON" @click="emit('action', 'import')">
      <i class="fas fa-file-import"></i> 导入
    </button>
    <button type="button" class="toolbar-btn" :disabled="disabled" title="导出场景 JSON" @click="emit('action', 'export')">
      <i class="fas fa-file-export"></i> 导出
    </button>
    <button type="button" class="toolbar-btn" :disabled="saving || disabled" title="加载 GLB/GLTF 模型" @click="emit('action', 'loadModel')">
      <i class="fas fa-cube"></i> 加载模型
    </button>
    <div class="toolbar-divider"></div>
    <button type="button" class="toolbar-btn" :disabled="!canUndo" title="撤销 (Ctrl+Z)" @click="emit('action', 'undo')">
      <i class="fas fa-undo"></i> 撤销
    </button>
    <button type="button" class="toolbar-btn" :disabled="!canRedo" title="恢复 (Ctrl+Shift+Z / Ctrl+Y)" @click="emit('action', 'redo')">
      <i class="fas fa-redo"></i> 恢复
    </button>
    <div class="toolbar-divider"></div>
    <button type="button" class="toolbar-btn" :disabled="!hasSelection" title="复制 (Ctrl+D)" @click="emit('action', 'duplicate')">
      <i class="fas fa-copy"></i> 复制
    </button>
    <button type="button" class="toolbar-btn" :disabled="!hasSelection" title="聚焦对象" @click="emit('action', 'focus')">
      <i class="fas fa-crosshairs"></i> 聚焦
    </button>
    <button type="button" class="toolbar-btn" :disabled="!hasSelection" title="删除 (Delete)" @click="emit('action', 'delete')">
      <i class="fas fa-trash"></i> 删除
    </button>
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
    <button type="button" class="toolbar-btn" :class="{ active: activePanel === 'sceneSettings' }" title="场景设置" @click="emit('action', 'sceneSettings')">
      <i class="fas fa-cog"></i> 场景设置
    </button>
    <button type="button" class="toolbar-btn" :class="{ active: activePanel === 'lightSettings' }" title="灯光设置" @click="emit('action', 'lightSettings')">
      <i class="fas fa-lightbulb"></i> 灯光设置
    </button>
    <button type="button" class="toolbar-btn" :class="{ active: activePanel === 'inspect' }" title="检查" @click="emit('action', 'inspect')">
      <i class="fas fa-search"></i> 检查
    </button>
    <button type="button" class="toolbar-btn toolbar-advanced-btn" :class="{ active: activePanel === 'advanced' }" title="高级" @click="emit('action', 'advanced')">
      <i class="fas fa-sliders-h"></i> 高级
    </button>
    <div class="toolbar-spacer"></div>
    <button type="button" class="toolbar-btn" :disabled="disabled" title="场景模板" @click="emit('action', 'templates')">
      <i class="fas fa-palette"></i> 模板
    </button>
    <div class="toolbar-divider"></div>
    <button type="button" class="toolbar-btn" :disabled="disabled" title="预览运行" @click="emit('action', 'preview')">
      <i class="fas fa-eye"></i> 预览
    </button>
    <button type="button" class="toolbar-btn" title="帮助与快捷键" @click="emit('action', 'help')">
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
