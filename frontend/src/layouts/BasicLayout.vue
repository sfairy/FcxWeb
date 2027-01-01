<template>
  <a-layout class="ism-layout">
    <a-layout-sider v-model="collapsed" :trigger="null" collapsible :width="220" theme="dark">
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
          <a-icon
            class="ism-trigger"
            :type="collapsed ? 'menu-unfold' : 'menu-fold'"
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
            <a-icon type="fullscreen" class="ism-action" @click="toggleFullscreen" />
          </a-tooltip>
          <a-dropdown>
            <span class="ism-user">
              <a-avatar size="small" :src="avatar" :icon="!avatar ? 'user' : undefined" />
              <span class="ism-user__name">{{ userName }}</span>
            </span>
            <a-menu slot="overlay" @click="onUserMenu">
              <a-menu-item key="profile"><a-icon type="user" /> 个人信息</a-menu-item>
              <a-menu-item key="password"><a-icon type="lock" /> 修改密码</a-menu-item>
              <a-menu-divider />
              <a-menu-item key="logout"><a-icon type="logout" /> 退出登录</a-menu-item>
            </a-menu>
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import MenuTree from "@/components/MenuTree.vue";
import { mapState } from "vuex";
import uiRoutes from "@/config/UiRoutes.json";
import menuTitlesJson from "@/config/MenuTitles.json";
const menuTitles: Record<string, any> = menuTitlesJson as Record<string, any>;
const PATH_BY_NAME: any = {};
uiRoutes.forEach((menuPathEntry?: any) => {
  PATH_BY_NAME[menuPathEntry.router] = menuPathEntry.path;
});
export default defineLooseComponent({
  name: "BasicLayout",
  components: {
    MenuTree
  },
  data() {
    return {
      collapsed: false,
      openKeys: [],
      logo: ""
    };
  },
  computed: {
    ...mapState("user", ["info"]),
    ...mapState("permission", ["menus"]),
    ...mapState("project", {
      projects: (projectState?: any) => projectState.list || [],
      currentProject: (projectStateSecondary?: any) => projectStateSecondary.uuid || ""
    }),
    userName() {
      return this.info && (this.info.name || this.info.Username || this.info.username) || "admin";
    },
    avatar() {
      return this.info && this.info.avatar || "";
    },
    selectedKeys() {
      const path = this.$route.path;
      return [path];
    },
    breadcrumbs() {
      const out: any[] = [{
        title: "首页",
        path: "/dashboard"
      }];
      const segs = this.$route.path.split("/").filter(Boolean);
      let acc = "";
      segs.forEach((pathSegment?: any) => {
        acc += "/" + pathSegment;
        const page = uiRoutes.find((menuPathEntrySecondary?: any) => menuPathEntrySecondary.path === acc);
        out.push({
          title: menuTitles[page ? page.router : pathSegment] || (page ? page.router : pathSegment),
          path: acc
        });
      });
      return out;
    }
  },
  watch: {
    "$route.path": {
      immediate: true,
      handler(path?: any) {
        const segs = path.split("/").filter(Boolean);
        const keys: any[] = [];
        let acc = "";
        segs.forEach((pathSegmentSecondary?: any) => {
          acc += "/" + pathSegmentSecondary;
          keys.push(acc);
        });
        this.openKeys = Array.from(new Set([...this.openKeys, ...keys]));
      }
    }
  },
  created() {
    if (!this.$store.state.permission.loaded) {
      this.$store.dispatch("permission/loadMenus", this.info && this.info.Menu);
    }
  },
  methods: {
    onOpenChange(keys?: any) {
      this.openKeys = keys;
    },
    onMenuClick({
      key: entryKey
    }: any) {
      if (entryKey && entryKey.startsWith("/")) this.$router.push(entryKey).catch(() => {});
    },
    toggleFullscreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
      } else {
        document.exitFullscreen && document.exitFullscreen();
      }
    },
    switchProject(uuid?: any) {
      this.$store.dispatch("project/switchProject", uuid);
    },
    onUserMenu({
      key: entryKeySecondary
    }: any) {
      if (entryKeySecondary === "logout") {
        this.$store.dispatch("user/logout");
        this.$router.push("/login");
      } else if (entryKeySecondary === "profile") {
        this.$router.push("/Account").catch(() => this.$router.push("/account"));
      } else if (entryKeySecondary === "password") {
        this.$router.push("/Setting").catch(() => this.$router.push("/dashboard"));
      }
    }
  },
  PATH_BY_NAME
});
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
