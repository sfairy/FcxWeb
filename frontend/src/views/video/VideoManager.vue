<!-- 路由视图别名：/VideoManager 复用 VideoList.vue（VideoManager）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./VideoList.vue"

export default {
  name: "VideoManagerRouteView",
  components: { SharedView }
}
</script>
