<!-- 路由视图别名：/DiyReport 复用 DiyReportTemplate.vue（diyDataHistoryTemplete）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script

import SharedView from "./DiyReportTemplate.vue"

export default defineLooseComponent({
  name: "DiyReportRouteView",
  components: { SharedView }
});
</script>
