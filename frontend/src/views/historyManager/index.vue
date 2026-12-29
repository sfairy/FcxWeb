<template>
  <!-- 历史库管理 —— 路由 HistoryManager（/HistoryManager），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "historyManager",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "历史库管理",
  "body": {
    "type": "page",
    "body": {
      "type": "tpl",
      "tpl": "<div class='text-center text-muted' style='padding:48px 0'>历史库管理 —— 路由 HistoryManager 暂无对应后端控制器，待补充实现</div>"
    }
  }
}
    }
  }
}
</script>
