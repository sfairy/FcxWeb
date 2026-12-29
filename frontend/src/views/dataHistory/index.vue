<template>
  <!-- 历史数据查询 —— 路由 DataHistory（/DataHistory），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "dataHistory",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "历史数据查询",
  "body": {
    "type": "page",
    "body": {
      "type": "tpl",
      "tpl": "<div class='text-center text-muted' style='padding:48px 0'>历史数据查询 —— 路由 DataHistory 暂无对应后端控制器，待补充实现</div>"
    }
  }
}
    }
  }
}
</script>
