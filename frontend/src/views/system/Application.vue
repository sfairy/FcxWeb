<!-- 路由视图别名：/Application 复用 MenuManager.vue（MenuManager）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./MenuManager.vue"

export default {
  name: "ApplicationRouteView",
  components: { SharedView }
}
</script>
