<template>
  <a-modal :open="open" :title="$t('editor.auto.digitalTwinEditorHelp3d')" width="680px" :footer="null" @cancel="emit('update:open', false)">
    <div class="editor3d-help">
      <section>
        <h4>{{ $t('editor.auto.mouseOperation') }}</h4>
        <ul>
          <li>{{ $t('editor.auto.leftClickSelectDragHelp') }}</li>
          <li>{{ $t('editor.auto.mouseNavigationHelp') }}</li>
          <li>{{ $t('editor.auto.doubleClickBehaviorHelp') }}</li>
          <li>{{ $t('editor.auto.transformHandleHelp') }}</li>
          <li>{{ $t('editor.auto.overlayDragResizeHelp') }}</li>
          <li>{{ $t('editor.auto.flowPipeDrawingHelp') }}</li>
        </ul>
      </section>
      <section>
        <h4>{{ $t('editor.auto.keyboardShortcuts') }}</h4>
        <div class="help-grid">
          <span>W</span><span>{{ $t('editor.auto.selectTool') }}</span>
          <span>E</span><span>{{ $t('editor.auto.moveTool') }}</span>
          <span>R</span><span>{{ $t('editor.auto.rotateTool') }}</span>
          <span>S</span><span>{{ $t('editor.auto.scaleTool') }}</span>
          <span>G</span><span>{{ $t('editor.auto.focusSelectedObject') }}</span>
          <span>F</span><span>{{ $t('editor.auto.panoramaView') }}</span>
          <span>Ctrl/Cmd + Z</span><span>{{ $t('editor.auto.undo') }}</span>
          <span>Ctrl/Cmd + Shift + Z / Y</span><span>{{ $t('editor.auto.redo') }}</span>
          <span>Ctrl/Cmd + D</span><span>{{ $t('editor.auto.copySelectedObject') }}</span>
          <span>Ctrl/Cmd + C / V</span><span>{{ $t('editor.auto.copyPaste') }}</span>
          <span>Ctrl/Cmd + S</span><span>{{ $t('editor.auto.save') }}</span>
          <span>Delete / Backspace</span><span>{{ $t('editor.auto.deleteSelectedObject') }}</span>
          <span>{{ $t('editor.auto.arrowKeys') }}</span><span>{{ $t('editor.auto.moveSelectedObjectHint') }}</span>
          <span>Escape</span><span>{{ $t('editor.auto.deselectFinishPipeDrawing') }}</span>
        </div>
      </section>
      <section>
        <h4>{{ $t('editor.auto.featureDescription') }}</h4>
        <p>{{ $t('editor.auto.editor3dHelpFeatureDescription') }}</p>
      </section>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
defineOptions({ name: "Editor3DHelpDialog" });
defineProps<{ open: boolean }>();
const emit = defineEmits<{ (e: "update:open", value: boolean): void }>();
</script>

<style src="@/styles/views/device/editor3d/HelpDialog.css" scoped></style>
