<!-- 路由视图别名：/CustomReport 复用 CustomReportDesigner.vue（CustomReportDesigner）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./CustomReportDesigner.vue"

export default {
  name: "CustomReportRouteView",
  components: { SharedView }
}
</script>
