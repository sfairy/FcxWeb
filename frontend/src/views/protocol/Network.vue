<!-- 路由视图别名：/Network 复用 IsmNetwork.vue（ISMNode）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./IsmNetwork.vue"

export default {
  name: "NetworkRouteView",
  components: { SharedView }
}
</script>
