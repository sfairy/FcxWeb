<template>
  <div class="ism-toolbox">
    <div class="toolbox-shell">
      <div class="toolbox-overview">
        <div class="toolbox-title">
          <span>{{ titleText }}</span>
          <span class="toolbox-count">{{ totalCount }}</span>
        </div>
        <a-input v-model:value="keyword" size="small" allow-clear :placeholder="$t('editor.auto.searchComponentsIconsNames')">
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
            <div v-if="!searchResults.length" class="toolbox-empty">{{ $t('editor.auto.noMatchingComponents') }}</div>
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
              >{{ $t('editor.auto.morePrefix') }}{{ group.items.length - 100 }})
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
          <div>{{ $t('editor.auto.typePrefix') }}{{ previewItem?.shape || previewItem?.type }}</div>
          <div v-if="previewItem?.defaultStyle?.position">{{ $t('editor.auto.defaultSizeLabel') }}{{ previewItem.defaultStyle.position.w }} × {{ previewItem.defaultStyle.position.h }}
          </div>
          <a-button type="primary" size="small" style="margin-top: 10px" @click="addFromPreview">{{ $t('editor.auto.addToCanvas') }}</a-button>
        </div>
      </div>
    </a-modal>

    <a-modal v-model:open="moreVisible" :title="$t('editor.auto.moreComponentsDialogTitle', { p0: moreTitle })" :footer="null" width="720px">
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
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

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
  "ism-view-pager-container": t('editor.auto.pageContainer'),
  "view-svg-text": t('editor.auto.text'),
  "view-svg-text-status": t('editor.auto.statusText'),
  "view-svg-image": t('editor.auto.image'),
  "view-svg-image-status": t('editor.auto.statusImage'),
  "view-svg-input-text": t('editor.auto.input'),
  "view-svg-switch": t('editor.auto.switch'),
  "view-svg-time": t('editor.auto.time'),
  "view-svg-variable": t('editor.auto.variable'),
  "view-svg-voice-status": t('editor.auto.voiceStatus'),
  "view-svg-user-status": t('editor.auto.userStatus'),
  "view-svg-sql-query": t('editor.auto.sqlQuery'),
  "view-svg-line": t('editor.auto.lineComponent'),
  "view-svg-html": "HTML",
  "view-svg-button": t('editor.auto.button'),
  "view-data-table": t('editor.auto.dataTable'),
  "view-real-data-table": t('editor.auto.realTimeTable'),
  "view-device-real-data-table": t('editor.auto.deviceRealTimeTable'),
  "view-progress-bars": t('editor.auto.progressBar'),
  "view-3d-model": t('editor.auto.model3d'),
  "view-barrage": t('editor.auto.scrollingMarquee'),
  "ism-view-pdf": "PDF",
  "ism-view-docx": "Word",
  "ism-view-xls": "Excel",
  "ism-view-sql-xls": t('editor.auto.sqlReport'),
  "ism-view-weather": t('editor.auto.weather'),
  "ism-view-url": t('editor.auto.webPage'),
  "view-com-box-status": t('editor.auto.comboBox'),
  "view-drop-down": t('editor.auto.dropdown'),
  "view-menu-nav": t('editor.auto.navigationMenu'),
  "view-slide": t('editor.auto.carouselComponent'),
  "view-slider": t('editor.auto.slider'),
  "ism-view-base-video": t('editor.auto.video'),
  "ism-view-play-video-list": t('editor.auto.videoList'),
  "ism-view-play-history-video-list": t('editor.auto.historyVideoList'),
  "ism-view-history-images-list": t('editor.auto.historyImageList'),
  "ism-view-snap-history-video-list": t('editor.auto.capturedHistoryVideo'),
  "view-svg-login-user-name": t('editor.auto.loginUsername'),
  "view-svg-login-password": t('editor.auto.loginPassword'),
  "view-svg-login-button": t('editor.auto.loginButton'),
  "view-svg-login-out-button": t('editor.auto.logOut'),
  "view-svg-map-gis": t('editor.auto.gisMap'),
  "view-svg-map-indoor": t('editor.auto.indoorMap'),
  "view-svg-map-1": t('editor.auto.map2d'),
  "view-svg-map-3d": t('editor.auto.map3d'),
  "ism-remote-component": t('editor.auto.remoteComponent'),
  "ism-mes-table": t('editor.auto.mesTable')
};

const mainGroups = computed(() => {
  const groups: any[] = create2DToolboxGroups(false);
  const sys = createSystemImageGroups();
  for (const g of sys) {
    groups.push({ key: `sys-${g.key}`, titleKey: g.titleKey, items: g.items, title: t('editor.auto.systemGalleryTabLabel', { p0: g.key }) });
  }
  return groups;
});

const groups = computed<any[]>(() => {
  switch (props.menuKey) {
    case "ISMPageCanvas":
      return [{ key: "pageCanvas", get title() { return t('editor.auto.pageElements'); }, items: PAGE_CANVAS_ITEMS }];
    case "ISMDiyToolBox":
      return [
        {
          key: "userMaterials",
          title: t('editor.auto.localUploadedAsset'),
          items: props.userMaterials.length
            ? props.userMaterials
            : pageCanvasFallback()
        },
        {
          key: "webComponentGroup",
          title: t('editor.auto.webComponent'),
          items: props.webComponents.length
            ? props.webComponents.map((w: any) => ({ ...w, shape: "ism-remote-component", text: w.name || w.Title || w.title || t('editor.auto.remoteComponent') }))
            : (create2DToolboxGroups(false).find((g) => g.key === "webComponentGroup")?.items || [])
        }
      ];
    case "ISMMESToolBox": {
      const mes = mainGroups.value.filter((g) => g.key === "MesStandard" || /mes/i.test(g.key));
      return mes.length ? mes : [{ key: "MesStandard", get title() { return t('editor.auto.mesStandard'); }, items: mainGroups.value.flatMap((g) => g.items).slice(0, 30) }];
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
    ISMToolBox: t('editor.auto.componentLibrary'),
    ISMPageCanvas: t('editor.auto.pageElements'),
    ISMDiyToolBox: t('editor.auto.customComponent'),
    ISMMESToolBox: t('editor.auto.mesToolbox'),
    ISMBigScreenChartBox: t('editor.auto.dashboardChartLibrary')
  };
  return map[props.menuKey] || t('editor.auto.componentLibrary');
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
    Base: t('editor.auto.standard'),
    Video: t('editor.auto.video'),
    login: t('editor.auto.login'),
    Diagram: t('editor.auto.drawingShape'),
    Map: t('editor.auto.map'),
    HistoryCharts: t('editor.auto.historyChart'),
    Charts: t('editor.auto.standardCharts'),
    MesStandard: t('editor.auto.mesStandard'),
    Arrows: t('editor.auto.arrow'),
    Electric: t('editor.auto.electricalControl'),
    "bigScreen.Container": t('editor.auto.dashboardBorders'),
    "bigScreen.Decorate": t('editor.auto.dashboardDecorations'),
    "bigScreen.BackgroundBar": t('editor.auto.backgroundBar'),
    "bigScreen.Edging1": t('editor.auto.decorationBorder1'),
    "bigScreen.Edging2": t('editor.auto.decorationBorder2'),
    "bigScreen.Edging3": t('editor.auto.decorationBorder3'),
    "bigScreen.3D_MODEL": t('editor.auto.model3d'),
    "bigScreen.TeIcon": t('editor.auto.techIcon'),
    "bigScreen.Illustration": t('editor.auto.illustration'),
    "device.Container": t('editor.auto.deviceContainer'),
    webComponentGroup: "WebComponent",
    bigScreenCharts: t('editor.auto.dashboardCharts'),
    pageCanvas: t('editor.auto.pageElements'),
    userMaterials: t('editor.auto.localUploadedAsset')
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
