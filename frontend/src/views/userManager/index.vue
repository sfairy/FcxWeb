<template>
  <!-- 用户管理 —— 路由 UserManager（/UserManager），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "userManager",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "用户管理",
  "body": {
    "type": "crud",
    "api": "/v1/user/list",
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
