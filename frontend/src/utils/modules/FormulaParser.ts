import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection"; // Recovered webpack module 18df from chunk-113db975.
// Extracted shared module 18df
import { toArray } from "@/utils/common/collection";
import { toPair } from "@/utils/common/collection";
var literalValue: DynamicValue = /^\$?([A-Z]{1,3})\$?(\d+)$/,
  literalValueSecondary: DynamicValue = /^#(?:ERROR!|VALUE!|REF!|DIV\/0!|NAME[!?]|N\/A!?|NUM!|NULL!|SPILL!|CALC!|CYCLE!)$/i;
function formattedText(itemValue?: DynamicValue) {
  return "string" == typeof itemValue && literalValueSecondary.test(itemValue);
}
function splitResult(splitValue?: DynamicValue) {
  return splitValue.split("").reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return 26 * accumulator + currentItem.charCodeAt(0) - 64;
  }, 0) - 1;
}
function resolveValue(currentFieldValue?: DynamicValue) {
  var execValue: DynamicValue = literalValue.exec(String(currentFieldValue || "").toUpperCase());
  return !execValue || Number(execValue[2]) < 1 || Number(execValue[2]) > 1048576 || splitResult(execValue[1]) > 16383 ? null : {
    row: Number(execValue[2]) - 1,
    column: splitResult(execValue[1])
  };
}
function pushResult(entryValue?: DynamicValue) {
  var computedValue: DynamicValue = function (dataValue?: DynamicValue) {
      for (var itemList: DynamicValue[] = [], numericValueSecondary = 0, normalizedText = String(dataValue || "").trim().replace(/^=/, ""); numericValueSecondary < normalizedText.length;) {
        var numericValue2Value: DynamicValue = normalizedText[numericValueSecondary];
        if (/\s/.test(numericValue2Value)) numericValueSecondary += 1;else {
          if ("\"" !== numericValue2Value) {
            var matchValue: DynamicValue = normalizedText.slice(numericValueSecondary).match(/^#(?:DIV\/0!|N\/A!?|NAME[!?]|[A-Z]+!)/i);
            if (matchValue) {
              itemList.push({
                type: "value",
                value: matchValue[0].toUpperCase()
              });
              numericValueSecondary += matchValue[0].length;
            } else {
              var selectedValue: DynamicValue = normalizedText.slice(numericValueSecondary).match(/^'((?:[^']|'')*)'!\s*/) || normalizedText.slice(numericValueSecondary).match(/^([A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*)!\s*/);
              if (selectedValue) {
                itemList.push({
                  type: "sheet",
                  value: selectedValue[1].replace(/''/g, "'")
                });
                numericValueSecondary += selectedValue[0].length;
              } else {
                var matchValueSecondary: DynamicValue = normalizedText.slice(numericValueSecondary).match(/^\$?[A-Za-z]{1,3}\$?\d+(?![A-Za-z0-9_.$\u0080-\uFFFF])/);
                if (matchValueSecondary) {
                  itemList.push({
                    type: "reference",
                    value: matchValueSecondary[0]
                  });
                  numericValueSecondary += matchValueSecondary[0].length;
                } else {
                  var matchValueTertiary: DynamicValue = normalizedText.slice(numericValueSecondary).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?/);
                  if (matchValueTertiary) {
                    itemList.push({
                      type: "value",
                      value: Number(matchValueTertiary[0])
                    });
                    numericValueSecondary += matchValueTertiary[0].length;
                  } else {
                    var matchValueQuaternary: DynamicValue = normalizedText.slice(numericValueSecondary).match(/^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*/);
                    if (matchValueQuaternary) {
                      itemList.push({
                        type: "identifier",
                        value: matchValueQuaternary[0]
                      });
                      numericValueSecondary += matchValueQuaternary[0].length;
                    } else {
                      var matchValueQuinary: DynamicValue = normalizedText.slice(numericValueSecondary).match(/^(<=|>=|<>|=)/);
                      if (matchValueQuinary) {
                        itemList.push({
                          type: "operator",
                          value: matchValueQuinary[0]
                        });
                        numericValueSecondary += matchValueQuinary[0].length;
                      } else {
                        if (!"+-*/^(),:<>%&;".includes(numericValue2Value)) throw new Error("unexpected character: ".concat(numericValue2Value));
                        itemList.push({
                          type: "operator",
                          value: ";" === numericValue2Value ? "," : numericValue2Value
                        });
                        numericValueSecondary += 1;
                      }
                    }
                  }
                }
              }
            }
          } else {
            var textPayload = "";
            for (numericValueSecondary += 1; numericValueSecondary < normalizedText.length;) if ("\"" !== normalizedText[numericValueSecondary] || "\"" !== normalizedText[numericValueSecondary + 1]) {
              if ("\"" === normalizedText[numericValueSecondary]) break;
              textPayload += normalizedText[numericValueSecondary];
              numericValueSecondary += 1;
            } else {
              textPayload += "\"";
              numericValueSecondary += 2;
            }
            if ("\"" !== normalizedText[numericValueSecondary]) throw new Error("unterminated string");
            numericValueSecondary += 1;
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
    handleActionSecondary: DynamicValue = function (optionValue?: DynamicValue) {
      return handleAction().value === optionValue && (numericValue += 1, true);
    },
    handleActionTertiary: DynamicValue = function (inputValue?: DynamicValue) {
      if (!handleActionSecondary(inputValue)) throw new Error("expected ".concat(inputValue));
    };
  function createResult(resultValue?: DynamicValue) {
    var computedValueTertiary: DynamicValue = handleAction();
    if ("reference" !== computedValueTertiary.type) throw new Error("cell reference expected");
    numericValue += 1;
    var computedValueQuaternary: DynamicValue = resolveValue(computedValueTertiary.value);
    if (!computedValueQuaternary) return {
      type: "literal",
      value: "#REF!"
    };
    if (!handleActionSecondary(":")) return {
      type: "reference",
      reference: computedValueQuaternary,
      sheet: resultValue
    };
    var localValue: DynamicValue = resultValue;
    "sheet" === handleAction().type && (localValue = handleAction().value, numericValue += 1);
    var computedValueQuinary: DynamicValue = handleAction();
    if ("reference" !== computedValueQuinary.type) throw new Error("range end expected");
    numericValue += 1;
    var computedValueSenary: DynamicValue = resolveValue(computedValueQuinary.value);
    return computedValueSenary && (resultValue || "").toLowerCase() === (localValue || "").toLowerCase() ? {
      type: "range",
      start: computedValueQuaternary,
      end: computedValueSenary,
      sheet: resultValue
    } : {
      type: "literal",
      value: "#REF!"
    };
  }
  function createResultSecondary(): DynamicValue {
    if (handleActionSecondary("+")) return {
      type: "unary",
      operator: "+",
      value: createResultSecondary()
    };
    if (handleActionSecondary("-")) return {
      type: "unary",
      operator: "-",
      value: createResultSecondary()
    };
    for (var computedValueSeptenary: DynamicValue = function () {
      if (handleActionSecondary("(")) {
        var computedValueOctonary: DynamicValue = resolveValueAuxiliary();
        return handleActionTertiary(")"), computedValueOctonary;
      }
      var computedValueNonary: DynamicValue = handleAction();
      if ("sheet" === computedValueNonary.type) return numericValue += 1, createResult(computedValueNonary.value);
      if ("reference" === computedValueNonary.type) return createResult();
      if ("value" === computedValueNonary.type) return numericValue += 1, {
        type: "literal",
        value: computedValueNonary.value
      };
      if ("identifier" !== computedValueNonary.type) throw new Error("value expected");
      if (numericValue += 1, handleActionSecondary("(")) {
        var secondaryUuidList: DynamicValue[] = [];
        if (!handleActionSecondary(")")) {
          do {
            secondaryUuidList.push("," === handleAction().value || ")" === handleAction().value ? {
              type: "literal",
              value: void 0
            } : resolveValueAuxiliary());
          } while (handleActionSecondary(","));
          handleActionTertiary(")");
        }
        return {
          type: "function",
          name: computedValueNonary.value.toUpperCase(),
          args: secondaryUuidList
        };
      }
      return "TRUE" === computedValueNonary.value.toUpperCase() ? {
        type: "literal",
        value: true
      } : "FALSE" === computedValueNonary.value.toUpperCase() ? {
        type: "literal",
        value: false
      } : "NULL" === computedValueNonary.value.toUpperCase() ? {
        type: "literal",
        value: null
      } : {
        type: "name",
        value: computedValueNonary.value
      };
    }(); handleActionSecondary("%");) computedValueSeptenary = {
      type: "binary",
      operator: "/",
      left: computedValueSeptenary,
      right: {
        type: "literal",
        value: 100
      }
    };
    return computedValueSeptenary;
  }
  function resolveValueOctonary(): DynamicValue {
    var computedValueDenary: DynamicValue = createResultSecondary();
    return handleActionSecondary("^") && (computedValueDenary = {
      type: "binary",
      operator: "^",
      left: computedValueDenary,
      right: resolveValueOctonary()
    }), computedValueDenary;
  }
  function resolveValueNonary() {
    for (var computedValueAuxiliary: DynamicValue = resolveValueOctonary(); "*" === handleAction().value || "/" === handleAction().value;) {
      var fieldValue: DynamicValue = handleAction().value;
      numericValue += 1;
      computedValueAuxiliary = {
        type: "binary",
        operator: fieldValue,
        left: computedValueAuxiliary,
        right: resolveValueOctonary()
      };
    }
    return computedValueAuxiliary;
  }
  function resolveValueDenary() {
    for (var computedValueAlternate: DynamicValue = resolveValueNonary(); "+" === handleAction().value || "-" === handleAction().value;) {
      var fieldValueSecondary: DynamicValue = handleAction().value;
      numericValue += 1;
      computedValueAlternate = {
        type: "binary",
        operator: fieldValueSecondary,
        left: computedValueAlternate,
        right: resolveValueNonary()
      };
    }
    return computedValueAlternate;
  }
  function resolveValueAuxiliary() {
    for (var computedValueBackup: DynamicValue = resolveValueAlternate(); ["=", "<>", "<", ">", "<=", ">="].includes(handleAction().value);) {
      var fieldValueTertiary: DynamicValue = handleAction().value;
      numericValue += 1;
      computedValueBackup = {
        type: "binary",
        operator: fieldValueTertiary,
        left: computedValueBackup,
        right: resolveValueAlternate()
      };
    }
    return computedValueBackup;
  }
  function resolveValueAlternate() {
    for (var computedValueCached: DynamicValue = resolveValueDenary(); handleActionSecondary("&");) computedValueCached = {
      type: "binary",
      operator: "&",
      left: computedValueCached,
      right: resolveValueDenary()
    };
    return computedValueCached;
  }
  var computedValueSecondary: DynamicValue = resolveValueAuxiliary();
  if ("eof" !== handleAction().type) throw new Error("unexpected token");
  return computedValueSecondary;
}
function resolveValueSecondary(cellValue?: DynamicValue) {
  for (var itemListTertiary: DynamicValue[] = [], itemListQuaternary = [cellValue]; itemListQuaternary.length;) {
    var popValue: DynamicValue = itemListQuaternary.pop();
    if (Array.isArray(popValue)) {
      for (var computedValueCandidate: DynamicValue = popValue.length - 1; computedValueCandidate >= 0; computedValueCandidate -= 1) itemListQuaternary.push(popValue[computedValueCandidate]);
    } else itemListTertiary.push(popValue);
  }
  return itemListTertiary;
}
function isFiniteResult(payloadValue?: DynamicValue): DynamicValue {
  if (Array.isArray(payloadValue)) return isFiniteResult(resolveValueSecondary(payloadValue)[0]);
  if ("boolean" == typeof payloadValue) return payloadValue ? 1 : 0;
  if (null == payloadValue || "" === payloadValue) return 0;
  var numericValueTertiary: DynamicValue = Number(payloadValue);
  return Number.isFinite(numericValueTertiary) ? numericValueTertiary : NaN;
}
function formattedTextSecondary(fieldValueQuaternary?: DynamicValue) {
  return "number" != typeof fieldValueQuaternary ? fieldValueQuaternary : Number.isNaN(fieldValueQuaternary) ? "#VALUE!" : Number.isFinite(fieldValueQuaternary) ? Object.is(fieldValueQuaternary, -0) ? 0 : fieldValueQuaternary : "#NUM!";
}
function numberResult(fieldValueQuinary?: DynamicValue, fieldValueSenary?: DynamicValue) {
  var derivedList: DynamicValue = String(fieldValueQuinary).split("e"),
    computedValueCaptured: DynamicValue = toPair(derivedList, 2),
    memberValue: DynamicValue = computedValueCaptured[0],
    memberValueSecondary: DynamicValue = computedValueCaptured[1],
    selectedValueSecondary: DynamicValue = void 0 === memberValueSecondary ? "0" : memberValueSecondary;
  return Number("".concat(memberValue, "e").concat(Number(selectedValueSecondary) + fieldValueSenary));
}
function formattedTextTertiary(fieldValueSeptenary?: DynamicValue, fieldValueOctonary?: DynamicValue, fieldValueNonary?: DynamicValue) {
  var computedValueCombined: DynamicValue = isFiniteResult(fieldValueSeptenary),
    truncValue: DynamicValue = Math.trunc(isFiniteResult(void 0 === fieldValueOctonary ? 0 : fieldValueOctonary));
  if (!Number.isFinite(computedValueCombined) || !Number.isFinite(truncValue)) return "#VALUE!";
  if (truncValue > 308) return computedValueCombined;
  if (truncValue < -308) return 0;
  var computedValueCompact: DynamicValue = numberResult(Math.abs(computedValueCombined), truncValue);
  if (!Number.isFinite(computedValueCompact)) return computedValueCombined;
  var selectedValueTertiary: DynamicValue = "up" === fieldValueNonary ? Math.ceil(computedValueCompact) : "down" === fieldValueNonary ? Math.floor(computedValueCompact) : Math.round(computedValueCompact);
  return formattedTextSecondary(Math.sign(computedValueCombined) * numberResult(selectedValueTertiary, -truncValue));
}
function resolveValueTertiary(fieldValueDenary?: DynamicValue) {
  return resolveValueSecondary(fieldValueDenary).filter(function (entryItem?: DynamicValue) {
    return !formattedText(entryItem) && "" !== entryItem && null != entryItem;
  }).map(isFiniteResult).filter(function (entryItemSecondary?: DynamicValue) {
    return !Number.isNaN(entryItemSecondary);
  });
}
function formattedTextQuaternary(toLowerCaseValue?: DynamicValue, toLowerCaseValueSecondary?: DynamicValue, fieldValueAuxiliary?: DynamicValue) {
  var selectedValueQuaternary: DynamicValue = "string" == typeof toLowerCaseValue ? toLowerCaseValue.toLowerCase() : toLowerCaseValue,
    selectedValueQuinary: DynamicValue = "string" == typeof toLowerCaseValueSecondary ? toLowerCaseValueSecondary.toLowerCase() : toLowerCaseValueSecondary;
  return "=" === fieldValueAuxiliary ? selectedValueQuaternary === selectedValueQuinary : "<>" === fieldValueAuxiliary ? selectedValueQuaternary !== selectedValueQuinary : "<" === fieldValueAuxiliary ? selectedValueQuaternary < selectedValueQuinary : ">" === fieldValueAuxiliary ? selectedValueQuaternary > selectedValueQuinary : "<=" === fieldValueAuxiliary ? selectedValueQuaternary <= selectedValueQuinary : selectedValueQuaternary >= selectedValueQuinary;
}
function resolveValueQuaternary(fieldValueAlternate?: DynamicValue, fieldValueBackup?: DynamicValue) {
  var stringValue: DynamicValue = String(null == fieldValueBackup ? "" : fieldValueBackup),
    execValueSecondary: DynamicValue = /^(<>|<=|>=|=|<|>)(.*)$/.exec(stringValue),
    selectedValueSenary: DynamicValue = execValueSecondary ? execValueSecondary[2] : stringValue,
    numericValueQuaternary: DynamicValue = Number(fieldValueAlternate),
    numericValueQuinary: DynamicValue = Number(selectedValueSenary),
    selectedValueSeptenary: DynamicValue = Number.isFinite(numericValueQuaternary) && "" !== selectedValueSenary.trim() ? numericValueQuaternary : fieldValueAlternate,
    selectedValueOctonary: DynamicValue = Number.isFinite(numericValueQuinary) && "" !== selectedValueSenary.trim() ? numericValueQuinary : selectedValueSenary;
  if ((!execValueSecondary || "=" === execValueSecondary[1] || "<>" === execValueSecondary[1]) && /[*?~]/.test(selectedValueSenary)) {
    var computedValueComputed: DynamicValue = resolveValueQuinary(fieldValueAlternate, selectedValueSenary);
    return execValueSecondary && "<>" === execValueSecondary[1] ? !computedValueComputed : computedValueComputed;
  }
  return formattedTextQuaternary(selectedValueSeptenary, selectedValueOctonary, execValueSecondary ? execValueSecondary[1] : "=");
}
function isNaNResult(fieldValueCached?: DynamicValue) {
  if (null == fieldValueCached || "" === fieldValueCached) return null;
  var selectedValueNonary: DynamicValue = "number" == typeof fieldValueCached ? new Date(new Date(1899, 11, 30).getTime() + 86400000 * fieldValueCached) : new Date(fieldValueCached);
  return Number.isNaN(selectedValueNonary.getTime()) ? null : selectedValueNonary;
}
function resolveValueQuinary(fieldValueCandidate?: DynamicValue, fieldValueCaptured?: DynamicValue) {
  for (var textPayloadSecondary: DynamicValue = "", stringValueSecondary = String(fieldValueCaptured), numericValueSenary = 0; numericValueSenary < stringValueSecondary.length; numericValueSenary += 1) {
    var numericValue6Value: DynamicValue = stringValueSecondary[numericValueSenary];
    if ("~" === numericValue6Value && numericValueSenary + 1 < stringValueSecondary.length) numericValue6Value = stringValueSecondary[++numericValueSenary];else {
      if ("*" === numericValue6Value || "?" === numericValue6Value) {
        textPayloadSecondary += "*" === numericValue6Value ? ".*" : ".";
        continue;
      }
    }
    textPayloadSecondary += numericValue6Value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp("^".concat(textPayloadSecondary, "$"), "i").test(String(fieldValueCandidate));
}
function minResult(fieldValueCombined?: DynamicValue, lengthValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueDenary: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    computedValueContextual: DynamicValue = resolveValueSecondary(lengthValue);
  switch (fieldValueCombined) {
    case "TAG":
      return selectedValueDenary.getTag ? selectedValueDenary.getTag(lengthValue[0], selectedValueDenary.formulaRow) : "#N/A!";
    case "TAGTIME":
      return selectedValueDenary.getTagTime ? selectedValueDenary.getTagTime(lengthValue[0], selectedValueDenary.formulaRow) : "";
    case "SUM":
      return resolveValueTertiary(computedValueContextual).reduce(function (accumulatorSecondary?: DynamicValue, currentItemSecondary?: DynamicValue) {
        return accumulatorSecondary + currentItemSecondary;
      }, 0);
    case "AVG":
    case "AVERAGE":
      var computedValueCurrent: DynamicValue = resolveValueTertiary(computedValueContextual);
      return computedValueCurrent.length ? computedValueCurrent.reduce(function (accumulatorTertiary?: DynamicValue, currentItemTertiary?: DynamicValue) {
        return accumulatorTertiary + currentItemTertiary;
      }, 0) / computedValueCurrent.length : "#DIV/0!";
    case "MIN":
      var computedValueDerived: DynamicValue = resolveValueTertiary(computedValueContextual);
      return computedValueDerived.length ? computedValueDerived.reduce(function (accumulatorQuaternary?: DynamicValue, currentItemQuaternary?: DynamicValue) {
        return Math.min(accumulatorQuaternary, currentItemQuaternary);
      }, 1 / 0) : 0;
    case "MAX":
      var computedValueDetailed: DynamicValue = resolveValueTertiary(computedValueContextual);
      return computedValueDetailed.length ? computedValueDetailed.reduce(function (accumulatorQuinary?: DynamicValue, currentItemQuinary?: DynamicValue) {
        return Math.max(accumulatorQuinary, currentItemQuinary);
      }, -1 / 0) : 0;
    case "COUNT":
      return computedValueContextual.filter(function (entryItemTertiary?: DynamicValue) {
        return null != entryItemTertiary && "" !== entryItemTertiary && !formattedText(entryItemTertiary) && !Number.isNaN(isFiniteResult(entryItemTertiary));
      }).length;
    case "COUNTA":
      return computedValueContextual.filter(function (entryItemQuaternary?: DynamicValue) {
        return null != entryItemQuaternary && "" !== entryItemQuaternary;
      }).length;
    case "COUNTIF":
      return formattedText(lengthValue[1]) ? lengthValue[1] : resolveValueSecondary(lengthValue[0]).filter(function (entryItemQuinary?: DynamicValue) {
        return resolveValueQuaternary(entryItemQuinary, lengthValue[1]);
      }).length;
    case "SUMIF":
      var computedValueEffective: DynamicValue = resolveValueSecondary(lengthValue[0]),
        selectedValueAuxiliary: DynamicValue = void 0 === lengthValue[2] ? computedValueEffective : resolveValueSecondary(lengthValue[2]);
      if (formattedText(lengthValue[1])) return lengthValue[1];
      var flatMapValue: DynamicValue = computedValueEffective.flatMap(function (fieldValueCompact?: DynamicValue, itemIndex?: DynamicValue) {
        return resolveValueQuaternary(fieldValueCompact, lengthValue[1]) ? [selectedValueAuxiliary[itemIndex]] : [];
      });
      return flatMapValue.find(formattedText) || resolveValueTertiary(flatMapValue).reduce(function (accumulatorSenary?: DynamicValue, currentItemSenary?: DynamicValue) {
        return accumulatorSenary + currentItemSenary;
      }, 0);
    case "COUNTIFS":
      if (lengthValue.length < 2 || lengthValue.length % 2 != 0) return "#VALUE!";
      for (var itemListQuinary: DynamicValue[] = [], numericValueSeptenary = 0; numericValueSeptenary + 1 < lengthValue.length; numericValueSeptenary += 2) itemListQuinary.push({
        range: resolveValueSecondary(lengthValue[numericValueSeptenary]),
        criteria: lengthValue[numericValueSeptenary + 1]
      });
      if (itemListQuinary.some(function (entryItemSenary?: DynamicValue) {
        return formattedText(entryItemSenary.criteria);
      })) return itemListQuinary.find(function (entryItemSeptenary?: DynamicValue) {
        return formattedText(entryItemSeptenary.criteria);
      }).criteria;
      if (itemListQuinary.some(function (entryItemOctonary?: DynamicValue) {
        return entryItemOctonary.range.length !== itemListQuinary[0].range.length;
      })) return "#VALUE!";
      var selectedValueAlternate: DynamicValue = itemListQuinary.length ? Math.max.apply(Math, toArray(itemListQuinary.map(function (entryItemNonary?: DynamicValue) {
        return entryItemNonary.range.length;
      }))) : 0;
      return Array.from({
        length: selectedValueAlternate
      }, function (fieldValueComputed?: DynamicValue, itemIndexSecondary?: DynamicValue) {
        return itemListQuinary.every(function (entryItemDenary?: DynamicValue) {
          return resolveValueQuaternary(entryItemDenary.range[itemIndexSecondary], entryItemDenary.criteria);
        });
      }).filter(Boolean).length;
    case "SUMIFS":
      if (lengthValue.length < 3 || lengthValue.length % 2 != 1) return "#VALUE!";
      for (var computedValueExpanded: DynamicValue = resolveValueSecondary(lengthValue[0]), itemListSenary: DynamicValue[] = [], numericValueOctonary = 1; numericValueOctonary + 1 < lengthValue.length; numericValueOctonary += 2) itemListSenary.push({
        range: resolveValueSecondary(lengthValue[numericValueOctonary]),
        criteria: lengthValue[numericValueOctonary + 1]
      });
      if (itemListSenary.some(function (entryItemAuxiliary?: DynamicValue) {
        return formattedText(entryItemAuxiliary.criteria);
      })) return itemListSenary.find(function (entryItemAlternate?: DynamicValue) {
        return formattedText(entryItemAlternate.criteria);
      }).criteria;
      if (itemListSenary.some(function (entryItemBackup?: DynamicValue) {
        return entryItemBackup.range.length !== computedValueExpanded.length;
      })) return "#VALUE!";
      var derivedListSecondary: DynamicValue = computedValueExpanded.filter(function (entryItemCached?: DynamicValue, itemIndexTertiary?: DynamicValue) {
        return itemListSenary.every(function (entryItemCandidate?: DynamicValue) {
          return resolveValueQuaternary(entryItemCandidate.range[itemIndexTertiary], entryItemCandidate.criteria);
        });
      });
      return derivedListSecondary.find(formattedText) || resolveValueTertiary(derivedListSecondary).reduce(function (accumulatorSeptenary?: DynamicValue, currentItemSeptenary?: DynamicValue) {
        return accumulatorSeptenary + currentItemSeptenary;
      }, 0);
    case "AVERAGEIF":
      var computedValueExtended: DynamicValue = resolveValueSecondary(lengthValue[0]),
        selectedValueBackup: DynamicValue = void 0 === lengthValue[2] ? computedValueExtended : resolveValueSecondary(lengthValue[2]);
      if (formattedText(lengthValue[1])) return lengthValue[1];
      var flatMapValueSecondary: DynamicValue = computedValueExtended.flatMap(function (fieldValueContextual?: DynamicValue, itemIndexQuaternary?: DynamicValue) {
        return resolveValueQuaternary(fieldValueContextual, lengthValue[1]) ? [selectedValueBackup[itemIndexQuaternary]] : [];
      });
      if (flatMapValueSecondary.some(formattedText)) return flatMapValueSecondary.find(formattedText);
      var computedValueFallback: DynamicValue = resolveValueTertiary(flatMapValueSecondary);
      return computedValueFallback.length ? computedValueFallback.reduce(function (accumulatorOctonary?: DynamicValue, currentItemOctonary?: DynamicValue) {
        return accumulatorOctonary + currentItemOctonary;
      }, 0) / computedValueFallback.length : "#DIV/0!";
    case "AVERAGEIFS":
      if (lengthValue.length < 3 || lengthValue.length % 2 != 1) return "#VALUE!";
      for (var computedValueFiltered: DynamicValue = resolveValueSecondary(lengthValue[0]), itemListSeptenary: DynamicValue[] = [], numericValueNonary = 1; numericValueNonary + 1 < lengthValue.length; numericValueNonary += 2) itemListSeptenary.push({
        range: resolveValueSecondary(lengthValue[numericValueNonary]),
        criteria: lengthValue[numericValueNonary + 1]
      });
      if (itemListSeptenary.some(function (entryItemCaptured?: DynamicValue) {
        return formattedText(entryItemCaptured.criteria);
      })) return itemListSeptenary.find(function (entryItemCombined?: DynamicValue) {
        return formattedText(entryItemCombined.criteria);
      }).criteria;
      if (itemListSeptenary.some(function (entryItemCompact?: DynamicValue) {
        return entryItemCompact.range.length !== computedValueFiltered.length;
      })) return "#VALUE!";
      var derivedListTertiary: DynamicValue = computedValueFiltered.filter(function (entryItemComputed?: DynamicValue, itemIndexQuinary?: DynamicValue) {
        return itemListSeptenary.every(function (entryItemContextual?: DynamicValue) {
          return resolveValueQuaternary(entryItemContextual.range[itemIndexQuinary], entryItemContextual.criteria);
        });
      });
      if (derivedListTertiary.some(formattedText)) return derivedListTertiary.find(formattedText);
      var computedValueGrouped: DynamicValue = resolveValueTertiary(derivedListTertiary);
      return computedValueGrouped.length ? computedValueGrouped.reduce(function (accumulatorNonary?: DynamicValue, currentItemNonary?: DynamicValue) {
        return accumulatorNonary + currentItemNonary;
      }, 0) / computedValueGrouped.length : "#DIV/0!";
    case "AND":
      return resolveValueSecondary(lengthValue).every(Boolean);
    case "OR":
      return resolveValueSecondary(lengthValue).some(Boolean);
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
      for (var memberValueTertiary: DynamicValue = lengthValue[0], numericValueDenary = 1; numericValueDenary + 1 < lengthValue.length; numericValueDenary += 2) if (formattedTextQuaternary(memberValueTertiary, lengthValue[numericValueDenary], "=")) return lengthValue[numericValueDenary + 1];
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
      var absValueSecondary: DynamicValue = Math.abs(isFiniteResult(lengthValue[1] || 1));
      return absValueSecondary ? Math.floor(isFiniteResult(lengthValue[0]) / absValueSecondary) * absValueSecondary : 0;
    case "ROUND":
      return formattedTextTertiary(lengthValue[0], lengthValue[1], "nearest");
    case "ROUNDDOWN":
      return formattedTextTertiary(lengthValue[0], lengthValue[1], "down");
    case "ROUNDUP":
      return formattedTextTertiary(lengthValue[0], lengthValue[1], "up");
    case "CONCAT":
    case "CONCATENATE":
      return computedValueContextual.map(function (entryItemCurrent?: DynamicValue) {
        return null == entryItemCurrent ? "" : String(entryItemCurrent);
      }).join("");
    case "LEN":
      return String(null === lengthValue[0] || void 0 === lengthValue[0] ? "" : lengthValue[0]).length;
    case "LEFT":
      return isFiniteResult(lengthValue[1]) < 0 ? "#VALUE!" : String(void 0 === lengthValue[0] || null === lengthValue[0] ? "" : lengthValue[0]).slice(0, void 0 === lengthValue[1] ? 1 : isFiniteResult(lengthValue[1]));
    case "RIGHT":
      var stringValueTertiary: DynamicValue = String(void 0 === lengthValue[0] || null === lengthValue[0] ? "" : lengthValue[0]),
        selectedValueCached: DynamicValue = void 0 === lengthValue[1] ? 1 : isFiniteResult(lengthValue[1]);
      return selectedValueCached < 0 ? "#VALUE!" : stringValueTertiary.slice(Math.max(stringValueTertiary.length - selectedValueCached, 0));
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
      var dateValueSecondary: DynamicValue = new Date();
      return dateValueSecondary.setHours(0, 0, 0, 0), dateValueSecondary.toISOString();
    case "TEXT":
      var memberValueQuaternary: DynamicValue = lengthValue[0],
        stringValueQuaternary: DynamicValue = String(lengthValue[1] || "");
      if (isNaNResult(memberValueQuaternary) && /[ymdhHs]/i.test(stringValueQuaternary)) {
        var computedValueHandled: DynamicValue = isNaNResult(memberValueQuaternary);
        return stringValueQuaternary.replace(/yyyy|yy|mm|m|dd|d|hh|h|ss|s/gi, function (leftItem?: DynamicValue, leftItemSecondary?: DynamicValue) {
          var normalizedTextSecondary: DynamicValue = leftItem[0].toLowerCase(),
            selectedValueDetailed: DynamicValue = "m" === normalizedTextSecondary && (/h[^ymd]*$/i.test(stringValueQuaternary.slice(0, leftItemSecondary)) || /^[^ymdh]*s/i.test(stringValueQuaternary.slice(leftItemSecondary + leftItem.length))),
            selectedValueEffective: DynamicValue = "y" === normalizedTextSecondary ? computedValueHandled.getFullYear() : "m" === normalizedTextSecondary ? selectedValueDetailed ? computedValueHandled.getMinutes() : computedValueHandled.getMonth() + 1 : "d" === normalizedTextSecondary ? computedValueHandled.getDate() : "h" === normalizedTextSecondary ? computedValueHandled.getHours() : computedValueHandled.getSeconds();
          return "y" === normalizedTextSecondary && leftItem.length === 2 ? String(selectedValueEffective).slice(-2) : String(selectedValueEffective).padStart(leftItem.length, "0");
        });
      }
      var execValueTertiary: DynamicValue = /^(#,##)?0(?:\.([0#]+))?(%)?$/.exec(stringValueQuaternary);
      if (execValueTertiary && Number.isFinite(isFiniteResult(memberValueQuaternary))) {
        var selectedValueCandidate: DynamicValue = execValueTertiary[2] || "";
        return (isFiniteResult(memberValueQuaternary) * (execValueTertiary[3] ? 100 : 1)).toLocaleString("en-US", {
          useGrouping: Boolean(execValueTertiary[1]),
          minimumFractionDigits: selectedValueCandidate.replace(/#/g, "").length,
          maximumFractionDigits: selectedValueCandidate.length
        }) + (execValueTertiary[3] || "");
      }
      return String(null == memberValueQuaternary ? "" : memberValueQuaternary);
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
      var memberValueQuinary: DynamicValue = lengthValue[0],
        computedValueIncoming: DynamicValue = resolveValueSecondary(lengthValue[1]),
        selectedValueCaptured: DynamicValue = void 0 === lengthValue[2] ? 1 : isFiniteResult(lengthValue[2]),
        currentFieldValueSecondary: DynamicValue = -1;
      if (selectedValueCaptured === 0) currentFieldValueSecondary = computedValueIncoming.findIndex(function (entryItemDerived?: DynamicValue) {
        return "string" == typeof memberValueQuinary ? resolveValueQuinary(entryItemDerived, memberValueQuinary) : formattedTextQuaternary(entryItemDerived, memberValueQuinary, "=");
      });else {
        if (selectedValueCaptured !== 1 && -1 !== selectedValueCaptured) return "#N/A!";
        computedValueIncoming.forEach(function (entryItemDetailed?: DynamicValue, itemIndexSenary?: DynamicValue) {
          formattedTextQuaternary(entryItemDetailed, memberValueQuinary, selectedValueCaptured === 1 ? "<=" : ">=") && (currentFieldValueSecondary = itemIndexSenary);
        });
      }
      return currentFieldValueSecondary < 0 ? "#N/A!" : currentFieldValueSecondary + 1;
    case "INDEX":
      var selectedValueCombined: DynamicValue = Array.isArray(lengthValue[0]) ? lengthValue[0] : [[lengthValue[0]]],
        selectedValueCompact: DynamicValue = selectedValueCombined.some(Array.isArray) ? selectedValueCombined : selectedValueCombined.map(function (entryItemEffective?: DynamicValue) {
          return [entryItemEffective];
        }),
        computedValueIndexed: DynamicValue = Math.trunc(isFiniteResult(lengthValue[1])) - 1,
        selectedValueComputed: DynamicValue = void 0 === lengthValue[2] ? 0 : Math.trunc(isFiniteResult(lengthValue[2])) - 1;
      return selectedValueCompact.length === 1 && void 0 === lengthValue[2] && (selectedValueComputed = computedValueIndexed, computedValueIndexed = 0), computedValueIndexed >= 0 && computedValueIndexed < selectedValueCompact.length && selectedValueComputed >= 0 && selectedValueComputed < selectedValueCompact[computedValueIndexed].length ? selectedValueCompact[computedValueIndexed][selectedValueComputed] : "#REF!";
    case "VLOOKUP":
      var memberValueSenary: DynamicValue = lengthValue[0],
        selectedValueContextual: DynamicValue = Array.isArray(lengthValue[1]) ? lengthValue[1] : [],
        computedValueJoined: DynamicValue = Math.floor(isFiniteResult(lengthValue[2])) - 1,
        selectedValueCurrent: DynamicValue = void 0 !== lengthValue[3] && isFiniteResult(lengthValue[3]) === 0,
        derivedListQuaternary: DynamicValue = selectedValueContextual.filter(function (entryItemExpanded?: DynamicValue) {
          return Array.isArray(entryItemExpanded);
        }),
        selectedValueDerived: DynamicValue = selectedValueCurrent ? derivedListQuaternary.find(function (entryItemExtended?: DynamicValue) {
          return "string" == typeof memberValueSenary ? resolveValueQuinary(entryItemExtended[0], memberValueSenary) : formattedTextQuaternary(entryItemExtended[0], memberValueSenary, "=");
        }) : derivedListQuaternary.filter(function (entryItemFallback?: DynamicValue) {
          return formattedTextQuaternary(entryItemFallback[0], memberValueSenary, "<=");
        }).pop();
      return computedValueJoined < 0 ? "#VALUE!" : derivedListQuaternary.length && computedValueJoined >= derivedListQuaternary[0].length ? "#REF!" : selectedValueDerived ? selectedValueDerived[computedValueJoined] : "#N/A!";
    case "FIRST":
      return void 0 === computedValueContextual[0] ? "" : computedValueContextual[0];
    case "LAST":
      return void 0 === computedValueContextual[computedValueContextual.length - 1] ? "" : computedValueContextual[computedValueContextual.length - 1];
    case "DELTA":
      var computedValueKeyed: DynamicValue = resolveValueTertiary(computedValueContextual);
      return computedValueKeyed.length ? computedValueKeyed[computedValueKeyed.length - 1] - computedValueKeyed[0] : "";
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
    var computedValueLinked: DynamicValue = getCellResult(recordItem.value, getNameValue);
    return formattedText(computedValueLinked) ? computedValueLinked : formattedTextSecondary("-" === recordItem.operator ? -isFiniteResult(computedValueLinked) : isFiniteResult(computedValueLinked));
  }
  if ("function" === recordItem.type) {
    if ("IF" === recordItem.name) {
      var computedValueLocal: DynamicValue = getCellResult(recordItem.args[0], getNameValue);
      return formattedText(computedValueLocal) ? computedValueLocal : getCellResult(computedValueLocal ? recordItem.args[1] : recordItem.args[2], getNameValue);
    }
    if ("IFERROR" === recordItem.name || "IFNA" === recordItem.name) {
      var computedValueMapped: DynamicValue = getCellResult(recordItem.args[0], getNameValue);
      return ("IFERROR" === recordItem.name ? formattedText(computedValueMapped) : /^#N\/A!?$/i.test(computedValueMapped)) ? getCellResult(recordItem.args[1], getNameValue) : computedValueMapped;
    }
    if ("SWITCH" === recordItem.name) {
      var computedValueMerged: DynamicValue = getCellResult(recordItem.args[0], getNameValue);
      if (formattedText(computedValueMerged)) return computedValueMerged;
      for (var numericValueAuxiliary: DynamicValue = 1; numericValueAuxiliary + 1 < recordItem.args.length; numericValueAuxiliary += 2) {
        var computedValueNested: DynamicValue = getCellResult(recordItem.args[numericValueAuxiliary], getNameValue);
        if (formattedText(computedValueNested)) return computedValueNested;
        if (formattedTextQuaternary(computedValueMerged, computedValueNested, "=")) return getCellResult(recordItem.args[numericValueAuxiliary + 1], getNameValue);
      }
      return recordItem.args.length % 2 == 0 ? getCellResult(recordItem.args[recordItem.args.length - 1], getNameValue) : "#N/A!";
    }
    if ("TAG" === recordItem.name || "TAGTIME" === recordItem.name) {
      var derivedListQuinary: DynamicValue = recordItem.args.map(function (entryItemFiltered?: DynamicValue) {
        return "name" === entryItemFiltered.type ? entryItemFiltered.value : getCellResult(entryItemFiltered, getNameValue);
      });
      return resolveValueSecondary(derivedListQuinary).find(formattedText) || formattedTextSecondary(minResult(recordItem.name, derivedListQuinary, getNameValue));
    }
    var derivedListSenary: DynamicValue = recordItem.args.map(function (entryItemGrouped?: DynamicValue) {
      return getCellResult(entryItemGrouped, getNameValue);
    });
    if (!["ISERROR", "ISNA", "ISNUMBER", "ISTEXT", "ISBLANK", "COUNT", "COUNTA", "COUNTIF", "COUNTIFS", "SUMIF", "SUMIFS", "AVERAGEIF", "AVERAGEIFS", "INDEX"].includes(recordItem.name)) {
      var findValue: DynamicValue = resolveValueSecondary(derivedListSenary).find(formattedText);
      if (findValue) return findValue;
    }
    return formattedTextSecondary(minResult(recordItem.name, derivedListSenary, getNameValue));
  }
  var computedValueNormalized: DynamicValue = getCellResult(recordItem.left, getNameValue),
    computedValueOrdered: DynamicValue = getCellResult(recordItem.right, getNameValue);
  return formattedText(computedValueNormalized) ? computedValueNormalized : formattedText(computedValueOrdered) ? computedValueOrdered : ["=", "<>", "<", ">", "<=", ">="].includes(recordItem.operator) ? formattedTextQuaternary(computedValueNormalized, computedValueOrdered, recordItem.operator) : "&" === recordItem.operator ? "".concat(null == computedValueNormalized ? "" : computedValueNormalized).concat(null == computedValueOrdered ? "" : computedValueOrdered) : "+" === recordItem.operator ? formattedTextSecondary(isFiniteResult(computedValueNormalized) + isFiniteResult(computedValueOrdered)) : "-" === recordItem.operator ? formattedTextSecondary(isFiniteResult(computedValueNormalized) - isFiniteResult(computedValueOrdered)) : "*" === recordItem.operator ? formattedTextSecondary(isFiniteResult(computedValueNormalized) * isFiniteResult(computedValueOrdered)) : "/" === recordItem.operator ? isFiniteResult(computedValueOrdered) === 0 ? "#DIV/0!" : formattedTextSecondary(isFiniteResult(computedValueNormalized) / isFiniteResult(computedValueOrdered)) : formattedTextSecondary(Math.pow(isFiniteResult(computedValueNormalized), isFiniteResult(computedValueOrdered)));
}
function evaluateFormulaExpression(fieldValueCurrent?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueExpanded: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  try {
    return formattedTextSecondary(getCellResult(pushResult(fieldValueCurrent), mergeRecords(mergeRecords({}, selectedValueExpanded), {}, {
      getCell: selectedValueExpanded.getCell || function (fieldValueDerived?: DynamicValue, fieldValueDetailed?: DynamicValue, fieldValueEffective?: DynamicValue) {
        return fieldValueEffective ? "#REF!" : "";
      },
      getRange: selectedValueExpanded.getRange || function (rowValue?: DynamicValue, rowValueSecondary?: DynamicValue, fieldValueExpanded?: DynamicValue) {
        var itemListOctonary: DynamicValue[] = [];
        if ((Math.abs(rowValueSecondary.row - rowValue.row) + 1) * (Math.abs(rowValueSecondary.column - rowValue.column) + 1) > 1000000) return "#NUM!";
        for (var minValue: DynamicValue = Math.min(rowValue.row, rowValueSecondary.row); minValue <= Math.max(rowValue.row, rowValueSecondary.row); minValue += 1) {
          for (var itemListNonary: DynamicValue[] = [], minValueSecondary = Math.min(rowValue.column, rowValueSecondary.column); minValueSecondary <= Math.max(rowValue.column, rowValueSecondary.column); minValueSecondary += 1) itemListNonary.push(selectedValueExpanded.getCell ? selectedValueExpanded.getCell(minValue, minValueSecondary, fieldValueExpanded) : fieldValueExpanded ? "#REF!" : "");
          itemListOctonary.push(itemListNonary);
        }
        return itemListOctonary;
      }
    })));
  } catch (currentFieldValueTertiary: DynamicValue) {
    return "#ERROR!";
  }
}
function resolveValueSenary(fieldValueExtended?: DynamicValue, fieldValueFallback?: DynamicValue) {
  return Object.prototype.hasOwnProperty.call(fieldValueExtended || {}, fieldValueFallback);
}
function fromResult(fieldValueFiltered?: DynamicValue, fieldValueGrouped?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueExtended: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
  return Array.from(new Set(["modelDataUuid", "dataUuid", "tagUuid", "tagId", "pointUuid", "dataName", "tagName"].concat(toArray(Array.isArray(selectedValueExtended) ? selectedValueExtended : [])))).some(function (entryItemHandled?: DynamicValue) {
    return resolveValueSenary(fieldValueFiltered, entryItemHandled) && String(fieldValueFiltered[entryItemHandled]) === String(fieldValueGrouped);
  });
}
function resolveValueSeptenary(fieldValueHandled?: DynamicValue, fieldValueIncoming?: DynamicValue, fieldValueIndexed?: DynamicValue, fieldValueJoined?: DynamicValue, fieldValueKeyed?: DynamicValue) {
  var selectedValueFallback: DynamicValue = Array.isArray(fieldValueHandled) ? fieldValueHandled : [],
    selectedValueFiltered: DynamicValue = selectedValueFallback[Math.min(Math.max(Number(fieldValueIndexed) - fieldValueJoined, 0), Math.max(selectedValueFallback.length - 1, 0))] || selectedValueFallback[0] || {};
  return null == fieldValueIncoming || "" === fieldValueIncoming || "string" != typeof fieldValueIncoming || resolveValueSenary(selectedValueFiltered, fieldValueIncoming) || fromResult(selectedValueFiltered, fieldValueIncoming, fieldValueKeyed) ? selectedValueFiltered : selectedValueFallback.find(function (entryItemIncoming?: DynamicValue) {
    return fromResult(entryItemIncoming, fieldValueIncoming, fieldValueKeyed);
  }) || null;
}
function createFieldDisplayResolver(fieldValueLinked?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueGrouped: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
    selectedValueHandled: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  return {
    getTag: function (fieldValueLocal?: DynamicValue, fieldValueMapped?: DynamicValue) {
      var computedValueOutgoing: DynamicValue = resolveValueSeptenary(fieldValueLinked, fieldValueLocal, fieldValueMapped, selectedValueGrouped, selectedValueHandled.identityFields);
      return computedValueOutgoing ? function (fieldValueMerged?: DynamicValue, itemIndexSeptenary?: DynamicValue) {
        if (!fieldValueMerged) return "";
        if (itemIndexSeptenary && "string" == typeof itemIndexSeptenary && resolveValueSenary(fieldValueMerged, itemIndexSeptenary)) return fieldValueMerged[itemIndexSeptenary];
        for (var numericValueAlternate: DynamicValue = 0, itemListDenary = ["dataValue", "value", "currentValue", "realValue", "aggregateValue"]; numericValueAlternate < itemListDenary.length; numericValueAlternate++) {
          var numericValue12Value: DynamicValue = itemListDenary[numericValueAlternate];
          if (resolveValueSenary(fieldValueMerged, numericValue12Value)) return fieldValueMerged[numericValue12Value];
        }
        var findValueSecondary: DynamicValue = Object.keys(fieldValueMerged || {}).find(function (entryItemIndexed?: DynamicValue) {
          return !entryItemIndexed.startsWith("_") && Number.isFinite(Number(fieldValueMerged[entryItemIndexed]));
        });
        return findValueSecondary ? fieldValueMerged[findValueSecondary] : "";
      }(computedValueOutgoing, fieldValueLocal) : "#N/A!";
    },
    getTagTime: function (fieldValueNested?: DynamicValue, fieldValueNormalized?: DynamicValue) {
      var computedValuePending: DynamicValue = resolveValueSeptenary(fieldValueLinked, fieldValueNested, fieldValueNormalized, selectedValueGrouped, selectedValueHandled.identityFields);
      return computedValuePending ? function (fieldValueOrdered?: DynamicValue, itemIndexOctonary?: DynamicValue) {
        if (!fieldValueOrdered) return "";
        if (itemIndexOctonary && "string" == typeof itemIndexOctonary && /time|date/i.test(itemIndexOctonary) && resolveValueSenary(fieldValueOrdered, itemIndexOctonary)) return fieldValueOrdered[itemIndexOctonary];
        for (var numericValueBackup: DynamicValue = 0, itemListAuxiliary = ["recordTime", "updateTime", "happenTime", "time", "timestamp"]; numericValueBackup < itemListAuxiliary.length; numericValueBackup++) {
          var numericValue13Value: DynamicValue = itemListAuxiliary[numericValueBackup];
          if (resolveValueSenary(fieldValueOrdered, numericValue13Value)) return fieldValueOrdered[numericValue13Value];
        }
        return "";
      }(computedValuePending, fieldValueNested) : "#N/A!";
    }
  };
}
function createWorkbookReferenceResolver(sheetsValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueIncoming: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    selectedValueIndexed: DynamicValue = sheetsValue && sheetsValue.sheets || {},
    valueMap: DynamicValue = new Map(),
    valueSet: DynamicValue = new Set(),
    valueMapSecondary: DynamicValue = new Map();
  Object.keys(selectedValueIndexed).forEach(function (entryItemJoined?: DynamicValue) {
    valueMapSecondary.set(String(entryItemJoined).toLowerCase(), entryItemJoined);
    selectedValueIndexed[entryItemJoined] && selectedValueIndexed[entryItemJoined].name && valueMapSecondary.set(String(selectedValueIndexed[entryItemJoined].name).toLowerCase(), entryItemJoined);
  });
  var handleActionQuaternary: DynamicValue = function (fieldValueOutgoing?: DynamicValue, fieldValuePending?: DynamicValue, fieldValuePreferred?: DynamicValue) {
    var value43Value: DynamicValue = selectedValueIndexed[fieldValueOutgoing];
    if (!value43Value || fieldValuePending < 0 || fieldValuePreferred < 0 || fieldValuePending > 1048575 || fieldValuePreferred > 16383) return "#REF!";
    var serializedData: DynamicValue = JSON.stringify([fieldValueOutgoing, fieldValuePending, fieldValuePreferred]);
    if (valueMap.has(serializedData)) return valueMap.get(serializedData);
    if (valueSet.has(serializedData)) return "#REF!";
    valueSet.add(serializedData);
    var currentFieldValueQuaternary,
      selectedValueJoined: DynamicValue = value43Value.cellData && value43Value.cellData[fieldValuePending] ? value43Value.cellData[fieldValuePending][fieldValuePreferred] : null,
      selectedValueKeyed: DynamicValue = (currentFieldValueQuaternary = selectedValueJoined) ? Object.prototype.hasOwnProperty.call(currentFieldValueQuaternary, "v") ? currentFieldValueQuaternary.v : currentFieldValueQuaternary.p && currentFieldValueQuaternary.p.body && "string" == typeof currentFieldValueQuaternary.p.body.dataStream ? currentFieldValueQuaternary.p.body.dataStream.replace(/\r\n$/, "") : "" : "",
      handleActionQuinary: DynamicValue = function (fieldValuePrepared?: DynamicValue) {
        return void 0 === fieldValuePrepared ? fieldValueOutgoing : valueMapSecondary.get(String(fieldValuePrepared).toLowerCase());
      },
      handleActionSenary: DynamicValue = function (fieldValuePrimary?: DynamicValue, fieldValueQueued?: DynamicValue, fieldValueReceived?: DynamicValue) {
        return handleActionQuaternary(handleActionQuinary(fieldValueReceived), fieldValuePrimary, fieldValueQueued);
      };
    return selectedValueJoined && selectedValueJoined.f && (selectedValueKeyed = evaluateFormulaExpression(selectedValueJoined.f, mergeRecords(mergeRecords({}, selectedValueIncoming), {}, {
      formulaRow: fieldValuePending,
      formulaSheet: fieldValueOutgoing,
      getCell: handleActionSenary,
      getRange: function (rowValueTertiary?: DynamicValue, rowValueQuaternary?: DynamicValue, fieldValueResolved?: DynamicValue) {
        if ((Math.abs(rowValueQuaternary.row - rowValueTertiary.row) + 1) * (Math.abs(rowValueQuaternary.column - rowValueTertiary.column) + 1) > 1000000) return "#NUM!";
        if (!selectedValueIndexed[handleActionQuinary(fieldValueResolved)]) return "#REF!";
        for (var itemListAlternate: DynamicValue[] = [], minValueTertiary = Math.min(rowValueTertiary.row, rowValueQuaternary.row); minValueTertiary <= Math.max(rowValueTertiary.row, rowValueQuaternary.row); minValueTertiary += 1) {
          for (var itemListBackup: DynamicValue[] = [], minValueQuaternary = Math.min(rowValueTertiary.column, rowValueQuaternary.column); minValueQuaternary <= Math.max(rowValueTertiary.column, rowValueQuaternary.column); minValueQuaternary += 1) itemListBackup.push(handleActionSenary(minValueTertiary, minValueQuaternary, fieldValueResolved));
          itemListAlternate.push(itemListBackup);
        }
        return itemListAlternate;
      }
    }))), valueSet.delete(serializedData), valueMap.set(serializedData, selectedValueKeyed), selectedValueKeyed;
  };
  return Object.keys(selectedValueIndexed).forEach(function (entryItemKeyed?: DynamicValue) {
    var item34Value: DynamicValue = selectedValueIndexed[entryItemKeyed];
    item34Value && Object.keys(item34Value.cellData || {}).forEach(function (entryItemLinked?: DynamicValue) {
      Object.keys(item34Value.cellData[entryItemLinked] || {}).forEach(function (entryItemLocal?: DynamicValue) {
        var item36Value: DynamicValue = item34Value.cellData[entryItemLinked][entryItemLocal];
        item36Value && item36Value.f && (item36Value.v = handleActionQuaternary(entryItemKeyed, Number(entryItemLinked), Number(entryItemLocal)));
      });
    });
  }), sheetsValue;
}
export { evaluateFormulaExpression };
export { createFieldDisplayResolver };
export { createWorkbookReferenceResolver };