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
                :aria-label="`图标: ${btn.icon || btn.key}`"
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
    saveStatus: "已保存",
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
  Import: "导入",
  Export: "导出",
  Save: "保存",
  DownloadLvgl: "下载到LVGL运行时",
  PicTemplete: "图库",
  "Template2D.title": "2D 模板",
  View: "预览运行",
  aiSceneTitle: "AI 场景生成",
  Delete: "删除",
  Format: "格式刷",
  Undo: "撤销",
  Redo: "重做",
  ZoomOut: "缩小",
  ZoomIn: "放大",
  MoveUpOneIndex: "上移一层",
  MoveDownOneIndex: "下移一层",
  MoveFront: "置顶",
  MoveBack: "置底",
  "Canvas.menu.Revolve": "顺时针旋转",
  "Canvas.menu.Reverse": "逆时针旋转",
  "Canvas.menu.FlipVertical": "垂直翻转",
  "Canvas.menu.FlipHorizontally": "水平翻转",
  "Canvas.menu.VerticalEquidistant": "垂直等距",
  "Canvas.menu.HorizontalEquidistant": "水平等距",
  "Canvas.menu.topAlign": "顶对齐",
  "Canvas.menu.bottomAlign": "底对齐",
  "Canvas.menu.rightAlign": "右对齐",
  "Canvas.menu.leftAlign": "左对齐",
  "Canvas.menu.AllSelect": "全选",
  "Canvas.menu.Lock": "锁定",
  "Canvas.menu.UnLockAll": "解锁全部",
  "Canvas.menu.GroupTogether": "组合",
  "Canvas.menu.UnGroup": "解组"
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
