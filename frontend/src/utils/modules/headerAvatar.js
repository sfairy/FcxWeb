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
      const u = this.userInfo || {};
      return u.avatar || u.Avatar || u.headImg || "";
    },
    displayName() {
      const u = this.userInfo || {};
      return u.name || u.Username || u.username || u.UserName || "";
    }
  },
  render(h) {
    return h("div", { staticClass: "header-avatar" }, [
      h("a-avatar", {
        staticClass: "avatar",
        props: { size: "small", src: this.avatarUrl || undefined, icon: this.avatarUrl ? undefined : "user" }
      }),
      h("span", { staticClass: "name" }, this.displayName)
    ]);
  }
};

export { HeaderAvatar };
export default HeaderAvatar;
