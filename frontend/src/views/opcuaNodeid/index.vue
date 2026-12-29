<template>
  <!-- OPC UA 服务 —— 路由 OpcuaNodeid（/OpcuaNodeid），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "opcuaNodeid",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "OPC UA 服务",
  "body": {
    "type": "service",
    "api": {
      "url": "/v1/opcuaServer/list",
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
        "value": "路由 OpcuaNodeid：OPC UA 服务（后端字段以实际接口为准）"
      }
    ]
  }
}
    }
  }
}
</script>
