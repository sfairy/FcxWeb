// any-boundary: extracted FlowManager debug playback logic
import extendsHelper from "@babel/runtime/helpers/esm/extends";
export function debugRelationColor(this: any, fieldValueExpanded?: any, fieldValueExtended?: any) {
      return fieldValueExtended || ["Failure", "False"].includes(fieldValueExpanded) ? "red" : ["Success", "True"].includes(fieldValueExpanded) ? "green" : "blue";
}
export function buildDebugPlaybackSteps(this: any) {
      var componentInstanceFallback = this;
      if (!this.graph) return [];
      var itemListQuinary: any[] = [];
      return this.debugTraceGroups.forEach(function(this: any, entryItemPreferred?: any) {
        var selectedValueSecondaryEntry = entryItemPreferred.relation || "",
          nodeIdRecord: Record<string, any> = {
            nodeId: entryItemPreferred.nodeId,
            relation: selectedValueSecondaryEntry,
            error: entryItemPreferred.error || ""
          };
        if (itemListQuinary.push(extendsHelper(extendsHelper({}, nodeIdRecord), {}, {
          type: "node"
        })), selectedValueSecondaryEntry) {
          var derivedListQuaternary = componentInstanceFallback.graph.getEdges().filter(function(this: any, entryItemPrepared?: any) {
            return entryItemPrepared.getSourceCellId() === entryItemPreferred.nodeId && ((entryItemPrepared.getData() || {}).relation || "Success") === selectedValueSecondaryEntry;
          }).map(function(this: any, entryItemPrimary?: any) {
            return entryItemPrimary.id;
          });
          derivedListQuaternary.length && itemListQuinary.push(extendsHelper(extendsHelper({}, nodeIdRecord), {}, {
            type: "route",
            edgeIds: derivedListQuaternary
          }));
        }
      }), itemListQuinary;
}
export function debugPlaybackColor(this: any, errorValueTertiary?: any) {
      return errorValueTertiary ? errorValueTertiary.error || "Failure" === errorValueTertiary.relation ? "#f5222d" : "Pending" === errorValueTertiary.relation ? "#d48806" : ["Success", "True"].includes(errorValueTertiary.relation) ? "#52c41a" : "#1677ff" : "#1677ff";
}
export function debugCellView(this: any, fieldValueFallback?: any) {
      return this.graph && fieldValueFallback && this.graph.findViewByCell ? this.graph.findViewByCell(fieldValueFallback) : null;
}
export function clearDebugPlaybackClasses(this: any) {
      var componentInstanceFiltered = this;
      this.graph && (this.graph.getNodes().forEach(function(this: any, entryItemQueued?: any) {
        var debugCellViewValue = componentInstanceFiltered.debugCellView(entryItemQueued);
        debugCellViewValue && debugCellViewValue.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error", "flow-debug-playback-paused"]);
      }), this.graph.getEdges().forEach(function(this: any, entryItemReceived?: any) {
        var debugCellViewValueSecondary = componentInstanceFiltered.debugCellView(entryItemReceived);
        debugCellViewValueSecondary && debugCellViewValueSecondary.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
      }));
}
export function resetDebugPlaybackVisuals(this: any) {
      var componentInstanceGrouped = this;
      this.graph && (this.clearDebugPlaybackClasses(), this.graph.getNodes().forEach(function(this: any, entryItemResolved?: any) {
        var selectedValueSecondaryRecord = entryItemResolved.getData() || {},
          selectedValueSecondaryValue = componentInstanceGrouped.components.find(function(this: any, entryItemSelected?: any) {
            return entryItemSelected.type === selectedValueSecondaryRecord.type;
          }) || {},
          nodeColorValue = componentInstanceGrouped.nodeColor(componentInstanceGrouped.componentCategory(selectedValueSecondaryValue), selectedValueSecondaryRecord.type);
        entryItemResolved.attr("body/stroke", nodeColorValue.stroke);
        entryItemResolved.attr("body/strokeWidth", 1);
      }), this.graph.getEdges().forEach(function(this: any, entryItemShared?: any) {
        entryItemShared.attr("line/stroke", "#909090");
        entryItemShared.attr("line/strokeWidth", 2);
        entryItemShared.attr("line/strokeDasharray", "");
        entryItemShared.attr("line/targetMarker/fill", "#909090");
        entryItemShared.attr("line/targetMarker/stroke", "#909090");
      }), this.debugPlaybackActiveEdges = []);
}
export function stopDebugPlaybackTimer(this: any) {
      this.debugPlaybackTimer && (window.clearTimeout(this.debugPlaybackTimer), this.debugPlaybackTimer = null);
}
export function startDebugPlayback(this: any) {
      this.stopDebugPlaybackTimer();
      this.resetDebugPlaybackVisuals();
      this.debugPlaybackSteps = this.buildDebugPlaybackSteps();
      this.debugPlaybackIndex = -1;
      this.debugPlaybackSteps.length ? (this.debugPlaybackState = "playing", this.playNextDebugStep()) : this.debugPlaybackState = "idle";
}
export function playNextDebugStep(this: any) {
      var componentInstanceHandled = this;
      if (this.stopDebugPlaybackTimer(), "playing" === this.debugPlaybackState) {
        this.debugPlaybackIndex >= 0 && this.settleDebugPlaybackStep(this.debugPlaybackSteps[this.debugPlaybackIndex]);
        var combinedText = this.debugPlaybackIndex + 1;
        combinedText >= this.debugPlaybackSteps.length ? this.debugPlaybackState = "completed" : (this.debugPlaybackIndex = combinedText, this.applyDebugPlaybackStep(this.debugPlaybackSteps[combinedText]), this.debugPlaybackTimer = window.setTimeout(function(this: any) {
          return componentInstanceHandled.playNextDebugStep();
        }, 850));
      }
}
export function applyDebugPlaybackStep(this: any, recordItemTertiary?: any) {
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
        "route" === recordItemTertiary.type && (this.debugPlaybackActiveEdges = recordItemTertiary.edgeIds || [], this.debugPlaybackActiveEdges.forEach(function(this: any, entryItemSource?: any) {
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
export function settleDebugPlaybackStep(this: any, nodeIdValue?: any) {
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
        (nodeIdValue.edgeIds || []).forEach(function(this: any, entryItemStaged?: any) {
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
export function setDebugPlaybackPaused(this: any, fieldValueFiltered?: any) {
      var componentInstanceJoined = this,
        memberValueSecondary = this.debugPlaybackSteps[this.debugPlaybackIndex];
      if (memberValueSecondary && this.graph) {
        var getCellByIdValueOctonary = this.graph.getCellById(memberValueSecondary.nodeId),
          selectedValueSecondaryResult = getCellByIdValueOctonary && this.debugCellView(getCellByIdValueOctonary);
        selectedValueSecondaryResult && (fieldValueFiltered ? selectedValueSecondaryResult.addClass("flow-debug-playback-paused") : selectedValueSecondaryResult.removeClass("flow-debug-playback-paused"));
        this.debugPlaybackActiveEdges.forEach(function(this: any, entryItemTarget?: any) {
          var getCellByIdValueNonary = componentInstanceJoined.graph.getCellById(entryItemTarget);
          if (getCellByIdValueNonary) {
            var debugCellViewValueSeptenary = componentInstanceJoined.debugCellView(getCellByIdValueNonary);
            debugCellViewValueSeptenary && (fieldValueFiltered ? debugCellViewValueSeptenary.addClass("flow-debug-playback-paused") : debugCellViewValueSeptenary.removeClass("flow-debug-playback-paused"));
          }
        });
      }
}
export function toggleDebugPlayback(this: any) {
      var componentInstanceKeyed = this;
      if ("playing" === this.debugPlaybackState) return this.debugPlaybackState = "paused", this.stopDebugPlaybackTimer(), void this.setDebugPlaybackPaused(true);
      "paused" === this.debugPlaybackState && (this.debugPlaybackState = "playing", this.setDebugPlaybackPaused(false), this.debugPlaybackTimer = window.setTimeout(function(this: any) {
        return componentInstanceKeyed.playNextDebugStep();
      }, 120));
}
export function replayDebugPlayback(this: any) {
      this.debugPlaybackSteps.length && (this.stopDebugPlaybackTimer(), this.resetDebugPlaybackVisuals(), this.debugPlaybackIndex = -1, this.debugPlaybackState = "playing", this.playNextDebugStep());
}
export function clearDebugPlayback(this: any) {
      this.stopDebugPlaybackTimer();
      this.resetDebugPlaybackVisuals();
      this.debugPlaybackSteps = [];
      this.debugPlaybackIndex = -1;
      this.debugPlaybackState = "idle";
}
