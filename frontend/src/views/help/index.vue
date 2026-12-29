<template>
  <!-- 帮助 —— 路由 Help（/Help），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "help",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "帮助",
  "body": {
    "type": "page",
    "body": {
      "type": "tpl",
      "tpl": "<div class='text-center text-muted' style='padding:48px 0'>帮助 —— 路由 Help 暂无对应后端控制器，待补充实现</div>"
    }
  }
}
    }
  }
}
</script>
