// Recovered external module 3f2c (mapped from original bundle evidence).
// EasyPlayer / LivePlayer bridge component placeholder with event-compatible API
const EasyPlayer = {
  name: "EasyPlayer",
  props: { videoUrl: { type: String, default: "" }, hasAudio: { type: Boolean, default: true }, live: { type: Boolean, default: true } },
  render(h) { return h("div", { class: "easy-player" }); }
};
export const a = EasyPlayer;
export default EasyPlayer;
