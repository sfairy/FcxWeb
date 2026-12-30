// Recovered webpack module b1a4 from chunk-33fdb863.
// Extracted shared module b1a4
import * as module_302 from "@/utils/modules/53ca";
var __cjs_export_0 = {
  data: function () {
    return {
      ismUnscaledPopupContainer: null
    };
  },
  methods: {
    getUnscaledPopupContainer: function (param307) {
      if ("undefined" == typeof document || !document.body) return param307 && param307.parentNode || this.$el;
      var local308 = this.ismUnscaledPopupContainer;
      return local308 && document.body.contains(local308) || ((local308 = document.createElement("div")).className = "ism-unscaled-popup-container", local308.style.position = "absolute", local308.style.left = "0", local308.style.top = "0", local308.style.width = "100%", local308.style.height = "0", local308.style.overflow = "visible", this.$el && this.$el.attributes && Array.prototype.forEach.call(this.$el.attributes, function (param311) {
        param311.name.indexOf("data-v-") === 0 && local308.setAttribute(param311.name, "");
      }), document.body.appendChild(local308), this.ismUnscaledPopupContainer = local308), this.syncUnscaledPopupTheme(), local308;
    },
    syncUnscaledPopupTheme: function () {
      var local313 = this.ismUnscaledPopupContainer;
      if (local313) {
        for (var record314 = {}, local315 = this.$el; local315 && local315.nodeType === 1;) {
          local315.style && Array.prototype.forEach.call(local315.style, function (param321) {
            param321.indexOf("--") !== 0 || Object.prototype.hasOwnProperty.call(record314, param321) || (record314[param321] = local315.style.getPropertyValue(param321));
          });
          local315 = local315.parentElement;
        }
        Object.keys(record314).forEach(function (param323) {
          local313.style.setProperty(param323, record314[param323]);
        });
        var local316 = this.styleVar;
        local316 && "object" === module_302.a(local316) && Object.keys(local316).forEach(function (param325) {
          param325.indexOf("--") === 0 && local313.style.setProperty(param325, local316[param325]);
        });
      }
    },
    removeUnscaledPopupContainer: function () {
      var local327 = this.ismUnscaledPopupContainer;
      local327 && local327.parentNode && local327.parentNode.removeChild(local327);
      this.ismUnscaledPopupContainer = null;
    }
  },
  beforeDestroy: function () {
    this.removeUnscaledPopupContainer();
  },
  updated: function () {
    this.syncUnscaledPopupTheme();
  }
};
export { __cjs_export_0 as a };
