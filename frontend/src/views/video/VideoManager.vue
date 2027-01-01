<!-- 路由视图别名：/VideoManager 复用 VideoList.vue（VideoManager）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script

import SharedView from "./VideoList.vue"

export default defineLooseComponent({
  name: "VideoManagerRouteView",
  components: { SharedView }
});
</script>
