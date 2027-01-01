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
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import { getLocale as __getLocale } from "@/locales";

import * as reportDesignerPanelMod from "./ReportDesignerPanel";
import * as reportDesignerAiMod from "./ReportDesignerAi";
import * as reportDesignerDatasetsMod from "./ReportDesignerDatasets";
import * as reportDesignerActionsMod from "./ReportDesignerActions";
export function useReportingCustomReportDesignerLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const computedValue: DynamicValue = dayjs;
  var handleAction: DynamicValue = function () {
      return {
        range: "last24h",
        periodType: "day",
        periodDate: computedValue().format("YYYY-MM-DD"),
        periodOffset: 0,
        shiftName: "day",
        shift: {
          start: "08:00",
          end: "20:00"
        },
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
    },
    itemList: Value[] = [{
      group: "统计聚合",
      items: [{
        name: "SUM",
        syntax: "=SUM(C3:C3)",
        desc: "区间内数值求和"
      }, {
        name: "AVERAGE",
        syntax: "=AVERAGE(C3:C3)",
        desc: "区间内数值平均值"
      }, {
        name: "AVG",
        syntax: "=AVG(C3:C3)",
        desc: "同 AVERAGE"
      }, {
        name: "COUNT",
        syntax: "=COUNT(C3:C3)",
        desc: "数值个数（不含文本、空值）"
      }, {
        name: "COUNTA",
        syntax: "=COUNTA(C3:C3)",
        desc: "非空单元格个数"
      }, {
        name: "MAX",
        syntax: "=MAX(C3:C3)",
        desc: "区间内最大值"
      }, {
        name: "MIN",
        syntax: "=MIN(C3:C3)",
        desc: "区间内最小值"
      }, {
        name: "COUNTIF",
        syntax: "=COUNTIF(C3:C3,\">0\")",
        desc: "按条件计数，条件支持 >、<、=、文本、通配符 *"
      }, {
        name: "COUNTIFS",
        syntax: "=COUNTIFS(C3:C3,\">0\",B3:B3,\"设备A\")",
        desc: "多条件计数"
      }, {
        name: "SUMIF",
        syntax: "=SUMIF(B3:B3,\"设备A\",C3:C3)",
        desc: "按条件对另一区间求和"
      }, {
        name: "SUMIFS",
        syntax: "=SUMIFS(C3:C3,B3:B3,\"设备A\",B3:B3,\"电表\")",
        desc: "多条件求和"
      }, {
        name: "AVERAGEIF",
        syntax: "=AVERAGEIF(B3:B3,\"设备A\",C3:C3)",
        desc: "按条件求平均"
      }, {
        name: "AVERAGEIFS",
        syntax: "=AVERAGEIFS(C3:C3,B3:B3,\"设备A\")",
        desc: "多条件求平均"
      }, {
        name: "FIRST",
        syntax: "=FIRST(C3:C3)",
        desc: "区间第一个值"
      }, {
        name: "LAST",
        syntax: "=LAST(C3:C3)",
        desc: "区间最后一个值"
      }, {
        name: "DELTA",
        syntax: "=DELTA(C3:C3)",
        desc: "首末差值（最后一行减第一行）"
      }]
    }, {
      group: "逻辑判断",
      items: [{
        name: "IF",
        syntax: "=IF(C3>0,C3,0)",
        desc: "条件成立返回真值，否则返回假值"
      }, {
        name: "IFERROR",
        syntax: "=IFERROR(C3,0)",
        desc: "值为错误时返回替代值"
      }, {
        name: "IFNA",
        syntax: "=IFNA(C3,0)",
        desc: "值为 #N/A 时返回替代值"
      }, {
        name: "SWITCH",
        syntax: "=SWITCH(A3,\"a\",1,\"b\",2,0)",
        desc: "多分支匹配，最后可带默认值"
      }, {
        name: "AND",
        syntax: "=AND(C3>0,B3>0)",
        desc: "所有条件都成立返回 TRUE"
      }, {
        name: "OR",
        syntax: "=OR(C3>0,B3>0)",
        desc: "任一条件成立返回 TRUE"
      }, {
        name: "NOT",
        syntax: "=NOT(C3>0)",
        desc: "条件取反"
      }, {
        name: "TRUE",
        syntax: "=TRUE",
        desc: "逻辑真"
      }, {
        name: "FALSE",
        syntax: "=FALSE",
        desc: "逻辑假"
      }, {
        name: "ISBLANK",
        syntax: "=ISBLANK(C3)",
        desc: "是否为空"
      }, {
        name: "ISERROR",
        syntax: "=ISERROR(C3)",
        desc: "是否为错误值"
      }, {
        name: "ISNUMBER",
        syntax: "=ISNUMBER(C3)",
        desc: "是否为数字"
      }, {
        name: "ISTEXT",
        syntax: "=ISTEXT(C3)",
        desc: "是否为文本"
      }]
    }, {
      group: "文本处理",
      items: [{
        name: "CONCAT",
        syntax: "=CONCAT(A3,\"-\",B3)",
        desc: "多个文本拼接（同 CONCATENATE）"
      }, {
        name: "CONCATENATE",
        syntax: "=CONCATENATE(A3,B3)",
        desc: "多个文本拼接"
      }, {
        name: "LEFT",
        syntax: "=LEFT(A3,3)",
        desc: "从左侧截取指定个数文本，默认 1 个"
      }, {
        name: "RIGHT",
        syntax: "=RIGHT(A3,3)",
        desc: "从右侧截取指定个数文本，默认 1 个"
      }, {
        name: "LEN",
        syntax: "=LEN(A3)",
        desc: "文本长度"
      }, {
        name: "LOWER",
        syntax: "=LOWER(A3)",
        desc: "转小写"
      }, {
        name: "UPPER",
        syntax: "=UPPER(A3)",
        desc: "转大写"
      }, {
        name: "TRIM",
        syntax: "=TRIM(A3)",
        desc: "去除首尾及多余空格"
      }, {
        name: "TEXT",
        syntax: "=TEXT({{recordTime}},\"yyyy-mm-dd hh:mm:ss\")",
        desc: "按格式转换数字或日期，格式符 yyyy/mm/dd/hh/mm/ss"
      }, {
        name: "VALUE",
        syntax: "=VALUE(A3)",
        desc: "文本转数字"
      }]
    }, {
      group: "日期时间",
      items: [{
        name: "NOW",
        syntax: "=NOW()",
        desc: "当前时间"
      }, {
        name: "TODAY",
        syntax: "=TODAY()",
        desc: "今天零点"
      }, {
        name: "YEAR",
        syntax: "=YEAR(C3)",
        desc: "取年份"
      }, {
        name: "MONTH",
        syntax: "=MONTH(C3)",
        desc: "取月份"
      }, {
        name: "DAY",
        syntax: "=DAY(C3)",
        desc: "取日"
      }, {
        name: "DATE",
        syntax: "=DATE(2026,1,15)",
        desc: "按年月日生成日期"
      }]
    }, {
      group: "数学计算",
      items: [{
        name: "ABS",
        syntax: "=ABS(C3)",
        desc: "绝对值"
      }, {
        name: "SIGN",
        syntax: "=SIGN(C3)",
        desc: "取符号（1/0/-1）"
      }, {
        name: "MOD",
        syntax: "=MOD(C3,2)",
        desc: "取余数"
      }, {
        name: "POWER",
        syntax: "=POWER(C3,2)",
        desc: "乘方"
      }, {
        name: "SQRT",
        syntax: "=SQRT(C3)",
        desc: "平方根"
      }, {
        name: "PI",
        syntax: "=PI()",
        desc: "圆周率"
      }, {
        name: "INT",
        syntax: "=INT(C3)",
        desc: "向下取整"
      }, {
        name: "CEILING",
        syntax: "=CEILING(C3,0.5)",
        desc: "向上取整到指定倍数（同 CEILING.MATH）"
      }, {
        name: "FLOOR",
        syntax: "=FLOOR(C3,0.5)",
        desc: "向下取整到指定倍数（同 FLOOR.MATH）"
      }, {
        name: "ROUND",
        syntax: "=ROUND(C3,2)",
        desc: "四舍五入到指定小数位"
      }, {
        name: "ROUNDDOWN",
        syntax: "=ROUNDDOWN(C3,2)",
        desc: "向下舍位"
      }, {
        name: "ROUNDUP",
        syntax: "=ROUNDUP(C3,2)",
        desc: "向上进位"
      }]
    }, {
      group: "查找引用",
      items: [{
        name: "MATCH",
        syntax: "=MATCH(\"设备A\",B3:B3,0)",
        desc: "查找位置，方式 0 精确（支持通配符）、1 小于等于、-1 大于等于"
      }, {
        name: "INDEX",
        syntax: "=INDEX(C3:C3,1,1)",
        desc: "返回区间中第几行第几列的值"
      }, {
        name: "VLOOKUP",
        syntax: "=VLOOKUP(\"设备A\",B3:C3,2,0)",
        desc: "按第一列查找并返回指定列的值，0 为精确匹配"
      }]
    }, {
      group: "点位取值",
      items: [{
        name: "TAG",
        syntax: "=TAG(\"点位UUID\")",
        desc: "取点位当前值"
      }, {
        name: "TAGTIME",
        syntax: "=TAGTIME(\"点位UUID\")",
        desc: "取点位当前值的时间"
      }]
    }, {
      group: "其他",
      items: [{
        name: "NA",
        syntax: "=NA()",
        desc: "返回 #N/A! 错误值"
      }, {
        name: "NULL",
        syntax: "=NULL",
        desc: "空值"
      }]
    }];
  const ReportQueryControls: DynamicValue = ReportQueryControlsComponent;
  const CustomReportExternalControls: DynamicValue = CustomReportExternalControlsComponent;
  const CustomReportDataSourceManager: DynamicValue = CustomReportDataSourceManagerComponent;
  const CustomReportRuntimePanel: DynamicValue = IndexComponent;
  const __route: DynamicValue = __useRoute();
  const __router: DynamicValue = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = __createPiniaCompat();
  const __form_ref_form: DynamicValue = __ref(null);
  const form: DynamicValue = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const __ref_designerBody: DynamicValue = __ref(null);
  const __ref_univerContainer: DynamicValue = __ref(null);
  const __ref_chartOverlayContainer: DynamicValue = __ref(null);
  const __ref_properties: DynamicValue = __ref(null);
  const __ref_importInput: DynamicValue = __ref(null);
  const __ref_jsonInput: DynamicValue = __ref(null);
  const __ref_imageInput: DynamicValue = __ref(null);
  const __ref_dataSourceManager: DynamicValue = __ref(null);
  const __ref_runtimePanel: DynamicValue = __ref(null);
  const __ref_aiImageInput: DynamicValue = __ref(null);
  const report: DynamicValue = __ref<Value>(undefined);
  const schema: DynamicValue = __ref<Value>(undefined);
  const fields: DynamicValue = __ref<Value>(undefined);
  const fieldSearch: DynamicValue = __ref<Value>(undefined);
  const fieldsLoading: DynamicValue = __ref<Value>(undefined);
  const datasets: DynamicValue = __ref<Value>(undefined);
  const groups: DynamicValue = __ref<Value>(undefined);
  const datasetsLoading: DynamicValue = __ref<Value>(undefined);
  const schemesLoading: DynamicValue = __ref<Value>(undefined);
  const schemes: DynamicValue = __ref<Value>(undefined);
  const selectedSchemeUuid: DynamicValue = __ref<Value>(undefined);
  const schemeSaveVisible: DynamicValue = __ref<Value>(undefined);
  const schemeName: DynamicValue = __ref<Value>(undefined);
  const schemeSaving: DynamicValue = __ref<Value>(undefined);
  const previewLoading: DynamicValue = __ref<Value>(undefined);
  const previewQueryGeneration: DynamicValue = __ref<Value>(undefined);
  const fieldsGeneration: DynamicValue = __ref<Value>(undefined);
  const previewComplete: DynamicValue = __ref<Value>(undefined);
  const previewAggregated: DynamicValue = __ref<Value>(undefined);
  const previewSourceRows: DynamicValue = __ref<Value>(undefined);
  const previewError: DynamicValue = __ref<Value>(undefined);
  const refreshTimer: DynamicValue = __ref<Value>(undefined);
  const initializeGeneration: DynamicValue = __ref<Value>(undefined);
  const rawPreviewRows: DynamicValue = __ref<Value>(undefined);
  const previewRows: DynamicValue = __ref<Value>(undefined);
  const saving: DynamicValue = __ref<Value>(undefined);
  const publishing: DynamicValue = __ref<Value>(undefined);
  const editorReady: DynamicValue = __ref<Value>(undefined);
  const editor: DynamicValue = __ref<Value>(undefined);
  const charts: DynamicValue = __ref<Value>(undefined);
  const selectedChartId: DynamicValue = __ref<Value>(undefined);
  const formulaDraft: DynamicValue = __ref<Value>(undefined);
  const printOptions: DynamicValue = __ref<Value>(undefined);
  const versionsVisible: DynamicValue = __ref<Value>(undefined);
  const versionsLoading: DynamicValue = __ref<Value>(undefined);
  const versions: DynamicValue = __ref<Value>(undefined);
  const dataset: DynamicValue = __ref<Value>(undefined);
  const datasetOptions: DynamicValue = __ref<Value>(undefined);
  const chartDraft: DynamicValue = __ref<Value>(undefined);
  const showDataSourcePanel: DynamicValue = __ref<Value>(undefined);
  const propertyTab: DynamicValue = __ref<Value>(undefined);
  const leftPanelWidth: DynamicValue = __ref<Value>(undefined);
  const rightPanelWidth: DynamicValue = __ref<Value>(undefined);
  const leftPanelCollapsed: DynamicValue = __ref<Value>(undefined);
  const rightPanelCollapsed: DynamicValue = __ref<Value>(undefined);
  const resizingPanel: DynamicValue = __ref<Value>(undefined);
  const runtimeOptions: DynamicValue = __ref<Value>(undefined);
  const images: DynamicValue = __ref<Value>(undefined);
  const parameters: DynamicValue = __ref<Value>(undefined);
  const conditionRules: DynamicValue = __ref<Value>(undefined);
  const schemeParameterValues: DynamicValue = __ref<Value>(undefined);
  const aiPromptVisible: DynamicValue = __ref<Value>(undefined);
  const aiPrompt: DynamicValue = __ref<Value>(undefined);
  const aiLoading: DynamicValue = __ref<Value>(undefined);
  const aiError: DynamicValue = __ref<Value>(undefined);
  const aiPlan: DynamicValue = __ref<Value>(undefined);
  const aiApplied: DynamicValue = __ref<Value>(undefined);
  const aiPendingImages: DynamicValue = __ref<Value>(undefined);
  const maxImages: DynamicValue = __ref<Value>(undefined);
  const maxImageBytes: DynamicValue = __ref<Value>(undefined);
  const detailRowNumber: DynamicValue = __computed(function () {
    return (Number(__state.schema && __state.schema.bindings && __state.schema.bindings.detailRow) || 2) + 1;
  });
  const aiContextText: DynamicValue = __computed(function () {
    var selectedValue: DynamicValue = Array.isArray(__state.fields) ? __state.fields : [];
    if (!selectedValue.length) return __state.$t("customReport.designerAiContextEmpty");
    var joinedText: DynamicValue = selectedValue.slice(0, 6).map(function (entryItem?: Value) {
        return entryItem.label || entryItem.name;
      }).join("、"),
      endpointMap: DynamicValue = selectedValue.length > 6 ? __state.$t("customReport.designerAiContextMore", {
        count: selectedValue.length - 6
      }) : "";
    return __state.$t("customReport.designerAiContextValue", {
      count: selectedValue.length,
      fields: joinedText + endpointMap
    });
  });
  const aiPlanCellCount: DynamicValue = __computed(function () {
    if (!__state.aiPlan) return 0;
    if (Array.isArray(__state.aiPlan.cells)) return __state.aiPlan.cells.length;
    if ("rows" === __state.aiPlan.layout) return (__state.aiPlan.columns || []).length;
    if ("panel" === __state.aiPlan.layout) return (__state.aiPlan.cards || []).length;
    if ("matrix" === __state.aiPlan.layout) {
      var normalizeReportBindingLayoutValue: DynamicValue = reportBindingUtils.normalizeReportBindingLayout(__state.aiPlan);
      return (normalizeReportBindingLayoutValue.rowFields || []).length + (normalizeReportBindingLayoutValue.buckets || []).length;
    }
    return 0;
  });
  const aiPlanLayoutText: DynamicValue = __computed(function () {
    var selectedValue: DynamicValue = __state.aiPlan && __state.aiPlan.layout;
    if (!selectedValue) return "";
    var normalizedText: DynamicValue = String(__state.$i18n && __getLocale() || "CN").toUpperCase(),
      computedValue: DynamicValue = normalizedText.indexOf("CN") === 0,
      selectedValue2: DynamicValue = normalizedText.indexOf("TW") >= 0 || normalizedText.indexOf("HANT") >= 0;
    return ({
      rows: selectedValue2 ? "時間縱向明細" : computedValue ? "时间纵向明细" : "Row detail",
      matrix: selectedValue2 ? "橫向時間矩陣" : computedValue ? "横向时间矩阵" : "Time matrix",
      panel: selectedValue2 ? "單值看板" : computedValue ? "单值看板" : "Value panel"
    } as Record<string, Value>)[selectedValue] || selectedValue;
  });
  const aiPlanChartCount: DynamicValue = __computed(function () {
    return __state.aiPlan && Array.isArray(__state.aiPlan.charts) ? __state.aiPlan.charts.length : 0;
  });
  const aiPlanRuleCount: DynamicValue = __computed(function () {
    return __state.aiPlan && Array.isArray(__state.aiPlan.conditionalRules) ? __state.aiPlan.conditionalRules.length : 0;
  });
  const aiPlanParamCount: DynamicValue = __computed(function () {
    return __state.aiPlan && Array.isArray(__state.aiPlan.parameters) ? __state.aiPlan.parameters.length : 0;
  });
  const aiPlanJson: DynamicValue = __computed(function () {
    if (!__state.aiPlan) return "";
    try {
      return JSON.stringify(__state.aiPlan, null, 2);
    } catch (localValue: Value) {
      return "";
    }
  });
  const formulaCatalogGroups: DynamicValue = __computed(function () {
    var itemRecord: Record<string, Value> = {
      "统计聚合": __state.$t("customReport.designerFormulaGroupStat"),
      "逻辑判断": __state.$t("customReport.formulaGroupLogic"),
      "文本处理": __state.$t("customReport.formulaGroupText"),
      "日期时间": __state.$t("customReport.formulaGroupDateTime"),
      "数学计算": __state.$t("customReport.formulaGroupMath"),
      "查找引用": __state.$t("customReport.formulaGroupLookup"),
      "点位取值": __state.$t("customReport.formulaGroupTagValue"),
      "其他": __state.$t("customReport.formulaGroupOther")
    };
    return itemList.map(function (entryItem?: DynamicValue) {
      return mergeRecords(mergeRecords({}, entryItem), {}, {
        group: itemRecord[entryItem.group] || entryItem.group
      });
    });
  });
  const catalogTextMap: DynamicValue = __computed(function () {
    var resultRecord: Value = {};
    return itemList.forEach(function (entryItem?: DynamicValue) {
      return entryItem.items.forEach(function (entryItem?: DynamicValue) {
        resultRecord[entryItem.syntax] = "".concat(entryItem.name, " ").concat(entryItem.desc, " ").concat(entryItem.syntax).toLowerCase();
      });
    }), resultRecord;
  });
  const selectedFormulaDoc: DynamicValue = __computed(function () {
    for (var componentInstance: DynamicValue = __state, numericValue: DynamicValue = 0, fieldValue: DynamicValue = itemList; numericValue < fieldValue.length; numericValue++) {
      var numericValueValue: DynamicValue = fieldValue[numericValue],
        findValue: DynamicValue = numericValueValue.items.find(function (entryItem?: DynamicValue) {
          return entryItem.syntax === componentInstance.formulaDraft;
        });
      if (findValue) return mergeRecords(mergeRecords({}, findValue), {}, {
        group: __state.translateFormulaGroup(numericValueValue.group),
        desc: __state.translateFormulaDesc(findValue.name, findValue.desc)
      });
    }
    return null;
  });
  const selectedFormulaSyntax: DynamicValue = __computed(function () {
    return __state.selectedFormulaDoc ? __state.adaptFormulaRows(__state.selectedFormulaDoc.syntax) : "";
  });
  const filteredFields: DynamicValue = __computed(function () {
    var normalizedText: DynamicValue = __state.fieldSearch.trim().toLowerCase();
    return normalizedText ? __state.fields.filter(function (entryItem?: DynamicValue) {
      return "".concat(entryItem.label || "", " ").concat(entryItem.name || "").toLowerCase().includes(normalizedText);
    }) : __state.fields;
  });
  const numericFields: DynamicValue = __computed(function () {
    return __state.fields.filter(function (entryItem?: DynamicValue) {
      return ["number", "numeric", "integer", "float"].includes(String(entryItem.type).toLowerCase());
    });
  });
  const datasetLabel: DynamicValue = __computed(function () {
    var componentInstance: DynamicValue = __state,
      findValue: DynamicValue = __state.datasets.find(function (entryItem?: DynamicValue) {
        return entryItem.name === componentInstance.dataset;
      });
    return findValue ? findValue.label || findValue.name : __state.dataset;
  });
  const isExternalDataset: DynamicValue = __computed(function () {
    return String(__state.dataset || "").startsWith("external:");
  });
  const periodLabel: DynamicValue = __computed(function () {
    var shiftRecord: Record<string, Value> = {
      shift: __state.$t("customReport.periodShift"),
      day: __state.$t("customReport.periodDay"),
      week: __state.$t("customReport.periodWeek"),
      month: __state.$t("customReport.periodMonth"),
      quarter: __state.$t("customReport.periodQuarter"),
      year: __state.$t("customReport.periodYear"),
      custom: __state.$t("customReport.periodCustom")
    };
    return "realtime" === __state.dataset ? __state.$t("customReport.periodRealtime") : shiftRecord[__state.datasetOptions.periodType] || __state.$t("customReport.periodLast24h");
  });
  const versionColumns: DynamicValue = __computed(function () {
    return [{
      title: __state.$t("customReport.versionLabel"),
      dataIndex: "version",
      key: "version",
      width: 90
    }, {
      title: __state.$t("customReport.publishedAt"),
      dataIndex: "publishedAt",
      key: "publishedAt",
      scopedSlots: {
        customRender: "publishedAt"
      }
    }, {
      title: __state.$t("customReport.publishedBy"),
      dataIndex: "publishedByName",
      key: "publishedByName"
    }, {
      title: __state.$t("customReport.versionAction"),
      key: "action",
      scopedSlots: {
        customRender: "versionActions"
      },
      width: 130
    }];
  });
  const designerPaneStyle: DynamicValue = __computed(function () {
    return {
      "--report-left-pane": __state.leftPanelCollapsed ? "0px" : "".concat(__state.leftPanelWidth, "px"),
      "--report-right-pane": __state.rightPanelCollapsed ? "0px" : "".concat(__state.rightPanelWidth, "px")
    };
  });
    function restorePanelLayout() {
    return reportDesignerPanelMod.restorePanelLayout.apply(__state, arguments as Value);
  }
    function translateFormulaGroup(itemValue: Value) {
    return reportDesignerPanelMod.translateFormulaGroup.apply(__state, arguments as Value);
  }
    function translateFormulaDesc(fieldValue2?: DynamicValue, fieldValue?: Value) {
    return reportDesignerPanelMod.translateFormulaDesc.apply(__state, arguments as Value);
  }
    function savePanelLayout() {
    return reportDesignerPanelMod.savePanelLayout.apply(__state, arguments as Value);
  }
    function refreshEditorLayout() {
    return reportDesignerPanelMod.refreshEditorLayout.apply(__state, arguments as Value);
  }
    function togglePanel(entryValue: Value) {
    return reportDesignerPanelMod.togglePanel.apply(__state, arguments as Value);
  }
    function startPanelResize(dataValue: Value, event: Value) {
    return reportDesignerPanelMod.startPanelResize.apply(__state, arguments as Value);
  }
    function resizePanel(eventInfo: Value) {
    return reportDesignerPanelMod.resizePanel.apply(__state, arguments as Value);
  }
    function stopPanelResize() {
    return reportDesignerPanelMod.stopPanelResize.apply(__state, arguments as Value);
  }
    function handleDesignerMenu(recordItem?: DynamicValue) {
    return reportDesignerPanelMod.handleDesignerMenu.apply(__state, arguments as Value);
  }
    function initializeDesigner() {
    return reportDesignerPanelMod.initializeDesigner.apply(__state, arguments as Value);
  }
    function load() {
    return reportDesignerPanelMod.load.apply(__state, arguments as Value);
  }
    function normaliseParameters(filterValue: Value) {
    return reportDesignerActionsMod.normaliseParameters.apply(__state, arguments as Value);
  }
    function serialiseParameters() {
    return reportDesignerActionsMod.serialiseParameters.apply(__state, arguments as Value);
  }
    function normaliseConditionRules(optionValue: Value) {
    return reportDesignerActionsMod.normaliseConditionRules.apply(__state, arguments as Value);
  }
    function serialiseConditionRules() {
    return reportDesignerActionsMod.serialiseConditionRules.apply(__state, arguments as Value);
  }
    function addConditionRule() {
    return reportDesignerActionsMod.addConditionRule.apply(__state, arguments as Value);
  }
    function removeConditionRule(inputValue: Value) {
    return reportDesignerActionsMod.removeConditionRule.apply(__state, arguments as Value);
  }
    function addParameter() {
    return reportDesignerActionsMod.addParameter.apply(__state, arguments as Value);
  }
    function removeParameter(resultValue: Value) {
    return reportDesignerActionsMod.removeParameter.apply(__state, arguments as Value);
  }
    function openAiPrompt() {
    return reportDesignerAiMod.openAiPrompt.apply(__state, arguments as Value);
  }
    function onAiPromptEnter(eventPayload: Value) {
    return reportDesignerAiMod.onAiPromptEnter.apply(__state, arguments as Value);
  }
    function onAiPaste(eventData: Value) {
    return reportDesignerAiMod.onAiPaste.apply(__state, arguments as Value);
  }
    function aiPickImage() {
    return reportDesignerAiMod.aiPickImage.apply(__state, arguments as Value);
  }
    function onAiImagePicked(eventObject: Value) {
    return reportDesignerAiMod.onAiImagePicked.apply(__state, arguments as Value);
  }
    function addAiImageFile(recordData: Value) {
    return reportDesignerAiMod.addAiImageFile.apply(__state, arguments as Value);
  }
    function removeAiImage(cellValue: Value) {
    return reportDesignerAiMod.removeAiImage.apply(__state, arguments as Value);
  }
    function buildAiContext() {
    return reportDesignerAiMod.buildAiContext.apply(__state, arguments as Value);
  }
    function generateAiReport() {
    return reportDesignerAiMod.generateAiReport.apply(__state, arguments as Value);
  }
    function parseAiPlan(rowValue: Value) {
    return reportDesignerAiMod.parseAiPlan.apply(__state, arguments as Value);
  }
    function applyAiReport() {
    return reportDesignerAiMod.applyAiReport.apply(__state, arguments as Value);
  }
    function loadFields() {
    return reportDesignerDatasetsMod.loadFields.apply(__state, arguments as Value);
  }
    function loadDatasets() {
    return reportDesignerDatasetsMod.loadDatasets.apply(__state, arguments as Value);
  }
    function loadGroups() {
    return reportDesignerDatasetsMod.loadGroups.apply(__state, arguments as Value);
  }
    function loadSchemes() {
    return reportDesignerDatasetsMod.loadSchemes.apply(__state, arguments as Value);
  }
    function applyScheme(payloadValue: Value) {
    return reportDesignerDatasetsMod.applyScheme.apply(__state, arguments as Value);
  }
    function openSchemeSave() {
    return reportDesignerDatasetsMod.openSchemeSave.apply(__state, arguments as Value);
  }
    function saveScheme() {
    return reportDesignerDatasetsMod.saveScheme.apply(__state, arguments as Value);
  }
    function removeScheme() {
    return reportDesignerDatasetsMod.removeScheme.apply(__state, arguments as Value);
  }
    function onDataSourcesChanged() {
    return reportDesignerDatasetsMod.onDataSourcesChanged.apply(__state, arguments as Value);
  }
    function pruneConditionRules() {
    return reportDesignerDatasetsMod.pruneConditionRules.apply(__state, arguments as Value);
  }
    function applyExternalFields(fieldValue?: DynamicValue) {
    return reportDesignerDatasetsMod.applyExternalFields.apply(__state, arguments as Value);
  }
    function mountEditor() {
    return reportDesignerDatasetsMod.mountEditor.apply(__state, arguments as Value);
  }
    function changeDataset() {
    return reportDesignerDatasetsMod.changeDataset.apply(__state, arguments as Value);
  }
    function loadPreviewRows() {
    return reportDesignerDatasetsMod.loadPreviewRows.apply(__state, arguments as Value);
  }
    function runDatasetQuery() {
    return reportDesignerDatasetsMod.runDatasetQuery.apply(__state, arguments as Value);
  }
    function updatePreviewTransform() {
    return reportDesignerDatasetsMod.updatePreviewTransform.apply(__state, arguments as Value);
  }
    function invalidatePreview() {
    return reportDesignerDatasetsMod.invalidatePreview.apply(__state, arguments as Value);
  }
    function insertField(fieldValue?: DynamicValue) {
    return reportDesignerDatasetsMod.insertField.apply(__state, arguments as Value);
  }
    function insertFormula() {
    return reportDesignerDatasetsMod.insertFormula.apply(__state, arguments as Value);
  }
    function adaptFormulaRows(fieldValue?: DynamicValue) {
    return reportDesignerDatasetsMod.adaptFormulaRows.apply(__state, arguments as Value);
  }
    function filterCatalogOption(fieldValue?: DynamicValue, componentOptionsValue?: Value) {
    return reportDesignerDatasetsMod.filterCatalogOption.apply(__state, arguments as Value);
  }
    function freezeRows() {
    return reportDesignerDatasetsMod.freezeRows.apply(__state, arguments as Value);
  }
    function freezeColumns() {
    return reportDesignerDatasetsMod.freezeColumns.apply(__state, arguments as Value);
  }
    function cancelFreeze() {
    return reportDesignerDatasetsMod.cancelFreeze.apply(__state, arguments as Value);
  }
    function insertChart() {
    return reportDesignerDatasetsMod.insertChart.apply(__state, arguments as Value);
  }
    function openChartProperties() {
    return reportDesignerDatasetsMod.openChartProperties.apply(__state, arguments as Value);
  }
    function openReportProperties() {
    return reportDesignerDatasetsMod.openReportProperties.apply(__state, arguments as Value);
  }
    function selectChart(recordItem: Value) {
    return reportDesignerDatasetsMod.selectChart.apply(__state, arguments as Value);
  }
    function selectChartFromPanel(recordInfo: Value) {
    return reportDesignerDatasetsMod.selectChartFromPanel.apply(__state, arguments as Value);
  }
    function clearChartSelection() {
    return reportDesignerDatasetsMod.clearChartSelection.apply(__state, arguments as Value);
  }
    function save() {
    return reportDesignerActionsMod.save.apply(__state, arguments as Value);
  }
    function publish() {
    return reportDesignerActionsMod.publish.apply(__state, arguments as Value);
  }
    function openVersions() {
    return reportDesignerActionsMod.openVersions.apply(__state, arguments as Value);
  }
    function restoreVersion(recordEntry: Value) {
    return reportDesignerActionsMod.restoreVersion.apply(__state, arguments as Value);
  }
    function formatDate(fieldValue?: DynamicValue) {
    return reportDesignerActionsMod.formatDate.apply(__state, arguments as Value);
  }
    function backToList() {
    return reportDesignerActionsMod.backToList.apply(__state, arguments as Value);
  }
    function copyTemplate() {
    return reportDesignerActionsMod.copyTemplate.apply(__state, arguments as Value);
  }
    function openImport() {
    return reportDesignerActionsMod.openImport.apply(__state, arguments as Value);
  }
    function importTemplate(eventTarget: Value) {
    return reportDesignerActionsMod.importTemplate.apply(__state, arguments as Value);
  }
    function exportTemplate() {
    return reportDesignerActionsMod.exportTemplate.apply(__state, arguments as Value);
  }
    function openJsonImport() {
    return reportDesignerActionsMod.openJsonImport.apply(__state, arguments as Value);
  }
    function exportSchemaJson() {
    return reportDesignerActionsMod.exportSchemaJson.apply(__state, arguments as Value);
  }
    function importSchemaJson(nodeEvent: Value) {
    return reportDesignerActionsMod.importSchemaJson.apply(__state, arguments as Value);
  }
    function openImageImport() {
    return reportDesignerAiMod.openImageImport.apply(__state, arguments as Value);
  }
    function insertImageFile(event?: DynamicValue) {
    return reportDesignerAiMod.insertImageFile.apply(__state, arguments as Value);
  }
    function scheduleRefresh() {
    return reportDesignerActionsMod.scheduleRefresh.apply(__state, arguments as Value);
  }
    function clearRefreshTimer() {
    return reportDesignerActionsMod.clearRefreshTimer.apply(__state, arguments as Value);
  }
  function preview() {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueEntry: DynamicValue, fieldValueRecord: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, componentInstance.save();
          case 2:
            loopCursor.sent && (fieldValueEntry = {
              path: "/CustomReportPreview/".concat(componentInstance.report.uuid)
            }, (fieldValueRecord = window.open("about:blank", "_blank")) && (fieldValueRecord.opener = null), fieldValueRecord && !fieldValueRecord.closed ? fieldValueRecord.location.replace(componentInstance.$router.resolve(fieldValueEntry).href) : componentInstance.$router.push(fieldValueEntry));
          case 4:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
    get report() {return report.value;},
    set report(v: Value) {report.value = v;},
    get schema() {return schema.value;},
    set schema(v: Value) {schema.value = v;},
    get fields() {return fields.value;},
    set fields(v: Value) {fields.value = v;},
    get fieldSearch() {return fieldSearch.value;},
    set fieldSearch(v: Value) {fieldSearch.value = v;},
    get fieldsLoading() {return fieldsLoading.value;},
    set fieldsLoading(v: Value) {fieldsLoading.value = v;},
    get datasets() {return datasets.value;},
    set datasets(v: Value) {datasets.value = v;},
    get groups() {return groups.value;},
    set groups(v: Value) {groups.value = v;},
    get datasetsLoading() {return datasetsLoading.value;},
    set datasetsLoading(v: Value) {datasetsLoading.value = v;},
    get schemesLoading() {return schemesLoading.value;},
    set schemesLoading(v: Value) {schemesLoading.value = v;},
    get schemes() {return schemes.value;},
    set schemes(v: Value) {schemes.value = v;},
    get selectedSchemeUuid() {return selectedSchemeUuid.value;},
    set selectedSchemeUuid(v: Value) {selectedSchemeUuid.value = v;},
    get schemeSaveVisible() {return schemeSaveVisible.value;},
    set schemeSaveVisible(v: Value) {schemeSaveVisible.value = v;},
    get schemeName() {return schemeName.value;},
    set schemeName(v: Value) {schemeName.value = v;},
    get schemeSaving() {return schemeSaving.value;},
    set schemeSaving(v: Value) {schemeSaving.value = v;},
    get previewLoading() {return previewLoading.value;},
    set previewLoading(v: Value) {previewLoading.value = v;},
    get previewQueryGeneration() {return previewQueryGeneration.value;},
    set previewQueryGeneration(v: Value) {previewQueryGeneration.value = v;},
    get fieldsGeneration() {return fieldsGeneration.value;},
    set fieldsGeneration(v: Value) {fieldsGeneration.value = v;},
    get previewComplete() {return previewComplete.value;},
    set previewComplete(v: Value) {previewComplete.value = v;},
    get previewAggregated() {return previewAggregated.value;},
    set previewAggregated(v: Value) {previewAggregated.value = v;},
    get previewSourceRows() {return previewSourceRows.value;},
    set previewSourceRows(v: Value) {previewSourceRows.value = v;},
    get previewError() {return previewError.value;},
    set previewError(v: Value) {previewError.value = v;},
    get refreshTimer() {return refreshTimer.value;},
    set refreshTimer(v: Value) {refreshTimer.value = v;},
    get initializeGeneration() {return initializeGeneration.value;},
    set initializeGeneration(v: Value) {initializeGeneration.value = v;},
    get rawPreviewRows() {return rawPreviewRows.value;},
    set rawPreviewRows(v: Value) {rawPreviewRows.value = v;},
    get previewRows() {return previewRows.value;},
    set previewRows(v: Value) {previewRows.value = v;},
    get saving() {return saving.value;},
    set saving(v: Value) {saving.value = v;},
    get publishing() {return publishing.value;},
    set publishing(v: Value) {publishing.value = v;},
    get editorReady() {return editorReady.value;},
    set editorReady(v: Value) {editorReady.value = v;},
    get editor() {return editor.value;},
    set editor(v: Value) {editor.value = v;},
    get charts() {return charts.value;},
    set charts(v: Value) {charts.value = v;},
    get selectedChartId() {return selectedChartId.value;},
    set selectedChartId(v: Value) {selectedChartId.value = v;},
    get formulaDraft() {return formulaDraft.value;},
    set formulaDraft(v: Value) {formulaDraft.value = v;},
    get printOptions() {return printOptions.value;},
    set printOptions(v: Value) {printOptions.value = v;},
    get versionsVisible() {return versionsVisible.value;},
    set versionsVisible(v: Value) {versionsVisible.value = v;},
    get versionsLoading() {return versionsLoading.value;},
    set versionsLoading(v: Value) {versionsLoading.value = v;},
    get versions() {return versions.value;},
    set versions(v: Value) {versions.value = v;},
    get dataset() {return dataset.value;},
    set dataset(v: Value) {dataset.value = v;},
    get datasetOptions() {return datasetOptions.value;},
    set datasetOptions(v: Value) {datasetOptions.value = v;},
    get chartDraft() {return chartDraft.value;},
    set chartDraft(v: Value) {chartDraft.value = v;},
    get showDataSourcePanel() {return showDataSourcePanel.value;},
    set showDataSourcePanel(v: Value) {showDataSourcePanel.value = v;},
    get propertyTab() {return propertyTab.value;},
    set propertyTab(v: Value) {propertyTab.value = v;},
    get leftPanelWidth() {return leftPanelWidth.value;},
    set leftPanelWidth(v: Value) {leftPanelWidth.value = v;},
    get rightPanelWidth() {return rightPanelWidth.value;},
    set rightPanelWidth(v: Value) {rightPanelWidth.value = v;},
    get leftPanelCollapsed() {return leftPanelCollapsed.value;},
    set leftPanelCollapsed(v: Value) {leftPanelCollapsed.value = v;},
    get rightPanelCollapsed() {return rightPanelCollapsed.value;},
    set rightPanelCollapsed(v: Value) {rightPanelCollapsed.value = v;},
    get resizingPanel() {return resizingPanel.value;},
    set resizingPanel(v: Value) {resizingPanel.value = v;},
    get runtimeOptions() {return runtimeOptions.value;},
    set runtimeOptions(v: Value) {runtimeOptions.value = v;},
    get images() {return images.value;},
    set images(v: Value) {images.value = v;},
    get parameters() {return parameters.value;},
    set parameters(v: Value) {parameters.value = v;},
    get conditionRules() {return conditionRules.value;},
    set conditionRules(v: Value) {conditionRules.value = v;},
    get schemeParameterValues() {return schemeParameterValues.value;},
    set schemeParameterValues(v: Value) {schemeParameterValues.value = v;},
    get aiPromptVisible() {return aiPromptVisible.value;},
    set aiPromptVisible(v: Value) {aiPromptVisible.value = v;},
    get aiPrompt() {return aiPrompt.value;},
    set aiPrompt(v: Value) {aiPrompt.value = v;},
    get aiLoading() {return aiLoading.value;},
    set aiLoading(v: Value) {aiLoading.value = v;},
    get aiError() {return aiError.value;},
    set aiError(v: Value) {aiError.value = v;},
    get aiPlan() {return aiPlan.value;},
    set aiPlan(v: Value) {aiPlan.value = v;},
    get aiApplied() {return aiApplied.value;},
    set aiApplied(v: Value) {aiApplied.value = v;},
    get aiPendingImages() {return aiPendingImages.value;},
    set aiPendingImages(v: Value) {aiPendingImages.value = v;},
    get maxImages() {return maxImages.value;},
    set maxImages(v: Value) {maxImages.value = v;},
    get maxImageBytes() {return maxImageBytes.value;},
    set maxImageBytes(v: Value) {maxImageBytes.value = v;},
    get form() {return form;},
    get detailRowNumber() {return detailRowNumber.value;},
    get aiContextText() {return aiContextText.value;},
    get aiPlanCellCount() {return aiPlanCellCount.value;},
    get aiPlanLayoutText() {return aiPlanLayoutText.value;},
    get aiPlanChartCount() {return aiPlanChartCount.value;},
    get aiPlanRuleCount() {return aiPlanRuleCount.value;},
    get aiPlanParamCount() {return aiPlanParamCount.value;},
    get aiPlanJson() {return aiPlanJson.value;},
    get formulaCatalogGroups() {return formulaCatalogGroups.value;},
    get catalogTextMap() {return catalogTextMap.value;},
    get selectedFormulaDoc() {return selectedFormulaDoc.value;},
    get selectedFormulaSyntax() {return selectedFormulaSyntax.value;},
    get filteredFields() {return filteredFields.value;},
    get numericFields() {return numericFields.value;},
    get datasetLabel() {return datasetLabel.value;},
    get isExternalDataset() {return isExternalDataset.value;},
    get periodLabel() {return periodLabel.value;},
    get versionColumns() {return versionColumns.value;},
    get designerPaneStyle() {return designerPaneStyle.value;},
    restorePanelLayout: restorePanelLayout,
    translateFormulaGroup: translateFormulaGroup,
    translateFormulaDesc: translateFormulaDesc,
    savePanelLayout: savePanelLayout,
    refreshEditorLayout: refreshEditorLayout,
    togglePanel: togglePanel,
    startPanelResize: startPanelResize,
    resizePanel: resizePanel,
    stopPanelResize: stopPanelResize,
    handleDesignerMenu: handleDesignerMenu,
    initializeDesigner: initializeDesigner,
    load: load,
    normaliseParameters: normaliseParameters,
    serialiseParameters: serialiseParameters,
    normaliseConditionRules: normaliseConditionRules,
    serialiseConditionRules: serialiseConditionRules,
    addConditionRule: addConditionRule,
    removeConditionRule: removeConditionRule,
    addParameter: addParameter,
    removeParameter: removeParameter,
    openAiPrompt: openAiPrompt,
    onAiPromptEnter: onAiPromptEnter,
    onAiPaste: onAiPaste,
    aiPickImage: aiPickImage,
    onAiImagePicked: onAiImagePicked,
    addAiImageFile: addAiImageFile,
    removeAiImage: removeAiImage,
    buildAiContext: buildAiContext,
    generateAiReport: generateAiReport,
    parseAiPlan: parseAiPlan,
    applyAiReport: applyAiReport,
    loadFields: loadFields,
    loadDatasets: loadDatasets,
    loadGroups: loadGroups,
    loadSchemes: loadSchemes,
    applyScheme: applyScheme,
    openSchemeSave: openSchemeSave,
    saveScheme: saveScheme,
    removeScheme: removeScheme,
    onDataSourcesChanged: onDataSourcesChanged,
    pruneConditionRules: pruneConditionRules,
    applyExternalFields: applyExternalFields,
    mountEditor: mountEditor,
    changeDataset: changeDataset,
    loadPreviewRows: loadPreviewRows,
    runDatasetQuery: runDatasetQuery,
    updatePreviewTransform: updatePreviewTransform,
    invalidatePreview: invalidatePreview,
    insertField: insertField,
    insertFormula: insertFormula,
    adaptFormulaRows: adaptFormulaRows,
    filterCatalogOption: filterCatalogOption,
    freezeRows: freezeRows,
    freezeColumns: freezeColumns,
    cancelFreeze: cancelFreeze,
    insertChart: insertChart,
    openChartProperties: openChartProperties,
    openReportProperties: openReportProperties,
    selectChart: selectChart,
    selectChartFromPanel: selectChartFromPanel,
    clearChartSelection: clearChartSelection,
    save: save,
    publish: publish,
    openVersions: openVersions,
    restoreVersion: restoreVersion,
    formatDate: formatDate,
    backToList: backToList,
    copyTemplate: copyTemplate,
    openImport: openImport,
    importTemplate: importTemplate,
    exportTemplate: exportTemplate,
    openJsonImport: openJsonImport,
    exportSchemaJson: exportSchemaJson,
    importSchemaJson: importSchemaJson,
    openImageImport: openImageImport,
    insertImageFile: insertImageFile,
    scheduleRefresh: scheduleRefresh,
    clearRefreshTimer: clearRefreshTimer,
    preview: preview
  };
  const __refsList: Record<string, Value> = { "designerBody": __ref_designerBody, "univerContainer": __ref_univerContainer, "chartOverlayContainer": __ref_chartOverlayContainer, "properties": __ref_properties, "importInput": __ref_importInput, "jsonInput": __ref_jsonInput, "imageInput": __ref_imageInput, "dataSourceManager": __ref_dataSourceManager, "runtimePanel": __ref_runtimePanel, "aiImageInput": __ref_aiImageInput };
  const __refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = __refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  report.value = {};
  schema.value = {};
  fields.value = [];
  fieldSearch.value = "";
  fieldsLoading.value = false;
  datasets.value = [];
  groups.value = [];
  datasetsLoading.value = false;
  schemesLoading.value = false;
  schemes.value = [];
  selectedSchemeUuid.value = void 0;
  schemeSaveVisible.value = false;
  schemeName.value = "";
  schemeSaving.value = false;
  previewLoading.value = false;
  previewQueryGeneration.value = 0;
  fieldsGeneration.value = 0;
  previewComplete.value = true;
  previewAggregated.value = false;
  previewSourceRows.value = 0;
  previewError.value = "";
  refreshTimer.value = null;
  initializeGeneration.value = 0;
  rawPreviewRows.value = [];
  previewRows.value = [];
  saving.value = false;
  publishing.value = false;
  editorReady.value = false;
  editor.value = null;
  charts.value = [];
  selectedChartId.value = "";
  formulaDraft.value = itemList[0].items[0].syntax;
  printOptions.value = {
    paperSize: "A4",
    orientation: "landscape",
    repeatHeader: true,
    rowsPerPage: 0,
    headerText: "",
    footerText: ""
  };
  versionsVisible.value = false;
  versionsLoading.value = false;
  versions.value = [];
  dataset.value = "history";
  datasetOptions.value = {
    range: "last24h",
    periodType: "day",
    periodDate: computedValue().format("YYYY-MM-DD"),
    shiftName: "day",
    shift: {
      start: "08:00",
      end: "20:00"
    },
    deviceUuids: [],
    dataUuids: [],
    groupBy: "none",
    aggregate: "none",
    aggregateField: "dataValue",
    externalTable: "",
    externalColumns: [],
    externalTimeColumn: "",
    externalDeviceColumn: "",
    externalDataColumn: "",
    externalSql: "",
    externalSqlMode: false,
    limit: 200
  };
  chartDraft.value = {
    type: "line",
    title: "",
    categoryField: "recordTime",
    valueFields: [],
    showLabels: false
  };
  showDataSourcePanel.value = false;
  propertyTab.value = "report";
  leftPanelWidth.value = 220;
  rightPanelWidth.value = 320;
  leftPanelCollapsed.value = false;
  rightPanelCollapsed.value = false;
  resizingPanel.value = "";
  runtimeOptions.value = {
    autoRefresh: false,
    refreshSeconds: 10
  };
  images.value = [];
  parameters.value = [];
  conditionRules.value = [];
  schemeParameterValues.value = {};
  aiPromptVisible.value = false;
  aiPrompt.value = "";
  aiLoading.value = false;
  aiError.value = "";
  aiPlan.value = null;
  aiApplied.value = "";
  aiPendingImages.value = [];
  maxImages.value = 4;
  maxImageBytes.value = 4194304;
  __watch(() => __getPath(__state, "$route.params.uuid"), function (newValue: Value, oldValue: Value) {
    __state.initializeDesigner();
  });
  __watch(() => __getPath(__state, "runtimeOptions.autoRefresh"), function (newValue: Value, oldValue: Value) {
    __state.scheduleRefresh();
  });
  __watch(() => __getPath(__state, "runtimeOptions.refreshSeconds"), function (newValue: Value, oldValue: Value) {
    __state.scheduleRefresh();
  });
  __onMounted(function () {
    __state.restorePanelLayout();
    __state.chartDraft.title = __state.$t("customReport.designerChartDefault");
    __state.initializeDesigner();
  });
  __onBeforeUnmount(function () {
    __state.initializeGeneration += 1;
    __state.previewQueryGeneration += 1;
    __state.fieldsGeneration += 1;
    __state.stopPanelResize();
    __state.clearRefreshTimer();
    __state.editor && (__state.editor.destroy(), __state.editor = null);
  });

  return {
    __getPath,
    computedValue,
    handleAction,
    ReportQueryControls,
    CustomReportExternalControls,
    CustomReportDataSourceManager,
    CustomReportRuntimePanel,
    __route,
    __router,
    __t,
    __te,
    __locale,
    __vuex,
    __form_ref_form,
    form,
    __ref_designerBody,
    __ref_univerContainer,
    __ref_chartOverlayContainer,
    __ref_properties,
    __ref_importInput,
    __ref_jsonInput,
    __ref_imageInput,
    __ref_dataSourceManager,
    __ref_runtimePanel,
    __ref_aiImageInput,
    report,
    schema,
    fields,
    fieldSearch,
    fieldsLoading,
    datasets,
    groups,
    datasetsLoading,
    schemesLoading,
    schemes,
    selectedSchemeUuid,
    schemeSaveVisible,
    schemeName,
    schemeSaving,
    previewLoading,
    previewQueryGeneration,
    fieldsGeneration,
    previewComplete,
    previewAggregated,
    previewSourceRows,
    previewError,
    refreshTimer,
    initializeGeneration,
    rawPreviewRows,
    previewRows,
    saving,
    publishing,
    editorReady,
    editor,
    charts,
    selectedChartId,
    formulaDraft,
    printOptions,
    versionsVisible,
    versionsLoading,
    versions,
    dataset,
    datasetOptions,
    chartDraft,
    showDataSourcePanel,
    propertyTab,
    leftPanelWidth,
    rightPanelWidth,
    leftPanelCollapsed,
    rightPanelCollapsed,
    resizingPanel,
    runtimeOptions,
    images,
    parameters,
    conditionRules,
    schemeParameterValues,
    aiPromptVisible,
    aiPrompt,
    aiLoading,
    aiError,
    aiPlan,
    aiApplied,
    aiPendingImages,
    maxImages,
    maxImageBytes,
    detailRowNumber,
    aiContextText,
    aiPlanCellCount,
    aiPlanLayoutText,
    aiPlanChartCount,
    aiPlanRuleCount,
    aiPlanParamCount,
    aiPlanJson,
    formulaCatalogGroups,
    catalogTextMap,
    selectedFormulaDoc,
    selectedFormulaSyntax,
    filteredFields,
    numericFields,
    datasetLabel,
    isExternalDataset,
    periodLabel,
    versionColumns,
    designerPaneStyle,
    restorePanelLayout,
    translateFormulaGroup,
    translateFormulaDesc,
    savePanelLayout,
    refreshEditorLayout,
    togglePanel,
    startPanelResize,
    resizePanel,
    stopPanelResize,
    handleDesignerMenu,
    initializeDesigner,
    load,
    normaliseParameters,
    serialiseParameters,
    normaliseConditionRules,
    serialiseConditionRules,
    addConditionRule,
    removeConditionRule,
    addParameter,
    removeParameter,
    openAiPrompt,
    onAiPromptEnter,
    onAiPaste,
    aiPickImage,
    onAiImagePicked,
    addAiImageFile,
    removeAiImage,
    buildAiContext,
    generateAiReport,
    parseAiPlan,
    applyAiReport,
    loadFields,
    loadDatasets,
    loadGroups,
    loadSchemes,
    applyScheme,
    openSchemeSave,
    saveScheme,
    removeScheme,
    onDataSourcesChanged,
    pruneConditionRules,
    applyExternalFields,
    mountEditor,
    changeDataset,
    loadPreviewRows,
    runDatasetQuery,
    updatePreviewTransform,
    invalidatePreview,
    insertField,
    insertFormula,
    adaptFormulaRows,
    filterCatalogOption,
    freezeRows,
    freezeColumns,
    cancelFreeze,
    insertChart,
    openChartProperties,
    openReportProperties,
    selectChart,
    selectChartFromPanel,
    clearChartSelection,
    save,
    publish,
    openVersions,
    restoreVersion,
    formatDate,
    backToList,
    copyTemplate,
    openImport,
    importTemplate,
    exportTemplate,
    openJsonImport,
    exportSchemaJson,
    importSchemaJson,
    openImageImport,
    insertImageFile,
    scheduleRefresh,
    clearRefreshTimer,
    preview,
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}
