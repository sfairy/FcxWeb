<!-- 路由视图别名：/Reporting 复用 ReportTemplateContent.vue（CustomReportRuntimePanel）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./ReportTemplateContent.vue"

export default {
  name: "ReportingRouteView",
  components: { SharedView }
}
</script>
