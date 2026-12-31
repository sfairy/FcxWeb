<!-- 路由视图别名：/DataWarehouse 复用 DataHistory.vue（DataHistory）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./DataHistory.vue"

export default {
  name: "DataWarehouseRouteView",
  components: { SharedView }
}
</script>
