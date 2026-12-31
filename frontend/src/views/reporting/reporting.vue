<!-- 路由视图别名：/reporting 复用 reportTemplateContent.vue（CustomReportRuntimePanel）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./reportTemplateContent.vue"

export default {
  name: "ReportingRouteView",
  components: { SharedView }
}
</script>
