import extendsHelper from "@babel/runtime/helpers/esm/extends"; // Recovered webpack module 18df from chunk-113db975.
// Extracted shared module 18df
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
var literalValue = /^\$?([A-Z]{1,3})\$?(\d+)$/,
  literalValueSecondary = /^#(?:ERROR!|VALUE!|REF!|DIV\/0!|NAME[!?]|N\/A!?|NUM!|NULL!|SPILL!|CALC!|CYCLE!)$/i;
function formattedText(itemValue) {
  return "string" == typeof itemValue && literalValueSecondary.test(itemValue);
}
function splitResult(splitValue) {
  return splitValue.split("").reduce(function (accumulator, currentItem) {
    return 26 * accumulator + currentItem.charCodeAt(0) - 64;
  }, 0) - 1;
}
function resolveValue(currentValue) {
  var execValue = literalValue.exec(String(currentValue || "").toUpperCase());
  return !execValue || Number(execValue[2]) < 1 || Number(execValue[2]) > 1048576 || splitResult(execValue[1]) > 16383 ? null : {
    row: Number(execValue[2]) - 1,
    column: splitResult(execValue[1])
  };
}
function pushResult(entryValue) {
  var computedValue = function (dataValue) {
      for (var itemList = [], numericValueSecondary = 0, normalizedText = String(dataValue || "").trim().replace(/^=/, ""); numericValueSecondary < normalizedText.length;) {
        var numericValue2Value = normalizedText[numericValueSecondary];
        if (/\s/.test(numericValue2Value)) numericValueSecondary += 1;else {
          if ("\"" !== numericValue2Value) {
            var matchValue = normalizedText.slice(numericValueSecondary).match(/^#(?:DIV\/0!|N\/A!?|NAME[!?]|[A-Z]+!)/i);
            if (matchValue) {
              itemList.push({
                type: "value",
                value: matchValue[0].toUpperCase()
              });
              numericValueSecondary += matchValue[0].length;
            } else {
              var selectedValue = normalizedText.slice(numericValueSecondary).match(/^'((?:[^']|'')*)'!\s*/) || normalizedText.slice(numericValueSecondary).match(/^([A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*)!\s*/);
              if (selectedValue) {
                itemList.push({
                  type: "sheet",
                  value: selectedValue[1].replace(/''/g, "'")
                });
                numericValueSecondary += selectedValue[0].length;
              } else {
                var matchValueSecondary = normalizedText.slice(numericValueSecondary).match(/^\$?[A-Za-z]{1,3}\$?\d+(?![A-Za-z0-9_.$\u0080-\uFFFF])/);
                if (matchValueSecondary) {
                  itemList.push({
                    type: "reference",
                    value: matchValueSecondary[0]
                  });
                  numericValueSecondary += matchValueSecondary[0].length;
                } else {
                  var matchValueTertiary = normalizedText.slice(numericValueSecondary).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?/);
                  if (matchValueTertiary) {
                    itemList.push({
                      type: "value",
                      value: Number(matchValueTertiary[0])
                    });
                    numericValueSecondary += matchValueTertiary[0].length;
                  } else {
                    var matchValueQuaternary = normalizedText.slice(numericValueSecondary).match(/^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*/);
                    if (matchValueQuaternary) {
                      itemList.push({
                        type: "identifier",
                        value: matchValueQuaternary[0]
                      });
                      numericValueSecondary += matchValueQuaternary[0].length;
                    } else {
                      var matchValueQuinary = normalizedText.slice(numericValueSecondary).match(/^(<=|>=|<>|=)/);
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
            var textValue = "";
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
    numericValue = 0,
    handleAction = function () {
      return computedValue[numericValue];
    },
    handleActionSecondary = function (optionValue) {
      return handleAction().value === optionValue && (numericValue += 1, true);
    },
    handleActionTertiary = function (inputValue) {
      if (!handleActionSecondary(inputValue)) throw new Error("expected ".concat(inputValue));
    };
  function createResult(resultValue) {
    var computedValueTertiary = handleAction();
    if ("reference" !== computedValueTertiary.type) throw new Error("cell reference expected");
    numericValue += 1;
    var computedValueQuaternary = resolveValue(computedValueTertiary.value);
    if (!computedValueQuaternary) return {
      type: "literal",
      value: "#REF!"
    };
    if (!handleActionSecondary(":")) return {
      type: "reference",
      reference: computedValueQuaternary,
      sheet: resultValue
    };
    var localValue = resultValue;
    "sheet" === handleAction().type && (localValue = handleAction().value, numericValue += 1);
    var computedValueQuinary = handleAction();
    if ("reference" !== computedValueQuinary.type) throw new Error("range end expected");
    numericValue += 1;
    var computedValueSenary = resolveValue(computedValueQuinary.value);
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
  function createResultSecondary() {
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
    for (var computedValueSeptenary = function () {
      if (handleActionSecondary("(")) {
        var computedValueOctonary = resolveValueAuxiliary();
        return handleActionTertiary(")"), computedValueOctonary;
      }
      var computedValueNonary = handleAction();
      if ("sheet" === computedValueNonary.type) return numericValue += 1, createResult(computedValueNonary.value);
      if ("reference" === computedValueNonary.type) return createResult();
      if ("value" === computedValueNonary.type) return numericValue += 1, {
        type: "literal",
        value: computedValueNonary.value
      };
      if ("identifier" !== computedValueNonary.type) throw new Error("value expected");
      if (numericValue += 1, handleActionSecondary("(")) {
        var itemListSecondary = [];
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
  function resolveValueOctonary() {
    var computedValueDenary = createResultSecondary();
    return handleActionSecondary("^") && (computedValueDenary = {
      type: "binary",
      operator: "^",
      left: computedValueDenary,
      right: resolveValueOctonary()
    }), computedValueDenary;
  }
  function resolveValueNonary() {
    for (var computedValueAuxiliary = resolveValueOctonary(); "*" === handleAction().value || "/" === handleAction().value;) {
      var fieldValue = handleAction().value;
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
    for (var computedValueAlternate = resolveValueNonary(); "+" === handleAction().value || "-" === handleAction().value;) {
      var fieldValueSecondary = handleAction().value;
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
    for (var computedValueBackup = resolveValueAlternate(); ["=", "<>", "<", ">", "<=", ">="].includes(handleAction().value);) {
      var fieldValueTertiary = handleAction().value;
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
    for (var computedValueCached = resolveValueDenary(); handleActionSecondary("&");) computedValueCached = {
      type: "binary",
      operator: "&",
      left: computedValueCached,
      right: resolveValueDenary()
    };
    return computedValueCached;
  }
  var computedValueSecondary = resolveValueAuxiliary();
  if ("eof" !== handleAction().type) throw new Error("unexpected token");
  return computedValueSecondary;
}
function resolveValueSecondary(cellValue) {
  for (var itemListTertiary = [], itemListQuaternary = [cellValue]; itemListQuaternary.length;) {
    var popValue = itemListQuaternary.pop();
    if (Array.isArray(popValue)) {
      for (var computedValueCandidate = popValue.length - 1; computedValueCandidate >= 0; computedValueCandidate -= 1) itemListQuaternary.push(popValue[computedValueCandidate]);
    } else itemListTertiary.push(popValue);
  }
  return itemListTertiary;
}
function isFiniteResult(payloadValue) {
  if (Array.isArray(payloadValue)) return isFiniteResult(resolveValueSecondary(payloadValue)[0]);
  if ("boolean" == typeof payloadValue) return payloadValue ? 1 : 0;
  if (null == payloadValue || "" === payloadValue) return 0;
  var numericValueTertiary = Number(payloadValue);
  return Number.isFinite(numericValueTertiary) ? numericValueTertiary : NaN;
}
function formattedTextSecondary(fieldValueQuaternary) {
  return "number" != typeof fieldValueQuaternary ? fieldValueQuaternary : Number.isNaN(fieldValueQuaternary) ? "#VALUE!" : Number.isFinite(fieldValueQuaternary) ? Object.is(fieldValueQuaternary, -0) ? 0 : fieldValueQuaternary : "#NUM!";
}
function numberResult(fieldValueQuinary, fieldValueSenary) {
  var derivedList = String(fieldValueQuinary).split("e"),
    computedValueCaptured = slicedToArray(derivedList, 2),
    memberValue = computedValueCaptured[0],
    memberValueSecondary = computedValueCaptured[1],
    selectedValueSecondary = void 0 === memberValueSecondary ? "0" : memberValueSecondary;
  return Number("".concat(memberValue, "e").concat(Number(selectedValueSecondary) + fieldValueSenary));
}
function formattedTextTertiary(fieldValueSeptenary, fieldValueOctonary, fieldValueNonary) {
  var computedValueCombined = isFiniteResult(fieldValueSeptenary),
    truncValue = Math.trunc(isFiniteResult(void 0 === fieldValueOctonary ? 0 : fieldValueOctonary));
  if (!Number.isFinite(computedValueCombined) || !Number.isFinite(truncValue)) return "#VALUE!";
  if (truncValue > 308) return computedValueCombined;
  if (truncValue < -308) return 0;
  var computedValueCompact = numberResult(Math.abs(computedValueCombined), truncValue);
  if (!Number.isFinite(computedValueCompact)) return computedValueCombined;
  var selectedValueTertiary = "up" === fieldValueNonary ? Math.ceil(computedValueCompact) : "down" === fieldValueNonary ? Math.floor(computedValueCompact) : Math.round(computedValueCompact);
  return formattedTextSecondary(Math.sign(computedValueCombined) * numberResult(selectedValueTertiary, -truncValue));
}
function resolveValueTertiary(fieldValueDenary) {
  return resolveValueSecondary(fieldValueDenary).filter(function (entryItem) {
    return !formattedText(entryItem) && "" !== entryItem && null != entryItem;
  }).map(isFiniteResult).filter(function (entryItemSecondary) {
    return !Number.isNaN(entryItemSecondary);
  });
}
function formattedTextQuaternary(toLowerCaseValue, toLowerCaseValueSecondary, fieldValueAuxiliary) {
  var selectedValueQuaternary = "string" == typeof toLowerCaseValue ? toLowerCaseValue.toLowerCase() : toLowerCaseValue,
    selectedValueQuinary = "string" == typeof toLowerCaseValueSecondary ? toLowerCaseValueSecondary.toLowerCase() : toLowerCaseValueSecondary;
  return "=" === fieldValueAuxiliary ? selectedValueQuaternary === selectedValueQuinary : "<>" === fieldValueAuxiliary ? selectedValueQuaternary !== selectedValueQuinary : "<" === fieldValueAuxiliary ? selectedValueQuaternary < selectedValueQuinary : ">" === fieldValueAuxiliary ? selectedValueQuaternary > selectedValueQuinary : "<=" === fieldValueAuxiliary ? selectedValueQuaternary <= selectedValueQuinary : selectedValueQuaternary >= selectedValueQuinary;
}
function resolveValueQuaternary(fieldValueAlternate, fieldValueBackup) {
  var stringValue = String(null == fieldValueBackup ? "" : fieldValueBackup),
    execValueSecondary = /^(<>|<=|>=|=|<|>)(.*)$/.exec(stringValue),
    selectedValueSenary = execValueSecondary ? execValueSecondary[2] : stringValue,
    numericValueQuaternary = Number(fieldValueAlternate),
    numericValueQuinary = Number(selectedValueSenary),
    selectedValueSeptenary = Number.isFinite(numericValueQuaternary) && "" !== selectedValueSenary.trim() ? numericValueQuaternary : fieldValueAlternate,
    selectedValueOctonary = Number.isFinite(numericValueQuinary) && "" !== selectedValueSenary.trim() ? numericValueQuinary : selectedValueSenary;
  if ((!execValueSecondary || "=" === execValueSecondary[1] || "<>" === execValueSecondary[1]) && /[*?~]/.test(selectedValueSenary)) {
    var computedValueComputed = resolveValueQuinary(fieldValueAlternate, selectedValueSenary);
    return execValueSecondary && "<>" === execValueSecondary[1] ? !computedValueComputed : computedValueComputed;
  }
  return formattedTextQuaternary(selectedValueSeptenary, selectedValueOctonary, execValueSecondary ? execValueSecondary[1] : "=");
}
function isNaNResult(fieldValueCached) {
  if (null == fieldValueCached || "" === fieldValueCached) return null;
  var selectedValueNonary = "number" == typeof fieldValueCached ? new Date(new Date(1899, 11, 30).getTime() + 86400000 * fieldValueCached) : new Date(fieldValueCached);
  return Number.isNaN(selectedValueNonary.getTime()) ? null : selectedValueNonary;
}
function resolveValueQuinary(fieldValueCandidate, fieldValueCaptured) {
  for (var textValueSecondary = "", stringValueSecondary = String(fieldValueCaptured), numericValueSenary = 0; numericValueSenary < stringValueSecondary.length; numericValueSenary += 1) {
    var numericValue6Value = stringValueSecondary[numericValueSenary];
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
function minResult(fieldValueCombined, lengthValue) {
  var selectedValueDenary = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    computedValueContextual = resolveValueSecondary(lengthValue);
  switch (fieldValueCombined) {
    case "TAG":
      return selectedValueDenary.getTag ? selectedValueDenary.getTag(lengthValue[0], selectedValueDenary.formulaRow) : "#N/A!";
    case "TAGTIME":
      return selectedValueDenary.getTagTime ? selectedValueDenary.getTagTime(lengthValue[0], selectedValueDenary.formulaRow) : "";
    case "SUM":
      return resolveValueTertiary(computedValueContextual).reduce(function (accumulatorSecondary, currentItemSecondary) {
        return accumulatorSecondary + currentItemSecondary;
      }, 0);
    case "AVG":
    case "AVERAGE":
      var computedValueCurrent = resolveValueTertiary(computedValueContextual);
      return computedValueCurrent.length ? computedValueCurrent.reduce(function (accumulatorTertiary, currentItemTertiary) {
        return accumulatorTertiary + currentItemTertiary;
      }, 0) / computedValueCurrent.length : "#DIV/0!";
    case "MIN":
      var computedValueDerived = resolveValueTertiary(computedValueContextual);
      return computedValueDerived.length ? computedValueDerived.reduce(function (accumulatorQuaternary, currentItemQuaternary) {
        return Math.min(accumulatorQuaternary, currentItemQuaternary);
      }, 1 / 0) : 0;
    case "MAX":
      var computedValueDetailed = resolveValueTertiary(computedValueContextual);
      return computedValueDetailed.length ? computedValueDetailed.reduce(function (accumulatorQuinary, currentItemQuinary) {
        return Math.max(accumulatorQuinary, currentItemQuinary);
      }, -1 / 0) : 0;
    case "COUNT":
      return computedValueContextual.filter(function (entryItemTertiary) {
        return null != entryItemTertiary && "" !== entryItemTertiary && !formattedText(entryItemTertiary) && !Number.isNaN(isFiniteResult(entryItemTertiary));
      }).length;
    case "COUNTA":
      return computedValueContextual.filter(function (entryItemQuaternary) {
        return null != entryItemQuaternary && "" !== entryItemQuaternary;
      }).length;
    case "COUNTIF":
      return formattedText(lengthValue[1]) ? lengthValue[1] : resolveValueSecondary(lengthValue[0]).filter(function (entryItemQuinary) {
        return resolveValueQuaternary(entryItemQuinary, lengthValue[1]);
      }).length;
    case "SUMIF":
      var computedValueEffective = resolveValueSecondary(lengthValue[0]),
        selectedValueAuxiliary = void 0 === lengthValue[2] ? computedValueEffective : resolveValueSecondary(lengthValue[2]);
      if (formattedText(lengthValue[1])) return lengthValue[1];
      var flatMapValue = computedValueEffective.flatMap(function (fieldValueCompact, itemIndex) {
        return resolveValueQuaternary(fieldValueCompact, lengthValue[1]) ? [selectedValueAuxiliary[itemIndex]] : [];
      });
      return flatMapValue.find(formattedText) || resolveValueTertiary(flatMapValue).reduce(function (accumulatorSenary, currentItemSenary) {
        return accumulatorSenary + currentItemSenary;
      }, 0);
    case "COUNTIFS":
      if (lengthValue.length < 2 || lengthValue.length % 2 != 0) return "#VALUE!";
      for (var itemListQuinary = [], numericValueSeptenary = 0; numericValueSeptenary + 1 < lengthValue.length; numericValueSeptenary += 2) itemListQuinary.push({
        range: resolveValueSecondary(lengthValue[numericValueSeptenary]),
        criteria: lengthValue[numericValueSeptenary + 1]
      });
      if (itemListQuinary.some(function (entryItemSenary) {
        return formattedText(entryItemSenary.criteria);
      })) return itemListQuinary.find(function (entryItemSeptenary) {
        return formattedText(entryItemSeptenary.criteria);
      }).criteria;
      if (itemListQuinary.some(function (entryItemOctonary) {
        return entryItemOctonary.range.length !== itemListQuinary[0].range.length;
      })) return "#VALUE!";
      var selectedValueAlternate = itemListQuinary.length ? Math.max.apply(Math, toConsumableArray(itemListQuinary.map(function (entryItemNonary) {
        return entryItemNonary.range.length;
      }))) : 0;
      return Array.from({
        length: selectedValueAlternate
      }, function (fieldValueComputed, itemIndexSecondary) {
        return itemListQuinary.every(function (entryItemDenary) {
          return resolveValueQuaternary(entryItemDenary.range[itemIndexSecondary], entryItemDenary.criteria);
        });
      }).filter(Boolean).length;
    case "SUMIFS":
      if (lengthValue.length < 3 || lengthValue.length % 2 != 1) return "#VALUE!";
      for (var computedValueExpanded = resolveValueSecondary(lengthValue[0]), itemListSenary = [], numericValueOctonary = 1; numericValueOctonary + 1 < lengthValue.length; numericValueOctonary += 2) itemListSenary.push({
        range: resolveValueSecondary(lengthValue[numericValueOctonary]),
        criteria: lengthValue[numericValueOctonary + 1]
      });
      if (itemListSenary.some(function (entryItemAuxiliary) {
        return formattedText(entryItemAuxiliary.criteria);
      })) return itemListSenary.find(function (entryItemAlternate) {
        return formattedText(entryItemAlternate.criteria);
      }).criteria;
      if (itemListSenary.some(function (entryItemBackup) {
        return entryItemBackup.range.length !== computedValueExpanded.length;
      })) return "#VALUE!";
      var derivedListSecondary = computedValueExpanded.filter(function (entryItemCached, itemIndexTertiary) {
        return itemListSenary.every(function (entryItemCandidate) {
          return resolveValueQuaternary(entryItemCandidate.range[itemIndexTertiary], entryItemCandidate.criteria);
        });
      });
      return derivedListSecondary.find(formattedText) || resolveValueTertiary(derivedListSecondary).reduce(function (accumulatorSeptenary, currentItemSeptenary) {
        return accumulatorSeptenary + currentItemSeptenary;
      }, 0);
    case "AVERAGEIF":
      var computedValueExtended = resolveValueSecondary(lengthValue[0]),
        selectedValueBackup = void 0 === lengthValue[2] ? computedValueExtended : resolveValueSecondary(lengthValue[2]);
      if (formattedText(lengthValue[1])) return lengthValue[1];
      var flatMapValueSecondary = computedValueExtended.flatMap(function (fieldValueContextual, itemIndexQuaternary) {
        return resolveValueQuaternary(fieldValueContextual, lengthValue[1]) ? [selectedValueBackup[itemIndexQuaternary]] : [];
      });
      if (flatMapValueSecondary.some(formattedText)) return flatMapValueSecondary.find(formattedText);
      var computedValueFallback = resolveValueTertiary(flatMapValueSecondary);
      return computedValueFallback.length ? computedValueFallback.reduce(function (accumulatorOctonary, currentItemOctonary) {
        return accumulatorOctonary + currentItemOctonary;
      }, 0) / computedValueFallback.length : "#DIV/0!";
    case "AVERAGEIFS":
      if (lengthValue.length < 3 || lengthValue.length % 2 != 1) return "#VALUE!";
      for (var computedValueFiltered = resolveValueSecondary(lengthValue[0]), itemListSeptenary = [], numericValueNonary = 1; numericValueNonary + 1 < lengthValue.length; numericValueNonary += 2) itemListSeptenary.push({
        range: resolveValueSecondary(lengthValue[numericValueNonary]),
        criteria: lengthValue[numericValueNonary + 1]
      });
      if (itemListSeptenary.some(function (entryItemCaptured) {
        return formattedText(entryItemCaptured.criteria);
      })) return itemListSeptenary.find(function (entryItemCombined) {
        return formattedText(entryItemCombined.criteria);
      }).criteria;
      if (itemListSeptenary.some(function (entryItemCompact) {
        return entryItemCompact.range.length !== computedValueFiltered.length;
      })) return "#VALUE!";
      var derivedListTertiary = computedValueFiltered.filter(function (entryItemComputed, itemIndexQuinary) {
        return itemListSeptenary.every(function (entryItemContextual) {
          return resolveValueQuaternary(entryItemContextual.range[itemIndexQuinary], entryItemContextual.criteria);
        });
      });
      if (derivedListTertiary.some(formattedText)) return derivedListTertiary.find(formattedText);
      var computedValueGrouped = resolveValueTertiary(derivedListTertiary);
      return computedValueGrouped.length ? computedValueGrouped.reduce(function (accumulatorNonary, currentItemNonary) {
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
      for (var memberValueTertiary = lengthValue[0], numericValueDenary = 1; numericValueDenary + 1 < lengthValue.length; numericValueDenary += 2) if (formattedTextQuaternary(memberValueTertiary, lengthValue[numericValueDenary], "=")) return lengthValue[numericValueDenary + 1];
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
      var absValue = Math.abs(isFiniteResult(lengthValue[1] || 1));
      return absValue ? Math.ceil(isFiniteResult(lengthValue[0]) / absValue) * absValue : 0;
    case "FLOOR":
    case "FLOOR.MATH":
      var absValueSecondary = Math.abs(isFiniteResult(lengthValue[1] || 1));
      return absValueSecondary ? Math.floor(isFiniteResult(lengthValue[0]) / absValueSecondary) * absValueSecondary : 0;
    case "ROUND":
      return formattedTextTertiary(lengthValue[0], lengthValue[1], "nearest");
    case "ROUNDDOWN":
      return formattedTextTertiary(lengthValue[0], lengthValue[1], "down");
    case "ROUNDUP":
      return formattedTextTertiary(lengthValue[0], lengthValue[1], "up");
    case "CONCAT":
    case "CONCATENATE":
      return computedValueContextual.map(function (entryItemCurrent) {
        return null == entryItemCurrent ? "" : String(entryItemCurrent);
      }).join("");
    case "LEN":
      return String(null === lengthValue[0] || void 0 === lengthValue[0] ? "" : lengthValue[0]).length;
    case "LEFT":
      return isFiniteResult(lengthValue[1]) < 0 ? "#VALUE!" : String(void 0 === lengthValue[0] || null === lengthValue[0] ? "" : lengthValue[0]).slice(0, void 0 === lengthValue[1] ? 1 : isFiniteResult(lengthValue[1]));
    case "RIGHT":
      var stringValueTertiary = String(void 0 === lengthValue[0] || null === lengthValue[0] ? "" : lengthValue[0]),
        selectedValueCached = void 0 === lengthValue[1] ? 1 : isFiniteResult(lengthValue[1]);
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
      var dateValue = new Date(isFiniteResult(lengthValue[0]), isFiniteResult(lengthValue[1]) - 1, isFiniteResult(lengthValue[2]));
      return Number.isNaN(dateValue.getTime()) ? "#VALUE!" : dateValue.toISOString();
    case "NOW":
      return new Date().toISOString();
    case "TODAY":
      var dateValueSecondary = new Date();
      return dateValueSecondary.setHours(0, 0, 0, 0), dateValueSecondary.toISOString();
    case "TEXT":
      var memberValueQuaternary = lengthValue[0],
        stringValueQuaternary = String(lengthValue[1] || "");
      if (isNaNResult(memberValueQuaternary) && /[ymdhHs]/i.test(stringValueQuaternary)) {
        var computedValueHandled = isNaNResult(memberValueQuaternary);
        return stringValueQuaternary.replace(/yyyy|yy|mm|m|dd|d|hh|h|ss|s/gi, function (leftItem, leftItemSecondary) {
          var normalizedTextSecondary = leftItem[0].toLowerCase(),
            selectedValueDetailed = "m" === normalizedTextSecondary && (/h[^ymd]*$/i.test(stringValueQuaternary.slice(0, leftItemSecondary)) || /^[^ymdh]*s/i.test(stringValueQuaternary.slice(leftItemSecondary + leftItem.length))),
            selectedValueEffective = "y" === normalizedTextSecondary ? computedValueHandled.getFullYear() : "m" === normalizedTextSecondary ? selectedValueDetailed ? computedValueHandled.getMinutes() : computedValueHandled.getMonth() + 1 : "d" === normalizedTextSecondary ? computedValueHandled.getDate() : "h" === normalizedTextSecondary ? computedValueHandled.getHours() : computedValueHandled.getSeconds();
          return "y" === normalizedTextSecondary && leftItem.length === 2 ? String(selectedValueEffective).slice(-2) : String(selectedValueEffective).padStart(leftItem.length, "0");
        });
      }
      var execValueTertiary = /^(#,##)?0(?:\.([0#]+))?(%)?$/.exec(stringValueQuaternary);
      if (execValueTertiary && Number.isFinite(isFiniteResult(memberValueQuaternary))) {
        var selectedValueCandidate = execValueTertiary[2] || "";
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
      var memberValueQuinary = lengthValue[0],
        computedValueIncoming = resolveValueSecondary(lengthValue[1]),
        selectedValueCaptured = void 0 === lengthValue[2] ? 1 : isFiniteResult(lengthValue[2]),
        currentValueSecondary = -1;
      if (selectedValueCaptured === 0) currentValueSecondary = computedValueIncoming.findIndex(function (entryItemDerived) {
        return "string" == typeof memberValueQuinary ? resolveValueQuinary(entryItemDerived, memberValueQuinary) : formattedTextQuaternary(entryItemDerived, memberValueQuinary, "=");
      });else {
        if (selectedValueCaptured !== 1 && -1 !== selectedValueCaptured) return "#N/A!";
        computedValueIncoming.forEach(function (entryItemDetailed, itemIndexSenary) {
          formattedTextQuaternary(entryItemDetailed, memberValueQuinary, selectedValueCaptured === 1 ? "<=" : ">=") && (currentValueSecondary = itemIndexSenary);
        });
      }
      return currentValueSecondary < 0 ? "#N/A!" : currentValueSecondary + 1;
    case "INDEX":
      var selectedValueCombined = Array.isArray(lengthValue[0]) ? lengthValue[0] : [[lengthValue[0]]],
        selectedValueCompact = selectedValueCombined.some(Array.isArray) ? selectedValueCombined : selectedValueCombined.map(function (entryItemEffective) {
          return [entryItemEffective];
        }),
        computedValueIndexed = Math.trunc(isFiniteResult(lengthValue[1])) - 1,
        selectedValueComputed = void 0 === lengthValue[2] ? 0 : Math.trunc(isFiniteResult(lengthValue[2])) - 1;
      return selectedValueCompact.length === 1 && void 0 === lengthValue[2] && (selectedValueComputed = computedValueIndexed, computedValueIndexed = 0), computedValueIndexed >= 0 && computedValueIndexed < selectedValueCompact.length && selectedValueComputed >= 0 && selectedValueComputed < selectedValueCompact[computedValueIndexed].length ? selectedValueCompact[computedValueIndexed][selectedValueComputed] : "#REF!";
    case "VLOOKUP":
      var memberValueSenary = lengthValue[0],
        selectedValueContextual = Array.isArray(lengthValue[1]) ? lengthValue[1] : [],
        computedValueJoined = Math.floor(isFiniteResult(lengthValue[2])) - 1,
        selectedValueCurrent = void 0 !== lengthValue[3] && isFiniteResult(lengthValue[3]) === 0,
        derivedListQuaternary = selectedValueContextual.filter(function (entryItemExpanded) {
          return Array.isArray(entryItemExpanded);
        }),
        selectedValueDerived = selectedValueCurrent ? derivedListQuaternary.find(function (entryItemExtended) {
          return "string" == typeof memberValueSenary ? resolveValueQuinary(entryItemExtended[0], memberValueSenary) : formattedTextQuaternary(entryItemExtended[0], memberValueSenary, "=");
        }) : derivedListQuaternary.filter(function (entryItemFallback) {
          return formattedTextQuaternary(entryItemFallback[0], memberValueSenary, "<=");
        }).pop();
      return computedValueJoined < 0 ? "#VALUE!" : derivedListQuaternary.length && computedValueJoined >= derivedListQuaternary[0].length ? "#REF!" : selectedValueDerived ? selectedValueDerived[computedValueJoined] : "#N/A!";
    case "FIRST":
      return void 0 === computedValueContextual[0] ? "" : computedValueContextual[0];
    case "LAST":
      return void 0 === computedValueContextual[computedValueContextual.length - 1] ? "" : computedValueContextual[computedValueContextual.length - 1];
    case "DELTA":
      var computedValueKeyed = resolveValueTertiary(computedValueContextual);
      return computedValueKeyed.length ? computedValueKeyed[computedValueKeyed.length - 1] - computedValueKeyed[0] : "";
    default:
      return "#NAME!";
  }
}
function getCellResult(recordItem, getNameValue) {
  if (!recordItem) return false;
  if ("literal" === recordItem.type) return recordItem.value;
  if ("name" === recordItem.type) return getNameValue.getName ? getNameValue.getName(recordItem.value) : "#NAME!";
  if ("reference" === recordItem.type) return getNameValue.getCell(recordItem.reference.row, recordItem.reference.column, recordItem.sheet);
  if ("range" === recordItem.type) return getNameValue.getRange(recordItem.start, recordItem.end, recordItem.sheet);
  if ("unary" === recordItem.type) {
    var computedValueLinked = getCellResult(recordItem.value, getNameValue);
    return formattedText(computedValueLinked) ? computedValueLinked : formattedTextSecondary("-" === recordItem.operator ? -isFiniteResult(computedValueLinked) : isFiniteResult(computedValueLinked));
  }
  if ("function" === recordItem.type) {
    if ("IF" === recordItem.name) {
      var computedValueLocal = getCellResult(recordItem.args[0], getNameValue);
      return formattedText(computedValueLocal) ? computedValueLocal : getCellResult(computedValueLocal ? recordItem.args[1] : recordItem.args[2], getNameValue);
    }
    if ("IFERROR" === recordItem.name || "IFNA" === recordItem.name) {
      var computedValueMapped = getCellResult(recordItem.args[0], getNameValue);
      return ("IFERROR" === recordItem.name ? formattedText(computedValueMapped) : /^#N\/A!?$/i.test(computedValueMapped)) ? getCellResult(recordItem.args[1], getNameValue) : computedValueMapped;
    }
    if ("SWITCH" === recordItem.name) {
      var computedValueMerged = getCellResult(recordItem.args[0], getNameValue);
      if (formattedText(computedValueMerged)) return computedValueMerged;
      for (var numericValueAuxiliary = 1; numericValueAuxiliary + 1 < recordItem.args.length; numericValueAuxiliary += 2) {
        var computedValueNested = getCellResult(recordItem.args[numericValueAuxiliary], getNameValue);
        if (formattedText(computedValueNested)) return computedValueNested;
        if (formattedTextQuaternary(computedValueMerged, computedValueNested, "=")) return getCellResult(recordItem.args[numericValueAuxiliary + 1], getNameValue);
      }
      return recordItem.args.length % 2 == 0 ? getCellResult(recordItem.args[recordItem.args.length - 1], getNameValue) : "#N/A!";
    }
    if ("TAG" === recordItem.name || "TAGTIME" === recordItem.name) {
      var derivedListQuinary = recordItem.args.map(function (entryItemFiltered) {
        return "name" === entryItemFiltered.type ? entryItemFiltered.value : getCellResult(entryItemFiltered, getNameValue);
      });
      return resolveValueSecondary(derivedListQuinary).find(formattedText) || formattedTextSecondary(minResult(recordItem.name, derivedListQuinary, getNameValue));
    }
    var derivedListSenary = recordItem.args.map(function (entryItemGrouped) {
      return getCellResult(entryItemGrouped, getNameValue);
    });
    if (!["ISERROR", "ISNA", "ISNUMBER", "ISTEXT", "ISBLANK", "COUNT", "COUNTA", "COUNTIF", "COUNTIFS", "SUMIF", "SUMIFS", "AVERAGEIF", "AVERAGEIFS", "INDEX"].includes(recordItem.name)) {
      var findValue = resolveValueSecondary(derivedListSenary).find(formattedText);
      if (findValue) return findValue;
    }
    return formattedTextSecondary(minResult(recordItem.name, derivedListSenary, getNameValue));
  }
  var computedValueNormalized = getCellResult(recordItem.left, getNameValue),
    computedValueOrdered = getCellResult(recordItem.right, getNameValue);
  return formattedText(computedValueNormalized) ? computedValueNormalized : formattedText(computedValueOrdered) ? computedValueOrdered : ["=", "<>", "<", ">", "<=", ">="].includes(recordItem.operator) ? formattedTextQuaternary(computedValueNormalized, computedValueOrdered, recordItem.operator) : "&" === recordItem.operator ? "".concat(null == computedValueNormalized ? "" : computedValueNormalized).concat(null == computedValueOrdered ? "" : computedValueOrdered) : "+" === recordItem.operator ? formattedTextSecondary(isFiniteResult(computedValueNormalized) + isFiniteResult(computedValueOrdered)) : "-" === recordItem.operator ? formattedTextSecondary(isFiniteResult(computedValueNormalized) - isFiniteResult(computedValueOrdered)) : "*" === recordItem.operator ? formattedTextSecondary(isFiniteResult(computedValueNormalized) * isFiniteResult(computedValueOrdered)) : "/" === recordItem.operator ? isFiniteResult(computedValueOrdered) === 0 ? "#DIV/0!" : formattedTextSecondary(isFiniteResult(computedValueNormalized) / isFiniteResult(computedValueOrdered)) : formattedTextSecondary(Math.pow(isFiniteResult(computedValueNormalized), isFiniteResult(computedValueOrdered)));
}
function evaluateFormulaExpression(fieldValueCurrent) {
  var selectedValueExpanded = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  try {
    return formattedTextSecondary(getCellResult(pushResult(fieldValueCurrent), extendsHelper(extendsHelper({}, selectedValueExpanded), {}, {
      getCell: selectedValueExpanded.getCell || function (fieldValueDerived, fieldValueDetailed, fieldValueEffective) {
        return fieldValueEffective ? "#REF!" : "";
      },
      getRange: selectedValueExpanded.getRange || function (rowValue, rowValueSecondary, fieldValueExpanded) {
        var itemListOctonary = [];
        if ((Math.abs(rowValueSecondary.row - rowValue.row) + 1) * (Math.abs(rowValueSecondary.column - rowValue.column) + 1) > 1000000) return "#NUM!";
        for (var minValue = Math.min(rowValue.row, rowValueSecondary.row); minValue <= Math.max(rowValue.row, rowValueSecondary.row); minValue += 1) {
          for (var itemListNonary = [], minValueSecondary = Math.min(rowValue.column, rowValueSecondary.column); minValueSecondary <= Math.max(rowValue.column, rowValueSecondary.column); minValueSecondary += 1) itemListNonary.push(selectedValueExpanded.getCell ? selectedValueExpanded.getCell(minValue, minValueSecondary, fieldValueExpanded) : fieldValueExpanded ? "#REF!" : "");
          itemListOctonary.push(itemListNonary);
        }
        return itemListOctonary;
      }
    })));
  } catch (currentValueTertiary) {
    return "#ERROR!";
  }
}
function resolveValueSenary(fieldValueExtended, fieldValueFallback) {
  return Object.prototype.hasOwnProperty.call(fieldValueExtended || {}, fieldValueFallback);
}
function fromResult(fieldValueFiltered, fieldValueGrouped) {
  var selectedValueExtended = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
  return Array.from(new Set(["modelDataUuid", "dataUuid", "tagUuid", "tagId", "pointUuid", "dataName", "tagName"].concat(toConsumableArray(Array.isArray(selectedValueExtended) ? selectedValueExtended : [])))).some(function (entryItemHandled) {
    return resolveValueSenary(fieldValueFiltered, entryItemHandled) && String(fieldValueFiltered[entryItemHandled]) === String(fieldValueGrouped);
  });
}
function resolveValueSeptenary(fieldValueHandled, fieldValueIncoming, fieldValueIndexed, fieldValueJoined, fieldValueKeyed) {
  var selectedValueFallback = Array.isArray(fieldValueHandled) ? fieldValueHandled : [],
    selectedValueFiltered = selectedValueFallback[Math.min(Math.max(Number(fieldValueIndexed) - fieldValueJoined, 0), Math.max(selectedValueFallback.length - 1, 0))] || selectedValueFallback[0] || {};
  return null == fieldValueIncoming || "" === fieldValueIncoming || "string" != typeof fieldValueIncoming || resolveValueSenary(selectedValueFiltered, fieldValueIncoming) || fromResult(selectedValueFiltered, fieldValueIncoming, fieldValueKeyed) ? selectedValueFiltered : selectedValueFallback.find(function (entryItemIncoming) {
    return fromResult(entryItemIncoming, fieldValueIncoming, fieldValueKeyed);
  }) || null;
}
function createFieldDisplayResolver(fieldValueLinked) {
  var selectedValueGrouped = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
    selectedValueHandled = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  return {
    getTag: function (fieldValueLocal, fieldValueMapped) {
      var computedValueOutgoing = resolveValueSeptenary(fieldValueLinked, fieldValueLocal, fieldValueMapped, selectedValueGrouped, selectedValueHandled.identityFields);
      return computedValueOutgoing ? function (fieldValueMerged, itemIndexSeptenary) {
        if (!fieldValueMerged) return "";
        if (itemIndexSeptenary && "string" == typeof itemIndexSeptenary && resolveValueSenary(fieldValueMerged, itemIndexSeptenary)) return fieldValueMerged[itemIndexSeptenary];
        for (var numericValueAlternate = 0, itemListDenary = ["dataValue", "value", "currentValue", "realValue", "aggregateValue"]; numericValueAlternate < itemListDenary.length; numericValueAlternate++) {
          var numericValue12Value = itemListDenary[numericValueAlternate];
          if (resolveValueSenary(fieldValueMerged, numericValue12Value)) return fieldValueMerged[numericValue12Value];
        }
        var findValueSecondary = Object.keys(fieldValueMerged || {}).find(function (entryItemIndexed) {
          return !entryItemIndexed.startsWith("_") && Number.isFinite(Number(fieldValueMerged[entryItemIndexed]));
        });
        return findValueSecondary ? fieldValueMerged[findValueSecondary] : "";
      }(computedValueOutgoing, fieldValueLocal) : "#N/A!";
    },
    getTagTime: function (fieldValueNested, fieldValueNormalized) {
      var computedValuePending = resolveValueSeptenary(fieldValueLinked, fieldValueNested, fieldValueNormalized, selectedValueGrouped, selectedValueHandled.identityFields);
      return computedValuePending ? function (fieldValueOrdered, itemIndexOctonary) {
        if (!fieldValueOrdered) return "";
        if (itemIndexOctonary && "string" == typeof itemIndexOctonary && /time|date/i.test(itemIndexOctonary) && resolveValueSenary(fieldValueOrdered, itemIndexOctonary)) return fieldValueOrdered[itemIndexOctonary];
        for (var numericValueBackup = 0, itemListAuxiliary = ["recordTime", "updateTime", "happenTime", "time", "timestamp"]; numericValueBackup < itemListAuxiliary.length; numericValueBackup++) {
          var numericValue13Value = itemListAuxiliary[numericValueBackup];
          if (resolveValueSenary(fieldValueOrdered, numericValue13Value)) return fieldValueOrdered[numericValue13Value];
        }
        return "";
      }(computedValuePending, fieldValueNested) : "#N/A!";
    }
  };
}
function createWorkbookReferenceResolver(sheetsValue) {
  var selectedValueIncoming = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    selectedValueIndexed = sheetsValue && sheetsValue.sheets || {},
    valueMap = new Map(),
    valueSet = new Set(),
    valueMapSecondary = new Map();
  Object.keys(selectedValueIndexed).forEach(function (entryItemJoined) {
    valueMapSecondary.set(String(entryItemJoined).toLowerCase(), entryItemJoined);
    selectedValueIndexed[entryItemJoined] && selectedValueIndexed[entryItemJoined].name && valueMapSecondary.set(String(selectedValueIndexed[entryItemJoined].name).toLowerCase(), entryItemJoined);
  });
  var handleActionQuaternary = function (fieldValueOutgoing, fieldValuePending, fieldValuePreferred) {
    var value43Value = selectedValueIndexed[fieldValueOutgoing];
    if (!value43Value || fieldValuePending < 0 || fieldValuePreferred < 0 || fieldValuePending > 1048575 || fieldValuePreferred > 16383) return "#REF!";
    var serializedData = JSON.stringify([fieldValueOutgoing, fieldValuePending, fieldValuePreferred]);
    if (valueMap.has(serializedData)) return valueMap.get(serializedData);
    if (valueSet.has(serializedData)) return "#REF!";
    valueSet.add(serializedData);
    var currentValueQuaternary,
      selectedValueJoined = value43Value.cellData && value43Value.cellData[fieldValuePending] ? value43Value.cellData[fieldValuePending][fieldValuePreferred] : null,
      selectedValueKeyed = (currentValueQuaternary = selectedValueJoined) ? Object.prototype.hasOwnProperty.call(currentValueQuaternary, "v") ? currentValueQuaternary.v : currentValueQuaternary.p && currentValueQuaternary.p.body && "string" == typeof currentValueQuaternary.p.body.dataStream ? currentValueQuaternary.p.body.dataStream.replace(/\r\n$/, "") : "" : "",
      handleActionQuinary = function (fieldValuePrepared) {
        return void 0 === fieldValuePrepared ? fieldValueOutgoing : valueMapSecondary.get(String(fieldValuePrepared).toLowerCase());
      },
      handleActionSenary = function (fieldValuePrimary, fieldValueQueued, fieldValueReceived) {
        return handleActionQuaternary(handleActionQuinary(fieldValueReceived), fieldValuePrimary, fieldValueQueued);
      };
    return selectedValueJoined && selectedValueJoined.f && (selectedValueKeyed = evaluateFormulaExpression(selectedValueJoined.f, extendsHelper(extendsHelper({}, selectedValueIncoming), {}, {
      formulaRow: fieldValuePending,
      formulaSheet: fieldValueOutgoing,
      getCell: handleActionSenary,
      getRange: function (rowValueTertiary, rowValueQuaternary, fieldValueResolved) {
        if ((Math.abs(rowValueQuaternary.row - rowValueTertiary.row) + 1) * (Math.abs(rowValueQuaternary.column - rowValueTertiary.column) + 1) > 1000000) return "#NUM!";
        if (!selectedValueIndexed[handleActionQuinary(fieldValueResolved)]) return "#REF!";
        for (var itemListAlternate = [], minValueTertiary = Math.min(rowValueTertiary.row, rowValueQuaternary.row); minValueTertiary <= Math.max(rowValueTertiary.row, rowValueQuaternary.row); minValueTertiary += 1) {
          for (var itemListBackup = [], minValueQuaternary = Math.min(rowValueTertiary.column, rowValueQuaternary.column); minValueQuaternary <= Math.max(rowValueTertiary.column, rowValueQuaternary.column); minValueQuaternary += 1) itemListBackup.push(handleActionSenary(minValueTertiary, minValueQuaternary, fieldValueResolved));
          itemListAlternate.push(itemListBackup);
        }
        return itemListAlternate;
      }
    }))), valueSet.delete(serializedData), valueMap.set(serializedData, selectedValueKeyed), selectedValueKeyed;
  };
  return Object.keys(selectedValueIndexed).forEach(function (entryItemKeyed) {
    var item34Value = selectedValueIndexed[entryItemKeyed];
    item34Value && Object.keys(item34Value.cellData || {}).forEach(function (entryItemLinked) {
      Object.keys(item34Value.cellData[entryItemLinked] || {}).forEach(function (entryItemLocal) {
        var item36Value = item34Value.cellData[entryItemLinked][entryItemLocal];
        item36Value && item36Value.f && (item36Value.v = handleActionQuaternary(entryItemKeyed, Number(entryItemLinked), Number(entryItemLocal)));
      });
    });
  }), sheetsValue;
}
export { evaluateFormulaExpression };
export { createFieldDisplayResolver };
export { createWorkbookReferenceResolver };