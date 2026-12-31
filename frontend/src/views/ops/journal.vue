<!-- 路由视图别名：/journal 复用 runtimeJournal.vue（RuntimeLog）的还原组件，不克隆模板/逻辑。 -->
<template>
  <SharedView />
</template>

<script>
import SharedView from "./runtimeJournal.vue"

export default {
  name: "JournalRouteView",
  components: { SharedView }
}
</script>
