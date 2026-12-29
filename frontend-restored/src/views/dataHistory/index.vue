<template>
  <!-- 历史数据查询 —— 路由 DataHistory（/DataHistory） -->
  <div class="page">
    <div class="page-header">
      <h2 class="page-title">历史数据查询</h2>
    </div>
    <div class="page-body">
      <!-- TODO: 历史数据查询 暂无对应后端控制器，待补充实现 -->
    </div>
  </div>
</template>

<script>

export default {
  name: "dataHistory",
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
