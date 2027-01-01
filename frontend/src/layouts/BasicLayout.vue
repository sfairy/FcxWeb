<template>

  <a-layout class="ism-layout">
    <a-layout-sider v-model:collapsed="collapsed" :trigger="null" collapsible :width="220" theme="dark">
      <div class="ism-logo" @click="$router.push('/dashboard')">
        <img v-if="logo" :src="logo" alt="ISM" class="ism-logo__img" />
        <span v-else class="ism-logo__text">ISM 工业监控平台</span>
      </div>
      <a-menu
        mode="inline"
        theme="dark"
        :selected-keys="selectedKeys"
        :open-keys="openKeys"
        @openChange="onOpenChange"
        @click="onMenuClick"
      >
        <menu-tree :nodes="menus" />
      </a-menu>
    </a-layout-sider>
    <a-layout>
      <a-layout-header class="ism-header">
        <div class="ism-header__left">
          <AppIcon
            class="ism-trigger"
            :name="collapsed ? 'menu-unfold' : 'menu-fold'"
            @click="collapsed = !collapsed"
          />
          <a-breadcrumb class="ism-breadcrumb">
            <a-breadcrumb-item v-for="breadcrumbItem in breadcrumbs" :key="breadcrumbItem.path">
              <router-link v-if="breadcrumbItem.path &amp;&amp; breadcrumbItem.path !== $route.path" :to="breadcrumbItem.path">{{ breadcrumbItem.title }}</router-link>
              <span v-else>{{ breadcrumbItem.title }}</span>
            </a-breadcrumb-item>
          </a-breadcrumb>
        </div>
        <div class="ism-header__right">
          <a-select
            v-if="projects.length > 1"
            :value="currentProject"
            class="ism-project"
            size="small"
            @change="switchProject"
          >
            <a-select-option v-for="projectOption in projects" :key="projectOption.uuid || projectOption.UUID || projectOption" :value="projectOption.uuid || projectOption.UUID || projectOption">
              {{ projectOption.name || projectOption.Name || projectOption }}
            </a-select-option>
          </a-select>
          <a-tooltip title="全屏">
            <AppIcon name="fullscreen" class="ism-action" @click="toggleFullscreen" />
          </a-tooltip>
          <a-dropdown>
            <span class="ism-user">
              <a-avatar size="small" :src="avatar" :icon="!avatar ? 'user' : undefined" />
              <span class="ism-user__name">{{ userName }}</span>
            </span>
            <template #overlay><a-menu  @click="onUserMenu">
              <a-menu-item key="profile"><AppIcon name="user" /> 个人信息</a-menu-item>
              <a-menu-item key="password"><AppIcon name="lock" /> 修改密码</a-menu-item>
              <a-menu-divider />
              <a-menu-item key="logout"><AppIcon name="logout" /> 退出登录</a-menu-item>
            </a-menu></template>
          </a-dropdown>
        </div>
      </a-layout-header>
      <a-layout-content class="ism-content">
        <transition name="fade" mode="out-in">
          <router-view :key="$route.fullPath" />
        </transition>
      </a-layout-content>
    </a-layout>
  </a-layout>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import MenuTree from "@/components/MenuTree.vue";
import uiRoutes from "@/config/UiRoutes.json";
import menuTitlesJson from "@/config/MenuTitles.json";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "BasicLayout" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const menuTitles: Record<string, DynamicValue> = menuTitlesJson as Record<string, DynamicValue>;
const PATH_BY_NAME: DynamicValue = {};
uiRoutes.forEach((menuPathEntry?: DynamicValue) => {
  PATH_BY_NAME[menuPathEntry.router] = menuPathEntry.path;
});
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const collapsed = __ref(undefined);
const openKeys = __ref(undefined);
const logo = __ref(undefined);
const info = __computed(() => __vuex.state["user"]["info"]);
const menus = __computed(() => __vuex.state["permission"]["menus"]);
const projects = __computed(() => __vuex.state["project"]["projects"]);
const currentProject = __computed(() => __vuex.state["project"]["currentProject"]);
const userName = __computed(function() {
return __vm.info && (__vm.info.name || __vm.info.Username || __vm.info.username) || "admin";
});
const avatar = __computed(function() {
return __vm.info && __vm.info.avatar || "";
});
const selectedKeys = __computed(function() {
const path = __vm.$route.path;
return [path];
});
const breadcrumbs = __computed(function() {
const out: DynamicValue[] = [{
  title: "首页",
  path: "/dashboard"
}];
const segs = __vm.$route.path.split("/").filter(Boolean);
let acc = "";
segs.forEach((pathSegment?: DynamicValue) => {
  acc += "/" + pathSegment;
  const page = uiRoutes.find((menuPathEntrySecondary?: DynamicValue) => menuPathEntrySecondary.path === acc);
  out.push({
    title: menuTitles[page ? page.router : pathSegment] || (page ? page.router : pathSegment),
    path: acc
  });
});
return out;
});
function onOpenChange(keys) {
__vm.openKeys = keys;
}
function onMenuClick({
  key: entryKey
}) {
if (entryKey && entryKey.startsWith("/")) __vm.$router.push(entryKey).catch(() => {});
}
function toggleFullscreen() {
if (!document.fullscreenElement) {
  document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
} else {
  document.exitFullscreen && document.exitFullscreen();
}
}
function switchProject(uuid) {
__vm.$store.dispatch("project/switchProject", uuid);
}
function onUserMenu({
  key: entryKeySecondary
}) {
if (entryKeySecondary === "logout") {
  __vm.$store.dispatch("user/logout");
  __vm.$router.push("/login");
} else if (entryKeySecondary === "profile") {
  __vm.$router.push("/Account").catch(() => __vm.$router.push("/account"));
} else if (entryKeySecondary === "password") {
  __vm.$router.push("/Setting").catch(() => __vm.$router.push("/dashboard"));
}
}
const __state: Record<string, DynamicValue> = {
  get collapsed() { return collapsed.value; },
  set collapsed(v: DynamicValue) { collapsed.value = v; },
  get openKeys() { return openKeys.value; },
  set openKeys(v: DynamicValue) { openKeys.value = v; },
  get logo() { return logo.value; },
  set logo(v: DynamicValue) { logo.value = v; },
  get info() { return info.value; },
  get menus() { return menus.value; },
  get projects() { return projects.value; },
  get currentProject() { return currentProject.value; },
  get userName() { return userName.value; },
  get avatar() { return avatar.value; },
  get selectedKeys() { return selectedKeys.value; },
  get breadcrumbs() { return breadcrumbs.value; },
  onOpenChange: onOpenChange,
  onMenuClick: onMenuClick,
  toggleFullscreen: toggleFullscreen,
  switchProject: switchProject,
  onUserMenu: onUserMenu,
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = __refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && __refsList[key]) { __refsList[key].value = value; return true; } return false; } });
const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const __vm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) { (target as DynamicValue)[key] = value; return true; }
      if (!(key in target)) { target[key] = value; return true; }
    }
    return true;
  }
});
collapsed.value = (false);
openKeys.value = ([]);
logo.value = ("");
(() => {
if (!__vm.$store.state.permission.loaded) {
  __vm.$store.dispatch("permission/loadMenus", __vm.info && __vm.info.Menu);
}
})();
defineExpose(__vm);
</script>
<style lang="scss">
.ism-layout {
  min-height: 100vh;
  &__logo {
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    background: #002140;
    overflow: hidden;
    .ism-logo__img {
      max-height: 34px;
      max-width: 180px;
    }
  }
}
.ism-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  height: 56px;
  line-height: 56px;
  &__left,
  &__right {
    display: flex;
    align-items: center;
  }
}
.ism-trigger {
  font-size: 18px;
  cursor: pointer;
  margin-right: 16px;
}
.ism-breadcrumb {
  margin-left: 4px;
}
.ism-header__right {
  .ism-action {
    font-size: 16px;
    margin: 0 10px;
    cursor: pointer;
  }
  .ism-user {
    cursor: pointer;
    display: inline-flex;
    align-items: center;
  }
  .ism-user__name {
    margin-left: 8px;
    font-size: 14px;
  }
  .ism-project {
    width: 180px;
    margin-right: 8px;
  }
}
.ism-content {
  margin: 12px;
  padding: 12px;
  background: #fff;
  border-radius: 2px;
  overflow: auto;
  min-height: calc(100vh - 80px);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
