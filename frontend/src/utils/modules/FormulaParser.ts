import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection"; // Recovered webpack module 18df from chunk-113db975.
// Extracted shared module 18df
import { toArray } from "@/utils/common/collection";
import { toPair } from "@/utils/common/collection";
var literalValue: DynamicValue = /^\$?([A-Z]{1,3})\$?(\d+)$/,
  literalValue2: DynamicValue = /^#(?:ERROR!|VALUE!|REF!|DIV\/0!|NAME[!?]|N\/A!?|NUM!|NULL!|SPILL!|CALC!|CYCLE!)$/i;
function formattedText(itemValue?: DynamicValue) {
  return "string" == typeof itemValue && literalValue2.test(itemValue);
}
function splitResult(splitValue?: DynamicValue) {
  return splitValue.split("").reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return 26 * accumulator + currentItem.charCodeAt(0) - 64;
  }, 0) - 1;
}
function resolveValue(fieldValue?: DynamicValue, ...args: DynamicValue[]) {
  var execValue: DynamicValue = literalValue.exec(String(fieldValue || "").toUpperCase());
  return !execValue || Number(execValue[2]) < 1 || Number(execValue[2]) > 1048576 || splitResult(execValue[1]) > 16383 ? null : {
    row: Number(execValue[2]) - 1,
    column: splitResult(execValue[1])
  };
}
function pushResult(entryValue?: DynamicValue) {
  var computedValue: DynamicValue = function (dataValue?: DynamicValue) {
      for (var itemList: DynamicValue[] = [], numericValue: DynamicValue = 0, normalizedText: DynamicValue = String(dataValue || "").trim().replace(/^=/, ""); numericValue < normalizedText.length;) {
        var numericValue2Value: DynamicValue = normalizedText[numericValue];
        if (/\s/.test(numericValue2Value)) numericValue += 1;else {
          if ("\"" !== numericValue2Value) {
            var matchValue: DynamicValue = normalizedText.slice(numericValue).match(/^#(?:DIV\/0!|N\/A!?|NAME[!?]|[A-Z]+!)/i);
            if (matchValue) {
              itemList.push({
                type: "value",
                value: matchValue[0].toUpperCase()
              });
              numericValue += matchValue[0].length;
            } else {
              var selectedValue: DynamicValue = normalizedText.slice(numericValue).match(/^'((?:[^']|'')*)'!\s*/) || normalizedText.slice(numericValue).match(/^([A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*)!\s*/);
              if (selectedValue) {
                itemList.push({
                  type: "sheet",
                  value: selectedValue[1].replace(/''/g, "'")
                });
                numericValue += selectedValue[0].length;
              } else {
                var matchValue2: DynamicValue = normalizedText.slice(numericValue).match(/^\$?[A-Za-z]{1,3}\$?\d+(?![A-Za-z0-9_.$\u0080-\uFFFF])/);
                if (matchValue2) {
                  itemList.push({
                    type: "reference",
                    value: matchValue2[0]
                  });
                  numericValue += matchValue2[0].length;
                } else {
                  var matchValue3: DynamicValue = normalizedText.slice(numericValue).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?/);
                  if (matchValue3) {
                    itemList.push({
                      type: "value",
                      value: Number(matchValue3[0])
                    });
                    numericValue += matchValue3[0].length;
                  } else {
                    var matchValue4: DynamicValue = normalizedText.slice(numericValue).match(/^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*/);
                    if (matchValue4) {
                      itemList.push({
                        type: "identifier",
                        value: matchValue4[0]
                      });
                      numericValue += matchValue4[0].length;
                    } else {
                      var matchValue5: DynamicValue = normalizedText.slice(numericValue).match(/^(<=|>=|<>|=)/);
                      if (matchValue5) {
                        itemList.push({
                          type: "operator",
                          value: matchValue5[0]
                        });
                        numericValue += matchValue5[0].length;
                      } else {
                        if (!"+-*/^(),:<>%&;".includes(numericValue2Value)) throw new Error("unexpected character: ".concat(numericValue2Value));
                        itemList.push({
                          type: "operator",
                          value: ";" === numericValue2Value ? "," : numericValue2Value
                        });
                        numericValue += 1;
                      }
                    }
                  }
                }
              }
            }
          } else {
            var textPayload: DynamicValue = "";
            for (numericValue += 1; numericValue < normalizedText.length;) if ("\"" !== normalizedText[numericValue] || "\"" !== normalizedText[numericValue + 1]) {
              if ("\"" === normalizedText[numericValue]) break;
              textPayload += normalizedText[numericValue];
              numericValue += 1;
            } else {
              textPayload += "\"";
              numericValue += 2;
            }
            if ("\"" !== normalizedText[numericValue]) throw new Error("unterminated string");
            numericValue += 1;
            itemList.push({
              type: "value",
              value: textPayload
            });
          }
        }
      }
      return itemList.push({
        type: "eof",
        value: ""
      }), itemList;
    }(entryValue),
    numericValue: DynamicValue = 0,
    handleAction: DynamicValue = function () {
      return computedValue[numericValue];
    },
    handleAction2: DynamicValue = function (optionValue?: DynamicValue) {
      return handleAction().value === optionValue && (numericValue += 1, true);
    },
    handleAction3: DynamicValue = function (inputValue?: DynamicValue) {
      if (!handleAction2(inputValue)) throw new Error("expected ".concat(inputValue));
    };
  function createResult(resultValue?: DynamicValue) {
    var computedValue: DynamicValue = handleAction();
    if ("reference" !== computedValue.type) throw new Error("cell reference expected");
    numericValue += 1;
    var computedValue2: DynamicValue = resolveValue(computedValue.value);
    if (!computedValue2) return {
      type: "literal",
      value: "#REF!"
    };
    if (!handleAction2(":")) return {
      type: "reference",
      reference: computedValue2,
      sheet: resultValue
    };
    var localValue: DynamicValue = resultValue;
    "sheet" === handleAction().type && (localValue = handleAction().value, numericValue += 1);
    var computedValue3: DynamicValue = handleAction();
    if ("reference" !== computedValue3.type) throw new Error("range end expected");
    numericValue += 1;
    var computedValue4: DynamicValue = resolveValue(computedValue3.value);
    return computedValue4 && (resultValue || "").toLowerCase() === (localValue || "").toLowerCase() ? {
      type: "range",
      start: computedValue2,
      end: computedValue4,
      sheet: resultValue
    } : {
      type: "literal",
      value: "#REF!"
    };
  }
  function createResult2(): DynamicValue {
    if (handleAction2("+")) return {
      type: "unary",
      operator: "+",
      value: createResult2()
    };
    if (handleAction2("-")) return {
      type: "unary",
      operator: "-",
      value: createResult2()
    };
    for (var computedValue: DynamicValue = function () {
      if (handleAction2("(")) {
        var computedValue: DynamicValue = resolveValue4();
        return handleAction3(")"), computedValue;
      }
      var computedValue2: DynamicValue = handleAction();
      if ("sheet" === computedValue2.type) return numericValue += 1, createResult(computedValue2.value);
      if ("reference" === computedValue2.type) return createResult();
      if ("value" === computedValue2.type) return numericValue += 1, {
        type: "literal",
        value: computedValue2.value
      };
      if ("identifier" !== computedValue2.type) throw new Error("value expected");
      if (numericValue += 1, handleAction2("(")) {
        var secondaryUuidList: DynamicValue[] = [];
        if (!handleAction2(")")) {
          do {
            secondaryUuidList.push("," === handleAction().value || ")" === handleAction().value ? {
              type: "literal",
              value: void 0
            } : resolveValue4());
          } while (handleAction2(","));
          handleAction3(")");
        }
        return {
          type: "function",
          name: computedValue2.value.toUpperCase(),
          args: secondaryUuidList
        };
      }
      return "TRUE" === computedValue2.value.toUpperCase() ? {
        type: "literal",
        value: true
      } : "FALSE" === computedValue2.value.toUpperCase() ? {
        type: "literal",
        value: false
      } : "NULL" === computedValue2.value.toUpperCase() ? {
        type: "literal",
        value: null
      } : {
        type: "name",
        value: computedValue2.value
      };
    }(); handleAction2("%");) computedValue = {
      type: "binary",
      operator: "/",
      left: computedValue,
      right: {
        type: "literal",
        value: 100
      }
    };
    return computedValue;
  }
  function resolveValue(...args: DynamicValue[]): DynamicValue {
    var computedValue: DynamicValue = createResult2();
    return handleAction2("^") && (computedValue = {
      type: "binary",
      operator: "^",
      left: computedValue,
      right: resolveValue()
    }), computedValue;
  }
  function resolveValue2() {
    for (var computedValue: DynamicValue = resolveValue(); "*" === handleAction().value || "/" === handleAction().value;) {
      var fieldValue: DynamicValue = handleAction().value;
      numericValue += 1;
      computedValue = {
        type: "binary",
        operator: fieldValue,
        left: computedValue,
        right: resolveValue()
      };
    }
    return computedValue;
  }
  function resolveValue3() {
    for (var computedValue: DynamicValue = resolveValue2(); "+" === handleAction().value || "-" === handleAction().value;) {
      var fieldValue: DynamicValue = handleAction().value;
      numericValue += 1;
      computedValue = {
        type: "binary",
        operator: fieldValue,
        left: computedValue,
        right: resolveValue2()
      };
    }
    return computedValue;
  }
  function resolveValue4() {
    for (var computedValue: DynamicValue = resolveValue5(); ["=", "<>", "<", ">", "<=", ">="].includes(handleAction().value);) {
      var fieldValue: DynamicValue = handleAction().value;
      numericValue += 1;
      computedValue = {
        type: "binary",
        operator: fieldValue,
        left: computedValue,
        right: resolveValue5()
      };
    }
    return computedValue;
  }
  function resolveValue5() {
    for (var computedValue: DynamicValue = resolveValue3(); handleAction2("&");) computedValue = {
      type: "binary",
      operator: "&",
      left: computedValue,
      right: resolveValue3()
    };
    return computedValue;
  }
  var computedValue2: DynamicValue = resolveValue4();
  if ("eof" !== handleAction().type) throw new Error("unexpected token");
  return computedValue2;
}
function resolveValue2(cellValue?: DynamicValue) {
  for (var aiProviders: DynamicValue = [], aiEmbeddingProviders: DynamicValue = [cellValue]; aiEmbeddingProviders.length;) {
    var popValue: DynamicValue = aiEmbeddingProviders.pop();
    if (Array.isArray(popValue)) {
      for (var computedValue: DynamicValue = popValue.length - 1; computedValue >= 0; computedValue -= 1) aiEmbeddingProviders.push(popValue[computedValue]);
    } else aiProviders.push(popValue);
  }
  return aiProviders;
}
function isFiniteResult(payloadValue?: DynamicValue): DynamicValue {
  if (Array.isArray(payloadValue)) return isFiniteResult(resolveValue2(payloadValue)[0]);
  if ("boolean" == typeof payloadValue) return payloadValue ? 1 : 0;
  if (null == payloadValue || "" === payloadValue) return 0;
  var numericValue: DynamicValue = Number(payloadValue);
  return Number.isFinite(numericValue) ? numericValue : NaN;
}
function formattedText2(fieldValue?: DynamicValue) {
  return "number" != typeof fieldValue ? fieldValue : Number.isNaN(fieldValue) ? "#VALUE!" : Number.isFinite(fieldValue) ? Object.is(fieldValue, -0) ? 0 : fieldValue : "#NUM!";
}
function numberResult(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  var derivedList: DynamicValue = String(fieldValue).split("e"),
    computedValue: DynamicValue = toPair(derivedList, 2),
    memberValue: DynamicValue = computedValue[0],
    memberValue2: DynamicValue = computedValue[1],
    endpointMap: DynamicValue = void 0 === memberValue2 ? "0" : memberValue2;
  return Number("".concat(memberValue, "e").concat(Number(endpointMap) + fieldValue2));
}
function formattedText3(fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue) {
  var computedValue: DynamicValue = isFiniteResult(fieldValue),
    truncValue: DynamicValue = Math.trunc(isFiniteResult(void 0 === fieldValue2 ? 0 : fieldValue2));
  if (!Number.isFinite(computedValue) || !Number.isFinite(truncValue)) return "#VALUE!";
  if (truncValue > 308) return computedValue;
  if (truncValue < -308) return 0;
  var computedValue2: DynamicValue = numberResult(Math.abs(computedValue), truncValue);
  if (!Number.isFinite(computedValue2)) return computedValue;
  var selectedValue: DynamicValue = "up" === fieldValue3 ? Math.ceil(computedValue2) : "down" === fieldValue3 ? Math.floor(computedValue2) : Math.round(computedValue2);
  return formattedText2(Math.sign(computedValue) * numberResult(selectedValue, -truncValue));
}
function resolveValue3(fieldValue?: DynamicValue) {
  return resolveValue2(fieldValue).filter(function (entryItem?: DynamicValue) {
    return !formattedText(entryItem) && "" !== entryItem && null != entryItem;
  }).map(isFiniteResult).filter(function (entryItem?: DynamicValue) {
    return !Number.isNaN(entryItem);
  });
}
function formattedText4(toLowerCaseValue?: DynamicValue, toLowerCaseValue2?: DynamicValue, fieldValue?: DynamicValue) {
  var selectedValue: DynamicValue = "string" == typeof toLowerCaseValue ? toLowerCaseValue.toLowerCase() : toLowerCaseValue,
    selectedValue2: DynamicValue = "string" == typeof toLowerCaseValue2 ? toLowerCaseValue2.toLowerCase() : toLowerCaseValue2;
  return "=" === fieldValue ? selectedValue === selectedValue2 : "<>" === fieldValue ? selectedValue !== selectedValue2 : "<" === fieldValue ? selectedValue < selectedValue2 : ">" === fieldValue ? selectedValue > selectedValue2 : "<=" === fieldValue ? selectedValue <= selectedValue2 : selectedValue >= selectedValue2;
}
function resolveValue4(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  var stringValue: DynamicValue = String(null == fieldValue2 ? "" : fieldValue2),
    execValue: DynamicValue = /^(<>|<=|>=|=|<|>)(.*)$/.exec(stringValue),
    selectedValue: DynamicValue = execValue ? execValue[2] : stringValue,
    numericValue: DynamicValue = Number(fieldValue),
    numericValue2: DynamicValue = Number(selectedValue),
    selectedValue2: DynamicValue = Number.isFinite(numericValue) && "" !== selectedValue.trim() ? numericValue : fieldValue,
    selectedValue3: DynamicValue = Number.isFinite(numericValue2) && "" !== selectedValue.trim() ? numericValue2 : selectedValue;
  if ((!execValue || "=" === execValue[1] || "<>" === execValue[1]) && /[*?~]/.test(selectedValue)) {
    var computedValue: DynamicValue = resolveValue5(fieldValue, selectedValue);
    return execValue && "<>" === execValue[1] ? !computedValue : computedValue;
  }
  return formattedText4(selectedValue2, selectedValue3, execValue ? execValue[1] : "=");
}
function isNaNResult(fieldValue?: DynamicValue) {
  if (null == fieldValue || "" === fieldValue) return null;
  var selectedValue: DynamicValue = "number" == typeof fieldValue ? new Date(new Date(1899, 11, 30).getTime() + 86400000 * fieldValue) : new Date(fieldValue);
  return Number.isNaN(selectedValue.getTime()) ? null : selectedValue;
}
function resolveValue5(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  for (var textPayload: DynamicValue = "", stringValue: DynamicValue = String(fieldValue2), numericValue: DynamicValue = 0; numericValue < stringValue.length; numericValue += 1) {
    var numericValue6Value: DynamicValue = stringValue[numericValue];
    if ("~" === numericValue6Value && numericValue + 1 < stringValue.length) numericValue6Value = stringValue[++numericValue];else {
      if ("*" === numericValue6Value || "?" === numericValue6Value) {
        textPayload += "*" === numericValue6Value ? ".*" : ".";
        continue;
      }
    }
    textPayload += numericValue6Value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp("^".concat(textPayload, "$"), "i").test(String(fieldValue));
}
function minResult(fieldValue2?: DynamicValue, lengthValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    computedValue: DynamicValue = resolveValue2(lengthValue);
  switch (fieldValue2) {
    case "TAG":
      return selectedValue.getTag ? selectedValue.getTag(lengthValue[0], selectedValue.formulaRow) : "#N/A!";
    case "TAGTIME":
      return selectedValue.getTagTime ? selectedValue.getTagTime(lengthValue[0], selectedValue.formulaRow) : "";
    case "SUM":
      return resolveValue3(computedValue).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
        return accumulator + currentItem;
      }, 0);
    case "AVG":
    case "AVERAGE":
      var computedValue2: DynamicValue = resolveValue3(computedValue);
      return computedValue2.length ? computedValue2.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
        return accumulator + currentItem;
      }, 0) / computedValue2.length : "#DIV/0!";
    case "MIN":
      var computedValue3: DynamicValue = resolveValue3(computedValue);
      return computedValue3.length ? computedValue3.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
        return Math.min(accumulator, currentItem);
      }, 1 / 0) : 0;
    case "MAX":
      var computedValue4: DynamicValue = resolveValue3(computedValue);
      return computedValue4.length ? computedValue4.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
        return Math.max(accumulator, currentItem);
      }, -1 / 0) : 0;
    case "COUNT":
      return computedValue.filter(function (entryItem?: DynamicValue) {
        return null != entryItem && "" !== entryItem && !formattedText(entryItem) && !Number.isNaN(isFiniteResult(entryItem));
      }).length;
    case "COUNTA":
      return computedValue.filter(function (entryItem?: DynamicValue) {
        return null != entryItem && "" !== entryItem;
      }).length;
    case "COUNTIF":
      return formattedText(lengthValue[1]) ? lengthValue[1] : resolveValue2(lengthValue[0]).filter(function (entryItem?: DynamicValue) {
        return resolveValue4(entryItem, lengthValue[1]);
      }).length;
    case "SUMIF":
      var computedValue5: DynamicValue = resolveValue2(lengthValue[0]),
        selectedValue2: DynamicValue = void 0 === lengthValue[2] ? computedValue5 : resolveValue2(lengthValue[2]);
      if (formattedText(lengthValue[1])) return lengthValue[1];
      var flatMapValue: DynamicValue = computedValue5.flatMap(function (fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
        return resolveValue4(fieldValue, lengthValue[1]) ? [selectedValue2[itemIndex]] : [];
      });
      return flatMapValue.find(formattedText) || resolveValue3(flatMapValue).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
        return accumulator + currentItem;
      }, 0);
    case "COUNTIFS":
      if (lengthValue.length < 2 || lengthValue.length % 2 != 0) return "#VALUE!";
      for (var itemList: DynamicValue = [], numericValue: DynamicValue = 0; numericValue + 1 < lengthValue.length; numericValue += 2) itemList.push({
        range: resolveValue2(lengthValue[numericValue]),
        criteria: lengthValue[numericValue + 1]
      });
      if (itemList.some(function (entryItem?: DynamicValue) {
        return formattedText(entryItem.criteria);
      })) return itemList.find(function (entryItem?: DynamicValue) {
        return formattedText(entryItem.criteria);
      }).criteria;
      if (itemList.some(function (entryItem?: DynamicValue) {
        return entryItem.range.length !== itemList[0].range.length;
      })) return "#VALUE!";
      var selectedValue3: DynamicValue = itemList.length ? Math.max.apply(Math, toArray(itemList.map(function (entryItem?: DynamicValue) {
        return entryItem.range.length;
      }))) : 0;
      return Array.from({
        length: selectedValue3
      }, function (fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
        return itemList.every(function (entryItem?: DynamicValue) {
          return resolveValue4(entryItem.range[itemIndex], entryItem.criteria);
        });
      }).filter(Boolean).length;
    case "SUMIFS":
      if (lengthValue.length < 3 || lengthValue.length % 2 != 1) return "#VALUE!";
      for (var computedValue6: DynamicValue = resolveValue2(lengthValue[0]), itemList2: DynamicValue = [], numericValue2: DynamicValue = 1; numericValue2 + 1 < lengthValue.length; numericValue2 += 2) itemList2.push({
        range: resolveValue2(lengthValue[numericValue2]),
        criteria: lengthValue[numericValue2 + 1]
      });
      if (itemList2.some(function (entryItem?: DynamicValue) {
        return formattedText(entryItem.criteria);
      })) return itemList2.find(function (entryItem?: DynamicValue) {
        return formattedText(entryItem.criteria);
      }).criteria;
      if (itemList2.some(function (entryItem?: DynamicValue) {
        return entryItem.range.length !== computedValue6.length;
      })) return "#VALUE!";
      var derivedList: DynamicValue = computedValue6.filter(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
        return itemList2.every(function (entryItem?: DynamicValue) {
          return resolveValue4(entryItem.range[itemIndex], entryItem.criteria);
        });
      });
      return derivedList.find(formattedText) || resolveValue3(derivedList).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
        return accumulator + currentItem;
      }, 0);
    case "AVERAGEIF":
      var computedValue7: DynamicValue = resolveValue2(lengthValue[0]),
        selectedValue4: DynamicValue = void 0 === lengthValue[2] ? computedValue7 : resolveValue2(lengthValue[2]);
      if (formattedText(lengthValue[1])) return lengthValue[1];
      var flatMapValue2: DynamicValue = computedValue7.flatMap(function (fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
        return resolveValue4(fieldValue, lengthValue[1]) ? [selectedValue4[itemIndex]] : [];
      });
      if (flatMapValue2.some(formattedText)) return flatMapValue2.find(formattedText);
      var computedValue8: DynamicValue = resolveValue3(flatMapValue2);
      return computedValue8.length ? computedValue8.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
        return accumulator + currentItem;
      }, 0) / computedValue8.length : "#DIV/0!";
    case "AVERAGEIFS":
      if (lengthValue.length < 3 || lengthValue.length % 2 != 1) return "#VALUE!";
      for (var computedValue9: DynamicValue = resolveValue2(lengthValue[0]), itemList3: DynamicValue = [], numericValue3: DynamicValue = 1; numericValue3 + 1 < lengthValue.length; numericValue3 += 2) itemList3.push({
        range: resolveValue2(lengthValue[numericValue3]),
        criteria: lengthValue[numericValue3 + 1]
      });
      if (itemList3.some(function (entryItem?: DynamicValue) {
        return formattedText(entryItem.criteria);
      })) return itemList3.find(function (entryItem?: DynamicValue) {
        return formattedText(entryItem.criteria);
      }).criteria;
      if (itemList3.some(function (entryItem?: DynamicValue) {
        return entryItem.range.length !== computedValue9.length;
      })) return "#VALUE!";
      var derivedList2: DynamicValue = computedValue9.filter(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
        return itemList3.every(function (entryItem?: DynamicValue) {
          return resolveValue4(entryItem.range[itemIndex], entryItem.criteria);
        });
      });
      if (derivedList2.some(formattedText)) return derivedList2.find(formattedText);
      var computedValue10: DynamicValue = resolveValue3(derivedList2);
      return computedValue10.length ? computedValue10.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
        return accumulator + currentItem;
      }, 0) / computedValue10.length : "#DIV/0!";
    case "AND":
      return resolveValue2(lengthValue).every(Boolean);
    case "OR":
      return resolveValue2(lengthValue).some(Boolean);
    case "NOT":
      return !lengthValue[0];
    case "TRUE":
      return true;
    case "FALSE":
      return false;
    case "IFERROR":
      return formattedText(lengthValue[0]) ? lengthValue[1] : lengthValue[0];
    case "IFNA":
      return /^#N\/A!?$/i.test(lengthValue[0]) ? lengthValue[1] : lengthValue[0];
    case "SWITCH":
      for (var memberValue: DynamicValue = lengthValue[0], numericValue4: DynamicValue = 1; numericValue4 + 1 < lengthValue.length; numericValue4 += 2) if (formattedText4(memberValue, lengthValue[numericValue4], "=")) return lengthValue[numericValue4 + 1];
      return lengthValue.length % 2 == 0 ? lengthValue[lengthValue.length - 1] : "#N/A!";
    case "ABS":
      return Math.abs(isFiniteResult(lengthValue[0]));
    case "SIGN":
      return Math.sign(isFiniteResult(lengthValue[0]));
    case "MOD":
      return isFiniteResult(lengthValue[1]) === 0 ? "#DIV/0!" : isFiniteResult(lengthValue[0]) - isFiniteResult(lengthValue[1]) * Math.floor(isFiniteResult(lengthValue[0]) / isFiniteResult(lengthValue[1]));
    case "POWER":
      return Math.pow(isFiniteResult(lengthValue[0]), isFiniteResult(lengthValue[1]));
    case "SQRT":
      return isFiniteResult(lengthValue[0]) < 0 ? "#NUM!" : Math.sqrt(isFiniteResult(lengthValue[0]));
    case "PI":
      return Math.PI;
    case "INT":
      return Math.floor(isFiniteResult(lengthValue[0]));
    case "CEILING":
    case "CEILING.MATH":
      var absValue: DynamicValue = Math.abs(isFiniteResult(lengthValue[1] || 1));
      return absValue ? Math.ceil(isFiniteResult(lengthValue[0]) / absValue) * absValue : 0;
    case "FLOOR":
    case "FLOOR.MATH":
      var absValue2: DynamicValue = Math.abs(isFiniteResult(lengthValue[1] || 1));
      return absValue2 ? Math.floor(isFiniteResult(lengthValue[0]) / absValue2) * absValue2 : 0;
    case "ROUND":
      return formattedText3(lengthValue[0], lengthValue[1], "nearest");
    case "ROUNDDOWN":
      return formattedText3(lengthValue[0], lengthValue[1], "down");
    case "ROUNDUP":
      return formattedText3(lengthValue[0], lengthValue[1], "up");
    case "CONCAT":
    case "CONCATENATE":
      return computedValue.map(function (entryItem?: DynamicValue) {
        return null == entryItem ? "" : String(entryItem);
      }).join("");
    case "LEN":
      return String(null === lengthValue[0] || void 0 === lengthValue[0] ? "" : lengthValue[0]).length;
    case "LEFT":
      return isFiniteResult(lengthValue[1]) < 0 ? "#VALUE!" : String(void 0 === lengthValue[0] || null === lengthValue[0] ? "" : lengthValue[0]).slice(0, void 0 === lengthValue[1] ? 1 : isFiniteResult(lengthValue[1]));
    case "RIGHT":
      var stringValue: DynamicValue = String(void 0 === lengthValue[0] || null === lengthValue[0] ? "" : lengthValue[0]),
        selectedValue5: DynamicValue = void 0 === lengthValue[1] ? 1 : isFiniteResult(lengthValue[1]);
      return selectedValue5 < 0 ? "#VALUE!" : stringValue.slice(Math.max(stringValue.length - selectedValue5, 0));
    case "LOWER":
      return String(null === lengthValue[0] || void 0 === lengthValue[0] ? "" : lengthValue[0]).toLowerCase();
    case "UPPER":
      return String(null === lengthValue[0] || void 0 === lengthValue[0] ? "" : lengthValue[0]).toUpperCase();
    case "TRIM":
      return String(null === lengthValue[0] || void 0 === lengthValue[0] ? "" : lengthValue[0]).trim().replace(/\s+/g, " ");
    case "YEAR":
      return isNaNResult(lengthValue[0]) ? isNaNResult(lengthValue[0]).getFullYear() : "#VALUE!";
    case "MONTH":
      return isNaNResult(lengthValue[0]) ? isNaNResult(lengthValue[0]).getMonth() + 1 : "#VALUE!";
    case "DAY":
      return isNaNResult(lengthValue[0]) ? isNaNResult(lengthValue[0]).getDate() : "#VALUE!";
    case "DATE":
      var dateValue: DynamicValue = new Date(isFiniteResult(lengthValue[0]), isFiniteResult(lengthValue[1]) - 1, isFiniteResult(lengthValue[2]));
      return Number.isNaN(dateValue.getTime()) ? "#VALUE!" : dateValue.toISOString();
    case "NOW":
      return new Date().toISOString();
    case "TODAY":
      var dateValue2: DynamicValue = new Date();
      return dateValue2.setHours(0, 0, 0, 0), dateValue2.toISOString();
    case "TEXT":
      var memberValue2: DynamicValue = lengthValue[0],
        stringValue2: DynamicValue = String(lengthValue[1] || "");
      if (isNaNResult(memberValue2) && /[ymdhHs]/i.test(stringValue2)) {
        var computedValue11: DynamicValue = isNaNResult(memberValue2);
        return stringValue2.replace(/yyyy|yy|mm|m|dd|d|hh|h|ss|s/gi, function (leftItem?: DynamicValue, leftItem2?: DynamicValue) {
          var normalizedText: DynamicValue = leftItem[0].toLowerCase(),
            selectedValue: DynamicValue = "m" === normalizedText && (/h[^ymd]*$/i.test(stringValue2.slice(0, leftItem2)) || /^[^ymdh]*s/i.test(stringValue2.slice(leftItem2 + leftItem.length))),
            selectedValue2: DynamicValue = "y" === normalizedText ? computedValue11.getFullYear() : "m" === normalizedText ? selectedValue ? computedValue11.getMinutes() : computedValue11.getMonth() + 1 : "d" === normalizedText ? computedValue11.getDate() : "h" === normalizedText ? computedValue11.getHours() : computedValue11.getSeconds();
          return "y" === normalizedText && leftItem.length === 2 ? String(selectedValue2).slice(-2) : String(selectedValue2).padStart(leftItem.length, "0");
        });
      }
      var execValue: DynamicValue = /^(#,##)?0(?:\.([0#]+))?(%)?$/.exec(stringValue2);
      if (execValue && Number.isFinite(isFiniteResult(memberValue2))) {
        var selectedValue6: DynamicValue = execValue[2] || "";
        return (isFiniteResult(memberValue2) * (execValue[3] ? 100 : 1)).toLocaleString("en-US", {
          useGrouping: Boolean(execValue[1]),
          minimumFractionDigits: selectedValue6.replace(/#/g, "").length,
          maximumFractionDigits: selectedValue6.length
        }) + (execValue[3] || "");
      }
      return String(null == memberValue2 ? "" : memberValue2);
    case "VALUE":
      return isFiniteResult(lengthValue[0]);
    case "ISNUMBER":
      return "number" == typeof lengthValue[0] && Number.isFinite(lengthValue[0]);
    case "ISTEXT":
      return "string" == typeof lengthValue[0] && !formattedText(lengthValue[0]);
    case "ISBLANK":
      return null === lengthValue[0] || void 0 === lengthValue[0] || "" === lengthValue[0];
    case "ISERROR":
      return formattedText(lengthValue[0]);
    case "ISNA":
      return /^#N\/A!?$/i.test(lengthValue[0]);
    case "NA":
      return "#N/A!";
    case "MATCH":
      var memberValue3: DynamicValue = lengthValue[0],
        computedValue12: DynamicValue = resolveValue2(lengthValue[1]),
        selectedValue7: DynamicValue = void 0 === lengthValue[2] ? 1 : isFiniteResult(lengthValue[2]),
        fieldValue: DynamicValue = -1;
      if (selectedValue7 === 0) fieldValue = computedValue12.findIndex(function (entryItem?: DynamicValue) {
        return "string" == typeof memberValue3 ? resolveValue5(entryItem, memberValue3) : formattedText4(entryItem, memberValue3, "=");
      });else {
        if (selectedValue7 !== 1 && -1 !== selectedValue7) return "#N/A!";
        computedValue12.forEach(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
          formattedText4(entryItem, memberValue3, selectedValue7 === 1 ? "<=" : ">=") && (fieldValue = itemIndex);
        });
      }
      return fieldValue < 0 ? "#N/A!" : fieldValue + 1;
    case "INDEX":
      var selectedValue8: DynamicValue = Array.isArray(lengthValue[0]) ? lengthValue[0] : [[lengthValue[0]]],
        selectedValue9: DynamicValue = selectedValue8.some(Array.isArray) ? selectedValue8 : selectedValue8.map(function (entryItem?: DynamicValue) {
          return [entryItem];
        }),
        computedValue13: DynamicValue = Math.trunc(isFiniteResult(lengthValue[1])) - 1,
        selectedValue10: DynamicValue = void 0 === lengthValue[2] ? 0 : Math.trunc(isFiniteResult(lengthValue[2])) - 1;
      return selectedValue9.length === 1 && void 0 === lengthValue[2] && (selectedValue10 = computedValue13, computedValue13 = 0), computedValue13 >= 0 && computedValue13 < selectedValue9.length && selectedValue10 >= 0 && selectedValue10 < selectedValue9[computedValue13].length ? selectedValue9[computedValue13][selectedValue10] : "#REF!";
    case "VLOOKUP":
      var memberValue4: DynamicValue = lengthValue[0],
        selectedValue11: DynamicValue = Array.isArray(lengthValue[1]) ? lengthValue[1] : [],
        computedValue14: DynamicValue = Math.floor(isFiniteResult(lengthValue[2])) - 1,
        selectedValue12: DynamicValue = void 0 !== lengthValue[3] && isFiniteResult(lengthValue[3]) === 0,
        derivedList3: DynamicValue = selectedValue11.filter(function (entryItem?: DynamicValue) {
          return Array.isArray(entryItem);
        }),
        selectedValue13: DynamicValue = selectedValue12 ? derivedList3.find(function (entryItem?: DynamicValue) {
          return "string" == typeof memberValue4 ? resolveValue5(entryItem[0], memberValue4) : formattedText4(entryItem[0], memberValue4, "=");
        }) : derivedList3.filter(function (entryItem?: DynamicValue) {
          return formattedText4(entryItem[0], memberValue4, "<=");
        }).pop();
      return computedValue14 < 0 ? "#VALUE!" : derivedList3.length && computedValue14 >= derivedList3[0].length ? "#REF!" : selectedValue13 ? selectedValue13[computedValue14] : "#N/A!";
    case "FIRST":
      return void 0 === computedValue[0] ? "" : computedValue[0];
    case "LAST":
      return void 0 === computedValue[computedValue.length - 1] ? "" : computedValue[computedValue.length - 1];
    case "DELTA":
      var computedValue15: DynamicValue = resolveValue3(computedValue);
      return computedValue15.length ? computedValue15[computedValue15.length - 1] - computedValue15[0] : "";
    default:
      return "#NAME!";
  }
}
function getCellResult(recordItem?: DynamicValue, getNameValue?: DynamicValue): DynamicValue {
  if (!recordItem) return false;
  if ("literal" === recordItem.type) return recordItem.value;
  if ("name" === recordItem.type) return getNameValue.getName ? getNameValue.getName(recordItem.value) : "#NAME!";
  if ("reference" === recordItem.type) return getNameValue.getCell(recordItem.reference.row, recordItem.reference.column, recordItem.sheet);
  if ("range" === recordItem.type) return getNameValue.getRange(recordItem.start, recordItem.end, recordItem.sheet);
  if ("unary" === recordItem.type) {
    var computedValue: DynamicValue = getCellResult(recordItem.value, getNameValue);
    return formattedText(computedValue) ? computedValue : formattedText2("-" === recordItem.operator ? -isFiniteResult(computedValue) : isFiniteResult(computedValue));
  }
  if ("function" === recordItem.type) {
    if ("IF" === recordItem.name) {
      var computedValue2: DynamicValue = getCellResult(recordItem.args[0], getNameValue);
      return formattedText(computedValue2) ? computedValue2 : getCellResult(computedValue2 ? recordItem.args[1] : recordItem.args[2], getNameValue);
    }
    if ("IFERROR" === recordItem.name || "IFNA" === recordItem.name) {
      var computedValue3: DynamicValue = getCellResult(recordItem.args[0], getNameValue);
      return ("IFERROR" === recordItem.name ? formattedText(computedValue3) : /^#N\/A!?$/i.test(computedValue3)) ? getCellResult(recordItem.args[1], getNameValue) : computedValue3;
    }
    if ("SWITCH" === recordItem.name) {
      var computedValue4: DynamicValue = getCellResult(recordItem.args[0], getNameValue);
      if (formattedText(computedValue4)) return computedValue4;
      for (var numericValue: DynamicValue = 1; numericValue + 1 < recordItem.args.length; numericValue += 2) {
        var computedValue5: DynamicValue = getCellResult(recordItem.args[numericValue], getNameValue);
        if (formattedText(computedValue5)) return computedValue5;
        if (formattedText4(computedValue4, computedValue5, "=")) return getCellResult(recordItem.args[numericValue + 1], getNameValue);
      }
      return recordItem.args.length % 2 == 0 ? getCellResult(recordItem.args[recordItem.args.length - 1], getNameValue) : "#N/A!";
    }
    if ("TAG" === recordItem.name || "TAGTIME" === recordItem.name) {
      var derivedList: DynamicValue = recordItem.args.map(function (entryItem?: DynamicValue) {
        return "name" === entryItem.type ? entryItem.value : getCellResult(entryItem, getNameValue);
      });
      return resolveValue2(derivedList).find(formattedText) || formattedText2(minResult(recordItem.name, derivedList, getNameValue));
    }
    var derivedList2: DynamicValue = recordItem.args.map(function (entryItem?: DynamicValue) {
      return getCellResult(entryItem, getNameValue);
    });
    if (!["ISERROR", "ISNA", "ISNUMBER", "ISTEXT", "ISBLANK", "COUNT", "COUNTA", "COUNTIF", "COUNTIFS", "SUMIF", "SUMIFS", "AVERAGEIF", "AVERAGEIFS", "INDEX"].includes(recordItem.name)) {
      var findValue: DynamicValue = resolveValue2(derivedList2).find(formattedText);
      if (findValue) return findValue;
    }
    return formattedText2(minResult(recordItem.name, derivedList2, getNameValue));
  }
  var computedValue6: DynamicValue = getCellResult(recordItem.left, getNameValue),
    computedValue7: DynamicValue = getCellResult(recordItem.right, getNameValue);
  return formattedText(computedValue6) ? computedValue6 : formattedText(computedValue7) ? computedValue7 : ["=", "<>", "<", ">", "<=", ">="].includes(recordItem.operator) ? formattedText4(computedValue6, computedValue7, recordItem.operator) : "&" === recordItem.operator ? "".concat(null == computedValue6 ? "" : computedValue6).concat(null == computedValue7 ? "" : computedValue7) : "+" === recordItem.operator ? formattedText2(isFiniteResult(computedValue6) + isFiniteResult(computedValue7)) : "-" === recordItem.operator ? formattedText2(isFiniteResult(computedValue6) - isFiniteResult(computedValue7)) : "*" === recordItem.operator ? formattedText2(isFiniteResult(computedValue6) * isFiniteResult(computedValue7)) : "/" === recordItem.operator ? isFiniteResult(computedValue7) === 0 ? "#DIV/0!" : formattedText2(isFiniteResult(computedValue6) / isFiniteResult(computedValue7)) : formattedText2(Math.pow(isFiniteResult(computedValue6), isFiniteResult(computedValue7)));
}
function evaluateFormulaExpression(fieldValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  try {
    return formattedText2(getCellResult(pushResult(fieldValue), mergeRecords(mergeRecords({}, selectedValue), {}, {
      getCell: selectedValue.getCell || function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue) {
        return fieldValue3 ? "#REF!" : "";
      },
      getRange: selectedValue.getRange || function (rowValue?: DynamicValue, rowValue2?: DynamicValue, fieldValue?: DynamicValue) {
        var itemList: DynamicValue = [];
        if ((Math.abs(rowValue2.row - rowValue.row) + 1) * (Math.abs(rowValue2.column - rowValue.column) + 1) > 1000000) return "#NUM!";
        for (var minValue: DynamicValue = Math.min(rowValue.row, rowValue2.row); minValue <= Math.max(rowValue.row, rowValue2.row); minValue += 1) {
          for (var itemList2: DynamicValue = [], minValue2: DynamicValue = Math.min(rowValue.column, rowValue2.column); minValue2 <= Math.max(rowValue.column, rowValue2.column); minValue2 += 1) itemList2.push(selectedValue.getCell ? selectedValue.getCell(minValue, minValue2, fieldValue) : fieldValue ? "#REF!" : "");
          itemList.push(itemList2);
        }
        return itemList;
      }
    })));
  } catch (fieldValue) {
    return "#ERROR!";
  }
}
function resolveValue6(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return Object.prototype.hasOwnProperty.call(fieldValue || {}, fieldValue2);
}
function fromResult(fieldValue?: DynamicValue, fieldValue2?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
  return Array.from(new Set(["modelDataUuid", "dataUuid", "tagUuid", "tagId", "pointUuid", "dataName", "tagName"].concat(toArray(Array.isArray(selectedValue) ? selectedValue : [])))).some(function (entryItem?: DynamicValue) {
    return resolveValue6(fieldValue, entryItem) && String(fieldValue[entryItem]) === String(fieldValue2);
  });
}
function resolveValue7(fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue, fieldValue5?: DynamicValue) {
  var selectedValue: DynamicValue = Array.isArray(fieldValue) ? fieldValue : [],
    selectedValue2: DynamicValue = selectedValue[Math.min(Math.max(Number(fieldValue3) - fieldValue4, 0), Math.max(selectedValue.length - 1, 0))] || selectedValue[0] || {};
  return null == fieldValue2 || "" === fieldValue2 || "string" != typeof fieldValue2 || resolveValue6(selectedValue2, fieldValue2) || fromResult(selectedValue2, fieldValue2, fieldValue5) ? selectedValue2 : selectedValue.find(function (entryItem?: DynamicValue) {
    return fromResult(entryItem, fieldValue2, fieldValue5);
  }) || null;
}
function createFieldDisplayResolver(fieldValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
    selectedValue2: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  return {
    getTag: function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
      var computedValue: DynamicValue = resolveValue7(fieldValue, fieldValue, fieldValue2, selectedValue, selectedValue2.identityFields);
      return computedValue ? function (fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
        if (!fieldValue) return "";
        if (itemIndex && "string" == typeof itemIndex && resolveValue6(fieldValue, itemIndex)) return fieldValue[itemIndex];
        for (var numericValue: DynamicValue = 0, itemList: DynamicValue = ["dataValue", "value", "currentValue", "realValue", "aggregateValue"]; numericValue < itemList.length; numericValue++) {
          var numericValue12Value: DynamicValue = itemList[numericValue];
          if (resolveValue6(fieldValue, numericValue12Value)) return fieldValue[numericValue12Value];
        }
        var findValue: DynamicValue = Object.keys(fieldValue || {}).find(function (entryItem?: DynamicValue) {
          return !entryItem.startsWith("_") && Number.isFinite(Number(fieldValue[entryItem]));
        });
        return findValue ? fieldValue[findValue] : "";
      }(computedValue, fieldValue) : "#N/A!";
    },
    getTagTime: function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
      var computedValue: DynamicValue = resolveValue7(fieldValue, fieldValue, fieldValue2, selectedValue, selectedValue2.identityFields);
      return computedValue ? function (fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
        if (!fieldValue) return "";
        if (itemIndex && "string" == typeof itemIndex && /time|date/i.test(itemIndex) && resolveValue6(fieldValue, itemIndex)) return fieldValue[itemIndex];
        for (var numericValue: DynamicValue = 0, itemList: DynamicValue = ["recordTime", "updateTime", "happenTime", "time", "timestamp"]; numericValue < itemList.length; numericValue++) {
          var numericValue13Value: DynamicValue = itemList[numericValue];
          if (resolveValue6(fieldValue, numericValue13Value)) return fieldValue[numericValue13Value];
        }
        return "";
      }(computedValue, fieldValue) : "#N/A!";
    }
  };
}
function createWorkbookReferenceResolver(sheetsValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    selectedValue2: DynamicValue = sheetsValue && sheetsValue.sheets || {},
    valueMap: DynamicValue = new Map(),
    valueSet: DynamicValue = new Set(),
    valueMap2: DynamicValue = new Map();
  Object.keys(selectedValue2).forEach(function (entryItem?: DynamicValue) {
    valueMap2.set(String(entryItem).toLowerCase(), entryItem);
    selectedValue2[entryItem] && selectedValue2[entryItem].name && valueMap2.set(String(selectedValue2[entryItem].name).toLowerCase(), entryItem);
  });
  var handleAction: DynamicValue = function (fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue) {
    var value43Value: DynamicValue = selectedValue2[fieldValue2];
    if (!value43Value || fieldValue3 < 0 || fieldValue4 < 0 || fieldValue3 > 1048575 || fieldValue4 > 16383) return "#REF!";
    var serializedData: DynamicValue = JSON.stringify([fieldValue2, fieldValue3, fieldValue4]);
    if (valueMap.has(serializedData)) return valueMap.get(serializedData);
    if (valueSet.has(serializedData)) return "#REF!";
    valueSet.add(serializedData);
    var fieldValue: DynamicValue,
      selectedValue: DynamicValue = value43Value.cellData && value43Value.cellData[fieldValue3] ? value43Value.cellData[fieldValue3][fieldValue4] : null,
      selectedValue2: DynamicValue = (fieldValue = selectedValue) ? Object.prototype.hasOwnProperty.call(fieldValue, "v") ? fieldValue.v : fieldValue.p && fieldValue.p.body && "string" == typeof fieldValue.p.body.dataStream ? fieldValue.p.body.dataStream.replace(/\r\n$/, "") : "" : "",
      handleAction: DynamicValue = function (fieldValue?: DynamicValue) {
        return void 0 === fieldValue ? fieldValue2 : valueMap2.get(String(fieldValue).toLowerCase());
      },
      handleAction2: DynamicValue = function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue) {
        return handleAction(handleAction(fieldValue3), fieldValue, fieldValue2);
      };
    return selectedValue && selectedValue.f && (selectedValue2 = evaluateFormulaExpression(selectedValue.f, mergeRecords(mergeRecords({}, selectedValue), {}, {
      formulaRow: fieldValue3,
      formulaSheet: fieldValue2,
      getCell: handleAction2,
      getRange: function (rowValue?: DynamicValue, rowValue2?: DynamicValue, fieldValue?: DynamicValue) {
        if ((Math.abs(rowValue2.row - rowValue.row) + 1) * (Math.abs(rowValue2.column - rowValue.column) + 1) > 1000000) return "#NUM!";
        if (!selectedValue2[handleAction(fieldValue)]) return "#REF!";
        for (var itemList: DynamicValue = [], minValue: DynamicValue = Math.min(rowValue.row, rowValue2.row); minValue <= Math.max(rowValue.row, rowValue2.row); minValue += 1) {
          for (var itemList2: DynamicValue = [], minValue2: DynamicValue = Math.min(rowValue.column, rowValue2.column); minValue2 <= Math.max(rowValue.column, rowValue2.column); minValue2 += 1) itemList2.push(handleAction2(minValue, minValue2, fieldValue));
          itemList.push(itemList2);
        }
        return itemList;
      }
    }))), valueSet.delete(serializedData), valueMap.set(serializedData, selectedValue2), selectedValue2;
  };
  return Object.keys(selectedValue2).forEach(function (entryItem?: DynamicValue) {
    var item34Value: DynamicValue = selectedValue2[entryItem];
    item34Value && Object.keys(item34Value.cellData || {}).forEach(function (entryItem?: DynamicValue) {
      Object.keys(item34Value.cellData[entryItem] || {}).forEach(function (entryItem?: DynamicValue) {
        var item36Value: DynamicValue = item34Value.cellData[entryItem][entryItem];
        item36Value && item36Value.f && (item36Value.v = handleAction(entryItem, Number(entryItem), Number(entryItem)));
      });
    });
  }), sheetsValue;
}
export { evaluateFormulaExpression };
export { createFieldDisplayResolver };
export { createWorkbookReferenceResolver };