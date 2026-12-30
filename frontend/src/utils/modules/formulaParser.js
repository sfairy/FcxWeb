import extendsHelper from "@babel/runtime/helpers/esm/extends"; // Recovered webpack module 18df from chunk-113db975.
// Extracted shared module 18df
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
var literalValue = /^\$?([A-Z]{1,3})\$?(\d+)$/,
  literalValue2 = /^#(?:ERROR!|VALUE!|REF!|DIV\/0!|NAME[!?]|N\/A!?|NUM!|NULL!|SPILL!|CALC!|CYCLE!)$/i;
function formattedText(itemValue) {
  return "string" == typeof itemValue && literalValue2.test(itemValue);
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
      for (var itemList = [], numericValue2 = 0, normalizedText = String(dataValue || "").trim().replace(/^=/, ""); numericValue2 < normalizedText.length;) {
        var numericValue2Value = normalizedText[numericValue2];
        if (/\s/.test(numericValue2Value)) numericValue2 += 1;else {
          if ("\"" !== numericValue2Value) {
            var matchValue = normalizedText.slice(numericValue2).match(/^#(?:DIV\/0!|N\/A!?|NAME[!?]|[A-Z]+!)/i);
            if (matchValue) {
              itemList.push({
                type: "value",
                value: matchValue[0].toUpperCase()
              });
              numericValue2 += matchValue[0].length;
            } else {
              var selectedValue = normalizedText.slice(numericValue2).match(/^'((?:[^']|'')*)'!\s*/) || normalizedText.slice(numericValue2).match(/^([A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*)!\s*/);
              if (selectedValue) {
                itemList.push({
                  type: "sheet",
                  value: selectedValue[1].replace(/''/g, "'")
                });
                numericValue2 += selectedValue[0].length;
              } else {
                var matchValue2 = normalizedText.slice(numericValue2).match(/^\$?[A-Za-z]{1,3}\$?\d+(?![A-Za-z0-9_.$\u0080-\uFFFF])/);
                if (matchValue2) {
                  itemList.push({
                    type: "reference",
                    value: matchValue2[0]
                  });
                  numericValue2 += matchValue2[0].length;
                } else {
                  var matchValue3 = normalizedText.slice(numericValue2).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?/);
                  if (matchValue3) {
                    itemList.push({
                      type: "value",
                      value: Number(matchValue3[0])
                    });
                    numericValue2 += matchValue3[0].length;
                  } else {
                    var matchValue4 = normalizedText.slice(numericValue2).match(/^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*/);
                    if (matchValue4) {
                      itemList.push({
                        type: "identifier",
                        value: matchValue4[0]
                      });
                      numericValue2 += matchValue4[0].length;
                    } else {
                      var matchValue5 = normalizedText.slice(numericValue2).match(/^(<=|>=|<>|=)/);
                      if (matchValue5) {
                        itemList.push({
                          type: "operator",
                          value: matchValue5[0]
                        });
                        numericValue2 += matchValue5[0].length;
                      } else {
                        if (!"+-*/^(),:<>%&;".includes(numericValue2Value)) throw new Error("unexpected character: ".concat(numericValue2Value));
                        itemList.push({
                          type: "operator",
                          value: ";" === numericValue2Value ? "," : numericValue2Value
                        });
                        numericValue2 += 1;
                      }
                    }
                  }
                }
              }
            }
          } else {
            var textValue = "";
            for (numericValue2 += 1; numericValue2 < normalizedText.length;) if ("\"" !== normalizedText[numericValue2] || "\"" !== normalizedText[numericValue2 + 1]) {
              if ("\"" === normalizedText[numericValue2]) break;
              textValue += normalizedText[numericValue2];
              numericValue2 += 1;
            } else {
              textValue += "\"";
              numericValue2 += 2;
            }
            if ("\"" !== normalizedText[numericValue2]) throw new Error("unterminated string");
            numericValue2 += 1;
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
    handleAction2 = function (optionValue) {
      return handleAction().value === optionValue && (numericValue += 1, true);
    },
    handleAction3 = function (inputValue) {
      if (!handleAction2(inputValue)) throw new Error("expected ".concat(inputValue));
    };
  function createResult(resultValue) {
    var computedValue3 = handleAction();
    if ("reference" !== computedValue3.type) throw new Error("cell reference expected");
    numericValue += 1;
    var computedValue4 = resolveValue(computedValue3.value);
    if (!computedValue4) return {
      type: "literal",
      value: "#REF!"
    };
    if (!handleAction2(":")) return {
      type: "reference",
      reference: computedValue4,
      sheet: resultValue
    };
    var localValue = resultValue;
    "sheet" === handleAction().type && (localValue = handleAction().value, numericValue += 1);
    var computedValue5 = handleAction();
    if ("reference" !== computedValue5.type) throw new Error("range end expected");
    numericValue += 1;
    var computedValue6 = resolveValue(computedValue5.value);
    return computedValue6 && (resultValue || "").toLowerCase() === (localValue || "").toLowerCase() ? {
      type: "range",
      start: computedValue4,
      end: computedValue6,
      sheet: resultValue
    } : {
      type: "literal",
      value: "#REF!"
    };
  }
  function createResult2() {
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
    for (var computedValue7 = function () {
      if (handleAction2("(")) {
        var computedValue8 = resolveValue11();
        return handleAction3(")"), computedValue8;
      }
      var computedValue9 = handleAction();
      if ("sheet" === computedValue9.type) return numericValue += 1, createResult(computedValue9.value);
      if ("reference" === computedValue9.type) return createResult();
      if ("value" === computedValue9.type) return numericValue += 1, {
        type: "literal",
        value: computedValue9.value
      };
      if ("identifier" !== computedValue9.type) throw new Error("value expected");
      if (numericValue += 1, handleAction2("(")) {
        var itemList2 = [];
        if (!handleAction2(")")) {
          do {
            itemList2.push("," === handleAction().value || ")" === handleAction().value ? {
              type: "literal",
              value: void 0
            } : resolveValue11());
          } while (handleAction2(","));
          handleAction3(")");
        }
        return {
          type: "function",
          name: computedValue9.value.toUpperCase(),
          args: itemList2
        };
      }
      return "TRUE" === computedValue9.value.toUpperCase() ? {
        type: "literal",
        value: true
      } : "FALSE" === computedValue9.value.toUpperCase() ? {
        type: "literal",
        value: false
      } : "NULL" === computedValue9.value.toUpperCase() ? {
        type: "literal",
        value: null
      } : {
        type: "name",
        value: computedValue9.value
      };
    }(); handleAction2("%");) computedValue7 = {
      type: "binary",
      operator: "/",
      left: computedValue7,
      right: {
        type: "literal",
        value: 100
      }
    };
    return computedValue7;
  }
  function resolveValue8() {
    var computedValue10 = createResult2();
    return handleAction2("^") && (computedValue10 = {
      type: "binary",
      operator: "^",
      left: computedValue10,
      right: resolveValue8()
    }), computedValue10;
  }
  function resolveValue9() {
    for (var computedValue11 = resolveValue8(); "*" === handleAction().value || "/" === handleAction().value;) {
      var fieldValue = handleAction().value;
      numericValue += 1;
      computedValue11 = {
        type: "binary",
        operator: fieldValue,
        left: computedValue11,
        right: resolveValue8()
      };
    }
    return computedValue11;
  }
  function resolveValue10() {
    for (var computedValue12 = resolveValue9(); "+" === handleAction().value || "-" === handleAction().value;) {
      var fieldValue2 = handleAction().value;
      numericValue += 1;
      computedValue12 = {
        type: "binary",
        operator: fieldValue2,
        left: computedValue12,
        right: resolveValue9()
      };
    }
    return computedValue12;
  }
  function resolveValue11() {
    for (var computedValue13 = resolveValue12(); ["=", "<>", "<", ">", "<=", ">="].includes(handleAction().value);) {
      var fieldValue3 = handleAction().value;
      numericValue += 1;
      computedValue13 = {
        type: "binary",
        operator: fieldValue3,
        left: computedValue13,
        right: resolveValue12()
      };
    }
    return computedValue13;
  }
  function resolveValue12() {
    for (var computedValue14 = resolveValue10(); handleAction2("&");) computedValue14 = {
      type: "binary",
      operator: "&",
      left: computedValue14,
      right: resolveValue10()
    };
    return computedValue14;
  }
  var computedValue2 = resolveValue11();
  if ("eof" !== handleAction().type) throw new Error("unexpected token");
  return computedValue2;
}
function resolveValue2(cellValue) {
  for (var itemList3 = [], itemList4 = [cellValue]; itemList4.length;) {
    var popValue = itemList4.pop();
    if (Array.isArray(popValue)) {
      for (var computedValue15 = popValue.length - 1; computedValue15 >= 0; computedValue15 -= 1) itemList4.push(popValue[computedValue15]);
    } else itemList3.push(popValue);
  }
  return itemList3;
}
function isFiniteResult(payloadValue) {
  if (Array.isArray(payloadValue)) return isFiniteResult(resolveValue2(payloadValue)[0]);
  if ("boolean" == typeof payloadValue) return payloadValue ? 1 : 0;
  if (null == payloadValue || "" === payloadValue) return 0;
  var numericValue3 = Number(payloadValue);
  return Number.isFinite(numericValue3) ? numericValue3 : NaN;
}
function formattedText2(valueA) {
  return "number" != typeof valueA ? valueA : Number.isNaN(valueA) ? "#VALUE!" : Number.isFinite(valueA) ? Object.is(valueA, -0) ? 0 : valueA : "#NUM!";
}
function numberResult(valueB, valueC) {
  var derivedList = String(valueB).split("e"),
    computedValue16 = slicedToArray(derivedList, 2),
    memberValue = computedValue16[0],
    memberValue2 = computedValue16[1],
    selectedValue2 = void 0 === memberValue2 ? "0" : memberValue2;
  return Number("".concat(memberValue, "e").concat(Number(selectedValue2) + valueC));
}
function formattedText3(valueD, valueE, valueF) {
  var computedValue17 = isFiniteResult(valueD),
    truncValue = Math.trunc(isFiniteResult(void 0 === valueE ? 0 : valueE));
  if (!Number.isFinite(computedValue17) || !Number.isFinite(truncValue)) return "#VALUE!";
  if (truncValue > 308) return computedValue17;
  if (truncValue < -308) return 0;
  var computedValue18 = numberResult(Math.abs(computedValue17), truncValue);
  if (!Number.isFinite(computedValue18)) return computedValue17;
  var selectedValue3 = "up" === valueF ? Math.ceil(computedValue18) : "down" === valueF ? Math.floor(computedValue18) : Math.round(computedValue18);
  return formattedText2(Math.sign(computedValue17) * numberResult(selectedValue3, -truncValue));
}
function resolveValue3(valueG) {
  return resolveValue2(valueG).filter(function (item) {
    return !formattedText(item) && "" !== item && null != item;
  }).map(isFiniteResult).filter(function (item2) {
    return !Number.isNaN(item2);
  });
}
function formattedText4(toLowerCaseValue, toLowerCaseValue2, valueH) {
  var selectedValue4 = "string" == typeof toLowerCaseValue ? toLowerCaseValue.toLowerCase() : toLowerCaseValue,
    selectedValue5 = "string" == typeof toLowerCaseValue2 ? toLowerCaseValue2.toLowerCase() : toLowerCaseValue2;
  return "=" === valueH ? selectedValue4 === selectedValue5 : "<>" === valueH ? selectedValue4 !== selectedValue5 : "<" === valueH ? selectedValue4 < selectedValue5 : ">" === valueH ? selectedValue4 > selectedValue5 : "<=" === valueH ? selectedValue4 <= selectedValue5 : selectedValue4 >= selectedValue5;
}
function resolveValue4(valueJ, valueK) {
  var stringValue = String(null == valueK ? "" : valueK),
    execValue2 = /^(<>|<=|>=|=|<|>)(.*)$/.exec(stringValue),
    selectedValue6 = execValue2 ? execValue2[2] : stringValue,
    numericValue4 = Number(valueJ),
    numericValue5 = Number(selectedValue6),
    selectedValue7 = Number.isFinite(numericValue4) && "" !== selectedValue6.trim() ? numericValue4 : valueJ,
    selectedValue8 = Number.isFinite(numericValue5) && "" !== selectedValue6.trim() ? numericValue5 : selectedValue6;
  if ((!execValue2 || "=" === execValue2[1] || "<>" === execValue2[1]) && /[*?~]/.test(selectedValue6)) {
    var computedValue19 = resolveValue5(valueJ, selectedValue6);
    return execValue2 && "<>" === execValue2[1] ? !computedValue19 : computedValue19;
  }
  return formattedText4(selectedValue7, selectedValue8, execValue2 ? execValue2[1] : "=");
}
function isNaNResult(valueL) {
  if (null == valueL || "" === valueL) return null;
  var selectedValue9 = "number" == typeof valueL ? new Date(new Date(1899, 11, 30).getTime() + 86400000 * valueL) : new Date(valueL);
  return Number.isNaN(selectedValue9.getTime()) ? null : selectedValue9;
}
function resolveValue5(valueM, valueN) {
  for (var textValue2 = "", stringValue2 = String(valueN), numericValue6 = 0; numericValue6 < stringValue2.length; numericValue6 += 1) {
    var numericValue6Value = stringValue2[numericValue6];
    if ("~" === numericValue6Value && numericValue6 + 1 < stringValue2.length) numericValue6Value = stringValue2[++numericValue6];else {
      if ("*" === numericValue6Value || "?" === numericValue6Value) {
        textValue2 += "*" === numericValue6Value ? ".*" : ".";
        continue;
      }
    }
    textValue2 += numericValue6Value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp("^".concat(textValue2, "$"), "i").test(String(valueM));
}
function minResult(valueP, lengthValue) {
  var selectedValue10 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    computedValue20 = resolveValue2(lengthValue);
  switch (valueP) {
    case "TAG":
      return selectedValue10.getTag ? selectedValue10.getTag(lengthValue[0], selectedValue10.formulaRow) : "#N/A!";
    case "TAGTIME":
      return selectedValue10.getTagTime ? selectedValue10.getTagTime(lengthValue[0], selectedValue10.formulaRow) : "";
    case "SUM":
      return resolveValue3(computedValue20).reduce(function (accumulator2, currentItem2) {
        return accumulator2 + currentItem2;
      }, 0);
    case "AVG":
    case "AVERAGE":
      var computedValue21 = resolveValue3(computedValue20);
      return computedValue21.length ? computedValue21.reduce(function (accumulator3, currentItem3) {
        return accumulator3 + currentItem3;
      }, 0) / computedValue21.length : "#DIV/0!";
    case "MIN":
      var computedValue22 = resolveValue3(computedValue20);
      return computedValue22.length ? computedValue22.reduce(function (accumulator4, currentItem4) {
        return Math.min(accumulator4, currentItem4);
      }, 1 / 0) : 0;
    case "MAX":
      var computedValue23 = resolveValue3(computedValue20);
      return computedValue23.length ? computedValue23.reduce(function (accumulator5, currentItem5) {
        return Math.max(accumulator5, currentItem5);
      }, -1 / 0) : 0;
    case "COUNT":
      return computedValue20.filter(function (item3) {
        return null != item3 && "" !== item3 && !formattedText(item3) && !Number.isNaN(isFiniteResult(item3));
      }).length;
    case "COUNTA":
      return computedValue20.filter(function (item4) {
        return null != item4 && "" !== item4;
      }).length;
    case "COUNTIF":
      return formattedText(lengthValue[1]) ? lengthValue[1] : resolveValue2(lengthValue[0]).filter(function (item5) {
        return resolveValue4(item5, lengthValue[1]);
      }).length;
    case "SUMIF":
      var computedValue24 = resolveValue2(lengthValue[0]),
        selectedValue11 = void 0 === lengthValue[2] ? computedValue24 : resolveValue2(lengthValue[2]);
      if (formattedText(lengthValue[1])) return lengthValue[1];
      var flatMapValue = computedValue24.flatMap(function (valueQ, itemIndex) {
        return resolveValue4(valueQ, lengthValue[1]) ? [selectedValue11[itemIndex]] : [];
      });
      return flatMapValue.find(formattedText) || resolveValue3(flatMapValue).reduce(function (accumulator6, currentItem6) {
        return accumulator6 + currentItem6;
      }, 0);
    case "COUNTIFS":
      if (lengthValue.length < 2 || lengthValue.length % 2 != 0) return "#VALUE!";
      for (var itemList5 = [], numericValue7 = 0; numericValue7 + 1 < lengthValue.length; numericValue7 += 2) itemList5.push({
        range: resolveValue2(lengthValue[numericValue7]),
        criteria: lengthValue[numericValue7 + 1]
      });
      if (itemList5.some(function (item6) {
        return formattedText(item6.criteria);
      })) return itemList5.find(function (item7) {
        return formattedText(item7.criteria);
      }).criteria;
      if (itemList5.some(function (item8) {
        return item8.range.length !== itemList5[0].range.length;
      })) return "#VALUE!";
      var selectedValue12 = itemList5.length ? Math.max.apply(Math, toConsumableArray(itemList5.map(function (item9) {
        return item9.range.length;
      }))) : 0;
      return Array.from({
        length: selectedValue12
      }, function (valueR, itemIndex2) {
        return itemList5.every(function (item10) {
          return resolveValue4(item10.range[itemIndex2], item10.criteria);
        });
      }).filter(Boolean).length;
    case "SUMIFS":
      if (lengthValue.length < 3 || lengthValue.length % 2 != 1) return "#VALUE!";
      for (var computedValue25 = resolveValue2(lengthValue[0]), itemList6 = [], numericValue8 = 1; numericValue8 + 1 < lengthValue.length; numericValue8 += 2) itemList6.push({
        range: resolveValue2(lengthValue[numericValue8]),
        criteria: lengthValue[numericValue8 + 1]
      });
      if (itemList6.some(function (item11) {
        return formattedText(item11.criteria);
      })) return itemList6.find(function (item12) {
        return formattedText(item12.criteria);
      }).criteria;
      if (itemList6.some(function (item13) {
        return item13.range.length !== computedValue25.length;
      })) return "#VALUE!";
      var derivedList2 = computedValue25.filter(function (item14, itemIndex3) {
        return itemList6.every(function (item15) {
          return resolveValue4(item15.range[itemIndex3], item15.criteria);
        });
      });
      return derivedList2.find(formattedText) || resolveValue3(derivedList2).reduce(function (accumulator7, currentItem7) {
        return accumulator7 + currentItem7;
      }, 0);
    case "AVERAGEIF":
      var computedValue26 = resolveValue2(lengthValue[0]),
        selectedValue13 = void 0 === lengthValue[2] ? computedValue26 : resolveValue2(lengthValue[2]);
      if (formattedText(lengthValue[1])) return lengthValue[1];
      var flatMapValue2 = computedValue26.flatMap(function (valueS, itemIndex4) {
        return resolveValue4(valueS, lengthValue[1]) ? [selectedValue13[itemIndex4]] : [];
      });
      if (flatMapValue2.some(formattedText)) return flatMapValue2.find(formattedText);
      var computedValue27 = resolveValue3(flatMapValue2);
      return computedValue27.length ? computedValue27.reduce(function (accumulator8, currentItem8) {
        return accumulator8 + currentItem8;
      }, 0) / computedValue27.length : "#DIV/0!";
    case "AVERAGEIFS":
      if (lengthValue.length < 3 || lengthValue.length % 2 != 1) return "#VALUE!";
      for (var computedValue28 = resolveValue2(lengthValue[0]), itemList7 = [], numericValue9 = 1; numericValue9 + 1 < lengthValue.length; numericValue9 += 2) itemList7.push({
        range: resolveValue2(lengthValue[numericValue9]),
        criteria: lengthValue[numericValue9 + 1]
      });
      if (itemList7.some(function (item16) {
        return formattedText(item16.criteria);
      })) return itemList7.find(function (item17) {
        return formattedText(item17.criteria);
      }).criteria;
      if (itemList7.some(function (item18) {
        return item18.range.length !== computedValue28.length;
      })) return "#VALUE!";
      var derivedList3 = computedValue28.filter(function (item19, itemIndex5) {
        return itemList7.every(function (item20) {
          return resolveValue4(item20.range[itemIndex5], item20.criteria);
        });
      });
      if (derivedList3.some(formattedText)) return derivedList3.find(formattedText);
      var computedValue29 = resolveValue3(derivedList3);
      return computedValue29.length ? computedValue29.reduce(function (accumulator9, currentItem9) {
        return accumulator9 + currentItem9;
      }, 0) / computedValue29.length : "#DIV/0!";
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
      for (var memberValue3 = lengthValue[0], numericValue10 = 1; numericValue10 + 1 < lengthValue.length; numericValue10 += 2) if (formattedText4(memberValue3, lengthValue[numericValue10], "=")) return lengthValue[numericValue10 + 1];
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
      var absValue2 = Math.abs(isFiniteResult(lengthValue[1] || 1));
      return absValue2 ? Math.floor(isFiniteResult(lengthValue[0]) / absValue2) * absValue2 : 0;
    case "ROUND":
      return formattedText3(lengthValue[0], lengthValue[1], "nearest");
    case "ROUNDDOWN":
      return formattedText3(lengthValue[0], lengthValue[1], "down");
    case "ROUNDUP":
      return formattedText3(lengthValue[0], lengthValue[1], "up");
    case "CONCAT":
    case "CONCATENATE":
      return computedValue20.map(function (item21) {
        return null == item21 ? "" : String(item21);
      }).join("");
    case "LEN":
      return String(null === lengthValue[0] || void 0 === lengthValue[0] ? "" : lengthValue[0]).length;
    case "LEFT":
      return isFiniteResult(lengthValue[1]) < 0 ? "#VALUE!" : String(void 0 === lengthValue[0] || null === lengthValue[0] ? "" : lengthValue[0]).slice(0, void 0 === lengthValue[1] ? 1 : isFiniteResult(lengthValue[1]));
    case "RIGHT":
      var stringValue3 = String(void 0 === lengthValue[0] || null === lengthValue[0] ? "" : lengthValue[0]),
        selectedValue14 = void 0 === lengthValue[1] ? 1 : isFiniteResult(lengthValue[1]);
      return selectedValue14 < 0 ? "#VALUE!" : stringValue3.slice(Math.max(stringValue3.length - selectedValue14, 0));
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
      var dateValue2 = new Date();
      return dateValue2.setHours(0, 0, 0, 0), dateValue2.toISOString();
    case "TEXT":
      var memberValue4 = lengthValue[0],
        stringValue4 = String(lengthValue[1] || "");
      if (isNaNResult(memberValue4) && /[ymdhHs]/i.test(stringValue4)) {
        var computedValue30 = isNaNResult(memberValue4);
        return stringValue4.replace(/yyyy|yy|mm|m|dd|d|hh|h|ss|s/gi, function (leftItem, leftItem2) {
          var normalizedText2 = leftItem[0].toLowerCase(),
            selectedValue23 = "m" === normalizedText2 && (/h[^ymd]*$/i.test(stringValue4.slice(0, leftItem2)) || /^[^ymdh]*s/i.test(stringValue4.slice(leftItem2 + leftItem.length))),
            selectedValue24 = "y" === normalizedText2 ? computedValue30.getFullYear() : "m" === normalizedText2 ? selectedValue23 ? computedValue30.getMinutes() : computedValue30.getMonth() + 1 : "d" === normalizedText2 ? computedValue30.getDate() : "h" === normalizedText2 ? computedValue30.getHours() : computedValue30.getSeconds();
          return "y" === normalizedText2 && leftItem.length === 2 ? String(selectedValue24).slice(-2) : String(selectedValue24).padStart(leftItem.length, "0");
        });
      }
      var execValue3 = /^(#,##)?0(?:\.([0#]+))?(%)?$/.exec(stringValue4);
      if (execValue3 && Number.isFinite(isFiniteResult(memberValue4))) {
        var selectedValue15 = execValue3[2] || "";
        return (isFiniteResult(memberValue4) * (execValue3[3] ? 100 : 1)).toLocaleString("en-US", {
          useGrouping: Boolean(execValue3[1]),
          minimumFractionDigits: selectedValue15.replace(/#/g, "").length,
          maximumFractionDigits: selectedValue15.length
        }) + (execValue3[3] || "");
      }
      return String(null == memberValue4 ? "" : memberValue4);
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
      var memberValue5 = lengthValue[0],
        computedValue31 = resolveValue2(lengthValue[1]),
        selectedValue16 = void 0 === lengthValue[2] ? 1 : isFiniteResult(lengthValue[2]),
        localValue2 = -1;
      if (selectedValue16 === 0) localValue2 = computedValue31.findIndex(function (item22) {
        return "string" == typeof memberValue5 ? resolveValue5(item22, memberValue5) : formattedText4(item22, memberValue5, "=");
      });else {
        if (selectedValue16 !== 1 && -1 !== selectedValue16) return "#N/A!";
        computedValue31.forEach(function (item23, itemIndex6) {
          formattedText4(item23, memberValue5, selectedValue16 === 1 ? "<=" : ">=") && (localValue2 = itemIndex6);
        });
      }
      return localValue2 < 0 ? "#N/A!" : localValue2 + 1;
    case "INDEX":
      var selectedValue17 = Array.isArray(lengthValue[0]) ? lengthValue[0] : [[lengthValue[0]]],
        selectedValue18 = selectedValue17.some(Array.isArray) ? selectedValue17 : selectedValue17.map(function (item24) {
          return [item24];
        }),
        computedValue32 = Math.trunc(isFiniteResult(lengthValue[1])) - 1,
        selectedValue19 = void 0 === lengthValue[2] ? 0 : Math.trunc(isFiniteResult(lengthValue[2])) - 1;
      return selectedValue18.length === 1 && void 0 === lengthValue[2] && (selectedValue19 = computedValue32, computedValue32 = 0), computedValue32 >= 0 && computedValue32 < selectedValue18.length && selectedValue19 >= 0 && selectedValue19 < selectedValue18[computedValue32].length ? selectedValue18[computedValue32][selectedValue19] : "#REF!";
    case "VLOOKUP":
      var memberValue6 = lengthValue[0],
        selectedValue20 = Array.isArray(lengthValue[1]) ? lengthValue[1] : [],
        computedValue33 = Math.floor(isFiniteResult(lengthValue[2])) - 1,
        selectedValue21 = void 0 !== lengthValue[3] && isFiniteResult(lengthValue[3]) === 0,
        derivedList4 = selectedValue20.filter(function (item25) {
          return Array.isArray(item25);
        }),
        selectedValue22 = selectedValue21 ? derivedList4.find(function (item26) {
          return "string" == typeof memberValue6 ? resolveValue5(item26[0], memberValue6) : formattedText4(item26[0], memberValue6, "=");
        }) : derivedList4.filter(function (item27) {
          return formattedText4(item27[0], memberValue6, "<=");
        }).pop();
      return computedValue33 < 0 ? "#VALUE!" : derivedList4.length && computedValue33 >= derivedList4[0].length ? "#REF!" : selectedValue22 ? selectedValue22[computedValue33] : "#N/A!";
    case "FIRST":
      return void 0 === computedValue20[0] ? "" : computedValue20[0];
    case "LAST":
      return void 0 === computedValue20[computedValue20.length - 1] ? "" : computedValue20[computedValue20.length - 1];
    case "DELTA":
      var computedValue34 = resolveValue3(computedValue20);
      return computedValue34.length ? computedValue34[computedValue34.length - 1] - computedValue34[0] : "";
    default:
      return "#NAME!";
  }
}
function getCellResult(record, getNameValue) {
  if (!record) return false;
  if ("literal" === record.type) return record.value;
  if ("name" === record.type) return getNameValue.getName ? getNameValue.getName(record.value) : "#NAME!";
  if ("reference" === record.type) return getNameValue.getCell(record.reference.row, record.reference.column, record.sheet);
  if ("range" === record.type) return getNameValue.getRange(record.start, record.end, record.sheet);
  if ("unary" === record.type) {
    var computedValue35 = getCellResult(record.value, getNameValue);
    return formattedText(computedValue35) ? computedValue35 : formattedText2("-" === record.operator ? -isFiniteResult(computedValue35) : isFiniteResult(computedValue35));
  }
  if ("function" === record.type) {
    if ("IF" === record.name) {
      var computedValue36 = getCellResult(record.args[0], getNameValue);
      return formattedText(computedValue36) ? computedValue36 : getCellResult(computedValue36 ? record.args[1] : record.args[2], getNameValue);
    }
    if ("IFERROR" === record.name || "IFNA" === record.name) {
      var computedValue37 = getCellResult(record.args[0], getNameValue);
      return ("IFERROR" === record.name ? formattedText(computedValue37) : /^#N\/A!?$/i.test(computedValue37)) ? getCellResult(record.args[1], getNameValue) : computedValue37;
    }
    if ("SWITCH" === record.name) {
      var computedValue38 = getCellResult(record.args[0], getNameValue);
      if (formattedText(computedValue38)) return computedValue38;
      for (var numericValue11 = 1; numericValue11 + 1 < record.args.length; numericValue11 += 2) {
        var computedValue39 = getCellResult(record.args[numericValue11], getNameValue);
        if (formattedText(computedValue39)) return computedValue39;
        if (formattedText4(computedValue38, computedValue39, "=")) return getCellResult(record.args[numericValue11 + 1], getNameValue);
      }
      return record.args.length % 2 == 0 ? getCellResult(record.args[record.args.length - 1], getNameValue) : "#N/A!";
    }
    if ("TAG" === record.name || "TAGTIME" === record.name) {
      var derivedList5 = record.args.map(function (item28) {
        return "name" === item28.type ? item28.value : getCellResult(item28, getNameValue);
      });
      return resolveValue2(derivedList5).find(formattedText) || formattedText2(minResult(record.name, derivedList5, getNameValue));
    }
    var derivedList6 = record.args.map(function (item29) {
      return getCellResult(item29, getNameValue);
    });
    if (!["ISERROR", "ISNA", "ISNUMBER", "ISTEXT", "ISBLANK", "COUNT", "COUNTA", "COUNTIF", "COUNTIFS", "SUMIF", "SUMIFS", "AVERAGEIF", "AVERAGEIFS", "INDEX"].includes(record.name)) {
      var findValue = resolveValue2(derivedList6).find(formattedText);
      if (findValue) return findValue;
    }
    return formattedText2(minResult(record.name, derivedList6, getNameValue));
  }
  var computedValue40 = getCellResult(record.left, getNameValue),
    computedValue41 = getCellResult(record.right, getNameValue);
  return formattedText(computedValue40) ? computedValue40 : formattedText(computedValue41) ? computedValue41 : ["=", "<>", "<", ">", "<=", ">="].includes(record.operator) ? formattedText4(computedValue40, computedValue41, record.operator) : "&" === record.operator ? "".concat(null == computedValue40 ? "" : computedValue40).concat(null == computedValue41 ? "" : computedValue41) : "+" === record.operator ? formattedText2(isFiniteResult(computedValue40) + isFiniteResult(computedValue41)) : "-" === record.operator ? formattedText2(isFiniteResult(computedValue40) - isFiniteResult(computedValue41)) : "*" === record.operator ? formattedText2(isFiniteResult(computedValue40) * isFiniteResult(computedValue41)) : "/" === record.operator ? isFiniteResult(computedValue41) === 0 ? "#DIV/0!" : formattedText2(isFiniteResult(computedValue40) / isFiniteResult(computedValue41)) : formattedText2(Math.pow(isFiniteResult(computedValue40), isFiniteResult(computedValue41)));
}
function evaluateFormulaExpression2(valueT) {
  var selectedValue25 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  try {
    return formattedText2(getCellResult(pushResult(valueT), extendsHelper(extendsHelper({}, selectedValue25), {}, {
      getCell: selectedValue25.getCell || function (valueU, valueV, valueW) {
        return valueW ? "#REF!" : "";
      },
      getRange: selectedValue25.getRange || function (rowValue, rowValue2, valueX) {
        var itemList8 = [];
        if ((Math.abs(rowValue2.row - rowValue.row) + 1) * (Math.abs(rowValue2.column - rowValue.column) + 1) > 1000000) return "#NUM!";
        for (var minValue = Math.min(rowValue.row, rowValue2.row); minValue <= Math.max(rowValue.row, rowValue2.row); minValue += 1) {
          for (var itemList9 = [], minValue2 = Math.min(rowValue.column, rowValue2.column); minValue2 <= Math.max(rowValue.column, rowValue2.column); minValue2 += 1) itemList9.push(selectedValue25.getCell ? selectedValue25.getCell(minValue, minValue2, valueX) : valueX ? "#REF!" : "");
          itemList8.push(itemList9);
        }
        return itemList8;
      }
    })));
  } catch (localValue3) {
    return "#ERROR!";
  }
}
function resolveValue6(valueY, valueZ) {
  return Object.prototype.hasOwnProperty.call(valueY || {}, valueZ);
}
function fromResult(valueAA, valueAB) {
  var selectedValue26 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
  return Array.from(new Set(["modelDataUuid", "dataUuid", "tagUuid", "tagId", "pointUuid", "dataName", "tagName"].concat(toConsumableArray(Array.isArray(selectedValue26) ? selectedValue26 : [])))).some(function (item30) {
    return resolveValue6(valueAA, item30) && String(valueAA[item30]) === String(valueAB);
  });
}
function resolveValue7(valueAC, valueAD, valueAE, valueAF, valueAG) {
  var selectedValue27 = Array.isArray(valueAC) ? valueAC : [],
    selectedValue28 = selectedValue27[Math.min(Math.max(Number(valueAE) - valueAF, 0), Math.max(selectedValue27.length - 1, 0))] || selectedValue27[0] || {};
  return null == valueAD || "" === valueAD || "string" != typeof valueAD || resolveValue6(selectedValue28, valueAD) || fromResult(selectedValue28, valueAD, valueAG) ? selectedValue28 : selectedValue27.find(function (item31) {
    return fromResult(item31, valueAD, valueAG);
  }) || null;
}
function createFieldDisplayResolver2(valueAH) {
  var selectedValue29 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
    selectedValue30 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  return {
    getTag: function (valueAJ, valueAK) {
      var computedValue42 = resolveValue7(valueAH, valueAJ, valueAK, selectedValue29, selectedValue30.identityFields);
      return computedValue42 ? function (valueAL, itemIndex7) {
        if (!valueAL) return "";
        if (itemIndex7 && "string" == typeof itemIndex7 && resolveValue6(valueAL, itemIndex7)) return valueAL[itemIndex7];
        for (var numericValue12 = 0, itemList10 = ["dataValue", "value", "currentValue", "realValue", "aggregateValue"]; numericValue12 < itemList10.length; numericValue12++) {
          var numericValue12Value = itemList10[numericValue12];
          if (resolveValue6(valueAL, numericValue12Value)) return valueAL[numericValue12Value];
        }
        var findValue2 = Object.keys(valueAL || {}).find(function (item32) {
          return !item32.startsWith("_") && Number.isFinite(Number(valueAL[item32]));
        });
        return findValue2 ? valueAL[findValue2] : "";
      }(computedValue42, valueAJ) : "#N/A!";
    },
    getTagTime: function (valueAM, valueAN) {
      var computedValue43 = resolveValue7(valueAH, valueAM, valueAN, selectedValue29, selectedValue30.identityFields);
      return computedValue43 ? function (valueAP, itemIndex8) {
        if (!valueAP) return "";
        if (itemIndex8 && "string" == typeof itemIndex8 && /time|date/i.test(itemIndex8) && resolveValue6(valueAP, itemIndex8)) return valueAP[itemIndex8];
        for (var numericValue13 = 0, itemList11 = ["recordTime", "updateTime", "happenTime", "time", "timestamp"]; numericValue13 < itemList11.length; numericValue13++) {
          var numericValue13Value = itemList11[numericValue13];
          if (resolveValue6(valueAP, numericValue13Value)) return valueAP[numericValue13Value];
        }
        return "";
      }(computedValue43, valueAM) : "#N/A!";
    }
  };
}
function createWorkbookReferenceResolver2(sheetsValue) {
  var selectedValue31 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    selectedValue32 = sheetsValue && sheetsValue.sheets || {},
    valueMap = new Map(),
    valueSet = new Set(),
    valueMap2 = new Map();
  Object.keys(selectedValue32).forEach(function (item33) {
    valueMap2.set(String(item33).toLowerCase(), item33);
    selectedValue32[item33] && selectedValue32[item33].name && valueMap2.set(String(selectedValue32[item33].name).toLowerCase(), item33);
  });
  var handleAction4 = function (valueAQ, valueAR, valueAS) {
    var value43Value = selectedValue32[valueAQ];
    if (!value43Value || valueAR < 0 || valueAS < 0 || valueAR > 1048575 || valueAS > 16383) return "#REF!";
    var serializedData = JSON.stringify([valueAQ, valueAR, valueAS]);
    if (valueMap.has(serializedData)) return valueMap.get(serializedData);
    if (valueSet.has(serializedData)) return "#REF!";
    valueSet.add(serializedData);
    var localValue4,
      selectedValue33 = value43Value.cellData && value43Value.cellData[valueAR] ? value43Value.cellData[valueAR][valueAS] : null,
      selectedValue34 = (localValue4 = selectedValue33) ? Object.prototype.hasOwnProperty.call(localValue4, "v") ? localValue4.v : localValue4.p && localValue4.p.body && "string" == typeof localValue4.p.body.dataStream ? localValue4.p.body.dataStream.replace(/\r\n$/, "") : "" : "",
      handleAction5 = function (valueAT) {
        return void 0 === valueAT ? valueAQ : valueMap2.get(String(valueAT).toLowerCase());
      },
      handleAction6 = function (valueAU, valueAV, valueAW) {
        return handleAction4(handleAction5(valueAW), valueAU, valueAV);
      };
    return selectedValue33 && selectedValue33.f && (selectedValue34 = evaluateFormulaExpression2(selectedValue33.f, extendsHelper(extendsHelper({}, selectedValue31), {}, {
      formulaRow: valueAR,
      formulaSheet: valueAQ,
      getCell: handleAction6,
      getRange: function (rowValue3, rowValue4, valueAX) {
        if ((Math.abs(rowValue4.row - rowValue3.row) + 1) * (Math.abs(rowValue4.column - rowValue3.column) + 1) > 1000000) return "#NUM!";
        if (!selectedValue32[handleAction5(valueAX)]) return "#REF!";
        for (var itemList12 = [], minValue3 = Math.min(rowValue3.row, rowValue4.row); minValue3 <= Math.max(rowValue3.row, rowValue4.row); minValue3 += 1) {
          for (var itemList13 = [], minValue4 = Math.min(rowValue3.column, rowValue4.column); minValue4 <= Math.max(rowValue3.column, rowValue4.column); minValue4 += 1) itemList13.push(handleAction6(minValue3, minValue4, valueAX));
          itemList12.push(itemList13);
        }
        return itemList12;
      }
    }))), valueSet.delete(serializedData), valueMap.set(serializedData, selectedValue34), selectedValue34;
  };
  return Object.keys(selectedValue32).forEach(function (item34) {
    var item34Value = selectedValue32[item34];
    item34Value && Object.keys(item34Value.cellData || {}).forEach(function (item35) {
      Object.keys(item34Value.cellData[item35] || {}).forEach(function (item36) {
        var item36Value = item34Value.cellData[item35][item36];
        item36Value && item36Value.f && (item36Value.v = handleAction4(item34, Number(item35), Number(item36)));
      });
    });
  }), sheetsValue;
}
export { evaluateFormulaExpression2 as evaluateFormulaExpression };
export { createFieldDisplayResolver2 as createFieldDisplayResolver };
export { createWorkbookReferenceResolver2 as createWorkbookReferenceResolver };