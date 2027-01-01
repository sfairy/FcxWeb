<template>
  <a-layout class="ism-layout" :class="{ 'ism-layout-collapsed': collapsed, 'ism-color-weak': uiConfig.theme.colorWeak }">
    <Sidebar v-model:open-keys="openKeys" :collapsed="collapsed" />
    <a-layout class="ism-main" :class="{ 'ism-main--collapsed': collapsed }">
      <HeaderBar
        :collapsed="collapsed"
        @toggle="collapsed = !collapsed"
        @open-setting="settingOpen = true"
      />
      <a-layout-content class="ism-content">
        <transition :name="transitionName" mode="out-in">
          <router-view :key="route.fullPath" />
        </transition>
        <FooterBar />
      </a-layout-content>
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
  </a-layout>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useUserStore } from "@/stores/user";
import { usePermissionStore } from "@/stores/permission";
import { useRoute } from "vue-router";
import Sidebar from "@/layouts/components/Sidebar.vue";
import HeaderBar from "@/layouts/components/HeaderBar.vue";
import SettingDrawer from "@/layouts/components/SettingDrawer.vue";
import AssistantWidget from "@/layouts/components/AssistantWidget.vue";
import FooterBar from "@/layouts/components/FooterBar.vue";
import type { DynamicRecord } from "@/types/dynamic";

defineOptions({ name: "BasicLayout" });

const route = useRoute();
const user = useUserStore();
const permission = usePermissionStore();
const collapsed = ref(false);
const openKeys = ref<string[]>([]);
const settingOpen = ref(false);

const CONFIG_KEY = "ism-ui-config";
const defaultConfig = (): { theme: DynamicRecord; animation: string; direction: string } => ({
  theme: { color: "#1890ff", colorWeak: false },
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

const transitionName = computed(() => {
  if (uiConfig.animation === "disabled") return "none";
  if (uiConfig.animation === "zoom") return "ism-zoom";
  if (uiConfig.animation === "slide-left" || uiConfig.animation === "slide-right") {
    return uiConfig.direction === "rtl" ? "ism-slide-right" : "ism-slide-left";
  }
  return "ism-fade";
});

function applyConfig() {
  if (typeof document === "undefined") return;
  document.documentElement.style.setProperty("--ism-primary", String(uiConfig.theme.color || "#1890ff"));
  document.documentElement.classList.toggle("ism-color-weak", Boolean(uiConfig.theme.colorWeak));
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

watch(() => uiConfig.theme, applyConfig, { deep: true });
onMounted(() => {
  applyConfig();
  if (!permission.loaded) {
    permission.loadMenus(user.info && (user.info as Record<string, unknown>).Menu);
  }
});
</script>

<style lang="scss">
.ism-layout {
  min-height: 100vh;
  background: #f5f7fa;

  .ism-main {
    margin-left: 256px;
    padding-top: 50px;
    min-height: 100vh;
    transition: margin-left 0.2s;
    background: #f5f7fa;
  }

  .ism-main--collapsed {
    margin-left: 80px;
  }

  .ism-content {
    margin: 59px 0 12px;
    padding: 12px;
    background: #fff;
    border-radius: 2px;
    overflow: auto;
    min-height: calc(100vh - 109px);
  }
}

.ism-color-weak {
  filter: grayscale(0.8);
}

.ism-fade-enter-active,
.ism-fade-leave-active {
  transition: opacity 0.2s;
}
.ism-fade-enter-from,
.ism-fade-leave-to {
  opacity: 0;
}

.ism-slide-left-enter-active,
.ism-slide-left-leave-active,
.ism-slide-right-enter-active,
.ism-slide-right-leave-active {
  transition: transform 0.2s ease, opacity 0.2s;
}
.ism-slide-left-enter-from {
  transform: translateX(16px);
  opacity: 0;
}
.ism-slide-left-leave-to {
  transform: translateX(-16px);
  opacity: 0;
}
.ism-slide-right-enter-from {
  transform: translateX(-16px);
  opacity: 0;
}
.ism-slide-right-leave-to {
  transform: translateX(16px);
  opacity: 0;
}

.ism-zoom-enter-active,
.ism-zoom-leave-active {
  transition: transform 0.2s ease, opacity 0.2s;
}
.ism-zoom-enter-from,
.ism-zoom-leave-to {
  transform: scale(0.98);
  opacity: 0;
}
</style>
