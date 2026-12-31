<!-- 路由视图别名：/dataPush 复用 dataTemplate.vue（DataTemplete）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./dataTemplate.vue"

export default {
  name: "DataPushRouteView",
  components: { SharedView }
}
</script>
