<!-- 路由视图别名：/deviceModel 复用 modbusModel.vue（ModbusModelList）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "../protocol/modbusModel.vue"

export default {
  name: "DeviceModelRouteView",
  components: { SharedView }
}
</script>
