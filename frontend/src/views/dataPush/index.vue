<template>
  <!-- 数据推送 —— 路由 DataPush（/DataPush），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "dataPush",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "数据推送",
  "body": {
    "type": "page",
    "body": {
      "type": "tpl",
      "tpl": "<div class='text-center text-muted' style='padding:48px 0'>数据推送 —— 路由 DataPush 暂无对应后端控制器，待补充实现</div>"
    }
  }
}
    }
  }
}
</script>
