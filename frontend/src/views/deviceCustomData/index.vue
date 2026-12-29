<template>
  <!-- 设备自定义数据 —— 路由 DeviceCustomData（/DeviceCustomData），amis 渲染 -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "deviceCustomData",
  components: { AmisPage },
  data() {
    return {
      // 页面 schema（amis SDK 渲染；按路由名生成）
      schema: {
  "type": "page",
  "title": "设备自定义数据",
  "body": {
    "type": "page",
    "body": {
      "type": "tpl",
      "tpl": "<div class='text-center text-muted' style='padding:48px 0'>设备自定义数据 —— 路由 DeviceCustomData 暂无对应后端控制器，待补充实现</div>"
    }
  }
}
    }
  }
}
</script>
