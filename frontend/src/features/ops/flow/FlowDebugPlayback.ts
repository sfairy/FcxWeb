import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection";
export function debugRelationColor(this: DynamicValue, fieldValueExpanded?: DynamicValue, fieldValueExtended?: DynamicValue) {
  return fieldValueExtended || ["Failure", "False"].includes(fieldValueExpanded) ? "red" : ["Success", "True"].includes(fieldValueExpanded) ? "green" : "blue";
}
export function buildDebugPlaybackSteps(this: DynamicValue) {
  var componentInstanceFallback = this;
  if (!this.graph) return [];
  var itemListQuinary: DynamicValue[] = [];
  return this.debugTraceGroups.forEach(function (this: DynamicValue, entryItemPreferred?: DynamicValue) {
    var selectedValueSecondaryEntry = entryItemPreferred.relation || "",
      nodeIdRecord: Record<string, DynamicValue> = {
        nodeId: entryItemPreferred.nodeId,
        relation: selectedValueSecondaryEntry,
        error: entryItemPreferred.error || ""
      };
    if (itemListQuinary.push(mergeRecords(mergeRecords({}, nodeIdRecord), {}, {
      type: "node"
    })), selectedValueSecondaryEntry) {
      var derivedListQuaternary = componentInstanceFallback.graph.getEdges().filter(function (this: DynamicValue, entryItemPrepared?: DynamicValue) {
        return entryItemPrepared.getSourceCellId() === entryItemPreferred.nodeId && ((entryItemPrepared.getData() || {}).relation || "Success") === selectedValueSecondaryEntry;
      }).map(function (this: DynamicValue, entryItemPrimary?: DynamicValue) {
        return entryItemPrimary.id;
      });
      derivedListQuaternary.length && itemListQuinary.push(mergeRecords(mergeRecords({}, nodeIdRecord), {}, {
        type: "route",
        edgeIds: derivedListQuaternary
      }));
    }
  }), itemListQuinary;
}
export function debugPlaybackColor(this: DynamicValue, errorValueTertiary?: DynamicValue) {
  return errorValueTertiary ? errorValueTertiary.error || "Failure" === errorValueTertiary.relation ? "#f5222d" : "Pending" === errorValueTertiary.relation ? "#d48806" : ["Success", "True"].includes(errorValueTertiary.relation) ? "#52c41a" : "#1677ff" : "#1677ff";
}
export function debugCellView(this: DynamicValue, fieldValueFallback?: DynamicValue) {
  return this.graph && fieldValueFallback && this.graph.findViewByCell ? this.graph.findViewByCell(fieldValueFallback) : null;
}
export function clearDebugPlaybackClasses(this: DynamicValue) {
  var componentInstanceFiltered = this;
  this.graph && (this.graph.getNodes().forEach(function (this: DynamicValue, entryItemQueued?: DynamicValue) {
    var debugCellViewValue = componentInstanceFiltered.debugCellView(entryItemQueued);
    debugCellViewValue && debugCellViewValue.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error", "flow-debug-playback-paused"]);
  }), this.graph.getEdges().forEach(function (this: DynamicValue, entryItemReceived?: DynamicValue) {
    var debugCellViewValueSecondary = componentInstanceFiltered.debugCellView(entryItemReceived);
    debugCellViewValueSecondary && debugCellViewValueSecondary.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
  }));
}
export function resetDebugPlaybackVisuals(this: DynamicValue) {
  var componentInstanceGrouped = this;
  this.graph && (this.clearDebugPlaybackClasses(), this.graph.getNodes().forEach(function (this: DynamicValue, entryItemResolved?: DynamicValue) {
    var selectedValueSecondaryRecord = entryItemResolved.getData() || {},
      selectedValueSecondaryValue = componentInstanceGrouped.components.find(function (this: DynamicValue, entryItemSelected?: DynamicValue) {
        return entryItemSelected.type === selectedValueSecondaryRecord.type;
      }) || {},
      nodeColorValue = componentInstanceGrouped.nodeColor(componentInstanceGrouped.componentCategory(selectedValueSecondaryValue), selectedValueSecondaryRecord.type);
    entryItemResolved.attr("body/stroke", nodeColorValue.stroke);
    entryItemResolved.attr("body/strokeWidth", 1);
  }), this.graph.getEdges().forEach(function (this: DynamicValue, entryItemShared?: DynamicValue) {
    entryItemShared.attr("line/stroke", "#909090");
    entryItemShared.attr("line/strokeWidth", 2);
    entryItemShared.attr("line/strokeDasharray", "");
    entryItemShared.attr("line/targetMarker/fill", "#909090");
    entryItemShared.attr("line/targetMarker/stroke", "#909090");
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
  var componentInstanceHandled = this;
  if (this.stopDebugPlaybackTimer(), "playing" === this.debugPlaybackState) {
    this.debugPlaybackIndex >= 0 && this.settleDebugPlaybackStep(this.debugPlaybackSteps[this.debugPlaybackIndex]);
    var combinedText = this.debugPlaybackIndex + 1;
    combinedText >= this.debugPlaybackSteps.length ? this.debugPlaybackState = "completed" : (this.debugPlaybackIndex = combinedText, this.applyDebugPlaybackStep(this.debugPlaybackSteps[combinedText]), this.debugPlaybackTimer = window.setTimeout(function (this: DynamicValue) {
      return componentInstanceHandled.playNextDebugStep();
    }, 850));
  }
}
export function applyDebugPlaybackStep(this: DynamicValue, recordItemTertiary?: DynamicValue) {
  var componentInstanceIncoming = this;
  if (this.graph && recordItemTertiary) {
    var debugPlaybackColorValue = this.debugPlaybackColor(recordItemTertiary),
      getCellByIdValueQuaternary = this.graph.getCellById(recordItemTertiary.nodeId);
    if (getCellByIdValueQuaternary && getCellByIdValueQuaternary.isNode && getCellByIdValueQuaternary.isNode()) {
      getCellByIdValueQuaternary.attr("body/stroke", debugPlaybackColorValue);
      getCellByIdValueQuaternary.attr("body/strokeWidth", 4);
      var debugCellViewValueTertiary = this.debugCellView(getCellByIdValueQuaternary);
      debugCellViewValueTertiary && (debugCellViewValueTertiary.addClass("flow-debug-node-current"), "Pending" === recordItemTertiary.relation && debugCellViewValueTertiary.addClass("flow-debug-node-waiting"), (recordItemTertiary.error || "Failure" === recordItemTertiary.relation) && debugCellViewValueTertiary.addClass("flow-debug-node-error"));
    }
    "route" === recordItemTertiary.type && (this.debugPlaybackActiveEdges = recordItemTertiary.edgeIds || [], this.debugPlaybackActiveEdges.forEach(function (this: DynamicValue, entryItemSource?: DynamicValue) {
      var getCellByIdValueQuinary = componentInstanceIncoming.graph.getCellById(entryItemSource);
      if (getCellByIdValueQuinary && getCellByIdValueQuinary.isEdge && getCellByIdValueQuinary.isEdge()) {
        getCellByIdValueQuinary.attr("line/stroke", debugPlaybackColorValue);
        getCellByIdValueQuinary.attr("line/strokeWidth", 3);
        getCellByIdValueQuinary.attr("line/strokeDasharray", "9 7");
        getCellByIdValueQuinary.attr("line/targetMarker/fill", debugPlaybackColorValue);
        getCellByIdValueQuinary.attr("line/targetMarker/stroke", debugPlaybackColorValue);
        var debugCellViewValueQuaternary = componentInstanceIncoming.debugCellView(getCellByIdValueQuinary);
        debugCellViewValueQuaternary && debugCellViewValueQuaternary.addClass("flow-debug-edge-current");
      }
    }));
  }
}
export function settleDebugPlaybackStep(this: DynamicValue, nodeIdValue?: DynamicValue) {
  var componentInstanceIndexed = this;
  if (this.graph && nodeIdValue) {
    var debugPlaybackColorValueSecondary = this.debugPlaybackColor(nodeIdValue),
      getCellByIdValueSenary = this.graph.getCellById(nodeIdValue.nodeId);
    if (getCellByIdValueSenary && getCellByIdValueSenary.isNode && getCellByIdValueSenary.isNode()) {
      getCellByIdValueSenary.attr("body/stroke", debugPlaybackColorValueSecondary);
      getCellByIdValueSenary.attr("body/strokeWidth", 3);
      var debugCellViewValueQuinary = this.debugCellView(getCellByIdValueSenary);
      debugCellViewValueQuinary && debugCellViewValueQuinary.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error"]);
    }
    (nodeIdValue.edgeIds || []).forEach(function (this: DynamicValue, entryItemStaged?: DynamicValue) {
      var getCellByIdValueSeptenary = componentInstanceIndexed.graph.getCellById(entryItemStaged);
      if (getCellByIdValueSeptenary && getCellByIdValueSeptenary.isEdge && getCellByIdValueSeptenary.isEdge()) {
        getCellByIdValueSeptenary.attr("line/stroke", debugPlaybackColorValueSecondary);
        getCellByIdValueSeptenary.attr("line/strokeWidth", 3);
        getCellByIdValueSeptenary.attr("line/strokeDasharray", "");
        var debugCellViewValueSenary = componentInstanceIndexed.debugCellView(getCellByIdValueSeptenary);
        debugCellViewValueSenary && debugCellViewValueSenary.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
      }
    });
    this.debugPlaybackActiveEdges = [];
  }
}
export function setDebugPlaybackPaused(this: DynamicValue, fieldValueFiltered?: DynamicValue) {
  var componentInstanceJoined = this,
    memberValueSecondary = this.debugPlaybackSteps[this.debugPlaybackIndex];
  if (memberValueSecondary && this.graph) {
    var getCellByIdValueOctonary = this.graph.getCellById(memberValueSecondary.nodeId),
      selectedValueSecondaryResult = getCellByIdValueOctonary && this.debugCellView(getCellByIdValueOctonary);
    selectedValueSecondaryResult && (fieldValueFiltered ? selectedValueSecondaryResult.addClass("flow-debug-playback-paused") : selectedValueSecondaryResult.removeClass("flow-debug-playback-paused"));
    this.debugPlaybackActiveEdges.forEach(function (this: DynamicValue, entryItemTarget?: DynamicValue) {
      var getCellByIdValueNonary = componentInstanceJoined.graph.getCellById(entryItemTarget);
      if (getCellByIdValueNonary) {
        var debugCellViewValueSeptenary = componentInstanceJoined.debugCellView(getCellByIdValueNonary);
        debugCellViewValueSeptenary && (fieldValueFiltered ? debugCellViewValueSeptenary.addClass("flow-debug-playback-paused") : debugCellViewValueSeptenary.removeClass("flow-debug-playback-paused"));
      }
    });
  }
}
export function toggleDebugPlayback(this: DynamicValue) {
  var componentInstanceKeyed = this;
  if ("playing" === this.debugPlaybackState) return this.debugPlaybackState = "paused", this.stopDebugPlaybackTimer(), void this.setDebugPlaybackPaused(true);
  "paused" === this.debugPlaybackState && (this.debugPlaybackState = "playing", this.setDebugPlaybackPaused(false), this.debugPlaybackTimer = window.setTimeout(function (this: DynamicValue) {
    return componentInstanceKeyed.playNextDebugStep();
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