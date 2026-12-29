<template>
  <!-- CJ/T188 设备 —— 路由 CJT188ModelDetail（/CJT188ModelDetail） -->
  <div class="page">
    <div class="page-header">
      <h2 class="page-title">CJ/T188 设备</h2>
    </div>
    <div class="page-body">
      <!-- TODO: 补充 CJ/T188 设备 的表格与操作区 -->
    </div>
  </div>
</template>

<script>
import { cjt188List } from "@/api/cjt188"

export default {
  name: "cJT188ModelDetail",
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
      cjt188List(this.query).then((res) => {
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
