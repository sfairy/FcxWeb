<template>
  <!-- DL/T645 设备 —— 路由 DLT645ModelDetail（/DLT645ModelDetail），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "dLT645ModelDetail",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "DL/T645 设备",
  "body": {
    "type": "service",
    "api": {
      "url": "/v1/dlt645DeviceModel/list",
      "method": "get"
    },
    "body": [
      {
        "type": "mapping",
        "source": "$$",
        "table": {
          "title": "",
          "columns": [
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
          ],
          "hideQuickEditBtn": true,
          "hideItemRowNumBtn": true
        }
      },
      {
        "type": "static",
        "value": "路由 DLT645ModelDetail：DL/T645 设备（后端字段以实际接口为准）"
      }
    ]
  }
}
    }
  }
}
</script>
