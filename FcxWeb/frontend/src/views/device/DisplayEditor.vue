<template>
  <section class="ism-editor-page ant-layout">
    <header class="ant-layout-header ism-editor-header">
      <div id="toolbox">
        <input ref="importInput" type="file" accept=".json,.fcx2d.json,application/json,text/plain" hidden @change="onImportFile" />
        <div class="editor-toolbar-card ant-card ant-card-bordered">
          <div class="ant-card-body" style="padding: 0; border: 0">
            <Editor2DToolbar
              :zoom-percent="zoomPercent"
              :dirty="dirty"
              :save-status="saveStatus"
              :has-selection="selectedIds.length > 0"
              :has-undo="undoStack.length > 0"
              :has-redo="redoStack.length > 0"
              :can-delete="selectedIds.length > 0"
              :active-action="isFormatPainter ? 'formatPainter' : ''"
              @action="onToolbarAction"
            />
          </div>
        </div>
      </div>
    </header>

    <section class="ism-editor-main-layout ant-layout ant-layout-has-sider">
      <aside
        class="ant-layout-sider ant-layout-sider-dark"
        :style="leftCollapsed ? hiddenSiderStyle : leftSiderStyle"
      >
        <div class="ant-layout-sider-children">
          <div class="editor-toolbox-card ant-card ant-card-bordered">
            <div class="ant-card-head">
              <div class="ant-card-head-wrapper">
                <div class="ant-card-head-title">{{ $t('editor.auto.toolbox') }}</div>
                <div class="ant-card-extra">
                  <button
                    type="button"
                    class="panel-header-toggle ant-btn ant-btn-link"
                    :aria-label="$t('editor.auto.collapseToolboxAria')"
                    :aria-expanded="!leftCollapsed"
                    @click="leftCollapsed = true"
                  >
                    <LeftOutlined />
                  </button>
                </div>
              </div>
            </div>
            <div class="ant-card-body">
              <section class="ism-editor-toolbox-layout ant-layout ant-layout-has-sider">
                <aside class="editor-toolbox-rail ant-layout-sider ant-layout-sider-dark">
                  <div class="ant-layout-sider-children">
                    <ul role="menu" class="editor-toolbox-menu ant-menu ant-menu-inline ant-menu-root ant-menu-light">
                      <li
                        v-for="menu in leftMenus"
                        :key="menu.key"
                        role="menuitem"
                        class="ant-menu-item"
                        :class="{ 'ant-menu-item-selected': activeMenu === menu.key }"
                        :title="menuTitle(menu)"
                        :aria-label="menuTitle(menu)"
                        @click="selectMenu(menu.key)"
                      >
                        <i class="anticon" style="font-size: 20px">
                          <IconFont :type="menuIconfont(menu)" />
                        </i>
                      </li>
                    </ul>
                  </div>
                </aside>
                <main class="ism-editor-toolbox-content ant-layout-content">
                  <ResourcePanel
                    v-if="activeMenu === 'ISMResources'"
                    :pages="pages"
                    :current-page-id="currentPageId"
                    :current-page-name="currentPage?.name || ''"
                    :cells="currentPage?.cells || []"
                    :selected-ids="selectedIds"
                    @select-page="switchPage"
                    @add-page="openAddPage(false)"
                    @add-login-page="openAddPage(true)"
                    @rename-page="openRenamePage"
                    @copy-page="copyPage"
                    @set-home="setHome"
                    @delete-page="deletePage"
                    @sort-pages="sortPages"
                    @select-cell="locateCell"
                  />
                  <ToolboxPanel v-else :menu-key="activeMenu" :web-components="webComponents" :user-materials="userMaterials" @add="addFromPaletteClick" />
                </main>
              </section>
            </div>
          </div>
        </div>
      </aside>

      <aside
        v-show="leftCollapsed"
        class="panel-edge-anchor panel-edge-anchor-left ant-layout-sider ant-layout-sider-dark ant-layout-sider-zero-width"
      >
        <div class="ant-layout-sider-children">
          <button
            type="button"
            class="panel-edge-toggle panel-edge-toggle-left"
            :aria-label="$t('editor.auto.expandToolboxAria')"
            @click="leftCollapsed = false"
          >
            <RightOutlined />
          </button>
        </div>
      </aside>

      <main class="ISMCanvas ant-layout-content" style="height: 100%">
        <div class="ant-spin-nested-loading" style="height: 100%">
          <div class="ant-spin-container" style="height: 100%; position: relative">
            <EditorCanvas
              ref="canvasRef"
              :page="currentPage"
              :selected-ids="selectedIds"
              :zoom="zoom"
              :show-grid="showGrid"
              :show-guides="showGuides"
              :show-minimap="showMinimap"
              :snap="snapEnabled"
              :is-format-painter="isFormatPainter"
              @select="onSelectCells"
              @before-change="pushHistory"
              @change="markDirty"
              @drop-component="onDropComponent"
              @cell-dblclick="onCellDblClick"
              @context-action="onContextAction"
              @node-trigger="onNodeTrigger"
              @node-navigate="onNodeNavigate"
            />
            <div v-if="loading" class="canvas-loading-mask"><span class="spinner"></span><span>{{ $t('editor.auto.loadingConfigurationData') }}</span></div>
          </div>
        </div>
      </main>

      <aside
        class="ant-layout-sider ant-layout-sider-dark"
        :style="rightCollapsed ? hiddenSiderStyle : rightSiderStyle"
      >
        <div class="ant-layout-sider-children">
          <div class="editor-properties-card ant-card ant-card-bordered">
            <div class="ant-card-head">
              <div class="ant-card-head-wrapper">
                <div class="ant-card-head-title">{{ $t('editor.auto.properties') }}</div>
                <div class="ant-card-extra">
                  <button
                    type="button"
                    class="panel-header-toggle ant-btn ant-btn-link"
                    :aria-label="$t('editor.auto.collapsePropertiesAria')"
                    :aria-expanded="!rightCollapsed"
                    @click="rightCollapsed = true"
                  >
                    <RightOutlined />
                  </button>
                </div>
              </div>
            </div>
            <div class="ant-card-body">
              <div class="ism-properties-panel editor-properties-content">
                <PropertiesPanel
                  :page="currentPage"
                  :selected-ids="selectedIds"
                  :pages="pages"
                  :scripts="scripts"
                  :sql-reports="sqlReports"
                  @change="markDirty"
                  @open-gallery="openGalleryFor"
                  @open-device-data="openDeviceDataDialog"
                  @open-link-dialog="openLinkDialog"
                />
              </div>
            </div>
          </div>
        </div>
      </aside>

      <aside
        v-show="rightCollapsed"
        class="panel-edge-anchor panel-edge-anchor-right ant-layout-sider ant-layout-sider-dark ant-layout-sider-zero-width"
      >
        <div class="ant-layout-sider-children">
          <button
            type="button"
            class="panel-edge-toggle panel-edge-toggle-right"
            :aria-label="$t('editor.auto.expandPropertiesAria')"
            @click="rightCollapsed = false"
          >
            <LeftOutlined />
          </button>
        </div>
      </aside>
    </section>

    <!-- 页面名称弹窗 -->
    <a-modal v-model:open="pageDialog.visible" :title="pageDialog.mode === 'add' ? (pageDialog.isLogin ? $t('editor.auto.newLoginPage') : $t('editor.auto.newPageLabel')) : $t('editor.auto.renamePage')" width="420px" @ok="confirmPageDialog">
      <a-input ref="pageDialogInput" v-model:value="pageDialog.name" :placeholder="$t('editor.auto.pleaseEnterAPageName')" maxlength="40" @press-enter="confirmPageDialog" />
    </a-modal>

    <SystemImageDialog v-model:open="gallery.open" :media-type="gallery.mediaType" @select="onGallerySelect" />
    <SystemVideoDialog v-model:open="videoDialog.open" @select="onVideoSelect" />
    <DeviceDataModelDialog v-model:open="deviceDialog.open" :device-sn="deviceDialog.deviceSN" @update:device-sn="onDeviceSnUpdate" @select="onDevicePointSelect" />
    <LinkDialog v-model:open="linkDialog.open" :link="linkDialog.link" :pages="pages" />
    <AiSceneDialog v-model:open="aiDialog.open" @apply="applyAiScene" />
    <Template2DPicker v-model:open="templateDialog.open" :has-components="(currentPage?.cells?.length || 0) > 0" @apply="applyTemplate" />
    <RuntimeDownloadModal v-model:open="lvglDialog.open" :model-id="uid" />
    <CodeEditorDialog v-model:open="codeDialog.open" v-model:model-value="codeDialog.value" :title="codeDialog.title" :mode="codeDialog.mode" @confirm="onCodeConfirm" />

    <a-modal v-model:open="jsonDialog.open" :title="$t('editor.auto.currentPageJson')" width="760px" :footer="null" @cancel="jsonDialog.open = false">
      <div class="json-viewer">
        <div class="json-viewer-actions">
          <a-button size="small" @click="jsonDialog.open = false">{{ $t('editor.auto.close') }}</a-button>
          <a-button size="small" @click="openJsonEditor">{{ $t('editor.auto.editJson') }}</a-button>
          <a-button size="small" type="primary" @click="copyJson">{{ $t('editor.auto.copyJson') }}</a-button>
        </div>
        <pre class="json-viewer-pre">{{ jsonPreview }}</pre>
      </div>
    </a-modal>

    <a-modal v-model:open="helpDialog.open" :title="$t('editor.auto.helpAndAbout')" width="620px" :footer="null" @cancel="helpDialog.open = false">
      <div class="help-content">
        <h4>{{ $t('editor.auto.configurationEditor2d') }}</h4>
        <p>{{ $t('editor.auto.editor2dLayoutHelp') }}</p>
        <ul>
          <li>{{ $t('editor.auto.editor2dToolbarHelp') }}</li>
          <li>{{ $t('editor.auto.shortcutsHelp') }}</li>
          <li>{{ $t('editor.auto.contextMenuHelp') }}</li>
          <li>{{ $t('editor.auto.componentPropertiesHelp') }}</li>
        </ul>
        <p class="help-version">{{ $t('editor.auto.nativeAlignedEditionNote') }}</p>
      </div>
    </a-modal>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import { onBeforeRouteLeave, useRoute, useRouter } from "vue-router";
import { LeftOutlined, RightOutlined } from "@ant-design/icons-vue";
import { confirm, message } from "@/utils/feedback";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as ScriptApi from "@/api/services/ScriptApi";
import * as SqlReportApi from "@/api/services/SqlReportApi";
import { encryptSm, decryptSm } from "@/utils/modules/Sm4Crypto";
import DEMO2D_STARTER from "./editor/shared/generated/demo2dStarter.json";
import Editor2DToolbar from "./editor2d/EditorToolbar.vue";
import ToolboxPanel from "./editor2d/ToolboxPanel.vue";
import ResourcePanel from "./editor2d/ResourcePanel.vue";
import EditorCanvas from "./editor2d/EditorCanvas.vue";
import PropertiesPanel from "./editor2d/PropertiesPanel.vue";
import SystemImageDialog from "./editor2d/dialogs/SystemImageDialog.vue";
import SystemVideoDialog from "./editor2d/dialogs/SystemVideoDialog.vue";
import DeviceDataModelDialog from "./editor2d/dialogs/DeviceDataModelDialog.vue";
import LinkDialog from "./editor2d/dialogs/LinkDialog.vue";
import AiSceneDialog from "./editor2d/dialogs/AiSceneDialog.vue";
import Template2DPicker from "./editor2d/dialogs/Template2DPicker.vue";
import RuntimeDownloadModal from "./editor2d/dialogs/RuntimeDownloadModal.vue";
import CodeEditorDialog from "./editor2d/dialogs/CodeEditorDialog.vue";
import {
  EDITOR_REFERENCE,
  build2DTemplateScene,
  create2DToolboxGroups,
  get2DComponentMeta
} from "./editor/shared/componentRegistry";
import {
  cellBounds,
  clone2DCell,
  create2DCellFromShape,
  createEmpty2DPage,
  deepClone,
  extractPageList,
  makeId,
  normalize2DCell,
  normalize2DPayload,
  parseMaybeJson,
  serialize2DScene
} from "./editor/shared/displayPayload";
import type { Display2DPageModel, ISM2DCell } from "./editor/shared/legacyTypes";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "DisplayEditor" });

interface Snapshot2D {
  layer: any;
  cells: ISM2DCell[];
}

const route = useRoute();
const router = useRouter();
const uid = computed(() => String(route.params.uid || ""));

const pages = ref<Display2DPageModel[]>([]);
const currentPageId = ref("");
const selectedIds = ref<string[]>([]);
const modelName = ref("");
const loading = ref(false);
const saving = ref(false);
const dirty = ref(false);
const saveStatus = ref(t('editor.auto.saved'));
const zoom = ref(1);
const showGrid = ref(true);
const showGuides = ref(true);
const showMinimap = ref(false);
const snapEnabled = ref(true);
const leftCollapsed = ref(false);
const rightCollapsed = ref(true);
const activeMenu = ref("ISMResources");
const PANEL_WIDTH = 430;
const leftSiderStyle = {
  flex: `0 0 ${PANEL_WIDTH}px`,
  maxWidth: `${PANEL_WIDTH}px`,
  minWidth: `${PANEL_WIDTH}px`,
  width: `${PANEL_WIDTH}px`,
  background: "#fff",
  position: "relative" as const
};
const rightSiderStyle = { ...leftSiderStyle };
const hiddenSiderStyle = { display: "none" };
const undoStack = ref<Snapshot2D[]>([]);
const redoStack = ref<Snapshot2D[]>([]);
const isFormatPainter = ref(false);
const formatStyle = ref<any>(null);
const clipboardCell = ref<ISM2DCell | null>(null);
const scripts = ref<any[]>([]);
const sqlReports = ref<any[]>([]);
const webComponents = ref<any[]>([]);
const userMaterials = ref<any[]>([]);
const connectVisible = ref(false);
const canvasRef = ref<any>(null);
const importInput = ref<HTMLInputElement | null>(null);
const pageDialogInput = ref<any>(null);

const pageDialog = reactive({ visible: false, mode: "add" as "add" | "rename", isLogin: false, pageId: "", name: "" });
const gallery = reactive<{ open: boolean; mediaType: "image" | "page"; target: "page" | "cell" }>({ open: false, mediaType: "image", target: "page" });
const videoDialog = reactive({ open: false });
const deviceDialog = reactive<{ open: boolean; deviceSN: string; context: any }>({ open: false, deviceSN: "", context: null });
const linkDialog = reactive<{ open: boolean; link: any }>({ open: false, link: null });
const aiDialog = reactive({ open: false });
const templateDialog = reactive({ open: false });
const lvglDialog = reactive({ open: false });
const jsonDialog = reactive({ open: false });
const helpDialog = reactive({ open: false });
const codeDialog = reactive<{ open: boolean; value: string; title: string; mode: "json" | "javascript" | "sql"; context: any }>({
  open: false,
  value: "",
  title: "",
  mode: "json",
  context: null
});

const leftMenus: any[] = EDITOR_REFERENCE?.editor2d?.leftMenus || [
  { key: "ISMResources", titleKey: "PageIcoTitle", icon: "icon-iconset0335" },
  { key: "ISMToolBox", titleKey: "ToolIcoTitle", icon: "icon-zuhe" },
  { key: "ISMPageCanvas", titleKey: "ToolIcoPageCanvasTitle", icon: "icon-pingmu" },
  { key: "ISMDiyToolBox", titleKey: "ToolIcoDiyTitle", icon: "icon-diy" },
  { key: "ISMMESToolBox", titleKey: "ToolIcoMESTitle", icon: "icon-mes" },
  { key: "ISMBigScreenChartBox", titleKey: "ToolIcoBigScreenChartTitle", icon: "icon-chart-big-screen" }
];
const MENU_ICON_OVERRIDES: Record<string, string> = {
  ISMResources: "icon-iconset0335",
  ISMToolBox: "icon-zujianku",
  ISMPageCanvas: "icon-yemianyuansu",
  ISMDiyToolBox: "icon-zu",
  ISMMESToolBox: "icon-MES",
  ISMBigScreenChartBox: "icon-dapingzujian-dapingzujian"
};
function menuIconfont(menu: any) {
  return MENU_ICON_OVERRIDES[menu?.key] || menu?.icon || "icon-zuhe";
}

const MENU_TITLES: Record<string, string> = {
  ISMResources: t('editor.auto.pageResources'),
  ISMToolBox: t('editor.auto.componentLibrary'),
  ISMPageCanvas: t('editor.auto.pageElements'),
  ISMDiyToolBox: t('editor.auto.customComponent'),
  ISMMESToolBox: t('editor.auto.mesToolbox'),
  ISMBigScreenChartBox: t('editor.auto.dashboardChartLibrary')
};
function menuTitle(menu: any) {
  return menu ? MENU_TITLES[menu.key] || menu.key : t('editor.auto.componentLibrary');
}

const currentPage = computed<Display2DPageModel | null>(() => pages.value.find((p) => p.id === currentPageId.value) || null);
const zoomPercent = computed(() => Math.round(zoom.value * 100));

const jsonPreview = computed(() => {
  if (!currentPage.value) return "{}";
  const scene = serialize2DScene(currentPage.value.layer, currentPage.value.cells);
  return JSON.stringify({ pageId: currentPage.value.id, pageName: currentPage.value.name, ...scene }, null, 2);
});

function markDirty() {
  dirty.value = true;
  saveStatus.value = t('editor.auto.unsaved');
}

/* ------------------------------ 历史 ------------------------------ */
function captureSnapshot(): Snapshot2D {
  const page = currentPage.value;
  if (!page) return { layer: {}, cells: [] };
  return { layer: deepClone(page.layer), cells: deepClone(page.cells) };
}
function pushHistory() {
  const snapshot = captureSnapshot();
  undoStack.value.push(snapshot);
  if (undoStack.value.length > 80) undoStack.value.shift();
  redoStack.value = [];
}
function restoreSnapshot(snapshot: Snapshot2D) {
  const page = currentPage.value;
  if (!page) return;
  page.layer = deepClone(snapshot.layer);
  page.cells = deepClone(snapshot.cells).map((c, idx) => normalize2DCell(c, idx));
  selectedIds.value = selectedIds.value.filter((id) => page.cells.some((c) => c.id === id));
  markDirty();
}
function undo() {
  if (!undoStack.value.length || !currentPage.value) return;
  redoStack.value.push(captureSnapshot());
  restoreSnapshot(undoStack.value.pop() as Snapshot2D);
}
function redo() {
  if (!redoStack.value.length || !currentPage.value) return;
  undoStack.value.push(captureSnapshot());
  restoreSnapshot(redoStack.value.pop() as Snapshot2D);
}
function resetHistory() {
  undoStack.value = [];
  redoStack.value = [];
}

/* ------------------------------ 加载与保存 ------------------------------ */
function createDemoStarterPage(): Display2DPageModel {
  const starter: any = DEMO2D_STARTER as any;
  const raw = {
    ...(starter.page || {}),
    layer: deepClone(starter.layer || {}),
    components: deepClone(starter.components || {}),
    modelId: uid.value
  };
  const page = normalize2DPayload(raw);
  page.id = makeId("page");
  page.layer.PageId = page.id;
  page.layer.modelId = uid.value;
  page.isHome = true;
  page.layer.isHome = 1;
  return page;
}

async function fetchPages(selectId?: string) {
  const response: any = await displayModelApi.getDisplayModelLayerData({ muid: uid.value, pageType: 1 });
  const data = response?.data || {};
  const rawList = extractPageList(data);
  const normalized = rawList.map((raw: any) => normalize2DPayload(raw));
  const model = data.model || data.Model || data.displayModel;
  if (model && typeof model === "object") {
    const name = model.name || model.ModelName || model.Name || model.title;
    if (name) modelName.value = String(name);
  }
  if (!modelName.value) {
    modelName.value = data.AppName || data.ModelName || data.name || t('editor.auto.configurationApp2d');
  }
  if (normalized.length) {
    pages.value = normalized;
  } else if (!pages.value.length) {
    pages.value = [createDemoStarterPage()];
  } else {
    return;
  }
  let nextId = "";
  if (selectId && pages.value.some((p) => p.id === selectId)) nextId = selectId;
  if (!nextId && currentPageId.value && pages.value.some((p) => p.id === currentPageId.value)) nextId = currentPageId.value;
  if (!nextId) nextId = (pages.value.find((p) => p.isHome) || pages.value[0]).id;
  currentPageId.value = nextId;
  selectedIds.value = [];
  resetHistory();
  dirty.value = false;
  saveStatus.value = t('editor.auto.saved');
}

async function loadModel() {
  if (!uid.value) return;
  loading.value = true;
  pages.value = [];
  currentPageId.value = "";
  resetHistory();
  dirty.value = false;
  try {
    await fetchPages();
  } catch {
    message.error(t('editor.auto.failedToLoad2dConfigData'));
    if (!pages.value.length) {
      const starterPage = createDemoStarterPage();
      pages.value = [starterPage];
      currentPageId.value = starterPage.id;
    }
  } finally {
    loading.value = false;
    await nextTick();
    fitCanvas();
  }
}

function validateBeforeSave(page: Display2DPageModel): string | null {
  if (!page.name || !page.name.trim()) return t('editor.auto.pageNameCannotBeEmpty');
  for (const cell of page.cells) {
    const detail = cell.data?.detail;
    if (!detail) continue;
    for (const field of detail.style?.diy || []) {
      if (Number(field.type) === 14) {
        try {
          JSON.parse(String(field.value || "{}"));
        } catch {
          return t('editor.auto.invalidComponentJsonMessage', { p0: detail.name || cell.shape, p1: field.key });
        }
      }
    }
  }
  return null;
}

async function saveCurrentPage(silent = false): Promise<boolean> {
  const page = currentPage.value;
  if (!page || !uid.value || saving.value) return false;
  const err = validateBeforeSave(page);
  if (err) {
    message.error(err);
    return false;
  }
  if (!page.cells.length && !silent) {
    // 空画布允许通过确认后保存
    const ok = await new Promise<boolean>((resolve) => {
      confirm({
        title: t('editor.auto.saveEmptyPage'),
        content: t('editor.auto.saveEmptyPageConfirm'),
        okText: t('editor.auto.continueSaving'),
        cancelText: t('editor.auto.cancel'),
        onOk: () => resolve(true),
        onCancel: () => resolve(false)
      });
    });
    if (!ok) return false;
  }
  saving.value = true;
  saveStatus.value = t('editor.auto.saving');
  try {
    page.layer.PageName = page.name;
    page.layer.PageId = page.id;
    const scene = serialize2DScene(page.layer, page.cells);
    const layerData = { ...scene };
    const response: any = await displayModelApi.saveDisplayModelLayerData({
      uuid: uid.value,
      muid: uid.value,
      pageid: page.id,
      pageName: page.name,
      pageType: 1,
      isHome: page.isHome ? 1 : 0,
      LayerData: layerData,
      saveData: scene
    });
    const data = response?.data || {};
    const code = Number(data.code);
    if (code === 0 || code === 200 || code === 1000) {
      dirty.value = false;
      saveStatus.value = t('editor.auto.saved');
      if (!silent) message.success(t('editor.auto.savedSuccessfully'));
      return true;
    }
    saveStatus.value = t('editor.auto.saveFailed');
    message.error(data.msg || t('editor.auto.saveFailed'));
    return false;
  } catch {
    saveStatus.value = t('editor.auto.saveFailed');
    message.error(t('editor.auto.saveFailedNetwork'));
    return false;
  } finally {
    saving.value = false;
  }
}

/* ------------------------------ 页面 CRUD ------------------------------ */
async function switchPage(pageId: string) {
  if (pageId === currentPageId.value) return;
  if (dirty.value) await saveCurrentPage(true);
  if (!pages.value.some((p) => p.id === pageId)) return;
  currentPageId.value = pageId;
  selectedIds.value = [];
  selectedIds.value = [];
  resetHistory();
  dirty.value = false;
  saveStatus.value = t('editor.auto.saved');
  await nextTick();
  fitCanvas();
}

function openAddPage(isLogin: boolean) {
  pageDialog.mode = "add";
  pageDialog.isLogin = isLogin;
  pageDialog.pageId = "";
  pageDialog.name = isLogin ? t('editor.auto.loginPage') : t('editor.auto.pageNameWithIndex', { p0: pages.value.length + 1 });
  pageDialog.visible = true;
  nextTick(() => pageDialogInput.value?.focus?.());
}
function openRenamePage(page: any) {
  pageDialog.mode = "rename";
  pageDialog.isLogin = false;
  pageDialog.pageId = page.id;
  pageDialog.name = page.name;
  pageDialog.visible = true;
  nextTick(() => pageDialogInput.value?.focus?.());
}

async function confirmPageDialog() {
  const name = pageDialog.name.trim();
  if (!name) {
    message.warning(t('editor.auto.pageNameCannotBeEmpty'));
    return;
  }
  const mode = pageDialog.mode;
  const isLogin = pageDialog.isLogin;
  const targetId = pageDialog.pageId;
  pageDialog.visible = false;
  if (mode === "add") {
    if (isLogin && pages.value.some((p) => p.isLogin)) {
      message.warning(t('editor.auto.loginPageExistsMessage'));
      return;
    }
    if (dirty.value) await saveCurrentPage(true);
    try {
      const response: any = await displayModelApi.displayModelPageAdd({ muid: uid.value, pageName: name, pageType: 1, isLogin: isLogin ? 1 : 0 });
      const data = response?.data || {};
      if (Number(data.code) !== 0) {
        message.error(data.msg || t('editor.auto.failedToAddPage'));
        return;
      }
      const newId = String(data.pageId || data.PageId || data.page_id || data.page?.PageId || data.page?.pageId || "");
      await fetchPages(newId || undefined);
      message.success(t('editor.auto.pageAdded'));
    } catch {
      message.error(t('editor.auto.failedToAddPage'));
    }
  } else {
    try {
      const response: any = await displayModelApi.displayModelPageEdit({ pageid: targetId, pageName: name });
      const data = response?.data || {};
      if (Number(data.code) !== 0) {
        message.error(data.msg || t('editor.auto.renameFailed'));
        return;
      }
      const page = pages.value.find((p) => p.id === targetId);
      if (page) {
        page.name = name;
        page.layer.PageName = name;
      }
      if (targetId === currentPageId.value) markDirty();
      message.success(t('editor.auto.pageRenamed'));
    } catch {
      message.error(t('editor.auto.renameFailed'));
    }
  }
}

async function copyPage(page?: any) {
  const target = page || currentPage.value;
  if (!target) return;
  if (dirty.value) await saveCurrentPage(true);
  const oldIds = new Set(pages.value.map((p) => p.id));
  try {
    const response: any = await displayModelApi.displayModelPageCopy({ muid: uid.value, pageid: target.id });
    const data = response?.data || {};
    if (Number(data.code) !== 0) {
      message.error(data.msg || t('editor.auto.failedToCopyPage'));
      return;
    }
    const createdId = String(data.pageId || data.PageId || data.page_id || "");
    if (createdId && !oldIds.has(createdId)) {
      await fetchPages(createdId);
    } else {
      const listResponse: any = await displayModelApi.getDisplayModelLayerData({ muid: uid.value, pageType: 1 });
      const list = extractPageList(listResponse?.data || {}).map((raw: any) => normalize2DPayload(raw));
      const created = list.find((p: any) => !oldIds.has(p.id));
      await fetchPages(created ? created.id : undefined);
    }
    message.success(t('editor.auto.pageCopied'));
  } catch {
    message.error(t('editor.auto.failedToCopyPage'));
  }
}

async function setHome(page?: any) {
  const target = page || currentPage.value;
  if (!target || target.isHome || !uid.value) return;
  try {
    const response: any = await displayModelApi.displayModelPageSetHome({ muid: uid.value, pageid: target.id });
    const data = response?.data || {};
    if (Number(data.code) !== 0) {
      message.error(data.msg || t('editor.auto.failedToSetHomePage'));
      return;
    }
    pages.value.forEach((p) => (p.isHome = p.id === target.id));
    markDirty();
    message.success(t('editor.auto.setAsHomePageSuccess'));
  } catch {
    message.error(t('editor.auto.failedToSetHomePage'));
  }
}

function deletePage(page?: any) {
  const target = page || currentPage.value;
  if (!target || pages.value.length <= 1) return;
  confirm({
    title: t('editor.auto.deletePage'),
    content: t('editor.auto.deletePageConfirmMessage', { p0: target.name }),
    okText: t('editor.auto.delete'),
    cancelText: t('editor.auto.cancel'),
    onOk: async () => {
      try {
        const response: any = await displayModelApi.displayModelPageDel({ pageid: target.id, muid: uid.value });
        const data = response?.data || {};
        if (Number(data.code) !== 0) {
          message.error(data.msg || t('editor.auto.failedToDeletePage'));
          return;
        }
        if (target.id === currentPageId.value) currentPageId.value = "";
        await fetchPages();
        message.success(t('editor.auto.pageDeleted'));
      } catch {
        message.error(t('editor.auto.failedToDeletePage'));
      }
    }
  });
}

async function sortPages(from: number, to: number) {
  const list = [...pages.value];
  if (from < 0 || to < 0 || from >= list.length || to >= list.length) return;
  const [moved] = list.splice(from, 1);
  list.splice(to, 0, moved);
  list.forEach((p, idx) => (p.sortOrder = idx));
  pages.value = list;
  markDirty();
  try {
    await displayModelApi.displayModelPageSort({
      muid: uid.value,
      pages: list.map((p, idx) => ({ page_id: p.id, page_id_str: p.id, pageId: p.id, sort_order: idx, sortOrder: idx }))
    });
  } catch {
    // 本地已排序
  }
}

/* ------------------------------ 选择与组件操作 ------------------------------ */
function onSelectCells(ids: string[]) {
  selectedIds.value = ids;
}

function addCellFromItem(item: any, x?: number, y?: number) {
  const page = currentPage.value;
  if (!page) return;
  const shape = item.shape || item.type || "view-svg-rect";
  const meta = item.label || item.imageURL ? item : { ...get2DComponentMeta(shape), ...item };
  let cell = create2DCellFromShape(shape, meta, { x: x ?? 80 + (page.cells.length % 8) * 28, y: y ?? 80 + (page.cells.length % 8) * 24 });
  cell = normalize2DCell(cell, page.cells.length);
  cell.data.detail.name = item.label || item.name || item.text || cell.data.detail.name;
  cell.data.detail.style.position.zIndex = page.cells.reduce((max, c) => Math.max(max, Number(c.zIndex ?? 0)), 0) + 1;
  cell.zIndex = cell.data.detail.style.position.zIndex;
  const maxW = Number(page.layer.width) || 1920;
  const maxH = Number(page.layer.height) || 1080;
  const pos = cell.data.detail.style.position;
  pos.x = Math.max(0, Math.min(maxW - pos.w, pos.x));
  pos.y = Math.max(0, Math.min(maxH - pos.h, pos.y));
  cell.position = { x: pos.x, y: pos.y };
  cell.size = { width: pos.w, height: pos.h };
  pushHistory();
  page.cells.push(cell);
  selectedIds.value = [cell.id];
  markDirty();
}

function addFromPaletteClick(item: any) {
  addCellFromItem(item);
}

function onDropComponent({ item, x, y }: { item: any; x: number; y: number }) {
  const shape = item.shape || "view-svg-rect";
  const meta = get2DComponentMeta(shape) || {};
  const defaultPos = meta.defaultStyle?.position || { w: 160, h: 100 };
  addCellFromItem(item, Math.round(x - (defaultPos.w || 160) / 2), Math.round(y - (defaultPos.h || 100) / 2));
}

function onCellDblClick(cell: any) {
  const detail = cell.data?.detail;
  if (!detail) return;
  if (detail.type === "ism-remote-component") {
    activeMenu.value = "ISMToolBox";
  }
  selectedIds.value = [cell.id];
}

function selectedCells() {
  const page = currentPage.value;
  if (!page) return [];
  const set = new Set(selectedIds.value);
  return page.cells.filter((c) => set.has(c.id));
}

function deleteSelected() {
  const page = currentPage.value;
  if (!page || !selectedIds.value.length) return;
  pushHistory();
  page.cells = page.cells.filter((c) => !selectedIds.value.includes(c.id));
  selectedIds.value = [];
  markDirty();
}

function copySelected() {
  const cell = selectedCells()[0];
  if (cell) clipboardCell.value = deepClone(cell);
}
function pasteClipboard() {
  const page = currentPage.value;
  const src = clipboardCell.value;
  if (!page || !src) return;
  pushHistory();
  const copy = clone2DCell(src, 32);
  const pos = copy.data.detail.style.position;
  pos.x = Math.min(Number(page.layer.width) - pos.w, Math.max(0, pos.x));
  pos.y = Math.min(Number(page.layer.height) - pos.h, Math.max(0, pos.y));
  copy.position = { x: pos.x, y: pos.y };
  copy.zIndex = page.cells.reduce((m, c) => Math.max(m, Number(c.zIndex ?? 0)), 0) + 1;
  copy.data.detail.style.zIndex = copy.zIndex;
  page.cells.push(copy);
  selectedIds.value = [copy.id];
  markDirty();
}
function duplicateSelected() {
  copySelected();
  pasteClipboard();
}

function reorder(direction: "up" | "down" | "front" | "back") {
  const page = currentPage.value;
  const cell = selectedCells()[0];
  if (!page || !cell) return;
  pushHistory();
  const sorted = [...page.cells].sort((a, b) => Number(a.zIndex ?? 0) - Number(b.zIndex ?? 0));
  const idx = sorted.findIndex((c) => c.id === cell.id);
  if (idx < 0) return;
  let target = idx;
  if (direction === "up") target = Math.min(sorted.length - 1, idx + 1);
  if (direction === "down") target = Math.max(0, idx - 1);
  if (direction === "front") target = sorted.length - 1;
  if (direction === "back") target = 0;
  sorted.splice(idx, 1);
  sorted.splice(target, 0, cell);
  sorted.forEach((c, i) => {
    c.zIndex = i + 1;
    if (c.data?.detail?.style) c.data.detail.style.zIndex = i + 1;
  });
  page.cells = sorted;
  markDirty();
}

function mutateSelectedTransform(fn: (cells: any[], page: any) => void) {
  const page = currentPage.value;
  const cells = selectedCells();
  if (!page || !cells.length) return;
  pushHistory();
  fn(cells, page);
  afterLayoutChange();
}

function afterLayoutChange() {
  for (const cell of selectedCells()) {
    const pos = cell.data.detail.style.position;
    cell.position = { x: pos.x, y: pos.y };
    cell.size = { width: pos.w, height: pos.h };
  }
  markDirty();
}

function rotateSelected(delta: number) {
  mutateSelectedTransform((cells) => {
    for (const cell of cells) {
      const style = cell.data.detail.style;
      if (Number(style.transform) === -1099 || Number(style.transform) === -1098) continue;
      style.transform = (Number(style.transform) || 0) + delta;
    }
  });
}

function flipSelected(axis: "h" | "v") {
  mutateSelectedTransform((cells) => {
    for (const cell of cells) {
      const style = cell.data.detail.style;
      const sentinel = axis === "h" ? -1099 : -1098;
      style.transform = Number(style.transform) === sentinel ? 0 : sentinel;
    }
  });
}

function alignSelected(mode: "top" | "bottom" | "left" | "right" | "distributeH" | "distributeV") {
  const page = currentPage.value;
  const cells = selectedCells();
  if (!page || !cells.length) return;
  pushHistory();
  const W = Number(page.layer.width) || 1920;
  const H = Number(page.layer.height) || 1080;
  if (["top", "bottom", "left", "right"].includes(mode)) {
    const ref = cells.length > 1 ? null : { x: 0, y: 0, w: W, h: H };
    for (const cell of cells) {
      const pos = cell.data.detail.style.position;
      if (mode === "left") pos.x = ref ? 0 : Math.min(...cells.map((c) => c.data.detail.style.position.x));
      if (mode === "right") pos.x = ref ? W - pos.w : Math.max(...cells.map((c) => c.data.detail.style.position.x + c.data.detail.style.position.w - pos.w));
      if (mode === "top") pos.y = ref ? 0 : Math.min(...cells.map((c) => c.data.detail.style.position.y));
      if (mode === "bottom") pos.y = ref ? H - pos.h : Math.max(...cells.map((c) => c.data.detail.style.position.y + c.data.detail.style.position.h - pos.h));
    }
  } else if (cells.length > 2) {
    const horizontal = mode === "distributeH";
    const sorted = [...cells].sort((a, b) => {
      const pa = a.data.detail.style.position;
      const pb = b.data.detail.style.position;
      return horizontal ? pa.x - pb.x : pa.y - pb.y;
    });
    const first = sorted[0].data.detail.style.position;
    const last = sorted[sorted.length - 1].data.detail.style.position;
    const totalSize = sorted.reduce((s, c) => s + (horizontal ? c.data.detail.style.position.w : c.data.detail.style.position.h), 0);
    const span = horizontal ? last.x + last.w - first.x : last.y + last.h - first.y;
    const gap = (span - totalSize) / (sorted.length - 1);
    let cursor = horizontal ? first.x : first.y;
    for (const cell of sorted) {
      const pos = cell.data.detail.style.position;
      if (horizontal) {
        pos.x = Math.round(cursor);
        cursor += pos.w + gap;
      } else {
        pos.y = Math.round(cursor);
        cursor += pos.h + gap;
      }
    }
  }
  afterLayoutChange();
}

function lockSelected(lock: boolean) {
  const cells = selectedCells();
  if (!cells.length) return;
  pushHistory();
  for (const cell of cells) {
    if (cell.data) cell.data.locked = lock;
  }
  markDirty();
}

function unlockAll() {
  const page = currentPage.value;
  if (!page) return;
  pushHistory();
  for (const cell of page.cells) {
    if (cell.data) cell.data.locked = false;
  }
  markDirty();
}

function selectAll() {
  const page = currentPage.value;
  if (!page) return;
  selectedIds.value = page.cells.filter((c) => !c.data?.locked && c.shape !== "edge").map((c) => c.id);
}

function groupSelected() {
  const page = currentPage.value;
  const cells = selectedCells();
  if (!page || cells.length < 2) {
    message.warning(t('editor.auto.selectTwoComponentsHint'));
    return;
  }
  pushHistory();
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const cell of cells) {
    const b = cellBounds(cell);
    minX = Math.min(minX, b.x);
    minY = Math.min(minY, b.y);
    maxX = Math.max(maxX, b.x + b.w);
    maxY = Math.max(maxY, b.y + b.h);
  }
  const groupId = makeId("group");
  for (const cell of cells) {
    cell.data.groupId = groupId;
    if (cell.parent === undefined) cell.parent = undefined;
  }
  const groupCell: any = {
    id: groupId,
    shape: "view-ism-group-node",
    position: { x: minX, y: minY },
    size: { width: maxX - minX, height: maxY - minY },
    zIndex: Math.min(...cells.map((c) => Number(c.zIndex ?? 0))),
    attrs: { body: { fill: "transparent" } },
    data: {
      locked: false, editMode: true, IsToolBox: false, showDeviceUuid: false, UpdateNodeFlag: 0,
      detail: {
        identifier: "view-ism-group-node", get name() { return t('editor.auto.group'); }, type: "view-ism-group-node", isCanvas: false,
        style: {
          position: { x: minX, y: minY, w: maxX - minX, h: maxY - minY }, points: [], visible: 1,
          zIndex: Math.min(...cells.map((c) => Number(c.zIndex ?? 0))), transform: 0, backColor: "transparent",
          foreColor: "#000000", borderWidth: 1, BorderEdges: [1, 1, 1, 1], opacity: 1, borderStyle: "dashed",
          borderColor: "#13c2c2", textAlign: "center", fontFamily: "Microsoft YaHei", fontWeight: 400, italic: 0,
          letterSpacing: 0, fontSize: 12, radius: 0, lineWidth: 1, setLineDash: 0, text: "", imageURL: "", diy: []
        },
        dataBind: [], action: [], active: [],
        animate: { selected: [], condition: {}, isExpression: false, animateList: [], animateElement: [] }
      }
    }
  };
  page.cells.unshift(groupCell);
  selectedIds.value = [groupId];
  markDirty();
  message.success(t('editor.auto.grouped'));
}

function ungroupSelected() {
  const page = currentPage.value;
  if (!page) return;
  const groupCells = selectedCells().filter((c) => c.shape === "view-ism-group-node");
  const groups = new Set<string>(groupCells.map((c) => c.id));
  for (const cell of page.cells) {
    if (cell.data?.groupId) groups.add(cell.data.groupId);
  }
  if (!groups.size) return;
  pushHistory();
  page.cells.forEach((cell) => {
    if (cell.data?.groupId && groups.has(cell.data.groupId)) delete cell.data.groupId;
  });
  page.cells = page.cells.filter((c) => !groups.has(c.id));
  selectedIds.value = [];
  markDirty();
  message.success(t('editor.auto.ungrouped'));
}

/* ------------------------------ 工具栏 ------------------------------ */
function onToolbarAction(action: string, payload?: any) {
  switch (action) {
    case "import":
      importInput.value?.click();
      break;
    case "export":
      exportScene();
      break;
    case "save":
      saveCurrentPage();
      break;
    case "lvgl":
      lvglDialog.open = true;
      break;
    case "gallery":
      openGallery("image");
      break;
    case "template2d":
      templateDialog.open = true;
      break;
    case "preview":
      previewApp();
      break;
    case "aiScene":
      aiDialog.open = true;
      break;
    case "delete":
      deleteSelected();
      break;
    case "formatPainter":
      toggleFormatPainter();
      break;
    case "undo":
      undo();
      break;
    case "redo":
      redo();
      break;
    case "zoomOut":
      setZoom(zoom.value - 0.1);
      break;
    case "zoomIn":
      setZoom(zoom.value + 0.1);
      break;
    case "zoom":
      if (payload) setZoom(Number(payload) / 100);
      break;
    case "moveUp":
      reorder("up");
      break;
    case "moveDown":
      reorder("down");
      break;
    case "moveFront":
      reorder("front");
      break;
    case "moveBack":
      reorder("back");
      break;
    case "rotateCw":
      rotateSelected(90);
      break;
    case "rotateCcw":
      rotateSelected(-90);
      break;
    case "flipVertical":
      flipSelected("v");
      break;
    case "flipHorizontal":
      flipSelected("h");
      break;
    case "distributeVertical":
      alignSelected("distributeV");
      break;
    case "distributeHorizontal":
      alignSelected("distributeH");
      break;
    case "alignTop":
      alignSelected("top");
      break;
    case "alignBottom":
      alignSelected("bottom");
      break;
    case "alignLeft":
      alignSelected("left");
      break;
    case "alignRight":
      alignSelected("right");
      break;
    case "selectAll":
      selectAll();
      break;
    case "lock":
      lockSelected(true);
      break;
    case "unlockAll":
      unlockAll();
      break;
    case "group":
      groupSelected();
      break;
    case "ungroup":
      ungroupSelected();
      break;
    case "help":
      helpDialog.open = true;
      break;
    case "json":
      jsonDialog.open = true;
      break;
    default:
      break;
  }
}

function toggleFormatPainter() {
  if (isFormatPainter.value) {
    isFormatPainter.value = false;
    formatStyle.value = null;
    return;
  }
  const cell = selectedCells()[0];
  if (!cell) {
    message.warning(t('editor.auto.formatPainterSelectComponentHint'));
    return;
  }
  formatStyle.value = deepClone(cell.data.detail.style);
  isFormatPainter.value = true;
  message.info(t('editor.auto.formatPainterEnabledToast'));
}

function applyFormat(targetCell: any) {
  if (!formatStyle.value || !targetCell?.data?.detail) return;
  pushHistory();
  const style = deepClone(formatStyle.value);
  // 保留目标位置/尺寸
  const targetPos = deepClone(props(targetCell));
  style.position = targetPos;
  targetCell.data.detail.style = { ...targetCell.data.detail.style, ...style, position: targetPos };
  isFormatPainter.value = false;
  formatStyle.value = null;
  markDirty();
}
function props(cell: any) {
  return cell.data?.detail?.style?.position || { x: 0, y: 0, w: 100, h: 100 };
}

function setZoom(v: number) {
  zoom.value = Math.max(0.1, Math.min(3, Number.isFinite(v) ? v : 1));
}
function fitCanvas() {
  const page = currentPage.value;
  const el = document.querySelector(".editor-canvas-container") as HTMLElement | null;
  if (!page || !el) return;
  const w = Math.max(200, el.clientWidth - 60);
  const h = Math.max(200, el.clientHeight - 60);
  const scale = Math.min(w / (Number(page.layer.width) || 1920), h / (Number(page.layer.height) || 1080), 1.5);
  setZoom(Math.max(0.1, scale));
}

function locateCell(id: string) {
  const page = currentPage.value;
  const cell = page?.cells.find((c) => c.id === id);
  if (!cell) return;
  selectedIds.value = [id];
  canvasRef.value?.scrollToCell?.(cell);
}

/* ------------------------------ 右键菜单动作 ------------------------------ */
function onContextAction(action: string, cell: any) {
  switch (action) {
    case "Paste":
      pasteClipboard();
      break;
    case "Copy":
      copySelected();
      break;
    case "Delete":
      deleteSelected();
      break;
    case "Lock":
      if (cell) {
        if (selectedIds.value.includes(cell.id)) lockSelected(true);
        else {
          pushHistory();
          if (cell.data) cell.data.locked = true;
          markDirty();
        }
      }
      break;
    case "UnLock":
      if (cell) {
        pushHistory();
        if (cell.data) cell.data.locked = false;
        markDirty();
      }
      break;
    case "PageAttr":
      selectedIds.value = [];
      break;
    case "Group":
    case "GroupTogether":
      groupSelected();
      break;
    case "UnGroup":
      ungroupSelected();
      break;
    case "AllSelect":
      selectAll();
      break;
    case "topAlign":
      alignSelected("top");
      break;
    case "bottomAlign":
      alignSelected("bottom");
      break;
    case "leftAlign":
      alignSelected("left");
      break;
    case "rightAlign":
      alignSelected("right");
      break;
    case "VerticalEquidistant":
      alignSelected("distributeV");
      break;
    case "HorizontalEquidistant":
      alignSelected("distributeH");
      break;
    case "Revolve":
      rotateSelected(90);
      break;
    case "Reverse":
      rotateSelected(-90);
      break;
    case "FlipVertical":
      flipSelected("v");
      break;
    case "FlipHorizontally":
      flipSelected("h");
      break;
    case "ConnectShow":
      connectVisible.value = true;
      message.info(t('editor.auto.connectionPointsShown'));
      break;
    case "ConnectHide":
      connectVisible.value = false;
      message.info(t('editor.auto.connectionPointsHidden'));
      break;
    case "AuxiliaryLine":
      showGuides.value = true;
      break;
    case "AuxiliaryLineClose":
      showGuides.value = false;
      break;
    case "ShowMinMap":
      showMinimap.value = true;
      break;
    case "HideMinMap":
      showMinimap.value = false;
      break;
    case "apply-format":
      applyFormat(cell);
      break;
    case "DeleteVertex": {
      const target = cell || selectedCells()[0];
      if (!target) break;
      const handles = Array.isArray(target.vertices) ? target.vertices : target.data?.detail?.style?.points;
      if (Array.isArray(handles) && handles.length) {
        pushHistory();
        handles.pop();
        if (Array.isArray(target.data?.detail?.style?.points) && target.data.detail.style.points !== handles) {
          target.data.detail.style.points.pop();
        }
        markDirty();
        message.success(t('editor.auto.vertexDeleted'));
      }
      break;
    }
    case "zoomIn":
      setZoom(zoom.value + 0.1);
      break;
    case "zoomOut":
      setZoom(zoom.value - 0.1);
      break;
    default:
      break;
  }
}

function onNodeTrigger(cell: any, payload: any) {
  // 编辑态仅选中组件，不执行运行动作
  if (payload) selectedIds.value = [cell.id];
}
function onNodeNavigate(cell: any, _payload: any) {
  selectedIds.value = [cell.id];
}

/* ------------------------------ 对话框回调 ------------------------------ */
function openGallery(mediaType: "image" | "page", target: "page" | "cell" = "page") {
  gallery.mediaType = mediaType;
  gallery.target = target;
  gallery.open = true;
}
function openGalleryFor(dir: string) {
  openGallery(dir === "page" ? "page" : "image", dir === "page" ? "page" : "cell");
}
function onGallerySelect({ url }: { url: string }) {
  const page = currentPage.value;
  if (!page) return;
  pushHistory();
  if (gallery.target === "page") {
    page.layer.backgroundImage = url;
  } else {
    const cell = selectedCells()[0];
    if (cell) cell.data.detail.style.imageURL = url;
  }
  markDirty();
}
function onVideoSelect({ url, item }: { url: string; item?: any }) {
  if (!currentPage.value) return;
  const cell = create2DCellFromShape("ism-view-base-video", get2DComponentMeta("ism-view-base-video"), { x: 120, y: 120 });
  cell.data.detail.style.diy = cell.data.detail.style.diy || [];
  const videoUrlField = { key: "VideoUrl", get name() { return t('editor.auto.videoUrl'); }, type: 8, value: url };
  const exist = cell.data.detail.style.diy.find((f: any) => f.key === "VideoUrl");
  if (exist) exist.value = url;
  else cell.data.detail.style.diy.push(videoUrlField);
  cell.data.detail.style.imageURL = url;
  cell.data.detail.raw = item;
  pushHistory();
  currentPage.value.cells.push(cell);
  selectedIds.value = [cell.id];
  markDirty();
  videoDialog.open = false;
}

function openDeviceDataDialog(payload: any) {
  deviceDialog.context = payload;
  deviceDialog.deviceSN = payload?.bind?.deviceSN || payload?.condition?.deviceSN || "";
  deviceDialog.open = true;
}
function onDeviceSnUpdate(sn: string) {
  deviceDialog.deviceSN = sn;
}
function onDevicePointSelect(point: any) {
  const ctx = deviceDialog.context || {};
  if (ctx.bind) {
    ctx.bind.dataID = point.dataID;
    ctx.bind.dataName = point.dataName;
    ctx.bind.deviceSN = point.deviceSN;
    ctx.bind.isBandDevice = !!point.deviceSN;
  }
  if (ctx.condition) {
    ctx.condition.dataID = point.dataID;
    ctx.condition.dataName = point.dataName;
    ctx.condition.deviceSN = point.deviceSN;
    ctx.condition.isBandDevice = !!point.deviceSN;
    if (ctx.condition.dataUnit === undefined) ctx.condition.dataUnit = point.dataUnit;
  }
  markDirty();
}

function openLinkDialog(act: any) {
  if (!act.link) {
    act.link = {
      linkType: "Inside",
      isPopUp: false,
      width: 800,
      height: 600,
      title: "",
      autoClose: false,
      External: "",
      ExternalSource: { Url: "", Page: "" },
      OpenExternalType: "Current",
      Inside: { displayUUID: "", pageUUID: "", displayType: 1 }
    };
  }
  if (!act.link.Inside) act.link.Inside = { displayUUID: "", pageUUID: "", displayType: 1 };
  if (!act.link.ExternalSource) act.link.ExternalSource = { Url: act.link.External || "", Page: "" };
  linkDialog.link = act.link;
  linkDialog.open = true;
}

async function applyAiScene({ cells, layer, mode }: { cells: any[]; layer?: any; mode: "replace" | "append" }) {
  const page = currentPage.value;
  if (!page) return;
  pushHistory();
  const normalized = cells.map((c, idx) => normalize2DCell(c, idx));
  if (mode === "replace") {
    page.cells = normalized;
    if (layer) page.layer = { ...page.layer, ...layer };
  } else {
    const base = page.cells.reduce((m, c) => Math.max(m, Number(c.zIndex ?? 0)), 0);
    normalized.forEach((c, idx) => {
      c.id = makeId("cell");
      c.zIndex = base + idx + 1;
      if (c.data?.detail?.style) c.data.detail.style.zIndex = c.zIndex;
      page.cells.push(c);
    });
  }
  selectedIds.value = [];
  markDirty();
}

function applyTemplate({ id, mode }: { id: string; mode: "replace" | "append" }) {
  const page = currentPage.value;
  if (!page) return;
  pushHistory();
  const scene = build2DTemplateScene(id, Number(page.layer.width) || 1920, Number(page.layer.height) || 1080);
  const cells = (scene.components.cells || []).map((c, idx) => normalize2DCell(c, idx));
  if (mode === "replace") {
    page.cells = cells;
    page.layer = { ...page.layer, ...scene.layer, PageName: page.name, PageId: page.id };
  } else {
    const base = page.cells.reduce((m, c) => Math.max(m, Number(c.zIndex ?? 0)), 0);
    cells.forEach((c, idx) => {
      c.id = makeId("cell");
      c.zIndex = base + idx + 1;
      page.cells.push(c);
    });
  }
  selectedIds.value = [];
  markDirty();
  message.success(t('editor.auto.templateApplied'));
  templateDialog.open = false;
}

/* ------------------------------ 文件与预览 ------------------------------ */
function downloadText(filename: string, content: string) {
  const blob = new Blob([content], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportScene() {
  const page = currentPage.value;
  if (!page) return;
  try {
    const scene = serialize2DScene(page.layer, page.cells);
    const payload = { version: 1, pageName: page.name, pageId: page.id, ...scene };
    const encrypted = String(encryptSm(JSON.stringify(payload)));
    const safeName = (page.name || "scene").replace(/[\\/:*?"<>|]/g, "_");
    downloadText(`${safeName}.fcx2d.json`, encrypted);
    message.success(t('editor.auto.sceneExported'));
  } catch {
    message.error(t('editor.auto.exportFailed'));
  }
}

function onImportFile(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const text = String(reader.result || "").trim();
      let payload: any;
      try {
        payload = JSON.parse(String(decryptSm(text)));
      } catch {
        payload = JSON.parse(text);
      }
      const page = currentPage.value;
      if (!page) return;
      const source = payload?.saveData && typeof payload.saveData === "object" ? payload.saveData : payload;
      const normalized = normalize2DPayload({
        Layer: source.layer || payload.layer,
        Components: source.components || payload.components || source,
        PageName: payload.pageName
      });
      if (!normalized.cells.length) {
        message.warning(t('editor.auto.noUsableSceneDataMessage'));
        return;
      }
      pushHistory();
      if (source.layer || payload.layer) page.layer = { ...page.layer, ...normalized.layer, PageName: page.name, PageId: page.id };
      page.cells = normalized.cells.map((c, idx) => {
        const next = deepClone(c);
        next.id = makeId("cell");
        next.zIndex = idx + 1;
        if (next.data?.detail?.style) next.data.detail.style.zIndex = idx + 1;
        return next;
      });
      selectedIds.value = [];
      markDirty();
      message.success(t('editor.auto.sceneImported'));
    } catch {
      message.error(t('editor.auto.importInvalidFileMessage'));
    }
  };
  reader.readAsText(file);
  input.value = "";
}

async function previewApp() {
  if (!currentPage.value) return;
  if (dirty.value) {
    const saved = await saveCurrentPage(true);
    if (!saved) return;
  }
  try {
    const scene = serialize2DScene(currentPage.value.layer, currentPage.value.cells);
    localStorage.setItem(
      `ism:2d-preview:${uid.value}`,
      JSON.stringify({ pageId: currentPage.value.id, pageName: currentPage.value.name, sceneId: currentPage.value.id, sceneName: currentPage.value.name, ...scene })
    );
  } catch {
    // localStorage 不可用时仍走后端加载
  }
  const resolved = router.resolve(`/AppRun/${uid.value}`);
  window.open(resolved.href, "_blank");
}

/* ------------------------------ JSON 与代码 ------------------------------ */
async function copyJson() {
  try {
    await navigator.clipboard.writeText(jsonPreview.value);
    message.success(t('editor.auto.jsonCopied'));
  } catch {
    message.warning(t('editor.auto.copyFailedManualMessage'));
  }
}
function openJsonEditor() {
  jsonDialog.open = false;
  codeDialog.context = { kind: "page-json" };
  codeDialog.title = t('editor.auto.editPageJson');
  codeDialog.mode = "json";
  codeDialog.value = jsonPreview.value;
  codeDialog.open = true;
}
function onCodeConfirm(value: string) {
  if (codeDialog.context?.kind !== "page-json") return;
  const page = currentPage.value;
  if (!page) return;
  try {
    const parsed = JSON.parse(value || "{}");
    pushHistory();
    const normalized = normalize2DPayload({
      ...parsed,
      Layer: parsed.layer || page.layer,
      Components: parsed.components || { cells: parsed.cells || page.cells },
      PageId: page.id,
      PageName: page.name
    });
    page.layer = { ...page.layer, ...normalized.layer };
    page.cells = normalized.cells.map((c, idx) => normalize2DCell(c, idx));
    selectedIds.value = [];
    markDirty();
    message.success(t('editor.auto.pageJsonUpdated'));
  } catch (e: any) {
    message.error(t('editor.auto.unableToApplyJsonMessage', { p0: e?.message || e }));
  }
}

/* ------------------------------ 页面离开 ------------------------------ */
function goBack() {
  if (!dirty.value) {
    router.push("/Application");
    return;
  }
  confirm({
    title: t('editor.auto.backToApplicationList'),
    content: t('editor.auto.pageUnsavedDiscardBackConfirm'),
    okText: t('editor.auto.discardAndGoBack'),
    cancelText: t('editor.auto.continueEditing'),
    onOk: () => router.push("/Application")
  });
}

onBeforeRouteLeave(async () => {
  if (!dirty.value) return true;
  return await new Promise<boolean>((resolve) => {
    confirm({
      title: t('editor.auto.leaveEditor'),
      content: t('editor.auto.pageUnsavedLeaveConfirm'),
      okText: t('editor.auto.discardAndLeave'),
      cancelText: t('editor.auto.continueEditing'),
      onOk: () => resolve(true),
      onCancel: () => resolve(false)
    });
  });
});

function onBeforeUnload(event: BeforeUnloadEvent) {
  if (!dirty.value) return;
  event.preventDefault();
  event.returnValue = "";
}

/* ------------------------------ 键盘 ------------------------------ */
function onKeyDown(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null;
  const tag = target?.tagName?.toLowerCase() || "";
  const editing = ["input", "textarea", "select"].includes(tag) || Boolean(target?.isContentEditable);
  const ctrl = event.ctrlKey || event.metaKey;
  if (ctrl && event.key.toLowerCase() === "s") {
    event.preventDefault();
    saveCurrentPage();
    return;
  }
  if (editing || pageDialog.visible || codeDialog.open) return;
  if (ctrl && event.key.toLowerCase() === "z") {
    event.preventDefault();
    if (event.shiftKey) redo();
    else undo();
    return;
  }
  if (ctrl && event.key.toLowerCase() === "y") {
    event.preventDefault();
    redo();
    return;
  }
  if (ctrl && event.key.toLowerCase() === "c") {
    event.preventDefault();
    copySelected();
    return;
  }
  if (ctrl && event.key.toLowerCase() === "v") {
    event.preventDefault();
    pasteClipboard();
    return;
  }
  if (ctrl && event.key.toLowerCase() === "d") {
    event.preventDefault();
    duplicateSelected();
    return;
  }
  if (ctrl && event.key.toLowerCase() === "g") {
    event.preventDefault();
    groupSelected();
    return;
  }
  if (event.key === "Escape") {
    isFormatPainter.value = false;
    selectedIds.value = [];
    return;
  }
  if ((event.key === "Delete" || event.key === "Backspace") && selectedIds.value.length) {
    event.preventDefault();
    deleteSelected();
    return;
  }
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key) && selectedIds.value.length && currentPage.value) {
    event.preventDefault();
    const step = event.shiftKey ? 10 : 1;
    const cells = selectedCells();
    pushHistory();
    const page = currentPage.value;
    for (const cell of cells) {
      if (cell.data?.locked) continue;
      const pos = cell.data.detail.style.position;
      if (event.key === "ArrowLeft") pos.x = Math.max(0, pos.x - step);
      if (event.key === "ArrowRight") pos.x = Math.min((page.layer.width || 1920) - pos.w, pos.x + step);
      if (event.key === "ArrowUp") pos.y = Math.max(0, pos.y - step);
      if (event.key === "ArrowDown") pos.y = Math.min((page.layer.height || 1080) - pos.h, pos.y + step);
      cell.position = { x: pos.x, y: pos.y };
    }
    markDirty();
  }
}

async function loadAuxiliary() {
  try {
    const res: any = await (ScriptApi as any).getScriptList();
    const data = res?.data || {};
    const list = data.list || data.data || data.Scripts || data.scripts || [];
    scripts.value = Array.isArray(list) ? list : [];
  } catch {
    scripts.value = [];
  }
  try {
    const res: any = await (SqlReportApi as any).getSQLReportTemplete?.();
    const data = res?.data || {};
    sqlReports.value = data.list || data.data || [];
  } catch {
    sqlReports.value = [];
  }
}

onMounted(async () => {
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("beforeunload", onBeforeUnload);
  loadAuxiliary();
  await loadModel();
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeyDown);
  window.removeEventListener("beforeunload", onBeforeUnload);
});

watch(
  () => route.params.uid,
  (next, prev) => {
    if (next && next !== prev) loadModel();
  }
);

defineExpose({ loadModel, saveCurrentPage, fitCanvas });
</script>

<style src="@/styles/views/device/DisplayEditor.css"></style>
<style src="@/styles/views/device/DisplayEditor.canvas.css"></style>
<style src="@/styles/views/device/DisplayEditor.components.css"></style>
