<template>
  <!-- 操作日志 —— 路由 OperationJournal（/OperationJournal），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "operationJournal",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "操作日志",
  "body": {
    "type": "crud",
    "api": "/v1/system/list",
    "syncLocation": false,
    "loadDataOnce": true,
    "columns": [
      {
        "name": "id",
        "label": "ID"
      },
      {
        "name": "name",
        "label": "名称"
      },
      {
        "name": "device_name",
        "label": "设备名"
      },
      {
        "name": "project_uuid",
        "label": "项目"
      },
      {
        "name": "created_at",
        "label": "创建时间"
      }
    ]
  }
}
    }
  }
}
</script>
