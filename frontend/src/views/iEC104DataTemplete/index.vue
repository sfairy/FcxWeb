<template>
  <!-- IEC 104 设备 —— 路由 IEC104DataTemplete（/IEC104DataTemplete），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "iEC104DataTemplete",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "IEC 104 设备",
  "body": {
    "type": "crud",
    "api": "/v1/iec104Model/list",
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
