<template>
  <!-- 通用 amis 页面：props.schema 为 amis schema，经 window.amis.embed 渲染 -->
  <div class="amis-page">
    <div ref="holder" class="amis-page__holder"></div>
  </div>
</template>

<script>
// amis SDK 由 public/index.html 以 <script> 全局引入（window.amis），
// 此处不打包 SDK 本体，仅做薄壳挂载。
export default {
  name: "AmisPage",
  props: {
    // amis schema（page/crud/service/form 等任意合法结构）
    schema: { type: Object, required: true },
    // 页面级数据注入（可选）
    data: { type: Object, default: () => ({}) }
  },
  data() {
    return {
      mounted: false
    }
  },
  mounted() {
    this.mounted = true
    this.renderAmis()
  },
  watch: {
    schema: {
      deep: true,
      handler() {
        if (this.mounted) this.renderAmis()
      }
    }
  },
  beforeDestroy() {
    if (this.amisNode) {
      try {
        this.amisNode.unmount && this.amisNode.unmount()
      } catch (e) {
        // SDK 未提供 unmount 时忽略
      }
      this.amisNode = null
    }
  },
  methods: {
    // renderAmis 调 amis.embed 把 schema 渲染进容器（失败时降级提示）
    renderAmis() {
      const amis = window.amis
      if (!amis || !amis.embed) {
        this.$refs.holder.innerHTML =
          '<div style="padding:24px;color:#909399">amis SDK 未加载，请检查 /static/amis/sdk/sdk.js</div>'
        return
      }
      try {
        this.amisNode = amis.embed(
          this.$refs.holder,
          this.schema,
          this.data,
          {
            // 与后端 /v1 契约一致：requestAdaptor 注入 XSRF 头
            requestAdaptor: (api) => {
              const token = document.cookie
                .split("; ")
                .find((c) => c.startsWith("XSRF-TOKEN="))
              if (token) {
                api.headers = api.headers || {}
                api.headers["X-XSRF-TOKEN"] = decodeURIComponent(token.split("=")[1])
              }
              return api
            }
          }
        )
      } catch (e) {
        this.$refs.holder.innerHTML =
          '<div style="padding:24px;color:#f56c6c">页面渲染失败：' + (e && e.message ? e.message : e) + "</div>"
      }
    }
  }
}
</script>

<style scoped>
.amis-page {
  height: 100%;
  overflow: auto;
}
.amis-page__holder {
  min-height: 200px;
}
</style>