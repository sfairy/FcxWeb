<!-- 路由视图别名：/Setting 复用 SystemParams.vue（SystemParams）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script

import SharedView from "./SystemParams.vue"

export default defineLooseComponent({
  name: "SettingRouteView",
  components: { SharedView }
});
</script>
