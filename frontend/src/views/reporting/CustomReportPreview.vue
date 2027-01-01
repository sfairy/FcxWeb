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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import ReportQueryControlsComponent from "@/components/report/ReportQueryControls.vue";
import CustomReportExternalControlsComponent from "@/components/report/CustomReportExternalControls.vue";
import * as spreadsheetFormulaEngine from "@/utils/modules/SpreadsheetFormulaEngine";
import * as formulaParser from "@/utils/modules/FormulaParser";
import * as reportqueryMod from "@/features/reporting/shared/ReportQuery";
import * as reportexportMod from "@/features/reporting/shared/ReportExport";
import * as reportruntimeserviceMod from "@/features/reporting/runtime/ReportRuntimeService";
export default defineLooseComponent({
  name: "CustomReportPreview",
  components: {
    ReportQueryControls: ReportQueryControlsComponent,
    CustomReportExternalControls: CustomReportExternalControlsComponent
  },
  data: function(this: any) {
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
    queryDirty: function(this: any) {
      return this.dataLoaded && this.resultSignature !== JSON.stringify([this.query, this.parameters]);
    },
    canOutput: function(this: any) {
      return this.dataLoaded && !this.loading && !this.queryError && !this.queryDirty && !this.exporting;
    },
    queryStatus: function(this: any) {
      if (this.loading) return this.$t("customReport.previewQuerying");
      if (this.queryError) return this.$t("customReport.previewQueryFailed");
      if (!this.dataLoaded) return this.$t("customReport.previewNotQueried");
      var selectedValueCandidate = this.queryTruncated ? this.$t("customReport.previewLoadedPartial") : this.$t("customReport.previewLoadedComplete"),
        derivedList = "".concat(selectedValueCandidate, "：").concat(this.tableRows.length, " ").concat(this.$t("customReport.previewRows"));
      return this.sourceRows > this.tableRows.length && (derivedList += "，".concat(this.$t("customReport.previewFromSource"), " ").concat(this.sourceRows, " ").concat(this.$t("customReport.previewRecords"))), derivedList;
    },
    numericFields: function(this: any) {
      return this.fields.filter(function(this: any, entryItemSenary?: any) {
        return ["number", "numeric", "integer", "float"].includes(String(entryItemSenary.type).toLowerCase());
      });
    },
    parameterDefinitions: function(this: any) {
      var componentInstance = this,
        selectedValueCaptured = this.schema.parameters || this.schema.parameterDefinitions || [];
      return Array.isArray(selectedValueCaptured) ? selectedValueCaptured.filter(function(this: any, entryItemSeptenary?: any) {
        return entryItemSeptenary && entryItemSeptenary.name;
      }).map(function(this: any, entryItemOctonary?: any) {
        return extendsHelper(extendsHelper({}, entryItemOctonary), {}, {
          options: componentInstance.normaliseParameterOptions(entryItemOctonary.options)
        });
      }) : selectedValueCaptured && "object" === typeofValue(selectedValueCaptured) ? Object.keys(selectedValueCaptured).map(function(this: any, entryItemNonary?: any) {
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
    fields: function(this: any) {
      return Array.isArray(this.schema.datasetFields) ? this.schema.datasetFields : this.fieldCatalog.length ? this.fieldCatalog : this.schema.bindings && this.schema.bindings.fields || [];
    },
    isBandSchema: function(this: any) {
      return Number(this.schema.version) >= 2 && !(!this.schema.bands || !this.schema.bands.detail);
    },
    isUniverSchema: function(this: any) {
      return "univer" === this.schema.editor && !!this.schema.workbook;
    },
    publishedMode: function(this: any) {
      return "published" === this.$route.query.mode;
    },
    layoutDirty: function(this: any) {
      if (!this.runtimeLayoutSnapshot || !this.runtimeLayoutBaseline) return false;
      try {
        return JSON.stringify(this.runtimeLayoutSnapshot) !== this.runtimeLayoutBaseline;
      } catch (currentValueSecondary: any) {
        return true;
      }
    },
    isExternalDataset: function(this: any) {
      return String(this.dataset || "").startsWith("external:");
    },
    header: function(this: any) {
      return extendsHelper(extendsHelper({}, {
        title: "",
        subtitle: ""
      }), this.schema.bands && this.schema.bands.pageHeader || {});
    },
    footer: function(this: any) {
      return extendsHelper(extendsHelper({}, {
        text: ""
      }), this.schema.bands && this.schema.bands.pageFooter || {});
    },
    detailColumns: function(this: any) {
      return this.isBandSchema && ((this.schema.bands || {}).detail || {}).columns || [];
    },
    staticCells: function(this: any) {
      return (this.schema.cells || []).filter(function(this: any, entryItemDenary?: any) {
        return "field" !== entryItemDenary.type;
      });
    },
    sheetStyle: function(this: any) {
      var selectedValueCombined = this.schema.page || {};
      return {
        gridTemplateColumns: "repeat(".concat(selectedValueCombined.columns || 12, ", ").concat(selectedValueCombined.colWidth || 120, "px)"),
        gridTemplateRows: "repeat(".concat(selectedValueCombined.rows || 22, ", ").concat(selectedValueCombined.rowHeight || 28, "px)")
      };
    },
    legacyColumns: function(this: any) {
      return (this.schema.cells || []).filter(function(this: any, entryItemAuxiliary?: any) {
        return "field" === entryItemAuxiliary.type && entryItemAuxiliary.field;
      }).sort(function(this: any, leftItem?: any, leftItemSecondary?: any) {
        return leftItem.col - leftItemSecondary.col;
      }).map(function(this: any, entryItemAlternate?: any) {
        return {
          title: entryItemAlternate.field,
          dataIndex: entryItemAlternate.field,
          key: "".concat(entryItemAlternate.field, "-").concat(entryItemAlternate.col)
        };
      });
    },
    univerPreview: function(this: any) {
      return this.isUniverSchema ? spreadsheetFormulaEngine.getFirstSheetTableModel(this.runtimeSchema(), this.tableRows) : {
        rows: [],
        columnCount: 0
      };
    },
    exportMatrix: function(this: any) {
      var componentInstanceSecondary = this;
      return this.isUniverSchema ? spreadsheetFormulaEngine.flattenSheetRowsToArray(this.runtimeSchema(), this.tableRows) : this.isBandSchema ? [[this.header.title || this.report.name || ""], this.detailColumns.map(function(this: any, entryItemBackup?: any) {
        return entryItemBackup.label || entryItemBackup.field;
      })].concat(toConsumableArray(this.tableRows.map(function(this: any, entryItemCached?: any) {
        return componentInstanceSecondary.detailColumns.map(function(this: any, entryItemCandidate?: any) {
          return entryItemCached[entryItemCandidate.field];
        });
      }))) : [[this.report.name || ""], this.legacyColumns.map(function(this: any, entryItemCaptured?: any) {
        return entryItemCaptured.title;
      })].concat(toConsumableArray(this.tableRows.map(function(this: any, entryItemCombined?: any) {
        return componentInstanceSecondary.legacyColumns.map(function(this: any, entryItemCompact?: any) {
          return entryItemCombined[entryItemCompact.dataIndex];
        });
      })));
    }
  },
  mounted: function(this: any) {
    this.loadReport();
  },
  activated: function(this: any) {
    this.reportLoaded && this.loadReport();
  },
  watch: {
    "$route.params.uuid": function(this: any) {
      this.loadReport();
    },
    "$route.query.mode": function(this: any) {
      this.loadReport();
    }
  },
  beforeDestroy: function(this: any) {
    this.reportLoadGeneration += 1;
    this.dataGeneration += 1;
    this.clearRefreshTimer();
    this.destroyUniverPreview();
  },
  methods: {
    loadReport: function(this: any) {
      return reportruntimeserviceMod.loadReport.apply(this, arguments as any);
    },
    normaliseParameterOptions: function(this: any, mapValue?: any) {
      return reportqueryMod.normaliseParameterOptions.apply(this, arguments as any);
    },
    initialiseParameters: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      return reportqueryMod.initialiseParameters.apply(this, arguments as any);
    },
    parameterizedQuery: function(this: any) {
      return reportqueryMod.parameterizedQuery.apply(this, arguments as any);
    },
    openQueryDialog: function(this: any) {
      return reportqueryMod.openQueryDialog.apply(this, arguments as any);
    },
    cancelQueryDialog: function(this: any) {
      return reportqueryMod.cancelQueryDialog.apply(this, arguments as any);
    },
    applyQueryDialog: function(this: any) {
      return reportqueryMod.applyQueryDialog.apply(this, arguments as any);
    },
    destroyUniverPreview: function(this: any) {
      return reportruntimeserviceMod.destroyUniverPreview.apply(this, arguments as any);
    },
    mountUniverPreview: function(this: any) {
      return reportruntimeserviceMod.mountUniverPreview.apply(this, arguments as any);
    },
    cellStyle: function(this: any, colValue?: any) {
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
    renderCell: function(this: any, recordItem?: any) {
      return "formula" === recordItem.type ? this.evaluate(recordItem.expression) : recordItem.text || "";
    },
    evaluate: function(this: any, fieldValueSenary?: any) {
      var componentInstanceSeptenary = this;
      return fieldValueSenary ? formulaParser.evaluateFormulaExpression(fieldValueSenary, extendsHelper(extendsHelper({}, formulaParser.createFieldDisplayResolver(this.tableRows, Number(this.schema.bindings && this.schema.bindings.detailRow) || 2, {
        identityFields: [(this.schema.datasetOptions || {}).externalDataColumn]
      })), {}, {
        getName: function(this: any, fieldValueSeptenary?: any) {
          var execValue = /^(?:param|parameters)\.(.+)$/i.exec(String(fieldValueSeptenary || ""));
          if (execValue) {
            var findValue = Object.keys(componentInstanceSeptenary.parameters || {}).find(function(this: any, entryItemDerived?: any) {
              return entryItemDerived.toLowerCase() === ((execValue as RegExpExecArray)[1] || "").toLowerCase();
            });
            return void 0 === findValue ? "#NAME?" : componentInstanceSeptenary.parameters[findValue];
          }
          return componentInstanceSeptenary.tableRows.map(function(this: any, entryItemDetailed?: any) {
            return entryItemDetailed[fieldValueSeptenary];
          }).filter(function(this: any, entryItemEffective?: any) {
            return null != entryItemEffective && "" !== entryItemEffective;
          });
        }
      })) : "";
    },
    formatValue: function(this: any, toLocaleStringValue?: any) {
      return null == toLocaleStringValue || "" === toLocaleStringValue ? "-" : "object" === typeofValue(toLocaleStringValue) ? toLocaleStringValue instanceof Date ? toLocaleStringValue.toLocaleString() : JSON.stringify(toLocaleStringValue) : String(toLocaleStringValue);
    },
    toggleRuntimeEditing: function(this: any) {
      return reportruntimeserviceMod.toggleRuntimeEditing.apply(this, arguments as any);
    },
    captureRuntimeLayout: function(this: any) {
      return reportruntimeserviceMod.captureRuntimeLayout.apply(this, arguments as any);
    },
    saveRuntimeLayout: function(this: any) {
      return reportruntimeserviceMod.saveRuntimeLayout.apply(this, arguments as any);
    },
    handleExportMenu: function(this: any, recordData?: any) {
      return reportexportMod.handleExportMenu.apply(this, arguments as any);
    },
    runtimeSchema: function(this: any) {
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
    loadData: function(this: any) {
      return reportruntimeserviceMod.loadData.apply(this, arguments as any);
    },
    scheduleRefresh: function(this: any) {
      return reportruntimeserviceMod.scheduleRefresh.apply(this, arguments as any);
    },
    clearRefreshTimer: function(this: any) {
      return reportruntimeserviceMod.clearRefreshTimer.apply(this, arguments as any);
    },
    downloadText: function(this: any, fieldValueOctonary?: any, fieldValueNonary?: any, fieldValueDenary?: any) {
      return reportexportMod.downloadText.apply(this, arguments as any);
    },
    exportMatrixForText: function(this: any) {
      return reportexportMod.exportMatrixForText.apply(this, arguments as any);
    },
    exportReport: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      return reportexportMod.exportReport.apply(this, arguments as any);
    },
    printReport: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      return reportexportMod.printReport.apply(this, arguments as any);
    },
  }
});
</script>
<style src="@/styles/views/reporting/CustomReportPreview.css"></style>

