/* eslint-disable */
// Extracted setup logic for frontend/src/views/reporting/CustomReportDesigner.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as univerEditorModule from "@/utils/modules/UniverReportEditor";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import ReportQueryControlsComponent from "@/components/report/ReportQueryControls.vue";
import CustomReportExternalControlsComponent from "@/components/report/CustomReportExternalControls.vue";
import CustomReportDataSourceManagerComponent from "@/components/report/CustomReportDataSourceManager.vue";
import IndexComponent from "@/views/reporting/Reporting.vue";
import { dayjs } from "@/utils/date";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as historyDataSeries from "@/utils/modules/HistoryDataSeries";
import * as reportTemplateWorkbook from "@/utils/modules/ReportTemplateWorkbook";
import * as reportBindingUtils from "@/utils/modules/ReportBindingUtils";
import * as reportparametersMod from "@/features/reporting/shared/ReportParameters";
import * as reportaiplanMod from "@/features/reporting/designer/ReportAiPlan";
import * as reportfieldsMod from "@/features/reporting/designer/ReportFields";
import * as reportpanelayoutMod from "@/features/reporting/designer/ReportPaneLayout";
import * as reportpersistenceMod from "@/features/reporting/designer/ReportPersistence";
import { getLocale as __getLocale } from "@/locales";

export 
type Value = ReturnType<typeof JSON.parse>;

const computedValue = dayjs;
function handleAction(): Value {
  return {
    range: "last24h",
    periodType: "day",
    periodDate: computedValue().format("YYYY-MM-DD"),
    periodOffset: 0,
    shiftName: "day",
    shift: { start: "08:00", end: "20:00" },
    deviceUuids: [],
    dataUuids: [],
    groupBy: "none",
    aggregate: "none",
    aggregateField: "dataValue",
    sampleIntervalSeconds: 0,
    externalTable: "",
    externalColumns: [],
    externalTimeColumn: "",
    externalDeviceColumn: "",
    externalDataColumn: "",
    externalSql: "",
    externalSqlMode: false,
    limit: 200
  };
}

export function restorePanelLayout(this: Value) {
  const __viewContext: Value = this;
    return reportpanelayoutMod.restorePanelLayout.apply(__viewContext, arguments as Value);
  
}

export function translateFormulaGroup(this: Value, itemValue: Value) {
  const __viewContext: Value = this;
    return ({
      "统计聚合": __viewContext.$t("customReport.designerFormulaGroupStat"),
      "逻辑判断": __viewContext.$t("customReport.formulaGroupLogic"),
      "文本处理": __viewContext.$t("customReport.formulaGroupText"),
      "日期时间": __viewContext.$t("customReport.formulaGroupDateTime"),
      "数学计算": __viewContext.$t("customReport.formulaGroupMath"),
      "查找引用": __viewContext.$t("customReport.formulaGroupLookup"),
      "点位取值": __viewContext.$t("customReport.formulaGroupTagValue"),
      "其他": __viewContext.$t("customReport.formulaGroupOther")
    } as Record<string, Value>)[itemValue] || itemValue;
  
}

export function translateFormulaDesc(this: Value, currentFieldValue: Value, fieldValue: Value) {
  const __viewContext: Value = this;
    var value3Value = ({
      SUM: {
        CN: "区间内数值求和",
        US: "Sum of values in range",
        HK: "區間內數值求和"
      },
      AVERAGE: {
        CN: "区间内数值平均值",
        US: "Average of values in range",
        HK: "區間內數值平均值"
      },
      AVG: {
        CN: "同 AVERAGE",
        US: "Same as AVERAGE",
        HK: "同 AVERAGE"
      },
      COUNT: {
        CN: "数值个数（不含文本、空值）",
        US: "Count of numeric cells (excluding text/empty)",
        HK: "數值個數（不含文本、空值）"
      },
      COUNTA: {
        CN: "非空单元格个数",
        US: "Count of non-empty cells",
        HK: "非空單元格個數"
      },
      MAX: {
        CN: "区间内最大值",
        US: "Maximum value in range",
        HK: "區間內最大值"
      },
      MIN: {
        CN: "区间内最小值",
        US: "Minimum value in range",
        HK: "區間內最小值"
      },
      COUNTIF: {
        CN: "按条件计数，条件支持 >、<、=、文本、通配符 *",
        US: "Count by condition, supports >,<,=,text,wildcard *",
        HK: "按條件計數，條件支持 >、<、=、文本、通配符 *"
      },
      COUNTIFS: {
        CN: "多条件计数",
        US: "Count by multiple conditions",
        HK: "多條件計數"
      },
      SUMIF: {
        CN: "按条件对另一区间求和",
        US: "Sum another range by condition",
        HK: "按條件對另一區間求和"
      },
      SUMIFS: {
        CN: "多条件求和",
        US: "Sum by multiple conditions",
        HK: "多條件求和"
      },
      AVERAGEIF: {
        CN: "按条件求平均",
        US: "Average by condition",
        HK: "按條件求平均"
      },
      AVERAGEIFS: {
        CN: "多条件求平均",
        US: "Average by multiple conditions",
        HK: "多條件求平均"
      },
      FIRST: {
        CN: "区间第一个值",
        US: "First value in range",
        HK: "區間第一個值"
      },
      LAST: {
        CN: "区间最后一个值",
        US: "Last value in range",
        HK: "區間最後一個值"
      },
      DELTA: {
        CN: "首末差值（最后一行减第一行）",
        US: "Delta (last row minus first row)",
        HK: "首末差值（最後一行減第一行）"
      },
      IF: {
        CN: "条件成立返回真值，否则返回假值",
        US: "Return true value if condition met, else false value",
        HK: "條件成立返回真值，否則返回假值"
      },
      IFERROR: {
        CN: "值为错误时返回替代值",
        US: "Return fallback value when error",
        HK: "值為錯誤時返回替代值"
      },
      IFNA: {
        CN: "值为 #N/A 时返回替代值",
        US: "Return fallback value when #N/A",
        HK: "值為 #N/A 時返回替代值"
      },
      SWITCH: {
        CN: "多分支匹配，最后可带默认值",
        US: "Multi-branch match, last can be default",
        HK: "多分支匹配，最後可帶默認值"
      },
      AND: {
        CN: "所有条件都成立返回 TRUE",
        US: "TRUE if all conditions met",
        HK: "所有條件都成立返回 TRUE"
      },
      OR: {
        CN: "任一条件成立返回 TRUE",
        US: "TRUE if any condition met",
        HK: "任一條件成立返回 TRUE"
      },
      NOT: {
        CN: "条件取反",
        US: "Negate condition",
        HK: "條件取反"
      },
      TRUE: {
        CN: "逻辑真",
        US: "Logical true",
        HK: "邏輯真"
      },
      FALSE: {
        CN: "逻辑假",
        US: "Logical false",
        HK: "邏輯假"
      },
      ISBLANK: {
        CN: "是否为空",
        US: "Whether cell is blank",
        HK: "是否為空"
      },
      ISERROR: {
        CN: "是否为错误值",
        US: "Whether cell is error",
        HK: "是否為錯誤值"
      },
      ISNUMBER: {
        CN: "是否为数字",
        US: "Whether cell is number",
        HK: "是否為數字"
      },
      ISTEXT: {
        CN: "是否为文本",
        US: "Whether cell is text",
        HK: "是否為文本"
      },
      CONCAT: {
        CN: "多个文本拼接（同 CONCATENATE）",
        US: "Concatenate strings (same as CONCATENATE)",
        HK: "多個文本拼接（同 CONCATENATE）"
      },
      CONCATENATE: {
        CN: "多个文本拼接",
        US: "Concatenate strings",
        HK: "多個文本拼接"
      },
      LEFT: {
        CN: "从左侧截取指定个数文本，默认 1 个",
        US: "Extract left N chars, default 1",
        HK: "從左側截取指定個數文本，默認 1 個"
      },
      RIGHT: {
        CN: "从右侧截取指定个数文本，默认 1 个",
        US: "Extract right N chars, default 1",
        HK: "從右側截取指定個數文本，默認 1 個"
      },
      LEN: {
        CN: "文本长度",
        US: "Text length",
        HK: "文本長度"
      },
      LOWER: {
        CN: "转小写",
        US: "To lowercase",
        HK: "轉小寫"
      },
      UPPER: {
        CN: "转大写",
        US: "To uppercase",
        HK: "轉大寫"
      },
      TRIM: {
        CN: "去除首尾及多余空格",
        US: "Remove leading/trailing/excess spaces",
        HK: "去除首尾及多餘空格"
      },
      TEXT: {
        CN: "按格式转换数字或日期，格式符 yyyy/mm/dd/hh/mm/ss",
        US: "Format number or date, tokens yyyy/mm/dd/hh/mm/ss",
        HK: "按格式轉換數字或日期，格式符 yyyy/mm/dd/hh/mm/ss"
      },
      VALUE: {
        CN: "文本转数字",
        US: "Text to number",
        HK: "文本轉數字"
      },
      NOW: {
        CN: "当前时间",
        US: "Current time",
        HK: "當前時間"
      },
      TODAY: {
        CN: "今天零点",
        US: "Today at midnight",
        HK: "今天零點"
      },
      YEAR: {
        CN: "取年份",
        US: "Extract year",
        HK: "取年份"
      },
      MONTH: {
        CN: "取月份",
        US: "Extract month",
        HK: "取月份"
      },
      DAY: {
        CN: "取日",
        US: "Extract day",
        HK: "取日"
      },
      DATE: {
        CN: "按年月日生成日期",
        US: "Build date from year,month,day",
        HK: "按年月日生成日期"
      },
      ABS: {
        CN: "绝对值",
        US: "Absolute value",
        HK: "絕對值"
      },
      SIGN: {
        CN: "取符号（1/0/-1）",
        US: "Sign of number (1/0/-1)",
        HK: "取符號（1/0/-1）"
      },
      MOD: {
        CN: "取余数",
        US: "Modulo (remainder)",
        HK: "取餘數"
      },
      POWER: {
        CN: "乘方",
        US: "Power",
        HK: "乘方"
      },
      SQRT: {
        CN: "平方根",
        US: "Square root",
        HK: "平方根"
      },
      PI: {
        CN: "圆周率",
        US: "Pi",
        HK: "圓周率"
      },
      INT: {
        CN: "向下取整",
        US: "Round down to integer",
        HK: "向下取整"
      },
      CEILING: {
        CN: "向上取整到指定倍数（同 CEILING.MATH）",
        US: "Round up to multiple (same as CEILING.MATH)",
        HK: "向上取整到指定倍數（同 CEILING.MATH）"
      },
      FLOOR: {
        CN: "向下取整到指定倍数（同 FLOOR.MATH）",
        US: "Round down to multiple (same as FLOOR.MATH)",
        HK: "向下取整到指定倍數（同 FLOOR.MATH）"
      },
      ROUND: {
        CN: "四舍五入到指定小数位",
        US: "Round to decimal places",
        HK: "四捨五入到指定小數位"
      },
      ROUNDDOWN: {
        CN: "向下舍位",
        US: "Round down",
        HK: "向下捨位"
      },
      ROUNDUP: {
        CN: "向上进位",
        US: "Round up",
        HK: "向上進位"
      },
      MATCH: {
        CN: "查找位置，方式 0 精确（支持通配符）、1 小于等于、-1 大于等于",
        US: "Find position, mode 0 exact(wildcard),1 <=,-1 >=",
        HK: "查找位置，方式 0 精確（支持通配符）、1 小於等於、-1 大於等於"
      },
      INDEX: {
        CN: "返回区间中第几行第几列的值",
        US: "Return value at row,column in range",
        HK: "返回區間中第幾行第幾列的值"
      },
      VLOOKUP: {
        CN: "按第一列查找并返回指定列的值，0 为精确匹配",
        US: "Lookup first col, return col N value, 0=exact",
        HK: "按第一列查找並返回指定列的值，0 為精確匹配"
      },
      TAG: {
        CN: "取点位当前值",
        US: "Get tag current value",
        HK: "取點位當前值"
      },
      TAGTIME: {
        CN: "取点位当前值的时间",
        US: "Get tag value timestamp",
        HK: "取點位當前值的時間"
      },
      NA: {
        CN: "返回 #N/A! 错误值",
        US: "Return #N/A! error",
        HK: "返回 #N/A! 錯誤值"
      },
      NULL: {
        CN: "空值",
        US: "Null value",
        HK: "空值"
      }
    } as Record<string, Value>)[currentFieldValue];
    return value3Value && (value3Value[__viewContext.$i18n && __getLocale() ? __getLocale() : "CN"] || value3Value.CN) || fieldValue;
  
}

export function savePanelLayout(this: Value) {
  const __viewContext: Value = this;
    return reportpanelayoutMod.savePanelLayout.apply(__viewContext, arguments as Value);
  
}

export function refreshEditorLayout(this: Value) {
  const __viewContext: Value = this;
    return reportpanelayoutMod.refreshEditorLayout.apply(__viewContext, arguments as Value);
  
}

export function togglePanel(this: Value, entryValue: Value) {
  const __viewContext: Value = this;
    return reportpanelayoutMod.togglePanel.apply(__viewContext, arguments as Value);
  
}

export function startPanelResize(this: Value, dataValue: Value, event: Value) {
  const __viewContext: Value = this;
    return reportpanelayoutMod.startPanelResize.apply(__viewContext, arguments as Value);
  
}

export function resizePanel(this: Value, eventInfo: Value) {
  const __viewContext: Value = this;
    return reportpanelayoutMod.resizePanel.apply(__viewContext, arguments as Value);
  
}

export function stopPanelResize(this: Value) {
  const __viewContext: Value = this;
    return reportpanelayoutMod.stopPanelResize.apply(__viewContext, arguments as Value);
  
}

export function handleDesignerMenu(this: Value, recordItemSecondary: Value) {
  const __viewContext: Value = this;
    var componentInstanceTertiary = __viewContext,
      requestRecord: Record<string, Value> = {
        back: __viewContext.backToList,
        properties: __viewContext.openReportProperties,
        save: __viewContext.save,
        copy: __viewContext.copyTemplate,
        import: __viewContext.openImport,
        export: __viewContext.exportTemplate,
        jsonImport: __viewContext.openJsonImport,
        jsonExport: __viewContext.exportSchemaJson,
        image: __viewContext.openImageImport,
        chart: __viewContext.openChartProperties,
        query: function () {
          componentInstanceTertiary.showDataSourcePanel = true;
        },
        preview: __viewContext.preview,
        publish: __viewContext.publish,
        sources: function () {
          return componentInstanceTertiary.$refs.dataSourceManager.open();
        },
        versions: __viewContext.openVersions,
        runtime: function () {
          return componentInstanceTertiary.$refs.runtimePanel.open(componentInstanceTertiary.report.uuid, componentInstanceTertiary.report.name);
        }
      };
    requestRecord[recordItemSecondary.key] && requestRecord[recordItemSecondary.key]();
  
}

export function initializeDesigner(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceQuaternary = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var currentFieldValueQuinary: Value;
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return currentFieldValueQuinary = ++componentInstanceQuaternary.initializeGeneration, prevValue.prev = 1, componentInstanceQuaternary.clearRefreshTimer(), componentInstanceQuaternary.editor && componentInstanceQuaternary.editor.destroy(), componentInstanceQuaternary.editor = null, componentInstanceQuaternary.editorReady = false, componentInstanceQuaternary.invalidatePreview(), prevValue.next = 9, componentInstanceQuaternary.load(currentFieldValueQuinary);
          case 9:
            if (currentFieldValueQuinary === componentInstanceQuaternary.initializeGeneration) {
              prevValue.next = 11;
              break;
            }
            return prevValue.abrupt("return");
          case 11:
            return prevValue.next = 13, componentInstanceQuaternary.loadDatasets();
          case 13:
            return prevValue.next = 15, componentInstanceQuaternary.loadGroups();
          case 15:
            return prevValue.next = 17, componentInstanceQuaternary.loadSchemes();
          case 17:
            if (currentFieldValueQuinary === componentInstanceQuaternary.initializeGeneration) {
              prevValue.next = 19;
              break;
            }
            return prevValue.abrupt("return");
          case 19:
            return prevValue.next = 21, componentInstanceQuaternary.loadFields();
          case 21:
            if (currentFieldValueQuinary === componentInstanceQuaternary.initializeGeneration) {
              prevValue.next = 23;
              break;
            }
            return prevValue.abrupt("return");
          case 23:
            return prevValue.next = 25, componentInstanceQuaternary.loadPreviewRows();
          case 25:
            if (currentFieldValueQuinary === componentInstanceQuaternary.initializeGeneration) {
              prevValue.next = 27;
              break;
            }
            return prevValue.abrupt("return");
          case 27:
            return prevValue.next = 29, __nextTick();
          case 29:
            return prevValue.next = 31, componentInstanceQuaternary.mountEditor(currentFieldValueQuinary);
          case 31:
            currentFieldValueQuinary === componentInstanceQuaternary.initializeGeneration && componentInstanceQuaternary.scheduleRefresh();
            prevValue.next = 37;
            break;
          case 34:
            prevValue.prev = 34;
            prevValue.t0 = prevValue.catch(1);
            currentFieldValueQuinary === componentInstanceQuaternary.initializeGeneration && __message.error(componentInstanceQuaternary.$t("customReport.designerLoadReportFailed"));
          case 37:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue, null, [[1, 34]]);
    }))();
  
}

export function load(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var currentFieldValueSenary = arguments,
      componentInstanceQuinary = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
      var currentFieldValueSeptenary: Value, currentFieldValueOctonary: Value, currentFieldValueNonary: Value, currentFieldValueDenary: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return currentFieldValueSeptenary = currentFieldValueSenary.length > 0 && void 0 !== currentFieldValueSenary[0] ? currentFieldValueSenary[0] : componentInstanceQuinary.initializeGeneration, loopCursor.next = 3, customReportApi.customReportTemplateSecondary(componentInstanceQuinary.$route.params.uuid);
          case 3:
            if (currentFieldValueOctonary = loopCursor.sent, currentFieldValueSeptenary === componentInstanceQuinary.initializeGeneration) {
              loopCursor.next = 6;
              break;
            }
            return loopCursor.abrupt("return");
          case 6:
            if ((currentFieldValueNonary = currentFieldValueOctonary && currentFieldValueOctonary.data) && Number(currentFieldValueNonary.code) === 0 && currentFieldValueNonary.data) {
              loopCursor.next = 9;
              break;
            }
            throw new Error(currentFieldValueNonary && (currentFieldValueNonary.error || currentFieldValueNonary.msg) || "报表不存在或无权访问");
          case 9:
            componentInstanceQuinary.report = currentFieldValueNonary.data;
            loopCursor.prev = 10;
            componentInstanceQuinary.schema = reportTemplateWorkbook.normalizeReportTemplate("string" == typeof componentInstanceQuinary.report.schema ? JSON.parse(componentInstanceQuinary.report.schema) : componentInstanceQuinary.report.schema || {});
            loopCursor.next = 17;
            break;
          case 14:
            throw loopCursor.prev = 14, loopCursor.t0 = loopCursor.catch(10), new Error("报表模板损坏，请从有效版本恢复");
          case 17:
            componentInstanceQuinary.dataset = componentInstanceQuinary.schema.dataset || "history";
            componentInstanceQuinary.schemeParameterValues = {};
            componentInstanceQuinary.datasetOptions = mergeRecords(mergeRecords({}, handleAction()), componentInstanceQuinary.schema.datasetOptions || {});
            componentInstanceQuinary.datasetOptions.deviceUuids = componentInstanceQuinary.datasetOptions.deviceUuids || componentInstanceQuinary.datasetOptions.deviceUuidsText || [];
            componentInstanceQuinary.datasetOptions.dataUuids = componentInstanceQuinary.datasetOptions.dataUuids || componentInstanceQuinary.datasetOptions.dataUuidsText || [];
            delete componentInstanceQuinary.datasetOptions.deviceUuidsText;
            delete componentInstanceQuinary.datasetOptions.dataUuidsText;
            componentInstanceQuinary.datasetOptions.limit = Number(componentInstanceQuinary.datasetOptions.limit) || 200;
            componentInstanceQuinary.runtimeOptions = mergeRecords({
              autoRefresh: false,
              refreshSeconds: 10
            }, componentInstanceQuinary.schema.runtime || {});
            componentInstanceQuinary.runtimeOptions.refreshSeconds = Math.min(Math.max(Number(componentInstanceQuinary.runtimeOptions.refreshSeconds) || 10, 1), 3600);
            componentInstanceQuinary.images = Array.isArray(componentInstanceQuinary.schema.images) ? componentInstanceQuinary.schema.images.map(function (entryItemNonary?: Value) {
              return mergeRecords({}, entryItemNonary);
            }) : [];
            componentInstanceQuinary.printOptions = mergeRecords(mergeRecords({}, {
              paperSize: "A4",
              orientation: "landscape",
              repeatHeader: true,
              rowsPerPage: 0,
              headerText: "",
              footerText: ""
            }), componentInstanceQuinary.schema.print || {});
            componentInstanceQuinary.printOptions.rowsPerPage = Number(componentInstanceQuinary.printOptions.rowsPerPage) || 0;
            componentInstanceQuinary.charts = Array.isArray(componentInstanceQuinary.schema.charts) ? componentInstanceQuinary.schema.charts.map(function (entryItemDenary?: Value) {
              return mergeRecords({}, entryItemDenary);
            }) : [];
            componentInstanceQuinary.selectedChartId = "";
            componentInstanceQuinary.chartDraft = {
              type: "line",
              title: "趋势图",
              categoryField: "recordTime",
              valueFields: [],
              showLabels: false
            };
            (currentFieldValueDenary = Array.isArray(componentInstanceQuinary.schema.charts) ? componentInstanceQuinary.schema.charts[0] : null) && (componentInstanceQuinary.chartDraft = mergeRecords(mergeRecords({}, componentInstanceQuinary.chartDraft), {}, {
              type: currentFieldValueDenary.type || componentInstanceQuinary.chartDraft.type,
              title: currentFieldValueDenary.title || componentInstanceQuinary.chartDraft.title,
              categoryField: currentFieldValueDenary.categoryField || componentInstanceQuinary.chartDraft.categoryField,
              valueFields: Array.isArray(currentFieldValueDenary.valueFields) ? currentFieldValueDenary.valueFields.slice() : [],
              showLabels: Boolean(currentFieldValueDenary.showLabels)
            }), componentInstanceQuinary.selectedChartId = currentFieldValueDenary.id || "");
            componentInstanceQuinary.parameters = componentInstanceQuinary.normaliseParameters(componentInstanceQuinary.schema.parameters);
            componentInstanceQuinary.conditionRules = componentInstanceQuinary.normaliseConditionRules(componentInstanceQuinary.schema.conditionalRules);
          case 37:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValueSecondary, null, [[10, 14]]);
    }))();
  
}
