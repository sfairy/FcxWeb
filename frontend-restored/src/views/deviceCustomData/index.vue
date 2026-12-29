<template>
  <!-- 设备自定义数据 —— 路由 DeviceCustomData（/DeviceCustomData） -->
  <div class="page">
    <div class="page-header">
      <h2 class="page-title">设备自定义数据</h2>
    </div>
    <div class="page-body">
      <!-- TODO: 设备自定义数据 暂无对应后端控制器，待补充实现 -->
    </div>
  </div>
</template>

<script>

export default {
  name: "deviceCustomData",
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
