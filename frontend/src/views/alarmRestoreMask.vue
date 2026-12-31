<!-- 路由视图别名：/alarmRestoreMask 复用 alarmTipsSetting.vue（AlarmTips）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./alarmTipsSetting.vue"

export default {
  name: "AlarmRestoreMaskRouteView",
  components: { SharedView }
}
</script>
