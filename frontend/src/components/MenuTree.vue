<template>

  <span class="menu-tree">
    <template :key="node.path" v-for="node in visibleNodes">
      <a-sub-menu v-if="node.children && node.children.length"  :title="node.title">
        <template #title>
          <AppIcon v-if="node.icon" :name="node.icon" />
          <span>{{ node.title }}</span>
        </template>
        <menu-tree :nodes="node.children" :parent-path="node.path" />
      </a-sub-menu>
      <a-menu-item v-else >
        <AppIcon v-if="node.icon" :name="node.icon" />
        <span>{{ node.title }}</span>
      </a-menu-item>
    </template>
  </span>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import uiRoutes from "@/config/UiRoutes.json";
import menuTitlesJson from "@/config/MenuTitles.json";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "MenuTree" });
const __propsDecl = defineProps({
  nodes: {
    type: Array,
    default: () => []
  },
  parentPath: {
    type: String,
    default: ""
  }
});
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
const nodes = __computed(() => __propsDecl["nodes"]);
const parentPath = __computed(() => __propsDecl["parentPath"]);
const visibleNodes = __computed(function() {
return (__vm.nodes || []).map((menuNode?: DynamicValue) => __vm.normalize(menuNode)).filter((menuNodeSecondary?: DynamicValue) => menuNodeSecondary && menuNodeSecondary.title !== "root" && menuNodeSecondary.key !== "root");
});
function normalize(menuNodeTertiary, parentPath) {
const base = parentPath || __vm.parentPath;
const entityName = menuNodeTertiary.router || menuNodeTertiary.key || menuNodeTertiary.name;
if (!entityName) return null;
const path = menuNodeTertiary.path || PATH_BY_NAME[entityName] || (base + "/" + entityName).replace(/\/+/g, "/");
const children = (menuNodeTertiary.children || []).map((childNode?: DynamicValue) => __vm.normalize(childNode, path)).filter(Boolean);
// 只保留存在页面组件的路由项；目录项（如 root）递归其子项
// 只保留存在页面组件的路由项；目录项（如 root）递归其子项
if (!PATH_BY_NAME[entityName] && entityName !== "root" && children.length === 0) return null;
return {
  key: entityName,
  title: menuNodeTertiary.title || menuTitles[entityName] || entityName,
  path,
  icon: menuNodeTertiary.icon,
  children
};
}
const __state: Record<string, DynamicValue> = {
  get nodes() { return nodes.value; },
  get parentPath() { return parentPath.value; },
  get visibleNodes() { return visibleNodes.value; },
  normalize: normalize,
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
defineExpose(__vm);
</script>
