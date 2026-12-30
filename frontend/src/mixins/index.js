// 通用 mixin：分页参数、表格选择、消息提示。
export default {
  data() {
    return {
      loading: false
    }
  },
  methods: {
    pageParams(page, size) {
      return { page, size }
    },
    notifySuccess(msg) {
      this.$message && this.$message.success(msg || "操作成功")
    },
    notifyError(msg) {
      this.$message && this.$message.error(msg || "操作失败")
    }
  }
}
