<!-- 路由视图别名：/MaintenanceDeviceArchive 复用 Maintenance.vue（MaintenancePage）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./Maintenance.vue"

export default {
  name: "MaintenanceDeviceArchiveRouteView",
  components: { SharedView }
}
</script>
