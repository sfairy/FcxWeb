// Recovered webpack module a069 from chunk-2d2073e8.
// Extracted shared module a069
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator";
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import { itemList } from "./flowComponentCatalog.js";
import { aiToolsRecord, itemList2, itemList3, itemList4, categoryRecord, valueMap, selectedValue, selectedValue2, dataBitsRecord, computedValue, valueSet, groupActionRecord } from "./flowComponentMeta.js";

function entriesResult(itemValue, currentValue) {
  if (!currentValue || "object" !== typeofValue(currentValue) || Array.isArray(currentValue)) return void 0 === currentValue ? itemValue : currentValue;
  var computedValue2 = extendsHelper({}, itemValue || {});
  return Object.entries(currentValue).forEach(function (item2) {
    var computedValue3 = slicedToArray(item2, 2),
      memberValue = computedValue3[0],
      memberValue2 = computedValue3[1];
    computedValue2[memberValue] = memberValue2 && "object" === typeofValue(memberValue2) && !Array.isArray(memberValue2) ? entriesResult(computedValue2[memberValue], memberValue2) : memberValue2;
  }), computedValue2;
}
function resolveValue(componentValue) {
  var selectedValue3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    computedValue4 = extendsHelper({}, componentValue);
  ["type", "widget", "ref", "tableColumn", "placeholder", "hide", "rows", "caseType", "refCanvasEndpoints", "showWhenRef", "strategy", "providerType", "unique"].forEach(function (item3) {
    void 0 !== selectedValue3[item3] && (computedValue4[item3] = selectedValue3[item3]);
  });
  selectedValue3.label && (computedValue4.labelCn = selectedValue3.label);
  selectedValue3.desc && (computedValue4.descCn = selectedValue3.desc);
  selectedValue3.component && (computedValue4.component = entriesResult(componentValue.component, selectedValue3.component));
  selectedValue3.rules && (computedValue4.rules = selectedValue3.rules);
  void 0 !== selectedValue3.defaultValue && (computedValue4.defaultValue = selectedValue3.defaultValue);
  void 0 !== selectedValue3.group && (computedValue4.group = selectedValue3.group);
  void 0 !== selectedValue3.dependsOn && (computedValue4.dependsOn = selectedValue3.dependsOn);
  void 0 !== selectedValue3.disabled && (computedValue4.disabled = selectedValue3.disabled);
  void 0 !== selectedValue3.required && (computedValue4.required = selectedValue3.required);
  !computedValue4.rules && /int/i.test(computedValue4.type || "") && (computedValue4.rules = [{
    type: "number",
    message: "必须是数值类型"
  }]);
  !computedValue4.rules && /float/i.test(computedValue4.type || "") && (computedValue4.rules = [{
    pattern: "^-?\\d+(\\.\\d+)?$",
    message: "必须是浮点类型"
  }]);
  var selectedValue4 = Array.isArray(selectedValue3.fields) ? selectedValue3.fields : null;
  if (componentValue.fields || selectedValue4) {
    var selectedValue5 = componentValue.fields && componentValue.fields.length ? componentValue.fields : selectedValue4;
    computedValue4.fields = function (fieldValue, itemIndex) {
      return (fieldValue || []).map(function (item4) {
        return resolveValue(item4, itemIndex && itemIndex[item4.name]);
      });
    }(selectedValue5, selectedValue3);
  }
  return computedValue4;
}
function entriesResult2(entryValue, dataValue) {
  var derivedList = (entryValue || []).map(function (item5) {
      return resolveValue(item5, dataValue && dataValue[item5.name]);
    }),
    valueSet2 = new Set(derivedList.map(function (item6) {
      return item6.name;
    }));
  return Object.entries(dataValue || {}).forEach(function (item7) {
    var computedValue5 = slicedToArray(item7, 2),
      memberValue3 = computedValue5[0],
      memberValue4 = computedValue5[1];
    if (!valueSet2.has(memberValue3)) {
      var computedValue6 = function (optionValue, record) {
        if (!record || "object" !== typeofValue(record) || Array.isArray(record) || !record.component) return null;
        var entityRecord = {
          name: optionValue,
          type: record.type || "string",
          label: record.label || optionValue,
          desc: record.desc || ""
        };
        return ["defaultValue", "rules", "required", "disabled", "group", "dependsOn", "fields", "component"].forEach(function (item8) {
          void 0 !== record[item8] && (entityRecord[item8] = record[item8]);
        }), resolveValue(entityRecord, record);
      }(memberValue3, memberValue4);
      computedValue6 && derivedList.push(computedValue6);
    }
  }), derivedList;
}
function isArrayResult(inputValue, resultValue) {
  var selectedValue6 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
  return (resultValue || []).map(function (item9) {
    var localValue,
      localValue2,
      localValue3,
      localValue4,
      selectedValue7 = selectedValue6 ? "".concat(selectedValue6, ".").concat(item9.name) : item9.name,
      localValue5 = (localValue = inputValue, localValue2 = item9.name, localValue4 = (localValue3 = aiToolsRecord && aiToolsRecord[localValue]) && localValue3[localValue2], (Array.isArray(localValue4) && localValue4.length ? localValue4.map(function (item10) {
        return "object" === typeofValue(item10) ? item10 : {
          label: item10,
          value: item10
        };
      }) : null) || function (cellValue, itemIndex2) {
        var selectedValue9 = groupActionRecord[cellValue] && groupActionRecord[cellValue][itemIndex2];
        return Array.isArray(selectedValue9) && selectedValue9.length ? selectedValue9.map(function (item11) {
          return "object" === typeofValue(item11) ? item11 : {
            label: String(item11),
            value: item11
          };
        }) : null;
      }(inputValue, selectedValue7) || function (rowValue, itemIndex3) {
        if (!["x/opcuaRead", "x/opcuaWrite"].includes(rowValue)) return null;
        var selectedValue10 = selectedValue2["endpoint/opcua"] && selectedValue2["endpoint/opcua"][itemIndex3],
          selectedValue11 = selectedValue10 && selectedValue10.component && selectedValue10.component.options;
        return Array.isArray(selectedValue11) && selectedValue11.length ? selectedValue11 : null;
      }(inputValue, selectedValue7)),
      selectedValue8 = localValue5 ? extendsHelper(extendsHelper({}, item9), {}, {
        component: entriesResult(item9.component, {
          type: "select",
          filterable: true,
          allowCreate: valueSet.has("".concat(inputValue, ".").concat(selectedValue7)),
          multiple: false,
          options: localValue5
        })
      }) : item9;
    return Array.isArray(selectedValue8.fields) && selectedValue8.fields.length && (selectedValue8 = extendsHelper(extendsHelper({}, selectedValue8), {}, {
      fields: isArrayResult(inputValue, selectedValue8.fields, selectedValue7)
    })), selectedValue8;
  });
}
function extendsHelperResult(payloadValue) {
  return (payloadValue || []).map(function (item12) {
    var getValue = valueMap.get(item12.type);
    if (!getValue) return item12;
    var localValue6,
      localValue7,
      localValue8,
      selectedValue12 = getValue.componentKind || item12.componentKind,
      selectedValue13 = function (valueA, itemIndex4) {
        return "ec" === itemIndex4 ? selectedValue2[valueA] : selectedValue[valueA];
      }(item12.type, selectedValue12) || {},
      localValue9 = (localValue6 = getValue.router || item12.routerForm, localValue7 = selectedValue13.router, localValue8 = entriesResult(localValue6 || {}, localValue7 || {}), ["from", "to"].forEach(function (item13) {
        var selectedValue18 = localValue6 && localValue6[item13],
          selectedValue19 = localValue7 && localValue7[item13];
        (selectedValue18 || selectedValue19) && (localValue8[item13] = localValue8[item13] || {}, ["path", "desc", "inputSchema"].forEach(function (item14) {
          var selectedValue20 = selectedValue18 && selectedValue18[item14],
            selectedValue21 = selectedValue19 && selectedValue19[item14];
          if (selectedValue20 || selectedValue21) {
            var item14Value = {
              path: "Path",
              desc: "Description",
              inputSchema: "Input JSON Schema"
            }[item14];
            localValue8[item13][item14] = resolveValue(extendsHelper(extendsHelper({}, selectedValue20 || {
              name: item14,
              type: "string",
              label: item14Value,
              desc: ""
            }), {}, {
              name: selectedValue20 && selectedValue20.name || item14
            }), selectedValue21 || {});
          }
        }));
      }), localValue6 && localValue6.params && (localValue8.params = resolveValue(extendsHelper(extendsHelper({}, localValue6.params), {}, {
        name: localValue6.params.name || "params"
      }), localValue7 && localValue7.params || {})), localValue8);
    selectedValue13.router && selectedValue13.router.hide && (localValue9 = entriesResult(localValue9, {
      hide: true
    }));
    "ec" === selectedValue12 && aiToolsRecord && aiToolsRecord.endpoints && (localValue9 = entriesResult(localValue9 || {}, {
      options: aiToolsRecord.endpoints
    }));
    var selectedValue14 = selectedValue13.relationTypes || getValue.relationTypes || item12.relationTypes,
      selectedValue15 = Array.isArray(selectedValue14) ? selectedValue14.map(function (item15) {
        return "object" === typeofValue(item15) ? item15.value : item15;
      }).filter(Boolean) : selectedValue14,
      selectedValue16 = Array.isArray(selectedValue14) ? selectedValue14.reduce(function (accumulator, currentItem) {
        return currentItem && "object" === typeofValue(currentItem) && null != currentItem.value && null != currentItem.label && (accumulator[currentItem.value] = currentItem.label), accumulator;
      }, {}) : {},
      reduceValue = Object.entries(selectedValue13).reduce(function (accumulator2, currentItem2) {
        var computedValue8 = slicedToArray(currentItem2, 2),
          memberValue5 = computedValue8[0],
          memberValue6 = computedValue8[1];
        return ["fields", "relationTypes", "label", "desc"].includes(memberValue5) || memberValue6 && "object" === typeofValue(memberValue6) && !Array.isArray(memberValue6) && memberValue5 in (getValue.fields || []).reduce(function (accumulator3, currentItem3) {
          return accumulator3[currentItem3.name] = true, accumulator3;
        }, {}) || (accumulator2[memberValue5] = memberValue6), accumulator2;
      }, {}),
      computedValue7 = isArrayResult(item12.type, entriesResult2(getValue.fields, selectedValue13));
    if (!computedValue7.some(function (item16) {
      return "provider" === item16.name;
    }) && computedValue7.some(function (item17) {
      return "url" === item17.name;
    }) && computedValue7.some(function (item18) {
      return "model" === item18.name;
    })) {
      var findIndexValue = computedValue7.findIndex(function (item19) {
          return "url" === item19.name;
        }),
        selectedValue17 = "embedding" === (selectedValue13.provider && selectedValue13.provider.providerType) ? itemList4 : itemList3;
      computedValue7.splice(findIndexValue, 0, {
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
          }].concat(toConsumableArray((selectedValue17 || []).map(function (item20) {
            return {
              label: item20.label,
              value: item20.id
            };
          })))
        }
      });
    }
    return extendsHelper(extendsHelper(extendsHelper(extendsHelper({}, item12), getValue), reduceValue), {}, {
      category: item12.category || getValue.category,
      sourceCategory: item12.sourceCategory || getValue.category,
      componentKind: selectedValue12,
      labelCn: selectedValue13.label || item12.labelCn,
      descCn: selectedValue13.desc || item12.descCn,
      routerForm: localValue9,
      unsafe: item12.unsafe,
      relationTypes: selectedValue15,
      relationTypeLabels: selectedValue16,
      toolOptions: aiToolsRecord && aiToolsRecord["ai/tools"] && aiToolsRecord["ai/tools"].tools || itemList2 || [],
      aiProviders: itemList3 || [],
      aiEmbeddingProviders: itemList4 || [],
      fields: computedValue7
    });
  });
}
var handleAction = function () {
  return request2.request(routes.FLOWLIST, request2.httpMethods.POST);
};
function flowComponents2() {
  return extendsHelperResult2.apply(this, arguments);
}
function extendsHelperResult2() {
  return (extendsHelperResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
    var localValue10, localValue11, localValue12, localValue13, localValue14, localValue15, localValue16, localValue17, localValue18, localValue19, localValue20, localValue21, localValue22;
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.next = 2, request2.request(routes.FLOWCOMPONENTS, request2.httpMethods.POST);
        case 2:
          return localValue10 = prevValue.sent, localValue11 = localValue10.data && Array.isArray(localValue10.data.data) ? localValue10.data.data : [], localValue12 = extendsHelperResult(localValue11), localValue13 = localValue12.find(function (item21) {
            return "ism/deviceOutput" === item21.type;
          }) || {}, localValue14 = (localValue13.fields || [{
            name: "deviceUuid",
            type: "string",
            label: "Device UUID",
            required: true
          }, {
            name: "dataUuid",
            type: "string",
            label: "Data point UUID",
            required: true
          }]).filter(function (item22) {
            return ["deviceUuid", "dataUuid"].includes(item22.name);
          }).map(function (item23) {
            return extendsHelper({}, item23);
          }), localValue15 = localValue14.find(function (item24) {
            return "deviceUuid" === item24.name;
          }) || {
            name: "deviceUuid",
            type: "string",
            label: "Device UUID",
            required: true
          }, localValue16 = [extendsHelper({}, localValue15), {
            name: "dataUuids",
            type: "[]string",
            label: "Data point UUIDs",
            required: true
          }], localValue17 = [{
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
            fields: localValue16,
            notInput: true
          }, {
            type: "ism/realtimeAlarm",
            label: "Real-time alarm input",
            desc: "Receive real-time alarms from selected ISM device data points",
            fields: localValue16,
            notInput: true
          }, {
            type: "ism/historyData",
            label: "History data",
            desc: "Query historical values for selected ISM device data points",
            fields: [].concat(localValue16, [{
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
            fields: [].concat(localValue16, [{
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
            fields: [].concat(toConsumableArray(localValue14), [{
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
            fields: [extendsHelper({}, localValue15), {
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
            fields: [].concat(localValue16, [{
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
            fields: [].concat(toConsumableArray(localValue14), [{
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
            fields: [].concat(toConsumableArray(localValue14), [{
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
            fields: [].concat(localValue16, [{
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
          }], localValue18 = new Set(["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"]), localValue19 = new Set(["ism/deviceInput", "ism/realtimeAlarm", "ism/deviceStatusInput", "ism/staleDetector"]), localValue20 = new Set(["ism/deviceOutput", "ism/derivedDataOutput", "ism/writeAndConfirm"]), localValue21 = localValue12.map(function (item25) {
            if (!localValue18.has(item25.type)) {
              var selectedValue22 = localValue19.has(item25.type) ? extendsHelper(extendsHelper({}, item25), {}, {
                notInput: true
              }) : item25;
              return localValue20.has(item25.type) ? extendsHelper(extendsHelper({}, selectedValue22), {}, {
                fields: (selectedValue22.fields || []).map(function (item26) {
                  return "value" === item26.name ? extendsHelper(extendsHelper({}, item26), {}, {
                    defaultValue: "${msg.value}",
                    desc: item26.desc || "Static value or ${msg.value} / ${metadata.key}; empty forwards the message payload"
                  }) : item26;
                })
              }) : selectedValue22;
            }
            var derivedList2 = (item25.fields || []).filter(function (item27) {
              return !["deviceUuid", "dataUuid", "dataUuids"].includes(item27.name);
            });
            return extendsHelper(extendsHelper({}, item25), {}, {
              notInput: localValue19.has(item25.type) || item25.notInput,
              fields: [].concat(toConsumableArray(localValue16.map(function (item28) {
                return extendsHelper({}, item28);
              })), toConsumableArray(derivedList2))
            });
          }), localValue22 = localValue17.filter(function (item29) {
            return !localValue21.some(function (item30) {
              return item30.type === item29.type;
            });
          }).map(function (item31) {
            return extendsHelper(extendsHelper(extendsHelper({}, localValue13), item31), {}, {
              category: item31.category || "ism",
              sourceCategory: item31.category || "ism",
              componentKind: "nc",
              unsafe: false
            });
          }), localValue10.data.data = [].concat(toConsumableArray(localValue21), toConsumableArray(localValue22)), prevValue.abrupt("return", localValue10);
        case 17:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue2);
  }))).apply(this, arguments);
}
var handleAction2 = function (valueB) {
    return request2.request(routes.FLOWGET, request2.httpMethods.POST, {
      FlowUuid: valueB
    });
  },
  handleAction3 = function (valueC) {
    return request2.request(routes.FLOWSAVE, request2.httpMethods.POST, valueC);
  },
  handleAction4 = function (valueD) {
    return request2.request(routes.FLOWDELETE, request2.httpMethods.POST, {
      FlowUuid: valueD
    });
  },
  handleAction5 = function (valueE, valueF) {
    return request2.request(routes.FLOWVALIDATE, request2.httpMethods.POST, {
      FlowUuid: valueE,
      Definition: valueF
    });
  },
  handleAction6 = function (valueG) {
    return request2.request(routes.FLOWPUBLISH, request2.httpMethods.POST, {
      FlowUuid: valueG
    });
  },
  handleAction7 = function (valueH) {
    return request2.request(routes.FLOWDISABLE, request2.httpMethods.POST, {
      FlowUuid: valueH
    });
  },
  handleAction8 = function (valueJ, valueK) {
    var selectedValue23 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
      selectedValue24 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
    return request2.request(routes.FLOWTRIGGER, request2.httpMethods.POST, {
      FlowUuid: valueJ,
      Input: valueK,
      Definition: selectedValue23,
      Inputs: selectedValue24
    });
  };
export { handleAction as flowList };
export { flowComponents2 as flowComponents };
export { handleAction2 as flowGet };
export { handleAction3 as flowSave };
export { handleAction4 as flowDelete };
export { handleAction5 as flowValidate };
export { handleAction6 as flowPublish };
export { handleAction7 as flowDisable };
export { handleAction8 as flowTrigger };