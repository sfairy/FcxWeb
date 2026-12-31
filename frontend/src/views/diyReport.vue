<!-- 路由视图别名：/diyReport 复用 diyReportTemplate.vue（diyDataHistoryTemplete）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./diyReportTemplate.vue"

export default {
  name: "DiyReportRouteView",
  components: { SharedView }
}
</script>
