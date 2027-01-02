<template>
  <a-layout class="admin-layout beauty-scroll" :class="{ 'is-mobile': setting.isMobile, 'is-mobile-open': setting.isMobile && mobileOpen, 'week-mode': uiConfig.theme.colorWeak }">
    <div v-if="setting.isMobile" class="drawer left" :class="mobileOpen ? 'open' : 'close'">
      <div class="content beauty-scroll">
        <Sidebar :collapsed="collapsed" :open-keys="openKeys" @update:open-keys="(keys) => (openKeys = keys)" @toggle="toggleCollapse" />
      </div>
    </div>
    <Sidebar v-else :collapsed="collapsed" :open-keys="openKeys" @update:open-keys="(keys) => (openKeys = keys)" @toggle="toggleCollapse" />
    <div v-if="!setting.isMobile" class="virtual-side" :style="{ width: sideWidth }"></div>
    <a-layout class="admin-layout-main beauty-scroll">
      <HeaderBar :collapsed="setting.isMobile ? !mobileOpen : collapsed" @toggle="toggleCollapse" @open-setting="settingOpen = true" />
      <header v-if="setting.fixedHeader" class="ant-layout-header virtual-header multi-page"></header>
      <PageHeader v-if="showPageHeader" />
      <a-layout-content class="admin-layout-content" :style="contentStyle">
        <div class="tabs-view-content side fixed">
          <router-view v-slot="{ Component }">
            <transition :name="transitionName" mode="out-in">
              <component :is="Component" :key="route.fullPath" />
            </transition>
          </router-view>
        </div>
      </a-layout-content>
      <a-layout-footer class="admin-layout-footer">
        <FooterBar />
      </a-layout-footer>
    </a-layout>
    <SettingDrawer
      v-model:open="settingOpen"
      :theme="uiConfig.theme"
      :animation="uiConfig.animation"
      :direction="uiConfig.direction"
      @update:theme="onUpdateTheme"
      @update:animation="(value) => (uiConfig.animation = value)"
      @update:direction="(value) => (uiConfig.direction = value)"
      @save="saveConfig"
      @reset="resetConfig"
    />
    <AssistantWidget />
    <div v-if="setting.isMobile" class="mask" :class="mobileOpen ? 'open' : 'close'" @click="mobileOpen = false"></div>
  </a-layout>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { useUserStore } from "@/stores/user";
import { usePermissionStore } from "@/stores/permission";
import { useSettingStore } from "@/stores/setting";
import Sidebar from "@/layouts/components/Sidebar.vue";
import HeaderBar from "@/layouts/components/HeaderBar.vue";
import PageHeader from "@/layouts/components/PageHeader.vue";
import SettingDrawer from "@/layouts/components/SettingDrawer.vue";
import AssistantWidget from "@/layouts/components/AssistantWidget.vue";
import FooterBar from "@/layouts/components/FooterBar.vue";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

defineOptions({ name: "BasicLayout" });

const route = useRoute();
const user = useUserStore();
const permission = usePermissionStore();
const setting = useSettingStore();
const collapsed = ref(false);
const mobileOpen = ref(false);
const openKeys = ref<string[]>([]);
const settingOpen = ref(false);

const SIDER_WIDTH = 256;
const SIDER_COLLAPSED_WIDTH = 80;

const CONFIG_KEY = "fcxweb-ui-config";
const defaultConfig = (): { theme: DynamicRecord; animation: string; direction: string } => ({
  theme: { color: "#13c2c2", colorWeak: false },
  animation: "fade",
  direction: "ltr"
});

function loadConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONFIG_KEY) || "null");
    if (saved && typeof saved === "object") {
      return {
        theme: Object.assign(defaultConfig().theme, saved.theme || {}),
        animation: saved.animation || "fade",
        direction: saved.direction || "ltr"
      };
    }
  } catch {
    // ignore invalid stored config
  }
  return defaultConfig();
}

const uiConfig = reactive(loadConfig());

const sideWidth = computed(() => `${collapsed.value ? SIDER_COLLAPSED_WIDTH : SIDER_WIDTH}px`);

const transitionName = computed(() => {
  if (!setting.animate) return "page-none";
  if (uiConfig.animation === "disabled") return "page-none";
  if (uiConfig.animation === "zoom") return "page-zoom";
  if (uiConfig.animation === "slide-left" || uiConfig.animation === "slide-right") {
    return uiConfig.direction === "rtl" ? "page-slide-right" : "page-slide-left";
  }
  return "page-fade";
});

const showPageHeader = computed(() => {
  const name = String((route.meta && route.meta.name) || "");
  if (["404", "500", "403", "Exp500"].includes(name)) return false;
  if (route.path === "/404" || route.path === "/403" || route.path === "/500") return false;
  return Boolean(setting.showPageTitle);
});

const contentStyle = computed(() => {
  const min = Number(setting.pageMinHeight || 0);
  return min > 0 ? { minHeight: `${min}px` } : undefined;
});

function toggleCollapse() {
  if (setting.isMobile) {
    mobileOpen.value = !mobileOpen.value;
    return;
  }
  collapsed.value = !collapsed.value;
}

function applyConfig() {
  if (typeof document === "undefined") return;
  const color = String(uiConfig.theme.color || "#13c2c2");
  document.documentElement.style.setProperty("--fcxweb-primary", color);
  document.documentElement.style.setProperty("--antd-wave-shadow-color", color);
  document.documentElement.classList.toggle("week-mode", Boolean(uiConfig.theme.colorWeak));
}

function onUpdateTheme(patch: DynamicRecord) {
  Object.assign(uiConfig.theme, patch);
  applyConfig();
}

function saveConfig() {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(uiConfig));
  } catch {
    // ignore storage failures
  }
}

function resetConfig() {
  Object.assign(uiConfig, defaultConfig());
  try {
    localStorage.removeItem(CONFIG_KEY);
  } catch {
    // ignore storage failures
  }
  applyConfig();
}

function syncViewport() {
  if (typeof window === "undefined") return;
  const width = window.innerWidth || 1280;
  setting.isMobile = width <= 768;
  if (!setting.isMobile) {
    collapsed.value = false;
    mobileOpen.value = false;
  }
}

watch(
  () => uiConfig.theme,
  () => {
    applyConfig();
    setting.setTheme({ color: String(uiConfig.theme.color || "#13c2c2") });
  },
  { deep: true }
);

watch(
  () => route.path,
  () => {
    if (setting.isMobile) collapsed.value = true;
  }
);

onMounted(() => {
  applyConfig();
  syncViewport();
  window.addEventListener("resize", syncViewport);
  if (!permission.loaded) {
    permission.loadMenus(user.info && (user.info as Record<string, unknown>).Menu);
  }
});

onBeforeUnmount(() => {
  if (typeof window !== "undefined") window.removeEventListener("resize", syncViewport);
});
</script>

<style lang="scss">
.admin-layout {
  --admin-header-position: static;
  min-height: 100vh;
  background: #f5f7fa;

  .admin-layout-main {
    min-height: 100vh;
    background: #f5f7fa;
    overflow-x: hidden;
  }

  .admin-header {
    position: static !important;
    overflow: hidden !important;
  }

  .admin-layout-footer {
    padding: 0;
    background: transparent;
  }

  .admin-layout-content {
    padding: 14px 12px 0;
    background: #f5f7fa;
    flex: 1;
  }

  .virtual-side {
    flex: 0 0 auto;
    transition: width 0.2s;
  }

  .virtual-header {
    display: none;
  }
}

.admin-layout.is-mobile {
  .admin-layout-main {
    width: 100%;
  }

  .admin-header {
    position: static !important;
    width: 100% !important;
  }
}

.drawer {
  position: fixed;
  transition: 0.5s;
  height: 100vh;
  z-index: 100;
}

.drawer.left {
  left: 0;
}

.drawer.left.close {
  transform: translateX(-100%);
}

.drawer.left.open {
  transform: translateX(0);
}

.mask.open {
  display: block;
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.2s;
}
.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}

.page-slide-left-enter-active,
.page-slide-left-leave-active,
.page-slide-right-enter-active,
.page-slide-right-leave-active {
  transition: transform 0.2s ease, opacity 0.2s;
}
.page-slide-left-enter-from {
  transform: translateX(16px);
  opacity: 0;
}
.page-slide-left-leave-to {
  transform: translateX(-16px);
  opacity: 0;
}
.page-slide-right-enter-from {
  transform: translateX(-16px);
  opacity: 0;
}
.page-slide-right-leave-to {
  transform: translateX(16px);
  opacity: 0;
}

.page-zoom-enter-active,
.page-zoom-leave-active {
  transition: transform 0.2s ease, opacity 0.2s;
}
.page-zoom-enter-from,
.page-zoom-leave-to {
  transform: scale(0.98);
  opacity: 0;
}
.page-none-enter-active,
.page-none-leave-active {
  transition: none;
}
</style>
