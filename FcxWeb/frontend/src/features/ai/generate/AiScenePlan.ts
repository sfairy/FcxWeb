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
function resolveValue2(this: DynamicValue, sceneValue?: DynamicValue) {
  if (!sceneValue || !sceneValue.scene || !Array.isArray(sceneValue.scene.objects)) return null;
  var sceneValue2: DynamicValue = sceneValue.scene,
    backgroundValue: DynamicValue = sceneValue2.background,
    derivedList: DynamicValue = sceneValue2.objects.map(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
      return resolveValue(entryItem, itemIndex);
    }).filter(Boolean),
    createDefaultSceneGridValue: DynamicValue = sceneEnvironmentPresets.createDefaultSceneGrid();
  return formattedText(backgroundValue) && (createDefaultSceneGridValue.backgroundColor = backgroundValue, createDefaultSceneGridValue.backgroundColor2 = backgroundValue), {
    objects: derivedList,
    sceneSettings: createDefaultSceneGridValue
  };
}
function resolveValue(this: DynamicValue, recordItem?: DynamicValue, optionValue?: DynamicValue) {
  if (!recordItem || "object" !== typeOfValue(recordItem)) return null;
  var selectedValue: DynamicValue = recordItem.id || "ai_obj_".concat(optionValue + 1),
    normalizedText: DynamicValue = String(recordItem.type || "box").toLowerCase(),
    endpointMap: DynamicValue = boxRecord[normalizedText] || "box",
    computedValue: DynamicValue = isArrayResult(recordItem.position, 0),
    computedValue2: DynamicValue = toPair(computedValue, 3),
    memberValue: DynamicValue = computedValue2[0],
    memberValue2: DynamicValue = computedValue2[1],
    memberValue3: DynamicValue = computedValue2[2],
    computedValue3: DynamicValue = isArrayResult(recordItem.rotation, 0),
    computedValue4: DynamicValue = toPair(computedValue3, 3),
    memberValue4: DynamicValue = computedValue4[0],
    memberValue5: DynamicValue = computedValue4[1],
    memberValue6: DynamicValue = computedValue4[2],
    computedValue5: DynamicValue = isArrayResult(recordItem.scale, 1),
    computedValue6: DynamicValue = toPair(computedValue5, 3),
    memberValue7: DynamicValue = computedValue6[0],
    memberValue8: DynamicValue = computedValue6[1],
    memberValue9: DynamicValue = computedValue6[2],
    entityRecord: Record<string, DynamicValue> = {
      id: selectedValue,
      type: endpointMap,
      name: recordItem.name || selectedValue,
      x: memberValue,
      y: memberValue2,
      z: memberValue3,
      rx: memberValue4,
      ry: memberValue5,
      rz: memberValue6,
      sx: memberValue7,
      sy: memberValue8,
      sz: memberValue9,
      color: formattedText(recordItem.color) ? recordItem.color : recordItem.color || "#4a90d9",
      visible: true
    };
  if ("gltf" === endpointMap) {
    var selectedValue2: DynamicValue = recordItem.assetUrl || "";
    entityRecord.modelPath = selectedValue2;
    entityRecord.modelUrl = selectedValue2;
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
function isFiniteResult(this: DynamicValue, itemValue?: DynamicValue, fieldValue?: DynamicValue) {
  var numericValue: DynamicValue = Number(itemValue);
  return Number.isFinite(numericValue) ? numericValue : fieldValue;
}
export function parseScene(this: DynamicValue, fieldValue?: DynamicValue) {
  try {
    return screenSizeUtils.parseAiJsonText(fieldValue);
  } catch (fieldValue: any) {
    return null;
  }
}
export function validate2DScene(this: DynamicValue, layerValue?: DynamicValue) {
  var selectedValue: DynamicValue = layerValue && layerValue.layer ? layerValue.layer : {},
    selectedValue2: DynamicValue = Number(selectedValue.width) || 1920,
    selectedValue3: DynamicValue = Number(selectedValue.height) || 1080,
    selectedValue4: DynamicValue = layerValue && layerValue.components && Array.isArray(layerValue.components.cells) ? layerValue.components.cells : [];
  if (!Number.isFinite(selectedValue2) || !Number.isFinite(selectedValue3) || selectedValue2 <= 0 || selectedValue3 <= 0) return "AI 返回的画布尺寸无效";
  for (var numericValue: DynamicValue = 0; numericValue < selectedValue4.length; numericValue += 1) {
    var selectedValue5: DynamicValue = selectedValue4[numericValue] || {},
      numericValue2: DynamicValue = Number(selectedValue5.x),
      numericValue3: DynamicValue = Number(selectedValue5.y),
      numericValue4: DynamicValue = Number(selectedValue5.width),
      numericValue5: DynamicValue = Number(selectedValue5.height);
    if (!selectedValue5.shape || ![numericValue2, numericValue3, numericValue4, numericValue5].every(Number.isFinite) || numericValue4 <= 0 || numericValue5 <= 0) return "第 " + (numericValue + 1) + " 个组件的 shape、坐标或尺寸无效";
    if (numericValue2 < 0 || numericValue3 < 0 || numericValue2 + numericValue4 > selectedValue2 || numericValue3 + numericValue5 > selectedValue3) return "第 " + (numericValue + 1) + " 个组件超出画布边界";
  }
  return "";
}
export function applyParsedScene(this: DynamicValue) {
  if ("2d" === this.kind) {
    var fieldValue: DynamicValue;
    try {
      fieldValue = screenSizeUtils.parseAiJsonText(this.rawResult);
    } catch (fieldValue: any) {
      return this.parsedScene = null, this.clampedCount = 0, this.droppedCount = 0, void (this.errorMsg = fieldValue && fieldValue.message ? fieldValue.message : String(fieldValue));
    }
    if (!fieldValue || !fieldValue.components || !Array.isArray(fieldValue.components.cells)) return this.parsedScene = null, void (this.errorMsg = "AI 返回的内容不是有效的 2D 场景 JSON（缺少 components.cells），无法导出。原始内容见下方。");
    var selectedValue: DynamicValue = fieldValue.layer || {},
      widthRecord: Record<string, DynamicValue> = {
        width: Number(selectedValue.width) || 1920,
        height: Number(selectedValue.height) || 1080
      },
      calculateScreenLayerSizeValue: DynamicValue = screenSizeUtils.calculateScreenLayerSize(fieldValue, widthRecord),
      clampedValue: DynamicValue = calculateScreenLayerSizeValue.clamped,
      droppedValue: DynamicValue = calculateScreenLayerSizeValue.dropped;
    this.clampedCount = clampedValue.length;
    this.droppedCount = droppedValue.length;
    var validate2DSceneValue: DynamicValue = this.validate2DScene(fieldValue);
    if (validate2DSceneValue) return this.parsedScene = null, void (this.errorMsg = validate2DSceneValue);
    this.parsedScene = sceneDefaults.normalizeScene({
      layer: selectedValue,
      components: fieldValue.components
    });
    this.errorMsg = "";
  } else this.parsedScene = null;
}
export function apply2D(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (componentInstance.parsedScene) {
            loopCursor.next = 3;
            break;
          }
          return __message.error("生成结果不是有效的 2D 场景 JSON"), loopCursor.abrupt("return");
        case 3:
          return loopCursor.next = 5, componentInstance.createAndOpen2D(componentInstance.parsedScene);
        case 5:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}
export function createAndOpen2D(this: DynamicValue, layerValue?: DynamicValue) {
  var cachedComponentState: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValueSource: DynamicValue, fieldValue3: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.next = 3, displayModelApi.displayModelAdd({
            name: cachedComponentState.prompt.slice(0, 30),
            DisplayType: 1
          });
        case 3:
          if (fieldValue = loopCursor.sent, fieldValue2 = fieldValue && fieldValue.data ? fieldValue.data : fieldValue, fieldValueSource = fieldValue2.DisplayModelUid) {
            loopCursor.next = 9;
            break;
          }
          return __message.error("创建组态失败：未返回模型ID（code=" + fieldValue2.code + "）"), loopCursor.abrupt("return", false);
        case 9:
          return loopCursor.next = 11, cachedComponentState.fetchDefaultPageId(fieldValueSource);
        case 11:
          if (fieldValue3 = loopCursor.sent) {
            loopCursor.next = 14;
            break;
          }
          return loopCursor.abrupt("return", false);
        case 14:
          return loopCursor.next = 16, displayModelApi.saveDisplayModelLayerData({
            muid: fieldValueSource,
            pageid: fieldValue3,
            saveData: {
              layer: layerValue.layer || {
                width: 1920,
                height: 1080,
                backColor: "#061321"
              },
              components: layerValue.components
            }
          });
        case 16:
          return __message.success("已生成，正在打开编辑器"), cachedComponentState.$router.push("/DisPlayEditor/" + fieldValueSource), loopCursor.abrupt("return", true);
        case 21:
          return loopCursor.prev = 21, loopCursor.t0 = loopCursor.catch(0), __message.error("应用失败：" + (loopCursor.t0 && loopCursor.t0.message ? loopCursor.t0.message : loopCursor.t0)), loopCursor.abrupt("return", false);
        case 25:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 21]]);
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
      encryptSm4Value: DynamicValue = sm4Crypto.encryptSm(JSON.stringify(graphViewRecord)),
      combinedText: DynamicValue = "data:text/csv;charset=utf-8,﻿" + encodeURIComponent(encryptSm4Value),
      createElementValue: DynamicValue = document.createElement("a");
    createElementValue.href = combinedText;
    createElementValue.download = (this.prompt.slice(0, 30) || "fcxweb-2d") + ".json";
    document.body.appendChild(createElementValue);
    createElementValue.click();
    document.body.removeChild(createElementValue);
    __message.success("已导出加密 JSON 文件（SM4 加密，可被 2D 编辑器导入）");
  } else __message.error("暂无可导出的 2D 场景");
}
export function choiceImportFile(this: DynamicValue) {
  this.$refs.importFileElem.dispatchEvent(new MouseEvent("click"));
}
export function import2DJson(this: DynamicValue, event?: DynamicValue) {
  var componentInstance: DynamicValue = this,
    selectedValue: DynamicValue = event.target.files && event.target.files[0];
  if (selectedValue) {
    var fileReaderInstance: DynamicValue = new FileReader();
    fileReaderInstance.onload = function (this: DynamicValue, eventInfo?: DynamicValue) {
      try {
        var decryptSm4Value: DynamicValue = sm4Crypto.decryptSm(eventInfo.target.result),
          parsedData: DynamicValue = JSON.parse(decryptSm4Value),
          selectedValue: DynamicValue = "GraphView" in parsedData ? parsedData.GraphView : parsedData.components || parsedData,
          normalizeSceneValue: DynamicValue = sceneDefaults.normalizeScene({
            layer: parsedData.GraphElements || {},
            components: selectedValue
          });
        componentInstance.kind = "2d";
        componentInstance.parsedScene = normalizeSceneValue;
        componentInstance.rawResult = JSON.stringify(normalizeSceneValue, null, 2);
        componentInstance.errorMsg = "";
        __message.success("已解密并载入 2D 场景，可导出或新建组态");
      } catch (fieldValueTarget: any) {
        __message.error("解密或解析失败：文件可能不是本系统导出的加密 JSON");
      }
    };
    fileReaderInstance.readAsText(selectedValue);
    event.target.value = "";
  }
}
export function apply3D(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValueEntry: DynamicValue, fieldValueRecord: DynamicValue, fieldValueValue: DynamicValue, fieldValueResult: DynamicValue, fieldValueItem: DynamicValue, fieldValue2: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if ((fieldValue = componentInstance.parseScene(componentInstance.rawResult)) && fieldValue.scene) {
            loopCursor.next = 4;
            break;
          }
          return __message.error("生成结果不是有效的 3D 场景 JSON"), loopCursor.abrupt("return");
        case 4:
          if (!(fieldValueEntry = componentInstance.validate3DScene(fieldValue))) {
            loopCursor.next = 8;
            break;
          }
          return __message.error(fieldValueEntry), loopCursor.abrupt("return");
        case 8:
          if ((fieldValueRecord = resolveValue2(fieldValue)) && fieldValueRecord.objects.length) {
            loopCursor.next = 12;
            break;
          }
          return __message.error("未解析到任何 3D 对象"), loopCursor.abrupt("return");
        case 12:
          return loopCursor.prev = 12, loopCursor.next = 15, displayModelApi.displayModelAdd({
            name: componentInstance.prompt.slice(0, 30),
            DisplayType: 2
          });
        case 15:
          if (fieldValueValue = loopCursor.sent, fieldValueResult = fieldValueValue && fieldValueValue.data ? fieldValueValue.data : fieldValueValue, fieldValueItem = fieldValueResult.DisplayModelUid) {
            loopCursor.next = 21;
            break;
          }
          return __message.error("创建组态失败：未返回模型ID（code=" + fieldValueResult.code + "）"), loopCursor.abrupt("return");
        case 21:
          return loopCursor.next = 23, componentInstance.fetchDefaultPageId(fieldValueItem);
        case 23:
          if (fieldValue2 = loopCursor.sent) {
            loopCursor.next = 26;
            break;
          }
          return loopCursor.abrupt("return");
        case 26:
          return loopCursor.next = 28, displayModelApi.saveDisplayModelLayerData({
            muid: fieldValueItem,
            pageid: fieldValue2,
            saveData: {
              layer: {
                backColor: fieldValue.scene.background || "#0b1a2b"
              },
              components: fieldValueRecord
            }
          });
        case 28:
          __message.success("已生成，正在打开 3D 编辑器");
          componentInstance.$router.push("/DisPlay3DEditor/" + fieldValueItem);
          loopCursor.next = 35;
          break;
        case 32:
          loopCursor.prev = 32;
          loopCursor.t0 = loopCursor.catch(12);
          __message.error("应用失败：" + (loopCursor.t0 && loopCursor.t0.message ? loopCursor.t0.message : loopCursor.t0));
        case 35:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[12, 32]]);
  }))();
}
export function validate3DScene(this: DynamicValue, sceneValue?: DynamicValue) {
  var selectedValue: DynamicValue = sceneValue && sceneValue.scene;
  if (!selectedValue || !Array.isArray(selectedValue.objects) || selectedValue.objects.length === 0) return "3D 场景缺少 objects";
  if (selectedValue.objects.length > 60) return "3D 场景对象数量不能超过 60 个";
  if (void 0 !== selectedValue.background && !/^#[0-9a-fA-F]{6}$/.test(String(selectedValue.background))) return "3D 场景 background 必须是六位十六进制颜色";
  for (var itemList: DynamicValue = ["box", "cylinder", "sphere", "cone", "torus", "plane", "import"], valueSet: DynamicValue = new Set(), numericValue: DynamicValue = 0; numericValue < selectedValue.objects.length; numericValue += 1) {
    var selectedValue2: DynamicValue = selectedValue.objects[numericValue] || {};
    if (!selectedValue2.id || valueSet.has(selectedValue2.id)) return "3D 场景存在重复或缺失的对象 id";
    if (valueSet.add(selectedValue2.id), !itemList.includes(String(selectedValue2.type || "").toLowerCase())) return "第 " + (numericValue + 1) + " 个 3D 对象 type 无效";
    if (!Array.isArray(selectedValue2.position) || selectedValue2.position.length !== 3 || !selectedValue2.position.every(Number.isFinite)) return "第 " + (numericValue + 1) + " 个 3D 对象 position 无效";
    if (!Array.isArray(selectedValue2.rotation) || selectedValue2.rotation.length !== 3 || !selectedValue2.rotation.every(Number.isFinite)) return "第 " + (numericValue + 1) + " 个 3D 对象 rotation 无效";
    if (!Array.isArray(selectedValue2.scale) || selectedValue2.scale.length !== 3 || !selectedValue2.scale.every(function (this: DynamicValue, entryItem?: DynamicValue) {
      return Number.isFinite(entryItem) && entryItem > 0;
    })) return "第 " + (numericValue + 1) + " 个 3D 对象 scale 无效";
    if (!/^#[0-9a-fA-F]{6}$/.test(String(selectedValue2.color || ""))) return "第 " + (numericValue + 1) + " 个 3D 对象 color 无效";
    if ("import" === String(selectedValue2.type).toLowerCase() && !String(selectedValue2.assetUrl || "").trim()) return "import 类型 3D 对象必须提供 assetUrl";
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