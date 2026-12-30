// EasyPlayer / LivePlayer bridge component (semantic replacement for webpack module 3f2c).
export const EasyPlayer = {
  name: "EasyPlayer",
  props: { videoUrl: { type: String, default: "" }, hasAudio: { type: Boolean, default: true }, live: { type: Boolean, default: true } },
  render(h) { return h("div", { class: "easy-player" }); }
};
export default EasyPlayer;
