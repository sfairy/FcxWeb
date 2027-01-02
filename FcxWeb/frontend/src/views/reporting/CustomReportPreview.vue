<template>

<div class="report-preview view-custom-report-preview">
  <div class="preview-toolbar">
    <a-button icon="arrow-left" @click="$router.push('/CustomReport')">
      {{ $t('customReport.back') }}</a-button>
      <strong>
        {{ report.name||$t('customReport.previewTitle') }}</strong>
        <a-button icon="filter" @click="openQueryDialog">
          {{ $t('customReport.menuData') }}</a-button>
          <a-button icon="reload" :loading="loading" :disabled="showQueryModal" @click="loadData">
            {{ $t('customReport.previewQuery') }}</a-button>
            <span class="preview-toolbar-divider" aria-hidden="true">
            </span>
            <template v-if="isUniverSchema">
              <a-button :icon="runtimeEditing?'lock':'edit'" @click="toggleRuntimeEditing">
                {{ runtimeEditing?$t('customReport.previewFinishAdjust'):$t('customReport.previewAdjustLayout') }}
              </a-button>
            </template>
            <template v-if="isUniverSchema&amp;&amp;!publishedMode">
              <a-button icon="save" :loading="savingLayout" :disabled="runtimeEditing||!layoutDirty" @click="saveRuntimeLayout">
                {{ $t('customReport.previewSaveLayout') }}</a-button>
              </template>
              <a-dropdown>
                <a-button icon="download" :loading="exporting" :disabled="!canOutput">
                  {{ $t('customReport.previewExportBtn') }}
                  <AppIcon name="down">
                  </AppIcon>
                </a-button>
                <template #overlay><a-menu  @click="handleExportMenu">
                  <a-menu-item key="xlsx">
                    {{ $t('customReport.previewExportExcel') }}</a-menu-item>
                    <a-menu-item key="csv">
                      {{ $t('customReport.previewExportCSV') }}</a-menu-item>
                      <a-menu-item key="json">
                        {{ $t('customReport.previewExportJSON') }}</a-menu-item>
                        <a-menu-item key="pdf">
                          {{ $t('customReport.previewExportPDF') }}</a-menu-item>
                        </a-menu></template>
                      </a-dropdown>
                      <a-button icon="printer" :disabled="!canOutput" @click="printReport">
                        {{ $t('customReport.previewPrint') }}</a-button>
                      </div>
                      <a-modal :title="$t('customReport.menuData')" width="min(980px, calc(100vw - 32px))" :footer="null" wrap-class-name="custom-report-dialog" v-model:open="showQueryModal" @cancel="cancelQueryDialog">
                        <template v-if="parameterDefinitions.length">
                          <div class="preview-parameters">
                            <div class="preview-parameters-title">
                              {{ $t('customReport.runtimeRunParams') }}</div>
                              <div class="preview-parameters-grid">
                                <template :key="item.name" v-for="item in parameterDefinitions">
                                  <div class="preview-parameter" >
                                    <span class="preview-parameter-label">
                                      {{ item.label||item.name }}
                                      <template v-if="item.required">
                                        <em>
                                          *</em>
                                        </template>
                                      </span>
                                      <template v-if="item.options&amp;&amp;item.options.length">
                                        <a-select class="preview-parameter-control" size="small" allow-clear="" :mode="'multiselect'===String(item.type||'').toLowerCase()?'multiple':void 0" v-model:value="parameters[item.name]">
                                          <template :key="String(void 0!==item.value?item.value:item)" v-for="item in item.options">
                                            <a-select-option :value="void 0!==item.value?item.value:item" >
                                              {{ void 0!==item.label?item.label:item }}</a-select-option>
                                            </template>
                                          </a-select>
                                        </template>
                                        <template v-else>
                                          <template v-if="'boolean'===String(item.type||'').toLowerCase()">
                                            <a-switch size="small" v-model:checked="parameters[item.name]">
                                            </a-switch>
                                          </template>
                                          <template v-else>
                                            <template v-if="['number','integer','float'].includes(String(item.type||'').toLowerCase())">
                                              <a-input-number class="preview-parameter-control" size="small" v-model:value="parameters[item.name]">
                                              </a-input-number>
                                            </template>
                                            <template v-else>
                                              <template v-if="['date','datetime','date-time'].includes(String(item.type||'').toLowerCase())">
                                                <a-date-picker class="preview-parameter-control" size="small" :show-time="'date'!==String(item.type||'').toLowerCase()" :value-format="'date'===String(item.type||'').toLowerCase()?'YYYY-MM-DD':'YYYY-MM-DD HH:mm:ss'" v-model:value="parameters[item.name]">
                                                </a-date-picker>
                                              </template>
                                              <template v-else>
                                                <a-input class="preview-parameter-control" size="small" v-model:value="parameters[item.name]">
                                                </a-input>
                                              </template>
                                            </template>
                                          </template>
                                        </template>
                                      </div>
                                    </template>
                                  </div>
                                </div>
                              </template>
                              <div class="preview-filters">
                                <report-query-controls :dataset="dataset" v-model="query">
                                </report-query-controls>
                              </div>
                              <template v-if="isExternalDataset">
                                <custom-report-external-controls :dataset="dataset" v-model="query" @fields="(event) => { fieldCatalog=event; }">
                                </custom-report-external-controls>
                              </template>
                              <template v-if="isUniverSchema||isExternalDataset">
                                <div class="preview-aggregation">
                                  <div class="preview-aggregate-control">
                                    <label>
                                      {{ $t('customReport.previewGroupBy') }}</label>
                                      <a-select size="small" :disabled="'none'===query.aggregate" v-model:value="query.groupBy">
                                        <a-select-option value="none">
                                          {{ $t('customReport.groupByNone') }}</a-select-option>
                                          <a-select-option value="device">
                                            {{ $t('customReport.previewGroupByDevice') }}</a-select-option>
                                            <a-select-option value="data">
                                              {{ $t('customReport.previewGroupByData') }}</a-select-option>
                                              <a-select-option value="hour">
                                                {{ $t('customReport.groupByHour') }}</a-select-option>
                                                <a-select-option value="day">
                                                  {{ $t('customReport.groupByDay') }}</a-select-option>
                                                </a-select>
                                              </div>
                                              <div class="preview-aggregate-control">
                                                <label>
                                                  {{ $t('customReport.previewAggregate') }}</label>
                                                  <a-select size="small" v-model:value="query.aggregate">
                                                    <a-select-option value="none">
                                                      {{ $t('customReport.previewDetail') }}</a-select-option>
                                                      <a-select-option value="count">
                                                        {{ $t('customReport.aggregateCount') }}</a-select-option>
                                                        <a-select-option value="sum">
                                                          {{ $t('customReport.aggregateSum') }}</a-select-option>
                                                          <a-select-option value="avg">
                                                            {{ $t('customReport.aggregateAvg') }}</a-select-option>
                                                            <a-select-option value="min">
                                                              {{ $t('customReport.aggregateMin') }}</a-select-option>
                                                              <a-select-option value="max">
                                                                {{ $t('customReport.aggregateMax') }}</a-select-option>
                                                                <a-select-option value="first">
                                                                  {{ $t('customReport.aggregateFirst') }}</a-select-option>
                                                                  <a-select-option value="last">
                                                                    {{ $t('customReport.aggregateLast') }}</a-select-option>
                                                                    <a-select-option value="delta">
                                                                      {{ $t('customReport.previewAggregateDelta') }}</a-select-option>
                                                                    </a-select>
                                                                  </div>
                                                                  <div class="preview-aggregate-control">
                                                                    <label>
                                                                      {{ $t('customReport.previewAggregateField') }}</label>
                                                                      <a-select size="small" :disabled="'none'===query.aggregate||'count'===query.aggregate" v-model:value="query.aggregateField">
                                                                        <template :key="item.name" v-for="item in numericFields">
                                                                          <a-select-option :value="item.name" >
                                                                            {{ item.label||item.name }}</a-select-option>
                                                                          </template>
                                                                        </a-select>
                                                                      </div>
                                                                    </div>
                                                                  </template>
                                                                  <div class="query-modal-footer">
                                                                    <span>
                                                                      {{ queryStatus }}</span>
                                                                      <div class="query-modal-actions">
                                                                        <a-button @click="cancelQueryDialog">
                                                                          {{ $t('customReport.cancel') }}</a-button>
                                                                          <a-button type="primary" icon="reload" :loading="loading" @click="applyQueryDialog">
                                                                            {{ $t('customReport.previewQueryData') }}</a-button>
                                                                          </div>
                                                                        </div>
                                                                      </a-modal>
                                                                      <div class="preview-query-status" :aria-live="loading?'off':'polite'">
                                                                        {{ queryStatus }}</div>
                                                                        <template v-if="queryError">
                                                                          <a-alert class="preview-result-alert" type="error" show-icon="" :message="queryError">
                                                                          </a-alert>
                                                                        </template>
                                                                        <template v-else>
                                                                          <template v-if="queryTruncated">
                                                                            <a-alert class="preview-result-alert" type="warning" show-icon="" :message="$t('customReport.previewQueryTruncated')">
                                                                            </a-alert>
                                                                          </template>
                                                                          <template v-else>
                                                                            <template v-if="queryDirty">
                                                                              <a-alert class="preview-result-alert" type="info" show-icon="" :message="$t('customReport.previewQueryDirty')">
                                                                              </a-alert>
                                                                            </template>
                                                                          </template>
                                                                        </template>
                                                                        <div class="preview-page">
                                                                          <template v-if="isBandSchema">
                                                                            <section class="preview-band preview-header-band">
                                                                              <h1>
                                                                                {{ header.title||report.name }}</h1>
                                                                                <template v-if="header.subtitle">
                                                                                  <p>
                                                                                    {{ header.subtitle }}</p>
                                                                                  </template>
                                                                                </section>
                                                                                <section class="preview-band detail-preview-band">
                                                                                  <template v-if="detailColumns.length">
                                                                                    <table class="preview-table">
                                                                                      <thead>
                                                                                        <tr>
                                                                                          <template :key="item.id" v-for="item in detailColumns">
                                                                                            <th :style="{ '--col-width': item.width + 'px', '--cell-align': item.align }" >
                                                                                              {{ item.label||item.field }}</th>
                                                                                            </template>
                                                                                          </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                          <template :key="item._row" v-for="item in tableRows">
                                                                                            <tr >
                                                                                              <template :key="''.concat(item._row,'-').concat(item.id)" v-for="item in detailColumns">
                                                                                                <td :style="{ '--cell-align': item.align }" >
                                                                                                  {{ formatValue(item[item.field]) }}</td>
                                                                                                </template>
                                                                                              </tr>
                                                                                            </template>
                                                                                            <template v-if="!(tableRows.length)">
                                                                                              <tr>
                                                                                                <td class="empty-cell" :colspan="detailColumns.length">
                                                                                                  {{ $t('customReport.noData') }}</td>
                                                                                                </tr>
                                                                                              </template>
                                                                                            </tbody>
                                                                                          </table>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                          <a-empty :description="$t('customReport.previewNoDetailFields')">
                                                                                          </a-empty>
                                                                                        </template>
                                                                                      </section>
                                                                                      <template v-if="footer.text">
                                                                                        <section class="preview-band preview-footer-band">
                                                                                          {{ footer.text }}</section>
                                                                                        </template>
                                                                                      </template>
                                                                                      <template v-else>
                                                                                        <template v-if="isUniverSchema">
                                                                                          <section class="univer-preview">
                                                                                            <div class="univer-preview-stage">
                                                                                              <div class="univer-preview-container" ref="__ref_univerPreviewContainer">
                                                                                              </div>
                                                                                              <div class="univer-preview-overlay" ref="__ref_univerPreviewOverlay">
                                                                                              </div>
                                                                                            </div>
                                                                                            <template v-if="!(univerReady||loading)">
                                                                                              <a-empty :description="$t('customReport.previewNoContent')">
                                                                                              </a-empty>
                                                                                            </template>
                                                                                          </section>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                          <template v-if="staticCells.length">
                                                                                            <div class="report-sheet" :style="sheetStyle">
                                                                                              <template :key="item.key" v-for="item in staticCells">
                                                                                                <div class="report-cell" :style="cellStyle(item)" >
                                                                                                  <template v-if="'line'===item.type">
                                                                                                    <span class="cell-line">
                                                                                                    </span>
                                                                                                  </template>
                                                                                                  <template v-else>
                                                                                                    <span>
                                                                                                      {{ renderCell(item) }}</span>
                                                                                                    </template>
                                                                                                  </div>
                                                                                                </template>
                                                                                              </div>
                                                                                            </template>
                                                                                            <template v-if="legacyColumns.length">
                                                                                              <a-table bordered="" size="small" :columns="legacyColumns" :data-source="tableRows" row-key="_row">
                                                                                              </a-table>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                              <template v-if="!(staticCells.length)">
                                                                                                <a-empty :description="$t('customReport.previewNoContent')">
                                                                                                </a-empty>
                                                                                              </template>
                                                                                            </template>
                                                                                          </template>
                                                                                        </template>
                                                                                      </div>
                                                                                    </div>

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
import ReportQueryControlsComponent from "@/components/report/ReportQueryControls.vue";
import CustomReportExternalControlsComponent from "@/components/report/CustomReportExternalControls.vue";
import * as spreadsheetFormulaEngine from "@/utils/modules/SpreadsheetFormulaEngine";
import * as formulaParser from "@/utils/modules/FormulaParser";
import * as reportqueryMod from "@/features/reporting/shared/ReportQuery";
import * as reportexportMod from "@/features/reporting/shared/ReportExport";
import * as reportRuntimeQuery from "@/features/reporting/runtime/runtimeQuery";
import * as reportRuntimePreview from "@/features/reporting/runtime/preview";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "CustomReportPreview" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const ReportQueryControls = ReportQueryControlsComponent;
const CustomReportExternalControls = CustomReportExternalControlsComponent;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __ref_univerPreviewContainer = ref(null);
const __ref_univerPreviewOverlay = ref(null);
const report = ref(undefined);
const schema = ref(undefined);
const fieldCatalog = ref(undefined);
const rawRows = ref(undefined);
const tableRows = ref(undefined);
const dataset = ref(undefined);
const loading = ref(undefined);
const exporting = ref(undefined);
const runtimeEditing = ref(undefined);
const savingLayout = ref(undefined);
const refreshTimer = ref(undefined);
const univerPreviewEditor = ref(undefined);
const univerReady = ref(undefined);
const previewGeneration = ref(undefined);
const reportLoaded = ref(undefined);
const reportLoadingPromise = ref(undefined);
const reportLoadGeneration = ref(undefined);
const dataGeneration = ref(undefined);
const viewActive = ref(undefined);
const loadedReportKey = ref(undefined);
const dataLoaded = ref(undefined);
const queryError = ref(undefined);
const queryTruncated = ref(undefined);
const sourceRows = ref(undefined);
const resultSignature = ref(undefined);
const runtimeWorkbook = ref(undefined);
const runtimeLayoutSnapshot = ref(undefined);
const runtimeLayoutBaseline = ref(undefined);
const showQueryModal = ref(undefined);
const queryDialogSnapshot = ref(undefined);
const query = ref(undefined);
const parameters = ref(undefined);
const queryDirty = computed(function() {
return state.dataLoaded && state.resultSignature !== JSON.stringify([state.query, state.parameters]);
});
const canOutput = computed(function() {
return state.dataLoaded && !state.loading && !state.queryError && !state.queryDirty && !state.exporting;
});
const queryStatus = computed(function() {
if (state.loading) return state.$t("customReport.previewQuerying");
if (state.queryError) return state.$t("customReport.previewQueryFailed");
if (!state.dataLoaded) return state.$t("customReport.previewNotQueried");
var selectedValue = state.queryTruncated ? state.$t("customReport.previewLoadedPartial") : state.$t("customReport.previewLoadedComplete"),
  derivedList = "".concat(selectedValue, "：").concat(state.tableRows.length, " ").concat(state.$t("customReport.previewRows"));
return state.sourceRows > state.tableRows.length && (derivedList += "，".concat(state.$t("customReport.previewFromSource"), " ").concat(state.sourceRows, " ").concat(state.$t("customReport.previewRecords"))), derivedList;
});
const numericFields = computed(function() {
return state.fields.filter(function (entryItem) {
  return ["number", "numeric", "integer", "float"].includes(String(entryItem.type).toLowerCase());
});
});
const parameterDefinitions = computed(function() {
  var selectedValue = state.schema.parameters || state.schema.parameterDefinitions || [];
return Array.isArray(selectedValue) ? selectedValue.filter(function (entryItem) {
  return entryItem && entryItem.name;
}).map(function (entryItem) {
  return mergeRecords(mergeRecords({}, entryItem), {}, {
    options: state.normaliseParameterOptions(entryItem.options)
  });
}) : selectedValue && "object" === typeOfValue(selectedValue) ? Object.keys(selectedValue).map(function (entryItem) {
  var item9Value = selectedValue[entryItem];
  return item9Value && "object" === typeOfValue(item9Value) && !Array.isArray(item9Value) ? mergeRecords(mergeRecords({}, item9Value), {}, {
    name: entryItem,
    options: state.normaliseParameterOptions(item9Value.options)
  }) : {
    name: entryItem,
    label: entryItem,
    default: item9Value,
    options: []
  };
}) : [];
});
const fields = computed(function() {
return Array.isArray(state.schema.datasetFields) ? state.schema.datasetFields : state.fieldCatalog.length ? state.fieldCatalog : state.schema.bindings && state.schema.bindings.fields || [];
});
const isBandSchema = computed(function() {
return Number(state.schema.version) >= 2 && !(!state.schema.bands || !state.schema.bands.detail);
});
const isUniverSchema = computed(function() {
return "univer" === state.schema.editor && !!state.schema.workbook;
});
const publishedMode = computed(function() {
return "published" === state.$route.query.mode;
});
const layoutDirty = computed(function() {
if (!state.runtimeLayoutSnapshot || !state.runtimeLayoutBaseline) return false;
try {
  return JSON.stringify(state.runtimeLayoutSnapshot) !== state.runtimeLayoutBaseline;
} catch (fieldValue) {
  return true;
}
});
const isExternalDataset = computed(function() {
return String(state.dataset || "").startsWith("external:");
});
const header = computed(function() {
return mergeRecords(mergeRecords({}, {
  title: "",
  subtitle: ""
}), state.schema.bands && state.schema.bands.pageHeader || {});
});
const footer = computed(function() {
return mergeRecords(mergeRecords({}, {
  text: ""
}), state.schema.bands && state.schema.bands.pageFooter || {});
});
const detailColumns = computed(function() {
return state.isBandSchema && ((state.schema.bands || {}).detail || {}).columns || [];
});
const staticCells = computed(function() {
return (state.schema.cells || []).filter(function (entryItem) {
  return "field" !== entryItem.type;
});
});
const sheetStyle = computed(function() {
var selectedValue = state.schema.page || {};
return {
  "--report-grid-cols": "repeat(".concat(selectedValue.columns || 12, ", ").concat(selectedValue.colWidth || 120, "px)"),
  "--report-grid-rows": "repeat(".concat(selectedValue.rows || 22, ", ").concat(selectedValue.rowHeight || 28, "px)")
};
});
const legacyColumns = computed(function() {
return (state.schema.cells || []).filter(function (entryItem) {
  return "field" === entryItem.type && entryItem.field;
}).sort(function (leftItem?: DynamicValue, leftItem2?) {
  return leftItem.col - leftItem2.col;
}).map(function (entryItem) {
  return {
    title: entryItem.field,
    dataIndex: entryItem.field,
    key: "".concat(entryItem.field, "-").concat(entryItem.col)
  };
});
});
const univerPreview = computed(function() {
return state.isUniverSchema ? spreadsheetFormulaEngine.getFirstSheetTableModel(state.runtimeSchema(), state.tableRows) : {
  rows: [],
  columnCount: 0
};
});
const exportMatrix = computed(function() {
return state.isUniverSchema ? spreadsheetFormulaEngine.flattenSheetRowsToArray(state.runtimeSchema(), state.tableRows) : state.isBandSchema ? [[state.header.title || state.report.name || ""], state.detailColumns.map(function (entryItem) {
  return entryItem.label || entryItem.field;
})].concat(toArray(state.tableRows.map(function (entryItem) {
  return state.detailColumns.map(function (entryItem) {
    return entryItem[entryItem.field];
  });
}))) : [[state.report.name || ""], state.legacyColumns.map(function (entryItem) {
  return entryItem.title;
})].concat(toArray(state.tableRows.map(function (entryItem) {
  return state.legacyColumns.map(function (entryItem) {
    return entryItem[entryItem.dataIndex];
  });
})));
});
function loadReport() {
return reportRuntimeQuery.loadReport.apply(state, arguments as DynamicValue);
}
function normaliseParameterOptions(mapValue) {
return reportqueryMod.normaliseParameterOptions.apply(state, arguments as DynamicValue);
}
function initialiseParameters() {
return reportqueryMod.initialiseParameters.apply(state, arguments as DynamicValue);
}
function parameterizedQuery() {
return reportqueryMod.parameterizedQuery.apply(state, arguments as DynamicValue);
}
function openQueryDialog() {
return reportqueryMod.openQueryDialog.apply(state, arguments as DynamicValue);
}
function cancelQueryDialog() {
return reportqueryMod.cancelQueryDialog.apply(state, arguments as DynamicValue);
}
function applyQueryDialog() {
return reportqueryMod.applyQueryDialog.apply(state, arguments as DynamicValue);
}
function destroyUniverPreview() {
return reportRuntimePreview.destroyUniverPreview.apply(state, arguments as DynamicValue);
}
function mountUniverPreview() {
return reportRuntimePreview.mountUniverPreview.apply(state, arguments as DynamicValue);
}
function cellStyle(colValue) {
return {
  "--report-cell-col": String((colValue.col || 0) + 1),
  "--report-cell-row": String((colValue.row || 0) + 1),
  "--report-cell-font-size": "".concat(colValue.fontSize || 13, "px"),
  "--report-cell-align": colValue.align || "left",
  "--report-cell-weight": colValue.bold ? "700" : "400",
  "--report-cell-color": colValue.color || "#262626",
  "--report-cell-bg": colValue.background || "#fff"
};
}
function renderCell(recordItem) {
return "formula" === recordItem.type ? state.evaluate(recordItem.expression) : recordItem.text || "";
}
function evaluate(fieldValue) {
return fieldValue ? formulaParser.evaluateFormulaExpression(fieldValue, mergeRecords(mergeRecords({}, formulaParser.createFieldDisplayResolver(state.tableRows, Number(state.schema.bindings && state.schema.bindings.detailRow) || 2, {
  identityFields: [(state.schema.datasetOptions || {}).externalDataColumn]
})), {}, {
  getName: function (fieldValue) {
    var execValue = /^(?:param|parameters)\.(.+)$/i.exec(String(fieldValue || ""));
    if (execValue) {
      var findValue = Object.keys(state.parameters || {}).find(function (entryItem) {
        return entryItem.toLowerCase() === ((execValue as RegExpExecArray)[1] || "").toLowerCase();
      });
      return void 0 === findValue ? "#NAME?" : state.parameters[findValue];
    }
    return state.tableRows.map(function (entryItem) {
      return entryItem[fieldValue];
    }).filter(function (entryItem) {
      return null != entryItem && "" !== entryItem;
    });
  }
})) : "";
}
function formatValue(toLocaleStringValue) {
return null == toLocaleStringValue || "" === toLocaleStringValue ? "-" : "object" === typeOfValue(toLocaleStringValue) ? toLocaleStringValue instanceof Date ? toLocaleStringValue.toLocaleString() : JSON.stringify(toLocaleStringValue) : String(toLocaleStringValue);
}
function toggleRuntimeEditing() {
return reportRuntimePreview.toggleRuntimeEditing.apply(state, arguments as DynamicValue);
}
function captureRuntimeLayout() {
return reportRuntimePreview.captureRuntimeLayout.apply(state, arguments as DynamicValue);
}
function saveRuntimeLayout() {
return reportRuntimePreview.saveRuntimeLayout.apply(state, arguments as DynamicValue);
}
function handleExportMenu(recordData) {
return reportexportMod.handleExportMenu.apply(state, arguments as DynamicValue);
}
function runtimeSchema() {
if (!state.isUniverSchema) return mergeRecords(mergeRecords({}, state.schema), {}, {
  parameterValues: mergeRecords({}, state.parameters)
});
var selectedValue = state.univerPreviewEditor && "function" == typeof state.univerPreviewEditor.getWorkbook ? state.univerPreviewEditor.getWorkbook() : null,
  selectedValue2 = selectedValue && "function" == typeof selectedValue.save ? selectedValue.save() : state.runtimeWorkbook;
return selectedValue2 ? mergeRecords(mergeRecords({}, state.schema), {}, {
  parameterValues: mergeRecords({}, state.parameters),
  workbook: selectedValue2,
  previewExpanded: true
}) : mergeRecords(mergeRecords({}, state.schema), {}, {
  parameterValues: mergeRecords({}, state.parameters)
});
}
function loadData() {
return reportRuntimeQuery.loadData.apply(state, arguments as DynamicValue);
}
function scheduleRefresh() {
return reportRuntimeQuery.scheduleRefresh.apply(state, arguments as DynamicValue);
}
function clearRefreshTimer() {
return reportRuntimeQuery.clearRefreshTimer.apply(state, arguments as DynamicValue);
}
function downloadText(fieldValue, fieldValue2, fieldValue3) {
return reportexportMod.downloadText.apply(state, arguments as DynamicValue);
}
function exportMatrixForText() {
return reportexportMod.exportMatrixForText.apply(state, arguments as DynamicValue);
}
function exportReport() {
return reportexportMod.exportReport.apply(state, arguments as DynamicValue);
}
function printReport() {
return reportexportMod.printReport.apply(state, arguments as DynamicValue);
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get report() { return report.value; },
  set report(v: DynamicValue) { report.value = v; },
  get schema() { return schema.value; },
  set schema(v: DynamicValue) { schema.value = v; },
  get fieldCatalog() { return fieldCatalog.value; },
  set fieldCatalog(v: DynamicValue) { fieldCatalog.value = v; },
  get rawRows() { return rawRows.value; },
  set rawRows(v: DynamicValue) { rawRows.value = v; },
  get tableRows() { return tableRows.value; },
  set tableRows(v: DynamicValue) { tableRows.value = v; },
  get dataset() { return dataset.value; },
  set dataset(v: DynamicValue) { dataset.value = v; },
  get loading() { return loading.value; },
  set loading(v: DynamicValue) { loading.value = v; },
  get exporting() { return exporting.value; },
  set exporting(v: DynamicValue) { exporting.value = v; },
  get runtimeEditing() { return runtimeEditing.value; },
  set runtimeEditing(v: DynamicValue) { runtimeEditing.value = v; },
  get savingLayout() { return savingLayout.value; },
  set savingLayout(v: DynamicValue) { savingLayout.value = v; },
  get refreshTimer() { return refreshTimer.value; },
  set refreshTimer(v: DynamicValue) { refreshTimer.value = v; },
  get univerPreviewEditor() { return univerPreviewEditor.value; },
  set univerPreviewEditor(v: DynamicValue) { univerPreviewEditor.value = v; },
  get univerReady() { return univerReady.value; },
  set univerReady(v: DynamicValue) { univerReady.value = v; },
  get previewGeneration() { return previewGeneration.value; },
  set previewGeneration(v: DynamicValue) { previewGeneration.value = v; },
  get reportLoaded() { return reportLoaded.value; },
  set reportLoaded(v: DynamicValue) { reportLoaded.value = v; },
  get reportLoadingPromise() { return reportLoadingPromise.value; },
  set reportLoadingPromise(v: DynamicValue) { reportLoadingPromise.value = v; },
  get reportLoadGeneration() { return reportLoadGeneration.value; },
  set reportLoadGeneration(v: DynamicValue) { reportLoadGeneration.value = v; },
  get dataGeneration() { return dataGeneration.value; },
  set dataGeneration(v: DynamicValue) { dataGeneration.value = v; },
  get viewActive() { return viewActive.value; },
  set viewActive(v: DynamicValue) { viewActive.value = v; },
  get loadedReportKey() { return loadedReportKey.value; },
  set loadedReportKey(v: DynamicValue) { loadedReportKey.value = v; },
  get dataLoaded() { return dataLoaded.value; },
  set dataLoaded(v: DynamicValue) { dataLoaded.value = v; },
  get queryError() { return queryError.value; },
  set queryError(v: DynamicValue) { queryError.value = v; },
  get queryTruncated() { return queryTruncated.value; },
  set queryTruncated(v: DynamicValue) { queryTruncated.value = v; },
  get sourceRows() { return sourceRows.value; },
  set sourceRows(v: DynamicValue) { sourceRows.value = v; },
  get resultSignature() { return resultSignature.value; },
  set resultSignature(v: DynamicValue) { resultSignature.value = v; },
  get runtimeWorkbook() { return runtimeWorkbook.value; },
  set runtimeWorkbook(v: DynamicValue) { runtimeWorkbook.value = v; },
  get runtimeLayoutSnapshot() { return runtimeLayoutSnapshot.value; },
  set runtimeLayoutSnapshot(v: DynamicValue) { runtimeLayoutSnapshot.value = v; },
  get runtimeLayoutBaseline() { return runtimeLayoutBaseline.value; },
  set runtimeLayoutBaseline(v: DynamicValue) { runtimeLayoutBaseline.value = v; },
  get showQueryModal() { return showQueryModal.value; },
  set showQueryModal(v: DynamicValue) { showQueryModal.value = v; },
  get queryDialogSnapshot() { return queryDialogSnapshot.value; },
  set queryDialogSnapshot(v: DynamicValue) { queryDialogSnapshot.value = v; },
  get query() { return query.value; },
  set query(v: DynamicValue) { query.value = v; },
  get parameters() { return parameters.value; },
  set parameters(v: DynamicValue) { parameters.value = v; },
  get queryDirty() { return queryDirty.value; },
  get canOutput() { return canOutput.value; },
  get queryStatus() { return queryStatus.value; },
  get numericFields() { return numericFields.value; },
  get parameterDefinitions() { return parameterDefinitions.value; },
  get fields() { return fields.value; },
  get isBandSchema() { return isBandSchema.value; },
  get isUniverSchema() { return isUniverSchema.value; },
  get publishedMode() { return publishedMode.value; },
  get layoutDirty() { return layoutDirty.value; },
  get isExternalDataset() { return isExternalDataset.value; },
  get header() { return header.value; },
  get footer() { return footer.value; },
  get detailColumns() { return detailColumns.value; },
  get staticCells() { return staticCells.value; },
  get sheetStyle() { return sheetStyle.value; },
  get legacyColumns() { return legacyColumns.value; },
  get univerPreview() { return univerPreview.value; },
  get exportMatrix() { return exportMatrix.value; },
  loadReport: loadReport,
  normaliseParameterOptions: normaliseParameterOptions,
  initialiseParameters: initialiseParameters,
  parameterizedQuery: parameterizedQuery,
  openQueryDialog: openQueryDialog,
  cancelQueryDialog: cancelQueryDialog,
  applyQueryDialog: applyQueryDialog,
  destroyUniverPreview: destroyUniverPreview,
  mountUniverPreview: mountUniverPreview,
  cellStyle: cellStyle,
  renderCell: renderCell,
  evaluate: evaluate,
  formatValue: formatValue,
  toggleRuntimeEditing: toggleRuntimeEditing,
  captureRuntimeLayout: captureRuntimeLayout,
  saveRuntimeLayout: saveRuntimeLayout,
  handleExportMenu: handleExportMenu,
  runtimeSchema: runtimeSchema,
  loadData: loadData,
  scheduleRefresh: scheduleRefresh,
  clearRefreshTimer: clearRefreshTimer,
  downloadText: downloadText,
  exportMatrixForText: exportMatrixForText,
  exportReport: exportReport,
  printReport: printReport,
};
const refsList: Record<string, DynamicValue> = { "univerPreviewContainer": __ref_univerPreviewContainer, "univerPreviewOverlay": __ref_univerPreviewOverlay };
const refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && refsList[key]) { refsList[key].value = value; return true; } return false; } });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
report.value = ({});
schema.value = ({});
fieldCatalog.value = ([]);
rawRows.value = ([]);
tableRows.value = ([]);
dataset.value = ("history");
loading.value = (false);
exporting.value = (false);
runtimeEditing.value = (false);
savingLayout.value = (false);
refreshTimer.value = (null);
univerPreviewEditor.value = (null);
univerReady.value = (false);
previewGeneration.value = (0);
reportLoaded.value = (false);
reportLoadingPromise.value = (null);
reportLoadGeneration.value = (0);
dataGeneration.value = (0);
viewActive.value = (true);
loadedReportKey.value = ("");
dataLoaded.value = (false);
queryError.value = ("");
queryTruncated.value = (false);
sourceRows.value = (0);
resultSignature.value = ("");
runtimeWorkbook.value = (null);
runtimeLayoutSnapshot.value = (null);
runtimeLayoutBaseline.value = ("");
showQueryModal.value = (false);
queryDialogSnapshot.value = (null);
query.value = ({
  deviceUuids: [],
  dataUuids: [],
  range: "last24h",
  limit: 200,
  groupBy: "none",
  aggregate: "none",
  aggregateField: "dataValue",
  sampleIntervalSeconds: 0
});
parameters.value = ({});
watch(() => __getPath(state, "$route.params.uuid"), function(newValue: DynamicValue, oldValue: DynamicValue) {
state.loadReport();
});
watch(() => __getPath(state, "$route.query.mode"), function(newValue: DynamicValue, oldValue: DynamicValue) {
state.loadReport();
});
onMounted(function() {
state.loadReport();
});
onActivated(function() {
state.reportLoaded && state.loadReport();
});
onBeforeUnmount(function() {
state.reportLoadGeneration += 1;
state.dataGeneration += 1;
state.clearRefreshTimer();
state.destroyUniverPreview();
});
defineExpose(state);
</script>
<style src="@/styles/views/reporting/CustomReportPreview.css"></style>
