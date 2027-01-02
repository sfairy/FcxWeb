<template>
  <a-layout-header class="ant-layout-header light admin-header multi-page">
    <div class="admin-header-wide side" :class="{ fixed: setting.fixedHeader }">
      <a v-if="setting.isMobile" class="logo light" href="/" @click.prevent="router.push('/')">
        <img width="32" :src="mobileLogo" :alt="systemName" />
      </a>
      <template v-else-if="collapsed">
        <MenuUnfoldOutlined class="trigger" @click="$emit('toggle')" />
      </template>
      <div class="admin-header-right light">
        <a-dropdown v-model:open="userMenuOpen" placement="bottomLeft" :trigger="['click']">
          <div class="header-avatar header-item" style="cursor: pointer">
            <a-avatar class="avatar" size="small" :src="avatar || undefined" />
            <span class="name">{{ userName }}</span>
          </div>
          <template #overlay>
            <ul class="ant-dropdown-menu ant-dropdown-menu-root ant-dropdown-menu-vertical ant-dropdown-menu-light avatar-menu" role="menu">
              <li role="menuitem" class="ant-dropdown-menu-item">
                <a :href="profileHref" @click.prevent="goProfile">
                  <i aria-label="图标: user" class="anticon anticon-user">
                    <svg viewBox="64 64 896 896" data-icon="user" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M858.5 763.6a374 374 0 0 0-80.6-119.5 375.63 375.63 0 0 0-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1-.4.2-.8.3-1.2.5-44.8 18.9-85 46-119.5 80.6a375.63 375.63 0 0 0-80.6 119.5A371.7 371.7 0 0 0 136 901.8a8 8 0 0 0 8 8.2h60c4.4 0 7.9-3.5 8-7.8 2-77.2 33-149.5 87.8-204.3 56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.4 3.6 7.8 8 7.8h60a8 8 0 0 0 8-8.2c-1-47.8-10.9-94.3-29.5-138.2zM512 534c-45.9 0-89.1-17.9-121.6-50.4S340 407.9 340 362c0-45.9 17.9-89.1 50.4-121.6S466.1 190 512 190s89.1 17.9 121.6 50.4S684 316.1 684 362c0 45.9-17.9 89.1-50.4 121.6S557.9 534 512 534z"/></svg>
                  </i>
                  <span style="margin-left: 5px">{{ t("header.Profile") }}</span>
                </a>
              </li>
              <li role="menuitem" class="ant-dropdown-menu-item">
                <a :href="projectHref" @click.prevent="goProject">
                  <i class="anticon">
                    <svg width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><use xlink:href="#icon-icon_xinyong_xianxing_jijin-250" /></svg>
                  </i>
                  <span style="margin-left: 5px">{{ t("header.ProjectList") }}</span>
                </a>
              </li>
              <li class="ant-dropdown-menu-item-divider"></li>
              <li role="menuitem" class="ant-dropdown-menu-item" @click="onLogout">
                <i aria-label="图标: poweroff" class="anticon anticon-poweroff" style="margin-right: 8px">
                  <svg viewBox="64 64 896 896" data-icon="poweroff" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M705.6 124.9a8 8 0 0 0-11.6 7.2v64.2c0 5.5 2.9 10.6 7.5 13.6a352.2 352.2 0 0 1 62.2 49.8c32.7 32.8 58.4 70.9 76.3 113.3a355 355 0 0 1 27.9 138.7c0 48.1-9.4 94.8-27.9 138.7a355.92 355.92 0 0 1-76.3 113.3 353.06 353.06 0 0 1-113.2 76.4c-43.8 18.6-90.5 28-138.5 28s-94.7-9.4-138.5-28a353.06 353.06 0 0 1-113.2-76.4A355.92 355.92 0 0 1 184 650.4a355 355 0 0 1-27.9-138.7c0-48.1 9.4-94.8 27.9-138.7 17.9-42.4 43.6-80.5 76.3-113.3 19-19 39.8-35.6 62.2-49.8 4.7-2.9 7.5-8.1 7.5-13.6V132c0-6-6.3-9.8-11.6-7.2C178.5 195.2 82 339.3 80 506.3 77.2 745.1 272.5 943.5 511.2 944c239 .5 432.8-193.3 432.8-432.4 0-169.2-97-315.7-238.4-386.7zM480 560h64c4.4 0 8-3.6 8-8V88c0-4.4-3.6-8-8-8h-64c-4.4 0-8 3.6-8 8v464c0 4.4 3.6 8 8 8z"/></svg>
                </i>
                <span>{{ t("header.Logout") }}</span>
              </li>
            </ul>
          </template>
        </a-dropdown>
        <a-dropdown placement="bottomLeft" :trigger="['click']">
          <div class="lang header-item">
            <GlobalOutlined />
            <span class="lang-name">{{ langAlias }}</span>
          </div>
          <template #overlay>
            <a-menu :selected-keys="[setting.lang]" @click="onLangMenu">
              <a-menu-item v-for="item in setting.langList" :key="item.key">{{ item.name }}</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
    </div>
  </a-layout-header>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import { useI18nLocale } from "@/composables/useI18nLocale";
import {
  GlobalOutlined,
  MenuUnfoldOutlined
} from "@ant-design/icons-vue";
import { useUserStore } from "@/stores/user";
import { useProjectStore } from "@/stores/project";
import { useSettingStore } from "@/stores/setting";
import { useAccountStore } from "@/stores/account";
import { usePermissionStore } from "@/stores/permission";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

defineOptions({ name: "LayoutHeader" });

defineProps<{ collapsed?: boolean }>();
defineEmits<{
  (event: "toggle"): void;
  (event: "open-setting"): void;
}>();

const router = useRouter();
const { t } = useI18nLocale();
const user = useUserStore();
const project = useProjectStore();
const setting = useSettingStore();
const account = useAccountStore();
const permission = usePermissionStore();
const { info } = storeToRefs(user);

const systemName = computed(() => String(setting.systemName || "ISM 组态监控软件"));
const mobileLogo = computed(() => String(setting.SystemLogo || "/static/images/ism-logo.png"));

const userName = computed(() => {
  const data = info.value as DynamicRecord | null;
  return String((data && (data.name || data.Username || data.username)) || t("header.superAdmin"));
});
const avatar = computed(() => {
  const data = info.value as DynamicRecord | null;
  return String((data && data.avatar) || "");
});
const userMenuOpen = ref(false);
const profileHref = computed(() => router.resolve("/Setting/Account").href);
const projectHref = computed(() => router.resolve("/Project").href);
const langAlias = computed(() => {
  const found = (setting.langList || []).find((item: DynamicRecord) => item.key === setting.lang);
  if (setting.lang === "US") return "English";
  if (setting.lang === "HK") return "繁體";
  return String((found && found.alias) || "简体");
});

function onLangMenu(info: { key: string | number }) {
  setting.setLang(String(info.key || "CN"));
}

function goProfile() {
  userMenuOpen.value = false;
  router.push("/Setting/Account").catch(() => {});
}

function goProject() {
  userMenuOpen.value = false;
  router.push("/Project").catch(() => {});
}

function onLogout() {
  userMenuOpen.value = false;
  Promise.resolve(user.logout()).finally(() => {
    account.clear();
    project.clear();
    permission.setMenus([]);
    router.replace("/login");
  });
}
</script>

<style lang="scss">
.admin-layout {
  .admin-header {
    padding: 0;
    z-index: 2;
    height: 50px;
    line-height: 50px;
    background: rgba(255, 255, 255, 0.98) !important;
    box-shadow: 0 1px 8px rgba(20, 35, 50, 0.05) !important;
    position: static;
    overflow: hidden;
    transition: all 0.2s;

    .admin-header-wide {
      padding-left: 5px;
      position: relative;

      &.side {
        padding-right: 12px;
      }

      &.fixed {
        max-width: none;
        margin: 0;
      }

      .trigger {
        font-size: 20px;
        line-height: 50px;
        padding: 0 12px;
        cursor: pointer;
        transition: color 0.3s;
        color: #1f2933;

        &:hover {
          color: #13c2c2;
        }
      }

      .admin-header-right {
        float: right;
        display: flex;
        align-items: center;
        height: 50px;
        color: inherit;

        .header-item {
          color: inherit;
          padding: 0 12px;
          cursor: pointer;
          align-self: center;
          height: 50px;
          line-height: 50px;
          min-width: 42px;
          transition: background-color 0.16s ease, color 0.16s ease;
        }

        .header-item:hover {
          background-color: rgba(0, 0, 0, 0.024);
        }

        .header-avatar {
          display: inline-flex;
          align-items: center;

          .avatar {
            margin-right: 8px;
            align-self: center;
          }

          .name {
            font-weight: 500;
            align-self: center;
          }
        }

        .lang {
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
      }
    }
  }
}
</style>
