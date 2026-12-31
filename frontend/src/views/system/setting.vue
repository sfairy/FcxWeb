<!-- 路由视图别名：/setting 复用 systemParams.vue（SystemParams）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./systemParams.vue"

export default {
  name: "SettingRouteView",
  components: { SharedView }
}
</script>
