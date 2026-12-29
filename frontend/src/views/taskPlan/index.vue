<template>
  <!-- 任务计划 —— 路由 TaskPlan（/TaskPlan），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "taskPlan",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "任务计划",
  "body": {
    "type": "page",
    "body": {
      "type": "tpl",
      "tpl": "<div class='text-center text-muted' style='padding:48px 0'>任务计划 —— 路由 TaskPlan 暂无对应后端控制器，待补充实现</div>"
    }
  }
}
    }
  }
}
</script>
