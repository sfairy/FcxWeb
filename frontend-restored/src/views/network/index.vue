<template>
  <!-- 网络管理 —— 路由 Network（/Network） -->
  <div class="page">
    <div class="page-header">
      <h2 class="page-title">网络管理</h2>
    </div>
    <div class="page-body">
      <!-- TODO: 网络管理 暂无对应后端控制器，待补充实现 -->
    </div>
  </div>
</template>

<script>

export default {
  name: "network",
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
