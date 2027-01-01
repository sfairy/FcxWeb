<!-- 路由视图别名：/CustomReport 复用 CustomReportDesigner.vue（CustomReportDesigner）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script

import SharedView from "./CustomReportDesigner.vue"

export default defineLooseComponent({
  name: "CustomReportRouteView",
  components: { SharedView }
});
</script>
