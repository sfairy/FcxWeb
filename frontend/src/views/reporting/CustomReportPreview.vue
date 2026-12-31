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
                  <a-icon type="down">
                  </a-icon>
                </a-button>
                <a-menu slot="overlay" @click="handleExportMenu">
                  <a-menu-item key="xlsx">
                    {{ $t('customReport.previewExportExcel') }}</a-menu-item>
                    <a-menu-item key="csv">
                      {{ $t('customReport.previewExportCSV') }}</a-menu-item>
                      <a-menu-item key="json">
                        {{ $t('customReport.previewExportJSON') }}</a-menu-item>
                        <a-menu-item key="pdf">
                          {{ $t('customReport.previewExportPDF') }}</a-menu-item>
                        </a-menu>
                      </a-dropdown>
                      <a-button icon="printer" :disabled="!canOutput" @click="printReport">
                        {{ $t('customReport.previewPrint') }}</a-button>
                      </div>
                      <a-modal :title="$t('customReport.menuData')" width="min(980px, calc(100vw - 32px))" :footer="null" wrap-class-name="custom-report-dialog" v-model="showQueryModal" @cancel="cancelQueryDialog">
                        <template v-if="parameterDefinitions.length">
                          <div class="preview-parameters">
                            <div class="preview-parameters-title">
                              {{ $t('customReport.runtimeRunParams') }}</div>
                              <div class="preview-parameters-grid">
                                <template v-for="item in parameterDefinitions">
                                  <div class="preview-parameter" :key="item.name">
                                    <span class="preview-parameter-label">
                                      {{ item.label||item.name }}
                                      <template v-if="item.required">
                                        <em>
                                          *</em>
                                        </template>
                                      </span>
                                      <template v-if="item.options&amp;&amp;item.options.length">
                                        <a-select class="preview-parameter-control" size="small" allow-clear="" :mode="'multiselect'===String(item.type||'').toLowerCase()?'multiple':void 0" v-model="parameters[item.name]">
                                          <template v-for="item in item.options">
                                            <a-select-option :value="void 0!==item.value?item.value:item" :key="String(void 0!==item.value?item.value:item)">
                                              {{ void 0!==item.label?item.label:item }}</a-select-option>
                                            </template>
                                          </a-select>
                                        </template>
                                        <template v-else>
                                          <template v-if="'boolean'===String(item.type||'').toLowerCase()">
                                            <a-switch size="small" v-model="parameters[item.name]">
                                            </a-switch>
                                          </template>
                                          <template v-else>
                                            <template v-if="['number','integer','float'].includes(String(item.type||'').toLowerCase())">
                                              <a-input-number class="preview-parameter-control" size="small" v-model="parameters[item.name]">
                                              </a-input-number>
                                            </template>
                                            <template v-else>
                                              <template v-if="['date','datetime','date-time'].includes(String(item.type||'').toLowerCase())">
                                                <a-date-picker class="preview-parameter-control" size="small" :show-time="'date'!==String(item.type||'').toLowerCase()" :value-format="'date'===String(item.type||'').toLowerCase()?'YYYY-MM-DD':'YYYY-MM-DD HH:mm:ss'" v-model="parameters[item.name]">
                                                </a-date-picker>
                                              </template>
                                              <template v-else>
                                                <a-input class="preview-parameter-control" size="small" v-model="parameters[item.name]">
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
                                      <a-select size="small" :disabled="'none'===query.aggregate" v-model="query.groupBy">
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
                                                  <a-select size="small" v-model="query.aggregate">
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
                                                                      <a-select size="small" :disabled="'none'===query.aggregate||'count'===query.aggregate" v-model="query.aggregateField">
                                                                        <template v-for="item in numericFields">
                                                                          <a-select-option :value="item.name" :key="item.name">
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
                                                                                          <template v-for="item in detailColumns">
                                                                                            <th :style="{width:''.concat(item.width,'px'),textAlign:item.align}" :key="item.id">
                                                                                              {{ item.label||item.field }}</th>
                                                                                            </template>
                                                                                          </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                          <template v-for="item in tableRows">
                                                                                            <tr :key="item._row">
                                                                                              <template v-for="item in detailColumns">
                                                                                                <td :style="{textAlign:item.align}" :key="''.concat(item._row,'-').concat(item.id)">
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
                                                                                              <div class="univer-preview-container" ref="univerPreviewContainer">
                                                                                              </div>
                                                                                              <div class="univer-preview-overlay" ref="univerPreviewOverlay">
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
                                                                                              <template v-for="item in staticCells">
                                                                                                <div class="report-cell" :style="cellStyle(item)" :key="item.key">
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

<script>import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import ReportQueryControlsComponent from "@/components/report/ReportQueryControls.vue";
import CustomReportExternalControlsComponent from "@/components/report/CustomReportExternalControls.vue";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as spreadsheetFormulaEngine from "@/utils/modules/SpreadsheetFormulaEngine";
import * as chartRangeOptions from "@/utils/modules/ChartRangeOptions";
import * as historyDataSeries from "@/utils/modules/HistoryDataSeries";
import * as formulaParser from "@/utils/modules/FormulaParser";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
import * as reportExcelExporter from "@/utils/modules/ReportExcelExporter";
function stringResult(itemValue) {
  return String(null == itemValue ? "" : itemValue).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function formattedText(rgbValue) {
  var selectedValue = rgbValue && "object" === typeofValue(rgbValue) ? rgbValue.rgb : rgbValue;
  return "string" == typeof selectedValue ? selectedValue : "";
}
var a2Record = {
    A2: 420,
    A3: 297,
    A4: 210,
    A5: 148,
    A6: 105,
    Letter: 216
  },
  a2RecordSecondary = {
    A2: 594,
    A3: 420,
    A4: 297,
    A5: 210,
    A6: 148,
    Letter: 279
  };
function keysResult(columnDataValue) {
  var selectedValueSecondary = columnDataValue && columnDataValue.columnData ? columnDataValue.columnData : {},
    localValue = -1;
  return Object.keys(columnDataValue && columnDataValue.cellData ? columnDataValue.cellData : {}).forEach(function (entryItem) {
    Object.keys(columnDataValue.cellData[entryItem] || {}).forEach(function (entryItemSecondary) {
      localValue = Math.max(localValue, Number(entryItemSecondary));
    });
  }), Object.keys(selectedValueSecondary).forEach(function (entryItemTertiary) {
    localValue = Math.max(localValue, Number(entryItemTertiary));
  }), (Array.isArray(columnDataValue && columnDataValue.mergeData) ? columnDataValue.mergeData : []).forEach(function (entryItemQuaternary) {
    localValue = Math.max(localValue, Number(entryItemQuaternary.endColumn));
  }), localValue < 0 ? [] : Array.from({
    length: localValue + 1
  }, function (currentValue, itemIndex) {
    return Math.max(Number((selectedValueSecondary[itemIndex] || selectedValueSecondary[String(itemIndex)] || {}).w || columnDataValue && columnDataValue.defaultColumnWidth || 120), 48);
  });
}
function functionResult(fieldValue, entryValue) {
  return function (stylesValue, itemIndexSecondary) {
    if (!itemIndexSecondary) return {};
    if ("object" === typeofValue(itemIndexSecondary)) return itemIndexSecondary;
    var selectedValueTertiary = stylesValue.styles || {};
    return Array.isArray(selectedValueTertiary) ? selectedValueTertiary[Number(itemIndexSecondary)] || {} : selectedValueTertiary[itemIndexSecondary] || selectedValueTertiary[String(itemIndexSecondary)] || selectedValueTertiary[Number(itemIndexSecondary)] || {};
  }(fieldValue, entryValue);
}
function keysResultSecondary(dataValue, optionValue, inputValue, resultValue) {
  var computedValue = extendsHelper(extendsHelper(extendsHelper({}, functionResult(dataValue, resultValue)), functionResult(dataValue, inputValue)), functionResult(dataValue, optionValue)),
    itemList = [],
    selectedValueQuaternary = computedValue.ff || computedValue.eastAsiaFontFamily,
    computedValueSecondary = formattedText(computedValue.cl),
    computedValueTertiary = formattedText(computedValue.bg),
    memberValue = {
      1: "left",
      2: "center",
      3: "right"
    }[computedValue.ht],
    memberValueSecondary = {
      1: "top",
      2: "middle",
      3: "bottom"
    }[computedValue.vt];
  selectedValueQuaternary && itemList.push("font-family:".concat(stringResult(selectedValueQuaternary)));
  computedValue.fs && itemList.push("font-size:".concat(Number(computedValue.fs), "pt"));
  computedValue.bl === 1 && itemList.push("font-weight:700");
  computedValue.it === 1 && itemList.push("font-style:italic");
  computedValueSecondary && itemList.push("color:".concat(stringResult(computedValueSecondary)));
  computedValueTertiary && itemList.push("background-color:".concat(stringResult(computedValueTertiary)));
  memberValue && itemList.push("text-align:".concat(memberValue));
  memberValueSecondary && itemList.push("vertical-align:".concat(memberValueSecondary));
  computedValue.tb === 3 && itemList.push("white-space:normal;word-break:break-word");
  computedValue.ul && computedValue.ul.s === 1 && itemList.push("text-decoration:underline");
  computedValue.st && computedValue.st.s === 1 && itemList.push("text-decoration:line-through");
  var tRecord = {
    t: "top",
    r: "right",
    b: "bottom",
    l: "left"
  };
  return Object.keys(tRecord).forEach(function (entryItemQuinary) {
    var selectedValueQuinary = computedValue.bd && computedValue.bd[entryItemQuinary];
    if (selectedValueQuinary && selectedValueQuinary.s) {
      var selectedValueSenary = formattedText(selectedValueQuinary.cl) || "#d9dfe8";
      itemList.push("border-".concat(tRecord[entryItemQuinary], ":1px solid ").concat(stringResult(selectedValueSenary)));
    }
  }), itemList.join(";");
}
function resolveValue(vValue) {
  return vValue ? Object.prototype.hasOwnProperty.call(vValue, "v") && null !== vValue.v && void 0 !== vValue.v ? "object" === typeofValue(vValue.v) ? JSON.stringify(vValue.v) : String(vValue.v) : vValue.p && vValue.p.body && "string" == typeof vValue.p.body.dataStream ? vValue.p.body.dataStream.replace(/\r\n$/, "") : vValue.f || "" : "";
}
function numberResult(rowHeaderValue, freeformValue, cellValue, rowValue, payloadValue, fieldValueSecondary) {
  var selectedValueSeptenary = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
  if (!freeformValue || freeformValue.freeform) {
    if (!freeformValue) return "left:0;top:0;width:".concat(payloadValue, "px;height:").concat(fieldValueSecondary, "px");
    var maxValue = Math.max(Number(rowHeaderValue.rowHeader && rowHeaderValue.rowHeader.width) || 46, 0),
      maxValueSecondary = Math.max(Number(rowHeaderValue.columnHeader && rowHeaderValue.columnHeader.height) || 20, 0),
      computedValueQuaternary = Number(freeformValue.left) - maxValue,
      computedValueQuinary = Number(freeformValue.top) - maxValueSecondary,
      selectedValueOctonary = Number(freeformValue.width) || payloadValue,
      selectedValueNonary = Number(freeformValue.height) || fieldValueSecondary;
    return "left:".concat(computedValueQuaternary, "px;top:").concat(computedValueQuinary, "px;width:").concat(selectedValueOctonary, "px;height:").concat(selectedValueNonary, "px");
  }
  var selectedValueDenary = rowHeaderValue.rowData || {},
    selectedValueAuxiliary = rowHeaderValue.columnData || {},
    maxValueTertiary = Math.max(Number(freeformValue.row) || 0, 0),
    maxValueQuaternary = Math.max(Number(cellValue) || 0, 0);
  !selectedValueSeptenary && maxValueTertiary > maxValueQuaternary && (maxValueTertiary += Math.max((Number(rowValue) || 1) - 1, 0));
  for (var maxValueQuinary = Math.max(Number(freeformValue.column) || 0, 0), maxValueSenary = Math.max(Number(freeformValue.rowSpan) || 1, 1), maxValueSeptenary = Math.max(Number(freeformValue.columnSpan) || 1, 1), handleAction = function (fieldValueTertiary) {
      var selectedValueCached = selectedValueDenary[fieldValueTertiary] || selectedValueDenary[String(fieldValueTertiary)] || {};
      return Number(selectedValueCached.hd) === 1 ? 0 : Math.max(Number(selectedValueCached.h || rowHeaderValue.defaultRowHeight) || 28, 1);
    }, handleActionSecondary = function (fieldValueQuaternary) {
      return Math.max(Number((selectedValueAuxiliary[fieldValueQuaternary] || {}).w || rowHeaderValue.defaultColumnWidth) || 120, 1);
    }, numericValue = 0, numericValueSecondary = 0, numericValueTertiary = 0, numericValueQuaternary = 0, numericValueQuinary = 0; numericValueQuinary < maxValueTertiary; numericValueQuinary += 1) numericValue += handleAction(numericValueQuinary);
  for (var numericValueSenary = 0; numericValueSenary < maxValueSenary; numericValueSenary += 1) numericValueTertiary += handleAction(maxValueTertiary + numericValueSenary);
  for (var numericValueSeptenary = 0; numericValueSeptenary < maxValueQuinary; numericValueSeptenary += 1) numericValueSecondary += handleActionSecondary(numericValueSeptenary);
  for (var numericValueOctonary = 0; numericValueOctonary < maxValueSeptenary; numericValueOctonary += 1) numericValueQuaternary += handleActionSecondary(maxValueQuinary + numericValueOctonary);
  var selectedValueAlternate = Number(freeformValue.width) || numericValueQuaternary || payloadValue,
    selectedValueBackup = Number(freeformValue.height) || numericValueTertiary || fieldValueSecondary;
  return "left:".concat(numericValueSecondary, "px;top:").concat(numericValue, "px;width:").concat(selectedValueAlternate, "px;height:").concat(selectedValueBackup, "px");
}
export default {
  name: "CustomReportPreview",
  components: {
    ReportQueryControls: ReportQueryControlsComponent,
    CustomReportExternalControls: CustomReportExternalControlsComponent
  },
  data: function () {
    return {
      report: {},
      schema: {},
      fieldCatalog: [],
      rawRows: [],
      tableRows: [],
      dataset: "history",
      loading: false,
      exporting: false,
      runtimeEditing: false,
      savingLayout: false,
      refreshTimer: null,
      univerPreviewEditor: null,
      univerReady: false,
      previewGeneration: 0,
      reportLoaded: false,
      reportLoadingPromise: null,
      reportLoadGeneration: 0,
      dataGeneration: 0,
      viewActive: true,
      loadedReportKey: "",
      dataLoaded: false,
      queryError: "",
      queryTruncated: false,
      sourceRows: 0,
      resultSignature: "",
      runtimeWorkbook: null,
      runtimeLayoutSnapshot: null,
      runtimeLayoutBaseline: "",
      showQueryModal: false,
      queryDialogSnapshot: null,
      query: {
        deviceUuids: [],
        dataUuids: [],
        range: "last24h",
        limit: 200,
        groupBy: "none",
        aggregate: "none",
        aggregateField: "dataValue",
        sampleIntervalSeconds: 0
      },
      parameters: {}
    };
  },
  computed: {
    queryDirty: function () {
      return this.dataLoaded && this.resultSignature !== JSON.stringify([this.query, this.parameters]);
    },
    canOutput: function () {
      return this.dataLoaded && !this.loading && !this.queryError && !this.queryDirty && !this.exporting;
    },
    queryStatus: function () {
      if (this.loading) return this.$t("customReport.previewQuerying");
      if (this.queryError) return this.$t("customReport.previewQueryFailed");
      if (!this.dataLoaded) return this.$t("customReport.previewNotQueried");
      var selectedValueCandidate = this.queryTruncated ? this.$t("customReport.previewLoadedPartial") : this.$t("customReport.previewLoadedComplete"),
        derivedList = "".concat(selectedValueCandidate, "：").concat(this.tableRows.length, " ").concat(this.$t("customReport.previewRows"));
      return this.sourceRows > this.tableRows.length && (derivedList += "，".concat(this.$t("customReport.previewFromSource"), " ").concat(this.sourceRows, " ").concat(this.$t("customReport.previewRecords"))), derivedList;
    },
    numericFields: function () {
      return this.fields.filter(function (entryItemSenary) {
        return ["number", "numeric", "integer", "float"].includes(String(entryItemSenary.type).toLowerCase());
      });
    },
    parameterDefinitions: function () {
      var componentInstance = this,
        selectedValueCaptured = this.schema.parameters || this.schema.parameterDefinitions || [];
      return Array.isArray(selectedValueCaptured) ? selectedValueCaptured.filter(function (entryItemSeptenary) {
        return entryItemSeptenary && entryItemSeptenary.name;
      }).map(function (entryItemOctonary) {
        return extendsHelper(extendsHelper({}, entryItemOctonary), {}, {
          options: componentInstance.normaliseParameterOptions(entryItemOctonary.options)
        });
      }) : selectedValueCaptured && "object" === typeofValue(selectedValueCaptured) ? Object.keys(selectedValueCaptured).map(function (entryItemNonary) {
        var item9Value = selectedValueCaptured[entryItemNonary];
        return item9Value && "object" === typeofValue(item9Value) && !Array.isArray(item9Value) ? extendsHelper(extendsHelper({}, item9Value), {}, {
          name: entryItemNonary,
          options: componentInstance.normaliseParameterOptions(item9Value.options)
        }) : {
          name: entryItemNonary,
          label: entryItemNonary,
          default: item9Value,
          options: []
        };
      }) : [];
    },
    fields: function () {
      return Array.isArray(this.schema.datasetFields) ? this.schema.datasetFields : this.fieldCatalog.length ? this.fieldCatalog : this.schema.bindings && this.schema.bindings.fields || [];
    },
    isBandSchema: function () {
      return Number(this.schema.version) >= 2 && !(!this.schema.bands || !this.schema.bands.detail);
    },
    isUniverSchema: function () {
      return "univer" === this.schema.editor && !!this.schema.workbook;
    },
    publishedMode: function () {
      return "published" === this.$route.query.mode;
    },
    layoutDirty: function () {
      if (!this.runtimeLayoutSnapshot || !this.runtimeLayoutBaseline) return false;
      try {
        return JSON.stringify(this.runtimeLayoutSnapshot) !== this.runtimeLayoutBaseline;
      } catch (currentValueSecondary) {
        return true;
      }
    },
    isExternalDataset: function () {
      return String(this.dataset || "").startsWith("external:");
    },
    header: function () {
      return extendsHelper(extendsHelper({}, {
        title: "",
        subtitle: ""
      }), this.schema.bands && this.schema.bands.pageHeader || {});
    },
    footer: function () {
      return extendsHelper(extendsHelper({}, {
        text: ""
      }), this.schema.bands && this.schema.bands.pageFooter || {});
    },
    detailColumns: function () {
      return this.isBandSchema && ((this.schema.bands || {}).detail || {}).columns || [];
    },
    staticCells: function () {
      return (this.schema.cells || []).filter(function (entryItemDenary) {
        return "field" !== entryItemDenary.type;
      });
    },
    sheetStyle: function () {
      var selectedValueCombined = this.schema.page || {};
      return {
        gridTemplateColumns: "repeat(".concat(selectedValueCombined.columns || 12, ", ").concat(selectedValueCombined.colWidth || 120, "px)"),
        gridTemplateRows: "repeat(".concat(selectedValueCombined.rows || 22, ", ").concat(selectedValueCombined.rowHeight || 28, "px)")
      };
    },
    legacyColumns: function () {
      return (this.schema.cells || []).filter(function (entryItemAuxiliary) {
        return "field" === entryItemAuxiliary.type && entryItemAuxiliary.field;
      }).sort(function (leftItem, leftItemSecondary) {
        return leftItem.col - leftItemSecondary.col;
      }).map(function (entryItemAlternate) {
        return {
          title: entryItemAlternate.field,
          dataIndex: entryItemAlternate.field,
          key: "".concat(entryItemAlternate.field, "-").concat(entryItemAlternate.col)
        };
      });
    },
    univerPreview: function () {
      return this.isUniverSchema ? spreadsheetFormulaEngine.getFirstSheetTableModel(this.runtimeSchema(), this.tableRows) : {
        rows: [],
        columnCount: 0
      };
    },
    exportMatrix: function () {
      var componentInstanceSecondary = this;
      return this.isUniverSchema ? spreadsheetFormulaEngine.flattenSheetRowsToArray(this.runtimeSchema(), this.tableRows) : this.isBandSchema ? [[this.header.title || this.report.name || ""], this.detailColumns.map(function (entryItemBackup) {
        return entryItemBackup.label || entryItemBackup.field;
      })].concat(toConsumableArray(this.tableRows.map(function (entryItemCached) {
        return componentInstanceSecondary.detailColumns.map(function (entryItemCandidate) {
          return entryItemCached[entryItemCandidate.field];
        });
      }))) : [[this.report.name || ""], this.legacyColumns.map(function (entryItemCaptured) {
        return entryItemCaptured.title;
      })].concat(toConsumableArray(this.tableRows.map(function (entryItemCombined) {
        return componentInstanceSecondary.legacyColumns.map(function (entryItemCompact) {
          return entryItemCombined[entryItemCompact.dataIndex];
        });
      })));
    }
  },
  mounted: function () {
    this.loadReport();
  },
  activated: function () {
    this.reportLoaded && this.loadReport();
  },
  watch: {
    "$route.params.uuid": function () {
      this.loadReport();
    },
    "$route.query.mode": function () {
      this.loadReport();
    }
  },
  beforeDestroy: function () {
    this.reportLoadGeneration += 1;
    this.dataGeneration += 1;
    this.clearRefreshTimer();
    this.destroyUniverPreview();
  },
  methods: {
    loadReport: function () {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
        var currentValueTertiary, currentValueQuaternary;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return currentValueTertiary = componentInstanceTertiary.reportLoadGeneration + 1, componentInstanceTertiary.reportLoadGeneration = currentValueTertiary, componentInstanceTertiary.dataGeneration += 1, componentInstanceTertiary.loading = false, componentInstanceTertiary.clearRefreshTimer(), componentInstanceTertiary.runtimeEditing = false, componentInstanceTertiary.runtimeWorkbook = null, componentInstanceTertiary.runtimeLayoutSnapshot = null, componentInstanceTertiary.runtimeLayoutBaseline = "", componentInstanceTertiary.showQueryModal = false, componentInstanceTertiary.queryDialogSnapshot = null, currentValueQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary() {
                var currentValueQuinary, currentValueSenary, currentValueSeptenary, currentValueOctonary, currentValueNonary;
                return regeneratorRuntime.a().wrap(function (iteratorState) {
                  for (;;) switch (iteratorState.prev = iteratorState.next) {
                    case 0:
                      return componentInstanceTertiary.reportLoaded = false, componentInstanceTertiary.dataLoaded = false, componentInstanceTertiary.queryError = "", componentInstanceTertiary.queryTruncated = false, componentInstanceTertiary.sourceRows = 0, componentInstanceTertiary.resultSignature = "", componentInstanceTertiary.rawRows = [], componentInstanceTertiary.tableRows = [], componentInstanceTertiary.destroyUniverPreview(), iteratorState.next = 11, customReportApi.customReportTemplateSecondary(componentInstanceTertiary.$route.params.uuid);
                    case 11:
                      if (currentValueQuinary = iteratorState.sent, currentValueTertiary === componentInstanceTertiary.reportLoadGeneration) {
                        iteratorState.next = 14;
                        break;
                      }
                      return iteratorState.abrupt("return");
                    case 14:
                      componentInstanceTertiary.report = currentValueQuinary.data && currentValueQuinary.data.data ? currentValueQuinary.data.data : {};
                      try {
                        componentInstanceTertiary.schema = JSON.parse(componentInstanceTertiary.report.schema || "{}");
                      } catch (currentValueDenary) {
                        componentInstanceTertiary.schema = {};
                      }
                      if ("published" !== componentInstanceTertiary.$route.query.mode) {
                        iteratorState.next = 26;
                        break;
                      }
                      return iteratorState.next = 19, customReportApi.customReportTemplateSeptenary(componentInstanceTertiary.report.uuid);
                    case 19:
                      if (currentValueSenary = iteratorState.sent, currentValueTertiary === componentInstanceTertiary.reportLoadGeneration) {
                        iteratorState.next = 22;
                        break;
                      }
                      return iteratorState.abrupt("return");
                    case 22:
                      if ((currentValueSeptenary = currentValueSenary && currentValueSenary.data) && Number(currentValueSeptenary.code) === 0 && currentValueSeptenary.data) {
                        iteratorState.next = 25;
                        break;
                      }
                      throw new Error(componentInstanceTertiary.$t("customReport.previewVersionReadFailed"));
                    case 25:
                      componentInstanceTertiary.schema = "string" == typeof currentValueSeptenary.data.schema ? JSON.parse(currentValueSeptenary.data.schema) : currentValueSeptenary.data.schema;
                    case 26:
                      return componentInstanceTertiary.savedWorkbookSnapshot = "", currentValueOctonary = componentInstanceTertiary.schema.datasetOptions || {}, componentInstanceTertiary.dataset = componentInstanceTertiary.schema.dataset || "history", componentInstanceTertiary.initialiseParameters(currentValueOctonary), componentInstanceTertiary.query = extendsHelper(extendsHelper(extendsHelper({}, componentInstanceTertiary.query), currentValueOctonary), {}, {
                        deviceUuids: currentValueOctonary.deviceUuids || currentValueOctonary.deviceUuidsText || [],
                        dataUuids: currentValueOctonary.dataUuids || currentValueOctonary.dataUuidsText || [],
                        range: currentValueOctonary.range || "last24h",
                        limit: Number(currentValueOctonary.limit) || 200
                      }), delete componentInstanceTertiary.query.deviceUuidsText, delete componentInstanceTertiary.query.dataUuidsText, iteratorState.prev = 33, iteratorState.next = 36, customReportApi.customReportDatasetFields(componentInstanceTertiary.dataset, {
                        table: componentInstanceTertiary.query.externalTable
                      });
                    case 36:
                      currentValueNonary = iteratorState.sent;
                      componentInstanceTertiary.fieldCatalog = currentValueNonary.data && Array.isArray(currentValueNonary.data.fields) ? currentValueNonary.data.fields : [];
                      iteratorState.next = 43;
                      break;
                    case 40:
                      iteratorState.prev = 40;
                      iteratorState.t0 = iteratorState.catch(33);
                      componentInstanceTertiary.fieldCatalog = [];
                    case 43:
                      if (currentValueTertiary === componentInstanceTertiary.reportLoadGeneration) {
                        iteratorState.next = 45;
                        break;
                      }
                      return iteratorState.abrupt("return");
                    case 45:
                      return iteratorState.next = 47, componentInstanceTertiary.loadData();
                    case 47:
                      if (currentValueTertiary === componentInstanceTertiary.reportLoadGeneration) {
                        iteratorState.next = 49;
                        break;
                      }
                      return iteratorState.abrupt("return");
                    case 49:
                      componentInstanceTertiary.scheduleRefresh();
                      componentInstanceTertiary.reportLoaded = true;
                    case 51:
                    case "end":
                      return iteratorState.stop();
                  }
                }, resolveValueTertiary, null, [[33, 40]]);
              }))(), componentInstanceTertiary.reportLoadingPromise = currentValueQuaternary, prevValue.prev = 13, prevValue.next = 16, currentValueQuaternary;
            case 16:
              prevValue.next = 21;
              break;
            case 18:
              prevValue.prev = 18;
              prevValue.t0 = prevValue.catch(13);
              componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("customReport.previewLoadFailed"));
            case 21:
              return prevValue.prev = 21, componentInstanceTertiary.reportLoadingPromise === currentValueQuaternary && (componentInstanceTertiary.reportLoadingPromise = null), prevValue.finish(21);
            case 24:
            case "end":
              return prevValue.stop();
          }
        }, resolveValueSecondary, null, [[13, 18, 21, 24]]);
      }))();
    },
    normaliseParameterOptions: function (mapValue) {
      return Array.isArray(mapValue) ? mapValue.map(function (entryItemComputed) {
        return entryItemComputed && "object" === typeofValue(entryItemComputed) ? entryItemComputed : {
          value: entryItemComputed,
          label: entryItemComputed
        };
      }) : [];
    },
    initialiseParameters: function () {
      var selectedValueCompact = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        resultRecord = {};
      this.parameterDefinitions.forEach(function (entryItemContextual) {
        var selectedValueComputed = void 0 !== selectedValueCompact[entryItemContextual.name] ? selectedValueCompact[entryItemContextual.name] : void 0 !== entryItemContextual.defaultValue ? entryItemContextual.defaultValue : void 0 !== entryItemContextual.default ? entryItemContextual.default : entryItemContextual.value;
        "multiselect" === String(entryItemContextual.type || "").toLowerCase() && "string" == typeof selectedValueComputed ? resultRecord[entryItemContextual.name] = selectedValueComputed.split(/[,，\n]/).map(function (entryItemCurrent) {
          return entryItemCurrent.trim();
        }).filter(Boolean) : resultRecord[entryItemContextual.name] = void 0 === selectedValueComputed ? "boolean" !== String(entryItemContextual.type || "").toLowerCase() && "" : selectedValueComputed;
      });
      this.parameters = resultRecord;
    },
    parameterizedQuery: function () {
      var componentInstanceQuaternary = this;
      return Object.keys(this.parameters || {}).reduce(function (accumulator, currentItem) {
        var currentItemValue = componentInstanceQuaternary.parameters[currentItem];
        return null == currentItemValue || "" === currentItemValue ? accumulator : extendsHelper(extendsHelper({}, accumulator), {}, objectSpread({}, currentItem, currentItemValue));
      }, extendsHelper({}, this.query));
    },
    openQueryDialog: function () {
      this.queryDialogSnapshot = {
        query: JSON.parse(JSON.stringify(this.query)),
        parameters: JSON.parse(JSON.stringify(this.parameters))
      };
      this.showQueryModal = true;
    },
    cancelQueryDialog: function () {
      this.loading && (this.dataGeneration += 1, this.loading = false);
      this.queryDialogSnapshot && (this.query = this.queryDialogSnapshot.query, this.parameters = this.queryDialogSnapshot.parameters);
      this.queryDialogSnapshot = null;
      this.showQueryModal = false;
    },
    applyQueryDialog: function () {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary() {
        var currentValueAuxiliary;
        return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              return currentValueAuxiliary = componentInstanceQuinary.queryDialogSnapshot, iteratorStateSecondary.next = 3, componentInstanceQuinary.loadData();
            case 3:
              if (iteratorStateSecondary.t0 = iteratorStateSecondary.sent, !iteratorStateSecondary.t0) {
                iteratorStateSecondary.next = 6;
                break;
              }
              iteratorStateSecondary.t0 = componentInstanceQuinary.queryDialogSnapshot === currentValueAuxiliary;
            case 6:
              if (!iteratorStateSecondary.t0) {
                iteratorStateSecondary.next = 9;
                break;
              }
              componentInstanceQuinary.queryDialogSnapshot = null;
              componentInstanceQuinary.showQueryModal = false;
            case 9:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueQuaternary);
      }))();
    },
    destroyUniverPreview: function () {
      this.previewGeneration += 1;
      this.univerPreviewEditor && (this.univerPreviewEditor.destroy(), this.univerPreviewEditor = null);
      this.univerReady = false;
    },
    mountUniverPreview: function () {
      var componentInstanceSenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary() {
        var currentValueAlternate, currentValueBackup, currentValueCached, currentValueCandidate;
        return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              if (componentInstanceSenary.isUniverSchema) {
                iteratorStateTertiary.next = 2;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 2:
              return iteratorStateTertiary.next = 4, componentInstanceSenary.$nextTick();
            case 4:
              if (componentInstanceSenary.$refs.univerPreviewContainer) {
                iteratorStateTertiary.next = 6;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 6:
              return currentValueAlternate = componentInstanceSenary.previewGeneration + 1, componentInstanceSenary.previewGeneration = currentValueAlternate, componentInstanceSenary.univerPreviewEditor && (componentInstanceSenary.univerPreviewEditor.destroy(), componentInstanceSenary.univerPreviewEditor = null), componentInstanceSenary.univerReady = false, componentInstanceSenary.$refs.univerPreviewContainer.innerHTML = "", iteratorStateTertiary.prev = 11, iteratorStateTertiary.next = 14, Promise.resolve(module_447a);
            case 14:
              return currentValueBackup = iteratorStateTertiary.sent, currentValueCached = currentValueBackup.createReportPreview, iteratorStateTertiary.next = 18, currentValueCached(componentInstanceSenary.$refs.univerPreviewContainer, componentInstanceSenary.runtimeLayoutSnapshot || componentInstanceSenary.runtimeWorkbook ? extendsHelper(extendsHelper(extendsHelper({}, componentInstanceSenary.schema), componentInstanceSenary.runtimeLayoutSnapshot || {}), {}, {
                workbook: componentInstanceSenary.runtimeWorkbook || componentInstanceSenary.runtimeLayoutSnapshot && componentInstanceSenary.runtimeLayoutSnapshot.workbook || componentInstanceSenary.schema.workbook,
                previewExpanded: true
              }) : componentInstanceSenary.schema, componentInstanceSenary.tableRows, {
                overlayContainer: componentInstanceSenary.$refs.univerPreviewOverlay,
                editable: componentInstanceSenary.runtimeEditing,
                onWarn: function (fieldValueQuinary) {
                  return componentInstanceSenary.$message.warning(String(fieldValueQuinary || "").replace(/^\[Univer\] /, ""), 3);
                }
              });
            case 18:
              if (currentValueCandidate = iteratorStateTertiary.sent, currentValueAlternate === componentInstanceSenary.previewGeneration) {
                iteratorStateTertiary.next = 22;
                break;
              }
              return currentValueCandidate.destroy(), iteratorStateTertiary.abrupt("return");
            case 22:
              componentInstanceSenary.univerPreviewEditor = currentValueCandidate;
              componentInstanceSenary.univerReady = true;
              iteratorStateTertiary.next = 29;
              break;
            case 26:
              iteratorStateTertiary.prev = 26;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(11);
              componentInstanceSenary.$message.error(componentInstanceSenary.$t("customReport.previewPreviewLoadFailed"));
            case 29:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuinary, null, [[11, 26]]);
      }))();
    },
    cellStyle: function (colValue) {
      return {
        gridColumn: (colValue.col || 0) + 1,
        gridRow: (colValue.row || 0) + 1,
        fontSize: "".concat(colValue.fontSize || 13, "px"),
        textAlign: colValue.align || "left",
        fontWeight: colValue.bold ? 700 : 400,
        color: colValue.color || "#262626",
        background: colValue.background || "#fff"
      };
    },
    renderCell: function (recordItem) {
      return "formula" === recordItem.type ? this.evaluate(recordItem.expression) : recordItem.text || "";
    },
    evaluate: function (fieldValueSenary) {
      var componentInstanceSeptenary = this;
      return fieldValueSenary ? formulaParser.evaluateFormulaExpression(fieldValueSenary, extendsHelper(extendsHelper({}, formulaParser.createFieldDisplayResolver(this.tableRows, Number(this.schema.bindings && this.schema.bindings.detailRow) || 2, {
        identityFields: [(this.schema.datasetOptions || {}).externalDataColumn]
      })), {}, {
        getName: function (fieldValueSeptenary) {
          var execValue = /^(?:param|parameters)\.(.+)$/i.exec(String(fieldValueSeptenary || ""));
          if (execValue) {
            var findValue = Object.keys(componentInstanceSeptenary.parameters || {}).find(function (entryItemDerived) {
              return entryItemDerived.toLowerCase() === execValue[1].toLowerCase();
            });
            return void 0 === findValue ? "#NAME?" : componentInstanceSeptenary.parameters[findValue];
          }
          return componentInstanceSeptenary.tableRows.map(function (entryItemDetailed) {
            return entryItemDetailed[fieldValueSeptenary];
          }).filter(function (entryItemEffective) {
            return null != entryItemEffective && "" !== entryItemEffective;
          });
        }
      })) : "";
    },
    formatValue: function (toLocaleStringValue) {
      return null == toLocaleStringValue || "" === toLocaleStringValue ? "-" : "object" === typeofValue(toLocaleStringValue) ? toLocaleStringValue instanceof Date ? toLocaleStringValue.toLocaleString() : JSON.stringify(toLocaleStringValue) : String(toLocaleStringValue);
    },
    toggleRuntimeEditing: function () {
      var componentInstanceOctonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary() {
        var currentValueCaptured;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              if (componentInstanceOctonary.runtimeEditing) {
                iteratorStateQuaternary.next = 13;
                break;
              }
              return componentInstanceOctonary.runtimeWorkbook = JSON.parse(JSON.stringify(componentInstanceOctonary.schema.workbook)), componentInstanceOctonary.runtimeLayoutSnapshot = JSON.parse(JSON.stringify(componentInstanceOctonary.schema)), componentInstanceOctonary.runtimeEditing = true, iteratorStateQuaternary.next = 6, componentInstanceOctonary.mountUniverPreview();
            case 6:
              return iteratorStateQuaternary.next = 8, componentInstanceOctonary.captureRuntimeLayout();
            case 8:
              return currentValueCaptured = iteratorStateQuaternary.sent, componentInstanceOctonary.runtimeLayoutSnapshot = currentValueCaptured, componentInstanceOctonary.runtimeWorkbook = currentValueCaptured.workbook, componentInstanceOctonary.runtimeLayoutBaseline = JSON.stringify(currentValueCaptured), iteratorStateQuaternary.abrupt("return");
            case 13:
              return iteratorStateQuaternary.next = 15, componentInstanceOctonary.captureRuntimeLayout();
            case 15:
              if (componentInstanceOctonary.runtimeLayoutSnapshot = iteratorStateQuaternary.sent, componentInstanceOctonary.runtimeWorkbook = componentInstanceOctonary.runtimeLayoutSnapshot.workbook, componentInstanceOctonary.runtimeEditing = !componentInstanceOctonary.runtimeEditing, !componentInstanceOctonary.isUniverSchema) {
                iteratorStateQuaternary.next = 21;
                break;
              }
              return iteratorStateQuaternary.next = 21, componentInstanceOctonary.mountUniverPreview();
            case 21:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueSenary);
      }))();
    },
    captureRuntimeLayout: function () {
      var componentInstanceNonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary() {
        var currentValueCombined, currentValueCompact, currentValueComputed;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
          for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
            case 0:
              if (!componentInstanceNonary.univerPreviewEditor || "function" != typeof componentInstanceNonary.univerPreviewEditor.save) {
                iteratorStateQuinary.next = 6;
                break;
              }
              return iteratorStateQuinary.next = 3, componentInstanceNonary.univerPreviewEditor.save({
                dataset: componentInstanceNonary.dataset,
                datasetOptions: componentInstanceNonary.schema.datasetOptions,
                parameters: componentInstanceNonary.schema.parameters,
                print: componentInstanceNonary.schema.print,
                runtime: componentInstanceNonary.schema.runtime
              });
            case 3:
              if (!(currentValueCombined = iteratorStateQuinary.sent) || !currentValueCombined.workbook) {
                iteratorStateQuinary.next = 6;
                break;
              }
              return iteratorStateQuinary.abrupt("return", currentValueCombined);
            case 6:
              return currentValueCompact = componentInstanceNonary.univerPreviewEditor && componentInstanceNonary.univerPreviewEditor.getWorkbook(), currentValueComputed = currentValueCompact && "function" == typeof currentValueCompact.save ? currentValueCompact.save() : componentInstanceNonary.runtimeWorkbook, iteratorStateQuinary.abrupt("return", extendsHelper(extendsHelper({}, componentInstanceNonary.runtimeLayoutSnapshot || componentInstanceNonary.schema), {}, {
                workbook: currentValueComputed
              }));
            case 9:
            case "end":
              return iteratorStateQuinary.stop();
          }
        }, resolveValueSeptenary);
      }))();
    },
    saveRuntimeLayout: function () {
      var componentInstanceDenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary() {
        var currentValueContextual, currentValueCurrent, currentValueDerived;
        return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
          for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
            case 0:
              if (!componentInstanceDenary.savingLayout && !componentInstanceDenary.runtimeEditing && componentInstanceDenary.layoutDirty && !componentInstanceDenary.publishedMode && componentInstanceDenary.report.uuid) {
                iteratorStateSenary.next = 2;
                break;
              }
              return iteratorStateSenary.abrupt("return");
            case 2:
              return delete (currentValueContextual = extendsHelper(extendsHelper(extendsHelper({}, componentInstanceDenary.schema), componentInstanceDenary.runtimeLayoutSnapshot || {}), {}, {
                workbook: componentInstanceDenary.runtimeWorkbook
              })).previewExpanded, componentInstanceDenary.savingLayout = true, iteratorStateSenary.prev = 5, iteratorStateSenary.next = 8, customReportApi.customReportTemplateTertiary(componentInstanceDenary.report.uuid, {
                name: componentInstanceDenary.report.name,
                description: componentInstanceDenary.report.description || "",
                groupUuid: componentInstanceDenary.report.groupUuid || "",
                status: "draft",
                schema: currentValueContextual
              });
            case 8:
              if (currentValueCurrent = iteratorStateSenary.sent, (currentValueDerived = currentValueCurrent && currentValueCurrent.data) && Number(currentValueDerived.code) === 0 && currentValueDerived.data) {
                iteratorStateSenary.next = 12;
                break;
              }
              throw new Error(currentValueDerived && (currentValueDerived.error || currentValueDerived.msg) || componentInstanceDenary.$t("customReport.previewLayoutSaveFailed"));
            case 12:
              return componentInstanceDenary.report = currentValueDerived.data, componentInstanceDenary.schema = currentValueContextual, componentInstanceDenary.runtimeWorkbook = null, componentInstanceDenary.runtimeLayoutSnapshot = null, componentInstanceDenary.runtimeLayoutBaseline = "", iteratorStateSenary.next = 19, componentInstanceDenary.mountUniverPreview();
            case 19:
              componentInstanceDenary.$message.success(componentInstanceDenary.$t("customReport.previewLayoutSavedAsDraft"));
              iteratorStateSenary.next = 25;
              break;
            case 22:
              iteratorStateSenary.prev = 22;
              iteratorStateSenary.t0 = iteratorStateSenary.catch(5);
              componentInstanceDenary.$message.error(iteratorStateSenary.t0.message || componentInstanceDenary.$t("customReport.previewLayoutSaveFailed"));
            case 25:
              return iteratorStateSenary.prev = 25, componentInstanceDenary.savingLayout = false, iteratorStateSenary.finish(25);
            case 28:
            case "end":
              return iteratorStateSenary.stop();
          }
        }, resolveValueOctonary, null, [[5, 22, 25, 28]]);
      }))();
    },
    handleExportMenu: function (recordData) {
      "pdf" === recordData.key ? this.printReport() : this.exportReport(recordData.key);
    },
    runtimeSchema: function () {
      if (!this.isUniverSchema) return extendsHelper(extendsHelper({}, this.schema), {}, {
        parameterValues: extendsHelper({}, this.parameters)
      });
      var selectedValueContextual = this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getWorkbook ? this.univerPreviewEditor.getWorkbook() : null,
        selectedValueCurrent = selectedValueContextual && "function" == typeof selectedValueContextual.save ? selectedValueContextual.save() : this.runtimeWorkbook;
      return selectedValueCurrent ? extendsHelper(extendsHelper({}, this.schema), {}, {
        parameterValues: extendsHelper({}, this.parameters),
        workbook: selectedValueCurrent,
        previewExpanded: true
      }) : extendsHelper(extendsHelper({}, this.schema), {}, {
        parameterValues: extendsHelper({}, this.parameters)
      });
    },
    loadData: function () {
      var componentInstanceAuxiliary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary() {
        var currentValueDetailed, currentValueEffective, currentValueExpanded, currentValueExtended, currentValueFallback, currentValueFiltered, currentValueGrouped;
        return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
          for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
            case 0:
              if (!componentInstanceAuxiliary.loading) {
                iteratorStateSeptenary.next = 2;
                break;
              }
              return iteratorStateSeptenary.abrupt("return", false);
            case 2:
              if (currentValueDetailed = ++componentInstanceAuxiliary.dataGeneration, currentValueEffective = componentInstanceAuxiliary.parameterizedQuery(), !(currentValueExpanded = componentInstanceAuxiliary.parameterDefinitions.find(function (entryItemExpanded) {
                return entryItemExpanded.required && (void 0 === componentInstanceAuxiliary.parameters[entryItemExpanded.name] || null === componentInstanceAuxiliary.parameters[entryItemExpanded.name] || "" === componentInstanceAuxiliary.parameters[entryItemExpanded.name] || Array.isArray(componentInstanceAuxiliary.parameters[entryItemExpanded.name]) && componentInstanceAuxiliary.parameters[entryItemExpanded.name].length === 0);
              }))) {
                iteratorStateSeptenary.next = 8;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.previewPleaseFill", {
                name: currentValueExpanded.label || currentValueExpanded.name
              })), iteratorStateSeptenary.abrupt("return", false);
            case 8:
              if (!componentInstanceAuxiliary.isExternalDataset || currentValueEffective.externalTable || currentValueEffective.externalSql) {
                iteratorStateSeptenary.next = 11;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.previewSelectExternalTable")), iteratorStateSeptenary.abrupt("return", false);
            case 11:
              if ("realtime" === componentInstanceAuxiliary.dataset || "custom" !== currentValueEffective.periodType || currentValueEffective.startTime && currentValueEffective.endTime) {
                iteratorStateSeptenary.next = 14;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.previewSelectTimeRange")), iteratorStateSeptenary.abrupt("return", false);
            case 14:
              if (!(currentValueEffective.sampleIntervalSeconds > 0 && currentValueEffective.aggregate && "none" !== currentValueEffective.aggregate)) {
                iteratorStateSeptenary.next = 17;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.previewSampleAndAggExclusive")), iteratorStateSeptenary.abrupt("return", false);
            case 17:
              return componentInstanceAuxiliary.loading = true, componentInstanceAuxiliary.queryError = "", iteratorStateSeptenary.prev = 19, iteratorStateSeptenary.next = 22, customReportApi.customReportDatasetPreview(chartRangeOptions.buildChartRangeParams(componentInstanceAuxiliary.dataset, currentValueEffective, {
                range: currentValueEffective.range
              }));
            case 22:
              if (currentValueExtended = iteratorStateSeptenary.sent, currentValueDetailed === componentInstanceAuxiliary.dataGeneration) {
                iteratorStateSeptenary.next = 25;
                break;
              }
              return iteratorStateSeptenary.abrupt("return");
            case 25:
              if ((currentValueFallback = currentValueExtended && currentValueExtended.data) && Number(currentValueFallback.code) === 0) {
                iteratorStateSeptenary.next = 29;
                break;
              }
              throw currentValueFiltered = currentValueFallback && void 0 !== currentValueFallback.code ? componentInstanceAuxiliary.$t("customReport.previewFailedCode", {
                code: currentValueFallback.code
              }) : "", new Error(currentValueFiltered || componentInstanceAuxiliary.$t("customReport.previewDataQueryFailed"));
            case 29:
              if (Array.isArray(currentValueFallback.rows)) {
                iteratorStateSeptenary.next = 31;
                break;
              }
              throw new Error(componentInstanceAuxiliary.$t("customReport.previewDataQueryNoRows"));
            case 31:
              if (currentValueGrouped = currentValueFallback.rows.map(function (entryItemExtended, itemIndexTertiary) {
                return extendsHelper(extendsHelper({}, entryItemExtended), {}, {
                  _row: itemIndexTertiary
                });
              }), !currentValueEffective.aggregate || "none" === currentValueEffective.aggregate || currentValueFallback.aggregated) {
                iteratorStateSeptenary.next = 34;
                break;
              }
              throw new Error(componentInstanceAuxiliary.$t("customReport.previewStatsIncomplete"));
            case 34:
              if (componentInstanceAuxiliary.rawRows = currentValueGrouped, componentInstanceAuxiliary.runtimeWorkbook = null, componentInstanceAuxiliary.query = extendsHelper(extendsHelper({}, componentInstanceAuxiliary.query), currentValueEffective), componentInstanceAuxiliary.tableRows = currentValueFallback.aggregated ? currentValueGrouped : historyDataSeries.buildHistoryDataSeries(currentValueGrouped, currentValueEffective), componentInstanceAuxiliary.sourceRows = Number(currentValueFallback.sourceRows) || currentValueGrouped.length, componentInstanceAuxiliary.queryTruncated = Boolean(currentValueFallback.truncated || false === currentValueFallback.complete), componentInstanceAuxiliary.dataLoaded = true, componentInstanceAuxiliary.resultSignature = JSON.stringify([componentInstanceAuxiliary.query, componentInstanceAuxiliary.parameters]), !componentInstanceAuxiliary.isUniverSchema) {
                iteratorStateSeptenary.next = 45;
                break;
              }
              return iteratorStateSeptenary.next = 45, componentInstanceAuxiliary.mountUniverPreview();
            case 45:
              return iteratorStateSeptenary.abrupt("return", true);
            case 48:
              if (iteratorStateSeptenary.prev = 48, iteratorStateSeptenary.t0 = iteratorStateSeptenary.catch(19), currentValueDetailed === componentInstanceAuxiliary.dataGeneration) {
                iteratorStateSeptenary.next = 52;
                break;
              }
              return iteratorStateSeptenary.abrupt("return");
            case 52:
              return componentInstanceAuxiliary.rawRows = [], componentInstanceAuxiliary.tableRows = [], componentInstanceAuxiliary.sourceRows = 0, componentInstanceAuxiliary.queryTruncated = false, componentInstanceAuxiliary.dataLoaded = false, componentInstanceAuxiliary.resultSignature = "", componentInstanceAuxiliary.queryError = iteratorStateSeptenary.t0.message || componentInstanceAuxiliary.$t("customReport.previewDataQueryFailed"), componentInstanceAuxiliary.isUniverSchema && componentInstanceAuxiliary.destroyUniverPreview(), componentInstanceAuxiliary.$message.error(iteratorStateSeptenary.t0.message || componentInstanceAuxiliary.$t("customReport.previewDataLoadFailed")), iteratorStateSeptenary.abrupt("return", false);
            case 62:
              return iteratorStateSeptenary.prev = 62, currentValueDetailed === componentInstanceAuxiliary.dataGeneration && (componentInstanceAuxiliary.loading = false), iteratorStateSeptenary.finish(62);
            case 65:
            case "end":
              return iteratorStateSeptenary.stop();
          }
        }, resolveValueNonary, null, [[19, 48, 62, 65]]);
      }))();
    },
    scheduleRefresh: function () {
      var componentInstanceAlternate = this;
      this.clearRefreshTimer();
      var selectedValueDerived = this.schema.runtime || {};
      if (selectedValueDerived.autoRefresh) {
        var minValue = Math.min(Math.max(Number(selectedValueDerived.refreshSeconds) || 10, 1), 3600);
        this.refreshTimer = window.setInterval(function () {
          componentInstanceAlternate.showQueryModal || componentInstanceAlternate.loading || componentInstanceAlternate.loadData();
        }, 1000 * minValue);
      }
    },
    clearRefreshTimer: function () {
      this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    downloadText: function (fieldValueOctonary, fieldValueNonary, fieldValueDenary) {
      var blobInstance = new Blob([fieldValueOctonary], {
          type: fieldValueDenary
        }),
        createObjectURLValue = window.URL.createObjectURL(blobInstance),
        createElementValue = document.createElement("a");
      createElementValue.href = createObjectURLValue;
      createElementValue.download = "".concat((this.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".").concat(fieldValueNonary);
      document.body.appendChild(createElementValue);
      createElementValue.click();
      document.body.removeChild(createElementValue);
      window.setTimeout(function () {
        return window.URL.revokeObjectURL(createObjectURLValue);
      }, 0);
    },
    exportMatrixForText: function () {
      return this.isUniverSchema ? spreadsheetFormulaEngine.flattenSheetRowsToArray(this.runtimeSchema(), this.tableRows) : this.exportMatrix;
    },
    exportReport: function () {
      var currentValueHandled = arguments,
        componentInstanceBackup = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary() {
        var currentValueIncoming, currentValueIndexed, currentValueJoined, currentValueKeyed;
        return regeneratorRuntime.a().wrap(function (iteratorStateOctonary) {
          for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
            case 0:
              if (currentValueIncoming = currentValueHandled.length > 0 && void 0 !== currentValueHandled[0] ? currentValueHandled[0] : "xlsx", componentInstanceBackup.exporting = true, iteratorStateOctonary.prev = 2, currentValueIndexed = componentInstanceBackup.exportMatrixForText(), "json" !== currentValueIncoming) {
                iteratorStateOctonary.next = 8;
                break;
              }
              return componentInstanceBackup.downloadText(JSON.stringify(currentValueIndexed, null, 2), "json", "application/json;charset=utf-8"), componentInstanceBackup.$message.success(componentInstanceBackup.$t("customReport.previewJsonExportSuccess")), iteratorStateOctonary.abrupt("return");
            case 8:
              if ("csv" !== currentValueIncoming) {
                iteratorStateOctonary.next = 13;
                break;
              }
              return currentValueJoined = currentValueIndexed.map(function (entryItemFallback) {
                return (Array.isArray(entryItemFallback) ? entryItemFallback : [entryItemFallback]).map(function (entryItemFiltered) {
                  var selectedValueDetailed = null == entryItemFiltered ? "" : String(entryItemFiltered);
                  return "\"".concat(selectedValueDetailed.replace(/"/g, "\"\""), "\"");
                }).join(",");
              }).join("\n"), componentInstanceBackup.downloadText("﻿".concat(currentValueJoined), "csv", "text/csv;charset=utf-8"), componentInstanceBackup.$message.success(componentInstanceBackup.$t("customReport.previewCsvExportSuccess")), iteratorStateOctonary.abrupt("return");
            case 13:
              return iteratorStateOctonary.next = 15, Promise.resolve(reportExcelExporter);
            case 15:
              if (currentValueKeyed = iteratorStateOctonary.sent, !componentInstanceBackup.isUniverSchema) {
                iteratorStateOctonary.next = 21;
                break;
              }
              return iteratorStateOctonary.next = 19, currentValueKeyed.exportReportWorkbook(componentInstanceBackup.report.name || "custom-report", componentInstanceBackup.runtimeSchema(), componentInstanceBackup.tableRows);
            case 19:
              iteratorStateOctonary.next = 23;
              break;
            case 21:
              return iteratorStateOctonary.next = 23, currentValueKeyed.exportReportTable(componentInstanceBackup.report.name || "custom-report", componentInstanceBackup.exportMatrix);
            case 23:
              componentInstanceBackup.$message.success(componentInstanceBackup.$t("customReport.previewExportSuccess"));
              iteratorStateOctonary.next = 29;
              break;
            case 26:
              iteratorStateOctonary.prev = 26;
              iteratorStateOctonary.t0 = iteratorStateOctonary.catch(2);
              componentInstanceBackup.$message.error(componentInstanceBackup.$t("customReport.previewExportFailed"));
            case 29:
              return iteratorStateOctonary.prev = 29, componentInstanceBackup.exporting = false, iteratorStateOctonary.finish(29);
            case 32:
            case "end":
              return iteratorStateOctonary.stop();
          }
        }, resolveValueDenary, null, [[2, 26, 29, 32]]);
      }))();
    },
    printReport: function () {
      var componentInstanceCached = this,
        querySelectorValue = this.$el.querySelector(".preview-page"),
        openValue = window.open("", "_blank");
      if (openValue) {
        openValue.opener = null;
        var documentValue = openValue.document;
        documentValue.open();
        documentValue.write("<!doctype html><html><head><meta charset=\"utf-8\"><title></title></head><body></body></html>");
        documentValue.close();
        document.querySelectorAll("link[rel=\"stylesheet\"], style").forEach(function (entryItemGrouped) {
          documentValue.head.appendChild(entryItemGrouped.cloneNode(true));
        });
        var createElementValueSecondary = documentValue.createElement("style"),
          selectedValueEffective = new Set(["A2", "A3", "A4", "A5", "A6", "Letter"]).has(this.schema.print && this.schema.print.paperSize) ? this.schema.print.paperSize : "A4",
          selectedValueExpanded = this.schema.print && "portrait" === this.schema.print.orientation ? "portrait" : "landscape",
          computedValueSenary = function (fieldValueAuxiliary, itemIndexQuaternary) {
            var selectedValueKeyed = "portrait" === itemIndexQuaternary ? a2Record[fieldValueAuxiliary] || 210 : a2RecordSecondary[fieldValueAuxiliary] || 297;
            return Math.max(96 * (selectedValueKeyed - 20) / 25.4, 1);
          }(selectedValueEffective, selectedValueExpanded);
        createElementValueSecondary.textContent = "\n        @page { size: ".concat(selectedValueEffective, " ").concat(selectedValueExpanded, "; margin: 0 !important; }\n        html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }\n        .preview-page { min-height: 0 !important; padding: 10mm !important; overflow: visible !important; }\n        .univer-preview, .univer-preview-container { height: auto !important; min-height: 0 !important; overflow: visible !important; }\n        html, body, .print-workbook-table, .print-workbook-table td {\n          -webkit-print-color-adjust: exact !important;\n          print-color-adjust: exact !important;\n        }\n        .print-workbook-table { width: 100%; min-width: 100%; border-collapse: collapse; table-layout: fixed; }\n        .print-workbook-table td { min-height: 28px; padding: 6px 8px; border: 1px solid #d9dfe8; white-space: nowrap; overflow: hidden; }\n        .print-sheet { position: relative; padding: 10mm; overflow: hidden; break-after: page; page-break-after: always; min-height: 100%;}\n        .print-sheet:last-child { break-after: auto; page-break-after: auto; }\n        .print-sheet-inner { position: relative; }\n        .print-chart { margin: 16px 0; break-inside: avoid; page-break-inside: avoid; text-align: center; }\n        .print-chart img { display: block; width: 100%; height: 100%; object-fit: contain; }\n        .print-page-header, .print-page-footer { color: #52606d; font-size: 10pt; text-align: center; padding-left: 10mm; padding-right: 10mm; }\n.print-page-header { padding-top: 6mm; margin-bottom: 6mm; }\n.print-page-footer { margin-top: 6mm; padding-bottom: 6mm; }\n        .print-empty { padding: 24px; color: #8c8c8c; text-align: center; }\n      ");
        documentValue.head.appendChild(createElementValueSecondary);
        var createElementValueTertiary = documentValue.createElement("div");
        if (this.isUniverSchema) {
          var runtimeSchemaValue = this.runtimeSchema(),
            buildSheetRenderStateValue = spreadsheetFormulaEngine.buildSheetRenderState(runtimeSchemaValue, this.tableRows),
            selectedValueExtended = buildSheetRenderStateValue && Array.isArray(buildSheetRenderStateValue.sheetOrder) && buildSheetRenderStateValue.sheetOrder.length ? buildSheetRenderStateValue.sheetOrder : buildSheetRenderStateValue && buildSheetRenderStateValue.sheets ? Object.keys(buildSheetRenderStateValue.sheets) : [],
            selectedValueFallback = Number(runtimeSchemaValue.bindings && runtimeSchemaValue.bindings.detailRow) || 2,
            selectedValueFiltered = !runtimeSchemaValue.print || false !== runtimeSchemaValue.print.repeatHeader,
            selectedValueGrouped = Number(runtimeSchemaValue.print && runtimeSchemaValue.print.rowsPerPage) || 0;
          createElementValueTertiary.innerHTML = selectedValueExtended.length ? selectedValueExtended.map(function (entryItemHandled) {
            var item30Value = buildSheetRenderStateValue.sheets[entryItemHandled];
            if (!item30Value) return "";
            var computedValueOctonary = function (fieldValueAlternate) {
                return keysResult(fieldValueAlternate).reduce(function (accumulatorSecondary, currentItemSecondary) {
                  return accumulatorSecondary + currentItemSecondary;
                }, 0);
              }(item30Value),
              selectedValueLinked = computedValueOctonary > 0 ? computedValueSenary / computedValueOctonary : 1;
            return "<section class=\"print-sheet\" data-sheet-id=\"".concat(stringResult(entryItemHandled), "\" data-scale=\"").concat(selectedValueLinked, "\"><div class=\"print-sheet-inner\" style=\"width:").concat(computedValueOctonary, "px\">").concat(function (fieldValueBackup, itemIndexQuinary) {
              var selectedValueLocal = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
                selectedValueMapped = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
                selectedValueMerged = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
                selectedValueNested = arguments.length > 5 ? arguments[5] : void 0,
                selectedValueNormalized = itemIndexQuinary.cellData || {},
                selectedValueOrdered = itemIndexQuinary.rowData || {},
                selectedValueOutgoing = itemIndexQuinary.columnData || {},
                selectedValuePending = itemIndexQuinary.mergeData || [],
                resultRecordSecondary = {},
                currentValueLinked = -1,
                currentValueLocal = -1;
              if (Object.keys(selectedValueNormalized).forEach(function (entryItemIncoming) {
                var numericValueAlternate = Number(entryItemIncoming);
                currentValueLinked = Math.max(currentValueLinked, numericValueAlternate);
                Object.keys(selectedValueNormalized[entryItemIncoming] || {}).forEach(function (entryItemIndexed) {
                  currentValueLocal = Math.max(currentValueLocal, Number(entryItemIndexed));
                });
              }), Object.keys(selectedValueOrdered).forEach(function (entryItemJoined) {
                currentValueLinked = Math.max(currentValueLinked, Number(entryItemJoined));
              }), Object.keys(selectedValueOutgoing).forEach(function (entryItemKeyed) {
                currentValueLocal = Math.max(currentValueLocal, Number(entryItemKeyed));
              }), selectedValuePending.forEach(function (entryItemLinked) {
                var numericValueBackup = Number(entryItemLinked.startRow),
                  numericValueCached = Number(entryItemLinked.startColumn),
                  numericValueCandidate = Number(entryItemLinked.endRow),
                  numericValueCaptured = Number(entryItemLinked.endColumn);
                if (Number.isFinite(numericValueBackup) && Number.isFinite(numericValueCached)) {
                  currentValueLinked = Math.max(currentValueLinked, numericValueCandidate);
                  currentValueLocal = Math.max(currentValueLocal, numericValueCaptured);
                  resultRecordSecondary["".concat(numericValueBackup, ":").concat(numericValueCached)] = {
                    rowspan: Math.max(numericValueCandidate - numericValueBackup + 1, 1),
                    colspan: Math.max(numericValueCaptured - numericValueCached + 1, 1)
                  };
                  for (var currentValueMapped = numericValueBackup; currentValueMapped <= numericValueCandidate; currentValueMapped += 1) for (var currentValueMerged = numericValueCached; currentValueMerged <= numericValueCaptured; currentValueMerged += 1) currentValueMapped === numericValueBackup && currentValueMerged === numericValueCached || (resultRecordSecondary["".concat(currentValueMapped, ":").concat(currentValueMerged)] = null);
                }
              }), currentValueLinked < 0 || currentValueLocal < 0) return "<div class=\"print-empty\">".concat(selectedValueNested("customReport.previewTemplateEmpty"), "</div>");
              var computedValueNonary = keysResult(itemIndexQuinary);
              if (!computedValueNonary.length) return "<div class=\"print-empty\">".concat(selectedValueNested("customReport.previewTemplateEmpty"), "</div>");
              for (var joinedText = computedValueNonary.map(function (entryItemLocal) {
                  return "<col style=\"width:".concat(entryItemLocal, "px\">");
                }).join(""), itemListTertiary = [], itemListQuaternary = [], numericValueNonary = 0; numericValueNonary <= currentValueLinked; numericValueNonary += 1) {
                var selectedValuePreferred = selectedValueOrdered[numericValueNonary] || selectedValueOrdered[String(numericValueNonary)] || {};
                if (Number(selectedValuePreferred.hd) !== 1) {
                  for (var selectedValuePrepared = selectedValueNormalized[numericValueNonary] || {}, numericValueDenary = Number(selectedValuePreferred.h || itemIndexQuinary.defaultRowHeight || 28), itemListQuinary = [], numericValueAuxiliary = 0; numericValueAuxiliary <= currentValueLocal; numericValueAuxiliary += 1) {
                    var memberValueTertiary = resultRecordSecondary["".concat(numericValueNonary, ":").concat(numericValueAuxiliary)];
                    if (null !== memberValueTertiary) {
                      var selectedValuePrimary = selectedValuePrepared[numericValueAuxiliary] || selectedValuePrepared[String(numericValueAuxiliary)] || {},
                        selectedValueQueued = selectedValueOutgoing[numericValueAuxiliary] || selectedValueOutgoing[String(numericValueAuxiliary)] || {},
                        computedValueDenary = keysResultSecondary(fieldValueBackup, selectedValuePrimary.s, selectedValuePreferred.s, selectedValueQueued.s),
                        selectedValueReceived = memberValueTertiary || {
                          colspan: 1,
                          rowspan: 1
                        },
                        joinedTextSecondary = ["style=\"".concat(computedValueDenary, "\""), selectedValueReceived.colspan > 1 ? "colspan=\"".concat(selectedValueReceived.colspan, "\"") : "", selectedValueReceived.rowspan > 1 ? "rowspan=\"".concat(selectedValueReceived.rowspan, "\"") : ""].filter(Boolean).join(" ");
                      itemListQuinary.push("<td ".concat(joinedTextSecondary, ">").concat(stringResult(resolveValue(selectedValuePrimary)), "</td>"));
                    }
                  }
                  var computedValueAuxiliary = numericValueNonary - selectedValueLocal,
                    selectedValueResolved = numericValueNonary >= selectedValueLocal && selectedValueMerged > 0 && computedValueAuxiliary > 0 && computedValueAuxiliary % selectedValueMerged == 0 ? ";break-before:page;page-break-before:always" : "",
                    derivedListSecondary = "<tr style=\"height:".concat(numericValueDenary, "px").concat(selectedValueResolved, "\">").concat(itemListQuinary.join(""), "</tr>");
                  selectedValueMapped && numericValueNonary < selectedValueLocal ? itemListTertiary.push(derivedListSecondary) : itemListQuaternary.push(derivedListSecondary);
                }
              }
              return "<table class=\"print-workbook-table\"><colgroup>".concat(joinedText, "</colgroup>").concat(itemListTertiary.length ? "<thead>".concat(itemListTertiary.join(""), "</thead>") : "", "<tbody>").concat(itemListQuaternary.join(""), "</tbody></table>");
            }(buildSheetRenderStateValue, item30Value, selectedValueFallback, selectedValueFiltered, selectedValueGrouped, componentInstanceCached.$t), "</div></section>");
          }).join("") : "<div class=\"print-empty\">".concat(this.$t("customReport.previewTemplateEmpty"), "</div>");
          var selectedValueHandled = this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getChartImages ? this.univerPreviewEditor.getChartImages() : [],
            handleActionTertiary = function (fieldValueCached) {
              var selectedValueSelected = fieldValueCached || selectedValueExtended[0];
              return selectedValueSelected ? createElementValueTertiary.querySelector(".print-sheet[data-sheet-id=\"".concat(stringResult(selectedValueSelected), "\"] .print-sheet-inner")) : null;
            };
          selectedValueHandled.forEach(function (entryItemMapped) {
            if (entryItemMapped && entryItemMapped.dataUrl) {
              var createElementValueSenary = documentValue.createElement("div");
              createElementValueSenary.className = "print-chart";
              var selectedValueShared = entryItemMapped.sheetId ? buildSheetRenderStateValue.sheets[entryItemMapped.sheetId] : buildSheetRenderStateValue.sheets[selectedValueExtended[0]];
              createElementValueSenary.style.cssText = "position:absolute;margin:0;".concat(numberResult(selectedValueShared || {}, entryItemMapped.chart && entryItemMapped.chart.anchor, selectedValueFallback, componentInstanceCached.tableRows.length, 560, 300, runtimeSchemaValue.previewExpanded));
              var createElementValueSeptenary = documentValue.createElement("img");
              createElementValueSeptenary.src = entryItemMapped.dataUrl;
              createElementValueSeptenary.alt = entryItemMapped.chart && entryItemMapped.chart.title ? entryItemMapped.chart.title : "";
              createElementValueSenary.appendChild(createElementValueSeptenary);
              (handleActionTertiary(entryItemMapped.sheetId) || createElementValueTertiary).appendChild(createElementValueSenary);
            }
          });
          (this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getImages ? this.univerPreviewEditor.getImages() : []).forEach(function (entryItemMerged) {
            if (entryItemMerged && entryItemMerged.dataUrl) {
              var createElementValueOctonary = documentValue.createElement("div");
              createElementValueOctonary.className = "print-chart";
              var selectedValueSource = entryItemMerged.sheetId || selectedValueExtended[0],
                selectedValue52Value = buildSheetRenderStateValue.sheets[selectedValueSource];
              createElementValueOctonary.style.cssText = "position:absolute;margin:0;".concat(numberResult(selectedValue52Value || {}, entryItemMerged.anchor, selectedValueFallback, componentInstanceCached.tableRows.length, 360, 240, runtimeSchemaValue.previewExpanded));
              var createElementValueNonary = documentValue.createElement("img");
              createElementValueNonary.src = entryItemMerged.dataUrl;
              createElementValueNonary.alt = entryItemMerged.name || componentInstanceCached.$t("customReport.previewReportImage");
              createElementValueOctonary.appendChild(createElementValueNonary);
              (handleActionTertiary(selectedValueSource) || createElementValueTertiary).appendChild(createElementValueOctonary);
            }
          });
        } else createElementValueTertiary.appendChild(querySelectorValue.cloneNode(true));
        if (documentValue.body.appendChild(createElementValueTertiary), this.isUniverSchema) {
          var computedValueSeptenary = function (fieldValueCandidate, itemIndexSenary) {
              var selectedValueStaged = "portrait" === itemIndexSenary ? a2RecordSecondary[fieldValueCandidate] || 297 : a2Record[fieldValueCandidate] || 210;
              return Math.max(96 * (selectedValueStaged - 20) / 25.4, 1);
            }(selectedValueEffective, selectedValueExpanded),
            itemListSecondary = [];
          Array.from(createElementValueTertiary.querySelectorAll(".print-sheet")).forEach(function (entryItemNested) {
            var querySelectorValueSecondary = entryItemNested.querySelector(".print-sheet-inner");
            if (querySelectorValueSecondary) {
              var selectedValueTarget = Number(entryItemNested.dataset.scale) || 1,
                selectedValueTemporary = Number(querySelectorValueSecondary.offsetHeight) || 0;
              Array.from(querySelectorValueSecondary.children).forEach(function (entryItemNormalized) {
                selectedValueTemporary = Math.max(selectedValueTemporary, (Number(entryItemNormalized.offsetTop) || 0) + (Number(entryItemNormalized.offsetHeight) || 0));
              });
              var computedValueAlternate = computedValueSeptenary / selectedValueTarget,
                maxValueOctonary = Math.max(Math.ceil(selectedValueTemporary / computedValueAlternate), 1);
              entryItemNested.innerHTML = "";
              for (var numericValueCombined = 0; numericValueCombined < maxValueOctonary; numericValueCombined += 1) {
                var createElementValueDenary = documentValue.createElement("section");
                createElementValueDenary.className = "print-sheet";
                createElementValueDenary.style.height = "".concat(computedValueSeptenary, "px");
                var cloneNodeValue = querySelectorValueSecondary.cloneNode(true);
                cloneNodeValue.style.transform = "scale(".concat(selectedValueTarget, ") translateY(-").concat(numericValueCombined * computedValueAlternate, "px)");
                createElementValueDenary.appendChild(cloneNodeValue);
                itemListSecondary.push(createElementValueDenary);
              }
              entryItemNested.remove();
            }
          });
          itemListSecondary.forEach(function (entryItemOrdered) {
            return createElementValueTertiary.appendChild(entryItemOrdered);
          });
        }
        var selectedValueIncoming = this.schema.print && this.schema.print.headerText,
          selectedValueIndexed = this.schema.print && this.schema.print.footerText;
        if (selectedValueIncoming) {
          var createElementValueQuaternary = documentValue.createElement("div");
          createElementValueQuaternary.className = "print-page-header";
          createElementValueQuaternary.textContent = selectedValueIncoming;
          createElementValueTertiary.insertBefore(createElementValueQuaternary, createElementValueTertiary.firstChild);
        }
        if (selectedValueIndexed) {
          var createElementValueQuinary = documentValue.createElement("div");
          createElementValueQuinary.className = "print-page-footer";
          createElementValueQuinary.textContent = selectedValueIndexed;
          createElementValueTertiary.appendChild(createElementValueQuinary);
        }
        documentValue.body.appendChild(createElementValueTertiary);
        openValue.addEventListener("afterprint", function () {
          openValue.closed || openValue.close();
        }, {
          once: true
        });
        var selectedValueJoined = documentValue.fonts && documentValue.fonts.ready ? documentValue.fonts.ready : Promise.resolve();
        Promise.all([selectedValueJoined].concat(toConsumableArray(Array.from(documentValue.images).map(function (entryItemOutgoing) {
          return entryItemOutgoing.complete ? Promise.resolve() : new Promise(function (fieldValueCaptured) {
            entryItemOutgoing.addEventListener("load", fieldValueCaptured, {
              once: true
            });
            entryItemOutgoing.addEventListener("error", fieldValueCaptured, {
              once: true
            });
          });
        })))).then(function () {
          return window.setTimeout(function () {
            openValue.closed || (openValue.focus(), openValue.print());
          }, 100);
        });
      } else this.$message.warning(this.$t("customReport.previewPrintBlocked"));
    }
  }
};</script>
<style>
.report-preview[data-v-6f968acf]{min-height:calc(100vh - 120px);padding:0 12px 12px;background:#fff}.preview-toolbar[data-v-6f968acf]{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px 10px;min-height:56px;margin-bottom:8px;border-bottom:1px solid #e3e9e8}.preview-toolbar strong[data-v-6f968acf]{min-width:140px;-webkit-box-flex:1;-ms-flex:1 1 220px;flex:1 1 220px;overflow:hidden;font-size:18px;text-overflow:ellipsis;white-space:nowrap}.preview-toolbar-divider[data-v-6f968acf]{width:1px;height:20px;background:#dce3e2}.preview-page[data-v-6f968acf]{min-height:0;padding:0;background:#fff}.preview-band[data-v-6f968acf]{border:1px solid #d9e2ec}.preview-header-band[data-v-6f968acf]{padding:22px 16px;text-align:center}.preview-header-band h1[data-v-6f968acf]{margin:0;font-size:24px}.preview-header-band p[data-v-6f968acf]{margin:8px 0 0;color:#8c8c8c}.detail-preview-band[data-v-6f968acf]{margin-top:14px;padding:16px}.preview-footer-band[data-v-6f968acf]{margin-top:14px;padding:12px 16px;color:#8c8c8c;text-align:center}.preview-table[data-v-6f968acf]{width:100%;border-collapse:collapse;table-layout:fixed}.preview-table td[data-v-6f968acf],.preview-table th[data-v-6f968acf]{height:38px;padding:8px 10px;border:1px solid #d9dfe8;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.preview-table th[data-v-6f968acf]{background:#f5f8fb;font-weight:600}.empty-cell[data-v-6f968acf]{color:#bfbfbf;text-align:center}.report-sheet[data-v-6f968acf]{display:grid;width:-webkit-max-content;width:-moz-max-content;width:max-content;min-width:100%;margin-bottom:24px;border-left:1px solid #d9d9d9;border-top:1px solid #d9d9d9}.report-cell[data-v-6f968acf]{min-width:120px;min-height:28px;padding:4px 7px;-webkit-box-sizing:border-box;box-sizing:border-box;border-right:1px solid #d9d9d9;border-bottom:1px solid #d9d9d9;overflow:hidden;white-space:nowrap}.cell-line[data-v-6f968acf]{display:block;border-top:1px solid #595959;margin-top:8px}.univer-preview[data-v-6f968acf]{width:100%;overflow:hidden}.univer-preview-stage[data-v-6f968acf]{position:relative;width:100%;height:calc(100vh - 180px);min-height:520px;overflow:hidden}.univer-preview-container[data-v-6f968acf]{position:absolute;z-index:1;inset:0;width:100%;height:100%;background:#fff}.univer-preview-overlay[data-v-6f968acf]{position:absolute;z-index:30;inset:0;pointer-events:none}.preview-parameters[data-v-6f968acf]{margin-bottom:14px;padding:14px;border:1px solid #e8eef0;border-radius:6px;background:#fbfcfd}.preview-parameters-title[data-v-6f968acf]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:7px;margin-bottom:12px;color:#35474f;font-size:12px;font-weight:600}.preview-parameters-title[data-v-6f968acf]:before{width:3px;height:12px;border-radius:2px;background:#17a197;content:""}.preview-parameters-grid[data-v-6f968acf]{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:10px 16px}.preview-parameter[data-v-6f968acf]{display:-webkit-box;display:-ms-flexbox;display:flex;min-width:190px;max-width:320px;-webkit-box-flex:1;-ms-flex:1 1 220px;flex:1 1 220px;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px}.preview-parameter-label[data-v-6f968acf]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;max-width:120px;overflow:hidden;color:#5b6a73;font-size:12px;line-height:32px;text-overflow:ellipsis;white-space:nowrap}.preview-parameter-label em[data-v-6f968acf]{margin-left:2px;color:#d4380d;font-style:normal}.preview-parameter-control[data-v-6f968acf]{min-width:0;-webkit-box-flex:1;-ms-flex:1;flex:1}.preview-filters[data-v-6f968acf]{margin-bottom:14px}.preview-filters[data-v-6f968acf],.preview-aggregation[data-v-6f968acf]{padding:14px;border:1px solid #e8eef0;border-radius:6px;background:#fbfcfd}.preview-aggregation[data-v-6f968acf]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.preview-aggregate-control[data-v-6f968acf]{min-width:0}.preview-aggregate-control label[data-v-6f968acf]{display:block;margin-bottom:2px;color:#5b6a73;font-size:12px;line-height:18px}.preview-aggregate-control>.ant-select[data-v-6f968acf]{width:100%}.preview-aggregate-control>.ant-select[data-v-6f968acf] .ant-select-selection--single{height:32px;line-height:30px}.preview-aggregate-control>.ant-select[data-v-6f968acf] .ant-select-selection__rendered{line-height:30px}.query-modal-footer[data-v-6f968acf]{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:8px;margin-top:16px;padding-top:12px;border-top:1px solid #e4e9ef;color:#7a878d;font-size:12px}.query-modal-actions[data-v-6f968acf]{display:-webkit-box;display:-ms-flexbox;display:flex;gap:8px;margin-left:auto}.preview-query-status[data-v-6f968acf]{min-height:22px;margin:0 0 5px;color:#77858b;font-size:12px;line-height:22px}@media (max-width:760px){.preview-toolbar strong[data-v-6f968acf]{-webkit-box-ordinal-group:0;-ms-flex-order:-1;order:-1;-ms-flex-preferred-size:100%;flex-basis:100%}.preview-toolbar-divider[data-v-6f968acf]{display:none}.preview-aggregation[data-v-6f968acf]{grid-template-columns:repeat(2,minmax(0,1fr))}.univer-preview-stage[data-v-6f968acf]{height:min(70vh,560px);min-height:420px}}@media (max-width:480px){.preview-aggregation[data-v-6f968acf]{grid-template-columns:1fr}.preview-parameter[data-v-6f968acf]{min-width:0;-ms-flex-preferred-size:100%;flex-basis:100%}}@media print{.report-preview[data-v-6f968acf]{-webkit-box-shadow:none!important;box-shadow:none!important}.preview-page[data-v-6f968acf]{padding:0}.print-workbook-table thead[data-v-6f968acf]{display:table-header-group}.print-workbook-table tfoot[data-v-6f968acf]{display:table-footer-group}}
</style>

