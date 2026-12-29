<template>
  <!-- 系统参数 —— 路由 SystemParams（/SystemParams） -->
  <div class="page">
    <div class="page-header">
      <h2 class="page-title">系统参数</h2>
    </div>
    <div class="page-body">
      <!-- TODO: 补充 系统参数 的表格与操作区 -->
    </div>
  </div>
</template>

<script>
import { systemList } from "@/api/system"

export default {
  name: "systemParams",
  data() {
    return {
      // 列表/详情数据占位
      loading: false,
      list: [],
      query: { page: 1, pageSize: 20 }
    }
  },
  created() {
    this.loadData()
  },
  methods: {
    // 占位：拉取当前页数据
    loadData() {
      this.loading = true
      systemList(this.query).then((res) => {
        this.list = (res && res.data) || []
      }).finally(() => {
        this.loading = false
      })
    }
  }
}
</script>

<style scoped>
.page {
  padding: 16px;
}
.page-title {
  margin: 0 0 16px;
  font-size: 18px;
}
</style>
