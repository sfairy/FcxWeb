<!-- 路由视图别名：/Setting 复用 SystemParams.vue（SystemParams）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./SystemParams.vue"

export default {
  name: "SettingRouteView",
  components: { SharedView }
}
</script>
