import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection";
export function debugRelationColor(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return fieldValue2 || ["Failure", "False"].includes(fieldValue) ? "red" : ["Success", "True"].includes(fieldValue) ? "green" : "blue";
}
export function buildDebugPlaybackSteps(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  if (!this.graph) return [];
  var itemList: DynamicValue = [];
  return this.debugTraceGroups.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    var selectedValueEntry: DynamicValue = entryItem.relation || "",
      nodeIdRecord: Record<string, DynamicValue> = {
        nodeId: entryItem.nodeId,
        relation: selectedValueEntry,
        error: entryItem.error || ""
      };
    if (itemList.push(mergeRecords(mergeRecords({}, nodeIdRecord), {}, {
      type: "node"
    })), selectedValueEntry) {
      var derivedList: DynamicValue = componentInstance.graph.getEdges().filter(function (this: DynamicValue, entryItem?: DynamicValue) {
        return entryItem.getSourceCellId() === entryItem.nodeId && ((entryItem.getData() || {}).relation || "Success") === selectedValueEntry;
      }).map(function (this: DynamicValue, entryItem?: DynamicValue) {
        return entryItem.id;
      });
      derivedList.length && itemList.push(mergeRecords(mergeRecords({}, nodeIdRecord), {}, {
        type: "route",
        edgeIds: derivedList
      }));
    }
  }), itemList;
}
export function debugPlaybackColor(this: DynamicValue, errorValue?: DynamicValue) {
  return errorValue ? errorValue.error || "Failure" === errorValue.relation ? "#f5222d" : "Pending" === errorValue.relation ? "#d48806" : ["Success", "True"].includes(errorValue.relation) ? "#52c41a" : "#1677ff" : "#1677ff";
}
export function debugCellView(this: DynamicValue, fieldValue?: DynamicValue) {
  return this.graph && fieldValue && this.graph.findViewByCell ? this.graph.findViewByCell(fieldValue) : null;
}
export function clearDebugPlaybackClasses(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  this.graph && (this.graph.getNodes().forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    var debugCellViewValue: DynamicValue = componentInstance.debugCellView(entryItem);
    debugCellViewValue && debugCellViewValue.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error", "flow-debug-playback-paused"]);
  }), this.graph.getEdges().forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    var debugCellViewValue: DynamicValue = componentInstance.debugCellView(entryItem);
    debugCellViewValue && debugCellViewValue.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
  }));
}
export function resetDebugPlaybackVisuals(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  this.graph && (this.clearDebugPlaybackClasses(), this.graph.getNodes().forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    var selectedValueRecord: DynamicValue = entryItem.getData() || {},
      selectedValueValue: DynamicValue = componentInstance.components.find(function (this: DynamicValue, entryItem?: DynamicValue) {
        return entryItem.type === selectedValueRecord.type;
      }) || {},
      nodeColorValue: DynamicValue = componentInstance.nodeColor(componentInstance.componentCategory(selectedValueValue), selectedValueRecord.type);
    entryItem.attr("body/stroke", nodeColorValue.stroke);
    entryItem.attr("body/strokeWidth", 1);
  }), this.graph.getEdges().forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    entryItem.attr("line/stroke", "#909090");
    entryItem.attr("line/strokeWidth", 2);
    entryItem.attr("line/strokeDasharray", "");
    entryItem.attr("line/targetMarker/fill", "#909090");
    entryItem.attr("line/targetMarker/stroke", "#909090");
  }), this.debugPlaybackActiveEdges = []);
}
export function stopDebugPlaybackTimer(this: DynamicValue) {
  this.debugPlaybackTimer && (window.clearTimeout(this.debugPlaybackTimer), this.debugPlaybackTimer = null);
}
export function startDebugPlayback(this: DynamicValue) {
  this.stopDebugPlaybackTimer();
  this.resetDebugPlaybackVisuals();
  this.debugPlaybackSteps = this.buildDebugPlaybackSteps();
  this.debugPlaybackIndex = -1;
  this.debugPlaybackSteps.length ? (this.debugPlaybackState = "playing", this.playNextDebugStep()) : this.debugPlaybackState = "idle";
}
export function playNextDebugStep(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  if (this.stopDebugPlaybackTimer(), "playing" === this.debugPlaybackState) {
    this.debugPlaybackIndex >= 0 && this.settleDebugPlaybackStep(this.debugPlaybackSteps[this.debugPlaybackIndex]);
    var combinedText: DynamicValue = this.debugPlaybackIndex + 1;
    combinedText >= this.debugPlaybackSteps.length ? this.debugPlaybackState = "completed" : (this.debugPlaybackIndex = combinedText, this.applyDebugPlaybackStep(this.debugPlaybackSteps[combinedText]), this.debugPlaybackTimer = window.setTimeout(function (this: DynamicValue) {
      return componentInstance.playNextDebugStep();
    }, 850));
  }
}
export function applyDebugPlaybackStep(this: DynamicValue, recordItem?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  if (this.graph && recordItem) {
    var debugPlaybackColorValue: DynamicValue = this.debugPlaybackColor(recordItem),
      getCellByIdValue: DynamicValue = this.graph.getCellById(recordItem.nodeId);
    if (getCellByIdValue && getCellByIdValue.isNode && getCellByIdValue.isNode()) {
      getCellByIdValue.attr("body/stroke", debugPlaybackColorValue);
      getCellByIdValue.attr("body/strokeWidth", 4);
      var debugCellViewValue: DynamicValue = this.debugCellView(getCellByIdValue);
      debugCellViewValue && (debugCellViewValue.addClass("flow-debug-node-current"), "Pending" === recordItem.relation && debugCellViewValue.addClass("flow-debug-node-waiting"), (recordItem.error || "Failure" === recordItem.relation) && debugCellViewValue.addClass("flow-debug-node-error"));
    }
    "route" === recordItem.type && (this.debugPlaybackActiveEdges = recordItem.edgeIds || [], this.debugPlaybackActiveEdges.forEach(function (this: DynamicValue, entryItemSource?: DynamicValue) {
      var getCellByIdValue: DynamicValue = componentInstance.graph.getCellById(entryItemSource);
      if (getCellByIdValue && getCellByIdValue.isEdge && getCellByIdValue.isEdge()) {
        getCellByIdValue.attr("line/stroke", debugPlaybackColorValue);
        getCellByIdValue.attr("line/strokeWidth", 3);
        getCellByIdValue.attr("line/strokeDasharray", "9 7");
        getCellByIdValue.attr("line/targetMarker/fill", debugPlaybackColorValue);
        getCellByIdValue.attr("line/targetMarker/stroke", debugPlaybackColorValue);
        var debugCellViewValue: DynamicValue = componentInstance.debugCellView(getCellByIdValue);
        debugCellViewValue && debugCellViewValue.addClass("flow-debug-edge-current");
      }
    }));
  }
}
export function settleDebugPlaybackStep(this: DynamicValue, nodeIdValue?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  if (this.graph && nodeIdValue) {
    var debugPlaybackColorValue: DynamicValue = this.debugPlaybackColor(nodeIdValue),
      getCellByIdValue: DynamicValue = this.graph.getCellById(nodeIdValue.nodeId);
    if (getCellByIdValue && getCellByIdValue.isNode && getCellByIdValue.isNode()) {
      getCellByIdValue.attr("body/stroke", debugPlaybackColorValue);
      getCellByIdValue.attr("body/strokeWidth", 3);
      var debugCellViewValue: DynamicValue = this.debugCellView(getCellByIdValue);
      debugCellViewValue && debugCellViewValue.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error"]);
    }
    (nodeIdValue.edgeIds || []).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
      var getCellByIdValue: DynamicValue = componentInstance.graph.getCellById(entryItem);
      if (getCellByIdValue && getCellByIdValue.isEdge && getCellByIdValue.isEdge()) {
        getCellByIdValue.attr("line/stroke", debugPlaybackColorValue);
        getCellByIdValue.attr("line/strokeWidth", 3);
        getCellByIdValue.attr("line/strokeDasharray", "");
        var debugCellViewValue: DynamicValue = componentInstance.debugCellView(getCellByIdValue);
        debugCellViewValue && debugCellViewValue.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
      }
    });
    this.debugPlaybackActiveEdges = [];
  }
}
export function setDebugPlaybackPaused(this: DynamicValue, fieldValue?: DynamicValue) {
  var componentInstance: DynamicValue = this,
    memberValue: DynamicValue = this.debugPlaybackSteps[this.debugPlaybackIndex];
  if (memberValue && this.graph) {
    var getCellByIdValue: DynamicValue = this.graph.getCellById(memberValue.nodeId),
      selectedValueResult: DynamicValue = getCellByIdValue && this.debugCellView(getCellByIdValue);
    selectedValueResult && (fieldValue ? selectedValueResult.addClass("flow-debug-playback-paused") : selectedValueResult.removeClass("flow-debug-playback-paused"));
    this.debugPlaybackActiveEdges.forEach(function (this: DynamicValue, entryItemTarget?: DynamicValue) {
      var getCellByIdValue: DynamicValue = componentInstance.graph.getCellById(entryItemTarget);
      if (getCellByIdValue) {
        var debugCellViewValue: DynamicValue = componentInstance.debugCellView(getCellByIdValue);
        debugCellViewValue && (fieldValue ? debugCellViewValue.addClass("flow-debug-playback-paused") : debugCellViewValue.removeClass("flow-debug-playback-paused"));
      }
    });
  }
}
export function toggleDebugPlayback(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  if ("playing" === this.debugPlaybackState) return this.debugPlaybackState = "paused", this.stopDebugPlaybackTimer(), void this.setDebugPlaybackPaused(true);
  "paused" === this.debugPlaybackState && (this.debugPlaybackState = "playing", this.setDebugPlaybackPaused(false), this.debugPlaybackTimer = window.setTimeout(function (this: DynamicValue) {
    return componentInstance.playNextDebugStep();
  }, 120));
}
export function replayDebugPlayback(this: DynamicValue) {
  this.debugPlaybackSteps.length && (this.stopDebugPlaybackTimer(), this.resetDebugPlaybackVisuals(), this.debugPlaybackIndex = -1, this.debugPlaybackState = "playing", this.playNextDebugStep());
}
export function clearDebugPlayback(this: DynamicValue) {
  this.stopDebugPlaybackTimer();
  this.resetDebugPlaybackVisuals();
  this.debugPlaybackSteps = [];
  this.debugPlaybackIndex = -1;
  this.debugPlaybackState = "idle";
}