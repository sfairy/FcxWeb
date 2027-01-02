<template>
  <a-layout-sider
    class="side-menu beauty-scroll shadow fixed-side"
    :class="{ 'is-collapsed': collapsed }"
    :collapsed="collapsed"
    :trigger="null"
    collapsible
    :width="256"
    :collapsed-width="80"
    theme="light"
  >
    <div class="logo light" @click="goProject" @dblclick="toggleCollapse">
      <a href="#/Project" @click.prevent="goProject">
        <img v-if="logo" :src="logo" :alt="systemName" />
        <img v-else :src="fallbackLogo" :alt="systemName" />
      </a>
      <h1 v-show="!collapsed" :title="systemName">{{ systemName }}</h1>
    </div>
    <a-menu
      class="menu"
      mode="inline"
      theme="light"
      :inline-collapsed="collapsed"
      :selected-keys="selectedKeys"
      :open-keys="openKeys"
      @openChange="onOpenChange"
      @click="onMenuClick"
    >
      <menu-tree :nodes="displayMenus" />
    </a-menu>
  </a-layout-sider>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import MenuTree from "@/components/MenuTree.vue";
import { usePermissionStore } from "@/stores/permission";
import { useSettingStore } from "@/stores/setting";
import uiRoutesJson from "@/config/UiRoutes.json";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

defineOptions({ name: "LayoutSidebar" });

const props = defineProps<{ collapsed?: boolean; openKeys?: string[] }>();
const emit = defineEmits<{
  (event: "update:openKeys", keys: string[]): void;
  (event: "toggle"): void;
}>();

const route = useRoute();
const router = useRouter();
const permission = usePermissionStore();
const setting = useSettingStore();
const { menus } = storeToRefs(permission);

const uiRoutes = uiRoutesJson as DynamicRecord[];

const systemName = computed(() => String(setting.systemName || "ISM 组态监控软件"));
const logo = computed(() => setting.SystemLogo || "");
const fallbackLogo =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#19c8c8"/><stop offset="1" stop-color="#0e9c9c"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#g)"/><path d="M16 36h8l4-12 6 20 5-14 3 6h6" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  );

const hiddenMenuKeys = computed<Set<string>>(() => {
  const hidden = new Set<string>();
  const walk = (records: DynamicValue[] = []) => {
    for (const record of records || []) {
      const meta = record && typeof record === "object" ? (record.meta as DynamicRecord | undefined) : undefined;
      if (meta && (meta.invisible || meta.hidden)) {
        for (const candidate of [meta.name, record.name, record.path]) {
          if (typeof candidate === "string" && candidate) hidden.add(candidate);
        }
      }
      if (record && Array.isArray(record.children)) walk(record.children as DynamicValue[]);
    }
  };
  walk(router.getRoutes() as DynamicValue[]);
  return hidden;
});

function filterHiddenMenus(nodes: DynamicValue[]): DynamicValue[] {
  const hidden = hiddenMenuKeys.value;
  return (nodes || [])
    .filter((node) => {
      if (!node || typeof node !== "object") return false;
      const record = node as DynamicRecord;
      return !hidden.has(String(record.key || "")) && !hidden.has(String(record.path || ""));
    })
    .map((node) => {
      const record = node as DynamicRecord;
      return {
        ...record,
        children: Array.isArray(record.children) ? filterHiddenMenus(record.children as DynamicValue[]) : record.children
      };
    });
}

const displayMenus = computed<DynamicValue[]>(() => {
  const list = menus.value as DynamicValue[];
  if (
    Array.isArray(list) &&
    list.length === 1 &&
    list[0] &&
    typeof list[0] === "object" &&
    (list[0] as Record<string, unknown>).children
  ) {
    return filterHiddenMenus(((list[0] as Record<string, unknown>).children as DynamicValue[]) || []);
  }
  return filterHiddenMenus(list || []);
});

const selectedKeys = computed<string[]>(() => [route.path]);
const openKeys = computed<string[]>({
  get: () => {
    const keys = props.openKeys && props.openKeys.length ? props.openKeys : [];
    return keys.length ? keys : (route.meta && (route.meta.openKeys as string[])) || parentKeys(route.path);
  },
  set: (keys) => emit("update:openKeys", keys)
});

watch(
  () => route.path,
  (path) => {
    const parents = parentKeys(path);
    if (parents.length) emit("update:openKeys", parents);
  },
  { immediate: true }
);

function parentKeys(path: string): string[] {
  const result: string[] = [];
  const matched = uiRoutes.find((entry) => entry.path === path);
  if (matched && matched.parent) {
    const chain: string[] = [];
    let parent = String(matched.parent);
    while (parent && parent !== "root") {
      const parentEntry = uiRoutes.find((entry) => entry.router === parent);
      if (!parentEntry) break;
      chain.unshift(String(parentEntry.path || ""));
      parent = String(parentEntry.parent || "");
    }
    return chain.filter(Boolean);
  }
  const segs = path.split("/").filter(Boolean);
  let acc = "";
  segs.slice(0, -1).forEach((seg) => {
    acc += "/" + seg;
    result.push(acc);
  });
  return result;
}

function onOpenChange(keys: DynamicValue) {
  emit("update:openKeys", (keys || []) as string[]);
}

function onMenuClick(info: { key: string | number }) {
  const key = String(info.key || "");
  if (key.startsWith("/")) router.push(key).catch(() => {});
}

function goProject() {
  router.push("/Project").catch(() => {});
}

function toggleCollapse() {
  emit("toggle");
}
</script>

<style lang="scss">
.admin-layout {
  .side-menu {
    position: relative;
    height: 100vh;
    background: #ffffff !important;
    border-right: 1px solid #e5eaf0 !important;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    overflow-x: hidden !important;
    overflow-y: auto;
    z-index: 10;

    &.fixed-side {
      position: fixed;
      height: 100vh;
      left: 0;
      top: 0;
    }

    &.shadow {
      box-shadow: 1px 0 10px rgba(20, 35, 50, 0.06) !important;
    }

    &.is-collapsed {
      width: 80px !important;
      min-width: 80px !important;
      max-width: 80px !important;

      .logo {
        justify-content: center;
        padding: 0;

        h1 {
          display: none;
        }
      }
    }

    .ant-layout-sider-children {
      background: #ffffff;
    }

    .logo {
      height: 50px;
      line-height: 50px;
      display: flex;
      align-items: center;
      padding: 0 5px;
      background-color: #ffffff !important;
      border-bottom: 1px solid #e2e8f0 !important;
      transition: all 0.3s ease;
      overflow: hidden;
      border-radius: 0;
      cursor: pointer;

      &:hover {
        background-color: #e6fffa !important;
      }

      a {
        display: inline-flex;
        align-items: center;
      }

      img {
        height: 30px;
        width: auto;
        object-fit: contain;
        vertical-align: middle;
        transition: transform 0.3s ease;
      }

      &:hover img {
        transform: scale(1.08);
      }

      h1 {
        margin: 0 0 0 10px;
        font-size: 18px;
        font-weight: 700;
        line-height: 1;
        font-family: 黑体, "Microsoft YaHei", sans-serif;
        color: #0d0d0d !important;
        white-space: nowrap;
        transition: all 0.3s ease;
      }

      &:hover h1 {
        transform: scale(1.08);
      }
    }
  }

  .side-menu .menu.ant-menu {
    padding: 1px 0;
    background: #ffffff !important;
    color: #5f6b7a;
    font-size: 14px;
    border-inline-end: none !important;
    border-right: none !important;

    .ant-menu-sub.ant-menu-inline {
      background: #ffffff !important;
    }

    .ant-menu-item,
    .ant-menu-submenu-title {
      height: 40px;
      line-height: 40px;
      margin: 2px 8px 8px;
      width: calc(100% - 16px);
      padding-left: 24px !important;
      border-radius: 4px;
      color: #5f6b7a;
      transition: all 0.2s ease;
    }

    .ant-menu-sub .ant-menu-item {
      padding-left: 46px !important;
    }

    .ant-menu-item .anticon,
    .ant-menu-submenu-title .anticon {
      font-size: 14px;
    }

    .ant-menu-item:hover:not(.ant-menu-item-selected),
    .ant-menu-submenu-title:hover:not(.ant-menu-submenu-selected > .ant-menu-submenu-title) {
      background: linear-gradient(90deg, #b5f5ec, #e6fffa) !important;
      color: #13c2c2 !important;

      .anticon,
      .ant-menu-submenu-arrow {
        color: #13c2c2 !important;
      }
    }

    .ant-menu-item-selected,
    .ant-menu-submenu-title-selected {
      background: linear-gradient(90deg, #0ea6a6, #13c2c2) !important;
      color: #ffffff !important;
      font-weight: 600 !important;
      box-shadow: 0 4px 16px rgba(14, 166, 166, 0.25) !important;

      .anticon,
      .ant-menu-submenu-arrow,
      > a,
      > span {
        color: #ffffff !important;
      }
    }

    .ant-menu-submenu-selected > .ant-menu-submenu-title {
      color: #13c2c2;
    }

    &.ant-menu-inline-collapsed {
      .ant-menu-item,
      .ant-menu-submenu-title {
        padding: 0 28px !important;
      }
    }
  }
}

@media (max-width: 767px) {
  .admin-layout {
    .side-menu.fixed-side {
      z-index: 1000;
    }
  }
}
</style>
