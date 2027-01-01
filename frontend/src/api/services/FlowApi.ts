// Recovered webpack module a069 from chunk-2d2073e8.
// Extracted shared module a069
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
import { toPair } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
import { loadFlowComponentMeta } from "@/data/flow/loader";
type FlowComponentMetaModule = Awaited<ReturnType<typeof loadFlowComponentMeta>>;
let loadedFlowComponentMeta: FlowComponentMetaModule | null = null;
function requireFlowComponentMeta(): FlowComponentMetaModule {
  if (!loadedFlowComponentMeta) throw new Error("Flow component metadata has not been loaded");
  return loadedFlowComponentMeta;
}
function entriesResult(itemValue?: Value, currentFieldValue?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
  if (!currentFieldValue || "object" !== typeOfValue(currentFieldValue) || Array.isArray(currentFieldValue)) return void 0 === currentFieldValue ? itemValue : currentFieldValue;
  var computedValueSecondary: Value = mergeRecords({}, itemValue || {});
  return Object.entries(currentFieldValue).forEach(function (entryItem?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    var computedValueTertiary: Value = toPair(entryItem, 2),
      memberValue: Value = computedValueTertiary[0],
      memberValueSecondary: Value = computedValueTertiary[1];
    computedValueSecondary[memberValue] = memberValueSecondary && "object" === typeOfValue(memberValueSecondary) && !Array.isArray(memberValueSecondary) ? entriesResult(computedValueSecondary[memberValue], memberValueSecondary) : memberValueSecondary;
  }), computedValueSecondary;
}
function resolveValue(componentValue?: Value, ..._extraArgs: Value[]) {
  var selectedValueTertiary: Value = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    computedValueQuaternary: Value = mergeRecords({}, componentValue);
  ["type", "widget", "ref", "tableColumn", "placeholder", "hide", "rows", "caseType", "refCanvasEndpoints", "showWhenRef", "strategy", "providerType", "unique"].forEach(function (entryItemSecondary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    void 0 !== selectedValueTertiary[entryItemSecondary] && (computedValueQuaternary[entryItemSecondary] = selectedValueTertiary[entryItemSecondary]);
  });
  selectedValueTertiary.label && (computedValueQuaternary.labelCn = selectedValueTertiary.label);
  selectedValueTertiary.desc && (computedValueQuaternary.descCn = selectedValueTertiary.desc);
  selectedValueTertiary.component && (computedValueQuaternary.component = entriesResult(componentValue.component, selectedValueTertiary.component));
  selectedValueTertiary.rules && (computedValueQuaternary.rules = selectedValueTertiary.rules);
  void 0 !== selectedValueTertiary.defaultValue && (computedValueQuaternary.defaultValue = selectedValueTertiary.defaultValue);
  void 0 !== selectedValueTertiary.group && (computedValueQuaternary.group = selectedValueTertiary.group);
  void 0 !== selectedValueTertiary.dependsOn && (computedValueQuaternary.dependsOn = selectedValueTertiary.dependsOn);
  void 0 !== selectedValueTertiary.disabled && (computedValueQuaternary.disabled = selectedValueTertiary.disabled);
  void 0 !== selectedValueTertiary.required && (computedValueQuaternary.required = selectedValueTertiary.required);
  !computedValueQuaternary.rules && /int/i.test(computedValueQuaternary.type || "") && (computedValueQuaternary.rules = [{
    type: "number",
    message: "必须是数值类型"
  }]);
  !computedValueQuaternary.rules && /float/i.test(computedValueQuaternary.type || "") && (computedValueQuaternary.rules = [{
    pattern: "^-?\\d+(\\.\\d+)?$",
    message: "必须是浮点类型"
  }]);
  var selectedValueQuaternary: Value = Array.isArray(selectedValueTertiary.fields) ? selectedValueTertiary.fields : null;
  if (componentValue.fields || selectedValueQuaternary) {
    var selectedValueQuinary: Value = componentValue.fields && componentValue.fields.length ? componentValue.fields : selectedValueQuaternary;
    computedValueQuaternary.fields = function (fieldValue?: Value, itemIndex?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
      return (fieldValue || []).map(function (entryItemTertiary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        return resolveValue(entryItemTertiary, itemIndex && itemIndex[entryItemTertiary.name]);
      });
    }(selectedValueQuinary, selectedValueTertiary);
  }
  return computedValueQuaternary;
}
function entriesResultSecondary(entryValue?: Value, dataValue?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
  var derivedList: Value = (entryValue || []).map(function (entryItemQuaternary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
      return resolveValue(entryItemQuaternary, dataValue && dataValue[entryItemQuaternary.name]);
    }),
    valueSetSecondary: Value = new Set(derivedList.map(function (entryItemQuinary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
      return entryItemQuinary.name;
    }));
  return Object.entries(dataValue || {}).forEach(function (entryItemSenary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    var computedValueQuinary: Value = toPair(entryItemSenary, 2),
      memberValueTertiary: Value = computedValueQuinary[0],
      memberValueQuaternary: Value = computedValueQuinary[1];
    if (!valueSetSecondary.has(memberValueTertiary)) {
      var computedValueSenary: Value = function (optionValue?: Value, recordItem?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        if (!recordItem || "object" !== typeOfValue(recordItem) || Array.isArray(recordItem) || !recordItem.component) return null;
        var entityRecord: Value = {
          name: optionValue,
          type: recordItem.type || "string",
          label: recordItem.label || optionValue,
          desc: recordItem.desc || ""
        };
        return ["defaultValue", "rules", "required", "disabled", "group", "dependsOn", "fields", "component"].forEach(function (entryItemSeptenary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
          void 0 !== recordItem[entryItemSeptenary] && (entityRecord[entryItemSeptenary] = recordItem[entryItemSeptenary]);
        }), resolveValue(entityRecord, recordItem);
      }(memberValueTertiary, memberValueQuaternary);
      computedValueSenary && derivedList.push(computedValueSenary);
    }
  }), derivedList;
}
function isArrayResult(inputValue?: Value, resultValue?: Value, ..._extraArgs: Value[]) {
  const meta = requireFlowComponentMeta();
  var selectedValueSenary: Value = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
  return (resultValue || []).map(function (entryItemOctonary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    var localValue: Value,
      currentFieldValueSecondary: Value,
      currentFieldValueTertiary: Value,
      currentFieldValueQuaternary: Value,
      selectedValueSeptenary: Value = selectedValueSenary ? "".concat(selectedValueSenary, ".").concat(entryItemOctonary.name) : entryItemOctonary.name,
      currentFieldValueQuinary: Value = (localValue = inputValue, currentFieldValueSecondary = entryItemOctonary.name, currentFieldValueQuaternary = (currentFieldValueTertiary = meta.aiToolsRecord && meta.aiToolsRecord[localValue]) && currentFieldValueTertiary[currentFieldValueSecondary], (Array.isArray(currentFieldValueQuaternary) && currentFieldValueQuaternary.length ? currentFieldValueQuaternary.map(function (entryItemNonary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        return "object" === typeOfValue(entryItemNonary) ? entryItemNonary : {
          label: entryItemNonary,
          value: entryItemNonary
        };
      }) : null) || function (cellValue?: Value, itemIndexSecondary?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        var selectedValueNonary: Value = meta.groupActionRecord[cellValue] && meta.groupActionRecord[cellValue][itemIndexSecondary];
        return Array.isArray(selectedValueNonary) && selectedValueNonary.length ? selectedValueNonary.map(function (entryItemDenary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
          return "object" === typeOfValue(entryItemDenary) ? entryItemDenary : {
            label: String(entryItemDenary),
            value: entryItemDenary
          };
        }) : null;
      }(inputValue, selectedValueSeptenary) || function (rowValue?: Value, itemIndexTertiary?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        if (!["x/opcuaRead", "x/opcuaWrite"].includes(rowValue)) return null;
        var selectedValueDenary: Value = meta.selectedValueSecondary["endpoint/opcua"] && meta.selectedValueSecondary["endpoint/opcua"][itemIndexTertiary],
          selectedValueAuxiliary: Value = selectedValueDenary && selectedValueDenary.component && selectedValueDenary.component.options;
        return Array.isArray(selectedValueAuxiliary) && selectedValueAuxiliary.length ? selectedValueAuxiliary : null;
      }(inputValue, selectedValueSeptenary)),
      selectedValueOctonary: Value = currentFieldValueQuinary ? mergeRecords(mergeRecords({}, entryItemOctonary), {}, {
        component: entriesResult(entryItemOctonary.component, {
          type: "select",
          filterable: true,
          allowCreate: meta.valueSet.has("".concat(inputValue, ".").concat(selectedValueSeptenary)),
          multiple: false,
          options: currentFieldValueQuinary
        })
      }) : entryItemOctonary;
    return Array.isArray(selectedValueOctonary.fields) && selectedValueOctonary.fields.length && (selectedValueOctonary = mergeRecords(mergeRecords({}, selectedValueOctonary), {}, {
      fields: isArrayResult(inputValue, selectedValueOctonary.fields, selectedValueSeptenary)
    })), selectedValueOctonary;
  });
}
function extendsHelperResult(payloadValue?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
  const meta = requireFlowComponentMeta();
  return (payloadValue || []).map(function (entryItemAuxiliary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    var getValue: Value = meta.valueMap.get(entryItemAuxiliary.type);
    if (!getValue) return entryItemAuxiliary;
    var currentFieldValueSenary: Value,
      currentFieldValueSeptenary: Value,
      currentFieldValueOctonary: Value,
      selectedValueAlternate: Value = getValue.componentKind || entryItemAuxiliary.componentKind,
      selectedValueBackup: Value = function (fieldValueSecondary?: Value, itemIndexQuaternary?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        return "ec" === itemIndexQuaternary ? meta.selectedValueSecondary[fieldValueSecondary] : meta.selectedValue[fieldValueSecondary];
      }(entryItemAuxiliary.type, selectedValueAlternate) || {},
      currentFieldValueNonary: Value = (currentFieldValueSenary = getValue.router || entryItemAuxiliary.routerForm, currentFieldValueSeptenary = selectedValueBackup.router, currentFieldValueOctonary = entriesResult(currentFieldValueSenary || {}, currentFieldValueSeptenary || {}), ["from", "to"].forEach(function (entryItemAlternate?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        var selectedValueCompact: Value = currentFieldValueSenary && currentFieldValueSenary[entryItemAlternate],
          selectedValueComputed: Value = currentFieldValueSeptenary && currentFieldValueSeptenary[entryItemAlternate];
        (selectedValueCompact || selectedValueComputed) && (currentFieldValueOctonary[entryItemAlternate] = currentFieldValueOctonary[entryItemAlternate] || {}, ["path", "desc", "inputSchema"].forEach(function (entryItemBackup?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
          var selectedValueContextual: Value = selectedValueCompact && selectedValueCompact[entryItemBackup],
            selectedValueCurrent: Value = selectedValueComputed && selectedValueComputed[entryItemBackup];
          if (selectedValueContextual || selectedValueCurrent) {
            var item14Value: Value = ({ path: "Path", desc: "Description", inputSchema: "Input JSON Schema" } as Record<string, Value>)[entryItemBackup];
            currentFieldValueOctonary[entryItemAlternate][entryItemBackup] = resolveValue(mergeRecords(mergeRecords({}, selectedValueContextual || {
              name: entryItemBackup,
              type: "string",
              label: item14Value,
              desc: ""
            }), {}, {
              name: selectedValueContextual && selectedValueContextual.name || entryItemBackup
            }), selectedValueCurrent || {});
          }
        }));
      }), currentFieldValueSenary && currentFieldValueSenary.params && (currentFieldValueOctonary.params = resolveValue(mergeRecords(mergeRecords({}, currentFieldValueSenary.params), {}, {
        name: currentFieldValueSenary.params.name || "params"
      }), currentFieldValueSeptenary && currentFieldValueSeptenary.params || {})), currentFieldValueOctonary);
    selectedValueBackup.router && selectedValueBackup.router.hide && (currentFieldValueNonary = entriesResult(currentFieldValueNonary, {
      hide: true
    }));
    "ec" === selectedValueAlternate && meta.aiToolsRecord && meta.aiToolsRecord.endpoints && (currentFieldValueNonary = entriesResult(currentFieldValueNonary || {}, {
      options: meta.aiToolsRecord.endpoints
    }));
    var selectedValueCached: Value = selectedValueBackup.relationTypes || getValue.relationTypes || entryItemAuxiliary.relationTypes,
      selectedValueCandidate: Value = Array.isArray(selectedValueCached) ? selectedValueCached.map(function (entryItemCached?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        return "object" === typeOfValue(entryItemCached) ? entryItemCached.value : entryItemCached;
      }).filter(Boolean) : selectedValueCached,
      selectedValueCaptured: Value = Array.isArray(selectedValueCached) ? selectedValueCached.reduce(function (accumulator?: Value, currentItem?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        return currentItem && "object" === typeOfValue(currentItem) && null != currentItem.value && null != currentItem.label && (accumulator[currentItem.value] = currentItem.label), accumulator;
      }, {}) : {},
      reduceValue: Value = Object.entries(selectedValueBackup).reduce(function (accumulatorSecondary?: Value, currentItemSecondary?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        var computedValueOctonary: Value = toPair(currentItemSecondary, 2),
          memberValueQuinary: Value = computedValueOctonary[0],
          memberValueSenary: Value = computedValueOctonary[1];
        return ["fields", "relationTypes", "label", "desc"].includes(memberValueQuinary) || memberValueSenary && "object" === typeOfValue(memberValueSenary) && !Array.isArray(memberValueSenary) && memberValueQuinary in (getValue.fields || []).reduce(function (accumulatorTertiary?: Value, currentItemTertiary?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
          return accumulatorTertiary[currentItemTertiary.name] = true, accumulatorTertiary;
        }, {}) || (accumulatorSecondary[memberValueQuinary] = memberValueSenary), accumulatorSecondary;
      }, {}),
      computedValueSeptenary: Value = isArrayResult(entryItemAuxiliary.type, entriesResultSecondary(getValue.fields, selectedValueBackup));
    if (!computedValueSeptenary.some(function (entryItemCandidate?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
      return "provider" === entryItemCandidate.name;
    }) && computedValueSeptenary.some(function (entryItemCaptured?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
      return "url" === entryItemCaptured.name;
    }) && computedValueSeptenary.some(function (entryItemCombined?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
      return "model" === entryItemCombined.name;
    })) {
      var findIndexValue: Value = computedValueSeptenary.findIndex(function (entryItemCompact?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
          return "url" === entryItemCompact.name;
        }),
        selectedValueCombined: Value = "embedding" === (selectedValueBackup.provider && selectedValueBackup.provider.providerType) ? meta.itemListQuaternary : meta.itemListTertiary;
      computedValueSeptenary.splice(findIndexValue, 0, {
        name: "provider",
        type: "string",
        label: "Provider",
        labelCn: "AI服务商",
        desc: "",
        component: {
          type: "select",
          filterable: false,
          allowCreate: false,
          multiple: false,
          clearable: true,
          options: [{
            label: "自定义",
            value: "custom"
          }].concat(toArray((selectedValueCombined || []).map(function (entryItemComputed?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
            return {
              label: entryItemComputed.label,
              value: entryItemComputed.id
            };
          })))
        }
      });
    }
    return mergeRecords(mergeRecords(mergeRecords(mergeRecords({}, entryItemAuxiliary), getValue), reduceValue), {}, {
      category: entryItemAuxiliary.category || getValue.category,
      sourceCategory: entryItemAuxiliary.sourceCategory || getValue.category,
      componentKind: selectedValueAlternate,
      labelCn: selectedValueBackup.label || entryItemAuxiliary.labelCn,
      descCn: selectedValueBackup.desc || entryItemAuxiliary.descCn,
      routerForm: currentFieldValueNonary,
      unsafe: entryItemAuxiliary.unsafe,
      relationTypes: selectedValueCandidate,
      relationTypeLabels: selectedValueCaptured,
      toolOptions: meta.aiToolsRecord && meta.aiToolsRecord["ai/tools"] && meta.aiToolsRecord["ai/tools"].tools || meta.secondaryUuidList || [],
      aiProviders: meta.itemListTertiary || [],
      aiEmbeddingProviders: meta.itemListQuaternary || [],
      fields: computedValueSeptenary
    });
  });
}
var handleAction: Value = function (_extraArg1?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
  return request.request(routes.FLOWLIST, request.httpMethods.POST);
};
async function flowComponents(_extraArg1?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
  var currentFieldValueAuxiliary: Value, currentFieldValueAlternate: Value, currentFieldValueBackup: Value, currentFieldValueCached: Value, currentFieldValueCandidate: Value, currentFieldValueCaptured: Value, currentFieldValueCombined: Value, currentFieldValueCompact: Value, currentFieldValueComputed: Value, currentFieldValueContextual: Value, currentFieldValueCurrent: Value, currentFieldValueDerived: Value;
  const currentFieldValueDenary: Value = await request.request(routes.FLOWCOMPONENTS, request.httpMethods.POST);
  loadedFlowComponentMeta = await loadFlowComponentMeta();
  return currentFieldValueAuxiliary = currentFieldValueDenary.data && Array.isArray(currentFieldValueDenary.data.data) ? currentFieldValueDenary.data.data : [], currentFieldValueAlternate = extendsHelperResult(currentFieldValueAuxiliary), currentFieldValueBackup = currentFieldValueAlternate.find(function (entryItemContextual?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return "ism/deviceOutput" === entryItemContextual.type;
  }) || {}, currentFieldValueCached = (currentFieldValueBackup.fields || [{
    name: "deviceUuid",
    type: "string",
    label: "Device UUID",
    required: true
  }, {
    name: "dataUuid",
    type: "string",
    label: "Data point UUID",
    required: true
  }]).filter(function (entryItemCurrent?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return ["deviceUuid", "dataUuid"].includes(entryItemCurrent.name);
  }).map(function (entryItemDerived?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return mergeRecords({}, entryItemDerived);
  }), currentFieldValueCandidate = currentFieldValueCached.find(function (entryItemDetailed?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return "deviceUuid" === entryItemDetailed.name;
  }) || {
    name: "deviceUuid",
    type: "string",
    label: "Device UUID",
    required: true
  }, currentFieldValueCaptured = [mergeRecords({}, currentFieldValueCandidate), {
    name: "dataUuids",
    type: "[]string",
    label: "Data point UUIDs",
    required: true
  }], currentFieldValueCombined = [{
    type: "exprFilter",
    category: "filter",
    label: "Condition",
    desc: "Evaluate a boolean expression and route to True or False",
    fields: [{
      name: "expr",
      type: "string",
      label: "Expression",
      required: true,
      rules: [{
        required: true,
        message: "This field is required"
      }],
      defaultValue: "msg.value > 80"
    }],
    relationTypes: ["True", "False", "Failure"]
  }, {
    type: "ism/deviceInput",
    label: "Device data input",
    desc: "Receive real-time data from selected ISM device data points",
    fields: currentFieldValueCaptured,
    notInput: true
  }, {
    type: "ism/realtimeAlarm",
    label: "Real-time alarm input",
    desc: "Receive real-time alarms from selected ISM device data points",
    fields: currentFieldValueCaptured,
    notInput: true
  }, {
    type: "ism/historyData",
    label: "History data",
    desc: "Query historical values for selected ISM device data points",
    fields: ([] as Value[]).concat(currentFieldValueCaptured, [{
      name: "lookbackMinutes",
      type: "int",
      label: "Lookback minutes",
      defaultValue: 60
    }, {
      name: "limit",
      type: "int",
      label: "Maximum records",
      defaultValue: 100
    }])
  }, {
    type: "ism/historyAlarm",
    label: "History alarm",
    desc: "Query historical alarms for selected ISM device data points",
    fields: ([] as Value[]).concat(currentFieldValueCaptured, [{
      name: "lookbackMinutes",
      type: "int",
      label: "Lookback minutes",
      defaultValue: 1440
    }, {
      name: "limit",
      type: "int",
      label: "Maximum records",
      defaultValue: 100
    }])
  }, {
    type: "ism/dataAggregate",
    label: "Multi-point data aggregate",
    desc: "Cache selected input values and emit a complete latest-value snapshot",
    fields: [],
    relationTypes: ["Success", "Pending", "Failure"]
  }, {
    type: "ism/deviceOutput",
    label: "Device data output",
    desc: "Write a static value or forward ${msg.value} to a selected ISM device data point",
    fields: [{
      name: "deviceUuid",
      type: "string",
      label: "Device UUID",
      required: true
    }, {
      name: "dataUuid",
      type: "string",
      label: "Data point UUID",
      required: true
    }, {
      name: "value",
      type: "string",
      label: "Write value or ${msg.value}",
      desc: "Static value or ${msg.value} / ${metadata.key}; empty forwards the message payload",
      defaultValue: "${msg.value}"
    }]
  }, {
    type: "ism/deviceBatchOutput",
    label: "Device batch output",
    desc: "Write values to multiple device data points",
    fields: [{
      name: "outputs",
      type: "array",
      label: "Output targets",
      required: true,
      component: {
        type: "table"
      },
      fields: [{
        name: "deviceUuid",
        type: "string",
        label: "Device UUID",
        required: true
      }, {
        name: "dataUuid",
        type: "string",
        label: "Data point UUID",
        required: true
      }, {
        name: "value",
        type: "string",
        label: "Value expression",
        required: true,
        defaultValue: "${msg.value}"
      }]
    }, {
      name: "continueOnError",
      type: "bool",
      label: "Continue on error",
      defaultValue: true
    }],
    relationTypes: ["Success", "PartialFailure", "Failure"]
  }, {
    type: "ism/changeFilter",
    label: "Data change filter",
    desc: "Pass meaningful changes using deadband and interval rules",
    fields: [{
      name: "absoluteDeadband",
      type: "float64",
      label: "Absolute deadband",
      defaultValue: 0
    }, {
      name: "percentDeadband",
      type: "float64",
      label: "Percent deadband",
      defaultValue: 0
    }, {
      name: "minIntervalMs",
      type: "int64",
      label: "Minimum interval (ms)",
      defaultValue: 0
    }, {
      name: "maxSilenceMs",
      type: "int64",
      label: "Maximum silence (ms)",
      defaultValue: 0
    }],
    relationTypes: ["Changed", "Unchanged", "Failure"]
  }, {
    type: "ism/windowAggregate",
    label: "Time window aggregate",
    desc: "Calculate numeric statistics over a time window",
    fields: [{
      name: "mode",
      type: "string",
      label: "Window mode",
      defaultValue: "sliding",
      component: {
        type: "select",
        options: [{
          label: "Sliding",
          value: "sliding"
        }, {
          label: "Tumbling",
          value: "tumbling"
        }]
      }
    }, {
      name: "windowSeconds",
      type: "int",
      label: "Window seconds",
      defaultValue: 60,
      required: true
    }, {
      name: "minSamples",
      type: "int",
      label: "Minimum samples",
      defaultValue: 1
    }, {
      name: "maxSamples",
      type: "int",
      label: "Maximum samples",
      defaultValue: 1000
    }],
    relationTypes: ["Ready", "Pending", "Failure"]
  }, {
    type: "ism/writeAndConfirm",
    label: "Write and confirm",
    desc: "Write a command and wait for feedback confirmation",
    fields: ([] as Value[]).concat(toArray(currentFieldValueCached), [{
      name: "value",
      type: "string",
      label: "Command value",
      defaultValue: "${msg.value}",
      required: true
    }, {
      name: "feedbackDeviceUuid",
      type: "string",
      label: "Feedback device UUID"
    }, {
      name: "feedbackDataUuid",
      type: "string",
      label: "Feedback data point UUID"
    }, {
      name: "expectedValue",
      type: "string",
      label: "Expected value"
    }, {
      name: "tolerance",
      type: "float64",
      label: "Numeric tolerance",
      defaultValue: 0
    }, {
      name: "timeoutMs",
      type: "int",
      label: "Confirmation timeout (ms)",
      defaultValue: 3000
    }, {
      name: "pollIntervalMs",
      type: "int",
      label: "Polling interval (ms)",
      defaultValue: 100
    }, {
      name: "retries",
      type: "int",
      label: "Retry count",
      defaultValue: 0
    }, {
      name: "retryDelayMs",
      type: "int",
      label: "Retry delay (ms)",
      defaultValue: 200
    }]),
    relationTypes: ["Confirmed", "Timeout", "Failure"]
  }, {
    type: "ism/deviceStatusInput",
    label: "Device status input",
    desc: "Trigger when a device status changes",
    fields: [mergeRecords({}, currentFieldValueCandidate), {
      name: "emitInitial",
      type: "bool",
      label: "Emit initial status",
      defaultValue: false
    }],
    relationTypes: ["Online", "Offline", "Inactive", "Disabled", "Failure"],
    notInput: true
  }, {
    type: "ism/staleDetector",
    label: "Data stale detector",
    desc: "Trigger when selected points stop updating or recover",
    fields: ([] as Value[]).concat(currentFieldValueCaptured, [{
      name: "timeoutSeconds",
      type: "int",
      label: "Stale timeout (seconds)",
      defaultValue: 60,
      required: true
    }]),
    relationTypes: ["Stale", "Recovered", "Failure"],
    notInput: true
  }, {
    type: "ism/derivedDataOutput",
    label: "Derived data output",
    desc: "Write a calculated value to a device data point",
    fields: ([] as Value[]).concat(toArray(currentFieldValueCached), [{
      name: "value",
      type: "string",
      label: "Derived value",
      defaultValue: "${msg.value}",
      required: true
    }])
  }, {
    type: "ism/dataQuality",
    label: "Data quality",
    desc: "Classify values by type, range, freshness and rate",
    fields: [{
      name: "allowNull",
      type: "bool",
      label: "Allow null",
      defaultValue: false
    }, {
      name: "requireNumeric",
      type: "bool",
      label: "Require numeric value",
      defaultValue: false
    }, {
      name: "min",
      type: "string",
      label: "Minimum value"
    }, {
      name: "max",
      type: "string",
      label: "Maximum value"
    }, {
      name: "maxAgeSeconds",
      type: "int",
      label: "Maximum data age (seconds)",
      defaultValue: 0
    }, {
      name: "maxRatePerSecond",
      type: "float64",
      label: "Maximum rate per second",
      defaultValue: 0
    }],
    relationTypes: ["Good", "Bad", "Uncertain", "Failure"]
  }, {
    type: "ism/alarmAction",
    label: "Alarm action",
    desc: "Clear, shield or unshield an alarm data point",
    fields: ([] as Value[]).concat(toArray(currentFieldValueCached), [{
      name: "action",
      type: "string",
      label: "Action",
      defaultValue: "clear",
      component: {
        type: "select",
        options: [{
          label: "Clear",
          value: "clear"
        }, {
          label: "Shield",
          value: "shield"
        }, {
          label: "Unshield",
          value: "unshield"
        }]
      }
    }]),
    relationTypes: ["Success", "NotFound", "Failure"]
  }, {
    type: "ism/historyStats",
    label: "History statistics",
    desc: "Calculate numeric statistics from history data",
    fields: ([] as Value[]).concat(currentFieldValueCaptured, [{
      name: "lookbackMinutes",
      type: "int",
      label: "Lookback minutes",
      defaultValue: 60
    }, {
      name: "limit",
      type: "int",
      label: "Maximum records",
      defaultValue: 1000
    }]),
    relationTypes: ["Success", "Empty", "Failure"]
  }], currentFieldValueCompact = new Set(["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"]), currentFieldValueComputed = new Set(["ism/deviceInput", "ism/realtimeAlarm", "ism/deviceStatusInput", "ism/staleDetector"]), currentFieldValueContextual = new Set(["ism/deviceOutput", "ism/derivedDataOutput", "ism/writeAndConfirm"]), currentFieldValueCurrent = currentFieldValueAlternate.map(function (entryItemEffective?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    if (!currentFieldValueCompact.has(entryItemEffective.type)) {
      var selectedValueDerived: Value = currentFieldValueComputed.has(entryItemEffective.type) ? mergeRecords(mergeRecords({}, entryItemEffective), {}, {
        notInput: true
      }) : entryItemEffective;
      return currentFieldValueContextual.has(entryItemEffective.type) ? mergeRecords(mergeRecords({}, selectedValueDerived), {}, {
        fields: (selectedValueDerived.fields || []).map(function (entryItemExpanded?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
          return "value" === entryItemExpanded.name ? mergeRecords(mergeRecords({}, entryItemExpanded), {}, {
            defaultValue: "${msg.value}",
            desc: entryItemExpanded.desc || "Static value or ${msg.value} / ${metadata.key}; empty forwards the message payload"
          }) : entryItemExpanded;
        })
      }) : selectedValueDerived;
    }
    var derivedListSecondary: Value = (entryItemEffective.fields || []).filter(function (entryItemExtended?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
      return !["deviceUuid", "dataUuid", "dataUuids"].includes(entryItemExtended.name);
    });
    return mergeRecords(mergeRecords({}, entryItemEffective), {}, {
      notInput: currentFieldValueComputed.has(entryItemEffective.type) || entryItemEffective.notInput,
      fields: ([] as Value[]).concat(toArray(currentFieldValueCaptured.map(function (entryItemFallback?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        return mergeRecords({}, entryItemFallback);
      })), toArray(derivedListSecondary))
    });
  }), currentFieldValueDerived = currentFieldValueCombined.filter(function (entryItemFiltered?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return !currentFieldValueCurrent.some(function (entryItemGrouped?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
      return entryItemGrouped.type === entryItemFiltered.type;
    });
  }).map(function (entryItemHandled?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return mergeRecords(mergeRecords(mergeRecords({}, currentFieldValueBackup), entryItemHandled), {}, {
      category: entryItemHandled.category || "ism",
      sourceCategory: entryItemHandled.category || "ism",
      componentKind: "nc",
      unsafe: false
    });
  }), currentFieldValueDenary.data.data = ([] as Value[]).concat(toArray(currentFieldValueCurrent), toArray(currentFieldValueDerived)), currentFieldValueDenary;
}

var handleActionSecondary: Value = function (fieldValueTertiary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return request.request(routes.FLOWGET, request.httpMethods.POST, {
      FlowUuid: fieldValueTertiary
    });
  },
  handleActionTertiary: Value = function (fieldValueQuaternary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return request.request(routes.FLOWSAVE, request.httpMethods.POST, fieldValueQuaternary);
  },
  handleActionQuaternary: Value = function (fieldValueQuinary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return request.request(routes.FLOWDELETE, request.httpMethods.POST, {
      FlowUuid: fieldValueQuinary
    });
  },
  handleActionQuinary: Value = function (fieldValueSenary?: Value, fieldValueSeptenary?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return request.request(routes.FLOWVALIDATE, request.httpMethods.POST, {
      FlowUuid: fieldValueSenary,
      Definition: fieldValueSeptenary
    });
  },
  handleActionSenary: Value = function (fieldValueOctonary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return request.request(routes.FLOWPUBLISH, request.httpMethods.POST, {
      FlowUuid: fieldValueOctonary
    });
  },
  handleActionSeptenary: Value = function (fieldValueNonary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return request.request(routes.FLOWDISABLE, request.httpMethods.POST, {
      FlowUuid: fieldValueNonary
    });
  },
  handleActionOctonary: Value = function (fieldValueDenary?: Value, fieldValueAuxiliary?: Value, ..._extraArgs: Value[]) {
    var selectedValueDetailed: Value = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
      selectedValueEffective: Value = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
    return request.request(routes.FLOWTRIGGER, request.httpMethods.POST, {
      FlowUuid: fieldValueDenary,
      Input: fieldValueAuxiliary,
      Definition: selectedValueDetailed,
      Inputs: selectedValueEffective
    });
  };
export { handleAction as flowList };
export { flowComponents };
export { handleActionSecondary as flowGet };
export { handleActionTertiary as flowSave };
export { handleActionQuaternary as flowDelete };
export { handleActionQuinary as flowValidate };
export { handleActionSenary as flowPublish };
export { handleActionSeptenary as flowDisable };
export { handleActionOctonary as flowTrigger };