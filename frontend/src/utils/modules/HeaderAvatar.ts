// any-boundary: restored decompiled module surface
// HeaderAvatar component recovered from original webpack module 2b49.
// Renders the signed-in user's avatar and display name in the layout header.
const HeaderAvatar: any = {
  name: "HeaderAvatar",
  computed: {
    userInfo(this: any) {
      const store: any = this.$store;
      if (store) {
        const accountUser: any = store.getters && store.getters["account/user"];
        if (accountUser && (accountUser.name || accountUser.Username || accountUser.username)) return accountUser;
        const stateUser: any = store.state && store.state.user && store.state.user.info;
        if (stateUser) return stateUser;
      }
      return {};
    },
    avatarUrl(this: any) {
      const userRecord: any = this.userInfo || {};
      return userRecord.avatar || userRecord.Avatar || userRecord.headImg || "";
    },
    displayName(this: any) {
      const userRecordSecondary: any = this.userInfo || {};
      return userRecordSecondary.name || userRecordSecondary.Username || userRecordSecondary.username || userRecordSecondary.UserName || "";
    }
  },
  render(this: any, createElement?: any) {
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
