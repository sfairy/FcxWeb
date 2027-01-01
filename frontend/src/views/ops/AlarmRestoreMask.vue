<!-- 路由视图别名：/AlarmRestoreMask 复用 AlarmTipsSetting.vue（AlarmTips）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script

import SharedView from "./AlarmTipsSetting.vue"

export default defineLooseComponent({
  name: "AlarmRestoreMaskRouteView",
  components: { SharedView }
});
</script>
