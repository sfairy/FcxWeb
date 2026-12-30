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

<script>import uiRoutes from "@/config/ui-routes.json";
import menuTitles from "@/config/menu-titles.json";
const PATH_BY_NAME = {};
uiRoutes.forEach(p => {
  PATH_BY_NAME[p.router] = p.path;
});
export default {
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
      return (this.nodes || []).map(n => this.normalize(n)).filter(n => n && n.title !== "root" && n.key !== "root");
    }
  },
  methods: {
    normalize(n, parentPath) {
      const base = parentPath || this.parentPath;
      const name = n.router || n.key || n.name;
      if (!name) return null;
      const path = n.path || PATH_BY_NAME[name] || (base + "/" + name).replace(/\/+/g, "/");
      const children = (n.children || []).map(c => this.normalize(c, path)).filter(Boolean);
      // 只保留存在页面组件的路由项；目录项（如 root）递归其子项
      if (!PATH_BY_NAME[name] && name !== "root" && children.length === 0) return null;
      return {
        key: name,
        title: n.title || menuTitles[name] || name,
        path,
        icon: n.icon,
        children
      };
    }
  }
};</script>
