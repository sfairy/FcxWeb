<!-- 路由视图别名：/application 复用 menuManager.vue（MenuManager）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./menuManager.vue"

export default {
  name: "ApplicationRouteView",
  components: { SharedView }
}
</script>
