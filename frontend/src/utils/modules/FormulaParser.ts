// any-boundary: restored decompiled module surface
import extendsHelper from "@babel/runtime/helpers/esm/extends"; // Recovered webpack module 18df from chunk-113db975.
// Extracted shared module 18df
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
var  literalValue: any = /^\$?([A-Z]{1,3})\$?(\d+)$/, 
  literalValueSecondary: any = /^#(?:ERROR!|VALUE!|REF!|DIV\/0!|NAME[!?]|N\/A!?|NUM!|NULL!|SPILL!|CALC!|CYCLE!)$/i;
function formattedText(itemValue?: any) {
  return "string" == typeof itemValue && literalValueSecondary.test(itemValue);
}
function splitResult(splitValue?: any) {
  return splitValue.split("").reduce(function(accumulator?: any, currentItem?: any) {
    return 26 * accumulator + currentItem.charCodeAt(0) - 64;
  }, 0) - 1;
}
function resolveValue(currentValue?: any) {
  var  execValue: any = literalValue.exec(String(currentValue || "").toUpperCase());
  return !execValue || Number(execValue[2]) < 1 || Number(execValue[2]) > 1048576 || splitResult(execValue[1]) > 16383 ? null : {
    row: Number(execValue[2]) - 1,
    column: splitResult(execValue[1])
  };
}
function pushResult(entryValue?: any) {
  var  computedValue: any = function(dataValue?: any) {
      for (var itemList: any[] = [], numericValueSecondary = 0, normalizedText = String(dataValue || "").trim().replace(/^=/, ""); numericValueSecondary < normalizedText.length;) {
        var numericValue2Value: any = normalizedText[numericValueSecondary];
        if (/\s/.test(numericValue2Value)) numericValueSecondary += 1;else {
          if ("\"" !== numericValue2Value) {
            var matchValue: any = normalizedText.slice(numericValueSecondary).match(/^#(?:DIV\/0!|N\/A!?|NAME[!?]|[A-Z]+!)/i);
            if (matchValue) {
              itemList.push({
                type: "value",
                value: matchValue[0].toUpperCase()
              });
              numericValueSecondary += matchValue[0].length;
            } else {
              var selectedValue: any = normalizedText.slice(numericValueSecondary).match(/^'((?:[^']|'')*)'!\s*/) || normalizedText.slice(numericValueSecondary).match(/^([A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*)!\s*/);
              if (selectedValue) {
                itemList.push({
                  type: "sheet",
                  value: selectedValue[1].replace(/''/g, "'")
                });
                numericValueSecondary += selectedValue[0].length;
              } else {
                var matchValueSecondary: any = normalizedText.slice(numericValueSecondary).match(/^\$?[A-Za-z]{1,3}\$?\d+(?![A-Za-z0-9_.$\u0080-\uFFFF])/);
                if (matchValueSecondary) {
                  itemList.push({
                    type: "reference",
                    value: matchValueSecondary[0]
                  });
                  numericValueSecondary += matchValueSecondary[0].length;
                } else {
                  var matchValueTertiary: any = normalizedText.slice(numericValueSecondary).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?/);
                  if (matchValueTertiary) {
                    itemList.push({
                      type: "value",
                      value: Number(matchValueTertiary[0])
                    });
                    numericValueSecondary += matchValueTertiary[0].length;
                  } else {
                    var matchValueQuaternary: any = normalizedText.slice(numericValueSecondary).match(/^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*/);
                    if (matchValueQuaternary) {
                      itemList.push({
                        type: "identifier",
                        value: matchValueQuaternary[0]
                      });
                      numericValueSecondary += matchValueQuaternary[0].length;
                    } else {
                      var matchValueQuinary: any = normalizedText.slice(numericValueSecondary).match(/^(<=|>=|<>|=)/);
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
            var textValue: any = "";
            for (numericValueSecondary += 1; numericValueSecondary < normalizedText.length;) if ("\"" !== normalizedText[numericValueSecondary] || "\"" !== normalizedText[numericValueSecondary + 1]) {
              if ("\"" === normalizedText[numericValueSecondary]) break;
              textValue += normalizedText[numericValueSecondary];
              numericValueSecondary += 1;
            } else {
              textValue += "\"";
              numericValueSecondary += 2;
            }
            if ("\"" !== normalizedText[numericValueSecondary]) throw new Error("unterminated string");
            numericValueSecondary += 1;
            itemList.push({
              type: "value",
              value: textValue
            });
          }
        }
      }
      return itemList.push({
        type: "eof",
        value: ""
      }), itemList;
    }(entryValue), 
    numericValue: any = 0, 
    handleAction: any = function() {
      return computedValue[numericValue];
    }, 
    handleActionSecondary: any = function(optionValue?: any) {
      return handleAction().value === optionValue && (numericValue += 1, true);
    }, 
    handleActionTertiary: any = function(inputValue?: any) {
      if (!handleActionSecondary(inputValue)) throw new Error("expected ".concat(inputValue));
    };
  function createResult(resultValue?: any) {
    var  computedValueTertiary: any = handleAction();
    if ("reference" !== computedValueTertiary.type) throw new Error("cell reference expected");
    numericValue += 1;
    var  computedValueQuaternary: any = resolveValue(computedValueTertiary.value);
    if (!computedValueQuaternary) return {
      type: "literal",
      value: "#REF!"
    };
    if (!handleActionSecondary(":")) return {
      type: "reference",
      reference: computedValueQuaternary,
      sheet: resultValue
    };
    var  localValue: any = resultValue;
    "sheet" === handleAction().type && (localValue = handleAction().value, numericValue += 1);
    var  computedValueQuinary: any = handleAction();
    if ("reference" !== computedValueQuinary.type) throw new Error("range end expected");
    numericValue += 1;
    var  computedValueSenary: any = resolveValue(computedValueQuinary.value);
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
  function createResultSecondary(): any {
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
    for (var  computedValueSeptenary: any = function() {
      if (handleActionSecondary("(")) {
        var computedValueOctonary: any = resolveValueAuxiliary();
        return handleActionTertiary(")"), computedValueOctonary;
      }
      var computedValueNonary: any = handleAction();
      if ("sheet" === computedValueNonary.type) return numericValue += 1, createResult(computedValueNonary.value);
      if ("reference" === computedValueNonary.type) return createResult();
      if ("value" === computedValueNonary.type) return numericValue += 1, {
        type: "literal",
        value: computedValueNonary.value
      };
      if ("identifier" !== computedValueNonary.type) throw new Error("value expected");
      if (numericValue += 1, handleActionSecondary("(")) {
        var itemListSecondary: any[] = [];
        if (!handleActionSecondary(")")) {
          do {
            itemListSecondary.push("," === handleAction().value || ")" === handleAction().value ? {
              type: "literal",
              value: void 0
            } : resolveValueAuxiliary());
          } while (handleActionSecondary(","));
          handleActionTertiary(")");
        }
        return {
          type: "function",
          name: computedValueNonary.value.toUpperCase(),
          args: itemListSecondary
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
  function resolveValueOctonary(): any {
    var  computedValueDenary: any = createResultSecondary();
    return handleActionSecondary("^") && (computedValueDenary = {
      type: "binary",
      operator: "^",
      left: computedValueDenary,
      right: resolveValueOctonary()
    }), computedValueDenary;
  }
  function resolveValueNonary() {
    for (var  computedValueAuxiliary: any = resolveValueOctonary(); "*" === handleAction().value || "/" === handleAction().value;) {
      var  fieldValue: any = handleAction().value;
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
    for (var  computedValueAlternate: any = resolveValueNonary(); "+" === handleAction().value || "-" === handleAction().value;) {
      var  fieldValueSecondary: any = handleAction().value;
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
    for (var  computedValueBackup: any = resolveValueAlternate(); ["=", "<>", "<", ">", "<=", ">="].includes(handleAction().value);) {
      var  fieldValueTertiary: any = handleAction().value;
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
    for (var  computedValueCached: any = resolveValueDenary(); handleActionSecondary("&");) computedValueCached = {
      type: "binary",
      operator: "&",
      left: computedValueCached,
      right: resolveValueDenary()
    };
    return computedValueCached;
  }
  var  computedValueSecondary: any = resolveValueAuxiliary();
  if ("eof" !== handleAction().type) throw new Error("unexpected token");
  return computedValueSecondary;
}
function resolveValueSecondary(cellValue?: any) {
  for (var  itemListTertiary: any[] = [], itemListQuaternary = [cellValue]; itemListQuaternary.length;) {
    var  popValue: any = itemListQuaternary.pop();
    if (Array.isArray(popValue)) {
      for (var  computedValueCandidate: any = popValue.length - 1; computedValueCandidate >= 0; computedValueCandidate -= 1) itemListQuaternary.push(popValue[computedValueCandidate]);
    } else itemListTertiary.push(popValue);
  }
  return itemListTertiary;
}
function isFiniteResult(payloadValue?: any): any {
  if (Array.isArray(payloadValue)) return isFiniteResult(resolveValueSecondary(payloadValue)[0]);
  if ("boolean" == typeof payloadValue) return payloadValue ? 1 : 0;
  if (null == payloadValue || "" === payloadValue) return 0;
  var  numericValueTertiary: any = Number(payloadValue);
  return Number.isFinite(numericValueTertiary) ? numericValueTertiary : NaN;
}
function formattedTextSecondary(fieldValueQuaternary?: any) {
  return "number" != typeof fieldValueQuaternary ? fieldValueQuaternary : Number.isNaN(fieldValueQuaternary) ? "#VALUE!" : Number.isFinite(fieldValueQuaternary) ? Object.is(fieldValueQuaternary, -0) ? 0 : fieldValueQuaternary : "#NUM!";
}
function numberResult(fieldValueQuinary?: any, fieldValueSenary?: any) {
  var  derivedList: any = String(fieldValueQuinary).split("e"), 
    computedValueCaptured: any = slicedToArray(derivedList, 2), 
    memberValue: any = computedValueCaptured[0], 
    memberValueSecondary: any = computedValueCaptured[1], 
    selectedValueSecondary: any = void 0 === memberValueSecondary ? "0" : memberValueSecondary;
  return Number("".concat(memberValue, "e").concat(Number(selectedValueSecondary) + fieldValueSenary));
}
function formattedTextTertiary(fieldValueSeptenary?: any, fieldValueOctonary?: any, fieldValueNonary?: any) {
  var  computedValueCombined: any = isFiniteResult(fieldValueSeptenary), 
    truncValue: any = Math.trunc(isFiniteResult(void 0 === fieldValueOctonary ? 0 : fieldValueOctonary));
  if (!Number.isFinite(computedValueCombined) || !Number.isFinite(truncValue)) return "#VALUE!";
  if (truncValue > 308) return computedValueCombined;
  if (truncValue < -308) return 0;
  var  computedValueCompact: any = numberResult(Math.abs(computedValueCombined), truncValue);
  if (!Number.isFinite(computedValueCompact)) return computedValueCombined;
  var  selectedValueTertiary: any = "up" === fieldValueNonary ? Math.ceil(computedValueCompact) : "down" === fieldValueNonary ? Math.floor(computedValueCompact) : Math.round(computedValueCompact);
  return formattedTextSecondary(Math.sign(computedValueCombined) * numberResult(selectedValueTertiary, -truncValue));
}
function resolveValueTertiary(fieldValueDenary?: any) {
  return resolveValueSecondary(fieldValueDenary).filter(function(entryItem?: any) {
    return !formattedText(entryItem) && "" !== entryItem && null != entryItem;
  }).map(isFiniteResult).filter(function(entryItemSecondary?: any) {
    return !Number.isNaN(entryItemSecondary);
  });
}
function formattedTextQuaternary(toLowerCaseValue?: any, toLowerCaseValueSecondary?: any, fieldValueAuxiliary?: any) {
  var  selectedValueQuaternary: any = "string" == typeof toLowerCaseValue ? toLowerCaseValue.toLowerCase() : toLowerCaseValue, 
    selectedValueQuinary: any = "string" == typeof toLowerCaseValueSecondary ? toLowerCaseValueSecondary.toLowerCase() : toLowerCaseValueSecondary;
  return "=" === fieldValueAuxiliary ? selectedValueQuaternary === selectedValueQuinary : "<>" === fieldValueAuxiliary ? selectedValueQuaternary !== selectedValueQuinary : "<" === fieldValueAuxiliary ? selectedValueQuaternary < selectedValueQuinary : ">" === fieldValueAuxiliary ? selectedValueQuaternary > selectedValueQuinary : "<=" === fieldValueAuxiliary ? selectedValueQuaternary <= selectedValueQuinary : selectedValueQuaternary >= selectedValueQuinary;
}
function resolveValueQuaternary(fieldValueAlternate?: any, fieldValueBackup?: any) {
  var  stringValue: any = String(null == fieldValueBackup ? "" : fieldValueBackup), 
    execValueSecondary: any = /^(<>|<=|>=|=|<|>)(.*)$/.exec(stringValue), 
    selectedValueSenary: any = execValueSecondary ? execValueSecondary[2] : stringValue, 
    numericValueQuaternary: any = Number(fieldValueAlternate), 
    numericValueQuinary: any = Number(selectedValueSenary), 
    selectedValueSeptenary: any = Number.isFinite(numericValueQuaternary) && "" !== selectedValueSenary.trim() ? numericValueQuaternary : fieldValueAlternate, 
    selectedValueOctonary: any = Number.isFinite(numericValueQuinary) && "" !== selectedValueSenary.trim() ? numericValueQuinary : selectedValueSenary;
  if ((!execValueSecondary || "=" === execValueSecondary[1] || "<>" === execValueSecondary[1]) && /[*?~]/.test(selectedValueSenary)) {
    var  computedValueComputed: any = resolveValueQuinary(fieldValueAlternate, selectedValueSenary);
    return execValueSecondary && "<>" === execValueSecondary[1] ? !computedValueComputed : computedValueComputed;
  }
  return formattedTextQuaternary(selectedValueSeptenary, selectedValueOctonary, execValueSecondary ? execValueSecondary[1] : "=");
}
function isNaNResult(fieldValueCached?: any) {
  if (null == fieldValueCached || "" === fieldValueCached) return null;
  var  selectedValueNonary: any = "number" == typeof fieldValueCached ? new Date(new Date(1899, 11, 30).getTime() + 86400000 * fieldValueCached) : new Date(fieldValueCached);
  return Number.isNaN(selectedValueNonary.getTime()) ? null : selectedValueNonary;
}
function resolveValueQuinary(fieldValueCandidate?: any, fieldValueCaptured?: any) {
  for (var  textValueSecondary: any = "", stringValueSecondary = String(fieldValueCaptured), numericValueSenary = 0; numericValueSenary < stringValueSecondary.length; numericValueSenary += 1) {
    var  numericValue6Value: any = stringValueSecondary[numericValueSenary];
    if ("~" === numericValue6Value && numericValueSenary + 1 < stringValueSecondary.length) numericValue6Value = stringValueSecondary[++numericValueSenary];else {
      if ("*" === numericValue6Value || "?" === numericValue6Value) {
        textValueSecondary += "*" === numericValue6Value ? ".*" : ".";
        continue;
      }
    }
    textValueSecondary += numericValue6Value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp("^".concat(textValueSecondary, "$"), "i").test(String(fieldValueCandidate));
}
function minResult(fieldValueCombined?: any, lengthValue?: any, ..._extraArgs: any[]) {
  var  selectedValueDenary: any = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, 
    computedValueContextual: any = resolveValueSecondary(lengthValue);
  switch (fieldValueCombined) {
    case "TAG":
      return selectedValueDenary.getTag ? selectedValueDenary.getTag(lengthValue[0], selectedValueDenary.formulaRow) : "#N/A!";
    case "TAGTIME":
      return selectedValueDenary.getTagTime ? selectedValueDenary.getTagTime(lengthValue[0], selectedValueDenary.formulaRow) : "";
    case "SUM":
      return resolveValueTertiary(computedValueContextual).reduce(function(accumulatorSecondary?: any, currentItemSecondary?: any) {
        return accumulatorSecondary + currentItemSecondary;
      }, 0);
    case "AVG":
    case "AVERAGE":
      var  computedValueCurrent: any = resolveValueTertiary(computedValueContextual);
      return computedValueCurrent.length ? computedValueCurrent.reduce(function(accumulatorTertiary?: any, currentItemTertiary?: any) {
        return accumulatorTertiary + currentItemTertiary;
      }, 0) / computedValueCurrent.length : "#DIV/0!";
    case "MIN":
      var  computedValueDerived: any = resolveValueTertiary(computedValueContextual);
      return computedValueDerived.length ? computedValueDerived.reduce(function(accumulatorQuaternary?: any, currentItemQuaternary?: any) {
        return Math.min(accumulatorQuaternary, currentItemQuaternary);
      }, 1 / 0) : 0;
    case "MAX":
      var  computedValueDetailed: any = resolveValueTertiary(computedValueContextual);
      return computedValueDetailed.length ? computedValueDetailed.reduce(function(accumulatorQuinary?: any, currentItemQuinary?: any) {
        return Math.max(accumulatorQuinary, currentItemQuinary);
      }, -1 / 0) : 0;
    case "COUNT":
      return computedValueContextual.filter(function(entryItemTertiary?: any) {
        return null != entryItemTertiary && "" !== entryItemTertiary && !formattedText(entryItemTertiary) && !Number.isNaN(isFiniteResult(entryItemTertiary));
      }).length;
    case "COUNTA":
      return computedValueContextual.filter(function(entryItemQuaternary?: any) {
        return null != entryItemQuaternary && "" !== entryItemQuaternary;
      }).length;
    case "COUNTIF":
      return formattedText(lengthValue[1]) ? lengthValue[1] : resolveValueSecondary(lengthValue[0]).filter(function(entryItemQuinary?: any) {
        return resolveValueQuaternary(entryItemQuinary, lengthValue[1]);
      }).length;
    case "SUMIF":
      var  computedValueEffective: any = resolveValueSecondary(lengthValue[0]), 
        selectedValueAuxiliary: any = void 0 === lengthValue[2] ? computedValueEffective : resolveValueSecondary(lengthValue[2]);
      if (formattedText(lengthValue[1])) return lengthValue[1];
      var  flatMapValue: any = computedValueEffective.flatMap(function(fieldValueCompact?: any, itemIndex?: any) {
        return resolveValueQuaternary(fieldValueCompact, lengthValue[1]) ? [selectedValueAuxiliary[itemIndex]] : [];
      });
      return flatMapValue.find(formattedText) || resolveValueTertiary(flatMapValue).reduce(function(accumulatorSenary?: any, currentItemSenary?: any) {
        return accumulatorSenary + currentItemSenary;
      }, 0);
    case "COUNTIFS":
      if (lengthValue.length < 2 || lengthValue.length % 2 != 0) return "#VALUE!";
      for (var  itemListQuinary: any[] = [], numericValueSeptenary = 0; numericValueSeptenary + 1 < lengthValue.length; numericValueSeptenary += 2) itemListQuinary.push({
        range: resolveValueSecondary(lengthValue[numericValueSeptenary]),
        criteria: lengthValue[numericValueSeptenary + 1]
      });
      if (itemListQuinary.some(function(entryItemSenary?: any) {
        return formattedText(entryItemSenary.criteria);
      })) return itemListQuinary.find(function(entryItemSeptenary?: any) {
        return formattedText(entryItemSeptenary.criteria);
      }).criteria;
      if (itemListQuinary.some(function(entryItemOctonary?: any) {
        return entryItemOctonary.range.length !== itemListQuinary[0].range.length;
      })) return "#VALUE!";
      var  selectedValueAlternate: any = itemListQuinary.length ? Math.max.apply(Math, toConsumableArray(itemListQuinary.map(function(entryItemNonary?: any) {
        return entryItemNonary.range.length;
      }))) : 0;
      return Array.from({
        length: selectedValueAlternate
      }, function(fieldValueComputed?: any, itemIndexSecondary?: any) {
        return itemListQuinary.every(function(entryItemDenary?: any) {
          return resolveValueQuaternary(entryItemDenary.range[itemIndexSecondary], entryItemDenary.criteria);
        });
      }).filter(Boolean).length;
    case "SUMIFS":
      if (lengthValue.length < 3 || lengthValue.length % 2 != 1) return "#VALUE!";
      for (var  computedValueExpanded: any = resolveValueSecondary(lengthValue[0]), itemListSenary: any[] = [], numericValueOctonary = 1; numericValueOctonary + 1 < lengthValue.length; numericValueOctonary += 2) itemListSenary.push({
        range: resolveValueSecondary(lengthValue[numericValueOctonary]),
        criteria: lengthValue[numericValueOctonary + 1]
      });
      if (itemListSenary.some(function(entryItemAuxiliary?: any) {
        return formattedText(entryItemAuxiliary.criteria);
      })) return itemListSenary.find(function(entryItemAlternate?: any) {
        return formattedText(entryItemAlternate.criteria);
      }).criteria;
      if (itemListSenary.some(function(entryItemBackup?: any) {
        return entryItemBackup.range.length !== computedValueExpanded.length;
      })) return "#VALUE!";
      var  derivedListSecondary: any = computedValueExpanded.filter(function(entryItemCached?: any, itemIndexTertiary?: any) {
        return itemListSenary.every(function(entryItemCandidate?: any) {
          return resolveValueQuaternary(entryItemCandidate.range[itemIndexTertiary], entryItemCandidate.criteria);
        });
      });
      return derivedListSecondary.find(formattedText) || resolveValueTertiary(derivedListSecondary).reduce(function(accumulatorSeptenary?: any, currentItemSeptenary?: any) {
        return accumulatorSeptenary + currentItemSeptenary;
      }, 0);
    case "AVERAGEIF":
      var  computedValueExtended: any = resolveValueSecondary(lengthValue[0]), 
        selectedValueBackup: any = void 0 === lengthValue[2] ? computedValueExtended : resolveValueSecondary(lengthValue[2]);
      if (formattedText(lengthValue[1])) return lengthValue[1];
      var  flatMapValueSecondary: any = computedValueExtended.flatMap(function(fieldValueContextual?: any, itemIndexQuaternary?: any) {
        return resolveValueQuaternary(fieldValueContextual, lengthValue[1]) ? [selectedValueBackup[itemIndexQuaternary]] : [];
      });
      if (flatMapValueSecondary.some(formattedText)) return flatMapValueSecondary.find(formattedText);
      var  computedValueFallback: any = resolveValueTertiary(flatMapValueSecondary);
      return computedValueFallback.length ? computedValueFallback.reduce(function(accumulatorOctonary?: any, currentItemOctonary?: any) {
        return accumulatorOctonary + currentItemOctonary;
      }, 0) / computedValueFallback.length : "#DIV/0!";
    case "AVERAGEIFS":
      if (lengthValue.length < 3 || lengthValue.length % 2 != 1) return "#VALUE!";
      for (var  computedValueFiltered: any = resolveValueSecondary(lengthValue[0]), itemListSeptenary: any[] = [], numericValueNonary = 1; numericValueNonary + 1 < lengthValue.length; numericValueNonary += 2) itemListSeptenary.push({
        range: resolveValueSecondary(lengthValue[numericValueNonary]),
        criteria: lengthValue[numericValueNonary + 1]
      });
      if (itemListSeptenary.some(function(entryItemCaptured?: any) {
        return formattedText(entryItemCaptured.criteria);
      })) return itemListSeptenary.find(function(entryItemCombined?: any) {
        return formattedText(entryItemCombined.criteria);
      }).criteria;
      if (itemListSeptenary.some(function(entryItemCompact?: any) {
        return entryItemCompact.range.length !== computedValueFiltered.length;
      })) return "#VALUE!";
      var  derivedListTertiary: any = computedValueFiltered.filter(function(entryItemComputed?: any, itemIndexQuinary?: any) {
        return itemListSeptenary.every(function(entryItemContextual?: any) {
          return resolveValueQuaternary(entryItemContextual.range[itemIndexQuinary], entryItemContextual.criteria);
        });
      });
      if (derivedListTertiary.some(formattedText)) return derivedListTertiary.find(formattedText);
      var  computedValueGrouped: any = resolveValueTertiary(derivedListTertiary);
      return computedValueGrouped.length ? computedValueGrouped.reduce(function(accumulatorNonary?: any, currentItemNonary?: any) {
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
      for (var  memberValueTertiary: any = lengthValue[0], numericValueDenary = 1; numericValueDenary + 1 < lengthValue.length; numericValueDenary += 2) if (formattedTextQuaternary(memberValueTertiary, lengthValue[numericValueDenary], "=")) return lengthValue[numericValueDenary + 1];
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
      var  absValue: any = Math.abs(isFiniteResult(lengthValue[1] || 1));
      return absValue ? Math.ceil(isFiniteResult(lengthValue[0]) / absValue) * absValue : 0;
    case "FLOOR":
    case "FLOOR.MATH":
      var  absValueSecondary: any = Math.abs(isFiniteResult(lengthValue[1] || 1));
      return absValueSecondary ? Math.floor(isFiniteResult(lengthValue[0]) / absValueSecondary) * absValueSecondary : 0;
    case "ROUND":
      return formattedTextTertiary(lengthValue[0], lengthValue[1], "nearest");
    case "ROUNDDOWN":
      return formattedTextTertiary(lengthValue[0], lengthValue[1], "down");
    case "ROUNDUP":
      return formattedTextTertiary(lengthValue[0], lengthValue[1], "up");
    case "CONCAT":
    case "CONCATENATE":
      return computedValueContextual.map(function(entryItemCurrent?: any) {
        return null == entryItemCurrent ? "" : String(entryItemCurrent);
      }).join("");
    case "LEN":
      return String(null === lengthValue[0] || void 0 === lengthValue[0] ? "" : lengthValue[0]).length;
    case "LEFT":
      return isFiniteResult(lengthValue[1]) < 0 ? "#VALUE!" : String(void 0 === lengthValue[0] || null === lengthValue[0] ? "" : lengthValue[0]).slice(0, void 0 === lengthValue[1] ? 1 : isFiniteResult(lengthValue[1]));
    case "RIGHT":
      var  stringValueTertiary: any = String(void 0 === lengthValue[0] || null === lengthValue[0] ? "" : lengthValue[0]), 
        selectedValueCached: any = void 0 === lengthValue[1] ? 1 : isFiniteResult(lengthValue[1]);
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
      var  dateValue: any = new Date(isFiniteResult(lengthValue[0]), isFiniteResult(lengthValue[1]) - 1, isFiniteResult(lengthValue[2]));
      return Number.isNaN(dateValue.getTime()) ? "#VALUE!" : dateValue.toISOString();
    case "NOW":
      return new Date().toISOString();
    case "TODAY":
      var  dateValueSecondary: any = new Date();
      return dateValueSecondary.setHours(0, 0, 0, 0), dateValueSecondary.toISOString();
    case "TEXT":
      var  memberValueQuaternary: any = lengthValue[0], 
        stringValueQuaternary: any = String(lengthValue[1] || "");
      if (isNaNResult(memberValueQuaternary) && /[ymdhHs]/i.test(stringValueQuaternary)) {
        var  computedValueHandled: any = isNaNResult(memberValueQuaternary);
        return stringValueQuaternary.replace(/yyyy|yy|mm|m|dd|d|hh|h|ss|s/gi, function(leftItem?: any, leftItemSecondary?: any) {
          var  normalizedTextSecondary: any = leftItem[0].toLowerCase(), 
            selectedValueDetailed: any = "m" === normalizedTextSecondary && (/h[^ymd]*$/i.test(stringValueQuaternary.slice(0, leftItemSecondary)) || /^[^ymdh]*s/i.test(stringValueQuaternary.slice(leftItemSecondary + leftItem.length))), 
            selectedValueEffective: any = "y" === normalizedTextSecondary ? computedValueHandled.getFullYear() : "m" === normalizedTextSecondary ? selectedValueDetailed ? computedValueHandled.getMinutes() : computedValueHandled.getMonth() + 1 : "d" === normalizedTextSecondary ? computedValueHandled.getDate() : "h" === normalizedTextSecondary ? computedValueHandled.getHours() : computedValueHandled.getSeconds();
          return "y" === normalizedTextSecondary && leftItem.length === 2 ? String(selectedValueEffective).slice(-2) : String(selectedValueEffective).padStart(leftItem.length, "0");
        });
      }
      var  execValueTertiary: any = /^(#,##)?0(?:\.([0#]+))?(%)?$/.exec(stringValueQuaternary);
      if (execValueTertiary && Number.isFinite(isFiniteResult(memberValueQuaternary))) {
        var  selectedValueCandidate: any = execValueTertiary[2] || "";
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
      var  memberValueQuinary: any = lengthValue[0], 
        computedValueIncoming: any = resolveValueSecondary(lengthValue[1]), 
        selectedValueCaptured: any = void 0 === lengthValue[2] ? 1 : isFiniteResult(lengthValue[2]), 
        currentValueSecondary: any = -1;
      if (selectedValueCaptured === 0) currentValueSecondary = computedValueIncoming.findIndex(function(entryItemDerived?: any) {
        return "string" == typeof memberValueQuinary ? resolveValueQuinary(entryItemDerived, memberValueQuinary) : formattedTextQuaternary(entryItemDerived, memberValueQuinary, "=");
      });else {
        if (selectedValueCaptured !== 1 && -1 !== selectedValueCaptured) return "#N/A!";
        computedValueIncoming.forEach(function(entryItemDetailed?: any, itemIndexSenary?: any) {
          formattedTextQuaternary(entryItemDetailed, memberValueQuinary, selectedValueCaptured === 1 ? "<=" : ">=") && (currentValueSecondary = itemIndexSenary);
        });
      }
      return currentValueSecondary < 0 ? "#N/A!" : currentValueSecondary + 1;
    case "INDEX":
      var  selectedValueCombined: any = Array.isArray(lengthValue[0]) ? lengthValue[0] : [[lengthValue[0]]], 
        selectedValueCompact: any = selectedValueCombined.some(Array.isArray) ? selectedValueCombined : selectedValueCombined.map(function(entryItemEffective?: any) {
          return [entryItemEffective];
        }), 
        computedValueIndexed: any = Math.trunc(isFiniteResult(lengthValue[1])) - 1, 
        selectedValueComputed: any = void 0 === lengthValue[2] ? 0 : Math.trunc(isFiniteResult(lengthValue[2])) - 1;
      return selectedValueCompact.length === 1 && void 0 === lengthValue[2] && (selectedValueComputed = computedValueIndexed, computedValueIndexed = 0), computedValueIndexed >= 0 && computedValueIndexed < selectedValueCompact.length && selectedValueComputed >= 0 && selectedValueComputed < selectedValueCompact[computedValueIndexed].length ? selectedValueCompact[computedValueIndexed][selectedValueComputed] : "#REF!";
    case "VLOOKUP":
      var  memberValueSenary: any = lengthValue[0], 
        selectedValueContextual: any = Array.isArray(lengthValue[1]) ? lengthValue[1] : [], 
        computedValueJoined: any = Math.floor(isFiniteResult(lengthValue[2])) - 1, 
        selectedValueCurrent: any = void 0 !== lengthValue[3] && isFiniteResult(lengthValue[3]) === 0, 
        derivedListQuaternary: any = selectedValueContextual.filter(function(entryItemExpanded?: any) {
          return Array.isArray(entryItemExpanded);
        }), 
        selectedValueDerived: any = selectedValueCurrent ? derivedListQuaternary.find(function(entryItemExtended?: any) {
          return "string" == typeof memberValueSenary ? resolveValueQuinary(entryItemExtended[0], memberValueSenary) : formattedTextQuaternary(entryItemExtended[0], memberValueSenary, "=");
        }) : derivedListQuaternary.filter(function(entryItemFallback?: any) {
          return formattedTextQuaternary(entryItemFallback[0], memberValueSenary, "<=");
        }).pop();
      return computedValueJoined < 0 ? "#VALUE!" : derivedListQuaternary.length && computedValueJoined >= derivedListQuaternary[0].length ? "#REF!" : selectedValueDerived ? selectedValueDerived[computedValueJoined] : "#N/A!";
    case "FIRST":
      return void 0 === computedValueContextual[0] ? "" : computedValueContextual[0];
    case "LAST":
      return void 0 === computedValueContextual[computedValueContextual.length - 1] ? "" : computedValueContextual[computedValueContextual.length - 1];
    case "DELTA":
      var  computedValueKeyed: any = resolveValueTertiary(computedValueContextual);
      return computedValueKeyed.length ? computedValueKeyed[computedValueKeyed.length - 1] - computedValueKeyed[0] : "";
    default:
      return "#NAME!";
  }
}
function getCellResult(recordItem?: any, getNameValue?: any): any {
  if (!recordItem) return false;
  if ("literal" === recordItem.type) return recordItem.value;
  if ("name" === recordItem.type) return getNameValue.getName ? getNameValue.getName(recordItem.value) : "#NAME!";
  if ("reference" === recordItem.type) return getNameValue.getCell(recordItem.reference.row, recordItem.reference.column, recordItem.sheet);
  if ("range" === recordItem.type) return getNameValue.getRange(recordItem.start, recordItem.end, recordItem.sheet);
  if ("unary" === recordItem.type) {
    var  computedValueLinked: any = getCellResult(recordItem.value, getNameValue);
    return formattedText(computedValueLinked) ? computedValueLinked : formattedTextSecondary("-" === recordItem.operator ? -isFiniteResult(computedValueLinked) : isFiniteResult(computedValueLinked));
  }
  if ("function" === recordItem.type) {
    if ("IF" === recordItem.name) {
      var  computedValueLocal: any = getCellResult(recordItem.args[0], getNameValue);
      return formattedText(computedValueLocal) ? computedValueLocal : getCellResult(computedValueLocal ? recordItem.args[1] : recordItem.args[2], getNameValue);
    }
    if ("IFERROR" === recordItem.name || "IFNA" === recordItem.name) {
      var  computedValueMapped: any = getCellResult(recordItem.args[0], getNameValue);
      return ("IFERROR" === recordItem.name ? formattedText(computedValueMapped) : /^#N\/A!?$/i.test(computedValueMapped)) ? getCellResult(recordItem.args[1], getNameValue) : computedValueMapped;
    }
    if ("SWITCH" === recordItem.name) {
      var  computedValueMerged: any = getCellResult(recordItem.args[0], getNameValue);
      if (formattedText(computedValueMerged)) return computedValueMerged;
      for (var  numericValueAuxiliary: any = 1; numericValueAuxiliary + 1 < recordItem.args.length; numericValueAuxiliary += 2) {
        var  computedValueNested: any = getCellResult(recordItem.args[numericValueAuxiliary], getNameValue);
        if (formattedText(computedValueNested)) return computedValueNested;
        if (formattedTextQuaternary(computedValueMerged, computedValueNested, "=")) return getCellResult(recordItem.args[numericValueAuxiliary + 1], getNameValue);
      }
      return recordItem.args.length % 2 == 0 ? getCellResult(recordItem.args[recordItem.args.length - 1], getNameValue) : "#N/A!";
    }
    if ("TAG" === recordItem.name || "TAGTIME" === recordItem.name) {
      var  derivedListQuinary: any = recordItem.args.map(function(entryItemFiltered?: any) {
        return "name" === entryItemFiltered.type ? entryItemFiltered.value : getCellResult(entryItemFiltered, getNameValue);
      });
      return resolveValueSecondary(derivedListQuinary).find(formattedText) || formattedTextSecondary(minResult(recordItem.name, derivedListQuinary, getNameValue));
    }
    var  derivedListSenary: any = recordItem.args.map(function(entryItemGrouped?: any) {
      return getCellResult(entryItemGrouped, getNameValue);
    });
    if (!["ISERROR", "ISNA", "ISNUMBER", "ISTEXT", "ISBLANK", "COUNT", "COUNTA", "COUNTIF", "COUNTIFS", "SUMIF", "SUMIFS", "AVERAGEIF", "AVERAGEIFS", "INDEX"].includes(recordItem.name)) {
      var  findValue: any = resolveValueSecondary(derivedListSenary).find(formattedText);
      if (findValue) return findValue;
    }
    return formattedTextSecondary(minResult(recordItem.name, derivedListSenary, getNameValue));
  }
  var  computedValueNormalized: any = getCellResult(recordItem.left, getNameValue), 
    computedValueOrdered: any = getCellResult(recordItem.right, getNameValue);
  return formattedText(computedValueNormalized) ? computedValueNormalized : formattedText(computedValueOrdered) ? computedValueOrdered : ["=", "<>", "<", ">", "<=", ">="].includes(recordItem.operator) ? formattedTextQuaternary(computedValueNormalized, computedValueOrdered, recordItem.operator) : "&" === recordItem.operator ? "".concat(null == computedValueNormalized ? "" : computedValueNormalized).concat(null == computedValueOrdered ? "" : computedValueOrdered) : "+" === recordItem.operator ? formattedTextSecondary(isFiniteResult(computedValueNormalized) + isFiniteResult(computedValueOrdered)) : "-" === recordItem.operator ? formattedTextSecondary(isFiniteResult(computedValueNormalized) - isFiniteResult(computedValueOrdered)) : "*" === recordItem.operator ? formattedTextSecondary(isFiniteResult(computedValueNormalized) * isFiniteResult(computedValueOrdered)) : "/" === recordItem.operator ? isFiniteResult(computedValueOrdered) === 0 ? "#DIV/0!" : formattedTextSecondary(isFiniteResult(computedValueNormalized) / isFiniteResult(computedValueOrdered)) : formattedTextSecondary(Math.pow(isFiniteResult(computedValueNormalized), isFiniteResult(computedValueOrdered)));
}
function evaluateFormulaExpression(fieldValueCurrent?: any, ..._extraArgs: any[]) {
  var  selectedValueExpanded: any = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  try {
    return formattedTextSecondary(getCellResult(pushResult(fieldValueCurrent), extendsHelper(extendsHelper({}, selectedValueExpanded), {}, {
      getCell: selectedValueExpanded.getCell || function(fieldValueDerived?: any, fieldValueDetailed?: any, fieldValueEffective?: any) {
        return fieldValueEffective ? "#REF!" : "";
      },
      getRange: selectedValueExpanded.getRange || function(rowValue?: any, rowValueSecondary?: any, fieldValueExpanded?: any) {
        var  itemListOctonary: any[] = [];
        if ((Math.abs(rowValueSecondary.row - rowValue.row) + 1) * (Math.abs(rowValueSecondary.column - rowValue.column) + 1) > 1000000) return "#NUM!";
        for (var  minValue: any = Math.min(rowValue.row, rowValueSecondary.row); minValue <= Math.max(rowValue.row, rowValueSecondary.row); minValue += 1) {
          for (var  itemListNonary: any[] = [], minValueSecondary = Math.min(rowValue.column, rowValueSecondary.column); minValueSecondary <= Math.max(rowValue.column, rowValueSecondary.column); minValueSecondary += 1) itemListNonary.push(selectedValueExpanded.getCell ? selectedValueExpanded.getCell(minValue, minValueSecondary, fieldValueExpanded) : fieldValueExpanded ? "#REF!" : "");
          itemListOctonary.push(itemListNonary);
        }
        return itemListOctonary;
      }
    })));
  } catch (currentValueTertiary: any) {
    return "#ERROR!";
  }
}
function resolveValueSenary(fieldValueExtended?: any, fieldValueFallback?: any) {
  return Object.prototype.hasOwnProperty.call(fieldValueExtended || {}, fieldValueFallback);
}
function fromResult(fieldValueFiltered?: any, fieldValueGrouped?: any, ..._extraArgs: any[]) {
  var  selectedValueExtended: any = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
  return Array.from(new Set(["modelDataUuid", "dataUuid", "tagUuid", "tagId", "pointUuid", "dataName", "tagName"].concat(toConsumableArray(Array.isArray(selectedValueExtended) ? selectedValueExtended : [])))).some(function(entryItemHandled?: any) {
    return resolveValueSenary(fieldValueFiltered, entryItemHandled) && String(fieldValueFiltered[entryItemHandled]) === String(fieldValueGrouped);
  });
}
function resolveValueSeptenary(fieldValueHandled?: any, fieldValueIncoming?: any, fieldValueIndexed?: any, fieldValueJoined?: any, fieldValueKeyed?: any) {
  var  selectedValueFallback: any = Array.isArray(fieldValueHandled) ? fieldValueHandled : [], 
    selectedValueFiltered: any = selectedValueFallback[Math.min(Math.max(Number(fieldValueIndexed) - fieldValueJoined, 0), Math.max(selectedValueFallback.length - 1, 0))] || selectedValueFallback[0] || {};
  return null == fieldValueIncoming || "" === fieldValueIncoming || "string" != typeof fieldValueIncoming || resolveValueSenary(selectedValueFiltered, fieldValueIncoming) || fromResult(selectedValueFiltered, fieldValueIncoming, fieldValueKeyed) ? selectedValueFiltered : selectedValueFallback.find(function(entryItemIncoming?: any) {
    return fromResult(entryItemIncoming, fieldValueIncoming, fieldValueKeyed);
  }) || null;
}
function createFieldDisplayResolver(fieldValueLinked?: any, ..._extraArgs: any[]) {
  var  selectedValueGrouped: any = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2, 
    selectedValueHandled: any = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  return {
    getTag: function(fieldValueLocal?: any, fieldValueMapped?: any) {
      var  computedValueOutgoing: any = resolveValueSeptenary(fieldValueLinked, fieldValueLocal, fieldValueMapped, selectedValueGrouped, selectedValueHandled.identityFields);
      return computedValueOutgoing ? function(fieldValueMerged?: any, itemIndexSeptenary?: any) {
        if (!fieldValueMerged) return "";
        if (itemIndexSeptenary && "string" == typeof itemIndexSeptenary && resolveValueSenary(fieldValueMerged, itemIndexSeptenary)) return fieldValueMerged[itemIndexSeptenary];
        for (var  numericValueAlternate: any = 0, itemListDenary = ["dataValue", "value", "currentValue", "realValue", "aggregateValue"]; numericValueAlternate < itemListDenary.length; numericValueAlternate++) {
          var  numericValue12Value: any = itemListDenary[numericValueAlternate];
          if (resolveValueSenary(fieldValueMerged, numericValue12Value)) return fieldValueMerged[numericValue12Value];
        }
        var  findValueSecondary: any = Object.keys(fieldValueMerged || {}).find(function(entryItemIndexed?: any) {
          return !entryItemIndexed.startsWith("_") && Number.isFinite(Number(fieldValueMerged[entryItemIndexed]));
        });
        return findValueSecondary ? fieldValueMerged[findValueSecondary] : "";
      }(computedValueOutgoing, fieldValueLocal) : "#N/A!";
    },
    getTagTime: function(fieldValueNested?: any, fieldValueNormalized?: any) {
      var  computedValuePending: any = resolveValueSeptenary(fieldValueLinked, fieldValueNested, fieldValueNormalized, selectedValueGrouped, selectedValueHandled.identityFields);
      return computedValuePending ? function(fieldValueOrdered?: any, itemIndexOctonary?: any) {
        if (!fieldValueOrdered) return "";
        if (itemIndexOctonary && "string" == typeof itemIndexOctonary && /time|date/i.test(itemIndexOctonary) && resolveValueSenary(fieldValueOrdered, itemIndexOctonary)) return fieldValueOrdered[itemIndexOctonary];
        for (var  numericValueBackup: any = 0, itemListAuxiliary = ["recordTime", "updateTime", "happenTime", "time", "timestamp"]; numericValueBackup < itemListAuxiliary.length; numericValueBackup++) {
          var  numericValue13Value: any = itemListAuxiliary[numericValueBackup];
          if (resolveValueSenary(fieldValueOrdered, numericValue13Value)) return fieldValueOrdered[numericValue13Value];
        }
        return "";
      }(computedValuePending, fieldValueNested) : "#N/A!";
    }
  };
}
function createWorkbookReferenceResolver(sheetsValue?: any, ..._extraArgs: any[]) {
  var  selectedValueIncoming: any = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, 
    selectedValueIndexed: any = sheetsValue && sheetsValue.sheets || {}, 
    valueMap: any = new Map(), 
    valueSet: any = new Set(), 
    valueMapSecondary: any = new Map();
  Object.keys(selectedValueIndexed).forEach(function(entryItemJoined?: any) {
    valueMapSecondary.set(String(entryItemJoined).toLowerCase(), entryItemJoined);
    selectedValueIndexed[entryItemJoined] && selectedValueIndexed[entryItemJoined].name && valueMapSecondary.set(String(selectedValueIndexed[entryItemJoined].name).toLowerCase(), entryItemJoined);
  });
  var  handleActionQuaternary: any = function(fieldValueOutgoing?: any, fieldValuePending?: any, fieldValuePreferred?: any) {
    var value43Value: any = selectedValueIndexed[fieldValueOutgoing];
    if (!value43Value || fieldValuePending < 0 || fieldValuePreferred < 0 || fieldValuePending > 1048575 || fieldValuePreferred > 16383) return "#REF!";
    var serializedData: any = JSON.stringify([fieldValueOutgoing, fieldValuePending, fieldValuePreferred]);
    if (valueMap.has(serializedData)) return valueMap.get(serializedData);
    if (valueSet.has(serializedData)) return "#REF!";
    valueSet.add(serializedData);
    var currentValueQuaternary, 
      selectedValueJoined: any = value43Value.cellData && value43Value.cellData[fieldValuePending] ? value43Value.cellData[fieldValuePending][fieldValuePreferred] : null, 
      selectedValueKeyed: any = (currentValueQuaternary = selectedValueJoined) ? Object.prototype.hasOwnProperty.call(currentValueQuaternary, "v") ? currentValueQuaternary.v : currentValueQuaternary.p && currentValueQuaternary.p.body && "string" == typeof currentValueQuaternary.p.body.dataStream ? currentValueQuaternary.p.body.dataStream.replace(/\r\n$/, "") : "" : "", 
      handleActionQuinary: any = function(fieldValuePrepared?: any) {
        return void 0 === fieldValuePrepared ? fieldValueOutgoing : valueMapSecondary.get(String(fieldValuePrepared).toLowerCase());
      }, 
      handleActionSenary: any = function(fieldValuePrimary?: any, fieldValueQueued?: any, fieldValueReceived?: any) {
        return handleActionQuaternary(handleActionQuinary(fieldValueReceived), fieldValuePrimary, fieldValueQueued);
      };
    return selectedValueJoined && selectedValueJoined.f && (selectedValueKeyed = evaluateFormulaExpression(selectedValueJoined.f, extendsHelper(extendsHelper({}, selectedValueIncoming), {}, {
      formulaRow: fieldValuePending,
      formulaSheet: fieldValueOutgoing,
      getCell: handleActionSenary,
      getRange: function(rowValueTertiary?: any, rowValueQuaternary?: any, fieldValueResolved?: any) {
        if ((Math.abs(rowValueQuaternary.row - rowValueTertiary.row) + 1) * (Math.abs(rowValueQuaternary.column - rowValueTertiary.column) + 1) > 1000000) return "#NUM!";
        if (!selectedValueIndexed[handleActionQuinary(fieldValueResolved)]) return "#REF!";
        for (var itemListAlternate: any[] = [], minValueTertiary = Math.min(rowValueTertiary.row, rowValueQuaternary.row); minValueTertiary <= Math.max(rowValueTertiary.row, rowValueQuaternary.row); minValueTertiary += 1) {
          for (var itemListBackup: any[] = [], minValueQuaternary = Math.min(rowValueTertiary.column, rowValueQuaternary.column); minValueQuaternary <= Math.max(rowValueTertiary.column, rowValueQuaternary.column); minValueQuaternary += 1) itemListBackup.push(handleActionSenary(minValueTertiary, minValueQuaternary, fieldValueResolved));
          itemListAlternate.push(itemListBackup);
        }
        return itemListAlternate;
      }
    }))), valueSet.delete(serializedData), valueMap.set(serializedData, selectedValueKeyed), selectedValueKeyed;
  };
  return Object.keys(selectedValueIndexed).forEach(function(entryItemKeyed?: any) {
    var  item34Value: any = selectedValueIndexed[entryItemKeyed];
    item34Value && Object.keys(item34Value.cellData || {}).forEach(function(entryItemLinked?: any) {
      Object.keys(item34Value.cellData[entryItemLinked] || {}).forEach(function(entryItemLocal?: any) {
        var  item36Value: any = item34Value.cellData[entryItemLinked][entryItemLocal];
        item36Value && item36Value.f && (item36Value.v = handleActionQuaternary(entryItemKeyed, Number(entryItemLinked), Number(entryItemLocal)));
      });
    });
  }), sheetsValue;
}
export { evaluateFormulaExpression };
export { createFieldDisplayResolver };
export { createWorkbookReferenceResolver };