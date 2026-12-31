<!-- 路由视图别名：/DataPush 复用 DataTemplate.vue（DataTemplete）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./DataTemplate.vue"

export default {
  name: "DataPushRouteView",
  components: { SharedView }
}
</script>
