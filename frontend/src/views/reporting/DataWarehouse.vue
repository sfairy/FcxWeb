<!-- 路由视图别名：/DataWarehouse 复用 DataHistory.vue（DataHistory）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script

import SharedView from "./DataHistory.vue"

export default defineLooseComponent({
  name: "DataWarehouseRouteView",
  components: { SharedView }
});
</script>
