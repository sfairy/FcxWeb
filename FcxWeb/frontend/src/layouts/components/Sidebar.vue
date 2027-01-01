<template>
  <a-layout-sider
    class="fcxweb-sider"
    :collapsed="collapsed"
    :trigger="null"
    collapsible
    :width="256"
    :collapsed-width="80"
    theme="light"
  >
    <div class="fcxweb-logo" @click="goDashboard">
      <img v-if="logo" :src="logo" alt="FcxWeb" class="fcxweb-logo__img" />
      <span v-else class="fcxweb-logo__text">FcxWeb 组态监控软件</span>
    </div>
    <div class="fcxweb-menu-scroll">
      <a-menu
        class="fcxweb-menu"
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
    </div>
  </a-layout-sider>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import MenuTree from "@/components/MenuTree.vue";
import { usePermissionStore } from "@/stores/permission";
import { useSettingStore } from "@/stores/setting";
import type { DynamicValue } from "@/types/dynamic";

defineOptions({ name: "LayoutSidebar" });

defineProps<{ collapsed?: boolean; openKeys?: string[] }>();
const emit = defineEmits<{
  (event: "update:openKeys", keys: string[]): void;
}>();

const route = useRoute();
const router = useRouter();
const permission = usePermissionStore();
const setting = useSettingStore();
const { menus } = storeToRefs(permission);
const displayMenus = computed<DynamicValue[]>(() => {
  const list = menus.value as DynamicValue[];
  if (Array.isArray(list) && list.length === 1 && list[0] && typeof list[0] === "object" && (list[0] as Record<string, unknown>).children) {
    return ((list[0] as Record<string, unknown>).children as DynamicValue[]) || [];
  }
  return list || [];
});

const logo = computed(() => setting.SystemLogo || "");
const selectedKeys = computed<string[]>(() => [route.path]);
const openKeys = computed<string[]>({
  get: () => {
    const keys = (route.meta && (route.meta.openKeys as string[])) || [];
    return keys.length ? keys : parentKeys(route.path);
  },
  set: (keys) => emit("update:openKeys", keys)
});

function parentKeys(path: string): string[] {
  const result: string[] = [];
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

function goDashboard() {
  router.push("/dashboard").catch(() => {});
}
</script>

<style lang="scss">
.fcxweb-sider {
  position: fixed !important;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 20;
  background: #fff !important;
  box-shadow: 2px 0 8px rgba(29, 35, 41, 0.05);
  overflow: hidden;
  display: flex;
  flex-direction: column;

  .ant-layout-sider-children {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #fff;
  }

  .fcxweb-logo {
    height: 64px;
    flex: 0 0 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 16px;
    cursor: pointer;
    overflow: hidden;
    background: #fff;
    color: #1d2329;
    font-size: 18px;
    font-weight: 600;
    letter-spacing: 0.5px;
    white-space: nowrap;

    &__img {
      max-height: 34px;
      max-width: 200px;
    }
  }

  .fcxweb-menu-scroll {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding-bottom: 12px;
  }

  .fcxweb-menu {
    border-inline-end: none !important;
    background: #fff !important;
    font-size: 14px;

    .ant-menu-item,
    .ant-menu-submenu-title {
      height: 40px;
      line-height: 40px;
      margin: 4px 8px;
      width: calc(100% - 16px);
      border-radius: 4px;
    }

    .ant-menu-sub.ant-menu-inline {
      background: #fff !important;
    }

    .ant-menu-item-selected {
      color: #1890ff;
      background: #e6f7ff;
      font-weight: 500;
    }

    .ant-menu-item .anticon,
    .ant-menu-submenu-title .anticon {
      font-size: 16px;
    }
  }

  &::-webkit-scrollbar,
  .fcxweb-menu-scroll::-webkit-scrollbar {
    width: 6px;
  }
}
</style>
