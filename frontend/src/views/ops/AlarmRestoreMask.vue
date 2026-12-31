<!-- 路由视图别名：/AlarmRestoreMask 复用 AlarmTipsSetting.vue（AlarmTips）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./AlarmTipsSetting.vue"

export default {
  name: "AlarmRestoreMaskRouteView",
  components: { SharedView }
}
</script>
