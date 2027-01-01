<!-- 路由视图别名：/Network 复用 IsmNetwork.vue（ISMNode）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script

import SharedView from "./IsmNetwork.vue"

export default defineLooseComponent({
  name: "NetworkRouteView",
  components: { SharedView }
});
</script>
