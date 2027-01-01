import { loadScriptOnce, loadStyleOnce } from "./loadAsset";

// 重型第三方静态库按需加载（URL 与全局变量名保持与原 index.html 一致）。
const LUCKYSHEET_STYLES: DynamicValue = [
  "/static/luckysheet/plugins/css/pluginsCss.css",
  "/static/luckysheet/plugins/plugins.css",
  "/static/luckysheet/css/luckysheet.css",
  "/static/luckysheet/assets/iconfont/iconfont.css"
];
const AMIS_STYLES: DynamicValue = [
  "/static/amis/sdk/sdk.css",
  "/static/amis/sdk/helper.css",
  "/static/amis/sdk/iconfont.css",
  "/static/amis/lib/themes/cxd.css"
];

let luckysheetPromise: Promise<void> | null = null;
let jessibucaPromise: Promise<void> | null = null;
let amisPromise: Promise<void> | null = null;
let opentypePromise: Promise<void> | null = null;
let livePlayerPromise: Promise<void> | null = null;

export function ensureLuckysheetAssets(): Promise<void> {
  if (!luckysheetPromise) {
    luckysheetPromise = (async () => {
      await Promise.all(LUCKYSHEET_STYLES.map((href?: DynamicValue) => loadStyleOnce(href)));
      await loadScriptOnce("/static/luckysheet/plugins/js/plugin.js");
      await loadScriptOnce("/static/luckysheet/luckysheet.umd.js", { globalName: "luckysheet" });
    })().catch((error: unknown) => {
      luckysheetPromise = null;
      throw error;
    });
  }
  return luckysheetPromise;
}

export function ensureJessibucaAssets(): Promise<void> {
  if (!jessibucaPromise) {
    jessibucaPromise = loadScriptOnce("/static/jessibuca/jessibuca.js", { globalName: "Jessibuca" }).catch(
      (error: unknown) => {
        jessibucaPromise = null;
        throw error;
      }
    );
  }
  return jessibucaPromise;
}

export function ensureAmisAssets(): Promise<void> {
  if (!amisPromise) {
    amisPromise = (async () => {
      await Promise.all(AMIS_STYLES.map((href?: DynamicValue) => loadStyleOnce(href)));
      await loadScriptOnce("/static/amis/sdk/sdk.js", { globalName: "amisRequire" });
    })().catch((error: unknown) => {
      amisPromise = null;
      throw error;
    });
  }
  return amisPromise;
}

export function ensureOpentypeAssets(): Promise<void> {
  if (!opentypePromise) {
    opentypePromise = loadScriptOnce("/static/js/opentype.min.js", { globalName: "opentype" }).catch(
      (error: unknown) => {
        opentypePromise = null;
        throw error;
      }
    );
  }
  return opentypePromise;
}

export function ensureLivePlayerAssets(): Promise<void> {
  if (!livePlayerPromise) {
    livePlayerPromise = (async () => {
      await loadScriptOnce("/static/player/player-lib.min.js", { globalName: "videojs" });
      await loadScriptOnce("/static/player/player-component.min.js", { globalName: "LivePlayer" });
    })().catch((error: unknown) => {
      livePlayerPromise = null;
      throw error;
    });
  }
  return livePlayerPromise;
}
