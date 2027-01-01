// any-boundary: restored decompiled module surface
// LivePlayer bridge recovered from original webpack module 3f2c.
// The original build loads the static SDK `/static/player/player-component.min.js`
// (UMD export `window.LivePlayer`, component name `live-player`) and registers it as
// `LivePlayer` in video views. We lazily inject that SDK and proxy props/listeners.
let  loadingPromise: any = null;
function loadPlayerComponent() {
  if (typeof window === "undefined") return Promise.resolve(null);
  const resolveComponent: any = () => {
    const mod: any = window.LivePlayer;
    return mod && (mod.default || mod);
  };
  if (window.LivePlayer) return Promise.resolve(resolveComponent());
  if (!loadingPromise) {
    loadingPromise = new Promise((resolve?: any, reject?: any) => {
      const existing: any = document.querySelector('script[src*="player-component.min.js"]');
      const done: any = () => resolve(resolveComponent());
      if (existing) {
        if (existing.dataset.loaded === "1") return done();
        existing.addEventListener("load", () => {
          existing.dataset.loaded = "1";
          done();
        });
        existing.addEventListener("error", () => reject(new Error("Failed to load LivePlayer SDK")));
        return;
      }
      const script: any = document.createElement("script");
      script.src = "/static/player/player-component.min.js";
      script.async = false;
      script.onload = () => {
        script.dataset.loaded = "1";
        done();
      };
      script.onerror = () => {
        loadingPromise = null;
        reject(new Error("Failed to load LivePlayer SDK"));
      };
      document.head.appendChild(script);
    });
  }
  return loadingPromise;
}
export const EasyPlayer: any = {
  name: "LivePlayer",
  inheritAttrs: false,
  data() {
    return {
      resolved: null
    };
  },
  created(this: any) {
    loadPlayerComponent().then((component?: any) => {
      if (component) this.resolved = component;
    }).catch(() => {});
  },
  render(this: any, createElement?: any) {
    if (this.resolved) {
      return createElement(this.resolved, {
        ref: "player",
        attrs: this.$attrs,
        on: this.$listeners
      });
    }
    return createElement("div", {
      staticClass: "live-player live-player--loading"
    });
  }
};
export const LivePlayer = EasyPlayer;
export default EasyPlayer;
