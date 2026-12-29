<template>
  <!-- SL651 设备 —— 路由 SL651ModelDetail（/SL651ModelDetail） -->
  <div class="page">
    <div class="page-header">
      <h2 class="page-title">SL651 设备</h2>
    </div>
    <div class="page-body">
      <!-- TODO: 补充 SL651 设备 的表格与操作区 -->
    </div>
  </div>
</template>

<script>
import { sl651List } from "@/api/sl651"

export default {
  name: "sL651ModelDetail",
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
      sl651List(this.query).then((res) => {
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
