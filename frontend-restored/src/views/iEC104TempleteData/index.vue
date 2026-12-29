<template>
  <!-- IEC 104 设备 —— 路由 IEC104TempleteData（/IEC104TempleteData） -->
  <div class="page">
    <div class="page-header">
      <h2 class="page-title">IEC 104 设备</h2>
    </div>
    <div class="page-body">
      <!-- TODO: 补充 IEC 104 设备 的表格与操作区 -->
    </div>
  </div>
</template>

<script>
import { iec104List } from "@/api/iec104"

export default {
  name: "iEC104TempleteData",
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
      iec104List(this.query).then((res) => {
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
