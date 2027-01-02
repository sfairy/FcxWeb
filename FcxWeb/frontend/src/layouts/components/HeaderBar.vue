<template>
  <a-layout-header class="ant-layout-header light admin-header multi-page">
    <div class="admin-header-wide side" :class="{ fixed: setting.fixedHeader }">
      <template v-if="setting.isMobile || collapsed">
        <MenuUnfoldOutlined v-if="collapsed" class="trigger" @click="$emit('toggle')" />
        <MenuFoldOutlined v-else class="trigger" @click="$emit('toggle')" />
      </template>
      <div class="admin-header-right light">
        <a-dropdown placement="bottomRight" :trigger="['click']">
          <div class="header-avatar header-item" style="cursor: pointer">
            <a-avatar size="small" :src="avatar || undefined" />
            <span class="name">{{ userName }}</span>
          </div>
          <template #overlay>
            <a-menu class="avatar-menu" @click="onUserMenu">
              <a-menu-item key="profile"><UserOutlined /> 个人设置</a-menu-item>
              <a-menu-item key="password"><LockOutlined /> 密码修改</a-menu-item>
              <a-menu-divider />
              <a-menu-item key="logout"><LogoutOutlined /> 退出登录</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
        <a-dropdown placement="bottomRight" :trigger="['click']">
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
import { computed } from "vue";
import { useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import {
  GlobalOutlined,
  LockOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined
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
const user = useUserStore();
const project = useProjectStore();
const setting = useSettingStore();
const account = useAccountStore();
const permission = usePermissionStore();
const { info } = storeToRefs(user);

const userName = computed(() => {
  const data = info.value as DynamicRecord | null;
  return String((data && (data.name || data.Username || data.username)) || "超级管理员");
});
const avatar = computed(() => {
  const data = info.value as DynamicRecord | null;
  return String((data && data.avatar) || "");
});
const langAlias = computed(() => {
  const found = (setting.langList || []).find((item: DynamicRecord) => item.key === setting.lang);
  return String((found && found.alias) || "简体");
});

function onLangMenu(info: { key: string | number }) {
  setting.setLang(String(info.key || "CN"));
}

function onUserMenu(menuInfo: { key: string | number }) {
  const key = String(menuInfo.key || "");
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
.admin-layout {
  .admin-header {
    padding: 0;
    z-index: 2;
    height: 50px;
    line-height: 50px;
    background: rgba(255, 255, 255, 0.98) !important;
    box-shadow: 0 1px 8px rgba(20, 35, 50, 0.05) !important;
    position: relative;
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
