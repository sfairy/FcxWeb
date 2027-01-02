<template>
  <div class="ism-toolbox">
    <div class="toolbox-shell">
      <div class="toolbox-overview">
        <div class="toolbox-title">
          <span>{{ titleText }}</span>
          <span class="toolbox-count">{{ totalCount }}</span>
        </div>
        <a-input v-model:value="keyword" size="small" allow-clear :placeholder="$t('editor.auto.1b5ba1c8d0')">
          <template #prefix><span>🔍</span></template>
        </a-input>
      </div>
      <div class="toolbox-panel">
        <template v-if="keyword.trim()">
          <div class="toolbox-search-results">
            <div v-for="entry in searchResults" :key="entry.uid" class="toolbox-grid-item" @click="emit('add', entry.item)">
              <div class="toolbox-item-thumb" :title="labelOf(entry.item)" @click.stop="openPreview(entry.item)">
                <img v-if="entry.item.imageURL" :src="entry.item.imageURL" :alt="labelOf(entry.item)" draggable="false" />
                <IconFont v-else-if="isFontIcon(entry.item.icon)" :type="entry.item.icon" />
                <span v-else class="toolbox-thumb-glyph">{{ glyphOf(entry.item) }}</span>
              </div>
              <span class="toolbox-item-label">{{ labelOf(entry.item) }}</span>
            </div>
            <div v-if="!searchResults.length" class="toolbox-empty">{{ $t('editor.auto.a58c719810') }}</div>
          </div>
        </template>
        <template v-else>
          <div v-for="group in groups" :key="group.key" class="toolbox-group" :class="{ collapsed: collapsed[group.key] }">
            <button type="button" class="toolbox-group-header" @click="collapsed[group.key] = !collapsed[group.key]">
              <span class="toolbox-group-arrow">{{ collapsed[group.key] ? "▸" : "▾" }}</span>
              <span class="toolbox-group-title">{{ groupTitle(group) }}</span>
              <span class="toolbox-group-count">{{ group.items.length }}</span>
            </button>
            <div v-show="!collapsed[group.key]" class="toolbox-grid">
              <div
                v-for="(item, idx) in visibleItems(group)"
                :key="`${group.key}-${idx}-${item.shape || item.type || item.name}`"
                class="toolbox-grid-item"
                draggable="true"
                :title="labelOf(item)"
                @click="emit('add', item)"
                @dragstart="onDragStart($event, item)"
                @dblclick="openPreview(item)"
              >
                <div class="toolbox-item-thumb" :title="labelOf(item)" @click.stop="openPreview(item)">
                  <img v-if="item.imageURL" :src="item.imageURL" :alt="labelOf(item)" draggable="false" />
                  <IconFont v-else-if="isFontIcon(item.icon)" :type="item.icon" />
                  <span v-else class="toolbox-thumb-glyph">{{ glyphOf(item) }}</span>
                </div>
                <span class="toolbox-item-label">{{ labelOf(item) }}</span>
              </div>
              <button
                v-if="group.items.length > 100"
                type="button"
                class="toolbox-more-btn"
                @click="openMore(group)"
              >{{ $t('editor.auto.8122cfa18b') }}{{ group.items.length - 100 }})
              </button>
            </div>
          </div>
        </template>
      </div>
    </div>

    <a-modal v-model:open="previewVisible" :title="previewTitle" :footer="null" width="460px">
      <div class="toolbox-preview-box">
        <div class="toolbox-preview-thumb">
          <img v-if="previewItem?.imageURL" :src="previewItem.imageURL" :alt="previewTitle" />
          <IconFont v-else-if="previewItem && isFontIcon(previewItem.icon)" :type="previewItem.icon" />
          <span v-else>{{ glyphOf(previewItem) }}</span>
        </div>
        <div class="toolbox-preview-meta">
          <div><strong>{{ previewTitle }}</strong></div>
          <div>{{ $t('editor.auto.8f3e9e1fe7') }}{{ previewItem?.shape || previewItem?.type }}</div>
          <div v-if="previewItem?.defaultStyle?.position">{{ $t('editor.auto.db619abd54') }}{{ previewItem.defaultStyle.position.w }} × {{ previewItem.defaultStyle.position.h }}
          </div>
          <a-button type="primary" size="small" style="margin-top: 10px" @click="addFromPreview">{{ $t('editor.auto.a88f7dd203') }}</a-button>
        </div>
      </div>
    </a-modal>

    <a-modal v-model:open="moreVisible" :title="`${moreTitle} - 更多组件`" :footer="null" width="720px">
      <div class="toolbox-more-grid">
        <div
          v-for="(item, idx) in moreItems"
          :key="`more-${idx}`"
          class="toolbox-grid-item"
          draggable="true"
          @click="emit('add', item); moreVisible = false"
          @dragstart="onDragStart($event, item)"
        >
          <div class="toolbox-item-thumb">
            <img v-if="item.imageURL" :src="item.imageURL" :alt="labelOf(item)" draggable="false" />
            <IconFont v-else-if="isFontIcon(item.icon)" :type="item.icon" />
            <span v-else class="toolbox-thumb-glyph">{{ glyphOf(item) }}</span>
          </div>
          <span class="toolbox-item-label">{{ labelOf(item) }}</span>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import {
  create2DToolboxGroups,
  createSystemImageGroups,
  PAGE_CANVAS_ITEMS
} from "@/views/device/editor/shared/componentRegistry";

defineOptions({ name: "Editor2DToolboxPanel" });

const props = withDefaults(
  defineProps<{
    menuKey?: string;
    webComponents?: any[];
    userMaterials?: any[];
  }>(),
  { menuKey: "ISMToolBox", webComponents: () => [], userMaterials: () => [] }
);

const emit = defineEmits<{
  (e: "add", item: any): void;
  (e: "drag-item", item: any, event: DragEvent): void;
}>();

const keyword = ref("");
const collapsed = reactive<Record<string, boolean>>({});
const previewVisible = ref(false);
const previewItem = ref<any>(null);
const moreVisible = ref(false);
const moreTitle = ref("");
const moreItems = ref<any[]>([]);

const LABELS: Record<string, string> = {
  "ism-view-pager-container": "页面容器",
  "view-svg-text": "文本",
  "view-svg-text-status": "状态文本",
  "view-svg-image": "图片",
  "view-svg-image-status": "状态图片",
  "view-svg-input-text": "输入框",
  "view-svg-switch": "开关",
  "view-svg-time": "时间",
  "view-svg-variable": "变量",
  "view-svg-voice-status": "语音状态",
  "view-svg-user-status": "用户状态",
  "view-svg-sql-query": "SQL 查询",
  "view-svg-line": "线",
  "view-svg-html": "HTML",
  "view-svg-button": "按钮",
  "view-data-table": "数据表格",
  "view-real-data-table": "实时表格",
  "view-device-real-data-table": "设备实时表格",
  "view-progress-bars": "进度条",
  "view-3d-model": "3D 模型",
  "view-barrage": "滚动字幕",
  "ism-view-pdf": "PDF",
  "ism-view-docx": "Word",
  "ism-view-xls": "Excel",
  "ism-view-sql-xls": "SQL 报表",
  "ism-view-weather": "天气",
  "ism-view-url": "网页",
  "view-com-box-status": "组合框",
  "view-drop-down": "下拉框",
  "view-menu-nav": "导航菜单",
  "view-slide": "轮播",
  "view-slider": "滑块",
  "ism-view-base-video": "视频",
  "ism-view-play-video-list": "视频列表",
  "ism-view-play-history-video-list": "历史视频列表",
  "ism-view-history-images-list": "历史图片列表",
  "ism-view-snap-history-video-list": "抓拍历史视频",
  "view-svg-login-user-name": "登录用户名",
  "view-svg-login-password": "登录密码",
  "view-svg-login-button": "登录按钮",
  "view-svg-login-out-button": "退出登录",
  "view-svg-map-gis": "GIS 地图",
  "view-svg-map-indoor": "室内地图",
  "view-svg-map-1": "2D 地图",
  "view-svg-map-3d": "3D 地图",
  "ism-remote-component": "远程组件",
  "ism-mes-table": "MES 表格"
};

const mainGroups = computed(() => {
  const groups: any[] = create2DToolboxGroups(false);
  const sys = createSystemImageGroups();
  for (const g of sys) {
    groups.push({ key: `sys-${g.key}`, titleKey: g.titleKey, items: g.items, title: `系统图库-${g.key}` });
  }
  return groups;
});

const groups = computed<any[]>(() => {
  switch (props.menuKey) {
    case "ISMPageCanvas":
      return [{ key: "pageCanvas", title: "页面元素", items: PAGE_CANVAS_ITEMS }];
    case "ISMDiyToolBox":
      return [
        {
          key: "userMaterials",
          title: "本地上传素材",
          items: props.userMaterials.length
            ? props.userMaterials
            : pageCanvasFallback()
        },
        {
          key: "webComponentGroup",
          title: "WebComponent 组件",
          items: props.webComponents.length
            ? props.webComponents.map((w: any) => ({ ...w, shape: "ism-remote-component", text: w.name || w.Title || w.title || "远程组件" }))
            : (create2DToolboxGroups(false).find((g) => g.key === "webComponentGroup")?.items || [])
        }
      ];
    case "ISMMESToolBox": {
      const mes = mainGroups.value.filter((g) => g.key === "MesStandard" || /mes/i.test(g.key));
      return mes.length ? mes : [{ key: "MesStandard", title: "MES 标准", items: mainGroups.value.flatMap((g) => g.items).slice(0, 30) }];
    }
    case "ISMBigScreenChartBox":
      return create2DToolboxGroups(true);
    default:
      return mainGroups.value;
  }
});

function pageCanvasFallback() {
  return PAGE_CANVAS_ITEMS;
}

const titleText = computed(() => {
  const map: Record<string, string> = {
    ISMToolBox: "组件库",
    ISMPageCanvas: "页面元素",
    ISMDiyToolBox: "自定义组件",
    ISMMESToolBox: "MES 工具箱",
    ISMBigScreenChartBox: "大屏图表库"
  };
  return map[props.menuKey] || "组件库";
});

const totalCount = computed(() => groups.value.reduce((sum, g) => sum + g.items.length, 0));

const searchResults = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  if (!kw) return [];
  const seen = new Set<string>();
  const out: Array<{ uid: string; item: any }> = [];
  for (const group of groups.value) {
    for (const item of group.items) {
      const label = labelOf(item);
      const text = `${label} ${item.shape || ""} ${item.type || ""} ${item.text || ""} ${group.key}`.toLowerCase();
      if (!text.includes(kw)) continue;
      const uid = `${group.key}:${item.shape || item.name}:${item.imageURL || ""}:${item.label || ""}`;
      if (seen.has(uid)) continue;
      seen.add(uid);
      out.push({ uid, item });
    }
  }
  return out;
});

function isFontIcon(icon?: string) {
  return Boolean(icon && icon.startsWith("icon-"));
}

function glyphOf(item: any) {
  const shape = String(item?.shape || item?.type || "");
  if (/arrow/.test(shape)) return "➤";
  if (/rect|box/.test(shape)) return "▭";
  if (/circle/.test(shape)) return "●";
  if (/triangle/.test(shape)) return "▲";
  if (/text/.test(shape)) return "T";
  if (/image|png/.test(shape)) return "🖼";
  if (/chart/.test(shape)) return "📊";
  if (/map/.test(shape)) return "🗺";
  if (/border|container/.test(shape)) return "▣";
  if (/decoration/.test(shape)) return "✦";
  return "◆";
}

function labelOf(item: any) {
  const raw = String(item?.label || item?.text || item?.name || item?.shape || item?.type || "");
  if (LABELS[raw]) return LABELS[raw];
  if (LABELS[item?.shape]) return LABELS[item.shape];
  if (raw.startsWith("configComponent.") || raw.startsWith("displayConfig.")) {
    const last = raw.split(".").pop() || raw;
    return last.replace(/([a-z])([A-Z])/g, "$1 $2");
  }
  return raw;
}

function groupTitle(group: any) {
  if (group.title) return group.title;
  const raw = String(group.titleKey || group.key);
  const keyMap: Record<string, string> = {
    Base: "标准",
    Video: "视频",
    login: "登录",
    Diagram: "绘图图形",
    Map: "地图",
    HistoryCharts: "历史图表",
    Charts: "常规图表",
    MesStandard: "MES 标准",
    Arrows: "箭头",
    Electric: "电控",
    "bigScreen.Container": "大屏边框",
    "bigScreen.Decorate": "大屏装饰",
    "bigScreen.BackgroundBar": "背景条",
    "bigScreen.Edging1": "边饰 1",
    "bigScreen.Edging2": "边饰 2",
    "bigScreen.Edging3": "边饰 3",
    "bigScreen.3D_MODEL": "3D 模型",
    "bigScreen.TeIcon": "科技图标",
    "bigScreen.Illustration": "插画",
    "device.Container": "设备容器",
    webComponentGroup: "WebComponent",
    bigScreenCharts: "大屏图表",
    pageCanvas: "页面元素",
    userMaterials: "本地上传素材"
  };
  return keyMap[raw] || keyMap[group.key] || raw.split(".").pop() || raw;
}

function visibleItems(group: any) {
  return group.items.slice(0, 100);
}

function openPreview(item: any) {
  previewItem.value = item;
  previewVisible.value = true;
}

const previewTitle = computed(() => (previewItem.value ? labelOf(previewItem.value) : ""));

function addFromPreview() {
  if (previewItem.value) emit("add", previewItem.value);
  previewVisible.value = false;
}

function openMore(group: any) {
  moreTitle.value = groupTitle(group);
  moreItems.value = group.items.slice(100);
  moreVisible.value = true;
}

function onDragStart(event: DragEvent, item: any) {
  event.dataTransfer?.setData("application/x-ism2d-component", JSON.stringify(item));
  if (event.dataTransfer) event.dataTransfer.effectAllowed = "copy";
  emit("drag-item", item, event);
}
</script>
