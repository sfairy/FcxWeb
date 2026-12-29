<template>
  <!-- ISM 脚本 —— 路由 ISMScripts（/ISMScripts），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "iSMScripts",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "ISM 脚本",
  "body": {
    "type": "page",
    "body": {
      "type": "tpl",
      "tpl": "<div class='text-center text-muted' style='padding:48px 0'>ISM 脚本 —— 路由 ISMScripts 暂无对应后端控制器，待补充实现</div>"
    }
  }
}
    }
  }
}
</script>
