// any-boundary: extracted FlowManager DSL serialization logic
import type { FlowDslDocument } from "./FlowTypes";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
export function buildDSL(this: any): string {
      var getNodesValue = this.graph.getNodes(),
        selectedValueSecondaryList = this.current.FlowUuid || "draft-".concat(Date.now()),
        derivedListOctonary = getNodesValue.filter(function(this: any, entryItemSecondaryRequest?: any) {
          return "ec" !== (entryItemSecondaryRequest.getData() || {}).componentKind;
        }).map(function(this: any, entryItemSecondaryOption?: any) {
          var getDataValueQuinary = entryItemSecondaryOption.getData(),
            positionValue = entryItemSecondaryOption.position();
          return {
            id: entryItemSecondaryOption.id,
            type: getDataValueQuinary.type,
            name: getDataValueQuinary.name,
            debugMode: true,
            configuration: getDataValueQuinary.configuration,
            additionalInfo: extendsHelper(extendsHelper({}, getDataValueQuinary.additionalInfo || {}), {}, {
              layoutX: positionValue.x,
              layoutY: positionValue.y
            })
          };
        }),
        valueSetSecondary = new Set(getNodesValue.filter(function(this: any, entryItemSecondaryState?: any) {
          return "ec" === (entryItemSecondaryState.getData() || {}).componentKind;
        }).map(function(this: any, entryItemSecondarySnapshot?: any) {
          return entryItemSecondarySnapshot.id;
        })),
        getEdgesValue = this.graph.getEdges(),
        derivedListNonary = getEdgesValue.filter(function(this: any, entryItemSecondaryHandle?: any) {
          return !valueSetSecondary.has(entryItemSecondaryHandle.getSourceCellId()) && !valueSetSecondary.has(entryItemSecondaryHandle.getTargetCellId());
        }).map(function(this: any, entryItemSecondaryBuffer?: any) {
          return {
            fromId: entryItemSecondaryBuffer.getSourceCellId(),
            toId: entryItemSecondaryBuffer.getTargetCellId(),
            type: (entryItemSecondaryBuffer.getData() || {}).relation || "Success"
          };
        }),
        derivedListDenary = getNodesValue.filter(function(this: any, entryItemSecondaryList?: any) {
          return valueSetSecondary.has(entryItemSecondaryList.id);
        }).map(function(this: any, entryItemSecondaryMap?: any) {
          var getDataValueSenary = entryItemSecondaryMap.getData(),
            positionValueSecondary = entryItemSecondaryMap.position(),
            derivedListAuxiliary = getEdgesValue.filter(function(this: any, entryItemSecondaryGroup?: any) {
              return entryItemSecondaryGroup.getSourceCellId() === entryItemSecondaryMap.id;
            }),
            derivedListAlternate = (getDataValueSenary.routers || []).map(function(this: any, entryItemSecondaryNode?: any) {
              return JSON.parse(JSON.stringify(entryItemSecondaryNode));
            });
          !derivedListAlternate.length && getDataValueSenary.routerForm && Array.isArray(getDataValueSenary.routerForm.defaultValue) && (derivedListAlternate = JSON.parse(JSON.stringify(getDataValueSenary.routerForm.defaultValue)));
          derivedListAlternate.length || (derivedListAlternate = [{
            id: "".concat(entryItemSecondaryMap.id, "-router"),
            params: [],
            from: {
              path: getDataValueSenary.routerForm && getDataValueSenary.routerForm.hide ? "*" : "",
              configuration: {},
              processors: []
            },
            to: {
              path: "",
              configuration: {},
              processors: []
            }
          }]);
          "endpoint/http" !== getDataValueSenary.type || Array.isArray(derivedListAlternate[0].params) && derivedListAlternate[0].params.length || (derivedListAlternate[0].params = ["POST"]);
          "endpoint/schedule" === getDataValueSenary.type && (!Array.isArray(derivedListAlternate[0].params) || derivedListAlternate[0].params.length < 2) && (derivedListAlternate[0].params = ["", ""]);
          var valueSetTertiary = new Set();
          return derivedListAuxiliary.forEach(function(this: any, entryItemSecondaryField?: any, itemIndexQuaternary?: any) {
            var selectedValueSecondaryMap = entryItemSecondaryField.getData() || {},
              selectedValueSecondaryGroup = selectedValueSecondaryMap.routerId || (derivedListAlternate.some(function(this: any, entryItemSecondaryFlag?: any) {
                return entryItemSecondaryFlag && entryItemSecondaryFlag.id === selectedValueSecondaryMap.relation;
              }) ? selectedValueSecondaryMap.relation : ""),
              selectedValueSecondaryNode = derivedListAlternate.find(function(this: any, entryItemSecondaryMessage?: any) {
                return entryItemSecondaryMessage && entryItemSecondaryMessage.id === selectedValueSecondaryGroup;
              }) || derivedListAlternate[itemIndexQuaternary] || JSON.parse(JSON.stringify(derivedListAlternate[0]));
            selectedValueSecondaryNode.id = selectedValueSecondaryNode.id || "".concat(entryItemSecondaryMap.id, "-router-").concat(itemIndexQuaternary + 1);
            selectedValueSecondaryNode.from = selectedValueSecondaryNode.from || {
              path: "",
              configuration: {},
              processors: []
            };
            selectedValueSecondaryNode.to = selectedValueSecondaryNode.to || {
              configuration: {},
              processors: []
            };
            "endpoint/mcpServer" === getDataValueSenary.type && (selectedValueSecondaryNode.params = Array.isArray(selectedValueSecondaryNode.params) ? selectedValueSecondaryNode.params : [], selectedValueSecondaryNode.params[0] || (selectedValueSecondaryNode.params[0] = selectedValueSecondaryNode.from.desc || selectedValueSecondaryNode.from.configuration && selectedValueSecondaryNode.from.configuration.description || ""), selectedValueSecondaryNode.params[1] || (selectedValueSecondaryNode.params[1] = selectedValueSecondaryNode.from.inputSchema || ""), delete selectedValueSecondaryNode.from.desc, delete selectedValueSecondaryNode.from.inputSchema);
            selectedValueSecondaryNode.to.path = "".concat(selectedValueSecondaryList, ":").concat(entryItemSecondaryField.getTargetCellId());
            var findIndexValue = derivedListAlternate.findIndex(function(this: any, entryItemSecondaryTask?: any) {
              return entryItemSecondaryTask && entryItemSecondaryTask.id === selectedValueSecondaryNode.id;
            });
            findIndexValue >= 0 ? derivedListAlternate[findIndexValue] = selectedValueSecondaryNode : derivedListAlternate.push(selectedValueSecondaryNode);
            valueSetTertiary.add(selectedValueSecondaryNode.id);
          }), derivedListAlternate = derivedListAlternate.filter(function(this: any, entryItemSecondaryStep?: any) {
            if (valueSetTertiary.has(entryItemSecondaryStep && entryItemSecondaryStep.id)) return true;
            var selectedValueSecondaryField = entryItemSecondaryStep && entryItemSecondaryStep.to && (entryItemSecondaryStep.to.path || entryItemSecondaryStep.to.to);
            return Boolean(selectedValueSecondaryField && !/^node:/.test(selectedValueSecondaryField) && !String(selectedValueSecondaryField).startsWith("".concat(selectedValueSecondaryList, ":")));
          }), {
            id: entryItemSecondaryMap.id,
            type: getDataValueSenary.type,
            name: getDataValueSenary.name,
            debugMode: true,
            configuration: getDataValueSenary.configuration,
            additionalInfo: extendsHelper(extendsHelper({}, getDataValueSenary.additionalInfo || {}), {}, {
              layoutX: positionValueSecondary.x,
              layoutY: positionValueSecondary.y
            }),
            processors: [],
            routers: derivedListAlternate
          };
        });
      return JSON.stringify({
        ruleChain: {
          id: selectedValueSecondaryList,
          name: this.current.Name,
          root: true
        },
        metadata: {
          nodes: derivedListOctonary,
          connections: derivedListNonary,
          endpoints: derivedListDenary
        }
      }, null, 2);
}
export function loadDSL(this: any, fieldValueShared?: string): void {
      var componentInstanceQueued = this;
      if (this.clearDebugPlayback(), this.graph.clearCells(), fieldValueShared) try {
        var parsedData: FlowDslDocument = JSON.parse(fieldValueShared);
        (parsedData.metadata.nodes || []).forEach(function(this: any, entryItemSecondaryFrame?: any, itemIndexQuinary?: any) {
          return componentInstanceQueued.addNode(entryItemSecondaryFrame.type, entryItemSecondaryFrame.name, entryItemSecondaryFrame.configuration || {}, null != entryItemSecondaryFrame.x ? entryItemSecondaryFrame.x : entryItemSecondaryFrame.additionalInfo && null != entryItemSecondaryFrame.additionalInfo.layoutX ? entryItemSecondaryFrame.additionalInfo.layoutX : 180 + 220 * itemIndexQuinary, null != entryItemSecondaryFrame.y ? entryItemSecondaryFrame.y : entryItemSecondaryFrame.additionalInfo && null != entryItemSecondaryFrame.additionalInfo.layoutY ? entryItemSecondaryFrame.additionalInfo.layoutY : 180, entryItemSecondaryFrame.id, null, entryItemSecondaryFrame.additionalInfo);
        });
        (parsedData.metadata.endpoints || []).forEach(function(this: any, entryItemSecondaryTab?: any, itemIndexSenary?: any) {
          return componentInstanceQueued.addNode(entryItemSecondaryTab.type, entryItemSecondaryTab.name, entryItemSecondaryTab.configuration || {}, null != entryItemSecondaryTab.x ? entryItemSecondaryTab.x : entryItemSecondaryTab.additionalInfo && null != entryItemSecondaryTab.additionalInfo.layoutX ? entryItemSecondaryTab.additionalInfo.layoutX : 80, null != entryItemSecondaryTab.y ? entryItemSecondaryTab.y : entryItemSecondaryTab.additionalInfo && null != entryItemSecondaryTab.additionalInfo.layoutY ? entryItemSecondaryTab.additionalInfo.layoutY : 120 + 90 * itemIndexSenary, entryItemSecondaryTab.id, extendsHelper(extendsHelper({}, componentInstanceQueued.components.find(function(this: any, entryItemTertiaryEntry?: any) {
            return entryItemTertiaryEntry.type === entryItemSecondaryTab.type;
          }) || {}), {}, {
            componentKind: "ec",
            routers: entryItemSecondaryTab.routers || []
          }), entryItemSecondaryTab.additionalInfo);
        });
        (parsedData.metadata.connections || []).forEach(function(this: any, entryItemTertiaryRecord?: any) {
          var selectedValueSecondaryFlag = entryItemTertiaryRecord.type || "Success",
            addEdgeValueSecondary = componentInstanceQueued.graph.addEdge({
              source: {
                cell: entryItemTertiaryRecord.fromId,
                port: "out"
              },
              target: {
                cell: entryItemTertiaryRecord.toId,
                port: "in"
              },
              data: {
                relation: selectedValueSecondaryFlag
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
          componentInstanceQueued.updateEdgeLabel(addEdgeValueSecondary, selectedValueSecondaryFlag);
        });
        (parsedData.metadata.endpoints || []).forEach(function(this: any, entryItemTertiaryValue?: any) {
          return (entryItemTertiaryValue.routers || []).forEach(function(this: any, entryItemTertiaryResult?: any) {
            var selectedValueSecondaryMessage = entryItemTertiaryResult.to && (entryItemTertiaryResult.to.path || entryItemTertiaryResult.to.to) || "",
              matchValue = selectedValueSecondaryMessage.match(/^node:(.+)$/),
              selectedValueSecondaryTask = matchValue ? matchValue[1] : selectedValueSecondaryMessage.includes(":") ? selectedValueSecondaryMessage.split(":").pop() : "";
            selectedValueSecondaryTask && componentInstanceQueued.graph.getCellById(selectedValueSecondaryTask) && componentInstanceQueued.graph.addEdge({
              source: {
                cell: entryItemTertiaryValue.id,
                port: "out"
              },
              target: {
                cell: selectedValueSecondaryTask,
                port: "in"
              },
              data: {
                relation: entryItemTertiaryResult.id || "",
                routerId: entryItemTertiaryResult.id || ""
              },
              labels: [{
                attrs: {
                  label: {
                    text: componentInstanceQueued.endpointRouterLabel(entryItemTertiaryResult, entryItemTertiaryValue.type),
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
      } catch (currentValueSecondaryRecord: any) {
        this.$message.error(this.$t("FlowManager.parseFailed"));
      }
}
