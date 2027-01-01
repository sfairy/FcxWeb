import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection";
import { toArray } from "@/utils/common/collection";
import * as entryValueSecondary from "@antv/x6";
import * as endpointI18nMessages from "@/utils/modules/EndpointI18nMessages";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
import { nextTick as __nextTick } from "vue";
import { getLocale as __getLocale } from "@/locales";
export function initGraph(this: DynamicValue) {
  var componentInstanceBackup = this;
  this.graph = new entryValueSecondary.Graph({
    container: this.$refs.graph,
    background: {
      color: "#f4f6f8"
    },
    grid: {
      visible: true,
      size: 16,
      args: {
        color: "#e1e6eb",
        thickness: 1
      }
    },
    autoResize: true,
    panning: true,
    mousewheel: {
      enabled: true,
      modifiers: ["ctrl", "meta"]
    },
    connecting: {
      allowBlank: false,
      allowLoop: false,
      snap: true,
      highlight: true,
      connector: "rounded",
      router: {
        name: "manhattan"
      },
      createEdge: function (this: DynamicValue) {
        return new (entryValueSecondary as DynamicValue).Selection.Edge({
          attrs: {
            line: {
              stroke: "#78909c",
              strokeWidth: 2,
              targetMarker: {
                name: "block",
                width: 8,
                height: 6
              }
            }
          }
        });
      }
    }
  });
  this.graph.use(new entryValueSecondary.Edge({
    enabled: true,
    multiple: false,
    rubberband: false,
    movable: true,
    showNodeSelectionBox: true,
    showEdgeSelectionBox: true
  }));
  this.graph.on("cell:selected", function (this: DynamicValue, cellValue?: DynamicValue) {
    var cellValueSecondary = cellValue.cell;
    cellValueSecondary && cellValueSecondary.isNode && cellValueSecondary.isNode() ? componentInstanceBackup.selectNode(cellValueSecondary) : cellValueSecondary && cellValueSecondary.isEdge && cellValueSecondary.isEdge() && (componentInstanceBackup.selectedNode = null, componentInstanceBackup.selectedEdge = cellValueSecondary, componentInstanceBackup.propertiesVisible = true, __nextTick(function (this: DynamicValue) {
      return componentInstanceBackup.updateNodeActionPosition();
    }));
  });
  this.graph.on("cell:unselected", function (this: DynamicValue, cellValueTertiary?: DynamicValue) {
    var cellValueQuaternary = cellValueTertiary.cell,
      selectedValueGrouped = cellValueQuaternary && componentInstanceBackup.selectedNode && cellValueQuaternary.id === componentInstanceBackup.selectedNode.id,
      selectedValueHandled = cellValueQuaternary && componentInstanceBackup.selectedEdge && cellValueQuaternary.id === componentInstanceBackup.selectedEdge.id;
    (selectedValueGrouped || selectedValueHandled) && componentInstanceBackup.clearGraphSelection(false);
  });
  this.graph.on("node:mousedown", function (this: DynamicValue, nodeValue?: DynamicValue) {
    var nodeValueSecondary = nodeValue.node;
    componentInstanceBackup.graph.resetSelection && componentInstanceBackup.graph.resetSelection(nodeValueSecondary);
    componentInstanceBackup.selectedNode && componentInstanceBackup.selectedNode.id === nodeValueSecondary.id || componentInstanceBackup.selectNode(nodeValueSecondary);
  });
  this.graph.on("node:click", function (this: DynamicValue, nodeValueTertiary?: DynamicValue) {
    var nodeValueQuaternary = nodeValueTertiary.node;
    componentInstanceBackup.selectedNode && componentInstanceBackup.selectedNode.id === nodeValueQuaternary.id || componentInstanceBackup.selectNode(nodeValueQuaternary);
  });
  this.graph.on("edge:click", function (this: DynamicValue, edgeValue?: DynamicValue) {
    var edgeValueSecondary = edgeValue.edge;
    componentInstanceBackup.selectedNode = null;
    componentInstanceBackup.selectedEdge = edgeValueSecondary;
    componentInstanceBackup.propertiesVisible = true;
    __nextTick(function (this: DynamicValue) {
      return componentInstanceBackup.updateNodeActionPosition();
    });
  });
  this.graph.on("blank:click", function (this: DynamicValue) {
    return componentInstanceBackup.clearGraphSelection();
  });
  this.graph.on("node:moved", function (this: DynamicValue) {
    return componentInstanceBackup.updateNodeActionPosition();
  });
  this.graph.on("node:change:position", function (this: DynamicValue) {
    return componentInstanceBackup.updateNodeActionPosition();
  });
  this.graph.on("node:removed", function (this: DynamicValue, nodeValueQuinary?: DynamicValue) {
    var nodeValueSenary = nodeValueQuinary.node;
    componentInstanceBackup.selectedNode && componentInstanceBackup.selectedNode.id === nodeValueSenary.id && componentInstanceBackup.clearGraphSelection();
  });
  this.graph.on("scale", function (this: DynamicValue) {
    return componentInstanceBackup.updateNodeActionPosition();
  });
  this.graph.on("translate", function (this: DynamicValue) {
    return componentInstanceBackup.updateNodeActionPosition();
  });
  this.graph.on("edge:connected", function (this: DynamicValue, edgeValueTertiary?: DynamicValue) {
    var edgeValueQuaternary = edgeValueTertiary.edge,
      getCellByIdValueTertiary = componentInstanceBackup.graph.getCellById(edgeValueQuaternary.getSourceCellId()),
      selectedValueIncoming = getCellByIdValueTertiary && (getCellByIdValueTertiary.getData() || {});
    if (selectedValueIncoming && "ec" === selectedValueIncoming.componentKind) componentInstanceBackup.ensureEndpointEdgeRouter(edgeValueQuaternary);else {
      var selectedValueIndexed = selectedValueIncoming && selectedValueIncoming.relationTypes;
      componentInstanceBackup.updateEdgeLabel(edgeValueQuaternary, selectedValueIndexed && selectedValueIndexed.length ? selectedValueIndexed[0] : "Success");
    }
  });
}
export function clearGraphSelection(this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && this.graph && this.graph.cleanSelection && this.graph.cleanSelection();
  this.selectedNode = null;
  this.selectedEdge = null;
  this.nodeActionStyle = {
    "--node-action-visibility": "hidden"
  };
}
export function getGraphSelectedCell(this: DynamicValue, fieldValueNonary?: DynamicValue) {
  if (!this.graph || !this.graph.getSelectedCells) return null;
  var getSelectedCellsValue = this.graph.getSelectedCells();
  return toArray(getSelectedCellsValue).reverse().find(function (this: DynamicValue, entryItemComputed?: DynamicValue) {
    return "node" === fieldValueNonary ? entryItemComputed && entryItemComputed.isNode && entryItemComputed.isNode() : entryItemComputed && entryItemComputed.isEdge && entryItemComputed.isEdge();
  }) || null;
}
export function handleFlowKeydown(this: DynamicValue, eventTertiary?: DynamicValue) {
  if (this.editorVisible && "Delete" === eventTertiary.key && !(this.debugVisible || this.devicePointVisible || this.quickEditVisible || this.endpointRouterVisible)) {
    var targetValue = eventTertiary.target,
      selectedValueFiltered = targetValue && targetValue.tagName ? targetValue.tagName.toLowerCase() : "";
    ["input", "textarea", "select"].includes(selectedValueFiltered) || targetValue && targetValue.isContentEditable || (this.getGraphSelectedCell("node") || this.selectedNode ? (eventTertiary.preventDefault(), this.deleteSelected()) : (this.getGraphSelectedCell("edge") || this.selectedEdge) && (eventTertiary.preventDefault(), this.deleteSelectedEdge()));
  }
}
export function resizeGraph(this: DynamicValue) {
  var componentInstanceCombined = this;
  __nextTick(function (this: DynamicValue) {
    componentInstanceCombined.graph && componentInstanceCombined.$refs.graph && (componentInstanceCombined.graph.resize(componentInstanceCombined.$refs.graph.clientWidth, componentInstanceCombined.$refs.graph.clientHeight), componentInstanceCombined.updateNodeActionPosition());
  });
}
export function ports(this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var selectedValueSecondaryItem = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  return {
    groups: {
      in: {
        position: "left",
        attrs: {
          circle: {
            r: 5,
            magnet: "passive",
            stroke: "#9aa8b5",
            strokeWidth: 1.5,
            fill: "#fff"
          }
        }
      },
      out: {
        position: "right",
        attrs: {
          circle: {
            r: 5,
            magnet: true,
            stroke: "#0f9d8c",
            strokeWidth: 1.5,
            fill: "#fff"
          }
        }
      }
    },
    items: ([] as DynamicValue[]).concat(toArray(selectedValueSecondaryItem.notInput || "ec" === selectedValueSecondaryItem.componentKind ? [] : [{
      id: "in",
      group: "in"
    }]), toArray(selectedValueSecondaryItem.notOutput ? [] : [{
      id: "out",
      group: "out"
    }]))
  };
}
export function addCondition(this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var selectedValueSecondaryCandidate = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 260,
    selectedValueSecondaryContext = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
  return this.addNode("exprFilter", this.$t("FlowManager.conditionName"), {
    expr: "msg.value > 80"
  }, selectedValueSecondaryCandidate, selectedValueSecondaryContext);
}
export function addInput(this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var selectedValueSecondaryReference = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 180,
    selectedValueSecondarySummary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
  return this.addNode("ism/deviceInput", this.$t("FlowManager.inputName"), {
    deviceUuid: "",
    dataUuids: []
  }, selectedValueSecondaryReference, selectedValueSecondarySummary);
}
export function addOutput(this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var selectedValueSecondaryDetail = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 520,
    selectedValueSecondaryPayload = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
  return this.addNode("ism/deviceOutput", this.$t("FlowManager.outputName"), {
    deviceUuid: "",
    dataUuid: "",
    value: "${msg.value}"
  }, selectedValueSecondaryDetail, selectedValueSecondaryPayload);
}
export function addNode(this: DynamicValue, fieldValueHandled?: DynamicValue, fieldValueIncoming?: DynamicValue, fieldValueIndexed?: DynamicValue, fieldValueJoined?: DynamicValue, fieldValueKeyed?: DynamicValue, fieldValueLinked?: DynamicValue, relationTypesValue?: DynamicValue, fieldValueLocal?: DynamicValue) {
  relationTypesValue = relationTypesValue || this.components.find(function (this: DynamicValue, entryItemSecondaryRecord?: DynamicValue) {
    return entryItemSecondaryRecord.type === fieldValueHandled;
  }) || {};
  fieldValueIndexed = this.normalizeDataPointConfiguration(fieldValueHandled, fieldValueIndexed);
  var resolveNodeRelationTypesValue = this.resolveNodeRelationTypes(fieldValueHandled, fieldValueIndexed, relationTypesValue.relationTypes, relationTypesValue.relationTypeDynamics),
    nodeColorValueSecondary = this.nodeColor(this.componentCategory(relationTypesValue), fieldValueHandled);
  return this.graph.addNode({
    id: fieldValueLinked,
    x: fieldValueJoined,
    y: fieldValueKeyed,
    width: 184,
    height: 62,
    shape: "rect",
    ports: this.ports(relationTypesValue),
    attrs: {
      body: {
        fill: nodeColorValueSecondary.fill,
        stroke: nodeColorValueSecondary.stroke,
        strokeWidth: 1.5,
        rx: 10,
        ry: 10
      },
      label: {
        text: fieldValueIncoming,
        fill: "#21313c",
        fontSize: 13,
        fontWeight: 600,
        refX: 92,
        refY: 31,
        textAnchor: "middle",
        textVerticalAnchor: "middle"
      }
    },
    data: {
      type: fieldValueHandled,
      name: fieldValueIncoming,
      configuration: fieldValueIndexed,
      fields: relationTypesValue.fields || [],
      toolOptions: relationTypesValue.toolOptions || [],
      aiProviders: relationTypesValue.aiProviders || [],
      aiEmbeddingProviders: relationTypesValue.aiEmbeddingProviders || [],
      relationTypes: resolveNodeRelationTypesValue,
      relationTypeDynamics: Boolean(relationTypesValue.relationTypeDynamics),
      relationTypeAllowCreate: Boolean(relationTypesValue.relationTypeAllowCreate),
      relationTypeLabels: relationTypesValue.relationTypeLabels || {},
      notInput: Boolean(relationTypesValue.notInput || "ec" === relationTypesValue.componentKind),
      notOutput: Boolean(relationTypesValue.notOutput),
      nodeType: relationTypesValue.nodeType || ("ec" === relationTypesValue.componentKind ? "endpoint-node" : "simple-node"),
      componentKind: relationTypesValue.componentKind || "",
      routerForm: relationTypesValue.routerForm || relationTypesValue.router || null,
      routers: relationTypesValue.routers || [],
      additionalInfo: fieldValueLocal || {}
    }
  });
}
export function deleteSelectedEdge(this: DynamicValue) {
  var selectedValueQuaternaryField = this.getGraphSelectedCell("edge") || this.selectedEdge;
  selectedValueQuaternaryField && this.graph && this.graph.getCellById(selectedValueQuaternaryField.id) && (this.graph.removeEdge(selectedValueQuaternaryField), this.clearGraphSelection());
}
export function updateEdgeLabel(this: DynamicValue, getSourceCellIdValue?: DynamicValue, fieldValueSecondaryTask?: DynamicValue) {
  var selectedValueQuaternaryPayload = this.graph && this.graph.getCellById(getSourceCellIdValue.getSourceCellId()),
    selectedValueQuaternaryResponse = selectedValueQuaternaryPayload && (selectedValueQuaternaryPayload.getData() || {}),
    selectedValueQuaternaryRequest = selectedValueQuaternaryResponse && selectedValueQuaternaryResponse.relationTypeLabels || {},
    selectedValueQuaternaryOption = selectedValueQuaternaryResponse && "ec" === selectedValueQuaternaryResponse.componentKind && (selectedValueQuaternaryResponse.routers || []).find(function (this: DynamicValue, entryItemTertiaryTask?: DynamicValue) {
      return entryItemTertiaryTask && entryItemTertiaryTask.id === fieldValueSecondaryTask;
    }),
    selectedValueQuaternaryState = selectedValueQuaternaryOption ? this.endpointRouterLabel(selectedValueQuaternaryOption, selectedValueQuaternaryResponse.type) : endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueQuaternaryRequest[fieldValueSecondaryTask] || ({
      Success: "成功",
      Pending: "等待",
      Failure: "失败",
      Default: "默认",
      Filtered: "过滤",
      True: "真",
      False: "假",
      window_event: "窗口事件",
      stream_event: "流事件"
    } as Record<string, DynamicValue>)[fieldValueSecondaryTask] || fieldValueSecondaryTask, fieldValueSecondaryTask);
  getSourceCellIdValue.setData(mergeRecords(mergeRecords({}, getSourceCellIdValue.getData()), {}, {
    relation: fieldValueSecondaryTask
  }));
  getSourceCellIdValue.setLabels([{
    attrs: {
      label: {
        text: selectedValueQuaternaryState,
        fill: "#425466",
        fontSize: 11,
        fontWeight: 600
      },
      body: {
        fill: "#fff",
        stroke: "#cbd5dc",
        strokeWidth: 1,
        rx: 8,
        ry: 8
      }
    }
  }]);
}
export function ensureEndpointEdgeRouter(this: DynamicValue, getSourceCellIdValueSecondary?: DynamicValue) {
  var componentInstanceWorking = this,
    selectedValueQuaternaryBuffer = this.graph && this.graph.getCellById(getSourceCellIdValueSecondary.getSourceCellId());
  if (selectedValueQuaternaryBuffer) {
    var selectedValueQuaternaryList = selectedValueQuaternaryBuffer.getData() || {},
      selectedValueQuaternaryMap = Array.isArray(selectedValueQuaternaryList.routers) ? JSON.parse(JSON.stringify(selectedValueQuaternaryList.routers)) : [],
      getTargetCellIdValue = getSourceCellIdValueSecondary.getTargetCellId(),
      findValueOctonary = selectedValueQuaternaryMap.find(function (this: DynamicValue, entryItemTertiaryStep?: DynamicValue) {
        return entryItemTertiaryStep && entryItemTertiaryStep.to && componentInstanceWorking.endpointPathTargets(entryItemTertiaryStep.to.path, getTargetCellIdValue);
      });
    if (!findValueOctonary) {
      var valueSetQuinary = new Set(this.graph.getEdges().filter(function (this: DynamicValue, entryItemTertiaryFrame?: DynamicValue) {
        return entryItemTertiaryFrame !== getSourceCellIdValueSecondary && entryItemTertiaryFrame.getSourceCellId() === selectedValueQuaternaryBuffer.id;
      }).map(function (this: DynamicValue, entryItemTertiaryTab?: DynamicValue) {
        return (entryItemTertiaryTab.getData() || {}).routerId;
      }).filter(Boolean));
      findValueOctonary = selectedValueQuaternaryMap.find(function (this: DynamicValue, entryItemQuaternaryEntry?: DynamicValue) {
        return entryItemQuaternaryEntry && entryItemQuaternaryEntry.id && !valueSetQuinary.has(entryItemQuaternaryEntry.id) && !(entryItemQuaternaryEntry.to && entryItemQuaternaryEntry.to.path);
      });
    }
    if (!findValueOctonary) {
      findValueOctonary = {
        id: "router-".concat(selectedValueQuaternaryBuffer.id, "-").concat(selectedValueQuaternaryMap.length + 1),
        params: [],
        from: {
          path: selectedValueQuaternaryList.routerForm && selectedValueQuaternaryList.routerForm.hide ? "*" : "",
          configuration: {},
          processors: []
        },
        to: {
          path: "node:".concat(getTargetCellIdValue),
          configuration: {},
          processors: []
        }
      };
      selectedValueQuaternaryMap.push(findValueOctonary);
    }
    getSourceCellIdValueSecondary.setData(mergeRecords(mergeRecords({}, getSourceCellIdValueSecondary.getData() || {}), {}, {
      relation: findValueOctonary.id,
      routerId: findValueOctonary.id
    }));
    selectedValueQuaternaryBuffer.setData(mergeRecords(mergeRecords({}, selectedValueQuaternaryList), {}, {
      routers: selectedValueQuaternaryMap
    }));
    this.selectedNode && this.selectedNode.id === selectedValueQuaternaryBuffer.id && __setProperty(this.nodeForm, "routers", JSON.parse(JSON.stringify(selectedValueQuaternaryMap)));
    this.updateEdgeLabel(getSourceCellIdValueSecondary, findValueOctonary.id);
  }
}
export function endpointPathTargets(this: DynamicValue, fieldValueSecondaryFrame?: DynamicValue, fieldValueSecondaryTab?: DynamicValue) {
  var stringValue = String(fieldValueSecondaryFrame || "");
  return stringValue === "node:".concat(fieldValueSecondaryTab) || stringValue.endsWith(":".concat(fieldValueSecondaryTab));
}
export function setEdgeRelation(this: DynamicValue, fieldValueTertiaryEntry?: DynamicValue) {
  if (this.selectedEdge) {
    var selectedValueQuaternaryGroup = this.graph && this.graph.getCellById(this.selectedEdge.getSourceCellId()),
      selectedValueQuaternaryNode = selectedValueQuaternaryGroup && (selectedValueQuaternaryGroup.getData() || {});
    if (selectedValueQuaternaryNode && "ec" === selectedValueQuaternaryNode.componentKind) {
      (selectedValueQuaternaryNode.routers || []).find(function (this: DynamicValue, entryItemQuaternaryRecord?: DynamicValue) {
        return entryItemQuaternaryRecord && entryItemQuaternaryRecord.id === fieldValueTertiaryEntry;
      });
      this.selectedEdge.setData(mergeRecords(mergeRecords({}, this.selectedEdge.getData()), {}, {
        relation: fieldValueTertiaryEntry,
        routerId: fieldValueTertiaryEntry
      }));
      this.updateEdgeLabel(this.selectedEdge, fieldValueTertiaryEntry);
    } else this.updateEdgeLabel(this.selectedEdge, fieldValueTertiaryEntry);
  }
}