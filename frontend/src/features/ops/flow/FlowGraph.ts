import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection";
import { toArray } from "@/utils/common/collection";
import * as entryValue from "@antv/x6";
import * as endpointI18nMessages from "@/utils/modules/EndpointI18nMessages";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
import { nextTick as __nextTick } from "vue";
import { getLocale as __getLocale } from "@/locales";
export function initGraph(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  this.graph = new entryValue.Graph({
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
        return new (entryValue as DynamicValue).Selection.Edge({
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
  this.graph.use(new entryValue.Edge({
    enabled: true,
    multiple: false,
    rubberband: false,
    movable: true,
    showNodeSelectionBox: true,
    showEdgeSelectionBox: true
  }));
  this.graph.on("cell:selected", function (this: DynamicValue, cellValue?: DynamicValue) {
    var cellValue2: DynamicValue = cellValue.cell;
    cellValue2 && cellValue2.isNode && cellValue2.isNode() ? componentInstance.selectNode(cellValue2) : cellValue2 && cellValue2.isEdge && cellValue2.isEdge() && (componentInstance.selectedNode = null, componentInstance.selectedEdge = cellValue2, componentInstance.propertiesVisible = true, __nextTick(function (this: DynamicValue) {
      return componentInstance.updateNodeActionPosition();
    }));
  });
  this.graph.on("cell:unselected", function (this: DynamicValue, cellValue?: DynamicValue) {
    var cellValue2: DynamicValue = cellValue.cell,
      selectedValue: DynamicValue = cellValue2 && componentInstance.selectedNode && cellValue2.id === componentInstance.selectedNode.id,
      selectedValue2: DynamicValue = cellValue2 && componentInstance.selectedEdge && cellValue2.id === componentInstance.selectedEdge.id;
    (selectedValue || selectedValue2) && componentInstance.clearGraphSelection(false);
  });
  this.graph.on("node:mousedown", function (this: DynamicValue, nodeValue?: DynamicValue) {
    var nodeValue2: DynamicValue = nodeValue.node;
    componentInstance.graph.resetSelection && componentInstance.graph.resetSelection(nodeValue2);
    componentInstance.selectedNode && componentInstance.selectedNode.id === nodeValue2.id || componentInstance.selectNode(nodeValue2);
  });
  this.graph.on("node:click", function (this: DynamicValue, nodeValue?: DynamicValue) {
    var nodeValue2: DynamicValue = nodeValue.node;
    componentInstance.selectedNode && componentInstance.selectedNode.id === nodeValue2.id || componentInstance.selectNode(nodeValue2);
  });
  this.graph.on("edge:click", function (this: DynamicValue, edgeValue?: DynamicValue) {
    var edgeValue2: DynamicValue = edgeValue.edge;
    componentInstance.selectedNode = null;
    componentInstance.selectedEdge = edgeValue2;
    componentInstance.propertiesVisible = true;
    __nextTick(function (this: DynamicValue) {
      return componentInstance.updateNodeActionPosition();
    });
  });
  this.graph.on("blank:click", function (this: DynamicValue) {
    return componentInstance.clearGraphSelection();
  });
  this.graph.on("node:moved", function (this: DynamicValue) {
    return componentInstance.updateNodeActionPosition();
  });
  this.graph.on("node:change:position", function (this: DynamicValue) {
    return componentInstance.updateNodeActionPosition();
  });
  this.graph.on("node:removed", function (this: DynamicValue, nodeValue?: DynamicValue) {
    var nodeValue2: DynamicValue = nodeValue.node;
    componentInstance.selectedNode && componentInstance.selectedNode.id === nodeValue2.id && componentInstance.clearGraphSelection();
  });
  this.graph.on("scale", function (this: DynamicValue) {
    return componentInstance.updateNodeActionPosition();
  });
  this.graph.on("translate", function (this: DynamicValue) {
    return componentInstance.updateNodeActionPosition();
  });
  this.graph.on("edge:connected", function (this: DynamicValue, edgeValue?: DynamicValue) {
    var edgeValue2: DynamicValue = edgeValue.edge,
      getCellByIdValue: DynamicValue = componentInstance.graph.getCellById(edgeValue2.getSourceCellId()),
      selectedValue: DynamicValue = getCellByIdValue && (getCellByIdValue.getData() || {});
    if (selectedValue && "ec" === selectedValue.componentKind) componentInstance.ensureEndpointEdgeRouter(edgeValue2);else {
      var selectedValue2: DynamicValue = selectedValue && selectedValue.relationTypes;
      componentInstance.updateEdgeLabel(edgeValue2, selectedValue2 && selectedValue2.length ? selectedValue2[0] : "Success");
    }
  });
}
export function clearGraphSelection(this: DynamicValue) {
  (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && this.graph && this.graph.cleanSelection && this.graph.cleanSelection();
  this.selectedNode = null;
  this.selectedEdge = null;
  this.nodeActionStyle = {
    "--node-action-visibility": "hidden"
  };
}
export function getGraphSelectedCell(this: DynamicValue, fieldValue?: DynamicValue) {
  if (!this.graph || !this.graph.getSelectedCells) return null;
  var getSelectedCellsValue: DynamicValue = this.graph.getSelectedCells();
  return toArray(getSelectedCellsValue).reverse().find(function (this: DynamicValue, entryItem?: DynamicValue) {
    return "node" === fieldValue ? entryItem && entryItem.isNode && entryItem.isNode() : entryItem && entryItem.isEdge && entryItem.isEdge();
  }) || null;
}
export function handleFlowKeydown(this: DynamicValue, event?: DynamicValue) {
  if (this.editorVisible && "Delete" === event.key && !(this.debugVisible || this.devicePointVisible || this.quickEditVisible || this.endpointRouterVisible)) {
    var targetValue: DynamicValue = event.target,
      selectedValue: DynamicValue = targetValue && targetValue.tagName ? targetValue.tagName.toLowerCase() : "";
    ["input", "textarea", "select"].includes(selectedValue) || targetValue && targetValue.isContentEditable || (this.getGraphSelectedCell("node") || this.selectedNode ? (event.preventDefault(), this.deleteSelected()) : (this.getGraphSelectedCell("edge") || this.selectedEdge) && (event.preventDefault(), this.deleteSelectedEdge()));
  }
}
export function resizeGraph(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  __nextTick(function (this: DynamicValue) {
    componentInstance.graph && componentInstance.$refs.graph && (componentInstance.graph.resize(componentInstance.$refs.graph.clientWidth, componentInstance.$refs.graph.clientHeight), componentInstance.updateNodeActionPosition());
  });
}
export function ports(this: DynamicValue) {
  var selectedValueItem: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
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
    items: ([] as DynamicValue[]).concat(toArray(selectedValueItem.notInput || "ec" === selectedValueItem.componentKind ? [] : [{
      id: "in",
      group: "in"
    }]), toArray(selectedValueItem.notOutput ? [] : [{
      id: "out",
      group: "out"
    }]))
  };
}
export function addCondition(this: DynamicValue) {
  var selectedValue: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 260,
    selectedValueContext: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
  return this.addNode("exprFilter", this.$t("FlowManager.conditionName"), {
    expr: "msg.value > 80"
  }, selectedValue, selectedValueContext);
}
export function addInput(this: DynamicValue) {
  var selectedValueReference: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 180,
    selectedValueSummary: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
  return this.addNode("fcxweb/deviceInput", this.$t("FlowManager.inputName"), {
    deviceUuid: "",
    dataUuids: []
  }, selectedValueReference, selectedValueSummary);
}
export function addOutput(this: DynamicValue) {
  var selectedValueDetail: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 520,
    selectedValuePayload: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
  return this.addNode("fcxweb/deviceOutput", this.$t("FlowManager.outputName"), {
    deviceUuid: "",
    dataUuid: "",
    value: "${msg.value}"
  }, selectedValueDetail, selectedValuePayload);
}
export function addNode(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue, fieldValue5?: DynamicValue, fieldValue6?: DynamicValue, relationTypesValue?: DynamicValue, fieldValue7?: DynamicValue) {
  relationTypesValue = relationTypesValue || this.components.find(function (this: DynamicValue, entryItemRecord?: DynamicValue) {
    return entryItemRecord.type === fieldValue;
  }) || {};
  fieldValue3 = this.normalizeDataPointConfiguration(fieldValue, fieldValue3);
  var resolveNodeRelationTypesValue: DynamicValue = this.resolveNodeRelationTypes(fieldValue, fieldValue3, relationTypesValue.relationTypes, relationTypesValue.relationTypeDynamics),
    nodeColorValue: DynamicValue = this.nodeColor(this.componentCategory(relationTypesValue), fieldValue);
  return this.graph.addNode({
    id: fieldValue6,
    x: fieldValue4,
    y: fieldValue5,
    width: 184,
    height: 62,
    shape: "rect",
    ports: this.ports(relationTypesValue),
    attrs: {
      body: {
        fill: nodeColorValue.fill,
        stroke: nodeColorValue.stroke,
        strokeWidth: 1.5,
        rx: 10,
        ry: 10
      },
      label: {
        text: fieldValue2,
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
      type: fieldValue,
      name: fieldValue2,
      configuration: fieldValue3,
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
      additionalInfo: fieldValue7 || {}
    }
  });
}
export function deleteSelectedEdge(this: DynamicValue) {
  var selectedValueField: DynamicValue = this.getGraphSelectedCell("edge") || this.selectedEdge;
  selectedValueField && this.graph && this.graph.getCellById(selectedValueField.id) && (this.graph.removeEdge(selectedValueField), this.clearGraphSelection());
}
export function updateEdgeLabel(this: DynamicValue, getSourceCellIdValue?: DynamicValue, fieldValueTask?: DynamicValue) {
  var selectedValuePayload: DynamicValue = this.graph && this.graph.getCellById(getSourceCellIdValue.getSourceCellId()),
    selectedValueResponse: DynamicValue = selectedValuePayload && (selectedValuePayload.getData() || {}),
    selectedValueRequest: DynamicValue = selectedValueResponse && selectedValueResponse.relationTypeLabels || {},
    selectedValueOption: DynamicValue = selectedValueResponse && "ec" === selectedValueResponse.componentKind && (selectedValueResponse.routers || []).find(function (this: DynamicValue, entryItemTask?: DynamicValue) {
      return entryItemTask && entryItemTask.id === fieldValueTask;
    }),
    selectedValueState: DynamicValue = selectedValueOption ? this.endpointRouterLabel(selectedValueOption, selectedValueResponse.type) : endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueRequest[fieldValueTask] || ({
      Success: "成功",
      Pending: "等待",
      Failure: "失败",
      Default: "默认",
      Filtered: "过滤",
      True: "真",
      False: "假",
      window_event: "窗口事件",
      stream_event: "流事件"
    } as Record<string, DynamicValue>)[fieldValueTask] || fieldValueTask, fieldValueTask);
  getSourceCellIdValue.setData(mergeRecords(mergeRecords({}, getSourceCellIdValue.getData()), {}, {
    relation: fieldValueTask
  }));
  getSourceCellIdValue.setLabels([{
    attrs: {
      label: {
        text: selectedValueState,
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
export function ensureEndpointEdgeRouter(this: DynamicValue, getSourceCellIdValue?: DynamicValue) {
  var componentInstance: DynamicValue = this,
    selectedValueBuffer: DynamicValue = this.graph && this.graph.getCellById(getSourceCellIdValue.getSourceCellId());
  if (selectedValueBuffer) {
    var selectedValueList: DynamicValue = selectedValueBuffer.getData() || {},
      selectedValueMap: DynamicValue = Array.isArray(selectedValueList.routers) ? JSON.parse(JSON.stringify(selectedValueList.routers)) : [],
      getTargetCellIdValue: DynamicValue = getSourceCellIdValue.getTargetCellId(),
      findValue: DynamicValue = selectedValueMap.find(function (this: DynamicValue, entryItemStep?: DynamicValue) {
        return entryItemStep && entryItemStep.to && componentInstance.endpointPathTargets(entryItemStep.to.path, getTargetCellIdValue);
      });
    if (!findValue) {
      var valueSet: DynamicValue = new Set(this.graph.getEdges().filter(function (this: DynamicValue, entryItemFrame?: DynamicValue) {
        return entryItemFrame !== getSourceCellIdValue && entryItemFrame.getSourceCellId() === selectedValueBuffer.id;
      }).map(function (this: DynamicValue, entryItemTab?: DynamicValue) {
        return (entryItemTab.getData() || {}).routerId;
      }).filter(Boolean));
      findValue = selectedValueMap.find(function (this: DynamicValue, entryItemEntry?: DynamicValue) {
        return entryItemEntry && entryItemEntry.id && !valueSet.has(entryItemEntry.id) && !(entryItemEntry.to && entryItemEntry.to.path);
      });
    }
    if (!findValue) {
      findValue = {
        id: "router-".concat(selectedValueBuffer.id, "-").concat(selectedValueMap.length + 1),
        params: [],
        from: {
          path: selectedValueList.routerForm && selectedValueList.routerForm.hide ? "*" : "",
          configuration: {},
          processors: []
        },
        to: {
          path: "node:".concat(getTargetCellIdValue),
          configuration: {},
          processors: []
        }
      };
      selectedValueMap.push(findValue);
    }
    getSourceCellIdValue.setData(mergeRecords(mergeRecords({}, getSourceCellIdValue.getData() || {}), {}, {
      relation: findValue.id,
      routerId: findValue.id
    }));
    selectedValueBuffer.setData(mergeRecords(mergeRecords({}, selectedValueList), {}, {
      routers: selectedValueMap
    }));
    this.selectedNode && this.selectedNode.id === selectedValueBuffer.id && __setProperty(this.nodeForm, "routers", JSON.parse(JSON.stringify(selectedValueMap)));
    this.updateEdgeLabel(getSourceCellIdValue, findValue.id);
  }
}
export function endpointPathTargets(this: DynamicValue, fieldValueFrame?: DynamicValue, fieldValueTab?: DynamicValue) {
  var stringValue: DynamicValue = String(fieldValueFrame || "");
  return stringValue === "node:".concat(fieldValueTab) || stringValue.endsWith(":".concat(fieldValueTab));
}
export function setEdgeRelation(this: DynamicValue, fieldValueEntry?: DynamicValue) {
  if (this.selectedEdge) {
    var selectedValueGroup: DynamicValue = this.graph && this.graph.getCellById(this.selectedEdge.getSourceCellId()),
      selectedValueNode: DynamicValue = selectedValueGroup && (selectedValueGroup.getData() || {});
    if (selectedValueNode && "ec" === selectedValueNode.componentKind) {
      (selectedValueNode.routers || []).find(function (this: DynamicValue, entryItemRecord?: DynamicValue) {
        return entryItemRecord && entryItemRecord.id === fieldValueEntry;
      });
      this.selectedEdge.setData(mergeRecords(mergeRecords({}, this.selectedEdge.getData()), {}, {
        relation: fieldValueEntry,
        routerId: fieldValueEntry
      }));
      this.updateEdgeLabel(this.selectedEdge, fieldValueEntry);
    } else this.updateEdgeLabel(this.selectedEdge, fieldValueEntry);
  }
}