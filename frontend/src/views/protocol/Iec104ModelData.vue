<!-- 路由视图别名：/Iec104ModelData 复用 Iec104TemplateData.vue（IEC104PushData）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script

import SharedView from "../device/Iec104TemplateData.vue"

export default defineLooseComponent({
  name: "Iec104ModelDataRouteView",
  components: { SharedView }
});
</script>
