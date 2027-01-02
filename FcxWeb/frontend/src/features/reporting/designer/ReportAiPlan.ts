import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { typeOfValue } from "@/utils/common/collection";
import * as bindingExpressionResolver from "@/utils/modules/BindingExpressionResolver";
import * as aiApi from "@/api/services/AiApi";
import { message, confirm, notification } from "@/utils/feedback";
import { nextTick } from "vue";
export function buildAiContext(this: DynamicValue) {
  var derivedList: DynamicValue = (this.fields || []).map(function (this: DynamicValue, entryItem?: DynamicValue) {
      return {
        name: entryItem.name,
        label: entryItem.label || entryItem.name,
        type: entryItem.type || ""
      };
    }),
    derivedList2: DynamicValue = (this.parameters || []).map(function (this: DynamicValue, entryItem?: DynamicValue) {
      return entryItem.name;
    }).filter(Boolean),
    aiProviders: DynamicValue = ["数据集：".concat(this.dataset || "history"), "明细起始行：第 ".concat(this.detailRowNumber, " 行"), "字段数量：".concat(derivedList.length), "已有参数：".concat(derivedList2.length ? derivedList2.join("、") : "无"), "已有图表：".concat((this.charts || []).length, " 个"), "已有条件格式：".concat((this.conditionRules || []).length, " 条")];
  return {
    reportName: this.report && this.report.name ? this.report.name : "",
    detailStartRow: this.detailRowNumber,
    fields: derivedList,
    currentSummary: aiProviders.join("；")
  };
}
export function generateAiReport(this: DynamicValue) {
  const ctx: DynamicValue = this;
return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue, fieldValue6: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue = (ctx.aiPrompt || "").trim(), ctx.aiError = "", ctx.aiApplied = "", fieldValue) {
            loopCursor.next = 6;
            break;
          }
          return ctx.aiError = ctx.$t("customReport.designerAiEmptyPrompt"), loopCursor.abrupt("return");
        case 6:
          return ctx.aiLoading = true, ctx.aiPlan = null, fieldValue2 = ctx.aiPendingImages.map(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.dataUrl;
          }), loopCursor.prev = 9, loopCursor.next = 12, aiApi.aiReportGenerate({
            prompt: fieldValue,
            context: ctx.buildAiContext(),
            images: fieldValue2
          });
        case 12:
          if (fieldValue3 = loopCursor.sent, !(fieldValue4 = fieldValue3 && fieldValue3.data ? fieldValue3.data : fieldValue3) || void 0 === fieldValue4.code || Number(fieldValue4.code) === 0) {
            loopCursor.next = 17;
            break;
          }
          return ctx.aiError = ctx.$t("customReport.designerAiFail") + (fieldValue4.msg || ""), loopCursor.abrupt("return");
        case 17:
          if (fieldValue5 = fieldValue4 && "string" == typeof fieldValue4.result ? fieldValue4.result : JSON.stringify(fieldValue4 && fieldValue4.result || {}), fieldValue6 = ctx.parseAiPlan(fieldValue5)) {
            loopCursor.next = 22;
            break;
          }
          return ctx.aiError = ctx.$t("customReport.designerAiParseFail"), loopCursor.abrupt("return");
        case 22:
          ctx.aiPlan = fieldValue6;
          ctx.aiPendingImages = [];
          loopCursor.next = 29;
          break;
        case 26:
          loopCursor.prev = 26;
          loopCursor.t0 = loopCursor.catch(9);
          ctx.aiError = ctx.$t("customReport.designerAiFail") + (loopCursor.t0 && loopCursor.t0.message ? loopCursor.t0.message : loopCursor.t0);
        case 29:
          return loopCursor.prev = 29, ctx.aiLoading = false, loopCursor.finish(29);
        case 32:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[9, 26, 29, 32]]);
  }))();
}
export function parseAiPlan(this: DynamicValue, rowValue?: DynamicValue) {
  if (!rowValue) return null;
  var normalizedText: DynamicValue = String(rowValue).trim(),
    matchValue: DynamicValue = normalizedText.match(/```(?:json)?\s*([\s\S]*?)```/i);
  matchValue && (normalizedText = matchValue[1].trim());
  var indexOfValue: DynamicValue = normalizedText.indexOf("{"),
    lastIndexOfValue: DynamicValue = normalizedText.lastIndexOf("}");
  if (-1 === indexOfValue || lastIndexOfValue <= indexOfValue) return null;
  try {
    var parsedData: DynamicValue = JSON.parse(normalizedText.substring(indexOfValue, lastIndexOfValue + 1));
    return parsedData && "object" === typeOfValue(parsedData) ? parsedData : null;
  } catch (fieldValue) {
    return null;
  }
}
export function applyAiReport(this: DynamicValue) {
  const ctx: DynamicValue = this;
return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue, fieldValue6: DynamicValue, fieldValue7: DynamicValue, fieldValue8: DynamicValue, fieldValue9: DynamicValue, fieldValue10: DynamicValue, fieldValue11: DynamicValue, fieldValue12: DynamicValue, fieldValue13: DynamicValue, fieldValue14: DynamicValue, fieldValue15: DynamicValue, fieldValue16: DynamicValue, fieldValue17: DynamicValue, fieldValue18: DynamicValue, fieldValue19: DynamicValue, fieldValue20: DynamicValue, fieldValue21: DynamicValue, fieldValue22: DynamicValue, fieldValue23: DynamicValue, fieldValue24: DynamicValue, fieldValue25: DynamicValue, fieldValue26: DynamicValue, fieldValue27: DynamicValue, fieldValue28: DynamicValue, fieldValue29: DynamicValue, fieldValue30: DynamicValue, fieldValue31: DynamicValue, fieldValue32: DynamicValue, fieldValue33: DynamicValue, fieldValue34: DynamicValue, fieldValueSource: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue = ctx.aiPlan) {
            loopCursor.next = 3;
            break;
          }
          return loopCursor.abrupt("return");
        case 3:
          if (fieldValue.layout || !Array.isArray(fieldValue.cells)) {
            loopCursor.next = 8;
            break;
          }
          if (!fieldValue.cells.some(function (this: DynamicValue, entryItem?: DynamicValue) {
            if (!entryItem || "string" != typeof entryItem.value) return false;
            var numericValue: DynamicValue = Number((String(entryItem.cell || "").match(/(\d+)\s*$/) || [])[1] || 0);
            return numericValue > 0 && numericValue <= 2 && /^\{\{[\s\S]+\}\}$/.test(entryItem.value.trim());
          })) {
            loopCursor.next = 8;
            break;
          }
          return ctx.aiError = "AI 返回的是旧版逐格格式，表头会被写成变量。请重启后端服务加载新版提示词后重新生成。", loopCursor.abrupt("return");
        case 8:
          if ("matrix" === fieldValue.layout && Array.isArray(ctx.previewRows) && ctx.previewRows.length && (fieldValue2 = Array.isArray(ctx.fields) ? ctx.fields : [], fieldValue3 = (fieldValue2.find(function (this: DynamicValue, entryItem?: DynamicValue) {
            return /time|date/i.test(String(entryItem.type || "")) || /time/i.test(String(entryItem.name || ""));
          }) || {}).name || "recordTime", fieldValue4 = fieldValue.bucketPattern || {}, (fieldValue5 = bindingExpressionResolver.buildBindingHourBuckets(ctx.previewRows, {
            hourField: fieldValue3,
            keyPrefix: fieldValue4.keyPrefix || "h",
            labelPrefix: fieldValue4.labelPrefix || "",
            labelSuffix: void 0 === fieldValue4.labelSuffix ? "h" : fieldValue4.labelSuffix,
            width: fieldValue4.width
          })) && (fieldValue6 = Number(fieldValue4.from), fieldValue7 = Number(fieldValue4.to), fieldValue8 = Number.isFinite(fieldValue6) && Number.isFinite(fieldValue7), fieldValue9 = fieldValue5.from, fieldValue10 = fieldValue5.to, fieldValue8 && (fieldValue9 = Math.min(fieldValue6, fieldValue9), fieldValue10 = Math.max(fieldValue7, fieldValue10)), fieldValue.bucketPattern = {
            from: fieldValue9,
            to: fieldValue10,
            keyPrefix: fieldValue4.keyPrefix || "h",
            labelPrefix: fieldValue4.labelPrefix || "",
            labelSuffix: void 0 === fieldValue4.labelSuffix ? "h" : fieldValue4.labelSuffix,
            width: fieldValue4.width
          }, delete fieldValue.buckets)), !Array.isArray(ctx.fields) || !ctx.fields.length) {
            loopCursor.next = 20;
            break;
          }
          if (fieldValue11 = new Set(ctx.fields.map(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.name;
          })), fieldValue12 = [], !Array.isArray(fieldValue.columns)) {
            loopCursor.next = 17;
            break;
          }
          if (fieldValue.columns = fieldValue.columns.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return !(entryItem && entryItem.key && !fieldValue11.has(String(entryItem.key))) || (fieldValue12.push(String(entryItem.key)), false);
          }), fieldValue.columns.length) {
            loopCursor.next = 17;
            break;
          }
          return ctx.aiError = "AI 生成的列全部引用了不存在的字段（".concat(Array.from(new Set(fieldValue12)).join("、"), "），已中止应用。请重新生成或先用「获取字段」确认数据集字段。"), loopCursor.abrupt("return");
        case 17:
          Array.isArray(fieldValue.rowFields) && (fieldValue.rowFields = fieldValue.rowFields.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return !(entryItem && entryItem.key && !fieldValue11.has(String(entryItem.key))) || (fieldValue12.push(String(entryItem.key)), false);
          }));
          Array.isArray(fieldValue.cards) && (fieldValue.cards = fieldValue.cards.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return !(entryItem && entryItem.key && !fieldValue11.has(String(entryItem.key)) && !entryItem.formula) || (fieldValue12.push(String(entryItem.key)), false);
          }));
          fieldValue12.length && (fieldValue13 = Array.from(new Set(fieldValue12)), ctx.aiError = "已剔除不存在的字段：".concat(fieldValue13.join("、"), "（这些列不会出现在报表中）"));
        case 20:
          if (!ctx.editor || "number" == typeof ctx.editor.layoutVersion || "function" != typeof ctx.mountEditor) {
            loopCursor.next = 33;
            break;
          }
          try {
            "function" == typeof ctx.editor.destroy && ctx.editor.destroy();
          } catch (fieldValue) {}
          return ctx.editor = null, ctx.editorReady = false, (fieldValue14 = ctx.$refs && ctx.$refs.univerContainer) && (fieldValue14.innerHTML = ""), loopCursor.prev = 26, loopCursor.next = 29, ctx.mountEditor();
        case 29:
          loopCursor.next = 33;
          break;
        case 31:
          loopCursor.prev = 31;
          loopCursor.t0 = loopCursor.catch(26);
        case 33:
          if (ctx.editor && "function" == typeof ctx.editor.applyAICells) {
            loopCursor.next = 36;
            break;
          }
          return ctx.aiError = ctx.$t("customReport.designerAiNoEditor"), loopCursor.abrupt("return");
        case 36:
          if (fieldValue15 = 0, loopCursor.prev = 37, !fieldValue.layout) {
            loopCursor.next = 47;
            break;
          }
          if ("function" == typeof ctx.editor.applyLayout) {
            loopCursor.next = 42;
            break;
          }
          return ctx.aiError = "当前编辑器不支持新版布局渲染，请重新构建前端（npm run build）后重试。", loopCursor.abrupt("return");
        case 42:
          fieldValue16 = ctx.editor.applyLayout(fieldValue);
          (fieldValue15 = fieldValue16 && fieldValue16.cells ? fieldValue16.cells : 0) ? fieldValue16 && fieldValue16.error : (fieldValue17 = fieldValue16 && fieldValue16.error ? "（".concat(fieldValue16.error, "）") : "", ctx.aiError = "AI 结构已解析，但未写入任何单元格，请检查返回的列配置后重试。" + fieldValue17);
          loopCursor.next = 48;
          break;
        case 47:
          "function" == typeof ctx.editor.applyAICells && (fieldValue18 = ctx.editor.applyAICells(fieldValue), fieldValue15 = fieldValue18 && fieldValue18.cells ? fieldValue18.cells : 0);
        case 48:
          loopCursor.next = 55;
          break;
        case 50:
          loopCursor.prev = 50;
          loopCursor.t1 = loopCursor.catch(37);
          fieldValue19 = loopCursor.t1 && loopCursor.t1.message ? loopCursor.t1.message : String(loopCursor.t1);
          ctx.aiError = "AI 结构已生成，但写入表格时出错：".concat(fieldValue19, "。请按 F12 查看 Console 中 [AI 报表] 的调用栈。");
          fieldValue15 = 0;
        case 55:
          fieldValue.reportName && !String(ctx.report.name || "").trim() && (ctx.report.name = fieldValue.reportName);
          fieldValue.description && !String(ctx.report.description || "").trim() && (ctx.report.description = fieldValue.description);
          fieldValue20 = 0;
          Array.isArray(fieldValue.parameters) && fieldValue.parameters.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
            if (entryItem && entryItem.name) {
              var normalizedText: DynamicValue = String(entryItem.name).trim();
              /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(normalizedText) && ((ctx.parameters || []).some(function (this: DynamicValue, entryItem?: DynamicValue) {
                return entryItem.name === normalizedText;
              }) || (ctx.parameters.push({
                name: normalizedText,
                label: entryItem.label || normalizedText,
                type: entryItem.type || "text",
                required: true === entryItem.required,
                defaultValue: void 0 !== entryItem.defaultValue && null !== entryItem.defaultValue ? String(entryItem.defaultValue) : "",
                optionsText: Array.isArray(entryItem.options) ? entryItem.options.join("\n") : "",
                _key: "parameter-ai-".concat(Date.now(), "-").concat(fieldValue20)
              }), fieldValue20++));
            }
          });
          fieldValue21 = 0;
          Array.isArray(fieldValue.conditionalRules) && fieldValue.conditionalRules.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
            if (entryItem && entryItem.field) {
              var selectedValue: DynamicValue = entryItem.style && "object" === typeOfValue(entryItem.style) ? entryItem.style : {};
              ctx.conditionRules.push({
                field: String(entryItem.field),
                operator: entryItem.operator || "eq",
                value: void 0 === entryItem.value || null === entryItem.value ? "" : String(entryItem.value),
                style: {
                  color: selectedValue.color || "#cf1322",
                  background: selectedValue.background || "#fff1f0",
                  bold: Boolean(selectedValue.bold),
                  italic: Boolean(selectedValue.italic)
                },
                hideRow: Boolean(entryItem.hideRow),
                stopIfTrue: Boolean(entryItem.stopIfTrue),
                _key: "condition-ai-".concat(Date.now(), "-").concat(fieldValue21)
              });
              fieldValue21++;
            }
          });
          fieldValue22 = 0;
          Array.isArray(fieldValue.charts) && "function" == typeof ctx.editor.insertChart && (fieldValue.charts.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
            if (entryItem && "object" === typeOfValue(entryItem)) try {
              ctx.editor.insertChart({
                type: entryItem.type || "line",
                title: entryItem.title || "",
                categoryField: entryItem.categoryField || "recordTime",
                valueFields: Array.isArray(entryItem.valueFields) ? entryItem.valueFields : []
              });
              fieldValue22++;
            } catch (fieldValueTarget) {}
          }), fieldValue22 && "function" == typeof ctx.editor.getCharts && (ctx.charts = ctx.editor.getCharts()));
          fieldValue23 = false;
          fieldValue.datasetOptions && "object" === typeOfValue(fieldValue.datasetOptions) && (fieldValue24 = ["day", "week", "month", "quarter", "year", "shift", "custom"], fieldValue25 = ["none", "device", "data", "hour", "day"], fieldValue26 = ["none", "count", "sum", "avg", "min", "max", "first", "last", "delta"], fieldValue27 = new Set((ctx.numericFields || []).map(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.name;
          })), fieldValue28 = {}, fieldValue.datasetOptions.periodType && -1 !== fieldValue24.indexOf(fieldValue.datasetOptions.periodType) && (fieldValue28.periodType = fieldValue.datasetOptions.periodType, fieldValue23 = true), void 0 !== fieldValue.datasetOptions.periodOffset && null !== fieldValue.datasetOptions.periodOffset && (fieldValue29 = Number(fieldValue.datasetOptions.periodOffset), Number.isFinite(fieldValue29) && (fieldValue28.periodOffset = fieldValue29, fieldValue23 = true)), fieldValue.datasetOptions.groupBy && -1 !== fieldValue25.indexOf(fieldValue.datasetOptions.groupBy) && (fieldValue28.groupBy = fieldValue.datasetOptions.groupBy, fieldValue23 = true), fieldValue.datasetOptions.aggregate && -1 !== fieldValue26.indexOf(fieldValue.datasetOptions.aggregate) && (fieldValue28.aggregate = fieldValue.datasetOptions.aggregate, fieldValue23 = true), fieldValue.datasetOptions.aggregateField && "string" == typeof fieldValue.datasetOptions.aggregateField && fieldValue27.has(fieldValue.datasetOptions.aggregateField) && (fieldValue28.aggregateField = fieldValue.datasetOptions.aggregateField, fieldValue23 = true), void 0 !== fieldValue.datasetOptions.limit && null !== fieldValue.datasetOptions.limit && (fieldValue30 = Number(fieldValue.datasetOptions.limit), Number.isFinite(fieldValue30) && fieldValue30 >= 1 && fieldValue30 <= 1000 && (fieldValue28.limit = fieldValue30, fieldValue23 = true)), void 0 !== fieldValue.datasetOptions.sampleIntervalSeconds && null !== fieldValue.datasetOptions.sampleIntervalSeconds && (fieldValue31 = Number(fieldValue.datasetOptions.sampleIntervalSeconds), Number.isFinite(fieldValue31) && fieldValue31 >= 0 && fieldValue31 <= 86400 && (fieldValue28.sampleIntervalSeconds = fieldValue31, fieldValue23 = true)), Object.keys(fieldValue28).length && (ctx.datasetOptions = Object.assign({}, ctx.datasetOptions, fieldValue28)));
          fieldValue.printOptions && "object" === typeOfValue(fieldValue.printOptions) && (fieldValue32 = ["A2", "A3", "A4", "A5", "A6", "Letter"], fieldValue33 = ["portrait", "landscape"], fieldValue34 = {}, fieldValue.printOptions.paperSize && -1 !== fieldValue32.indexOf(fieldValue.printOptions.paperSize) && (fieldValue34.paperSize = fieldValue.printOptions.paperSize), fieldValue.printOptions.orientation && -1 !== fieldValue33.indexOf(fieldValue.printOptions.orientation) && (fieldValue34.orientation = fieldValue.printOptions.orientation), "boolean" == typeof fieldValue.printOptions.repeatHeader && (fieldValue34.repeatHeader = fieldValue.printOptions.repeatHeader), void 0 !== fieldValue.printOptions.rowsPerPage && null !== fieldValue.printOptions.rowsPerPage && (fieldValueSource = Number(fieldValue.printOptions.rowsPerPage), Number.isFinite(fieldValueSource) && fieldValueSource >= 0 && fieldValueSource <= 10000 && (fieldValue34.rowsPerPage = fieldValueSource)), "string" == typeof fieldValue.printOptions.headerText && (fieldValue34.headerText = fieldValue.printOptions.headerText), "string" == typeof fieldValue.printOptions.footerText && (fieldValue34.footerText = fieldValue.printOptions.footerText), Object.keys(fieldValue34).length && (ctx.printOptions = Object.assign({}, ctx.printOptions, fieldValue34)));
          fieldValue23 && "function" == typeof ctx.loadPreviewRows && nextTick(function (this: DynamicValue) {
            try {
              ctx.loadPreviewRows();
            } catch (fieldValue) {}
          });
          ctx.aiApplied = ctx.$t("customReport.designerAiApplied", {
            cells: fieldValue15,
            charts: fieldValue22,
            params: fieldValue20,
            rules: fieldValue21
          });
          message.success(ctx.aiApplied);
        case 69:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[26, 31], [37, 50]]);
  }))();
}