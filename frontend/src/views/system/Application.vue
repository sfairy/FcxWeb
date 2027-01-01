<!-- 路由视图别名：/Application 复用 MenuManager.vue（MenuManager）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script

import SharedView from "./MenuManager.vue"

export default defineLooseComponent({
  name: "ApplicationRouteView",
  components: { SharedView }
});
</script>
