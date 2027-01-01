<!-- 路由视图别名：/Journal 复用 RuntimeJournal.vue（RuntimeLog）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script

import SharedView from "./RuntimeJournal.vue"

export default defineLooseComponent({
  name: "JournalRouteView",
  components: { SharedView }
});
</script>
