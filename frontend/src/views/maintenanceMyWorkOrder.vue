<!-- 路由视图别名：/maintenanceMyWorkOrder 复用 maintenance.vue（MaintenancePage）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./maintenance.vue"

export default {
  name: "MaintenanceMyWorkOrderRouteView",
  components: { SharedView }
}
</script>
