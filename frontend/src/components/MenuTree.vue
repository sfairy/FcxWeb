<template>
  <span class="menu-tree">
    <template v-for="node in visibleNodes">
      <a-sub-menu v-if="node.children && node.children.length" :key="node.path" :title="node.title">
        <template slot="title">
          <a-icon v-if="node.icon" :type="node.icon" />
          <span>{{ node.title }}</span>
        </template>
        <menu-tree :nodes="node.children" :parent-path="node.path" />
      </a-sub-menu>
      <a-menu-item v-else :key="node.path">
        <a-icon v-if="node.icon" :type="node.icon" />
        <span>{{ node.title }}</span>
      </a-menu-item>
    </template>
  </span>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import uiRoutes from "@/config/UiRoutes.json";
import menuTitlesJson from "@/config/MenuTitles.json";
const menuTitles: Record<string, any> = menuTitlesJson as Record<string, any>;
const PATH_BY_NAME: any = {};
uiRoutes.forEach((menuPathEntry?: any) => {
  PATH_BY_NAME[menuPathEntry.router] = menuPathEntry.path;
});
export default defineLooseComponent({
  name: "MenuTree",
  props: {
    nodes: {
      type: Array,
      default: () => []
    },
    parentPath: {
      type: String,
      default: ""
    }
  },
  computed: {
    visibleNodes() {
      return (this.nodes || []).map((menuNode?: any) => this.normalize(menuNode)).filter((menuNodeSecondary?: any) => menuNodeSecondary && menuNodeSecondary.title !== "root" && menuNodeSecondary.key !== "root");
    }
  },
  methods: {
    normalize(menuNodeTertiary?: any, parentPath?: any) {
      const base = parentPath || this.parentPath;
      const entityName = menuNodeTertiary.router || menuNodeTertiary.key || menuNodeTertiary.name;
      if (!entityName) return null;
      const path = menuNodeTertiary.path || PATH_BY_NAME[entityName] || (base + "/" + entityName).replace(/\/+/g, "/");
      const children = (menuNodeTertiary.children || []).map((childNode?: any) => this.normalize(childNode, path)).filter(Boolean);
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
  }
});
</script>
