<!-- 路由视图别名：/dataWarehouse 复用 dataHistory.vue（DataHistory）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./dataHistory.vue"

export default {
  name: "DataWarehouseRouteView",
  components: { SharedView }
}
</script>
