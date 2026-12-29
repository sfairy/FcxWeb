<template>
  <div class="layout">
    <!-- 侧边栏：amis nav 渲染菜单树 -->
    <aside class="layout__aside">
      <div class="layout__logo">ISM 工业监控平台</div>
      <AmisPage :schema="navSchema" class="layout__nav" />
    </aside>
    <!-- 主区：路由页面 -->
    <main class="layout__main">
      <router-view />
    </main>
  </div>
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "RootLayout",
  components: { AmisPage },
  computed: {
    // 侧边栏导航 schema：菜单树变化时自动重渲染
    navSchema() {
      return {
        type: "nav",
        link: { type: "link", to: "${label}" },
        options: this.$store.getters["permission/amisNavOptions"]
      }
    }
  },
  created() {
    // 进入主框架时拉取菜单树（已加载则跳过）
    if (!this.$store.getters["permission/routeNames"].length) {
      this.$store.dispatch("permission/loadMenus")
    }
  }
}
</script>

<style scoped>
.layout {
  display: flex;
  height: 100%;
}
.layout__aside {
  width: 220px;
  flex-shrink: 0;
  background: #1f2d3d;
  color: #fff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.layout__logo {
  padding: 16px;
  font-size: 15px;
  font-weight: 600;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.layout__nav {
  flex: 1;
  overflow: auto;
}
.layout__main {
  flex: 1;
  overflow: auto;
  background: #f5f7f9;
}
</style>