<template>

<div class="report-preview">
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
                                                                                            <th :style="{width:''.concat(item.width,'px'),textAlign:item.align}" >
                                                                                              {{ item.label||item.field }}</th>
                                                                                            </template>
                                                                                          </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                          <template :key="item._row" v-for="item in tableRows">
                                                                                            <tr >
                                                                                              <template :key="''.concat(item._row,'-').concat(item.id)" v-for="item in detailColumns">
                                                                                                <td :style="{textAlign:item.align}" >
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
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
import ReportQueryControlsComponent from "@/components/report/ReportQueryControls.vue";
import CustomReportExternalControlsComponent from "@/components/report/CustomReportExternalControls.vue";
import * as spreadsheetFormulaEngine from "@/utils/modules/SpreadsheetFormulaEngine";
import * as formulaParser from "@/utils/modules/FormulaParser";
import * as reportqueryMod from "@/features/reporting/shared/ReportQuery";
import * as reportexportMod from "@/features/reporting/shared/ReportExport";
import * as reportruntimeserviceMod from "@/features/reporting/runtime/ReportRuntimeService";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "CustomReportPreview" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const ReportQueryControls = ReportQueryControlsComponent;
const CustomReportExternalControls = CustomReportExternalControlsComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __ref_univerPreviewContainer = __ref(null);
const __ref_univerPreviewOverlay = __ref(null);
const report = __ref(undefined);
const schema = __ref(undefined);
const fieldCatalog = __ref(undefined);
const rawRows = __ref(undefined);
const tableRows = __ref(undefined);
const dataset = __ref(undefined);
const loading = __ref(undefined);
const exporting = __ref(undefined);
const runtimeEditing = __ref(undefined);
const savingLayout = __ref(undefined);
const refreshTimer = __ref(undefined);
const univerPreviewEditor = __ref(undefined);
const univerReady = __ref(undefined);
const previewGeneration = __ref(undefined);
const reportLoaded = __ref(undefined);
const reportLoadingPromise = __ref(undefined);
const reportLoadGeneration = __ref(undefined);
const dataGeneration = __ref(undefined);
const viewActive = __ref(undefined);
const loadedReportKey = __ref(undefined);
const dataLoaded = __ref(undefined);
const queryError = __ref(undefined);
const queryTruncated = __ref(undefined);
const sourceRows = __ref(undefined);
const resultSignature = __ref(undefined);
const runtimeWorkbook = __ref(undefined);
const runtimeLayoutSnapshot = __ref(undefined);
const runtimeLayoutBaseline = __ref(undefined);
const showQueryModal = __ref(undefined);
const queryDialogSnapshot = __ref(undefined);
const query = __ref(undefined);
const parameters = __ref(undefined);
const queryDirty = __computed(function() {
return sfcVm.dataLoaded && sfcVm.resultSignature !== JSON.stringify([sfcVm.query, sfcVm.parameters]);
});
const canOutput = __computed(function() {
return sfcVm.dataLoaded && !sfcVm.loading && !sfcVm.queryError && !sfcVm.queryDirty && !sfcVm.exporting;
});
const queryStatus = __computed(function() {
if (sfcVm.loading) return sfcVm.$t("customReport.previewQuerying");
if (sfcVm.queryError) return sfcVm.$t("customReport.previewQueryFailed");
if (!sfcVm.dataLoaded) return sfcVm.$t("customReport.previewNotQueried");
var selectedValueCandidate = sfcVm.queryTruncated ? sfcVm.$t("customReport.previewLoadedPartial") : sfcVm.$t("customReport.previewLoadedComplete"),
  derivedList = "".concat(selectedValueCandidate, "：").concat(sfcVm.tableRows.length, " ").concat(sfcVm.$t("customReport.previewRows"));
return sfcVm.sourceRows > sfcVm.tableRows.length && (derivedList += "，".concat(sfcVm.$t("customReport.previewFromSource"), " ").concat(sfcVm.sourceRows, " ").concat(sfcVm.$t("customReport.previewRecords"))), derivedList;
});
const numericFields = __computed(function() {
return sfcVm.fields.filter(function (entryItemSenary?: DynamicValue) {
  return ["number", "numeric", "integer", "float"].includes(String(entryItemSenary.type).toLowerCase());
});
});
const parameterDefinitions = __computed(function() {
var componentInstance = sfcVm,
  selectedValueCaptured = sfcVm.schema.parameters || sfcVm.schema.parameterDefinitions || [];
return Array.isArray(selectedValueCaptured) ? selectedValueCaptured.filter(function (entryItemSeptenary?: DynamicValue) {
  return entryItemSeptenary && entryItemSeptenary.name;
}).map(function (entryItemOctonary?: DynamicValue) {
  return mergeRecords(mergeRecords({}, entryItemOctonary), {}, {
    options: componentInstance.normaliseParameterOptions(entryItemOctonary.options)
  });
}) : selectedValueCaptured && "object" === typeOfValue(selectedValueCaptured) ? Object.keys(selectedValueCaptured).map(function (entryItemNonary?: DynamicValue) {
  var item9Value = selectedValueCaptured[entryItemNonary];
  return item9Value && "object" === typeOfValue(item9Value) && !Array.isArray(item9Value) ? mergeRecords(mergeRecords({}, item9Value), {}, {
    name: entryItemNonary,
    options: componentInstance.normaliseParameterOptions(item9Value.options)
  }) : {
    name: entryItemNonary,
    label: entryItemNonary,
    default: item9Value,
    options: []
  };
}) : [];
});
const fields = __computed(function() {
return Array.isArray(sfcVm.schema.datasetFields) ? sfcVm.schema.datasetFields : sfcVm.fieldCatalog.length ? sfcVm.fieldCatalog : sfcVm.schema.bindings && sfcVm.schema.bindings.fields || [];
});
const isBandSchema = __computed(function() {
return Number(sfcVm.schema.version) >= 2 && !(!sfcVm.schema.bands || !sfcVm.schema.bands.detail);
});
const isUniverSchema = __computed(function() {
return "univer" === sfcVm.schema.editor && !!sfcVm.schema.workbook;
});
const publishedMode = __computed(function() {
return "published" === sfcVm.$route.query.mode;
});
const layoutDirty = __computed(function() {
if (!sfcVm.runtimeLayoutSnapshot || !sfcVm.runtimeLayoutBaseline) return false;
try {
  return JSON.stringify(sfcVm.runtimeLayoutSnapshot) !== sfcVm.runtimeLayoutBaseline;
} catch (currentValueSecondary: DynamicValue) {
  return true;
}
});
const isExternalDataset = __computed(function() {
return String(sfcVm.dataset || "").startsWith("external:");
});
const header = __computed(function() {
return mergeRecords(mergeRecords({}, {
  title: "",
  subtitle: ""
}), sfcVm.schema.bands && sfcVm.schema.bands.pageHeader || {});
});
const footer = __computed(function() {
return mergeRecords(mergeRecords({}, {
  text: ""
}), sfcVm.schema.bands && sfcVm.schema.bands.pageFooter || {});
});
const detailColumns = __computed(function() {
return sfcVm.isBandSchema && ((sfcVm.schema.bands || {}).detail || {}).columns || [];
});
const staticCells = __computed(function() {
return (sfcVm.schema.cells || []).filter(function (entryItemDenary?: DynamicValue) {
  return "field" !== entryItemDenary.type;
});
});
const sheetStyle = __computed(function() {
var selectedValueCombined = sfcVm.schema.page || {};
return {
  gridTemplateColumns: "repeat(".concat(selectedValueCombined.columns || 12, ", ").concat(selectedValueCombined.colWidth || 120, "px)"),
  gridTemplateRows: "repeat(".concat(selectedValueCombined.rows || 22, ", ").concat(selectedValueCombined.rowHeight || 28, "px)")
};
});
const legacyColumns = __computed(function() {
return (sfcVm.schema.cells || []).filter(function (entryItemAuxiliary?: DynamicValue) {
  return "field" === entryItemAuxiliary.type && entryItemAuxiliary.field;
}).sort(function (leftItem?: DynamicValue, leftItemSecondary?: DynamicValue) {
  return leftItem.col - leftItemSecondary.col;
}).map(function (entryItemAlternate?: DynamicValue) {
  return {
    title: entryItemAlternate.field,
    dataIndex: entryItemAlternate.field,
    key: "".concat(entryItemAlternate.field, "-").concat(entryItemAlternate.col)
  };
});
});
const univerPreview = __computed(function() {
return sfcVm.isUniverSchema ? spreadsheetFormulaEngine.getFirstSheetTableModel(sfcVm.runtimeSchema(), sfcVm.tableRows) : {
  rows: [],
  columnCount: 0
};
});
const exportMatrix = __computed(function() {
var componentInstanceSecondary = sfcVm;
return sfcVm.isUniverSchema ? spreadsheetFormulaEngine.flattenSheetRowsToArray(sfcVm.runtimeSchema(), sfcVm.tableRows) : sfcVm.isBandSchema ? [[sfcVm.header.title || sfcVm.report.name || ""], sfcVm.detailColumns.map(function (entryItemBackup?: DynamicValue) {
  return entryItemBackup.label || entryItemBackup.field;
})].concat(toArray(sfcVm.tableRows.map(function (entryItemCached?: DynamicValue) {
  return componentInstanceSecondary.detailColumns.map(function (entryItemCandidate?: DynamicValue) {
    return entryItemCached[entryItemCandidate.field];
  });
}))) : [[sfcVm.report.name || ""], sfcVm.legacyColumns.map(function (entryItemCaptured?: DynamicValue) {
  return entryItemCaptured.title;
})].concat(toArray(sfcVm.tableRows.map(function (entryItemCombined?: DynamicValue) {
  return componentInstanceSecondary.legacyColumns.map(function (entryItemCompact?: DynamicValue) {
    return entryItemCombined[entryItemCompact.dataIndex];
  });
})));
});
function loadReport() {
return reportruntimeserviceMod.loadReport.apply(sfcVm, arguments as DynamicValue);
}
function normaliseParameterOptions(mapValue) {
return reportqueryMod.normaliseParameterOptions.apply(sfcVm, arguments as DynamicValue);
}
function initialiseParameters(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
return reportqueryMod.initialiseParameters.apply(sfcVm, arguments as DynamicValue);
}
function parameterizedQuery() {
return reportqueryMod.parameterizedQuery.apply(sfcVm, arguments as DynamicValue);
}
function openQueryDialog() {
return reportqueryMod.openQueryDialog.apply(sfcVm, arguments as DynamicValue);
}
function cancelQueryDialog() {
return reportqueryMod.cancelQueryDialog.apply(sfcVm, arguments as DynamicValue);
}
function applyQueryDialog() {
return reportqueryMod.applyQueryDialog.apply(sfcVm, arguments as DynamicValue);
}
function destroyUniverPreview() {
return reportruntimeserviceMod.destroyUniverPreview.apply(sfcVm, arguments as DynamicValue);
}
function mountUniverPreview() {
return reportruntimeserviceMod.mountUniverPreview.apply(sfcVm, arguments as DynamicValue);
}
function cellStyle(colValue) {
return {
  gridColumn: (colValue.col || 0) + 1,
  gridRow: (colValue.row || 0) + 1,
  fontSize: "".concat(colValue.fontSize || 13, "px"),
  textAlign: colValue.align || "left",
  fontWeight: colValue.bold ? 700 : 400,
  color: colValue.color || "#262626",
  background: colValue.background || "#fff"
};
}
function renderCell(recordItem) {
return "formula" === recordItem.type ? sfcVm.evaluate(recordItem.expression) : recordItem.text || "";
}
function evaluate(fieldValueSenary) {
var componentInstanceSeptenary = sfcVm;
return fieldValueSenary ? formulaParser.evaluateFormulaExpression(fieldValueSenary, mergeRecords(mergeRecords({}, formulaParser.createFieldDisplayResolver(sfcVm.tableRows, Number(sfcVm.schema.bindings && sfcVm.schema.bindings.detailRow) || 2, {
  identityFields: [(sfcVm.schema.datasetOptions || {}).externalDataColumn]
})), {}, {
  getName: function (fieldValueSeptenary?: DynamicValue) {
    var execValue = /^(?:param|parameters)\.(.+)$/i.exec(String(fieldValueSeptenary || ""));
    if (execValue) {
      var findValue = Object.keys(componentInstanceSeptenary.parameters || {}).find(function (entryItemDerived?: DynamicValue) {
        return entryItemDerived.toLowerCase() === ((execValue as RegExpExecArray)[1] || "").toLowerCase();
      });
      return void 0 === findValue ? "#NAME?" : componentInstanceSeptenary.parameters[findValue];
    }
    return componentInstanceSeptenary.tableRows.map(function (entryItemDetailed?: DynamicValue) {
      return entryItemDetailed[fieldValueSeptenary];
    }).filter(function (entryItemEffective?: DynamicValue) {
      return null != entryItemEffective && "" !== entryItemEffective;
    });
  }
})) : "";
}
function formatValue(toLocaleStringValue) {
return null == toLocaleStringValue || "" === toLocaleStringValue ? "-" : "object" === typeOfValue(toLocaleStringValue) ? toLocaleStringValue instanceof Date ? toLocaleStringValue.toLocaleString() : JSON.stringify(toLocaleStringValue) : String(toLocaleStringValue);
}
function toggleRuntimeEditing() {
return reportruntimeserviceMod.toggleRuntimeEditing.apply(sfcVm, arguments as DynamicValue);
}
function captureRuntimeLayout() {
return reportruntimeserviceMod.captureRuntimeLayout.apply(sfcVm, arguments as DynamicValue);
}
function saveRuntimeLayout() {
return reportruntimeserviceMod.saveRuntimeLayout.apply(sfcVm, arguments as DynamicValue);
}
function handleExportMenu(recordData) {
return reportexportMod.handleExportMenu.apply(sfcVm, arguments as DynamicValue);
}
function runtimeSchema() {
if (!sfcVm.isUniverSchema) return mergeRecords(mergeRecords({}, sfcVm.schema), {}, {
  parameterValues: mergeRecords({}, sfcVm.parameters)
});
var selectedValueContextual = sfcVm.univerPreviewEditor && "function" == typeof sfcVm.univerPreviewEditor.getWorkbook ? sfcVm.univerPreviewEditor.getWorkbook() : null,
  selectedValueCurrent = selectedValueContextual && "function" == typeof selectedValueContextual.save ? selectedValueContextual.save() : sfcVm.runtimeWorkbook;
return selectedValueCurrent ? mergeRecords(mergeRecords({}, sfcVm.schema), {}, {
  parameterValues: mergeRecords({}, sfcVm.parameters),
  workbook: selectedValueCurrent,
  previewExpanded: true
}) : mergeRecords(mergeRecords({}, sfcVm.schema), {}, {
  parameterValues: mergeRecords({}, sfcVm.parameters)
});
}
function loadData() {
return reportruntimeserviceMod.loadData.apply(sfcVm, arguments as DynamicValue);
}
function scheduleRefresh() {
return reportruntimeserviceMod.scheduleRefresh.apply(sfcVm, arguments as DynamicValue);
}
function clearRefreshTimer() {
return reportruntimeserviceMod.clearRefreshTimer.apply(sfcVm, arguments as DynamicValue);
}
function downloadText(fieldValueOctonary, fieldValueNonary, fieldValueDenary) {
return reportexportMod.downloadText.apply(sfcVm, arguments as DynamicValue);
}
function exportMatrixForText() {
return reportexportMod.exportMatrixForText.apply(sfcVm, arguments as DynamicValue);
}
function exportReport(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
return reportexportMod.exportReport.apply(sfcVm, arguments as DynamicValue);
}
function printReport(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
return reportexportMod.printReport.apply(sfcVm, arguments as DynamicValue);
}
const __state: Record<string, DynamicValue> = {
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
const __refsList: Record<string, DynamicValue> = { "univerPreviewContainer": __ref_univerPreviewContainer, "univerPreviewOverlay": __ref_univerPreviewOverlay };
const __refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = __refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && __refsList[key]) { __refsList[key].value = value; return true; } return false; } });
const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) { (target as DynamicValue)[key] = value; return true; }
      if (!(key in target)) { target[key] = value; return true; }
    }
    return true;
  }
});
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
__watch(() => __getPath(sfcVm, "$route.params.uuid"), function(newValue: DynamicValue, oldValue: DynamicValue) {
sfcVm.loadReport();
});
__watch(() => __getPath(sfcVm, "$route.query.mode"), function(newValue: DynamicValue, oldValue: DynamicValue) {
sfcVm.loadReport();
});
__onMounted(function() {
sfcVm.loadReport();
});
__onActivated(function() {
sfcVm.reportLoaded && sfcVm.loadReport();
});
__onBeforeUnmount(function() {
sfcVm.reportLoadGeneration += 1;
sfcVm.dataGeneration += 1;
sfcVm.clearRefreshTimer();
sfcVm.destroyUniverPreview();
});
defineExpose(sfcVm);
</script>
<style src="@/styles/views/reporting/CustomReportPreview.css"></style>
