// Recovered webpack module 7fce from chunk-ba6231fc.
// Extracted shared module 7fce
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
var combinedText = "/".replace(/\/$/, "") + "/static/",
  luckysheetRecord = {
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
  resultRecord = {};
function resolveValue(itemValue) {
  return new Promise(function (currentValue, fieldValue) {
    var querySelectorValue = document.querySelector("script[src=\"".concat(itemValue, "\"]"));
    if (querySelectorValue && "1" === querySelectorValue.dataset.loaded) return currentValue();
    var createElementValue = document.createElement("script");
    createElementValue.src = itemValue;
    createElementValue.async = false;
    createElementValue.onload = function () {
      createElementValue.dataset.loaded = "1";
      currentValue();
    };
    createElementValue.onerror = function () {
      return fieldValue(new Error("Failed to load JS: " + itemValue));
    };
    document.head.appendChild(createElementValue);
  });
}
function loadExternalAsset(entryValue) {
  var value4Value = luckysheetRecord[entryValue];
  return value4Value ? value4Value.ready() ? Promise.resolve() : (resultRecord[entryValue] || (resultRecord[entryValue] = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
    var localValue, currentValueSecondary, currentValueTertiary;
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.next = 2, Promise.all((value4Value.css || []).map(function (entryItem) {
            return currentValueQuaternary = combinedText + entryItem, new Promise(function (dataValue, optionValue) {
              if (document.querySelector("link[href=\"".concat(currentValueQuaternary, "\"]"))) return dataValue();
              var createElementValueSecondary = document.createElement("link");
              createElementValueSecondary.rel = "stylesheet";
              createElementValueSecondary.href = currentValueQuaternary;
              createElementValueSecondary.onload = dataValue;
              createElementValueSecondary.onerror = function () {
                return optionValue(new Error("Failed to load CSS: " + currentValueQuaternary));
              };
              document.head.appendChild(createElementValueSecondary);
            });
            var currentValueQuaternary;
          }));
        case 2:
          localValue = createForOfIteratorHelper(value4Value.js || []);
          prevValue.prev = 3;
          localValue.s();
        case 5:
          if ((currentValueSecondary = localValue.n()).done) {
            prevValue.next = 11;
            break;
          }
          return currentValueTertiary = currentValueSecondary.value, prevValue.next = 9, resolveValue(combinedText + currentValueTertiary);
        case 9:
          prevValue.next = 5;
          break;
        case 11:
          prevValue.next = 16;
          break;
        case 13:
          prevValue.prev = 13;
          prevValue.t0 = prevValue.catch(3);
          localValue.e(prevValue.t0);
        case 16:
          return prevValue.prev = 16, localValue.f(), prevValue.finish(16);
        case 19:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueSecondary, null, [[3, 13, 16, 19]]);
  }))().catch(function (inputValue) {
    throw delete resultRecord[entryValue], inputValue;
  })), resultRecord[entryValue]) : Promise.reject(new Error("Unknown external lib: " + entryValue));
}
export { loadExternalAsset };