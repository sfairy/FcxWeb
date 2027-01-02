<template>
  <div class="resource-shell">
    <div class="resource-platforms ant-collapse ant-collapse-borderless ant-collapse-icon-position-left">
      <div
        v-for="platform in platforms"
        :key="platform.key"
        class="ant-collapse-item"
        :class="{ 'ant-collapse-item-active': openPanels[platform.key] }"
      >
        <div class="ant-collapse-header" @click="togglePlatform(platform.key)">
          <RightOutlined class="ant-collapse-arrow" />
          <div class="resource-platform-title">
            <span class="resource-platform-icon" :class="{ 'is-mobile': platform.key === 'mobile' }">
              <DesktopOutlined v-if="platform.key === 'pc'" />
              <MobileOutlined v-else />
            </span>
            <span class="resource-platform-name">{{ platform.label }}</span>
            <span class="resource-platform-count">{{ platform.pages.length }}</span>
            <button
              type="button"
              class="resource-add-button"
              :title="platform.key === 'pc' ? $t('editor.auto.newPageLabel') : $t('editor.auto.newPageLabel')"
              @click.stop="addPage(platform.key)"
            >
              <PlusOutlined />
            </button>
          </div>
        </div>
        <div v-show="openPanels[platform.key]" class="ant-collapse-content ant-collapse-content-active">
          <div class="ant-collapse-content-box">
            <ul class="resource-page-tree ant-tree ant-tree-icon-hide ant-tree-block-node">
              <li
                v-for="(page, index) in platform.pages"
                :key="page.id"
                role="treeitem"
                @dragover.prevent
                @drop.prevent="onDrop(platform.key, index)"
              >
                <span class="ant-tree-switcher ant-tree-switcher-noop"></span>
                <span
                  class="ant-tree-node-content-wrapper ant-tree-node-content-wrapper-normal draggable"
                  draggable="true"
                  :aria-grabbed="dragFrom === index"
                  @dragstart="onDragStart($event, platform.key, index)"
                >
                  <span class="ant-tree-title">
                    <div
                      class="resource-page-node"
                      :class="{
                        'is-selected': page.id === currentPageId,
                        'is-home': page.isHome,
                        'is-login': page.isLogin
                      }"
                      @click="emit('select-page', page.id)"
                    >
                      <span class="node-title" :title="page.name">
                        <span class="resource-page-icon">
                          <LockOutlined v-if="page.isLogin" />
                          <HomeOutlined v-else-if="page.isHome" />
                          <FileTextOutlined v-else />
                        </span>
                        <span class="resource-page-name">{{ page.name }}</span>
                      </span>
                      <span class="resource-page-actions" @click.stop>
                        <button
                          type="button"
                          class="icon-wrap"
                          :title="$t('editor.auto.setAsHomePageAction')"
                          :disabled="page.isHome"
                          @click="emit('set-home', page)"
                        >
                          <HomeOutlined />
                        </button>
                        <button type="button" class="icon-wrap" :title="$t('editor.auto.rename')" @click="emit('rename-page', page)">
                          <FormOutlined />
                        </button>
                        <button type="button" class="icon-wrap" :title="$t('editor.auto.copy')" @click="emit('copy-page', page)">
                          <CopyOutlined />
                        </button>
                        <button
                          type="button"
                          class="icon-wrap is-danger"
                          :title="$t('editor.auto.delete')"
                          :disabled="platform.pages.length <= 1"
                          @click="emit('delete-page', page)"
                        >
                          <DeleteOutlined />
                        </button>
                      </span>
                    </div>
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <section class="resource-component-panel" :class="{ 'is-empty': !filteredCells.length }">
      <div class="resource-component-header">
        <span class="resource-component-header-icon">
          <AppstoreOutlined />
        </span>
        <div class="resource-component-heading">
          <span class="resource-component-title">{{ $t('editor.auto.componentLabel') }}</span>
          <span class="resource-component-page">{{ currentPageName }}</span>
        </div>
        <span class="resource-component-count">{{ filteredCells.length }}</span>
      </div>
      <div class="resource-component-search">
        <SearchOutlined />
        <input v-model="keyword" type="search" :placeholder="$t('editor.auto.searchPlaceholder')" :aria-label="$t('editor.auto.searchPlaceholder')" />
      </div>
      <div class="resource-component-list">
        <button
          v-for="cell in filteredCells"
          :key="cell.id"
          type="button"
          class="resource-component-item"
          :class="{ 'is-selected': selectedIds.includes(cell.id) }"
          @click="emit('select-cell', cell.id)"
        >
          <span class="resource-component-item-icon">
            <BorderOutlined />
          </span>
          <span class="resource-component-item-name" :title="cellName(cell)">{{ cellName(cell) }}</span>
        </button>
        <div v-if="!filteredCells.length" class="resource-component-empty">{{ $t('editor.auto.noLocatableComponents') }}</div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import {
  AppstoreOutlined,
  BorderOutlined,
  CopyOutlined,
  DeleteOutlined,
  DesktopOutlined,
  FileTextOutlined,
  FormOutlined,
  HomeOutlined,
  LockOutlined,
  MobileOutlined,
  PlusOutlined,
  RightOutlined,
  SearchOutlined
} from "@ant-design/icons-vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Editor2DResourcePanel" });

const props = withDefaults(
  defineProps<{
    pages: any[];
    currentPageId?: string;
    currentPageName?: string;
    cells?: any[];
    selectedIds?: string[];
  }>(),
  { currentPageId: "", currentPageName: "", cells: () => [], selectedIds: () => [] }
);

const emit = defineEmits<{
  (e: "select-page", id: string): void;
  (e: "add-page"): void;
  (e: "add-login-page"): void;
  (e: "rename-page", page: any): void;
  (e: "copy-page", page: any): void;
  (e: "set-home", page: any): void;
  (e: "delete-page", page: any): void;
  (e: "sort-pages", from: number, to: number): void;
  (e: "select-cell", id: string): void;
}>();

const openPanels = reactive<Record<string, boolean>>({ pc: true, mobile: false });
const keyword = ref("");
let dragFrom = -1;
let dragPlatform = "";

function isMobilePage(page: any) {
  const platform = String(page?.platform || page?.Platform || "").toLowerCase();
  if (platform === "mobile") return true;
  return Number(page?.pageType ?? page?.PageType ?? 0) === 2;
}

const platforms = computed(() => {
  const all = props.pages || [];
  return [
    { key: "pc", get label() { return t('editor.auto.pcPlatform'); }, pages: all.filter((p) => !isMobilePage(p)) },
    { key: "mobile", get label() { return t('editor.auto.mobilePlatform'); }, pages: all.filter((p) => isMobilePage(p)) }
  ];
});

const filteredCells = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  return [...(props.cells || [])]
    .sort((a, b) => Number(b.zIndex || 0) - Number(a.zIndex || 0))
    .filter((cell) => {
      if (!kw) return true;
      const name = cellName(cell);
      return `${name} ${cell.shape} ${cell.id}`.toLowerCase().includes(kw);
    });
});

function cellName(cell: any) {
  return String(cell.data?.detail?.name || cell.shape || t('editor.auto.componentLabel'));
}

function togglePlatform(key: string) {
  openPanels[key] = !openPanels[key];
}

function addPage(key: string) {
  if (key === "mobile") emit("add-login-page");
  else emit("add-page");
}

function onDragStart(event: DragEvent, platform: string, index: number) {
  dragFrom = index;
  dragPlatform = platform;
  event.dataTransfer?.setData("text/plain", String(index));
}

function onDrop(platform: string, toIndex: number) {
  if (dragFrom < 0 || dragPlatform !== platform) {
    dragFrom = -1;
    dragPlatform = "";
    return;
  }
  if (dragFrom !== toIndex) {
    const list = platforms.value.find((p) => p.key === platform)?.pages || [];
    const fromId = list[dragFrom]?.id;
    const toId = list[toIndex]?.id;
    const globalFrom = (props.pages || []).findIndex((p) => p.id === fromId);
    const globalTo = (props.pages || []).findIndex((p) => p.id === toId);
    if (globalFrom >= 0 && globalTo >= 0 && globalFrom !== globalTo) {
      emit("sort-pages", globalFrom, globalTo);
    }
  }
  dragFrom = -1;
  dragPlatform = "";
}
</script>
