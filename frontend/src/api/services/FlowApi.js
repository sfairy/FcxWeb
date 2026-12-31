// Recovered webpack module a069 from chunk-2d2073e8.
// Extracted shared module a069
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import { itemList } from "./FlowComponentCatalog";
import { aiToolsRecord, itemListSecondary, itemListTertiary, itemListQuaternary, categoryRecord, valueMap, selectedValue, selectedValueSecondary, dataBitsRecord, computedValue, valueSet, groupActionRecord } from "./FlowComponentMeta";
function entriesResult(itemValue, currentValue) {
  if (!currentValue || "object" !== typeofValue(currentValue) || Array.isArray(currentValue)) return void 0 === currentValue ? itemValue : currentValue;
  var computedValueSecondary = extendsHelper({}, itemValue || {});
  return Object.entries(currentValue).forEach(function (entryItem) {
    var computedValueTertiary = slicedToArray(entryItem, 2),
      memberValue = computedValueTertiary[0],
      memberValueSecondary = computedValueTertiary[1];
    computedValueSecondary[memberValue] = memberValueSecondary && "object" === typeofValue(memberValueSecondary) && !Array.isArray(memberValueSecondary) ? entriesResult(computedValueSecondary[memberValue], memberValueSecondary) : memberValueSecondary;
  }), computedValueSecondary;
}
function resolveValue(componentValue) {
  var selectedValueTertiary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    computedValueQuaternary = extendsHelper({}, componentValue);
  ["type", "widget", "ref", "tableColumn", "placeholder", "hide", "rows", "caseType", "refCanvasEndpoints", "showWhenRef", "strategy", "providerType", "unique"].forEach(function (entryItemSecondary) {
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
  var selectedValueQuaternary = Array.isArray(selectedValueTertiary.fields) ? selectedValueTertiary.fields : null;
  if (componentValue.fields || selectedValueQuaternary) {
    var selectedValueQuinary = componentValue.fields && componentValue.fields.length ? componentValue.fields : selectedValueQuaternary;
    computedValueQuaternary.fields = function (fieldValue, itemIndex) {
      return (fieldValue || []).map(function (entryItemTertiary) {
        return resolveValue(entryItemTertiary, itemIndex && itemIndex[entryItemTertiary.name]);
      });
    }(selectedValueQuinary, selectedValueTertiary);
  }
  return computedValueQuaternary;
}
function entriesResultSecondary(entryValue, dataValue) {
  var derivedList = (entryValue || []).map(function (entryItemQuaternary) {
      return resolveValue(entryItemQuaternary, dataValue && dataValue[entryItemQuaternary.name]);
    }),
    valueSetSecondary = new Set(derivedList.map(function (entryItemQuinary) {
      return entryItemQuinary.name;
    }));
  return Object.entries(dataValue || {}).forEach(function (entryItemSenary) {
    var computedValueQuinary = slicedToArray(entryItemSenary, 2),
      memberValueTertiary = computedValueQuinary[0],
      memberValueQuaternary = computedValueQuinary[1];
    if (!valueSetSecondary.has(memberValueTertiary)) {
      var computedValueSenary = function (optionValue, recordItem) {
        if (!recordItem || "object" !== typeofValue(recordItem) || Array.isArray(recordItem) || !recordItem.component) return null;
        var entityRecord = {
          name: optionValue,
          type: recordItem.type || "string",
          label: recordItem.label || optionValue,
          desc: recordItem.desc || ""
        };
        return ["defaultValue", "rules", "required", "disabled", "group", "dependsOn", "fields", "component"].forEach(function (entryItemSeptenary) {
          void 0 !== recordItem[entryItemSeptenary] && (entityRecord[entryItemSeptenary] = recordItem[entryItemSeptenary]);
        }), resolveValue(entityRecord, recordItem);
      }(memberValueTertiary, memberValueQuaternary);
      computedValueSenary && derivedList.push(computedValueSenary);
    }
  }), derivedList;
}
function isArrayResult(inputValue, resultValue) {
  var selectedValueSenary = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
  return (resultValue || []).map(function (entryItemOctonary) {
    var localValue,
      currentValueSecondary,
      currentValueTertiary,
      currentValueQuaternary,
      selectedValueSeptenary = selectedValueSenary ? "".concat(selectedValueSenary, ".").concat(entryItemOctonary.name) : entryItemOctonary.name,
      currentValueQuinary = (localValue = inputValue, currentValueSecondary = entryItemOctonary.name, currentValueQuaternary = (currentValueTertiary = aiToolsRecord && aiToolsRecord[localValue]) && currentValueTertiary[currentValueSecondary], (Array.isArray(currentValueQuaternary) && currentValueQuaternary.length ? currentValueQuaternary.map(function (entryItemNonary) {
        return "object" === typeofValue(entryItemNonary) ? entryItemNonary : {
          label: entryItemNonary,
          value: entryItemNonary
        };
      }) : null) || function (cellValue, itemIndexSecondary) {
        var selectedValueNonary = groupActionRecord[cellValue] && groupActionRecord[cellValue][itemIndexSecondary];
        return Array.isArray(selectedValueNonary) && selectedValueNonary.length ? selectedValueNonary.map(function (entryItemDenary) {
          return "object" === typeofValue(entryItemDenary) ? entryItemDenary : {
            label: String(entryItemDenary),
            value: entryItemDenary
          };
        }) : null;
      }(inputValue, selectedValueSeptenary) || function (rowValue, itemIndexTertiary) {
        if (!["x/opcuaRead", "x/opcuaWrite"].includes(rowValue)) return null;
        var selectedValueDenary = selectedValueSecondary["endpoint/opcua"] && selectedValueSecondary["endpoint/opcua"][itemIndexTertiary],
          selectedValueAuxiliary = selectedValueDenary && selectedValueDenary.component && selectedValueDenary.component.options;
        return Array.isArray(selectedValueAuxiliary) && selectedValueAuxiliary.length ? selectedValueAuxiliary : null;
      }(inputValue, selectedValueSeptenary)),
      selectedValueOctonary = currentValueQuinary ? extendsHelper(extendsHelper({}, entryItemOctonary), {}, {
        component: entriesResult(entryItemOctonary.component, {
          type: "select",
          filterable: true,
          allowCreate: valueSet.has("".concat(inputValue, ".").concat(selectedValueSeptenary)),
          multiple: false,
          options: currentValueQuinary
        })
      }) : entryItemOctonary;
    return Array.isArray(selectedValueOctonary.fields) && selectedValueOctonary.fields.length && (selectedValueOctonary = extendsHelper(extendsHelper({}, selectedValueOctonary), {}, {
      fields: isArrayResult(inputValue, selectedValueOctonary.fields, selectedValueSeptenary)
    })), selectedValueOctonary;
  });
}
function extendsHelperResult(payloadValue) {
  return (payloadValue || []).map(function (entryItemAuxiliary) {
    var getValue = valueMap.get(entryItemAuxiliary.type);
    if (!getValue) return entryItemAuxiliary;
    var currentValueSenary,
      currentValueSeptenary,
      currentValueOctonary,
      selectedValueAlternate = getValue.componentKind || entryItemAuxiliary.componentKind,
      selectedValueBackup = function (fieldValueSecondary, itemIndexQuaternary) {
        return "ec" === itemIndexQuaternary ? selectedValueSecondary[fieldValueSecondary] : selectedValue[fieldValueSecondary];
      }(entryItemAuxiliary.type, selectedValueAlternate) || {},
      currentValueNonary = (currentValueSenary = getValue.router || entryItemAuxiliary.routerForm, currentValueSeptenary = selectedValueBackup.router, currentValueOctonary = entriesResult(currentValueSenary || {}, currentValueSeptenary || {}), ["from", "to"].forEach(function (entryItemAlternate) {
        var selectedValueCompact = currentValueSenary && currentValueSenary[entryItemAlternate],
          selectedValueComputed = currentValueSeptenary && currentValueSeptenary[entryItemAlternate];
        (selectedValueCompact || selectedValueComputed) && (currentValueOctonary[entryItemAlternate] = currentValueOctonary[entryItemAlternate] || {}, ["path", "desc", "inputSchema"].forEach(function (entryItemBackup) {
          var selectedValueContextual = selectedValueCompact && selectedValueCompact[entryItemBackup],
            selectedValueCurrent = selectedValueComputed && selectedValueComputed[entryItemBackup];
          if (selectedValueContextual || selectedValueCurrent) {
            var item14Value = {
              path: "Path",
              desc: "Description",
              inputSchema: "Input JSON Schema"
            }[entryItemBackup];
            currentValueOctonary[entryItemAlternate][entryItemBackup] = resolveValue(extendsHelper(extendsHelper({}, selectedValueContextual || {
              name: entryItemBackup,
              type: "string",
              label: item14Value,
              desc: ""
            }), {}, {
              name: selectedValueContextual && selectedValueContextual.name || entryItemBackup
            }), selectedValueCurrent || {});
          }
        }));
      }), currentValueSenary && currentValueSenary.params && (currentValueOctonary.params = resolveValue(extendsHelper(extendsHelper({}, currentValueSenary.params), {}, {
        name: currentValueSenary.params.name || "params"
      }), currentValueSeptenary && currentValueSeptenary.params || {})), currentValueOctonary);
    selectedValueBackup.router && selectedValueBackup.router.hide && (currentValueNonary = entriesResult(currentValueNonary, {
      hide: true
    }));
    "ec" === selectedValueAlternate && aiToolsRecord && aiToolsRecord.endpoints && (currentValueNonary = entriesResult(currentValueNonary || {}, {
      options: aiToolsRecord.endpoints
    }));
    var selectedValueCached = selectedValueBackup.relationTypes || getValue.relationTypes || entryItemAuxiliary.relationTypes,
      selectedValueCandidate = Array.isArray(selectedValueCached) ? selectedValueCached.map(function (entryItemCached) {
        return "object" === typeofValue(entryItemCached) ? entryItemCached.value : entryItemCached;
      }).filter(Boolean) : selectedValueCached,
      selectedValueCaptured = Array.isArray(selectedValueCached) ? selectedValueCached.reduce(function (accumulator, currentItem) {
        return currentItem && "object" === typeofValue(currentItem) && null != currentItem.value && null != currentItem.label && (accumulator[currentItem.value] = currentItem.label), accumulator;
      }, {}) : {},
      reduceValue = Object.entries(selectedValueBackup).reduce(function (accumulatorSecondary, currentItemSecondary) {
        var computedValueOctonary = slicedToArray(currentItemSecondary, 2),
          memberValueQuinary = computedValueOctonary[0],
          memberValueSenary = computedValueOctonary[1];
        return ["fields", "relationTypes", "label", "desc"].includes(memberValueQuinary) || memberValueSenary && "object" === typeofValue(memberValueSenary) && !Array.isArray(memberValueSenary) && memberValueQuinary in (getValue.fields || []).reduce(function (accumulatorTertiary, currentItemTertiary) {
          return accumulatorTertiary[currentItemTertiary.name] = true, accumulatorTertiary;
        }, {}) || (accumulatorSecondary[memberValueQuinary] = memberValueSenary), accumulatorSecondary;
      }, {}),
      computedValueSeptenary = isArrayResult(entryItemAuxiliary.type, entriesResultSecondary(getValue.fields, selectedValueBackup));
    if (!computedValueSeptenary.some(function (entryItemCandidate) {
      return "provider" === entryItemCandidate.name;
    }) && computedValueSeptenary.some(function (entryItemCaptured) {
      return "url" === entryItemCaptured.name;
    }) && computedValueSeptenary.some(function (entryItemCombined) {
      return "model" === entryItemCombined.name;
    })) {
      var findIndexValue = computedValueSeptenary.findIndex(function (entryItemCompact) {
          return "url" === entryItemCompact.name;
        }),
        selectedValueCombined = "embedding" === (selectedValueBackup.provider && selectedValueBackup.provider.providerType) ? itemListQuaternary : itemListTertiary;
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
          }].concat(toConsumableArray((selectedValueCombined || []).map(function (entryItemComputed) {
            return {
              label: entryItemComputed.label,
              value: entryItemComputed.id
            };
          })))
        }
      });
    }
    return extendsHelper(extendsHelper(extendsHelper(extendsHelper({}, entryItemAuxiliary), getValue), reduceValue), {}, {
      category: entryItemAuxiliary.category || getValue.category,
      sourceCategory: entryItemAuxiliary.sourceCategory || getValue.category,
      componentKind: selectedValueAlternate,
      labelCn: selectedValueBackup.label || entryItemAuxiliary.labelCn,
      descCn: selectedValueBackup.desc || entryItemAuxiliary.descCn,
      routerForm: currentValueNonary,
      unsafe: entryItemAuxiliary.unsafe,
      relationTypes: selectedValueCandidate,
      relationTypeLabels: selectedValueCaptured,
      toolOptions: aiToolsRecord && aiToolsRecord["ai/tools"] && aiToolsRecord["ai/tools"].tools || itemListSecondary || [],
      aiProviders: itemListTertiary || [],
      aiEmbeddingProviders: itemListQuaternary || [],
      fields: computedValueSeptenary
    });
  });
}
var handleAction = function () {
  return request.request(routes.FLOWLIST, request.httpMethods.POST);
};
function flowComponents() {
  return extendsHelperResultSecondary.apply(this, arguments);
}
function extendsHelperResultSecondary() {
  return (extendsHelperResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
    var currentValueDenary, currentValueAuxiliary, currentValueAlternate, currentValueBackup, currentValueCached, currentValueCandidate, currentValueCaptured, currentValueCombined, currentValueCompact, currentValueComputed, currentValueContextual, currentValueCurrent, currentValueDerived;
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.next = 2, request.request(routes.FLOWCOMPONENTS, request.httpMethods.POST);
        case 2:
          return currentValueDenary = prevValue.sent, currentValueAuxiliary = currentValueDenary.data && Array.isArray(currentValueDenary.data.data) ? currentValueDenary.data.data : [], currentValueAlternate = extendsHelperResult(currentValueAuxiliary), currentValueBackup = currentValueAlternate.find(function (entryItemContextual) {
            return "ism/deviceOutput" === entryItemContextual.type;
          }) || {}, currentValueCached = (currentValueBackup.fields || [{
            name: "deviceUuid",
            type: "string",
            label: "Device UUID",
            required: true
          }, {
            name: "dataUuid",
            type: "string",
            label: "Data point UUID",
            required: true
          }]).filter(function (entryItemCurrent) {
            return ["deviceUuid", "dataUuid"].includes(entryItemCurrent.name);
          }).map(function (entryItemDerived) {
            return extendsHelper({}, entryItemDerived);
          }), currentValueCandidate = currentValueCached.find(function (entryItemDetailed) {
            return "deviceUuid" === entryItemDetailed.name;
          }) || {
            name: "deviceUuid",
            type: "string",
            label: "Device UUID",
            required: true
          }, currentValueCaptured = [extendsHelper({}, currentValueCandidate), {
            name: "dataUuids",
            type: "[]string",
            label: "Data point UUIDs",
            required: true
          }], currentValueCombined = [{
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
            fields: currentValueCaptured,
            notInput: true
          }, {
            type: "ism/realtimeAlarm",
            label: "Real-time alarm input",
            desc: "Receive real-time alarms from selected ISM device data points",
            fields: currentValueCaptured,
            notInput: true
          }, {
            type: "ism/historyData",
            label: "History data",
            desc: "Query historical values for selected ISM device data points",
            fields: [].concat(currentValueCaptured, [{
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
            fields: [].concat(currentValueCaptured, [{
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
            fields: [].concat(toConsumableArray(currentValueCached), [{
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
            fields: [extendsHelper({}, currentValueCandidate), {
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
            fields: [].concat(currentValueCaptured, [{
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
            fields: [].concat(toConsumableArray(currentValueCached), [{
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
            fields: [].concat(toConsumableArray(currentValueCached), [{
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
            fields: [].concat(currentValueCaptured, [{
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
          }], currentValueCompact = new Set(["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"]), currentValueComputed = new Set(["ism/deviceInput", "ism/realtimeAlarm", "ism/deviceStatusInput", "ism/staleDetector"]), currentValueContextual = new Set(["ism/deviceOutput", "ism/derivedDataOutput", "ism/writeAndConfirm"]), currentValueCurrent = currentValueAlternate.map(function (entryItemEffective) {
            if (!currentValueCompact.has(entryItemEffective.type)) {
              var selectedValueDerived = currentValueComputed.has(entryItemEffective.type) ? extendsHelper(extendsHelper({}, entryItemEffective), {}, {
                notInput: true
              }) : entryItemEffective;
              return currentValueContextual.has(entryItemEffective.type) ? extendsHelper(extendsHelper({}, selectedValueDerived), {}, {
                fields: (selectedValueDerived.fields || []).map(function (entryItemExpanded) {
                  return "value" === entryItemExpanded.name ? extendsHelper(extendsHelper({}, entryItemExpanded), {}, {
                    defaultValue: "${msg.value}",
                    desc: entryItemExpanded.desc || "Static value or ${msg.value} / ${metadata.key}; empty forwards the message payload"
                  }) : entryItemExpanded;
                })
              }) : selectedValueDerived;
            }
            var derivedListSecondary = (entryItemEffective.fields || []).filter(function (entryItemExtended) {
              return !["deviceUuid", "dataUuid", "dataUuids"].includes(entryItemExtended.name);
            });
            return extendsHelper(extendsHelper({}, entryItemEffective), {}, {
              notInput: currentValueComputed.has(entryItemEffective.type) || entryItemEffective.notInput,
              fields: [].concat(toConsumableArray(currentValueCaptured.map(function (entryItemFallback) {
                return extendsHelper({}, entryItemFallback);
              })), toConsumableArray(derivedListSecondary))
            });
          }), currentValueDerived = currentValueCombined.filter(function (entryItemFiltered) {
            return !currentValueCurrent.some(function (entryItemGrouped) {
              return entryItemGrouped.type === entryItemFiltered.type;
            });
          }).map(function (entryItemHandled) {
            return extendsHelper(extendsHelper(extendsHelper({}, currentValueBackup), entryItemHandled), {}, {
              category: entryItemHandled.category || "ism",
              sourceCategory: entryItemHandled.category || "ism",
              componentKind: "nc",
              unsafe: false
            });
          }), currentValueDenary.data.data = [].concat(toConsumableArray(currentValueCurrent), toConsumableArray(currentValueDerived)), prevValue.abrupt("return", currentValueDenary);
        case 17:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueSecondary);
  }))).apply(this, arguments);
}
var handleActionSecondary = function (fieldValueTertiary) {
    return request.request(routes.FLOWGET, request.httpMethods.POST, {
      FlowUuid: fieldValueTertiary
    });
  },
  handleActionTertiary = function (fieldValueQuaternary) {
    return request.request(routes.FLOWSAVE, request.httpMethods.POST, fieldValueQuaternary);
  },
  handleActionQuaternary = function (fieldValueQuinary) {
    return request.request(routes.FLOWDELETE, request.httpMethods.POST, {
      FlowUuid: fieldValueQuinary
    });
  },
  handleActionQuinary = function (fieldValueSenary, fieldValueSeptenary) {
    return request.request(routes.FLOWVALIDATE, request.httpMethods.POST, {
      FlowUuid: fieldValueSenary,
      Definition: fieldValueSeptenary
    });
  },
  handleActionSenary = function (fieldValueOctonary) {
    return request.request(routes.FLOWPUBLISH, request.httpMethods.POST, {
      FlowUuid: fieldValueOctonary
    });
  },
  handleActionSeptenary = function (fieldValueNonary) {
    return request.request(routes.FLOWDISABLE, request.httpMethods.POST, {
      FlowUuid: fieldValueNonary
    });
  },
  handleActionOctonary = function (fieldValueDenary, fieldValueAuxiliary) {
    var selectedValueDetailed = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
      selectedValueEffective = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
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