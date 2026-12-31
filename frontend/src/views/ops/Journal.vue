<!-- 路由视图别名：/Journal 复用 RuntimeJournal.vue（RuntimeLog）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./RuntimeJournal.vue"

export default {
  name: "JournalRouteView",
  components: { SharedView }
}
</script>
