<!-- 路由视图别名：/customReport 复用 customReportDesigner.vue（CustomReportDesigner）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./customReportDesigner.vue"

export default {
  name: "CustomReportRouteView",
  components: { SharedView }
}
</script>
