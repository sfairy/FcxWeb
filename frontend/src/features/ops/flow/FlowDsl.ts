import type { DynamicValue } from "@/types/dynamic";
import type { FlowDslDocument } from "./FlowTypes";
import { mergeRecords } from "@/utils/common/collection";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function buildDSL(this: DynamicValue): string {
  var getNodesValue: DynamicValue = this.graph.getNodes(),
    selectedValueList: DynamicValue = this.current.FlowUuid || "draft-".concat(Date.now()),
    derivedList: DynamicValue = getNodesValue.filter(function (this: DynamicValue, entryItemRequest?: DynamicValue) {
      return "ec" !== (entryItemRequest.getData() || {}).componentKind;
    }).map(function (this: DynamicValue, entryItemOption?: DynamicValue) {
      var getDataValue: DynamicValue = entryItemOption.getData(),
        positionValue: DynamicValue = entryItemOption.position();
      return {
        id: entryItemOption.id,
        type: getDataValue.type,
        name: getDataValue.name,
        debugMode: true,
        configuration: getDataValue.configuration,
        additionalInfo: mergeRecords(mergeRecords({}, getDataValue.additionalInfo || {}), {}, {
          layoutX: positionValue.x,
          layoutY: positionValue.y
        })
      };
    }),
    valueSet: DynamicValue = new Set(getNodesValue.filter(function (this: DynamicValue, entryItemState?: DynamicValue) {
      return "ec" === (entryItemState.getData() || {}).componentKind;
    }).map(function (this: DynamicValue, entryItem?: DynamicValue) {
      return entryItem.id;
    })),
    getEdgesValue: DynamicValue = this.graph.getEdges(),
    derivedList2: DynamicValue = getEdgesValue.filter(function (this: DynamicValue, entryItemHandle?: DynamicValue) {
      return !valueSet.has(entryItemHandle.getSourceCellId()) && !valueSet.has(entryItemHandle.getTargetCellId());
    }).map(function (this: DynamicValue, entryItemBuffer?: DynamicValue) {
      return {
        fromId: entryItemBuffer.getSourceCellId(),
        toId: entryItemBuffer.getTargetCellId(),
        type: (entryItemBuffer.getData() || {}).relation || "Success"
      };
    }),
    derivedList3: DynamicValue = getNodesValue.filter(function (this: DynamicValue, entryItemList?: DynamicValue) {
      return valueSet.has(entryItemList.id);
    }).map(function (this: DynamicValue, entryItemMap?: DynamicValue) {
      var getDataValue: DynamicValue = entryItemMap.getData(),
        positionValue: DynamicValue = entryItemMap.position(),
        derivedList: DynamicValue = getEdgesValue.filter(function (this: DynamicValue, entryItemGroup?: DynamicValue) {
          return entryItemGroup.getSourceCellId() === entryItemMap.id;
        }),
        derivedList2: DynamicValue = (getDataValue.routers || []).map(function (this: DynamicValue, entryItemNode?: DynamicValue) {
          return JSON.parse(JSON.stringify(entryItemNode));
        });
      !derivedList2.length && getDataValue.routerForm && Array.isArray(getDataValue.routerForm.defaultValue) && (derivedList2 = JSON.parse(JSON.stringify(getDataValue.routerForm.defaultValue)));
      derivedList2.length || (derivedList2 = [{
        id: "".concat(entryItemMap.id, "-router"),
        params: [],
        from: {
          path: getDataValue.routerForm && getDataValue.routerForm.hide ? "*" : "",
          configuration: {},
          processors: []
        },
        to: {
          path: "",
          configuration: {},
          processors: []
        }
      }]);
      "endpoint/http" !== getDataValue.type || Array.isArray(derivedList2[0].params) && derivedList2[0].params.length || (derivedList2[0].params = ["POST"]);
      "endpoint/schedule" === getDataValue.type && (!Array.isArray(derivedList2[0].params) || derivedList2[0].params.length < 2) && (derivedList2[0].params = ["", ""]);
      var valueSet: DynamicValue = new Set();
      return derivedList.forEach(function (this: DynamicValue, entryItemField?: DynamicValue, itemIndex?: DynamicValue) {
        var selectedValueMap: DynamicValue = entryItemField.getData() || {},
          selectedValueGroup: DynamicValue = selectedValueMap.routerId || (derivedList2.some(function (this: DynamicValue, entryItemFlag?: DynamicValue) {
            return entryItemFlag && entryItemFlag.id === selectedValueMap.relation;
          }) ? selectedValueMap.relation : ""),
          selectedValueNode: DynamicValue = derivedList2.find(function (this: DynamicValue, entryItemMessage?: DynamicValue) {
            return entryItemMessage && entryItemMessage.id === selectedValueGroup;
          }) || derivedList2[itemIndex] || JSON.parse(JSON.stringify(derivedList2[0]));
        selectedValueNode.id = selectedValueNode.id || "".concat(entryItemMap.id, "-router-").concat(itemIndex + 1);
        selectedValueNode.from = selectedValueNode.from || {
          path: "",
          configuration: {},
          processors: []
        };
        selectedValueNode.to = selectedValueNode.to || {
          configuration: {},
          processors: []
        };
        "endpoint/mcpServer" === getDataValue.type && (selectedValueNode.params = Array.isArray(selectedValueNode.params) ? selectedValueNode.params : [], selectedValueNode.params[0] || (selectedValueNode.params[0] = selectedValueNode.from.desc || selectedValueNode.from.configuration && selectedValueNode.from.configuration.description || ""), selectedValueNode.params[1] || (selectedValueNode.params[1] = selectedValueNode.from.inputSchema || ""), delete selectedValueNode.from.desc, delete selectedValueNode.from.inputSchema);
        selectedValueNode.to.path = "".concat(selectedValueList, ":").concat(entryItemField.getTargetCellId());
        var findIndexValue: DynamicValue = derivedList2.findIndex(function (this: DynamicValue, entryItemTask?: DynamicValue) {
          return entryItemTask && entryItemTask.id === selectedValueNode.id;
        });
        findIndexValue >= 0 ? derivedList2[findIndexValue] = selectedValueNode : derivedList2.push(selectedValueNode);
        valueSet.add(selectedValueNode.id);
      }), derivedList2 = derivedList2.filter(function (this: DynamicValue, entryItemStep?: DynamicValue) {
        if (valueSet.has(entryItemStep && entryItemStep.id)) return true;
        var selectedValueField: DynamicValue = entryItemStep && entryItemStep.to && (entryItemStep.to.path || entryItemStep.to.to);
        return Boolean(selectedValueField && !/^node:/.test(selectedValueField) && !String(selectedValueField).startsWith("".concat(selectedValueList, ":")));
      }), {
        id: entryItemMap.id,
        type: getDataValue.type,
        name: getDataValue.name,
        debugMode: true,
        configuration: getDataValue.configuration,
        additionalInfo: mergeRecords(mergeRecords({}, getDataValue.additionalInfo || {}), {}, {
          layoutX: positionValue.x,
          layoutY: positionValue.y
        }),
        processors: [],
        routers: derivedList2
      };
    });
  return JSON.stringify({
    ruleChain: {
      id: selectedValueList,
      name: this.current.Name,
      root: true
    },
    metadata: {
      nodes: derivedList,
      connections: derivedList2,
      endpoints: derivedList3
    }
  }, null, 2);
}
export function loadDSL(this: DynamicValue, fieldValue?: DynamicValue): void {
  var componentInstance: DynamicValue = this;
  if (this.clearDebugPlayback(), this.graph.clearCells(), fieldValue) try {
    var parsedData: FlowDslDocument = JSON.parse(fieldValue);
    (parsedData.metadata.nodes || []).forEach(function (this: DynamicValue, entryItemFrame?: DynamicValue, itemIndex?: DynamicValue) {
      return componentInstance.addNode(entryItemFrame.type, entryItemFrame.name, entryItemFrame.configuration || {}, null != entryItemFrame.x ? entryItemFrame.x : entryItemFrame.additionalInfo && null != entryItemFrame.additionalInfo.layoutX ? entryItemFrame.additionalInfo.layoutX : 180 + 220 * itemIndex, null != entryItemFrame.y ? entryItemFrame.y : entryItemFrame.additionalInfo && null != entryItemFrame.additionalInfo.layoutY ? entryItemFrame.additionalInfo.layoutY : 180, entryItemFrame.id, null, entryItemFrame.additionalInfo);
    });
    (parsedData.metadata.endpoints || []).forEach(function (this: DynamicValue, entryItemTab?: DynamicValue, itemIndex?: DynamicValue) {
      return componentInstance.addNode(entryItemTab.type, entryItemTab.name, entryItemTab.configuration || {}, null != entryItemTab.x ? entryItemTab.x : entryItemTab.additionalInfo && null != entryItemTab.additionalInfo.layoutX ? entryItemTab.additionalInfo.layoutX : 80, null != entryItemTab.y ? entryItemTab.y : entryItemTab.additionalInfo && null != entryItemTab.additionalInfo.layoutY ? entryItemTab.additionalInfo.layoutY : 120 + 90 * itemIndex, entryItemTab.id, mergeRecords(mergeRecords({}, componentInstance.components.find(function (this: DynamicValue, entryItemEntry?: DynamicValue) {
        return entryItemEntry.type === entryItemTab.type;
      }) || {}), {}, {
        componentKind: "ec",
        routers: entryItemTab.routers || []
      }), entryItemTab.additionalInfo);
    });
    (parsedData.metadata.connections || []).forEach(function (this: DynamicValue, entryItemRecord?: DynamicValue) {
      var selectedValueFlag: DynamicValue = entryItemRecord.type || "Success",
        addEdgeValue: DynamicValue = componentInstance.graph.addEdge({
          source: {
            cell: entryItemRecord.fromId,
            port: "out"
          },
          target: {
            cell: entryItemRecord.toId,
            port: "in"
          },
          data: {
            relation: selectedValueFlag
          },
          attrs: {
            line: {
              stroke: "#909090",
              strokeWidth: 2,
              targetMarker: {
                name: "block",
                width: 8,
                height: 6
              }
            }
          }
        });
      componentInstance.updateEdgeLabel(addEdgeValue, selectedValueFlag);
    });
    (parsedData.metadata.endpoints || []).forEach(function (this: DynamicValue, entryItemValue?: DynamicValue) {
      return (entryItemValue.routers || []).forEach(function (this: DynamicValue, entryItemResult?: DynamicValue) {
        var selectedValueMessage: DynamicValue = entryItemResult.to && (entryItemResult.to.path || entryItemResult.to.to) || "",
          matchValue: DynamicValue = selectedValueMessage.match(/^node:(.+)$/),
          selectedValueTask: DynamicValue = matchValue ? matchValue[1] : selectedValueMessage.includes(":") ? selectedValueMessage.split(":").pop() : "";
        selectedValueTask && componentInstance.graph.getCellById(selectedValueTask) && componentInstance.graph.addEdge({
          source: {
            cell: entryItemValue.id,
            port: "out"
          },
          target: {
            cell: selectedValueTask,
            port: "in"
          },
          data: {
            relation: entryItemResult.id || "",
            routerId: entryItemResult.id || ""
          },
          labels: [{
            attrs: {
              label: {
                text: componentInstance.endpointRouterLabel(entryItemResult, entryItemValue.type),
                fill: "#0759a5"
              },
              body: {
                fill: "#fff",
                stroke: "#0759a5",
                rx: 10,
                ry: 10
              }
            }
          }],
          attrs: {
            line: {
              stroke: "#909090",
              strokeWidth: 2,
              targetMarker: {
                name: "block",
                width: 8,
                height: 6
              }
            }
          }
        });
      });
    });
  } catch (fieldValueRecord) {
    __message.error(this.$t("FlowManager.parseFailed"));
  }
}