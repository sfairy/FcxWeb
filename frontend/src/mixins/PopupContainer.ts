// any-boundary: restored decompiled module surface
import typeofValue from "@babel/runtime/helpers/esm/typeof"; // Recovered webpack module b1a4 from chunk-33fdb863.
// Extracted shared module b1a4
var  popupContainerModule: any = {
  data: function() {
    return {
      ismUnscaledPopupContainer: null
    };
  },
  methods: {
    getUnscaledPopupContainer: function(this: any, parentNodeValue?: any) {
      if ("undefined" == typeof document || !document.body) return parentNodeValue && parentNodeValue.parentNode || this.$el;
      var ismUnscaledPopupContainerValue: any = this.ismUnscaledPopupContainer;
      return ismUnscaledPopupContainerValue && document.body.contains(ismUnscaledPopupContainerValue) || ((ismUnscaledPopupContainerValue = document.createElement("div")).className = "ism-unscaled-popup-container", ismUnscaledPopupContainerValue.style.position = "absolute", ismUnscaledPopupContainerValue.style.left = "0", ismUnscaledPopupContainerValue.style.top = "0", ismUnscaledPopupContainerValue.style.width = "100%", ismUnscaledPopupContainerValue.style.height = "0", ismUnscaledPopupContainerValue.style.overflow = "visible", this.$el && this.$el.attributes && Array.prototype.forEach.call(this.$el.attributes, function(recordItem?: any) {
        recordItem.name.indexOf("data-v-") === 0 && ismUnscaledPopupContainerValue.setAttribute(recordItem.name, "");
      }), document.body.appendChild(ismUnscaledPopupContainerValue), this.ismUnscaledPopupContainer = ismUnscaledPopupContainerValue), this.syncUnscaledPopupTheme(), ismUnscaledPopupContainerValue;
    },
    syncUnscaledPopupTheme: function(this: any) {
      var ismUnscaledPopupContainerValueSecondary: any = this.ismUnscaledPopupContainer;
      if (ismUnscaledPopupContainerValueSecondary) {
        for (var resultRecord: any = {}, $elValue = this.$el; $elValue && $elValue.nodeType === 1;) {
          $elValue.style && Array.prototype.forEach.call($elValue.style, function(indexOfValue?: any) {
            indexOfValue.indexOf("--") !== 0 || Object.prototype.hasOwnProperty.call(resultRecord, indexOfValue) || (resultRecord[indexOfValue] = $elValue.style.getPropertyValue(indexOfValue));
          });
          $elValue = $elValue.parentElement;
        }
        Object.keys(resultRecord).forEach(function(entryItem?: any) {
          ismUnscaledPopupContainerValueSecondary.style.setProperty(entryItem, resultRecord[entryItem]);
        });
        var styleVarValue: any = this.styleVar;
        styleVarValue && "object" === typeofValue(styleVarValue) && Object.keys(styleVarValue).forEach(function(entryItemSecondary?: any) {
          entryItemSecondary.indexOf("--") === 0 && ismUnscaledPopupContainerValueSecondary.style.setProperty(entryItemSecondary, styleVarValue[entryItemSecondary]);
        });
      }
    },
    removeUnscaledPopupContainer: function(this: any) {
      var ismUnscaledPopupContainerValueTertiary: any = this.ismUnscaledPopupContainer;
      ismUnscaledPopupContainerValueTertiary && ismUnscaledPopupContainerValueTertiary.parentNode && ismUnscaledPopupContainerValueTertiary.parentNode.removeChild(ismUnscaledPopupContainerValueTertiary);
      this.ismUnscaledPopupContainer = null;
    }
  },
  beforeDestroy: function(this: any) {
    this.removeUnscaledPopupContainer();
  },
  updated: function(this: any) {
    this.syncUnscaledPopupTheme();
  }
};
export { popupContainerModule as popupContainerMixin };