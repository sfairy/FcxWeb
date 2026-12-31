// 通用 mixin：分页参数、表格选择、消息提示。
export default {
  data() {
    return {
      loading: false
    };
  },
  methods: {
    pageParams(page, size) {
      return {
        page,
        size
      };
    },
    notifySuccess(messageText) {
      this.$message && this.$message.success(messageText || "操作成功");
    },
    notifyError(messageTextSecondary) {
      this.$message && this.$message.error(messageTextSecondary || "操作失败");
    }
  }
};
