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
function entriesResult(itemValue?: Value, fieldValue?: DynamicValue) {
  if (!fieldValue || "object" !== typeOfValue(fieldValue) || Array.isArray(fieldValue)) return void 0 === fieldValue ? itemValue : fieldValue;
  var computedValue: DynamicValue = mergeRecords({}, itemValue || {});
  return Object.entries(fieldValue).forEach(function (entryItem?: Value) {
    var computedValue: DynamicValue = toPair(entryItem, 2),
      memberValue: Value = computedValue[0],
      memberValue2: DynamicValue = computedValue[1];
    computedValue[memberValue] = memberValue2 && "object" === typeOfValue(memberValue2) && !Array.isArray(memberValue2) ? entriesResult(computedValue[memberValue], memberValue2) : memberValue2;
  }), computedValue;
}
function resolveValue(componentValue?: Value, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    computedValue: DynamicValue = mergeRecords({}, componentValue);
  ["type", "widget", "ref", "tableColumn", "placeholder", "hide", "rows", "caseType", "refCanvasEndpoints", "showWhenRef", "strategy", "providerType", "unique"].forEach(function (entryItem?: DynamicValue) {
    void 0 !== selectedValue[entryItem] && (computedValue[entryItem] = selectedValue[entryItem]);
  });
  selectedValue.label && (computedValue.labelCn = selectedValue.label);
  selectedValue.desc && (computedValue.descCn = selectedValue.desc);
  selectedValue.component && (computedValue.component = entriesResult(componentValue.component, selectedValue.component));
  selectedValue.rules && (computedValue.rules = selectedValue.rules);
  void 0 !== selectedValue.defaultValue && (computedValue.defaultValue = selectedValue.defaultValue);
  void 0 !== selectedValue.group && (computedValue.group = selectedValue.group);
  void 0 !== selectedValue.dependsOn && (computedValue.dependsOn = selectedValue.dependsOn);
  void 0 !== selectedValue.disabled && (computedValue.disabled = selectedValue.disabled);
  void 0 !== selectedValue.required && (computedValue.required = selectedValue.required);
  !computedValue.rules && /int/i.test(computedValue.type || "") && (computedValue.rules = [{
    type: "number",
    message: "必须是数值类型"
  }]);
  !computedValue.rules && /float/i.test(computedValue.type || "") && (computedValue.rules = [{
    pattern: "^-?\\d+(\\.\\d+)?$",
    message: "必须是浮点类型"
  }]);
  var selectedValue2: DynamicValue = Array.isArray(selectedValue.fields) ? selectedValue.fields : null;
  if (componentValue.fields || selectedValue2) {
    var selectedValue3: DynamicValue = componentValue.fields && componentValue.fields.length ? componentValue.fields : selectedValue2;
    computedValue.fields = function (fieldValue?: Value, itemIndex?: Value) {
      return (fieldValue || []).map(function (entryItem?: DynamicValue) {
        return resolveValue(entryItem, itemIndex && itemIndex[entryItem.name]);
      });
    }(selectedValue3, selectedValue);
  }
  return computedValue;
}
function entriesResult2(entryValue?: Value, dataValue?: Value) {
  var derivedList: Value = (entryValue || []).map(function (entryItem?: DynamicValue) {
      return resolveValue(entryItem, dataValue && dataValue[entryItem.name]);
    }),
    valueSet: DynamicValue = new Set(derivedList.map(function (entryItem?: DynamicValue) {
      return entryItem.name;
    }));
  return Object.entries(dataValue || {}).forEach(function (entryItem?: DynamicValue) {
    var computedValue: DynamicValue = toPair(entryItem, 2),
      memberValue: DynamicValue = computedValue[0],
      memberValue2: DynamicValue = computedValue[1];
    if (!valueSet.has(memberValue)) {
      var computedValue2: DynamicValue = function (optionValue?: Value, recordItem?: Value) {
        if (!recordItem || "object" !== typeOfValue(recordItem) || Array.isArray(recordItem) || !recordItem.component) return null;
        var entityRecord: Value = {
          name: optionValue,
          type: recordItem.type || "string",
          label: recordItem.label || optionValue,
          desc: recordItem.desc || ""
        };
        return ["defaultValue", "rules", "required", "disabled", "group", "dependsOn", "fields", "component"].forEach(function (entryItem?: DynamicValue) {
          void 0 !== recordItem[entryItem] && (entityRecord[entryItem] = recordItem[entryItem]);
        }), resolveValue(entityRecord, recordItem);
      }(memberValue, memberValue2);
      computedValue2 && derivedList.push(computedValue2);
    }
  }), derivedList;
}
function isArrayResult(inputValue?: Value, resultValue?: Value, ...args: DynamicValue[]) {
  const meta: DynamicValue = requireFlowComponentMeta();
  var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
  return (resultValue || []).map(function (entryItem?: DynamicValue) {
    var localValue: Value,
      fieldValue: DynamicValue,
      fieldValue2: DynamicValue,
      fieldValue3: DynamicValue,
      selectedValue: DynamicValue = selectedValue ? "".concat(selectedValue, ".").concat(entryItem.name) : entryItem.name,
      fieldValue4: DynamicValue = (localValue = inputValue, fieldValue = entryItem.name, fieldValue3 = (fieldValue2 = meta.aiToolsRecord && meta.aiToolsRecord[localValue]) && fieldValue2[fieldValue], (Array.isArray(fieldValue3) && fieldValue3.length ? fieldValue3.map(function (entryItem?: DynamicValue) {
        return "object" === typeOfValue(entryItem) ? entryItem : {
          label: entryItem,
          value: entryItem
        };
      }) : null) || function (cellValue?: Value, itemIndex?: DynamicValue) {
        var selectedValue: DynamicValue = meta.groupActionRecord[cellValue] && meta.groupActionRecord[cellValue][itemIndex];
        return Array.isArray(selectedValue) && selectedValue.length ? selectedValue.map(function (entryItem?: DynamicValue) {
          return "object" === typeOfValue(entryItem) ? entryItem : {
            label: String(entryItem),
            value: entryItem
          };
        }) : null;
      }(inputValue, selectedValue) || function (rowValue?: Value, itemIndex?: DynamicValue) {
        if (!["x/opcuaRead", "x/opcuaWrite"].includes(rowValue)) return null;
        var selectedValue: DynamicValue = meta.endpointMap["endpoint/opcua"] && meta.endpointMap["endpoint/opcua"][itemIndex],
          selectedValue2: DynamicValue = selectedValue && selectedValue.component && selectedValue.component.options;
        return Array.isArray(selectedValue2) && selectedValue2.length ? selectedValue2 : null;
      }(inputValue, selectedValue)),
      selectedValue2: DynamicValue = fieldValue4 ? mergeRecords(mergeRecords({}, entryItem), {}, {
        component: entriesResult(entryItem.component, {
          type: "select",
          filterable: true,
          allowCreate: meta.valueSet.has("".concat(inputValue, ".").concat(selectedValue)),
          multiple: false,
          options: fieldValue4
        })
      }) : entryItem;
    return Array.isArray(selectedValue2.fields) && selectedValue2.fields.length && (selectedValue2 = mergeRecords(mergeRecords({}, selectedValue2), {}, {
      fields: isArrayResult(inputValue, selectedValue2.fields, selectedValue)
    })), selectedValue2;
  });
}
function extendsHelperResult(payloadValue?: Value) {
  const meta: DynamicValue = requireFlowComponentMeta();
  return (payloadValue || []).map(function (entryItem?: DynamicValue) {
    var getValue: Value = meta.valueMap.get(entryItem.type);
    if (!getValue) return entryItem;
    var fieldValue: DynamicValue,
      fieldValue2: DynamicValue,
      fieldValue3: DynamicValue,
      selectedValue: DynamicValue = getValue.componentKind || entryItem.componentKind,
      selectedValue2: DynamicValue = function (fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
        return "ec" === itemIndex ? meta.endpointMap[fieldValue] : meta.selectedValue[fieldValue];
      }(entryItem.type, selectedValue) || {},
      fieldValue4: DynamicValue = (fieldValue = getValue.router || entryItem.routerForm, fieldValue2 = selectedValue2.router, fieldValue3 = entriesResult(fieldValue || {}, fieldValue2 || {}), ["from", "to"].forEach(function (entryItem?: DynamicValue) {
        var selectedValue: DynamicValue = fieldValue && fieldValue[entryItem],
          selectedValue2: DynamicValue = fieldValue2 && fieldValue2[entryItem];
        (selectedValue || selectedValue2) && (fieldValue3[entryItem] = fieldValue3[entryItem] || {}, ["path", "desc", "inputSchema"].forEach(function (entryItem?: DynamicValue) {
          var selectedValue: DynamicValue = selectedValue && selectedValue[entryItem],
            selectedValue2: DynamicValue = selectedValue2 && selectedValue2[entryItem];
          if (selectedValue || selectedValue2) {
            var item14Value: Value = ({ path: "Path", desc: "Description", inputSchema: "Input JSON Schema" } as Record<string, Value>)[entryItem];
            fieldValue3[entryItem][entryItem] = resolveValue(mergeRecords(mergeRecords({}, selectedValue || {
              name: entryItem,
              type: "string",
              label: item14Value,
              desc: ""
            }), {}, {
              name: selectedValue && selectedValue.name || entryItem
            }), selectedValue2 || {});
          }
        }));
      }), fieldValue && fieldValue.params && (fieldValue3.params = resolveValue(mergeRecords(mergeRecords({}, fieldValue.params), {}, {
        name: fieldValue.params.name || "params"
      }), fieldValue2 && fieldValue2.params || {})), fieldValue3);
    selectedValue2.router && selectedValue2.router.hide && (fieldValue4 = entriesResult(fieldValue4, {
      hide: true
    }));
    "ec" === selectedValue && meta.aiToolsRecord && meta.aiToolsRecord.endpoints && (fieldValue4 = entriesResult(fieldValue4 || {}, {
      options: meta.aiToolsRecord.endpoints
    }));
    var selectedValue3: DynamicValue = selectedValue2.relationTypes || getValue.relationTypes || entryItem.relationTypes,
      selectedValue4: DynamicValue = Array.isArray(selectedValue3) ? selectedValue3.map(function (entryItem?: DynamicValue) {
        return "object" === typeOfValue(entryItem) ? entryItem.value : entryItem;
      }).filter(Boolean) : selectedValue3,
      selectedValue5: DynamicValue = Array.isArray(selectedValue3) ? selectedValue3.reduce(function (accumulator?: Value, currentItem?: Value) {
        return currentItem && "object" === typeOfValue(currentItem) && null != currentItem.value && null != currentItem.label && (accumulator[currentItem.value] = currentItem.label), accumulator;
      }, {}) : {},
      reduceValue: Value = Object.entries(selectedValue2).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
        var computedValue: DynamicValue = toPair(currentItem, 2),
          memberValue: DynamicValue = computedValue[0],
          memberValue2: DynamicValue = computedValue[1];
        return ["fields", "relationTypes", "label", "desc"].includes(memberValue) || memberValue2 && "object" === typeOfValue(memberValue2) && !Array.isArray(memberValue2) && memberValue in (getValue.fields || []).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
          return accumulator[currentItem.name] = true, accumulator;
        }, {}) || (accumulator[memberValue] = memberValue2), accumulator;
      }, {}),
      computedValue: DynamicValue = isArrayResult(entryItem.type, entriesResult2(getValue.fields, selectedValue2));
    if (!computedValue.some(function (entryItem?: DynamicValue) {
      return "provider" === entryItem.name;
    }) && computedValue.some(function (entryItem?: DynamicValue) {
      return "url" === entryItem.name;
    }) && computedValue.some(function (entryItem?: DynamicValue) {
      return "model" === entryItem.name;
    })) {
      var findIndexValue: Value = computedValue.findIndex(function (entryItem?: DynamicValue) {
          return "url" === entryItem.name;
        }),
        selectedValue6: DynamicValue = "embedding" === (selectedValue2.provider && selectedValue2.provider.providerType) ? meta.aiEmbeddingProviders : meta.aiProviders;
      computedValue.splice(findIndexValue, 0, {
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
          }].concat(toArray((selectedValue6 || []).map(function (entryItem?: DynamicValue) {
            return {
              label: entryItem.label,
              value: entryItem.id
            };
          })))
        }
      });
    }
    return mergeRecords(mergeRecords(mergeRecords(mergeRecords({}, entryItem), getValue), reduceValue), {}, {
      category: entryItem.category || getValue.category,
      sourceCategory: entryItem.sourceCategory || getValue.category,
      componentKind: selectedValue,
      labelCn: selectedValue2.label || entryItem.labelCn,
      descCn: selectedValue2.desc || entryItem.descCn,
      routerForm: fieldValue4,
      unsafe: entryItem.unsafe,
      relationTypes: selectedValue4,
      relationTypeLabels: selectedValue5,
      toolOptions: meta.aiToolsRecord && meta.aiToolsRecord["ai/tools"] && meta.aiToolsRecord["ai/tools"].tools || meta.secondaryUuidList || [],
      aiProviders: meta.aiProviders || [],
      aiEmbeddingProviders: meta.aiEmbeddingProviders || [],
      fields: computedValue
    });
  });
}
var handleAction: Value = function () {
  return request.request(routes.FLOWLIST, request.httpMethods.POST);
};
async function flowComponents() {
  var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue, fieldValue6: DynamicValue, fieldValue7: DynamicValue, fieldValue8: DynamicValue, fieldValue9: DynamicValue, fieldValue10: DynamicValue, fieldValue11: DynamicValue, fieldValue12: DynamicValue;
  const fieldValue13: DynamicValue = await request.request(routes.FLOWCOMPONENTS, request.httpMethods.POST);
  loadedFlowComponentMeta = await loadFlowComponentMeta();
  return fieldValue = fieldValue13.data && Array.isArray(fieldValue13.data.data) ? fieldValue13.data.data : [], fieldValue2 = extendsHelperResult(fieldValue), fieldValue3 = fieldValue2.find(function (entryItem?: DynamicValue) {
    return "fcxweb/deviceOutput" === entryItem.type;
  }) || {}, fieldValue4 = (fieldValue3.fields || [{
    name: "deviceUuid",
    type: "string",
    label: "Device UUID",
    required: true
  }, {
    name: "dataUuid",
    type: "string",
    label: "Data point UUID",
    required: true
  }]).filter(function (entryItem?: DynamicValue) {
    return ["deviceUuid", "dataUuid"].includes(entryItem.name);
  }).map(function (entryItem?: DynamicValue) {
    return mergeRecords({}, entryItem);
  }), fieldValue5 = fieldValue4.find(function (entryItem?: DynamicValue) {
    return "deviceUuid" === entryItem.name;
  }) || {
    name: "deviceUuid",
    type: "string",
    label: "Device UUID",
    required: true
  }, fieldValue6 = [mergeRecords({}, fieldValue5), {
    name: "dataUuids",
    type: "[]string",
    label: "Data point UUIDs",
    required: true
  }], fieldValue7 = [{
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
    type: "fcxweb/deviceInput",
    label: "Device data input",
    desc: "Receive real-time data from selected FcxWeb device data points",
    fields: fieldValue6,
    notInput: true
  }, {
    type: "fcxweb/realtimeAlarm",
    label: "Real-time alarm input",
    desc: "Receive real-time alarms from selected FcxWeb device data points",
    fields: fieldValue6,
    notInput: true
  }, {
    type: "fcxweb/historyData",
    label: "History data",
    desc: "Query historical values for selected FcxWeb device data points",
    fields: ([] as Value[]).concat(fieldValue6, [{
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
    type: "fcxweb/historyAlarm",
    label: "History alarm",
    desc: "Query historical alarms for selected FcxWeb device data points",
    fields: ([] as Value[]).concat(fieldValue6, [{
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
    type: "fcxweb/dataAggregate",
    label: "Multi-point data aggregate",
    desc: "Cache selected input values and emit a complete latest-value snapshot",
    fields: [],
    relationTypes: ["Success", "Pending", "Failure"]
  }, {
    type: "fcxweb/deviceOutput",
    label: "Device data output",
    desc: "Write a static value or forward ${msg.value} to a selected FcxWeb device data point",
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
    type: "fcxweb/deviceBatchOutput",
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
    type: "fcxweb/changeFilter",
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
    type: "fcxweb/windowAggregate",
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
    type: "fcxweb/writeAndConfirm",
    label: "Write and confirm",
    desc: "Write a command and wait for feedback confirmation",
    fields: ([] as Value[]).concat(toArray(fieldValue4), [{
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
    type: "fcxweb/deviceStatusInput",
    label: "Device status input",
    desc: "Trigger when a device status changes",
    fields: [mergeRecords({}, fieldValue5), {
      name: "emitInitial",
      type: "bool",
      label: "Emit initial status",
      defaultValue: false
    }],
    relationTypes: ["Online", "Offline", "Inactive", "Disabled", "Failure"],
    notInput: true
  }, {
    type: "fcxweb/staleDetector",
    label: "Data stale detector",
    desc: "Trigger when selected points stop updating or recover",
    fields: ([] as Value[]).concat(fieldValue6, [{
      name: "timeoutSeconds",
      type: "int",
      label: "Stale timeout (seconds)",
      defaultValue: 60,
      required: true
    }]),
    relationTypes: ["Stale", "Recovered", "Failure"],
    notInput: true
  }, {
    type: "fcxweb/derivedDataOutput",
    label: "Derived data output",
    desc: "Write a calculated value to a device data point",
    fields: ([] as Value[]).concat(toArray(fieldValue4), [{
      name: "value",
      type: "string",
      label: "Derived value",
      defaultValue: "${msg.value}",
      required: true
    }])
  }, {
    type: "fcxweb/dataQuality",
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
    type: "fcxweb/alarmAction",
    label: "Alarm action",
    desc: "Clear, shield or unshield an alarm data point",
    fields: ([] as Value[]).concat(toArray(fieldValue4), [{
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
    type: "fcxweb/historyStats",
    label: "History statistics",
    desc: "Calculate numeric statistics from history data",
    fields: ([] as Value[]).concat(fieldValue6, [{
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
  }], fieldValue8 = new Set(["fcxweb/deviceInput", "fcxweb/realtimeAlarm", "fcxweb/historyData", "fcxweb/historyAlarm", "fcxweb/staleDetector", "fcxweb/historyStats"]), fieldValue9 = new Set(["fcxweb/deviceInput", "fcxweb/realtimeAlarm", "fcxweb/deviceStatusInput", "fcxweb/staleDetector"]), fieldValue10 = new Set(["fcxweb/deviceOutput", "fcxweb/derivedDataOutput", "fcxweb/writeAndConfirm"]), fieldValue11 = fieldValue2.map(function (entryItem?: DynamicValue) {
    if (!fieldValue8.has(entryItem.type)) {
      var selectedValue: DynamicValue = fieldValue9.has(entryItem.type) ? mergeRecords(mergeRecords({}, entryItem), {}, {
        notInput: true
      }) : entryItem;
      return fieldValue10.has(entryItem.type) ? mergeRecords(mergeRecords({}, selectedValue), {}, {
        fields: (selectedValue.fields || []).map(function (entryItem?: DynamicValue) {
          return "value" === entryItem.name ? mergeRecords(mergeRecords({}, entryItem), {}, {
            defaultValue: "${msg.value}",
            desc: entryItem.desc || "Static value or ${msg.value} / ${metadata.key}; empty forwards the message payload"
          }) : entryItem;
        })
      }) : selectedValue;
    }
    var derivedList: DynamicValue = (entryItem.fields || []).filter(function (entryItem?: DynamicValue) {
      return !["deviceUuid", "dataUuid", "dataUuids"].includes(entryItem.name);
    });
    return mergeRecords(mergeRecords({}, entryItem), {}, {
      notInput: fieldValue9.has(entryItem.type) || entryItem.notInput,
      fields: ([] as Value[]).concat(toArray(fieldValue6.map(function (entryItem?: DynamicValue) {
        return mergeRecords({}, entryItem);
      })), toArray(derivedList))
    });
  }), fieldValue12 = fieldValue7.filter(function (entryItem?: DynamicValue) {
    return !fieldValue11.some(function (entryItem?: DynamicValue) {
      return entryItem.type === entryItem.type;
    });
  }).map(function (entryItem?: DynamicValue) {
    return mergeRecords(mergeRecords(mergeRecords({}, fieldValue3), entryItem), {}, {
      category: entryItem.category || "fcxweb",
      sourceCategory: entryItem.category || "fcxweb",
      componentKind: "nc",
      unsafe: false
    });
  }), fieldValue13.data.data = ([] as Value[]).concat(toArray(fieldValue11), toArray(fieldValue12)), fieldValue13;
}

var flowGet: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.FLOWGET, request.httpMethods.POST, {
      FlowUuid: fieldValue
    });
  },
  flowSave: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.FLOWSAVE, request.httpMethods.POST, fieldValue);
  },
  flowDelete: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.FLOWDELETE, request.httpMethods.POST, {
      FlowUuid: fieldValue
    });
  },
  flowValidate: DynamicValue = function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
    return request.request(routes.FLOWVALIDATE, request.httpMethods.POST, {
      FlowUuid: fieldValue,
      Definition: fieldValue2
    });
  },
  flowPublish: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.FLOWPUBLISH, request.httpMethods.POST, {
      FlowUuid: fieldValue
    });
  },
  flowDisable: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.FLOWDISABLE, request.httpMethods.POST, {
      FlowUuid: fieldValue
    });
  },
  flowTrigger: DynamicValue = function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
    var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
      selectedValue2: DynamicValue = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
    return request.request(routes.FLOWTRIGGER, request.httpMethods.POST, {
      FlowUuid: fieldValue,
      Input: fieldValue2,
      Definition: selectedValue,
      Inputs: selectedValue2
    });
  };
export { handleAction as flowList };
export { flowComponents };
export { flowGet };
export { flowSave };
export { flowDelete };
export { flowValidate };
export { flowPublish };
export { flowDisable };
export { flowTrigger };