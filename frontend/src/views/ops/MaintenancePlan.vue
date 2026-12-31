<!-- 路由视图别名：/MaintenancePlan 复用 Maintenance.vue（MaintenancePage）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./Maintenance.vue"

export default {
  name: "MaintenancePlanRouteView",
  components: { SharedView }
}
</script>
