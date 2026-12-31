<!-- 路由视图别名：/DeviceModel 复用 ModbusModel.vue（ModbusModelList）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "../protocol/ModbusModel.vue"

export default {
  name: "DeviceModelRouteView",
  components: { SharedView }
}
</script>
