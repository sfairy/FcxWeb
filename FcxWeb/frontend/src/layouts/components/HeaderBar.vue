<template>
  <a-layout-header class="fcxweb-header">
    <div class="fcxweb-header__left">
      <AppIcon
        class="fcxweb-trigger"
        :name="collapsed ? 'menu-unfold' : 'menu-fold'"
        @click="$emit('toggle')"
      />
      <a-breadcrumb class="fcxweb-breadcrumb">
        <a-breadcrumb-item>
          <router-link to="/dashboard">首页</router-link>
        </a-breadcrumb-item>
        <a-breadcrumb-item v-for="item in breadcrumbs" :key="item.path">
          <router-link v-if="item.path && item.path !== route.path" :to="item.path">
            {{ item.title }}
          </router-link>
          <span v-else>{{ item.title }}</span>
        </a-breadcrumb-item>
      </a-breadcrumb>
    </div>
    <div class="fcxweb-header__right">
      <a-select
        v-if="projects.length > 1"
        :value="currentProject"
        class="fcxweb-project"
        size="small"
        @change="switchProject"
      >
        <a-select-option
          v-for="project in projects"
          :key="project.uuid || project.UUID || String(project)"
          :value="project.uuid || project.UUID || String(project)"
        >
          {{ project.name || project.Name || String(project) }}
        </a-select-option>
      </a-select>
      <span class="fcxweb-header__user">
        <a-avatar size="small" :src="avatar || undefined">
          <template v-if="!avatar"><AppIcon name="user" /></template>
        </a-avatar>
        <span class="fcxweb-header__name">{{ userName }}</span>
      </span>
      <a-dropdown>
        <span class="fcxweb-header__lang" @click.prevent>
          <AppIcon name="global" />
          <span>{{ langLabel }}</span>
        </span>
        <template #overlay>
          <a-menu @click="onLangMenu">
            <a-menu-item key="zh">简体中文</a-menu-item>
            <a-menu-item key="en">English</a-menu-item>
          </a-menu>
        </template>
      </a-dropdown>
      <a-tooltip title="系统设置">
        <span class="fcxweb-header__action" @click="$emit('open-setting')">
          <AppIcon name="setting" />
        </span>
      </a-tooltip>
      <a-dropdown>
        <span class="fcxweb-header__action">
          <AppIcon name="down" />
        </span>
        <template #overlay>
          <a-menu @click="onUserMenu">
            <a-menu-item key="profile"><AppIcon name="user" /> 个人中心</a-menu-item>
            <a-menu-item key="password"><AppIcon name="lock" /> 修改密码</a-menu-item>
            <a-menu-divider />
            <a-menu-item key="logout"><AppIcon name="logout" /> 退出登录</a-menu-item>
          </a-menu>
        </template>
      </a-dropdown>
    </div>
  </a-layout-header>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import AppIcon from "@/components/base/AppIcon.vue";
import { useUserStore } from "@/stores/user";
import { useProjectStore } from "@/stores/project";
import { useSettingStore } from "@/stores/setting";
import { useAccountStore } from "@/stores/account";
import { usePermissionStore } from "@/stores/permission";
import uiRoutes from "@/config/UiRoutes.json";
import menuTitlesJson from "@/config/MenuTitles.json";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

defineOptions({ name: "LayoutHeader" });

defineProps<{ collapsed?: boolean }>();
defineEmits<{
  (event: "toggle"): void;
  (event: "open-setting"): void;
}>();

const route = useRoute();
const router = useRouter();
const user = useUserStore();
const project = useProjectStore();
const setting = useSettingStore();
const account = useAccountStore();
const permission = usePermissionStore();
const { info } = storeToRefs(user);
const { list: projects, uuid } = storeToRefs(project);

const menuTitles = menuTitlesJson as Record<string, string>;
const currentProject = computed(() => uuid.value);
const userName = computed(() => {
  const data = info.value as DynamicRecord | null;
  return String((data && (data.name || data.Username || data.username)) || "超级管理员");
});
const avatar = computed(() => {
  const data = info.value as DynamicRecord | null;
  return String((data && data.avatar) || "");
});
const langLabel = computed(() => (setting.lang === "US" ? "English" : setting.lang === "HK" ? "繁體" : "简体"));

const breadcrumbs = computed<DynamicRecord[]>(() => {
  const out: DynamicRecord[] = [];
  const segs = route.path.split("/").filter(Boolean);
  let acc = "";
  segs.forEach((seg, index) => {
    acc += "/" + seg;
    const page = (uiRoutes as DynamicRecord[]).find((item) => item.path === acc);
    const title =
      (route.meta && route.meta.title) ||
      menuTitles[page ? (page.router as string) : seg] ||
      seg;
    if (index < segs.length - 1 || segs.length === 1) {
      out.push({ title, path: acc });
    }
  });
  return out;
});

function switchProject(value: DynamicValue) {
  project.switchProject(String(value || ""));
}

function onLangMenu(info: { key: string | number }) {
  setting.setLang(String(info.key || "CN"));
}

function onUserMenu(info: { key: string | number }) {
  const key = String(info.key || "");
  if (key === "logout") {
    Promise.resolve(user.logout()).finally(() => {
      account.clear();
      project.clear();
      permission.setMenus([]);
      router.replace("/login");
    });
  } else if (key === "profile") {
    router.push({ path: "/Setting/Account", query: { tab: "basic" } }).catch(() => {});
  } else if (key === "password") {
    router.push({ path: "/Setting/Account", query: { tab: "security" } }).catch(() => {});
  }
}
</script>

<style lang="scss">
.fcxweb-header {
  position: fixed;
  top: 0;
  right: 0;
  left: 256px;
  z-index: 19;
  height: 50px !important;
  line-height: 50px !important;
  padding: 0 20px !important;
  background: rgba(255, 255, 255, 0.98) !important;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;

  &__left,
  &__right {
    display: flex;
    align-items: center;
    height: 100%;
  }

  &__right {
    gap: 16px;
  }

  &__user {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: #333;
  }

  &__lang,
  &__action {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    font-size: 14px;
    color: #333;
    padding: 0 4px;

    &:hover {
      color: #1890ff;
    }
  }

  .fcxweb-trigger {
    font-size: 18px;
    cursor: pointer;
    margin-right: 16px;
  }

  .fcxweb-breadcrumb {
    margin-left: 4px;
    font-size: 14px;
  }

  .fcxweb-project {
    width: 180px;
  }
}

.fcxweb-layout-collapsed .fcxweb-header {
  left: 80px;
}
</style>
