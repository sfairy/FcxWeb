// Recovered external module 2b49 (mapped from original bundle evidence).
const HeaderAvatar = {
  name: "HeaderAvatar",
  props: { user: { type: Object, default: () => ({}) } },
  render(h) {
    const name = (this.user && (this.user.name || this.user.Username || this.user.username)) || "";
    return h("span", { class: "header-avatar" }, name ? name.slice(0, 2) : "");
  }
};
export const a = HeaderAvatar;
export default HeaderAvatar;
