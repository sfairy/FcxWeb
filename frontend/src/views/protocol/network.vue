<!-- 路由视图别名：/network 复用 ismNetwork.vue（ISMNode）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./ismNetwork.vue"

export default {
  name: "NetworkRouteView",
  components: { SharedView }
}
</script>
