<!-- 路由视图别名：/iec104ModelData 复用 iec104TemplateData.vue（IEC104PushData）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "../device/iec104TemplateData.vue"

export default {
  name: "Iec104ModelDataRouteView",
  components: { SharedView }
}
</script>
