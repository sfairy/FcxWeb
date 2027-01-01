// any-boundary: extracted FlowManager graph interaction logic
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as entryValueSecondary from "@antv/x6";
import * as endpointI18nMessages from "@/utils/modules/EndpointI18nMessages";
export function initGraph(this: any) {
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
          createEdge: function(this: any) {
            return new (entryValueSecondary as any).Selection.Edge({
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
      this.graph.on("cell:selected", function(this: any, cellValue?: any) {
        var cellValueSecondary = cellValue.cell;
        cellValueSecondary && cellValueSecondary.isNode && cellValueSecondary.isNode() ? componentInstanceBackup.selectNode(cellValueSecondary) : cellValueSecondary && cellValueSecondary.isEdge && cellValueSecondary.isEdge() && (componentInstanceBackup.selectedNode = null, componentInstanceBackup.selectedEdge = cellValueSecondary, componentInstanceBackup.propertiesVisible = true, componentInstanceBackup.$nextTick(function(this: any) {
          return componentInstanceBackup.updateNodeActionPosition();
        }));
      });
      this.graph.on("cell:unselected", function(this: any, cellValueTertiary?: any) {
        var cellValueQuaternary = cellValueTertiary.cell,
          selectedValueGrouped = cellValueQuaternary && componentInstanceBackup.selectedNode && cellValueQuaternary.id === componentInstanceBackup.selectedNode.id,
          selectedValueHandled = cellValueQuaternary && componentInstanceBackup.selectedEdge && cellValueQuaternary.id === componentInstanceBackup.selectedEdge.id;
        (selectedValueGrouped || selectedValueHandled) && componentInstanceBackup.clearGraphSelection(false);
      });
      this.graph.on("node:mousedown", function(this: any, nodeValue?: any) {
        var nodeValueSecondary = nodeValue.node;
        componentInstanceBackup.graph.resetSelection && componentInstanceBackup.graph.resetSelection(nodeValueSecondary);
        componentInstanceBackup.selectedNode && componentInstanceBackup.selectedNode.id === nodeValueSecondary.id || componentInstanceBackup.selectNode(nodeValueSecondary);
      });
      this.graph.on("node:click", function(this: any, nodeValueTertiary?: any) {
        var nodeValueQuaternary = nodeValueTertiary.node;
        componentInstanceBackup.selectedNode && componentInstanceBackup.selectedNode.id === nodeValueQuaternary.id || componentInstanceBackup.selectNode(nodeValueQuaternary);
      });
      this.graph.on("edge:click", function(this: any, edgeValue?: any) {
        var edgeValueSecondary = edgeValue.edge;
        componentInstanceBackup.selectedNode = null;
        componentInstanceBackup.selectedEdge = edgeValueSecondary;
        componentInstanceBackup.propertiesVisible = true;
        componentInstanceBackup.$nextTick(function(this: any) {
          return componentInstanceBackup.updateNodeActionPosition();
        });
      });
      this.graph.on("blank:click", function(this: any) {
        return componentInstanceBackup.clearGraphSelection();
      });
      this.graph.on("node:moved", function(this: any) {
        return componentInstanceBackup.updateNodeActionPosition();
      });
      this.graph.on("node:change:position", function(this: any) {
        return componentInstanceBackup.updateNodeActionPosition();
      });
      this.graph.on("node:removed", function(this: any, nodeValueQuinary?: any) {
        var nodeValueSenary = nodeValueQuinary.node;
        componentInstanceBackup.selectedNode && componentInstanceBackup.selectedNode.id === nodeValueSenary.id && componentInstanceBackup.clearGraphSelection();
      });
      this.graph.on("scale", function(this: any) {
        return componentInstanceBackup.updateNodeActionPosition();
      });
      this.graph.on("translate", function(this: any) {
        return componentInstanceBackup.updateNodeActionPosition();
      });
      this.graph.on("edge:connected", function(this: any, edgeValueTertiary?: any) {
        var edgeValueQuaternary = edgeValueTertiary.edge,
          getCellByIdValueTertiary = componentInstanceBackup.graph.getCellById(edgeValueQuaternary.getSourceCellId()),
          selectedValueIncoming = getCellByIdValueTertiary && (getCellByIdValueTertiary.getData() || {});
        if (selectedValueIncoming && "ec" === selectedValueIncoming.componentKind) componentInstanceBackup.ensureEndpointEdgeRouter(edgeValueQuaternary);else {
          var selectedValueIndexed = selectedValueIncoming && selectedValueIncoming.relationTypes;
          componentInstanceBackup.updateEdgeLabel(edgeValueQuaternary, selectedValueIndexed && selectedValueIndexed.length ? selectedValueIndexed[0] : "Success");
        }
      });
}
export function clearGraphSelection(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && this.graph && this.graph.cleanSelection && this.graph.cleanSelection();
      this.selectedNode = null;
      this.selectedEdge = null;
      this.nodeActionStyle = {
        visibility: "hidden"
      };
}
export function getGraphSelectedCell(this: any, fieldValueNonary?: any) {
      if (!this.graph || !this.graph.getSelectedCells) return null;
      var getSelectedCellsValue = this.graph.getSelectedCells();
      return toConsumableArray(getSelectedCellsValue).reverse().find(function(this: any, entryItemComputed?: any) {
        return "node" === fieldValueNonary ? entryItemComputed && entryItemComputed.isNode && entryItemComputed.isNode() : entryItemComputed && entryItemComputed.isEdge && entryItemComputed.isEdge();
      }) || null;
}
export function handleFlowKeydown(this: any, eventTertiary?: any) {
      if (this.editorVisible && "Delete" === eventTertiary.key && !(this.debugVisible || this.devicePointVisible || this.quickEditVisible || this.endpointRouterVisible)) {
        var targetValue = eventTertiary.target,
          selectedValueFiltered = targetValue && targetValue.tagName ? targetValue.tagName.toLowerCase() : "";
        ["input", "textarea", "select"].includes(selectedValueFiltered) || targetValue && targetValue.isContentEditable || (this.getGraphSelectedCell("node") || this.selectedNode ? (eventTertiary.preventDefault(), this.deleteSelected()) : (this.getGraphSelectedCell("edge") || this.selectedEdge) && (eventTertiary.preventDefault(), this.deleteSelectedEdge()));
      }
}
export function resizeGraph(this: any) {
      var componentInstanceCombined = this;
      this.$nextTick(function(this: any) {
        componentInstanceCombined.graph && componentInstanceCombined.$refs.graph && (componentInstanceCombined.graph.resize(componentInstanceCombined.$refs.graph.clientWidth, componentInstanceCombined.$refs.graph.clientHeight), componentInstanceCombined.updateNodeActionPosition());
      });
}
export function ports(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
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
        items: ([] as any[]).concat(toConsumableArray(selectedValueSecondaryItem.notInput || "ec" === selectedValueSecondaryItem.componentKind ? [] : [{
          id: "in",
          group: "in"
        }]), toConsumableArray(selectedValueSecondaryItem.notOutput ? [] : [{
          id: "out",
          group: "out"
        }]))
      };
}
export function addCondition(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueSecondaryCandidate = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 260,
        selectedValueSecondaryContext = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
      return this.addNode("exprFilter", this.$t("FlowManager.conditionName"), {
        expr: "msg.value > 80"
      }, selectedValueSecondaryCandidate, selectedValueSecondaryContext);
}
export function addInput(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueSecondaryReference = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 180,
        selectedValueSecondarySummary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
      return this.addNode("ism/deviceInput", this.$t("FlowManager.inputName"), {
        deviceUuid: "",
        dataUuids: []
      }, selectedValueSecondaryReference, selectedValueSecondarySummary);
}
export function addOutput(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueSecondaryDetail = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 520,
        selectedValueSecondaryPayload = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
      return this.addNode("ism/deviceOutput", this.$t("FlowManager.outputName"), {
        deviceUuid: "",
        dataUuid: "",
        value: "${msg.value}"
      }, selectedValueSecondaryDetail, selectedValueSecondaryPayload);
}
export function addNode(this: any, fieldValueHandled?: any, fieldValueIncoming?: any, fieldValueIndexed?: any, fieldValueJoined?: any, fieldValueKeyed?: any, fieldValueLinked?: any, relationTypesValue?: any, fieldValueLocal?: any) {
      relationTypesValue = relationTypesValue || this.components.find(function(this: any, entryItemSecondaryRecord?: any) {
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
export function deleteSelectedEdge(this: any) {
      var selectedValueQuaternaryField = this.getGraphSelectedCell("edge") || this.selectedEdge;
      selectedValueQuaternaryField && this.graph && this.graph.getCellById(selectedValueQuaternaryField.id) && (this.graph.removeEdge(selectedValueQuaternaryField), this.clearGraphSelection());
}
export function updateEdgeLabel(this: any, getSourceCellIdValue?: any, fieldValueSecondaryTask?: any) {
      var selectedValueQuaternaryPayload = this.graph && this.graph.getCellById(getSourceCellIdValue.getSourceCellId()),
        selectedValueQuaternaryResponse = selectedValueQuaternaryPayload && (selectedValueQuaternaryPayload.getData() || {}),
        selectedValueQuaternaryRequest = selectedValueQuaternaryResponse && selectedValueQuaternaryResponse.relationTypeLabels || {},
        selectedValueQuaternaryOption = selectedValueQuaternaryResponse && "ec" === selectedValueQuaternaryResponse.componentKind && (selectedValueQuaternaryResponse.routers || []).find(function(this: any, entryItemTertiaryTask?: any) {
          return entryItemTertiaryTask && entryItemTertiaryTask.id === fieldValueSecondaryTask;
        }),
        selectedValueQuaternaryState = selectedValueQuaternaryOption ? this.endpointRouterLabel(selectedValueQuaternaryOption, selectedValueQuaternaryResponse.type) : endpointI18nMessages.localizeEndpointText(this.$i18n.locale, selectedValueQuaternaryRequest[fieldValueSecondaryTask] || ({
          Success: "成功",
          Pending: "等待",
          Failure: "失败",
          Default: "默认",
          Filtered: "过滤",
          True: "真",
          False: "假",
          window_event: "窗口事件",
          stream_event: "流事件"
        } as Record<string, any>)[fieldValueSecondaryTask] || fieldValueSecondaryTask, fieldValueSecondaryTask);
      getSourceCellIdValue.setData(extendsHelper(extendsHelper({}, getSourceCellIdValue.getData()), {}, {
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
export function ensureEndpointEdgeRouter(this: any, getSourceCellIdValueSecondary?: any) {
      var componentInstanceWorking = this,
        selectedValueQuaternaryBuffer = this.graph && this.graph.getCellById(getSourceCellIdValueSecondary.getSourceCellId());
      if (selectedValueQuaternaryBuffer) {
        var selectedValueQuaternaryList = selectedValueQuaternaryBuffer.getData() || {},
          selectedValueQuaternaryMap = Array.isArray(selectedValueQuaternaryList.routers) ? JSON.parse(JSON.stringify(selectedValueQuaternaryList.routers)) : [],
          getTargetCellIdValue = getSourceCellIdValueSecondary.getTargetCellId(),
          findValueOctonary = selectedValueQuaternaryMap.find(function(this: any, entryItemTertiaryStep?: any) {
            return entryItemTertiaryStep && entryItemTertiaryStep.to && componentInstanceWorking.endpointPathTargets(entryItemTertiaryStep.to.path, getTargetCellIdValue);
          });
        if (!findValueOctonary) {
          var valueSetQuinary = new Set(this.graph.getEdges().filter(function(this: any, entryItemTertiaryFrame?: any) {
            return entryItemTertiaryFrame !== getSourceCellIdValueSecondary && entryItemTertiaryFrame.getSourceCellId() === selectedValueQuaternaryBuffer.id;
          }).map(function(this: any, entryItemTertiaryTab?: any) {
            return (entryItemTertiaryTab.getData() || {}).routerId;
          }).filter(Boolean));
          findValueOctonary = selectedValueQuaternaryMap.find(function(this: any, entryItemQuaternaryEntry?: any) {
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
        getSourceCellIdValueSecondary.setData(extendsHelper(extendsHelper({}, getSourceCellIdValueSecondary.getData() || {}), {}, {
          relation: findValueOctonary.id,
          routerId: findValueOctonary.id
        }));
        selectedValueQuaternaryBuffer.setData(extendsHelper(extendsHelper({}, selectedValueQuaternaryList), {}, {
          routers: selectedValueQuaternaryMap
        }));
        this.selectedNode && this.selectedNode.id === selectedValueQuaternaryBuffer.id && this.$set(this.nodeForm, "routers", JSON.parse(JSON.stringify(selectedValueQuaternaryMap)));
        this.updateEdgeLabel(getSourceCellIdValueSecondary, findValueOctonary.id);
      }
}
export function endpointPathTargets(this: any, fieldValueSecondaryFrame?: any, fieldValueSecondaryTab?: any) {
      var stringValue = String(fieldValueSecondaryFrame || "");
      return stringValue === "node:".concat(fieldValueSecondaryTab) || stringValue.endsWith(":".concat(fieldValueSecondaryTab));
}
export function setEdgeRelation(this: any, fieldValueTertiaryEntry?: any) {
      if (this.selectedEdge) {
        var selectedValueQuaternaryGroup = this.graph && this.graph.getCellById(this.selectedEdge.getSourceCellId()),
          selectedValueQuaternaryNode = selectedValueQuaternaryGroup && (selectedValueQuaternaryGroup.getData() || {});
        if (selectedValueQuaternaryNode && "ec" === selectedValueQuaternaryNode.componentKind) {
          (selectedValueQuaternaryNode.routers || []).find(function(this: any, entryItemQuaternaryRecord?: any) {
            return entryItemQuaternaryRecord && entryItemQuaternaryRecord.id === fieldValueTertiaryEntry;
          });
          this.selectedEdge.setData(extendsHelper(extendsHelper({}, this.selectedEdge.getData()), {}, {
            relation: fieldValueTertiaryEntry,
            routerId: fieldValueTertiaryEntry
          }));
          this.updateEdgeLabel(this.selectedEdge, fieldValueTertiaryEntry);
        } else this.updateEdgeLabel(this.selectedEdge, fieldValueTertiaryEntry);
      }
}
