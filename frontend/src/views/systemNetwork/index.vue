<template>
  <!-- 系统网络 —— 路由 SystemNetwork（/SystemNetwork），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "systemNetwork",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "系统网络",
  "body": {
    "type": "page",
    "body": {
      "type": "tpl",
      "tpl": "<div class='text-center text-muted' style='padding:48px 0'>系统网络 —— 路由 SystemNetwork 暂无对应后端控制器，待补充实现</div>"
    }
  }
}
    }
  }
}
</script>
