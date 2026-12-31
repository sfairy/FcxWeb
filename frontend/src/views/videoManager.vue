<!-- 路由视图别名：/videoManager 复用 videoList.vue（VideoManager）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./videoList.vue"

export default {
  name: "VideoManagerRouteView",
  components: { SharedView }
}
</script>
