<!-- 路由视图别名：/DeviceModel 复用 ModbusModel.vue（ModbusModelList）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script

import SharedView from "../protocol/ModbusModel.vue"

export default defineLooseComponent({
  name: "DeviceModelRouteView",
  components: { SharedView }
});
</script>
