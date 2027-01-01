// any-boundary: extracted AI scene plan generation logic
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as sm4Crypto from "@/utils/modules/Sm4Crypto";
import * as sceneDefaults from "@/utils/modules/SceneDefaults";
import * as screenSizeUtils from "@/utils/modules/ScreenSizeUtils";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import * as sceneEnvironmentPresets from "@/utils/modules/SceneEnvironmentPresets";
var boxRecord: Record<string, any> = {
  box: "box",
  sphere: "sphere",
  cylinder: "cylinder",
  cone: "cone",
  torus: "torus",
  plane: "plane",
  import: "gltf",
  gltf: "gltf"
};
function resolveValueSecondary(this: any, sceneValue?: any) {
  if (!sceneValue || !sceneValue.scene || !Array.isArray(sceneValue.scene.objects)) return null;
  var sceneValueSecondary = sceneValue.scene,
    backgroundValue = sceneValueSecondary.background,
    derivedList = sceneValueSecondary.objects.map(function(this: any, entryItem?: any, itemIndex?: any) {
      return resolveValue(entryItem, itemIndex);
    }).filter(Boolean),
    createDefaultSceneGridValue = sceneEnvironmentPresets.createDefaultSceneGrid();
  return formattedText(backgroundValue) && (createDefaultSceneGridValue.backgroundColor = backgroundValue, createDefaultSceneGridValue.backgroundColor2 = backgroundValue), {
    objects: derivedList,
    sceneSettings: createDefaultSceneGridValue
  };
}
function resolveValue(this: any, recordItem?: any, optionValue?: any) {
  if (!recordItem || "object" !== typeofValue(recordItem)) return null;
  var selectedValue = recordItem.id || "ai_obj_".concat(optionValue + 1),
    normalizedText = String(recordItem.type || "box").toLowerCase(),
    selectedValueSecondary = boxRecord[normalizedText] || "box",
    computedValue = isArrayResult(recordItem.position, 0),
    computedValueSecondary = slicedToArray(computedValue, 3),
    memberValue = computedValueSecondary[0],
    memberValueSecondary = computedValueSecondary[1],
    memberValueTertiary = computedValueSecondary[2],
    computedValueTertiary = isArrayResult(recordItem.rotation, 0),
    computedValueQuaternary = slicedToArray(computedValueTertiary, 3),
    memberValueQuaternary = computedValueQuaternary[0],
    memberValueQuinary = computedValueQuaternary[1],
    memberValueSenary = computedValueQuaternary[2],
    computedValueQuinary = isArrayResult(recordItem.scale, 1),
    computedValueSenary = slicedToArray(computedValueQuinary, 3),
    memberValueSeptenary = computedValueSenary[0],
    memberValueOctonary = computedValueSenary[1],
    memberValueNonary = computedValueSenary[2],
    entityRecord: Record<string, any> = {
      id: selectedValue,
      type: selectedValueSecondary,
      name: recordItem.name || selectedValue,
      x: memberValue,
      y: memberValueSecondary,
      z: memberValueTertiary,
      rx: memberValueQuaternary,
      ry: memberValueQuinary,
      rz: memberValueSenary,
      sx: memberValueSeptenary,
      sy: memberValueOctonary,
      sz: memberValueNonary,
      color: formattedText(recordItem.color) ? recordItem.color : recordItem.color || "#4a90d9",
      visible: true
    };
  if ("gltf" === selectedValueSecondary) {
    var selectedValueTertiary = recordItem.assetUrl || "";
    entityRecord.modelPath = selectedValueTertiary;
    entityRecord.modelUrl = selectedValueTertiary;
    entityRecord.isExternalModel = true;
    entityRecord.materialOverridden = false;
  }
  return entityRecord;
}
function formattedText(this: any, dataValue?: any) {
  return "string" == typeof dataValue && /^#[0-9a-fA-F]{6}$/.test(dataValue);
}
function isArrayResult(this: any, fieldValue?: any, entryValue?: any) {
  return Array.isArray(fieldValue) ? [isFiniteResult(fieldValue[0], entryValue), isFiniteResult(fieldValue[1], entryValue), isFiniteResult(fieldValue[2], entryValue)] : [entryValue, entryValue, entryValue];
}
function isFiniteResult(this: any, itemValue?: any, currentValue?: any) {
  var numericValue = Number(itemValue);
  return Number.isFinite(numericValue) ? numericValue : currentValue;
}
export function parseScene(this: any, fieldValueDenary?: any) {
      try {
        return screenSizeUtils.parseAiJsonText(fieldValueDenary);
      } catch (currentValueQueued: any) {
        return null;
      }
}
export function validate2DScene(this: any, layerValue?: any) {
      var selectedValueCompact = layerValue && layerValue.layer ? layerValue.layer : {},
        selectedValueComputed = Number(selectedValueCompact.width) || 1920,
        selectedValueContextual = Number(selectedValueCompact.height) || 1080,
        selectedValueCurrent = layerValue && layerValue.components && Array.isArray(layerValue.components.cells) ? layerValue.components.cells : [];
      if (!Number.isFinite(selectedValueComputed) || !Number.isFinite(selectedValueContextual) || selectedValueComputed <= 0 || selectedValueContextual <= 0) return "AI 返回的画布尺寸无效";
      for (var numericValueAlternate = 0; numericValueAlternate < selectedValueCurrent.length; numericValueAlternate += 1) {
        var selectedValueDerived = selectedValueCurrent[numericValueAlternate] || {},
          numericValueBackup = Number(selectedValueDerived.x),
          numericValueCached = Number(selectedValueDerived.y),
          numericValueCandidate = Number(selectedValueDerived.width),
          numericValueCaptured = Number(selectedValueDerived.height);
        if (!selectedValueDerived.shape || ![numericValueBackup, numericValueCached, numericValueCandidate, numericValueCaptured].every(Number.isFinite) || numericValueCandidate <= 0 || numericValueCaptured <= 0) return "第 " + (numericValueAlternate + 1) + " 个组件的 shape、坐标或尺寸无效";
        if (numericValueBackup < 0 || numericValueCached < 0 || numericValueBackup + numericValueCandidate > selectedValueComputed || numericValueCached + numericValueCaptured > selectedValueContextual) return "第 " + (numericValueAlternate + 1) + " 个组件超出画布边界";
      }
      return "";
}
export function applyParsedScene(this: any) {
      if ("2d" === this.kind) {
        var currentValueReceived: any;
        try {
          currentValueReceived = screenSizeUtils.parseAiJsonText(this.rawResult);
        } catch (currentValueResolved: any) {
          return this.parsedScene = null, this.clampedCount = 0, this.droppedCount = 0, void (this.errorMsg = currentValueResolved && currentValueResolved.message ? currentValueResolved.message : String(currentValueResolved));
        }
        if (!currentValueReceived || !currentValueReceived.components || !Array.isArray(currentValueReceived.components.cells)) return this.parsedScene = null, void (this.errorMsg = "AI 返回的内容不是有效的 2D 场景 JSON（缺少 components.cells），无法导出。原始内容见下方。");
        var selectedValueDetailed = currentValueReceived.layer || {},
          widthRecord: Record<string, any> = {
            width: Number(selectedValueDetailed.width) || 1920,
            height: Number(selectedValueDetailed.height) || 1080
          },
          calculateScreenLayerSizeValue = screenSizeUtils.calculateScreenLayerSize(currentValueReceived, widthRecord),
          clampedValue = calculateScreenLayerSizeValue.clamped,
          droppedValue = calculateScreenLayerSizeValue.dropped;
        this.clampedCount = clampedValue.length;
        this.droppedCount = droppedValue.length;
        var validate2DSceneValue = this.validate2DScene(currentValueReceived);
        if (validate2DSceneValue) return this.parsedScene = null, void (this.errorMsg = validate2DSceneValue);
        this.parsedScene = sceneDefaults.normalizeScene({
          layer: selectedValueDetailed,
          components: currentValueReceived.components
        });
        this.errorMsg = "";
      } else this.parsedScene = null;
}
export function apply2D(this: any) {
      var componentInstanceBackup = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateOctonary?: any) {
          for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
            case 0:
              if (componentInstanceBackup.parsedScene) {
                iteratorStateOctonary.next = 3;
                break;
              }
              return componentInstanceBackup.$message.error("生成结果不是有效的 2D 场景 JSON"), iteratorStateOctonary.abrupt("return");
            case 3:
              return iteratorStateOctonary.next = 5, componentInstanceBackup.createAndOpen2D(componentInstanceBackup.parsedScene);
            case 5:
            case "end":
              return iteratorStateOctonary.stop();
          }
        }, resolveValueAlternate);
      }))();
}
export function createAndOpen2D(this: any, layerValueSecondary?: any) {
      var componentInstanceCached = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup(this: any) {
        var currentValueSelected: any, currentValueShared: any, currentValueSource: any, currentValueStaged: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateNonary?: any) {
          for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
            case 0:
              return iteratorStateNonary.prev = 0, iteratorStateNonary.next = 3, displayModelApi.displayModelAdd({
                name: componentInstanceCached.prompt.slice(0, 30),
                DisplayType: 1
              });
            case 3:
              if (currentValueSelected = iteratorStateNonary.sent, currentValueShared = currentValueSelected && currentValueSelected.data ? currentValueSelected.data : currentValueSelected, currentValueSource = currentValueShared.DisplayModelUid) {
                iteratorStateNonary.next = 9;
                break;
              }
              return componentInstanceCached.$message.error("创建组态失败：未返回模型ID（code=" + currentValueShared.code + "）"), iteratorStateNonary.abrupt("return", false);
            case 9:
              return iteratorStateNonary.next = 11, componentInstanceCached.fetchDefaultPageId(currentValueSource);
            case 11:
              if (currentValueStaged = iteratorStateNonary.sent) {
                iteratorStateNonary.next = 14;
                break;
              }
              return iteratorStateNonary.abrupt("return", false);
            case 14:
              return iteratorStateNonary.next = 16, displayModelApi.saveDisplayModelLayerData({
                muid: currentValueSource,
                pageid: currentValueStaged,
                saveData: {
                  layer: layerValueSecondary.layer || {
                    width: 1920,
                    height: 1080,
                    backColor: "#061321"
                  },
                  components: layerValueSecondary.components
                }
              });
            case 16:
              return componentInstanceCached.$message.success("已生成，正在打开编辑器"), componentInstanceCached.$router.push("/DisPlayEditor/" + currentValueSource), iteratorStateNonary.abrupt("return", true);
            case 21:
              return iteratorStateNonary.prev = 21, iteratorStateNonary.t0 = iteratorStateNonary.catch(0), componentInstanceCached.$message.error("应用失败：" + (iteratorStateNonary.t0 && iteratorStateNonary.t0.message ? iteratorStateNonary.t0.message : iteratorStateNonary.t0)), iteratorStateNonary.abrupt("return", false);
            case 25:
            case "end":
              return iteratorStateNonary.stop();
          }
        }, resolveValueBackup, null, [[0, 21]]);
      }))();
}
export function export2DJson(this: any) {
      if (this.canExport2D) {
        var graphViewRecord: Record<string, any> = {
            GraphView: this.parsedScene.components,
            GraphElements: {
              height: this.parsedScene.layer.height,
              width: this.parsedScene.layer.width,
              backColor: this.parsedScene.layer.backColor,
              backgroundImage: this.parsedScene.layer.backgroundImage || ""
            }
          },
          encryptSm4Value = sm4Crypto.encryptSm(JSON.stringify(graphViewRecord)),
          combinedTextSecondary = "data:text/csv;charset=utf-8,﻿" + encodeURIComponent(encryptSm4Value),
          createElementValueSecondary = document.createElement("a");
        createElementValueSecondary.href = combinedTextSecondary;
        createElementValueSecondary.download = (this.prompt.slice(0, 30) || "ism-2d") + ".json";
        document.body.appendChild(createElementValueSecondary);
        createElementValueSecondary.click();
        document.body.removeChild(createElementValueSecondary);
        this.$message.success("已导出加密 JSON 文件（SM4 加密，可被 2D 编辑器导入）");
      } else this.$message.error("暂无可导出的 2D 场景");
}
export function choiceImportFile(this: any) {
      this.$refs.importFileElem.dispatchEvent(new MouseEvent("click"));
}
export function import2DJson(this: any, event?: any) {
      var componentInstanceCandidate = this,
        selectedValueEffective = event.target.files && event.target.files[0];
      if (selectedValueEffective) {
        var fileReaderInstance = new FileReader();
        fileReaderInstance.onload = function(this: any, eventInfo?: any) {
          try {
            var decryptSm4Value = sm4Crypto.decryptSm(eventInfo.target.result),
              parsedData = JSON.parse(decryptSm4Value),
              selectedValueExpanded = "GraphView" in parsedData ? parsedData.GraphView : parsedData.components || parsedData,
              normalizeSceneValue = sceneDefaults.normalizeScene({
                layer: parsedData.GraphElements || {},
                components: selectedValueExpanded
              });
            componentInstanceCandidate.kind = "2d";
            componentInstanceCandidate.parsedScene = normalizeSceneValue;
            componentInstanceCandidate.rawResult = JSON.stringify(normalizeSceneValue, null, 2);
            componentInstanceCandidate.errorMsg = "";
            componentInstanceCandidate.$message.success("已解密并载入 2D 场景，可导出或新建组态");
          } catch (currentValueTarget: any) {
            componentInstanceCandidate.$message.error("解密或解析失败：文件可能不是本系统导出的加密 JSON");
          }
        };
        fileReaderInstance.readAsText(selectedValueEffective);
        event.target.value = "";
      }
}
export function apply3D(this: any) {
      var componentInstanceCombined = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate(this: any) {
        var currentValueWorking: any, currentValueSecondaryEntry: any, currentValueSecondaryRecord: any, currentValueSecondaryValue: any, currentValueSecondaryResult: any, currentValueSecondaryItem: any, currentValueSecondaryCandidate: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateAuxiliary?: any) {
          for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
            case 0:
              if ((currentValueWorking = componentInstanceCombined.parseScene(componentInstanceCombined.rawResult)) && currentValueWorking.scene) {
                iteratorStateAuxiliary.next = 4;
                break;
              }
              return componentInstanceCombined.$message.error("生成结果不是有效的 3D 场景 JSON"), iteratorStateAuxiliary.abrupt("return");
            case 4:
              if (!(currentValueSecondaryEntry = componentInstanceCombined.validate3DScene(currentValueWorking))) {
                iteratorStateAuxiliary.next = 8;
                break;
              }
              return componentInstanceCombined.$message.error(currentValueSecondaryEntry), iteratorStateAuxiliary.abrupt("return");
            case 8:
              if ((currentValueSecondaryRecord = resolveValueSecondary(currentValueWorking)) && currentValueSecondaryRecord.objects.length) {
                iteratorStateAuxiliary.next = 12;
                break;
              }
              return componentInstanceCombined.$message.error("未解析到任何 3D 对象"), iteratorStateAuxiliary.abrupt("return");
            case 12:
              return iteratorStateAuxiliary.prev = 12, iteratorStateAuxiliary.next = 15, displayModelApi.displayModelAdd({
                name: componentInstanceCombined.prompt.slice(0, 30),
                DisplayType: 2
              });
            case 15:
              if (currentValueSecondaryValue = iteratorStateAuxiliary.sent, currentValueSecondaryResult = currentValueSecondaryValue && currentValueSecondaryValue.data ? currentValueSecondaryValue.data : currentValueSecondaryValue, currentValueSecondaryItem = currentValueSecondaryResult.DisplayModelUid) {
                iteratorStateAuxiliary.next = 21;
                break;
              }
              return componentInstanceCombined.$message.error("创建组态失败：未返回模型ID（code=" + currentValueSecondaryResult.code + "）"), iteratorStateAuxiliary.abrupt("return");
            case 21:
              return iteratorStateAuxiliary.next = 23, componentInstanceCombined.fetchDefaultPageId(currentValueSecondaryItem);
            case 23:
              if (currentValueSecondaryCandidate = iteratorStateAuxiliary.sent) {
                iteratorStateAuxiliary.next = 26;
                break;
              }
              return iteratorStateAuxiliary.abrupt("return");
            case 26:
              return iteratorStateAuxiliary.next = 28, displayModelApi.saveDisplayModelLayerData({
                muid: currentValueSecondaryItem,
                pageid: currentValueSecondaryCandidate,
                saveData: {
                  layer: {
                    backColor: currentValueWorking.scene.background || "#0b1a2b"
                  },
                  components: currentValueSecondaryRecord
                }
              });
            case 28:
              componentInstanceCombined.$message.success("已生成，正在打开 3D 编辑器");
              componentInstanceCombined.$router.push("/DisPlay3DEditor/" + currentValueSecondaryItem);
              iteratorStateAuxiliary.next = 35;
              break;
            case 32:
              iteratorStateAuxiliary.prev = 32;
              iteratorStateAuxiliary.t0 = iteratorStateAuxiliary.catch(12);
              componentInstanceCombined.$message.error("应用失败：" + (iteratorStateAuxiliary.t0 && iteratorStateAuxiliary.t0.message ? iteratorStateAuxiliary.t0.message : iteratorStateAuxiliary.t0));
            case 35:
            case "end":
              return iteratorStateAuxiliary.stop();
          }
        }, resolveValueCandidate, null, [[12, 32]]);
      }))();
}
export function validate3DScene(this: any, sceneValueTertiary?: any) {
      var selectedValueExtended = sceneValueTertiary && sceneValueTertiary.scene;
      if (!selectedValueExtended || !Array.isArray(selectedValueExtended.objects) || selectedValueExtended.objects.length === 0) return "3D 场景缺少 objects";
      if (selectedValueExtended.objects.length > 60) return "3D 场景对象数量不能超过 60 个";
      if (void 0 !== selectedValueExtended.background && !/^#[0-9a-fA-F]{6}$/.test(String(selectedValueExtended.background))) return "3D 场景 background 必须是六位十六进制颜色";
      for (var itemListDenary: any[] = ["box", "cylinder", "sphere", "cone", "torus", "plane", "import"], valueSetSecondary = new Set(), numericValueCombined = 0; numericValueCombined < selectedValueExtended.objects.length; numericValueCombined += 1) {
        var selectedValueFallback = selectedValueExtended.objects[numericValueCombined] || {};
        if (!selectedValueFallback.id || valueSetSecondary.has(selectedValueFallback.id)) return "3D 场景存在重复或缺失的对象 id";
        if (valueSetSecondary.add(selectedValueFallback.id), !itemListDenary.includes(String(selectedValueFallback.type || "").toLowerCase())) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 type 无效";
        if (!Array.isArray(selectedValueFallback.position) || selectedValueFallback.position.length !== 3 || !selectedValueFallback.position.every(Number.isFinite)) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 position 无效";
        if (!Array.isArray(selectedValueFallback.rotation) || selectedValueFallback.rotation.length !== 3 || !selectedValueFallback.rotation.every(Number.isFinite)) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 rotation 无效";
        if (!Array.isArray(selectedValueFallback.scale) || selectedValueFallback.scale.length !== 3 || !selectedValueFallback.scale.every(function(this: any, entryItemJoined?: any) {
          return Number.isFinite(entryItemJoined) && entryItemJoined > 0;
        })) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 scale 无效";
        if (!/^#[0-9a-fA-F]{6}$/.test(String(selectedValueFallback.color || ""))) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 color 无效";
        if ("import" === String(selectedValueFallback.type).toLowerCase() && !String(selectedValueFallback.assetUrl || "").trim()) return "import 类型 3D 对象必须提供 assetUrl";
      }
      return "";
}
export function goWorkbench(this: any) {
      this.rawResult.trim() ? this.$router.push({
        path: "/ScriptCompare",
        query: {
          script: this.rawResult,
          prompt: this.prompt
        }
      }) : this.$message.error("没有可运行的脚本内容");
}
