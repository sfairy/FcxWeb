<template>
  <!-- 系统授权 —— 路由 SystemAuth（/SystemAuth）：授权串导入 + 状态展示（/v1/authLicense/*） -->
  <AmisPage :schema="schema" />
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "systemAuth",
  components: { AmisPage },
  data() {
    return {
      schema: {
        type: "page",
        title: "系统授权",
        body: {
          type: "service",
          api: "/v1/authLicense/getLicense",
          body: [
            {
              type: "property",
              title: "授权状态",
              items: [
                { label: "授权对象", value: "${to}" },
                { label: "产品", value: "${product}" },
                { label: "机器码", value: "${machine}" },
                { label: "到期时间", value: "${expires_at}" },
                { label: "状态", value: "${valid ? '有效' : '无效'}" },
                { label: "说明", value: "${message}" }
              ]
            },
            {
              type: "form",
              title: "导入授权",
              api: "post:/v1/authLicense/saveLicense",
              body: [
                {
                  type: "textarea",
                  name: "license",
                  label: false,
                  placeholder: "粘贴授权串",
                  required: true,
                  rows: 4
                },
                { type: "submit", label: "导入授权", primary: true }
              ]
            }
          ]
        }
      }
    }
  }
}
</script>