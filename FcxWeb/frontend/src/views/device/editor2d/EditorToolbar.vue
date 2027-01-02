<template>
  <div role="toolbar" class="editor-toolbar">
    <div class="toolbar-content">
      <div
        v-for="group in toolbarGroups"
        :key="group.key"
        class="toolbar-group"
        :class="group.className"
      >
        <template v-for="btn in group.buttons" :key="btn.key">
          <div v-if="btn.control === 'zoomSelect'" class="zoom-select-wrap">
            <a-select
              class="toolbar-zoom-select"
              :value="zoomPercent"
              size="small"
              @change="(v: any) => emit('action', 'zoom', Number(v))"
            >
              <a-select-option v-for="z in zoomLevels" :key="z" :value="z">{{ z }}%</a-select-option>
              <a-select-option v-if="!zoomLevels.includes(zoomPercent)" :value="zoomPercent">{{ zoomPercent }}%</a-select-option>
            </a-select>
          </div>
          <a-tooltip v-else :title="buttonLabel(btn)">
            <button
              type="button"
              class="ant-btn ant-btn-link"
              :class="buttonClass(btn)"
              :disabled="isDisabled(btn.action)"
              :data-action="btn.action"
              :title="buttonLabel(btn)"
              :aria-label="buttonLabel(btn)"
              @click="emit('action', btn.action)"
            >
              <i
                v-if="isSpriteIcon(btn)"
                class="anticon"
                :style="{ fontSize: iconPixelSize(btn) + 'px' }"
              >
                <svg width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false">
                  <use :xlink:href="`#${iconName(btn)}`"></use>
                </svg>
              </i>
              <component
                :is="antIconComponent(btn)"
                v-else
                :style="{ fontSize: iconPixelSize(btn) + 'px' }"
                :aria-label="$t('editor.auto.iconLabel', { p0: btn.icon || btn.key })"
              />
            </button>
          </a-tooltip>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { AppstoreOutlined, DownloadOutlined, ThunderboltOutlined } from "@ant-design/icons-vue";
import { EDITOR_REFERENCE } from "@/views/device/editor/shared/componentRegistry";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Editor2DToolbar" });

const props = withDefaults(
  defineProps<{
    zoomPercent?: number;
    dirty?: boolean;
    saveStatus?: string;
    activeAction?: string;
    hasSelection?: boolean;
    hasUndo?: boolean;
    hasRedo?: boolean;
    canDelete?: boolean;
  }>(),
  {
    zoomPercent: 100,
    dirty: false,
    saveStatus: "",
    activeAction: "",
    hasSelection: false,
    hasUndo: false,
    hasRedo: false,
    canDelete: false
  }
);

const emit = defineEmits<{
  (e: "action", action: string, payload?: any): void;
}>();

const toolbarGroups: Record<string, any>[] = EDITOR_REFERENCE?.editor2d?.toolbarGroups || [];
const zoomLevels: number[] = EDITOR_REFERENCE?.editor2d?.zoomLevels || [25, 50, 75, 100, 125, 150, 175, 200];

const LABELS: Record<string, string> = {
  Import: t('editor.auto.import'),
  Export: t('editor.auto.exportToolbar'),
  Save: t('editor.auto.save'),
  DownloadLvgl: t('editor.auto.downloadToLvglButton'),
  PicTemplete: t('editor.auto.gallery'),
  "Template2D.title": t('editor.auto.templates2d'),
  View: t('editor.auto.previewAndRun'),
  aiSceneTitle: t('editor.auto.aiSceneGeneration'),
  Delete: t('editor.auto.delete'),
  Format: t('editor.auto.formatPainter'),
  Undo: t('editor.auto.undo'),
  Redo: t('editor.auto.redo'),
  ZoomOut: t('editor.auto.zoomOut'),
  ZoomIn: t('editor.auto.zoomIn'),
  MoveUpOneIndex: t('editor.auto.bringForward'),
  MoveDownOneIndex: t('editor.auto.sendBackward'),
  MoveFront: t('editor.auto.bringToFront'),
  MoveBack: t('editor.auto.sendToBack'),
  "Canvas.menu.Revolve": t('editor.auto.rotateClockwise'),
  "Canvas.menu.Reverse": t('editor.auto.rotateCounterclockwise'),
  "Canvas.menu.FlipVertical": t('editor.auto.flipVertical'),
  "Canvas.menu.FlipHorizontally": t('editor.auto.flipHorizontal'),
  "Canvas.menu.VerticalEquidistant": t('editor.auto.distributeVertically'),
  "Canvas.menu.HorizontalEquidistant": t('editor.auto.distributeHorizontally'),
  "Canvas.menu.topAlign": t('editor.auto.alignTop'),
  "Canvas.menu.bottomAlign": t('editor.auto.alignBottom'),
  "Canvas.menu.rightAlign": t('editor.auto.alignRight'),
  "Canvas.menu.leftAlign": t('editor.auto.alignLeft'),
  "Canvas.menu.AllSelect": t('editor.auto.selectAll'),
  "Canvas.menu.Lock": t('editor.auto.lock'),
  "Canvas.menu.UnLockAll": t('editor.auto.unlockAll'),
  "Canvas.menu.GroupTogether": t('editor.auto.group'),
  "Canvas.menu.UnGroup": t('editor.auto.ungroup')
};

/** 与演示站实时 DOM 对齐后的 IconFont 图标名 */
const ICON_FONT_OVERRIDES: Record<string, string> = {
  MoveFront: "icon-dingceng",
  MoveBack: "icon-zhiyudiceng1",
  "Canvas.menu.Revolve": "icon-shunshizhenxuanzhuan",
  "Canvas.menu.Reverse": "icon-nishizhenxuanzhuan",
  "Canvas.menu.FlipVertical": "icon-chuizhifanzhuan",
  "Canvas.menu.FlipHorizontally": "icon-shuipingfanzhuan",
  "Canvas.menu.VerticalEquidistant": "icon-chuizhidengjufenbu",
  "Canvas.menu.HorizontalEquidistant": "icon-shuipingdengjufenbu",
  "Canvas.menu.topAlign": "icon-jurassic_verticalalign-top",
  "Canvas.menu.bottomAlign": "icon-jurassic_verticalalign-bottom",
  "Canvas.menu.rightAlign": "icon-jurassic_horizalign-right",
  "Canvas.menu.leftAlign": "icon-jurassic_horizalign-left",
  "Canvas.menu.AllSelect": "icon-total_selection",
  "Canvas.menu.UnGroup": "icon-jiezu"
};

const ANT_ICON_COMPONENTS: Record<string, any> = {
  download: DownloadOutlined,
  appstore: AppstoreOutlined,
  thunderbolt: ThunderboltOutlined
};

const ICON_FONT_BUTTONS_20 = new Set([
  "DownloadLvgl",
  "ZoomOut",
  "MoveUpOneIndex",
  "MoveDownOneIndex",
  "MoveFront",
  "MoveBack"
]);

const ANT_ICON_BUTTONS_20 = new Set(["DownloadLvgl", "Template2D.title", "aiSceneTitle"]);

function iconName(btn: Record<string, any>) {
  return ICON_FONT_OVERRIDES[btn.key] || String(btn.icon || "");
}

function isSpriteIcon(btn: Record<string, any>) {
  return iconName(btn).startsWith("icon-");
}

function antIconComponent(btn: Record<string, any>) {
  return ANT_ICON_COMPONENTS[btn.icon] || DownloadOutlined;
}

function iconPixelSize(btn: Record<string, any>) {
  return ANT_ICON_BUTTONS_20.has(btn.key) || ICON_FONT_BUTTONS_20.has(btn.key) ? 20 : 22;
}

function iconSizeClass(btn: Record<string, any>) {
  return ANT_ICON_BUTTONS_20.has(btn.key) || ICON_FONT_BUTTONS_20.has(btn.key) ? "toolbar-icon-20" : "toolbar-icon-22";
}

function buttonClass(btn: Record<string, any>) {
  const out: Record<string, boolean> = {};
  if (btn.key === "Save") out["toolbar-action-save"] = true;
  if (btn.key === "View") out["toolbar-action-preview"] = true;
  if (btn.key === "aiSceneTitle") out["toolbar-action-ai"] = true;
  if (btn.key === "Delete") out["toolbar-action-danger"] = true;
  if (btn.action === "formatPainter" && props.activeAction === "formatPainter") out["toolbar-action-active"] = true;
  if (props.activeAction === btn.action && btn.action) out["toolbar-action-active"] = true;
  return out;
}

function buttonLabel(btn: Record<string, any>) {
  return btn.label || LABELS[btn.key] || btn.key;
}

function isDisabled(action: string) {
  if (action === "undo") return !props.hasUndo;
  if (action === "redo") return !props.hasRedo;
  if (action === "delete") return !props.canDelete;
  return false;
}
</script>
