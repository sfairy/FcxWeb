import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as sm4Crypto from "@/utils/modules/Sm4Crypto";
import * as sceneDefaults from "@/utils/modules/SceneDefaults";
import * as screenSizeUtils from "@/utils/modules/ScreenSizeUtils";
import { typeOfValue } from "@/utils/common/collection";
import { toPair } from "@/utils/common/collection";
import * as sceneEnvironmentPresets from "@/utils/modules/SceneEnvironmentPresets";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
var boxRecord: Record<string, DynamicValue> = {
  box: "box",
  sphere: "sphere",
  cylinder: "cylinder",
  cone: "cone",
  torus: "torus",
  plane: "plane",
  import: "gltf",
  gltf: "gltf"
};
function resolveValueSecondary(this: DynamicValue, sceneValue?: DynamicValue) {
  if (!sceneValue || !sceneValue.scene || !Array.isArray(sceneValue.scene.objects)) return null;
  var sceneValueSecondary = sceneValue.scene,
    backgroundValue = sceneValueSecondary.background,
    derivedList = sceneValueSecondary.objects.map(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
      return resolveValue(entryItem, itemIndex);
    }).filter(Boolean),
    createDefaultSceneGridValue = sceneEnvironmentPresets.createDefaultSceneGrid();
  return formattedText(backgroundValue) && (createDefaultSceneGridValue.backgroundColor = backgroundValue, createDefaultSceneGridValue.backgroundColor2 = backgroundValue), {
    objects: derivedList,
    sceneSettings: createDefaultSceneGridValue
  };
}
function resolveValue(this: DynamicValue, recordItem?: DynamicValue, optionValue?: DynamicValue) {
  if (!recordItem || "object" !== typeOfValue(recordItem)) return null;
  var selectedValue = recordItem.id || "ai_obj_".concat(optionValue + 1),
    normalizedText = String(recordItem.type || "box").toLowerCase(),
    selectedValueSecondary = boxRecord[normalizedText] || "box",
    computedValue = isArrayResult(recordItem.position, 0),
    computedValueSecondary = toPair(computedValue, 3),
    memberValue = computedValueSecondary[0],
    memberValueSecondary = computedValueSecondary[1],
    memberValueTertiary = computedValueSecondary[2],
    computedValueTertiary = isArrayResult(recordItem.rotation, 0),
    computedValueQuaternary = toPair(computedValueTertiary, 3),
    memberValueQuaternary = computedValueQuaternary[0],
    memberValueQuinary = computedValueQuaternary[1],
    memberValueSenary = computedValueQuaternary[2],
    computedValueQuinary = isArrayResult(recordItem.scale, 1),
    computedValueSenary = toPair(computedValueQuinary, 3),
    memberValueSeptenary = computedValueSenary[0],
    memberValueOctonary = computedValueSenary[1],
    memberValueNonary = computedValueSenary[2],
    entityRecord: Record<string, DynamicValue> = {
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
function formattedText(this: DynamicValue, dataValue?: DynamicValue) {
  return "string" == typeof dataValue && /^#[0-9a-fA-F]{6}$/.test(dataValue);
}
function isArrayResult(this: DynamicValue, fieldValue?: DynamicValue, entryValue?: DynamicValue) {
  return Array.isArray(fieldValue) ? [isFiniteResult(fieldValue[0], entryValue), isFiniteResult(fieldValue[1], entryValue), isFiniteResult(fieldValue[2], entryValue)] : [entryValue, entryValue, entryValue];
}
function isFiniteResult(this: DynamicValue, itemValue?: DynamicValue, currentFieldValue?: DynamicValue) {
  var numericValue = Number(itemValue);
  return Number.isFinite(numericValue) ? numericValue : currentFieldValue;
}
export function parseScene(this: DynamicValue, fieldValueDenary?: DynamicValue) {
  try {
    return screenSizeUtils.parseAiJsonText(fieldValueDenary);
  } catch (currentFieldValueQueued: DynamicValue) {
    return null;
  }
}
export function validate2DScene(this: DynamicValue, layerValue?: DynamicValue) {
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
export function applyParsedScene(this: DynamicValue) {
  if ("2d" === this.kind) {
    var currentFieldValueReceived: DynamicValue;
    try {
      currentFieldValueReceived = screenSizeUtils.parseAiJsonText(this.rawResult);
    } catch (currentFieldValueResolved: DynamicValue) {
      return this.parsedScene = null, this.clampedCount = 0, this.droppedCount = 0, void (this.errorMsg = currentFieldValueResolved && currentFieldValueResolved.message ? currentFieldValueResolved.message : String(currentFieldValueResolved));
    }
    if (!currentFieldValueReceived || !currentFieldValueReceived.components || !Array.isArray(currentFieldValueReceived.components.cells)) return this.parsedScene = null, void (this.errorMsg = "AI 返回的内容不是有效的 2D 场景 JSON（缺少 components.cells），无法导出。原始内容见下方。");
    var selectedValueDetailed = currentFieldValueReceived.layer || {},
      widthRecord: Record<string, DynamicValue> = {
        width: Number(selectedValueDetailed.width) || 1920,
        height: Number(selectedValueDetailed.height) || 1080
      },
      calculateScreenLayerSizeValue = screenSizeUtils.calculateScreenLayerSize(currentFieldValueReceived, widthRecord),
      clampedValue = calculateScreenLayerSizeValue.clamped,
      droppedValue = calculateScreenLayerSizeValue.dropped;
    this.clampedCount = clampedValue.length;
    this.droppedCount = droppedValue.length;
    var validate2DSceneValue = this.validate2DScene(currentFieldValueReceived);
    if (validate2DSceneValue) return this.parsedScene = null, void (this.errorMsg = validate2DSceneValue);
    this.parsedScene = sceneDefaults.normalizeScene({
      layer: selectedValueDetailed,
      components: currentFieldValueReceived.components
    });
    this.errorMsg = "";
  } else this.parsedScene = null;
}
export function apply2D(this: DynamicValue) {
  var componentInstanceBackup = this;
  return runTask(getTaskRuntime().mark(function resolveValueAlternate(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorOctonary?: DynamicValue) {
      for (;;) switch (loopCursorOctonary.prev = loopCursorOctonary.next) {
        case 0:
          if (componentInstanceBackup.parsedScene) {
            loopCursorOctonary.next = 3;
            break;
          }
          return __message.error("生成结果不是有效的 2D 场景 JSON"), loopCursorOctonary.abrupt("return");
        case 3:
          return loopCursorOctonary.next = 5, componentInstanceBackup.createAndOpen2D(componentInstanceBackup.parsedScene);
        case 5:
        case "end":
          return loopCursorOctonary.stop();
      }
    }, resolveValueAlternate);
  }))();
}
export function createAndOpen2D(this: DynamicValue, layerValueSecondary?: DynamicValue) {
  var cachedComponentState = this;
  return runTask(getTaskRuntime().mark(function resolveValueBackup(this: DynamicValue) {
    var currentFieldValueSelected: DynamicValue, currentFieldValueShared: DynamicValue, currentFieldValueSource: DynamicValue, currentFieldValueStaged: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorNonary?: DynamicValue) {
      for (;;) switch (loopCursorNonary.prev = loopCursorNonary.next) {
        case 0:
          return loopCursorNonary.prev = 0, loopCursorNonary.next = 3, displayModelApi.displayModelAdd({
            name: cachedComponentState.prompt.slice(0, 30),
            DisplayType: 1
          });
        case 3:
          if (currentFieldValueSelected = loopCursorNonary.sent, currentFieldValueShared = currentFieldValueSelected && currentFieldValueSelected.data ? currentFieldValueSelected.data : currentFieldValueSelected, currentFieldValueSource = currentFieldValueShared.DisplayModelUid) {
            loopCursorNonary.next = 9;
            break;
          }
          return __message.error("创建组态失败：未返回模型ID（code=" + currentFieldValueShared.code + "）"), loopCursorNonary.abrupt("return", false);
        case 9:
          return loopCursorNonary.next = 11, cachedComponentState.fetchDefaultPageId(currentFieldValueSource);
        case 11:
          if (currentFieldValueStaged = loopCursorNonary.sent) {
            loopCursorNonary.next = 14;
            break;
          }
          return loopCursorNonary.abrupt("return", false);
        case 14:
          return loopCursorNonary.next = 16, displayModelApi.saveDisplayModelLayerData({
            muid: currentFieldValueSource,
            pageid: currentFieldValueStaged,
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
          return __message.success("已生成，正在打开编辑器"), cachedComponentState.$router.push("/DisPlayEditor/" + currentFieldValueSource), loopCursorNonary.abrupt("return", true);
        case 21:
          return loopCursorNonary.prev = 21, loopCursorNonary.t0 = loopCursorNonary.catch(0), __message.error("应用失败：" + (loopCursorNonary.t0 && loopCursorNonary.t0.message ? loopCursorNonary.t0.message : loopCursorNonary.t0)), loopCursorNonary.abrupt("return", false);
        case 25:
        case "end":
          return loopCursorNonary.stop();
      }
    }, resolveValueBackup, null, [[0, 21]]);
  }))();
}
export function export2DJson(this: DynamicValue) {
  if (this.canExport2D) {
    var graphViewRecord: Record<string, DynamicValue> = {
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
    __message.success("已导出加密 JSON 文件（SM4 加密，可被 2D 编辑器导入）");
  } else __message.error("暂无可导出的 2D 场景");
}
export function choiceImportFile(this: DynamicValue) {
  this.$refs.importFileElem.dispatchEvent(new MouseEvent("click"));
}
export function import2DJson(this: DynamicValue, event?: DynamicValue) {
  var componentInstanceCandidate = this,
    selectedValueEffective = event.target.files && event.target.files[0];
  if (selectedValueEffective) {
    var fileReaderInstance = new FileReader();
    fileReaderInstance.onload = function (this: DynamicValue, eventInfo?: DynamicValue) {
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
        __message.success("已解密并载入 2D 场景，可导出或新建组态");
      } catch (currentFieldValueTarget: DynamicValue) {
        __message.error("解密或解析失败：文件可能不是本系统导出的加密 JSON");
      }
    };
    fileReaderInstance.readAsText(selectedValueEffective);
    event.target.value = "";
  }
}
export function apply3D(this: DynamicValue) {
  var componentInstanceCombined = this;
  return runTask(getTaskRuntime().mark(function resolveValueCandidate(this: DynamicValue) {
    var currentFieldValueWorking: DynamicValue, currentFieldValueSecondaryEntry: DynamicValue, currentFieldValueSecondaryRecord: DynamicValue, currentFieldValueSecondaryValue: DynamicValue, currentFieldValueSecondaryResult: DynamicValue, currentFieldValueSecondaryItem: DynamicValue, currentFieldValueSecondaryCandidate: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorAuxiliary?: DynamicValue) {
      for (;;) switch (loopCursorAuxiliary.prev = loopCursorAuxiliary.next) {
        case 0:
          if ((currentFieldValueWorking = componentInstanceCombined.parseScene(componentInstanceCombined.rawResult)) && currentFieldValueWorking.scene) {
            loopCursorAuxiliary.next = 4;
            break;
          }
          return __message.error("生成结果不是有效的 3D 场景 JSON"), loopCursorAuxiliary.abrupt("return");
        case 4:
          if (!(currentFieldValueSecondaryEntry = componentInstanceCombined.validate3DScene(currentFieldValueWorking))) {
            loopCursorAuxiliary.next = 8;
            break;
          }
          return __message.error(currentFieldValueSecondaryEntry), loopCursorAuxiliary.abrupt("return");
        case 8:
          if ((currentFieldValueSecondaryRecord = resolveValueSecondary(currentFieldValueWorking)) && currentFieldValueSecondaryRecord.objects.length) {
            loopCursorAuxiliary.next = 12;
            break;
          }
          return __message.error("未解析到任何 3D 对象"), loopCursorAuxiliary.abrupt("return");
        case 12:
          return loopCursorAuxiliary.prev = 12, loopCursorAuxiliary.next = 15, displayModelApi.displayModelAdd({
            name: componentInstanceCombined.prompt.slice(0, 30),
            DisplayType: 2
          });
        case 15:
          if (currentFieldValueSecondaryValue = loopCursorAuxiliary.sent, currentFieldValueSecondaryResult = currentFieldValueSecondaryValue && currentFieldValueSecondaryValue.data ? currentFieldValueSecondaryValue.data : currentFieldValueSecondaryValue, currentFieldValueSecondaryItem = currentFieldValueSecondaryResult.DisplayModelUid) {
            loopCursorAuxiliary.next = 21;
            break;
          }
          return __message.error("创建组态失败：未返回模型ID（code=" + currentFieldValueSecondaryResult.code + "）"), loopCursorAuxiliary.abrupt("return");
        case 21:
          return loopCursorAuxiliary.next = 23, componentInstanceCombined.fetchDefaultPageId(currentFieldValueSecondaryItem);
        case 23:
          if (currentFieldValueSecondaryCandidate = loopCursorAuxiliary.sent) {
            loopCursorAuxiliary.next = 26;
            break;
          }
          return loopCursorAuxiliary.abrupt("return");
        case 26:
          return loopCursorAuxiliary.next = 28, displayModelApi.saveDisplayModelLayerData({
            muid: currentFieldValueSecondaryItem,
            pageid: currentFieldValueSecondaryCandidate,
            saveData: {
              layer: {
                backColor: currentFieldValueWorking.scene.background || "#0b1a2b"
              },
              components: currentFieldValueSecondaryRecord
            }
          });
        case 28:
          __message.success("已生成，正在打开 3D 编辑器");
          componentInstanceCombined.$router.push("/DisPlay3DEditor/" + currentFieldValueSecondaryItem);
          loopCursorAuxiliary.next = 35;
          break;
        case 32:
          loopCursorAuxiliary.prev = 32;
          loopCursorAuxiliary.t0 = loopCursorAuxiliary.catch(12);
          __message.error("应用失败：" + (loopCursorAuxiliary.t0 && loopCursorAuxiliary.t0.message ? loopCursorAuxiliary.t0.message : loopCursorAuxiliary.t0));
        case 35:
        case "end":
          return loopCursorAuxiliary.stop();
      }
    }, resolveValueCandidate, null, [[12, 32]]);
  }))();
}
export function validate3DScene(this: DynamicValue, sceneValueTertiary?: DynamicValue) {
  var selectedValueExtended = sceneValueTertiary && sceneValueTertiary.scene;
  if (!selectedValueExtended || !Array.isArray(selectedValueExtended.objects) || selectedValueExtended.objects.length === 0) return "3D 场景缺少 objects";
  if (selectedValueExtended.objects.length > 60) return "3D 场景对象数量不能超过 60 个";
  if (void 0 !== selectedValueExtended.background && !/^#[0-9a-fA-F]{6}$/.test(String(selectedValueExtended.background))) return "3D 场景 background 必须是六位十六进制颜色";
  for (var itemListDenary: DynamicValue[] = ["box", "cylinder", "sphere", "cone", "torus", "plane", "import"], valueSetSecondary = new Set(), numericValueCombined = 0; numericValueCombined < selectedValueExtended.objects.length; numericValueCombined += 1) {
    var selectedValueFallback = selectedValueExtended.objects[numericValueCombined] || {};
    if (!selectedValueFallback.id || valueSetSecondary.has(selectedValueFallback.id)) return "3D 场景存在重复或缺失的对象 id";
    if (valueSetSecondary.add(selectedValueFallback.id), !itemListDenary.includes(String(selectedValueFallback.type || "").toLowerCase())) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 type 无效";
    if (!Array.isArray(selectedValueFallback.position) || selectedValueFallback.position.length !== 3 || !selectedValueFallback.position.every(Number.isFinite)) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 position 无效";
    if (!Array.isArray(selectedValueFallback.rotation) || selectedValueFallback.rotation.length !== 3 || !selectedValueFallback.rotation.every(Number.isFinite)) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 rotation 无效";
    if (!Array.isArray(selectedValueFallback.scale) || selectedValueFallback.scale.length !== 3 || !selectedValueFallback.scale.every(function (this: DynamicValue, entryItemJoined?: DynamicValue) {
      return Number.isFinite(entryItemJoined) && entryItemJoined > 0;
    })) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 scale 无效";
    if (!/^#[0-9a-fA-F]{6}$/.test(String(selectedValueFallback.color || ""))) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 color 无效";
    if ("import" === String(selectedValueFallback.type).toLowerCase() && !String(selectedValueFallback.assetUrl || "").trim()) return "import 类型 3D 对象必须提供 assetUrl";
  }
  return "";
}
export function goWorkbench(this: DynamicValue) {
  this.rawResult.trim() ? this.$router.push({
    path: "/ScriptCompare",
    query: {
      script: this.rawResult,
      prompt: this.prompt
    }
  }) : __message.error("没有可运行的脚本内容");
}