import typeofValue from "@babel/runtime/helpers/esm/typeof"; // Recovered webpack module b1a4 from chunk-33fdb863.
// Extracted shared module b1a4
var popupContainerModule = {
  data: function () {
    return {
      ismUnscaledPopupContainer: null
    };
  },
  methods: {
    getUnscaledPopupContainer: function (parentNodeValue) {
      if ("undefined" == typeof document || !document.body) return parentNodeValue && parentNodeValue.parentNode || this.$el;
      var ismUnscaledPopupContainerValue = this.ismUnscaledPopupContainer;
      return ismUnscaledPopupContainerValue && document.body.contains(ismUnscaledPopupContainerValue) || ((ismUnscaledPopupContainerValue = document.createElement("div")).className = "ism-unscaled-popup-container", ismUnscaledPopupContainerValue.style.position = "absolute", ismUnscaledPopupContainerValue.style.left = "0", ismUnscaledPopupContainerValue.style.top = "0", ismUnscaledPopupContainerValue.style.width = "100%", ismUnscaledPopupContainerValue.style.height = "0", ismUnscaledPopupContainerValue.style.overflow = "visible", this.$el && this.$el.attributes && Array.prototype.forEach.call(this.$el.attributes, function (recordItem) {
        recordItem.name.indexOf("data-v-") === 0 && ismUnscaledPopupContainerValue.setAttribute(recordItem.name, "");
      }), document.body.appendChild(ismUnscaledPopupContainerValue), this.ismUnscaledPopupContainer = ismUnscaledPopupContainerValue), this.syncUnscaledPopupTheme(), ismUnscaledPopupContainerValue;
    },
    syncUnscaledPopupTheme: function () {
      var ismUnscaledPopupContainerValueSecondary = this.ismUnscaledPopupContainer;
      if (ismUnscaledPopupContainerValueSecondary) {
        for (var resultRecord = {}, $elValue = this.$el; $elValue && $elValue.nodeType === 1;) {
          $elValue.style && Array.prototype.forEach.call($elValue.style, function (indexOfValue) {
            indexOfValue.indexOf("--") !== 0 || Object.prototype.hasOwnProperty.call(resultRecord, indexOfValue) || (resultRecord[indexOfValue] = $elValue.style.getPropertyValue(indexOfValue));
          });
          $elValue = $elValue.parentElement;
        }
        Object.keys(resultRecord).forEach(function (entryItem) {
          ismUnscaledPopupContainerValueSecondary.style.setProperty(entryItem, resultRecord[entryItem]);
        });
        var styleVarValue = this.styleVar;
        styleVarValue && "object" === typeofValue(styleVarValue) && Object.keys(styleVarValue).forEach(function (entryItemSecondary) {
          entryItemSecondary.indexOf("--") === 0 && ismUnscaledPopupContainerValueSecondary.style.setProperty(entryItemSecondary, styleVarValue[entryItemSecondary]);
        });
      }
    },
    removeUnscaledPopupContainer: function () {
      var ismUnscaledPopupContainerValueTertiary = this.ismUnscaledPopupContainer;
      ismUnscaledPopupContainerValueTertiary && ismUnscaledPopupContainerValueTertiary.parentNode && ismUnscaledPopupContainerValueTertiary.parentNode.removeChild(ismUnscaledPopupContainerValueTertiary);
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
export { popupContainerModule as popupContainerMixin };