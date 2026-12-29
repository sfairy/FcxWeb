<template>
  <div id="app">
    <!-- 全站唯一出口，页面由路由组件渲染 -->
    <router-view />
  </div>
</template>

<script>
export default {
  name: "app"
}
</script>

<style>
html,
body,
#app {
  height: 100%;
  margin: 0;
}
</style>