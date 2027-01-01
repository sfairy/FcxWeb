// any-boundary: restored decompiled module surface
// 通用 mixin：分页参数、表格选择、消息提示。
export default {
  data() {
    return {
      loading: false
    };
  },
  methods: {
    pageParams(page?: any, size?: any) {
      return {
        page,
        size
      };
    },
    notifySuccess(this: any, messageText?: any) {
      this.$message && this.$message.success(messageText || "操作成功");
    },
    notifyError(this: any, messageTextSecondary?: any) {
      this.$message && this.$message.error(messageTextSecondary || "操作失败");
    }
  }
};
