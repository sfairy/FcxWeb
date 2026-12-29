<template>
  <!-- 数字孪生 —— 路由 DigitalTwin（/DigitalTwin），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "digitalTwin",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "数字孪生",
  "body": {
    "type": "page",
    "body": {
      "type": "tpl",
      "tpl": "<div class='text-center text-muted' style='padding:48px 0'>数字孪生 —— 路由 DigitalTwin 暂无对应后端控制器，待补充实现</div>"
    }
  }
}
    }
  }
}
</script>
