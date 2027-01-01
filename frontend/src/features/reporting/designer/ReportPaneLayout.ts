import type { DynamicValue } from "@/types/dynamic";
import { nextTick as __nextTick } from "vue";
export function restorePanelLayout(this: DynamicValue) {
  try {
    var parsedData = JSON.parse(window.localStorage.getItem("customReportDesignerPanels") || "{}");
    Number.isFinite(parsedData.leftPanelWidth) && (this.leftPanelWidth = Math.min(Math.max(parsedData.leftPanelWidth, 176), 420));
    Number.isFinite(parsedData.rightPanelWidth) && (this.rightPanelWidth = Math.min(Math.max(parsedData.rightPanelWidth, 260), 500));
    this.leftPanelCollapsed = Boolean(parsedData.leftPanelCollapsed);
    this.rightPanelCollapsed = Boolean(parsedData.rightPanelCollapsed);
  } catch (currentFieldValueTertiary: DynamicValue) {}
}
export function savePanelLayout(this: DynamicValue) {
  try {
    window.localStorage.setItem("customReportDesignerPanels", JSON.stringify({
      leftPanelWidth: this.leftPanelWidth,
      rightPanelWidth: this.rightPanelWidth,
      leftPanelCollapsed: this.leftPanelCollapsed,
      rightPanelCollapsed: this.rightPanelCollapsed
    }));
  } catch (currentFieldValueQuaternary: DynamicValue) {}
}
export function refreshEditorLayout(this: DynamicValue) {
  __nextTick(function (this: DynamicValue) {
    window.requestAnimationFrame(function (this: DynamicValue) {
      return window.dispatchEvent(new Event("resize"));
    });
  });
}
export function togglePanel(this: DynamicValue, entryValue?: DynamicValue) {
  "left" === entryValue ? this.leftPanelCollapsed = !this.leftPanelCollapsed : this.rightPanelCollapsed = !this.rightPanelCollapsed;
  this.savePanelLayout();
  this.refreshEditorLayout();
}
export function startPanelResize(this: DynamicValue, dataValue?: DynamicValue, event?: DynamicValue) {
  event.button === 0 && this.$refs.designerBody && (event.preventDefault(), this.resizingPanel = dataValue, document.body.classList.add("report-panel-resizing"), document.addEventListener("mousemove", this.resizePanel), document.addEventListener("mouseup", this.stopPanelResize));
}
export function resizePanel(this: DynamicValue, eventInfo?: DynamicValue) {
  var designerBodyValue = this.$refs.designerBody;
  if (designerBodyValue && this.resizingPanel) {
    var widthValue = designerBodyValue.getBoundingClientRect().width,
      combinedText = 360 + ("left" === this.resizingPanel ? this.rightPanelCollapsed ? 0 : this.rightPanelWidth : this.leftPanelCollapsed ? 0 : this.leftPanelWidth);
    "left" === this.resizingPanel ? this.leftPanelWidth = Math.min(Math.max(eventInfo.clientX - designerBodyValue.getBoundingClientRect().left, 176), Math.min(420, widthValue - combinedText)) : this.rightPanelWidth = Math.min(Math.max(designerBodyValue.getBoundingClientRect().right - eventInfo.clientX, 260), Math.min(500, widthValue - combinedText));
    this.refreshEditorLayout();
  }
}
export function stopPanelResize(this: DynamicValue) {
  this.resizingPanel && (this.resizingPanel = "", document.body.classList.remove("report-panel-resizing"), document.removeEventListener("mousemove", this.resizePanel), document.removeEventListener("mouseup", this.stopPanelResize), this.savePanelLayout(), this.refreshEditorLayout());
}