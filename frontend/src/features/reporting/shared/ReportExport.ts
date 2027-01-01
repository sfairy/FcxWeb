import type { DynamicValue } from "@/types/dynamic";
var a2Record: Record<string, DynamicValue> = {
    A2: 420,
    A3: 297,
    A4: 210,
    A5: 148,
    A6: 105,
    Letter: 216
  },
  a2Record2: DynamicValue = {
    A2: 594,
    A3: 420,
    A4: 297,
    A5: 210,
    A6: 148,
    Letter: 279
  };
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { toArray } from "@/utils/common/collection";
import * as spreadsheetFormulaEngine from "@/utils/modules/SpreadsheetFormulaEngine";
import * as reportExcelExporter from "@/utils/modules/ReportExcelExporter";
import { mergeRecords } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
function numberResult(this: DynamicValue, rowHeaderValue?: DynamicValue, freeformValue?: DynamicValue, cellValue?: DynamicValue, rowValue?: DynamicValue, payloadValue?: DynamicValue, fieldValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
  if (!freeformValue || freeformValue.freeform) {
    if (!freeformValue) return "left:0;top:0;width:".concat(payloadValue, "px;height:").concat(fieldValue, "px");
    var maxValue: DynamicValue = Math.max(Number(rowHeaderValue.rowHeader && rowHeaderValue.rowHeader.width) || 46, 0),
      maxValue2: DynamicValue = Math.max(Number(rowHeaderValue.columnHeader && rowHeaderValue.columnHeader.height) || 20, 0),
      computedValue: DynamicValue = Number(freeformValue.left) - maxValue,
      computedValue2: DynamicValue = Number(freeformValue.top) - maxValue2,
      selectedValue2: DynamicValue = Number(freeformValue.width) || payloadValue,
      selectedValue3: DynamicValue = Number(freeformValue.height) || fieldValue;
    return "left:".concat(computedValue, "px;top:").concat(computedValue2, "px;width:").concat(selectedValue2, "px;height:").concat(selectedValue3, "px");
  }
  var selectedValue4: DynamicValue = rowHeaderValue.rowData || {},
    selectedValue5: DynamicValue = rowHeaderValue.columnData || {},
    maxValue3: DynamicValue = Math.max(Number(freeformValue.row) || 0, 0),
    maxValue4: DynamicValue = Math.max(Number(cellValue) || 0, 0);
  !selectedValue && maxValue3 > maxValue4 && (maxValue3 += Math.max((Number(rowValue) || 1) - 1, 0));
  for (var maxValue5: DynamicValue = Math.max(Number(freeformValue.column) || 0, 0), maxValue6: DynamicValue = Math.max(Number(freeformValue.rowSpan) || 1, 1), maxValue7: DynamicValue = Math.max(Number(freeformValue.columnSpan) || 1, 1), handleAction: DynamicValue = function (this: DynamicValue, fieldValue?: DynamicValue) {
      var selectedValue: DynamicValue = selectedValue4[fieldValue] || selectedValue4[String(fieldValue)] || {};
      return Number(selectedValue.hd) === 1 ? 0 : Math.max(Number(selectedValue.h || rowHeaderValue.defaultRowHeight) || 28, 1);
    }, handleAction2: DynamicValue = function (this: DynamicValue, fieldValue?: DynamicValue) {
      return Math.max(Number((selectedValue5[fieldValue] || {}).w || rowHeaderValue.defaultColumnWidth) || 120, 1);
    }, numericValue: DynamicValue = 0, numericValue2: DynamicValue = 0, numericValue3: DynamicValue = 0, numericValue4: DynamicValue = 0, numericValue5: DynamicValue = 0; numericValue5 < maxValue3; numericValue5 += 1) numericValue += handleAction(numericValue5);
  for (var numericValue6: DynamicValue = 0; numericValue6 < maxValue6; numericValue6 += 1) numericValue3 += handleAction(maxValue3 + numericValue6);
  for (var numericValue7: DynamicValue = 0; numericValue7 < maxValue5; numericValue7 += 1) numericValue2 += handleAction2(numericValue7);
  for (var numericValue8: DynamicValue = 0; numericValue8 < maxValue7; numericValue8 += 1) numericValue4 += handleAction2(maxValue5 + numericValue8);
  var selectedValue6: DynamicValue = Number(freeformValue.width) || numericValue4 || payloadValue,
    selectedValue7: DynamicValue = Number(freeformValue.height) || numericValue3 || fieldValue;
  return "left:".concat(numericValue2, "px;top:").concat(numericValue, "px;width:").concat(selectedValue6, "px;height:").concat(selectedValue7, "px");
}
function resolveValue(this: DynamicValue, vValue?: DynamicValue) {
  return vValue ? Object.prototype.hasOwnProperty.call(vValue, "v") && null !== vValue.v && void 0 !== vValue.v ? "object" === typeOfValue(vValue.v) ? JSON.stringify(vValue.v) : String(vValue.v) : vValue.p && vValue.p.body && "string" == typeof vValue.p.body.dataStream ? vValue.p.body.dataStream.replace(/\r\n$/, "") : vValue.f || "" : "";
}
function keysResult2(this: DynamicValue, dataValue?: DynamicValue, optionValue?: DynamicValue, inputValue?: DynamicValue, resultValue?: DynamicValue) {
  var computedValue: DynamicValue = mergeRecords(mergeRecords(mergeRecords({}, functionResult(dataValue, resultValue)), functionResult(dataValue, inputValue)), functionResult(dataValue, optionValue)),
    itemList: DynamicValue[] = [],
    selectedValue: DynamicValue = computedValue.ff || computedValue.eastAsiaFontFamily,
    computedValue2: DynamicValue = formattedText(computedValue.cl),
    computedValue3: DynamicValue = formattedText(computedValue.bg),
    memberValue: DynamicValue = ({
      1: "left",
      2: "center",
      3: "right"
    } as Record<string, DynamicValue>)[computedValue.ht],
    memberValue2: DynamicValue = ({
      1: "top",
      2: "middle",
      3: "bottom"
    } as Record<string, DynamicValue>)[computedValue.vt];
  selectedValue && itemList.push("font-family:".concat(stringResult(selectedValue)));
  computedValue.fs && itemList.push("font-size:".concat(Number(computedValue.fs), "pt"));
  computedValue.bl === 1 && itemList.push("font-weight:700");
  computedValue.it === 1 && itemList.push("font-style:italic");
  computedValue2 && itemList.push("color:".concat(stringResult(computedValue2)));
  computedValue3 && itemList.push("background-color:".concat(stringResult(computedValue3)));
  memberValue && itemList.push("text-align:".concat(memberValue));
  memberValue2 && itemList.push("vertical-align:".concat(memberValue2));
  computedValue.tb === 3 && itemList.push("white-space:normal;word-break:break-word");
  computedValue.ul && computedValue.ul.s === 1 && itemList.push("text-decoration:underline");
  computedValue.st && computedValue.st.s === 1 && itemList.push("text-decoration:line-through");
  var tRecord: Record<string, DynamicValue> = {
    t: "top",
    r: "right",
    b: "bottom",
    l: "left"
  };
  return Object.keys(tRecord).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    var selectedValue: DynamicValue = computedValue.bd && computedValue.bd[entryItem];
    if (selectedValue && selectedValue.s) {
      var selectedValue2: DynamicValue = formattedText(selectedValue.cl) || "#d9dfe8";
      itemList.push("border-".concat(tRecord[entryItem], ":1px solid ").concat(stringResult(selectedValue2)));
    }
  }), itemList.join(";");
}
function functionResult(this: DynamicValue, fieldValue?: DynamicValue, entryValue?: DynamicValue) {
  return function (this: DynamicValue, stylesValue?: DynamicValue, itemIndex?: DynamicValue) {
    if (!itemIndex) return {};
    if ("object" === typeOfValue(itemIndex)) return itemIndex;
    var selectedValue: DynamicValue = stylesValue.styles || {};
    return Array.isArray(selectedValue) ? selectedValue[Number(itemIndex)] || {} : selectedValue[itemIndex] || selectedValue[String(itemIndex)] || selectedValue[Number(itemIndex)] || {};
  }(fieldValue, entryValue);
}
function formattedText(this: DynamicValue, rgbValue?: DynamicValue) {
  var selectedValue: DynamicValue = rgbValue && "object" === typeOfValue(rgbValue) ? rgbValue.rgb : rgbValue;
  return "string" == typeof selectedValue ? selectedValue : "";
}
function stringResult(this: DynamicValue, itemValue?: DynamicValue) {
  return String(null == itemValue ? "" : itemValue).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&" + "quot;").replace(/'/g, "&#39;");
}
function keysResult(this: DynamicValue, columnDataValue?: DynamicValue) {
  var endpointMap: DynamicValue = columnDataValue && columnDataValue.columnData ? columnDataValue.columnData : {},
    localValue: DynamicValue = -1;
  return Object.keys(columnDataValue && columnDataValue.cellData ? columnDataValue.cellData : {}).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    Object.keys(columnDataValue.cellData[entryItem] || {}).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
      localValue = Math.max(localValue, Number(entryItem));
    });
  }), Object.keys(endpointMap).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    localValue = Math.max(localValue, Number(entryItem));
  }), (Array.isArray(columnDataValue && columnDataValue.mergeData) ? columnDataValue.mergeData : []).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    localValue = Math.max(localValue, Number(entryItem.endColumn));
  }), localValue < 0 ? [] : Array.from({
    length: localValue + 1
  }, function (this: DynamicValue, fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
    return Math.max(Number((endpointMap[itemIndex] || endpointMap[String(itemIndex)] || {}).w || columnDataValue && columnDataValue.defaultColumnWidth || 120), 48);
  });
}
export function handleExportMenu(this: DynamicValue, recordData?: DynamicValue) {
  "pdf" === recordData.key ? this.printReport() : this.exportReport(recordData.key);
}
export function downloadText(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue) {
  var blobInstance: DynamicValue = new Blob([fieldValue], {
      type: fieldValue3
    }),
    createObjectURLValue: DynamicValue = window.URL.createObjectURL(blobInstance),
    createElementValue: DynamicValue = document.createElement("a");
  createElementValue.href = createObjectURLValue;
  createElementValue.download = "".concat((this.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".").concat(fieldValue2);
  document.body.appendChild(createElementValue);
  createElementValue.click();
  document.body.removeChild(createElementValue);
  window.setTimeout(function (this: DynamicValue) {
    return window.URL.revokeObjectURL(createObjectURLValue);
  }, 0);
}
export function exportMatrixForText(this: DynamicValue) {
  return this.isUniverSchema ? spreadsheetFormulaEngine.flattenSheetRowsToArray(this.runtimeSchema(), this.tableRows) : this.exportMatrix;
}
export function exportReport(this: DynamicValue) {
  var fieldValue: DynamicValue = arguments,
    componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue = fieldValue.length > 0 && void 0 !== fieldValue[0] ? fieldValue[0] : "xlsx", componentInstance.exporting = true, loopCursor.prev = 2, fieldValue2 = componentInstance.exportMatrixForText(), "json" !== fieldValue) {
            loopCursor.next = 8;
            break;
          }
          return componentInstance.downloadText(JSON.stringify(fieldValue2, null, 2), "json", "application/json;charset=utf-8"), __message.success(componentInstance.$t("customReport.previewJsonExportSuccess")), loopCursor.abrupt("return");
        case 8:
          if ("csv" !== fieldValue) {
            loopCursor.next = 13;
            break;
          }
          return fieldValue3 = fieldValue2.map(function (this: DynamicValue, entryItem?: DynamicValue) {
            return (Array.isArray(entryItem) ? entryItem : [entryItem]).map(function (this: DynamicValue, entryItem?: DynamicValue) {
              var selectedValue: DynamicValue = null == entryItem ? "" : String(entryItem);
              return "\"".concat(selectedValue.replace(/"/g, "\"\""), "\"");
            }).join(",");
          }).join("\n"), componentInstance.downloadText("﻿".concat(fieldValue3), "csv", "text/csv;charset=utf-8"), __message.success(componentInstance.$t("customReport.previewCsvExportSuccess")), loopCursor.abrupt("return");
        case 13:
          return loopCursor.next = 15, Promise.resolve(reportExcelExporter);
        case 15:
          if (fieldValue4 = loopCursor.sent, !componentInstance.isUniverSchema) {
            loopCursor.next = 21;
            break;
          }
          return loopCursor.next = 19, fieldValue4.exportReportWorkbook(componentInstance.report.name || "custom-report", componentInstance.runtimeSchema(), componentInstance.tableRows);
        case 19:
          loopCursor.next = 23;
          break;
        case 21:
          return loopCursor.next = 23, fieldValue4.exportReportTable(componentInstance.report.name || "custom-report", componentInstance.exportMatrix);
        case 23:
          __message.success(componentInstance.$t("customReport.previewExportSuccess"));
          loopCursor.next = 29;
          break;
        case 26:
          loopCursor.prev = 26;
          loopCursor.t0 = loopCursor.catch(2);
          __message.error(componentInstance.$t("customReport.previewExportFailed"));
        case 29:
          return loopCursor.prev = 29, componentInstance.exporting = false, loopCursor.finish(29);
        case 32:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[2, 26, 29, 32]]);
  }))();
}
export function printReport(this: DynamicValue) {
  var cachedComponentState: DynamicValue = this,
    querySelectorValue: DynamicValue = this.$el.querySelector(".preview-page"),
    openValue: DynamicValue = window.open("", "_blank");
  if (openValue) {
    openValue.opener = null;
    var documentValue: DynamicValue = openValue.document;
    documentValue.open();
    documentValue.write("<!doctype html><html><head><meta charset=\"utf-8\"><title></title></head><body></body></html>");
    documentValue.close();
    document.querySelectorAll("link[rel=\"stylesheet\"], style").forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
      documentValue.head.appendChild(entryItem.cloneNode(true));
    });
    var createElementValue: DynamicValue = documentValue.createElement("style"),
      selectedValue: DynamicValue = new Set(["A2", "A3", "A4", "A5", "A6", "Letter"]).has(this.schema.print && this.schema.print.paperSize) ? this.schema.print.paperSize : "A4",
      selectedValue2: DynamicValue = this.schema.print && "portrait" === this.schema.print.orientation ? "portrait" : "landscape",
      computedValue: DynamicValue = function (this: DynamicValue, fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
        var selectedValue: DynamicValue = "portrait" === itemIndex ? a2Record[fieldValue] || 210 : a2Record2[fieldValue] || 297;
        return Math.max(96 * (selectedValue - 20) / 25.4, 1);
      }(selectedValue, selectedValue2);
    createElementValue.textContent = "\n        @page { size: ".concat(selectedValue, " ").concat(selectedValue2, "; margin: 0 !important; }\n        html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }\n        .preview-page { min-height: 0 !important; padding: 10mm !important; overflow: visible !important; }\n        .univer-preview, .univer-preview-container { height: auto !important; min-height: 0 !important; overflow: visible !important; }\n        html, body, .print-workbook-table, .print-workbook-table td {\n          -webkit-print-color-adjust: exact !important;\n          print-color-adjust: exact !important;\n        }\n        .print-workbook-table { width: 100%; min-width: 100%; border-collapse: collapse; table-layout: fixed; }\n        .print-workbook-table td { min-height: 28px; padding: 6px 8px; border: 1px solid #d9dfe8; white-space: nowrap; overflow: hidden; }\n        .print-sheet { position: relative; padding: 10mm; overflow: hidden; break-after: page; page-break-after: always; min-height: 100%;}\n        .print-sheet:last-child { break-after: auto; page-break-after: auto; }\n        .print-sheet-inner { position: relative; }\n        .print-chart { margin: 16px 0; break-inside: avoid; page-break-inside: avoid; text-align: center; }\n        .print-chart img { display: block; width: 100%; height: 100%; object-fit: contain; }\n        .print-page-header, .print-page-footer { color: #52606d; font-size: 10pt; text-align: center; padding-left: 10mm; padding-right: 10mm; }\n.print-page-header { padding-top: 6mm; margin-bottom: 6mm; }\n.print-page-footer { margin-top: 6mm; padding-bottom: 6mm; }\n        .print-empty { padding: 24px; color: #8c8c8c; text-align: center; }\n      ");
    documentValue.head.appendChild(createElementValue);
    var createElementValue2: DynamicValue = documentValue.createElement("div");
    if (this.isUniverSchema) {
      var runtimeSchemaValue: DynamicValue = this.runtimeSchema(),
        buildSheetRenderStateValue: DynamicValue = spreadsheetFormulaEngine.buildSheetRenderState(runtimeSchemaValue, this.tableRows),
        selectedValue3: DynamicValue = buildSheetRenderStateValue && Array.isArray(buildSheetRenderStateValue.sheetOrder) && buildSheetRenderStateValue.sheetOrder.length ? buildSheetRenderStateValue.sheetOrder : buildSheetRenderStateValue && buildSheetRenderStateValue.sheets ? Object.keys(buildSheetRenderStateValue.sheets) : [],
        selectedValue4: DynamicValue = Number(runtimeSchemaValue.bindings && runtimeSchemaValue.bindings.detailRow) || 2,
        selectedValue5: DynamicValue = !runtimeSchemaValue.print || false !== runtimeSchemaValue.print.repeatHeader,
        selectedValue6: DynamicValue = Number(runtimeSchemaValue.print && runtimeSchemaValue.print.rowsPerPage) || 0;
      createElementValue2.innerHTML = selectedValue3.length ? selectedValue3.map(function (this: DynamicValue, entryItem?: DynamicValue) {
        var item30Value: DynamicValue = buildSheetRenderStateValue.sheets[entryItem];
        if (!item30Value) return "";
        var computedValue: DynamicValue = function (this: DynamicValue, fieldValue?: DynamicValue) {
            return keysResult(fieldValue).reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue) {
              return accumulator + currentItem;
            }, 0);
          }(item30Value),
          selectedValue: DynamicValue = computedValue > 0 ? computedValue / computedValue : 1;
        return "<section class=\"print-sheet\" data-sheet-id=\"".concat(stringResult(entryItem), "\" data-scale=\"").concat(selectedValue, "\"><div class=\"print-sheet-inner\" style=\"width:").concat(computedValue, "px\">").concat(function (this: DynamicValue, fieldValue3?: DynamicValue, itemIndex?: DynamicValue, ...args: DynamicValue[]) {
          var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
            selectedValue2: DynamicValue = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            selectedValue3: DynamicValue = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
            selectedValue4: DynamicValue = arguments.length > 5 ? arguments[5] : void 0,
            selectedValue5: DynamicValue = itemIndex.cellData || {},
            selectedValue6: DynamicValue = itemIndex.rowData || {},
            selectedValue7: DynamicValue = itemIndex.columnData || {},
            selectedValue8: DynamicValue = itemIndex.mergeData || [],
            resultRecord: DynamicValue = {},
            fieldValue: DynamicValue = -1,
            fieldValue2: DynamicValue = -1;
          if (Object.keys(selectedValue5).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
            var numericValue: DynamicValue = Number(entryItem);
            fieldValue = Math.max(fieldValue, numericValue);
            Object.keys(selectedValue5[entryItem] || {}).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
              fieldValue2 = Math.max(fieldValue2, Number(entryItem));
            });
          }), Object.keys(selectedValue6).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
            fieldValue = Math.max(fieldValue, Number(entryItem));
          }), Object.keys(selectedValue7).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
            fieldValue2 = Math.max(fieldValue2, Number(entryItem));
          }), selectedValue8.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
            var numericValue: DynamicValue = Number(entryItem.startRow),
              numericValue2: DynamicValue = Number(entryItem.startColumn),
              numericValue3: DynamicValue = Number(entryItem.endRow),
              numericValue4: DynamicValue = Number(entryItem.endColumn);
            if (Number.isFinite(numericValue) && Number.isFinite(numericValue2)) {
              fieldValue = Math.max(fieldValue, numericValue3);
              fieldValue2 = Math.max(fieldValue2, numericValue4);
              resultRecord["".concat(numericValue, ":").concat(numericValue2)] = {
                rowspan: Math.max(numericValue3 - numericValue + 1, 1),
                colspan: Math.max(numericValue4 - numericValue2 + 1, 1)
              };
              for (var fieldValue: DynamicValue = numericValue; fieldValue <= numericValue3; fieldValue += 1) for (var fieldValue2: DynamicValue = numericValue2; fieldValue2 <= numericValue4; fieldValue2 += 1) fieldValue === numericValue && fieldValue2 === numericValue2 || (resultRecord["".concat(fieldValue, ":").concat(fieldValue2)] = null);
            }
          }), fieldValue < 0 || fieldValue2 < 0) return "<div class=\"print-empty\">".concat(selectedValue4("customReport.previewTemplateEmpty"), "</div>");
          var computedValue: DynamicValue = keysResult(itemIndex);
          if (!computedValue.length) return "<div class=\"print-empty\">".concat(selectedValue4("customReport.previewTemplateEmpty"), "</div>");
          for (var joinedText: DynamicValue = computedValue.map(function (this: DynamicValue, entryItem?: DynamicValue) {
              return "<col style=\"width:".concat(entryItem, "px\">");
            }).join(""), aiProviders: DynamicValue = [], aiEmbeddingProviders: DynamicValue = [], numericValue: DynamicValue = 0; numericValue <= fieldValue; numericValue += 1) {
            var selectedValue9: DynamicValue = selectedValue6[numericValue] || selectedValue6[String(numericValue)] || {};
            if (Number(selectedValue9.hd) !== 1) {
              for (var selectedValue10: DynamicValue = selectedValue5[numericValue] || {}, numericValue2: DynamicValue = Number(selectedValue9.h || itemIndex.defaultRowHeight || 28), itemList: DynamicValue = [], numericValue3: DynamicValue = 0; numericValue3 <= fieldValue2; numericValue3 += 1) {
                var memberValue: DynamicValue = resultRecord["".concat(numericValue, ":").concat(numericValue3)];
                if (null !== memberValue) {
                  var selectedValue11: DynamicValue = selectedValue10[numericValue3] || selectedValue10[String(numericValue3)] || {},
                    selectedValue12: DynamicValue = selectedValue7[numericValue3] || selectedValue7[String(numericValue3)] || {},
                    computedValue2: DynamicValue = keysResult2(fieldValue3, selectedValue11.s, selectedValue9.s, selectedValue12.s),
                    selectedValue13: DynamicValue = memberValue || {
                      colspan: 1,
                      rowspan: 1
                    },
                    joinedText2: DynamicValue = ["style=\"".concat(computedValue2, "\""), selectedValue13.colspan > 1 ? "colspan=\"".concat(selectedValue13.colspan, "\"") : "", selectedValue13.rowspan > 1 ? "rowspan=\"".concat(selectedValue13.rowspan, "\"") : ""].filter(Boolean).join(" ");
                  itemList.push("<td ".concat(joinedText2, ">").concat(stringResult(resolveValue(selectedValue11)), "</td>"));
                }
              }
              var computedValue3: DynamicValue = numericValue - selectedValue,
                selectedValue14: DynamicValue = numericValue >= selectedValue && selectedValue3 > 0 && computedValue3 > 0 && computedValue3 % selectedValue3 == 0 ? ";break-before:page;page-break-before:always" : "",
                derivedList: DynamicValue = "<tr style=\"height:".concat(numericValue2, "px").concat(selectedValue14, "\">").concat(itemList.join(""), "</tr>");
              selectedValue2 && numericValue < selectedValue ? aiProviders.push(derivedList) : aiEmbeddingProviders.push(derivedList);
            }
          }
          return "<table class=\"print-workbook-table\"><colgroup>".concat(joinedText, "</colgroup>").concat(aiProviders.length ? "<thead>".concat(aiProviders.join(""), "</thead>") : "", "<tbody>").concat(aiEmbeddingProviders.join(""), "</tbody></table>");
        }(buildSheetRenderStateValue, item30Value, selectedValue4, selectedValue5, selectedValue6, cachedComponentState.$t), "</div></section>");
      }).join("") : "<div class=\"print-empty\">".concat(this.$t("customReport.previewTemplateEmpty"), "</div>");
      var selectedValue7: DynamicValue = this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getChartImages ? this.univerPreviewEditor.getChartImages() : [],
        handleAction: DynamicValue = function (this: DynamicValue, fieldValue?: DynamicValue) {
          var selectedValue: DynamicValue = fieldValue || selectedValue3[0];
          return selectedValue ? createElementValue2.querySelector(".print-sheet[data-sheet-id=\"".concat(stringResult(selectedValue), "\"] .print-sheet-inner")) : null;
        };
      selectedValue7.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
        if (entryItem && entryItem.dataUrl) {
          var createElementValue: DynamicValue = documentValue.createElement("div");
          createElementValue.className = "print-chart";
          var selectedValue: DynamicValue = entryItem.sheetId ? buildSheetRenderStateValue.sheets[entryItem.sheetId] : buildSheetRenderStateValue.sheets[selectedValue3[0]];
          createElementValue.style.cssText = "position:absolute;margin:0;".concat(numberResult(selectedValue || {}, entryItem.chart && entryItem.chart.anchor, selectedValue4, cachedComponentState.tableRows.length, 560, 300, runtimeSchemaValue.previewExpanded));
          var createElementValue2: DynamicValue = documentValue.createElement("img");
          createElementValue2.src = entryItem.dataUrl;
          createElementValue2.alt = entryItem.chart && entryItem.chart.title ? entryItem.chart.title : "";
          createElementValue.appendChild(createElementValue2);
          (handleAction(entryItem.sheetId) || createElementValue2).appendChild(createElementValue);
        }
      });
      (this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getImages ? this.univerPreviewEditor.getImages() : []).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
        if (entryItem && entryItem.dataUrl) {
          var createElementValue: DynamicValue = documentValue.createElement("div");
          createElementValue.className = "print-chart";
          var selectedValueSource: DynamicValue = entryItem.sheetId || selectedValue3[0],
            selectedValue52Value: DynamicValue = buildSheetRenderStateValue.sheets[selectedValueSource];
          createElementValue.style.cssText = "position:absolute;margin:0;".concat(numberResult(selectedValue52Value || {}, entryItem.anchor, selectedValue4, cachedComponentState.tableRows.length, 360, 240, runtimeSchemaValue.previewExpanded));
          var createElementValue2: DynamicValue = documentValue.createElement("img");
          createElementValue2.src = entryItem.dataUrl;
          createElementValue2.alt = entryItem.name || cachedComponentState.$t("customReport.previewReportImage");
          createElementValue.appendChild(createElementValue2);
          (handleAction(selectedValueSource) || createElementValue2).appendChild(createElementValue);
        }
      });
    } else createElementValue2.appendChild(querySelectorValue.cloneNode(true));
    if (documentValue.body.appendChild(createElementValue2), this.isUniverSchema) {
      var computedValue2: DynamicValue = function (this: DynamicValue, fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
          var selectedValue: DynamicValue = "portrait" === itemIndex ? a2Record2[fieldValue] || 297 : a2Record[fieldValue] || 210;
          return Math.max(96 * (selectedValue - 20) / 25.4, 1);
        }(selectedValue, selectedValue2),
        secondaryUuidList: DynamicValue[] = [];
      Array.from(createElementValue2.querySelectorAll(".print-sheet")).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
        var querySelectorValue: DynamicValue = entryItem.querySelector(".print-sheet-inner");
        if (querySelectorValue) {
          var selectedValueTarget: DynamicValue = Number(entryItem.dataset.scale) || 1,
            selectedValue: DynamicValue = Number(querySelectorValue.offsetHeight) || 0;
          Array.from(querySelectorValue.children).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
            selectedValue = Math.max(selectedValue, (Number(entryItem.offsetTop) || 0) + (Number(entryItem.offsetHeight) || 0));
          });
          var computedValue: DynamicValue = computedValue2 / selectedValueTarget,
            maxValue: DynamicValue = Math.max(Math.ceil(selectedValue / computedValue), 1);
          entryItem.innerHTML = "";
          for (var numericValue: DynamicValue = 0; numericValue < maxValue; numericValue += 1) {
            var createElementValue: DynamicValue = documentValue.createElement("section");
            createElementValue.className = "print-sheet";
            createElementValue.style.height = "".concat(computedValue2, "px");
            var cloneNodeValue: DynamicValue = querySelectorValue.cloneNode(true);
            cloneNodeValue.style.transform = "scale(".concat(selectedValueTarget, ") translateY(-").concat(numericValue * computedValue, "px)");
            createElementValue.appendChild(cloneNodeValue);
            secondaryUuidList.push(createElementValue);
          }
          entryItem.remove();
        }
      });
      secondaryUuidList.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
        return createElementValue2.appendChild(entryItem);
      });
    }
    var selectedValue8: DynamicValue = this.schema.print && this.schema.print.headerText,
      selectedValue9: DynamicValue = this.schema.print && this.schema.print.footerText;
    if (selectedValue8) {
      var createElementValue3: DynamicValue = documentValue.createElement("div");
      createElementValue3.className = "print-page-header";
      createElementValue3.textContent = selectedValue8;
      createElementValue2.insertBefore(createElementValue3, createElementValue2.firstChild);
    }
    if (selectedValue9) {
      var createElementValue4: DynamicValue = documentValue.createElement("div");
      createElementValue4.className = "print-page-footer";
      createElementValue4.textContent = selectedValue9;
      createElementValue2.appendChild(createElementValue4);
    }
    documentValue.body.appendChild(createElementValue2);
    openValue.addEventListener("afterprint", function (this: DynamicValue) {
      openValue.closed || openValue.close();
    }, {
      once: true
    });
    var selectedValue10: DynamicValue = documentValue.fonts && documentValue.fonts.ready ? documentValue.fonts.ready : Promise.resolve();
    Promise.all([selectedValue10].concat(toArray(Array.from(documentValue.images).map(function (this: DynamicValue, entryItem?: DynamicValue) {
      return entryItem.complete ? Promise.resolve() : new Promise(function (this: DynamicValue, fieldValue?: DynamicValue) {
        entryItem.addEventListener("load", fieldValue, {
          once: true
        });
        entryItem.addEventListener("error", fieldValue, {
          once: true
        });
      });
    })))).then(function (this: DynamicValue) {
      return window.setTimeout(function (this: DynamicValue) {
        openValue.closed || (openValue.focus(), openValue.print());
      }, 100);
    });
  } else __message.warning(this.$t("customReport.previewPrintBlocked"));
}