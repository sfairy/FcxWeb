<template>
  <!-- COMLI 设备 —— 路由 COMLIModelDetail（/COMLIModelDetail） -->
  <div class="page">
    <div class="page-header">
      <h2 class="page-title">COMLI 设备</h2>
    </div>
    <div class="page-body">
      <!-- TODO: 补充 COMLI 设备 的表格与操作区 -->
    </div>
  </div>
</template>

<script>
import { comliList } from "@/api/comli"

export default {
  name: "cOMLIModelDetail",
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
      comliList(this.query).then((res) => {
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
