// HeaderAvatar component recovered from original webpack module 2b49.
// Renders the signed-in user's avatar and display name in the layout header.
const HeaderAvatar = {
  name: "HeaderAvatar",
  computed: {
    userInfo() {
      const store = this.$store;
      if (store) {
        const accountUser = store.getters && store.getters["account/user"];
        if (accountUser && (accountUser.name || accountUser.Username || accountUser.username)) return accountUser;
        const stateUser = store.state && store.state.user && store.state.user.info;
        if (stateUser) return stateUser;
      }
      return {};
    },
    avatarUrl() {
      const userRecord = this.userInfo || {};
      return userRecord.avatar || userRecord.Avatar || userRecord.headImg || "";
    },
    displayName() {
      const userRecordSecondary = this.userInfo || {};
      return userRecordSecondary.name || userRecordSecondary.Username || userRecordSecondary.username || userRecordSecondary.UserName || "";
    }
  },
  render(createElement) {
    return createElement("div", {
      staticClass: "header-avatar"
    }, [createElement("a-avatar", {
      staticClass: "avatar",
      props: {
        size: "small",
        src: this.avatarUrl || undefined,
        icon: this.avatarUrl ? undefined : "user"
      }
    }), createElement("span", {
      staticClass: "name"
    }, this.displayName)]);
  }
};
export { HeaderAvatar };
export default HeaderAvatar;
