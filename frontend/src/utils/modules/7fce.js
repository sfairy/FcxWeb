// Recovered webpack module 7fce from chunk-ba6231fc.
// Extracted shared module 7fce
import * as module_212 from "@/utils/runtime/c7eb";
import * as module_213 from "@/utils/modules/b85c";
import * as module_214 from "@/utils/runtime/1da1";
var local215 = "/".replace(/\/$/, "") + "/static/",
  record216 = {
    luckysheet: {
      css: ["luckysheet/plugins/css/pluginsCss.css", "luckysheet/plugins/plugins.css", "luckysheet/css/luckysheet.css", "luckysheet/assets/iconfont/iconfont.css"],
      js: ["luckysheet/plugins/js/plugin.js", "luckysheet/luckysheet.umd.js"],
      ready: function () {
        return void 0 !== window.luckysheet;
      }
    },
    amis: {
      css: ["amis/sdk/sdk.css", "amis/sdk/helper.css", "amis/sdk/iconfont.css", "amis/lib/themes/cxd.css"],
      js: ["amis/sdk/sdk.js"],
      ready: function () {
        return "function" == typeof window.amisRequire;
      }
    },
    jessibuca: {
      js: ["jessibuca/jessibuca.js"],
      ready: function () {
        return void 0 !== window.Jessibuca;
      }
    },
    player: {
      js: ["player/player-lib.min.js"],
      ready: function () {
        return void 0 !== window.__ISMPlayerLibLoaded;
      }
    }
  },
  record217 = {};
function fn218(param231) {
  return new Promise(function (param233, param234) {
    var local235 = document.querySelector("script[src=\"".concat(param231, "\"]"));
    if (local235 && "1" === local235.dataset.loaded) return param233();
    var local236 = document.createElement("script");
    local236.src = param231;
    local236.async = false;
    local236.onload = function () {
      local236.dataset.loaded = "1";
      param233();
    };
    local236.onerror = function () {
      return param234(new Error("Failed to load JS: " + param231));
    };
    document.head.appendChild(local236);
  });
}
function fn219(param241) {
  var local242 = record216[param241];
  return local242 ? local242.ready() ? Promise.resolve() : (record217[param241] || (record217[param241] = module_214.a(module_212.a().mark(function fn245() {
    var local246, local247, local248;
    return module_212.a().wrap(function (param253) {
      for (;;) switch (param253.prev = param253.next) {
        case 0:
          return param253.next = 2, Promise.all((local242.css || []).map(function (param255) {
            return local256 = local215 + param255, new Promise(function (param259, param260) {
              if (document.querySelector("link[href=\"".concat(local256, "\"]"))) return param259();
              var local261 = document.createElement("link");
              local261.rel = "stylesheet";
              local261.href = local256;
              local261.onload = param259;
              local261.onerror = function () {
                return param260(new Error("Failed to load CSS: " + local256));
              };
              document.head.appendChild(local261);
            });
            var local256;
          }));
        case 2:
          local246 = module_213.a(local242.js || []);
          param253.prev = 3;
          local246.s();
        case 5:
          if ((local247 = local246.n()).done) {
            param253.next = 11;
            break;
          }
          return local248 = local247.value, param253.next = 9, fn218(local215 + local248);
        case 9:
          param253.next = 5;
          break;
        case 11:
          param253.next = 16;
          break;
        case 13:
          param253.prev = 13;
          param253.t0 = param253.catch(3);
          local246.e(param253.t0);
        case 16:
          return param253.prev = 16, local246.f(), param253.finish(16);
        case 19:
        case "end":
          return param253.stop();
      }
    }, fn245, null, [[3, 13, 16, 19]]);
  }))().catch(function (param265) {
    throw delete record217[param241], param265;
  })), record217[param241]) : Promise.reject(new Error("Unknown external lib: " + param241));
}
export { fn219 as a };
