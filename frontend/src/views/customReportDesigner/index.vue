<template>
<div class="report-designer report-workbench">
  <div class="designer-topbar">
    <div class="designer-brand">
      <a-tooltip :title="$t(&quot;customReport.designerBack&quot;)">
        <a-button icon="left" :aria-label="$t(&quot;customReport.designerBack&quot;)" class="designer-back" @click="backToList">
        </a-button>
      </a-tooltip>
      <div class="designer-title">
        <span :title="report.name" class="designer-title-name">
          {{ report.name||$t("customReport.designerUntitled") }}</span>
          <span class="designer-title-meta">
            {{ datasetLabel+" · "+("published"===report.status?$t("customReport.designerPublished"):$t("customReport.designerDraft")) }}
          </span>
        </div>
      </div>
      <nav :aria-label="$t(&quot;customReport.designerAriaDesignMenu&quot;)" class="designer-menus">
        <a-dropdown placement="bottomLeft">
          <a-button type="link">
            {{ $t("customReport.designerFileMenu") }}
            <a-icon type="down">
            </a-icon>
          </a-button>
          <a-menu slot="overlay" @click="handleDesignerMenu">
            <a-menu-item key="back">
              <a-icon type="folder-open">
              </a-icon>
              {{ $t("customReport.designerMenuBackToList") }}</a-menu-item>
              <a-menu-divider>
              </a-menu-divider>
              <a-menu-item key="properties">
                <a-icon type="setting">
                </a-icon>
                {{ $t("customReport.designerMenuProperties") }}</a-menu-item>
                <a-menu-item key="save" :disabled="!editorReady||saving">
                  <a-icon type="save">
                  </a-icon>
                  {{ $t("customReport.designerMenuSave") }}</a-menu-item>
                  <a-menu-item key="copy">
                    <a-icon type="copy">
                    </a-icon>
                    {{ $t("customReport.designerMenuCopy") }}</a-menu-item>
                    <a-menu-item key="import">
                      <a-icon type="file-excel">
                      </a-icon>
                      {{ $t("customReport.designerMenuImportExcel") }}</a-menu-item>
                      <a-menu-item key="export">
                        <a-icon type="download">
                        </a-icon>
                        {{ $t("customReport.designerMenuExport") }}</a-menu-item>
                        <a-menu-divider>
                        </a-menu-divider>
                        <a-menu-item key="jsonImport">
                          <a-icon type="import">
                          </a-icon>
                          {{ $t("customReport.designerMenuImportJson") }}</a-menu-item>
                          <a-menu-item key="jsonExport">
                            <a-icon type="export">
                            </a-icon>
                            {{ $t("customReport.designerMenuExportJson") }}</a-menu-item>
                          </a-menu>
                        </a-dropdown>
                        <a-dropdown placement="bottomLeft">
                          <a-button type="link">
                            {{ $t("customReport.designerInsertMenu") }}
                            <a-icon type="down">
                            </a-icon>
                          </a-button>
                          <a-menu slot="overlay" @click="handleDesignerMenu">
                            <a-menu-item key="image">
                              <a-icon type="picture">
                              </a-icon>
                              {{ $t("customReport.designerMenuInsertImage") }}</a-menu-item>
                              <a-menu-item key="chart">
                                <a-icon type="bar-chart">
                                </a-icon>
                                {{ $t("customReport.designerMenuInsertChart") }}</a-menu-item>
                              </a-menu>
                            </a-dropdown>
                            <a-dropdown placement="bottomLeft">
                              <a-button type="link">
                                {{ $t("customReport.designerDataMenu") }}
                                <a-icon type="down">
                                </a-icon>
                              </a-button>
                              <a-menu slot="overlay" @click="handleDesignerMenu">
                                <a-menu-item key="query">
                                  <a-icon type="filter">
                                  </a-icon>
                                  {{ $t("customReport.designerMenuQuery") }}</a-menu-item>
                                  <a-menu-item key="sources">
                                    <a-icon type="database">
                                    </a-icon>
                                    {{ $t("customReport.designerMenuSources") }}</a-menu-item>
                                  </a-menu>
                                </a-dropdown>
                                <a-dropdown placement="bottomLeft">
                                  <a-button type="link">
                                    {{ $t("customReport.designerRunMenu") }}
                                    <a-icon type="down">
                                    </a-icon>
                                  </a-button>
                                  <a-menu slot="overlay" @click="handleDesignerMenu">
                                    <a-menu-item key="preview" :disabled="!editorReady||saving">
                                      <a-icon type="eye">
                                      </a-icon>
                                      {{ $t("customReport.designerMenuPreview") }}</a-menu-item>
                                      <a-menu-item key="publish" :disabled="!editorReady||saving||publishing">
                                        <a-icon type="cloud-upload">
                                        </a-icon>
                                        {{ $t("customReport.designerMenuPublish") }}</a-menu-item>
                                        <a-menu-divider>
                                        </a-menu-divider>
                                        <a-menu-item key="versions">
                                          <a-icon type="history">
                                          </a-icon>
                                          {{ $t("customReport.designerMenuVersions") }}</a-menu-item>
                                          <a-menu-item key="runtime">
                                            <a-icon type="clock-circle">
                                            </a-icon>
                                            {{ $t("customReport.designerMenuRuntime") }}</a-menu-item>
                                            <a-menu-divider>
                                            </a-menu-divider>
                                            <a-menu-item disabled="">
                                              <a-icon type="info-circle">
                                              </a-icon>
                                              {{ $t("customReport.designerStatusLabel")+"："+("published"===report.status?$t("customReport.designerPublished"):$t("customReport.designerDraft")) }}
                                            </a-menu-item>
                                          </a-menu>
                                        </a-dropdown>
                                      </nav>
                                      <div class="designer-quick-actions">
                                        <a-button icon="bulb" :disabled="!editorReady||saving" @click="openAiPrompt">
                                          {{ $t("customReport.designerAiPrompt") }}</a-button>
                                          <a-button icon="save" :loading="saving" :disabled="!editorReady" @click="save">
                                            {{ $t("customReport.designerSave") }}</a-button>
                                            <a-button icon="eye" :disabled="!editorReady||saving" @click="preview">
                                              {{ $t("customReport.designerPreview") }}</a-button>
                                              <a-button type="primary" icon="cloud-upload" :loading="publishing" :disabled="!editorReady||saving" @click="publish">
                                                {{ $t("customReport.designerPublish") }}</a-button>
                                              </div>
                                            </div>
                                            <div :style="designerPaneStyle" ref="&quot;designerBody&quot;" class="designer-body">
                                              <aside v-show="!leftPanelCollapsed" class="report-explorer">
                                                <div :title="datasetLabel" class="explorer-dataset">
                                                  <span class="explorer-dataset-name">
                                                    <a-icon type="database">
                                                    </a-icon>
                                                    {{ datasetLabel }}</span>
                                                    <a-tooltip :title="$t(&quot;customReport.designerCollapseFieldPanel&quot;)">
                                                      <a-button type="link" size="small" icon="left" :aria-label="$t(&quot;customReport.designerCollapseFieldPanel&quot;)" @click="(event1471) => (togglePanel(&quot;left&quot;))">
                                                      </a-button>
                                                    </a-tooltip>
                                                  </div>
                                                  <a-tabs size="small" default-active-key="fields" class="explorer-tabs">
                                                    <a-tab-pane key="fields" :tab="$t(&quot;customReport.designerFieldsTab&quot;)">
                                                      <div class="explorer-object">
                                                        <div class="side-heading field-heading">
                                                          <span>
                                                            {{ $t("customReport.designerDataFields")+" " }}
                                                            <small>
                                                              {{ fields.length }}</small>
                                                            </span>
                                                            <a-button type="link" size="small" icon="reload" :title="$t(&quot;customReport.designerRefreshFields&quot;)" :loading="fieldsLoading" @click="loadFields">
                                                            </a-button>
                                                          </div>
                                                          <a-input-search size="small" :placeholder="$t(&quot;customReport.designerSearchFields&quot;)" allow-clear="" v-model="fieldSearch" class="field-search">
                                                          </a-input-search>
                                                          <a-spin :spinning="fieldsLoading">
                                                            <template v-for="event1475 in filteredFields">
                                                              <div :key="event1475.name" :title="$t(&quot;customReport.designerInsertToCell&quot;)" class="resource-field" @click="(event1477) => (insertField(event1475))">
                                                                <a-icon type="plus-circle">
                                                                </a-icon>
                                                                <span>
                                                                  {{ event1475.label||event1475.name }}</span>
                                                                </div>
                                                              </template>
                                                              <template v-if="filteredFields.length">
                                                              </template>
                                                              <template v-else>
                                                                <a-empty :description="fields.length?$t(&quot;customReport.designerNoMatchingFields&quot;):$t(&quot;customReport.designerNoFields&quot;)">
                                                                </a-empty>
                                                              </template>
                                                            </a-spin>
                                                          </div>
                                                        </a-tab-pane>
                                                        <a-tab-pane key="formulas" :tab="$t(&quot;customReport.designerFormulasTab&quot;)">
                                                          <div class="formula-tools">
                                                            <a-select size="small" show-search="" :filter-option="filterCatalogOption" :default-active-first-option="false" v-model="formulaDraft">
                                                            </a-select>
                                                            <template v-if="selectedFormulaDoc">
                                                              <div class="formula-doc">
                                                                <p class="formula-doc-name">
                                                                  {{ selectedFormulaDoc.name }}
                                                                  <span class="formula-doc-group">
                                                                    {{ selectedFormulaDoc.group }}</span>
                                                                  </p>
                                                                  <code class="formula-doc-syntax">
                                                                    {{ selectedFormulaSyntax }}</code>
                                                                    <p class="formula-doc-desc">
                                                                      {{ selectedFormulaDoc.desc }}</p>
                                                                      <template v-if="selectedFormulaDoc.group===$t(&quot;customReport.designerFormulaGroupStat&quot;)">
                                                                        <p class="formula-doc-note">
                                                                          {{ $t("customReport.designerFormulaAggNote",{row:detailRowNumber}) }}
                                                                        </p>
                                                                      </template>
                                                                      <template v-else>
                                                                      </template>
                                                                    </div>
                                                                  </template>
                                                                  <template v-else>
                                                                  </template>
                                                                  <a-button block="" size="small" icon="calculator" @click="insertFormula">
                                                                    {{ $t("customReport.designerInsertFormula") }}</a-button>
                                                                  </div>
                                                                </a-tab-pane>
                                                              </a-tabs>
                                                            </aside>
                                                            <template v-if="leftPanelCollapsed">
                                                              <button type="button" :title="$t(&quot;customReport.designerExpandFieldPanel&quot;)" :aria-label="$t(&quot;customReport.designerExpandFieldPanel&quot;)" class="collapsed-panel-toggle collapsed-panel-toggle-left" @click="(event1485) => (togglePanel(&quot;left&quot;))">
                                                                <a-icon type="right">
                                                                </a-icon>
                                                              </button>
                                                            </template>
                                                            <template v-else>
                                                            </template>
                                                            <div role="separator" aria-orientation="vertical" :title="$t(&quot;customReport.designerDragFieldPanel&quot;)" v-show="!leftPanelCollapsed" class="panel-resizer panel-resizer-left" @mousedown="(event1487) => (startPanelResize(&quot;left&quot;,event1487))">
                                                            </div>
                                                            <main class="designer-center">
                                                              <section class="editor-panel">
                                                                <div class="editor-caption">
                                                                  <div class="editor-caption-title">
                                                                    <a-icon type="table">
                                                                    </a-icon>
                                                                    {{ $t("customReport.designerSheetCaption") }}</div>
                                                                    <div :aria-label="$t(&quot;customReport.designerAriaFreezePane&quot;)" class="sheet-tools">
                                                                      <a-tooltip :title="$t(&quot;customReport.designerFreezeRows&quot;)">
                                                                        <a-button size="small" icon="vertical-align-top" :aria-label="$t(&quot;customReport.designerFreezeRows&quot;)" @click="freezeRows">
                                                                        </a-button>
                                                                      </a-tooltip>
                                                                      <a-tooltip :title="$t(&quot;customReport.designerFreezeColumns&quot;)">
                                                                        <a-button size="small" icon="column-width" :aria-label="$t(&quot;customReport.designerFreezeColumns&quot;)" @click="freezeColumns">
                                                                        </a-button>
                                                                      </a-tooltip>
                                                                      <a-tooltip :title="$t(&quot;customReport.designerCancelFreeze&quot;)">
                                                                        <a-button size="small" icon="unlock" :aria-label="$t(&quot;customReport.designerCancelFreeze&quot;)" @click="cancelFreeze">
                                                                        </a-button>
                                                                      </a-tooltip>
                                                                    </div>
                                                                  </div>
                                                                  <div class="editor-surface">
                                                                    <template v-if="editorReady">
                                                                    </template>
                                                                    <template v-else>
                                                                      <div class="editor-loading">
                                                                        <a-spin size="large">
                                                                        </a-spin>
                                                                        <span>
                                                                          {{ $t("customReport.designerLoading") }}</span>
                                                                        </div>
                                                                      </template>
                                                                      <div class="editor-stage">
                                                                        <div ref="&quot;univerContainer&quot;" class="univer-container">
                                                                        </div>
                                                                        <div ref="&quot;chartOverlayContainer&quot;" class="chart-overlay-host">
                                                                        </div>
                                                                      </div>
                                                                    </div>
                                                                  </section>
                                                                </main>
                                                                <div role="separator" aria-orientation="vertical" :title="$t(&quot;customReport.designerDragPropsPanel&quot;)" v-show="!rightPanelCollapsed" class="panel-resizer panel-resizer-right" @mousedown="(event1489) => (startPanelResize(&quot;right&quot;,event1489))">
                                                                </div>
                                                                <template v-if="rightPanelCollapsed">
                                                                  <button type="button" :title="$t(&quot;customReport.designerExpandPropsPanel&quot;)" :aria-label="$t(&quot;customReport.designerExpandPropsPanel&quot;)" class="collapsed-panel-toggle collapsed-panel-toggle-right" @click="(event1491) => (togglePanel(&quot;right&quot;))">
                                                                    <a-icon type="left">
                                                                    </a-icon>
                                                                  </button>
                                                                </template>
                                                                <template v-else>
                                                                </template>
                                                                <aside v-show="!rightPanelCollapsed" ref="&quot;properties&quot;" class="report-properties">
                                                                  <div class="side-heading">
                                                                    <span>
                                                                      {{ $t("customReport.designerProperties") }}</span>
                                                                      <a-tooltip :title="$t(&quot;customReport.designerCollapsePropsPanel&quot;)">
                                                                        <a-button type="link" size="small" icon="right" :aria-label="$t(&quot;customReport.designerCollapsePropsPanel&quot;)" @click="(event1493) => (togglePanel(&quot;right&quot;))">
                                                                        </a-button>
                                                                      </a-tooltip>
                                                                    </div>
                                                                    <a-tabs size="small" :active-key="propertyTab" @change="(event1495) => { propertyTab=event1495; }">
                                                                      <a-tab-pane key="charts" :tab="$t(&quot;customReport.designerChartsTab&quot;)">
                                                                        <div class="chart-tools">
                                                                          <div class="chart-tools-controls">
                                                                            <a-select size="small" v-model="chartDraft.type" class="chart-type-select">
                                                                              <a-select-option value="line">
                                                                                {{ $t("customReport.designerChartTypeLine") }}</a-select-option>
                                                                                <a-select-option value="bar">
                                                                                  {{ $t("customReport.designerChartTypeBar") }}</a-select-option>
                                                                                  <a-select-option value="pie">
                                                                                    {{ $t("customReport.designerChartTypePie") }}</a-select-option>
                                                                                    <a-select-option value="scatter">
                                                                                      {{ $t("customReport.designerChartTypeScatter") }}</a-select-option>
                                                                                    </a-select>
                                                                                    <a-input size="small" :placeholder="$t(&quot;customReport.designerChartTitle&quot;)" v-model="chartDraft.title" class="chart-title-input">
                                                                                    </a-input>
                                                                                    <a-select size="small" :placeholder="$t(&quot;customReport.designerChartCategoryField&quot;)" v-model="chartDraft.categoryField" class="chart-category-select">
                                                                                    </a-select>
                                                                                    <a-select mode="multiple" size="small" :placeholder="$t(&quot;customReport.designerChartValueField&quot;)" v-model="chartDraft.valueFields" class="chart-values-select">
                                                                                    </a-select>
                                                                                    <a-checkbox v-model="chartDraft.showLabels">
                                                                                      {{ $t("customReport.designerChartShowLabels") }}</a-checkbox>
                                                                                      <a-button size="small" type="primary" :icon="selectedChartId?&quot;edit&quot;:&quot;plus&quot;" @click="insertChart">
                                                                                        {{ " "+(selectedChartId?$t("customReport.designerChartUpdate"):$t("customReport.designerChartInsert"))+" " }}
                                                                                      </a-button>
                                                                                      <template v-if="selectedChartId">
                                                                                        <a-button size="small" icon="close" @click="clearChartSelection">
                                                                                          {{ $t("customReport.designerChartCancel") }}</a-button>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                        </template>
                                                                                      </div>
                                                                                      <template v-if="charts.length">
                                                                                        <div class="chart-list">
                                                                                        </div>
                                                                                      </template>
                                                                                      <template v-else>
                                                                                      </template>
                                                                                    </div>
                                                                                  </a-tab-pane>
                                                                                  <a-tab-pane key="report" :tab="$t(&quot;customReport.designerReportTab&quot;)">
                                                                                    <a-form layout="vertical" class="property-form">
                                                                                      <a-form-item :label="$t(&quot;customReport.designerReportName&quot;)" required="">
                                                                                        <a-input size="small" v-model="report.name">
                                                                                        </a-input>
                                                                                      </a-form-item>
                                                                                      <a-form-item :label="$t(&quot;customReport.designerStatusLabel&quot;)">
                                                                                        <a-tag :color="&quot;published&quot;===report.status?&quot;green&quot;:&quot;orange&quot;">
                                                                                          {{ " "+("published"===report.status?$t("customReport.designerPublished"):$t("customReport.designerDraft"))+" " }}
                                                                                        </a-tag>
                                                                                      </a-form-item>
                                                                                      <a-form-item :label="$t(&quot;customReport.designerReportDesc&quot;)">
                                                                                        <a-textarea rows="3" v-model="report.description">
                                                                                        </a-textarea>
                                                                                      </a-form-item>
                                                                                      <a-form-item :label="$t(&quot;customReport.designerReportGroup&quot;)">
                                                                                        <a-select allow-clear="" size="small" :placeholder="$t(&quot;customReport.designerNoGroup&quot;)" v-model="report.groupUuid">
                                                                                        </a-select>
                                                                                      </a-form-item>
                                                                                    </a-form>
                                                                                  </a-tab-pane>
                                                                                  <a-tab-pane key="parameters" :tab="$t(&quot;customReport.designerParamsTab&quot;)">
                                                                                    <div class="parameter-editor">
                                                                                      <div class="parameter-editor-toolbar">
                                                                                        <span>
                                                                                          {{ $t("customReport.designerParamsHint") }}</span>
                                                                                          <a-button type="link" size="small" icon="plus" @click="addParameter">
                                                                                            {{ $t("customReport.designerParamsAdd") }}</a-button>
                                                                                          </div>
                                                                                          <template v-if="parameters.length">
                                                                                            <div class="parameter-editor-list">
                                                                                            </div>
                                                                                          </template>
                                                                                          <template v-else>
                                                                                            <a-empty :description="$t(&quot;customReport.designerParamsNone&quot;)">
                                                                                            </a-empty>
                                                                                          </template>
                                                                                        </div>
                                                                                      </a-tab-pane>
                                                                                      <a-tab-pane key="conditions" :tab="$t(&quot;customReport.designerConditionsTab&quot;)">
                                                                                        <div class="parameter-editor">
                                                                                          <div class="parameter-editor-toolbar">
                                                                                            <span>
                                                                                              {{ $t("customReport.designerConditionsHint") }}</span>
                                                                                              <a-button type="link" size="small" icon="plus" @click="addConditionRule">
                                                                                                {{ $t("customReport.designerConditionsAdd") }}</a-button>
                                                                                              </div>
                                                                                              <template v-if="conditionRules.length">
                                                                                                <div class="parameter-editor-list">
                                                                                                </div>
                                                                                              </template>
                                                                                              <template v-else>
                                                                                                <a-empty :description="$t(&quot;customReport.designerConditionsNone&quot;)">
                                                                                                </a-empty>
                                                                                              </template>
                                                                                            </div>
                                                                                          </a-tab-pane>
                                                                                          <a-tab-pane key="runtime" :tab="$t(&quot;customReport.designerRuntimeTab&quot;)">
                                                                                            <a-form layout="vertical" class="property-form">
                                                                                              <a-form-item :label="$t(&quot;customReport.designerAutoRefresh&quot;)">
                                                                                                <div class="runtime-refresh-control">
                                                                                                  <a-switch size="small" v-model="runtimeOptions.autoRefresh">
                                                                                                  </a-switch>
                                                                                                  <a-input-number min="1" max="3600" size="small" v-model="runtimeOptions.refreshSeconds">
                                                                                                  </a-input-number>
                                                                                                  <span class="property-suffix">
                                                                                                    {{ $t("customReport.designerSeconds") }}</span>
                                                                                                  </div>
                                                                                                  <span class="property-suffix">
                                                                                                    {{ $t("customReport.designerRefreshHint") }}</span>
                                                                                                  </a-form-item>
                                                                                                </a-form>
                                                                                              </a-tab-pane>
                                                                                              <a-tab-pane key="print" :tab="$t(&quot;customReport.designerPrintTab&quot;)">
                                                                                                <a-form layout="vertical" class="property-form">
                                                                                                  <a-form-item :label="$t(&quot;customReport.designerPaperSize&quot;)">
                                                                                                    <a-select size="small" v-model="printOptions.paperSize">
                                                                                                      <a-select-option value="A4">
                                                                                                        A4</a-select-option>
                                                                                                        <a-select-option value="A3">
                                                                                                          A3</a-select-option>
                                                                                                          <a-select-option value="A2">
                                                                                                            A2</a-select-option>
                                                                                                            <a-select-option value="A5">
                                                                                                              A5</a-select-option>
                                                                                                              <a-select-option value="A6">
                                                                                                                A6</a-select-option>
                                                                                                                <a-select-option value="Letter">
                                                                                                                  Letter</a-select-option>
                                                                                                                </a-select>
                                                                                                              </a-form-item>
                                                                                                              <a-form-item :label="$t(&quot;customReport.designerPrintOrientation&quot;)">
                                                                                                                <a-radio-group size="small" v-model="printOptions.orientation">
                                                                                                                  <a-radio-button value="portrait">
                                                                                                                    {{ $t("customReport.designerOrientationPortrait") }}</a-radio-button>
                                                                                                                    <a-radio-button value="landscape">
                                                                                                                      {{ $t("customReport.designerOrientationLandscape") }}</a-radio-button>
                                                                                                                    </a-radio-group>
                                                                                                                  </a-form-item>
                                                                                                                  <a-checkbox v-model="printOptions.repeatHeader">
                                                                                                                    {{ $t("customReport.designerRepeatHeader") }}</a-checkbox>
                                                                                                                    <a-input-number size="small" min="0" max="10000" :placeholder="$t(&quot;customReport.designerRowsPerPage&quot;)" v-model="printOptions.rowsPerPage">
                                                                                                                    </a-input-number>
                                                                                                                    <a-form-item :label="$t(&quot;customReport.designerPageHeader&quot;)">
                                                                                                                      <a-input size="small" v-model="printOptions.headerText">
                                                                                                                      </a-input>
                                                                                                                    </a-form-item>
                                                                                                                    <a-form-item :label="$t(&quot;customReport.designerPageFooter&quot;)">
                                                                                                                      <a-input size="small" v-model="printOptions.footerText">
                                                                                                                      </a-input>
                                                                                                                    </a-form-item>
                                                                                                                  </a-form>
                                                                                                                </a-tab-pane>
                                                                                                              </a-tabs>
                                                                                                            </aside>
                                                                                                          </div>
                                                                                                          <a-modal :title="$t(&quot;customReport.designerDatasetTitle&quot;)" width="min(1080px, calc(100vw - 32px))" footer="" wrap-class-name="custom-report-dialog custom-report-query-modal" v-model="showDataSourcePanel">
                                                                                                            <section class="source-panel">
                                                                                                              <header class="source-head">
                                                                                                                <div class="source-head-main">
                                                                                                                  <span class="source-head-title">
                                                                                                                    {{ $t("customReport.designerQueryCondition") }}</span>
                                                                                                                    <span class="source-context">
                                                                                                                      {{ datasetLabel+" · "+periodLabel+" · "+rawPreviewRows.length+" "+$t("customReport.itemsUnit") }}
                                                                                                                    </span>
                                                                                                                  </div>
                                                                                                                  <div class="scheme-controls">
                                                                                                                    <span class="scheme-label">
                                                                                                                      {{ $t("customReport.designerQueryScheme") }}</span>
                                                                                                                      <a-select allow-clear="" :loading="schemesLoading" :placeholder="$t(&quot;customReport.designerSchemeSelect&quot;)" v-model="selectedSchemeUuid" @change="applyScheme">
                                                                                                                      </a-select>
                                                                                                                      <a-button icon="save" @click="openSchemeSave">
                                                                                                                        {{ $t("customReport.designerSchemeSave") }}</a-button>
                                                                                                                        <template v-if="selectedSchemeUuid">
                                                                                                                          <a-button type="link" icon="delete" @click="removeScheme">
                                                                                                                            {{ $t("customReport.designerSchemeDelete") }}</a-button>
                                                                                                                          </template>
                                                                                                                          <template v-else>
                                                                                                                          </template>
                                                                                                                        </div>
                                                                                                                      </header>
                                                                                                                      <div class="source-section">
                                                                                                                        <div class="source-section-head">
                                                                                                                          <div class="source-section-title">
                                                                                                                            {{ $t("customReport.designerDatasetAndFilter") }}</div>
                                                                                                                            <div class="dataset-select">
                                                                                                                              <label>
                                                                                                                                {{ $t("customReport.designerDataset") }}</label>
                                                                                                                                <a-select :loading="datasetsLoading||fieldsLoading" v-model="dataset" @change="changeDataset">
                                                                                                                                </a-select>
                                                                                                                              </div>
                                                                                                                            </div>
                                                                                                                            <report-query-controls :dataset="dataset" v-model="datasetOptions" @input="invalidatePreview">
                                                                                                                            </report-query-controls>
                                                                                                                            <template v-if="isExternalDataset">
                                                                                                                              <custom-report-external-controls :dataset="dataset" v-model="datasetOptions" @fields="applyExternalFields" @input="invalidatePreview">
                                                                                                                              </custom-report-external-controls>
                                                                                                                            </template>
                                                                                                                            <template v-else>
                                                                                                                            </template>
                                                                                                                          </div>
                                                                                                                          <div class="source-section">
                                                                                                                            <div class="source-section-title">
                                                                                                                              {{ $t("customReport.designerSummaryTitle") }}</div>
                                                                                                                              <div class="summary-controls">
                                                                                                                                <div class="summary-control">
                                                                                                                                  <label>
                                                                                                                                    {{ $t("customReport.designerGroupBy") }}</label>
                                                                                                                                    <a-select :disabled="&quot;none&quot;===datasetOptions.aggregate" v-model="datasetOptions.groupBy" @change="loadPreviewRows">
                                                                                                                                      <a-select-option value="none">
                                                                                                                                        {{ $t("customReport.designerGroupNone") }}</a-select-option>
                                                                                                                                        <a-select-option value="device">
                                                                                                                                          {{ $t("customReport.designerGroupDevice") }}</a-select-option>
                                                                                                                                          <a-select-option value="data">
                                                                                                                                            {{ $t("customReport.designerGroupData") }}</a-select-option>
                                                                                                                                            <a-select-option value="hour">
                                                                                                                                              {{ $t("customReport.designerGroupHour") }}</a-select-option>
                                                                                                                                              <a-select-option value="day">
                                                                                                                                                {{ $t("customReport.designerGroupDay") }}</a-select-option>
                                                                                                                                              </a-select>
                                                                                                                                            </div>
                                                                                                                                            <div class="summary-control">
                                                                                                                                              <label>
                                                                                                                                                {{ $t("customReport.designerAggregate") }}</label>
                                                                                                                                                <a-select v-model="datasetOptions.aggregate" @change="loadPreviewRows">
                                                                                                                                                  <a-select-option value="none">
                                                                                                                                                    {{ $t("customReport.designerAggregateDetail") }}</a-select-option>
                                                                                                                                                    <a-select-option value="count">
                                                                                                                                                      {{ $t("customReport.designerAggregateCount") }}</a-select-option>
                                                                                                                                                      <a-select-option value="sum">
                                                                                                                                                        {{ $t("customReport.designerAggregateSum") }}</a-select-option>
                                                                                                                                                        <a-select-option value="avg">
                                                                                                                                                          {{ $t("customReport.designerAggregateAvg") }}</a-select-option>
                                                                                                                                                          <a-select-option value="min">
                                                                                                                                                            {{ $t("customReport.designerAggregateMin") }}</a-select-option>
                                                                                                                                                            <a-select-option value="max">
                                                                                                                                                              {{ $t("customReport.designerAggregateMax") }}</a-select-option>
                                                                                                                                                              <a-select-option value="first">
                                                                                                                                                                {{ $t("customReport.designerAggregateFirst") }}</a-select-option>
                                                                                                                                                                <a-select-option value="last">
                                                                                                                                                                  {{ $t("customReport.designerAggregateLast") }}</a-select-option>
                                                                                                                                                                  <a-select-option value="delta">
                                                                                                                                                                    {{ $t("customReport.designerAggregateDelta") }}</a-select-option>
                                                                                                                                                                  </a-select>
                                                                                                                                                                </div>
                                                                                                                                                                <div class="summary-control">
                                                                                                                                                                  <label>
                                                                                                                                                                    {{ $t("customReport.designerAggregateField") }}</label>
                                                                                                                                                                    <a-select :disabled="&quot;none&quot;===datasetOptions.aggregate||&quot;count&quot;===datasetOptions.aggregate" v-model="datasetOptions.aggregateField" @change="loadPreviewRows">
                                                                                                                                                                    </a-select>
                                                                                                                                                                  </div>
                                                                                                                                                                </div>
                                                                                                                                                              </div>
                                                                                                                                                            </section>
                                                                                                                                                            <template v-if="previewError">
                                                                                                                                                              <a-alert type="error" :message="previewError" show-icon="">
                                                                                                                                                              </a-alert>
                                                                                                                                                            </template>
                                                                                                                                                            <template v-else>
                                                                                                                                                              <template v-if="previewComplete">
                                                                                                                                                              </template>
                                                                                                                                                              <template v-else>
                                                                                                                                                                <a-alert type="warning" :message="$t(&quot;customReport.designerPreviewLimited&quot;)" show-icon="">
                                                                                                                                                                </a-alert>
                                                                                                                                                              </template>
                                                                                                                                                            </template>
                                                                                                                                                            <div class="source-modal-footer">
                                                                                                                                                              <span class="preview-count">
                                                                                                                                                                {{ previewLoading?$t("customReport.designerQuerying"):"".concat($t("customReport.sourceRowsText")," ").concat(previewSourceRows," ").concat($t("customReport.itemsUnit")," / ").concat($t("customReport.currentRowsText")," ").concat(previewRows.length," ").concat($t("customReport.itemsUnit")) }}
                                                                                                                                                              </span>
                                                                                                                                                              <div class="source-modal-actions">
                                                                                                                                                                <a-button @click="(event1607) => { showDataSourcePanel=false; }">
                                                                                                                                                                  {{ $t("customReport.designerCancel") }}</a-button>
                                                                                                                                                                  <a-button type="primary" icon="reload" :loading="previewLoading" @click="runDatasetQuery">
                                                                                                                                                                    {{ $t("customReport.designerQueryData") }}</a-button>
                                                                                                                                                                  </div>
                                                                                                                                                                </div>
                                                                                                                                                              </a-modal>
                                                                                                                                                              <a-modal :title="$t(&quot;customReport.designerSchemeSaveTitle&quot;)" :confirm-loading="schemeSaving" wrap-class-name="custom-report-dialog" v-model="schemeSaveVisible" @ok="saveScheme">
                                                                                                                                                                <a-form layout="vertical">
                                                                                                                                                                  <a-form-item :label="$t(&quot;customReport.designerSchemeName&quot;)" required="">
                                                                                                                                                                    <a-input :placeholder="$t(&quot;customReport.designerSchemeNamePlaceholder&quot;)" v-model="schemeName" @pressEnter="saveScheme">
                                                                                                                                                                    </a-input>
                                                                                                                                                                  </a-form-item>
                                                                                                                                                                </a-form>
                                                                                                                                                              </a-modal>
                                                                                                                                                              <input type="file" accept=".xlsx" ref="&quot;importInput&quot;" class="hidden-file-input" @change="importTemplate"/>
                                                                                                                                                              <input type="file" accept=".json,application/json" ref="&quot;jsonInput&quot;" class="hidden-file-input" @change="importSchemaJson"/>
                                                                                                                                                              <input type="file" accept="image/png,image/jpeg,image/gif" ref="&quot;imageInput&quot;" class="hidden-file-input" @change="insertImageFile"/>
                                                                                                                                                              <custom-report-data-source-manager ref="&quot;dataSourceManager&quot;" @changed="onDataSourcesChanged">
                                                                                                                                                              </custom-report-data-source-manager>
                                                                                                                                                              <custom-report-runtime-panel ref="&quot;runtimePanel&quot;" @changed="loadDatasets">
                                                                                                                                                              </custom-report-runtime-panel>
                                                                                                                                                              <a-modal :title="$t(&quot;customReport.designerVersionsTitle&quot;)" footer="" width="min(680px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="versionsVisible">
                                                                                                                                                                <a-table size="small" row-key="uuid" :columns="versionColumns" :data-source="versions" :loading="versionsLoading" :pagination="{pageSize:6}">
                                                                                                                                                                  <template #publishedAt="slotProps">
                                                                                                                                                                    {{ formatDate(slotProps) }}</template>
                                                                                                                                                                    <template #versionActions="slotProps">
                                                                                                                                                                      <a-popconfirm :title="$t(&quot;customReport.designerVersionRestoreConfirm&quot;)" @confirm="(event1619) => (restoreVersion(slotProps))">
                                                                                                                                                                        <a-button type="link" icon="rollback">
                                                                                                                                                                          {{ $t("customReport.designerVersionRestore") }}</a-button>
                                                                                                                                                                        </a-popconfirm>
                                                                                                                                                                      </template>
                                                                                                                                                                    </a-table>
                                                                                                                                                                  </a-modal>
                                                                                                                                                                  <a-modal :title="$t(&quot;customReport.designerAiPromptTitle&quot;)" width="min(720px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" footer="" :mask-closable="!aiLoading" v-model="aiPromptVisible">
                                                                                                                                                                    <a-alert type="info" show-icon="" :message="$t(&quot;customReport.designerAiPromptTip&quot;)" class="ai-prompt-tip">
                                                                                                                                                                    </a-alert>
                                                                                                                                                                    <a-textarea rows="4" :disabled="aiLoading" :placeholder="$t(&quot;customReport.designerAiPromptPlaceholder&quot;)" v-model="aiPrompt" @pressEnter="onAiPromptEnter" @paste.native="(event1623) => (onAiPaste.apply(null,arguments))">
                                                                                                                                                                    </a-textarea>
                                                                                                                                                                    <template v-if="aiPendingImages.length">
                                                                                                                                                                      <div class="ai-pending-images">
                                                                                                                                                                      </div>
                                                                                                                                                                    </template>
                                                                                                                                                                    <template v-else>
                                                                                                                                                                    </template>
                                                                                                                                                                    <div class="ai-context-row">
                                                                                                                                                                      <span class="ai-context-label">
                                                                                                                                                                        {{ $t("customReport.designerAiContext") }}</span>
                                                                                                                                                                        <span class="ai-context-value">
                                                                                                                                                                          {{ aiContextText }}</span>
                                                                                                                                                                        </div>
                                                                                                                                                                        <div class="ai-actions">
                                                                                                                                                                          <a-tooltip :title="&quot;上传参考图片（最多 &quot;+maxImages+&quot; 张，单张 ≤ 4MB）&quot;">
                                                                                                                                                                            <a-button icon="picture" :disabled="aiLoading||aiPendingImages.length>=maxImages" @click="aiPickImage">
                                                                                                                                                                              上传图片</a-button>
                                                                                                                                                                            </a-tooltip>
                                                                                                                                                                            <a-button type="primary" icon="thunderbolt" :loading="aiLoading" @click="generateAiReport">
                                                                                                                                                                              {{ " "+$t("customReport.designerAiGenerate")+" " }}</a-button>
                                                                                                                                                                              <a-button :disabled="aiLoading" @click="(event1631) => { aiPromptVisible=false; }">
                                                                                                                                                                                {{ $t("customReport.designerCancel") }}</a-button>
                                                                                                                                                                                <template v-if="aiApplied">
                                                                                                                                                                                  <span class="ai-applied">
                                                                                                                                                                                    {{ aiApplied }}</span>
                                                                                                                                                                                  </template>
                                                                                                                                                                                  <template v-else>
                                                                                                                                                                                  </template>
                                                                                                                                                                                </div>
                                                                                                                                                                                <template v-if="aiError">
                                                                                                                                                                                  <a-alert type="error" show-icon="" :message="aiError" class="ai-error">
                                                                                                                                                                                  </a-alert>
                                                                                                                                                                                </template>
                                                                                                                                                                                <template v-else>
                                                                                                                                                                                </template>
                                                                                                                                                                                <input type="file" accept="image/png,image/jpeg,image/gif,image/webp" multiple="" ref="&quot;aiImageInput&quot;" class="hidden-file-input" @change="onAiImagePicked"/>
                                                                                                                                                                                <template v-if="aiPlan">
                                                                                                                                                                                  <a-divider orientation="left" class="ai-divider">
                                                                                                                                                                                    {{ $t("customReport.designerAiResult") }}</a-divider>
                                                                                                                                                                                    <div class="ai-plan-summary">
                                                                                                                                                                                      <div class="ai-plan-title">
                                                                                                                                                                                        <strong>
                                                                                                                                                                                          {{ aiPlan.reportName||$t("customReport.designerAiUntitled") }}
                                                                                                                                                                                        </strong>
                                                                                                                                                                                        <template v-if="aiPlanLayoutText">
                                                                                                                                                                                          <span class="ai-plan-layout">
                                                                                                                                                                                            {{ aiPlanLayoutText }}</span>
                                                                                                                                                                                          </template>
                                                                                                                                                                                          <template v-else>
                                                                                                                                                                                          </template>
                                                                                                                                                                                          <template v-if="aiPlan.description">
                                                                                                                                                                                            <span class="ai-plan-desc">
                                                                                                                                                                                              {{ aiPlan.description }}</span>
                                                                                                                                                                                            </template>
                                                                                                                                                                                            <template v-else>
                                                                                                                                                                                            </template>
                                                                                                                                                                                          </div>
                                                                                                                                                                                          <div class="ai-plan-stats">
                                                                                                                                                                                            {{ " "+$t("customReport.designerAiStats",{cells:aiPlanCellCount,charts:aiPlanChartCount,rules:aiPlanRuleCount,params:aiPlanParamCount})+" " }}
                                                                                                                                                                                          </div>
                                                                                                                                                                                        </div>
                                                                                                                                                                                        <pre class="ai-plan-json">
                                                                                                                                                                                          {{ aiPlanJson }}</pre>
                                                                                                                                                                                          <template v-if="aiPlan.notes">
                                                                                                                                                                                            <div class="ai-plan-notes">
                                                                                                                                                                                              {{ aiPlan.notes }}</div>
                                                                                                                                                                                            </template>
                                                                                                                                                                                            <template v-else>
                                                                                                                                                                                            </template>
                                                                                                                                                                                            <a-button type="primary" icon="check" class="ai-apply-button" @click="applyAiReport">
                                                                                                                                                                                              {{ " "+$t("customReport.designerAiApply")+" " }}</a-button>
                                                                                                                                                                                              <p class="ai-apply-hint">
                                                                                                                                                                                                {{ $t("customReport.designerAiApplyHint") }}</p>
                                                                                                                                                                                              </template>
                                                                                                                                                                                              <template v-else>
                                                                                                                                                                                              </template>
                                                                                                                                                                                            </a-modal>
                                                                                                                                                                                          </div>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_656 from "@/utils/modules/2909.js";
import * as module_657 from "@/utils/modules/53ca.js";
import * as module_658 from "@/utils/runtime/c7eb.js";
import * as module_659 from "@/utils/runtime/1da1.js";
import * as module_660 from "@/constants/modules/5530.js";
import * as module_661 from "@/constants/modules/comp_8f16.js";
import * as module_662 from "@/constants/modules/comp_913d.js";
import * as module_663 from "@/constants/modules/comp_b6fc.js";
import * as module_664 from "@/constants/modules/comp_3bef.js";
import * as module_665 from "@/constants/modules/c1df.js";
import * as module_667 from "@/api/services/41b1.js";
import * as module_668 from "@/utils/modules/45d4.js";
import * as module_669 from "@/utils/modules/2a66.js";
import * as module_670 from "@/utils/modules/9374.js";
import * as module_671 from "@/utils/modules/28e6.js";
import * as module_672 from "@/utils/modules/dd2d.js";
import * as module_673 from "@/utils/modules/ce9d.js";
import * as module_674 from "@/constants/modules/1432.js";
import * as module_679 from "@/utils/modules/2877.js";
import * as __inline_8f16 from "@/utils/modules/8f16.js";
import * as __inline_913d from "@/utils/modules/913d.js";
import * as __inline_b6fc from "@/utils/modules/b6fc.js";
import * as __inline_3bef from "@/utils/modules/3bef.js";
import * as __inline_8ea8 from "@/constants/modules/8ea8.js";
import * as __inline_41b1 from "@/api/services/41b1.js";
import * as __inline_45d4 from "@/utils/modules/45d4.js";
import * as __inline_2a66 from "@/utils/modules/2a66.js";
import * as __inline_9374 from "@/utils/modules/9374.js";
import * as __inline_28e6 from "@/utils/modules/28e6.js";
import * as __inline_dd2d from "@/utils/modules/dd2d.js";
import * as __inline_ce9d from "@/utils/modules/ce9d.js";
import * as __inline_802c from "@/constants/modules/802c.js";
const local666 = __interopDefault(module_665);
var handler675 = function () {
    return {
      range: "last24h",
      periodType: "day",
      periodDate: local666()().format("YYYY-MM-DD"),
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
  list676 = [{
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
export default {
  name: "CustomReportDesigner",
  components: {
    ReportQueryControls: module_661.a,
    CustomReportExternalControls: module_662.a,
    CustomReportDataSourceManager: module_663.a,
    CustomReportRuntimePanel: module_664.a
  },
  data: function () {
    return {
      report: {},
      schema: {},
      fields: [],
      fieldSearch: "",
      fieldsLoading: false,
      datasets: [],
      groups: [],
      datasetsLoading: false,
      schemesLoading: false,
      schemes: [],
      selectedSchemeUuid: void 0,
      schemeSaveVisible: false,
      schemeName: "",
      schemeSaving: false,
      previewLoading: false,
      previewQueryGeneration: 0,
      fieldsGeneration: 0,
      previewComplete: true,
      previewAggregated: false,
      previewSourceRows: 0,
      previewError: "",
      refreshTimer: null,
      initializeGeneration: 0,
      rawPreviewRows: [],
      previewRows: [],
      saving: false,
      publishing: false,
      editorReady: false,
      editor: null,
      charts: [],
      selectedChartId: "",
      formulaDraft: list676[0].items[0].syntax,
      printOptions: {
        paperSize: "A4",
        orientation: "landscape",
        repeatHeader: true,
        rowsPerPage: 0,
        headerText: "",
        footerText: ""
      },
      versionsVisible: false,
      versionsLoading: false,
      versions: [],
      dataset: "history",
      datasetOptions: {
        range: "last24h",
        periodType: "day",
        periodDate: local666()().format("YYYY-MM-DD"),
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
      },
      chartDraft: {
        type: "line",
        title: "",
        categoryField: "recordTime",
        valueFields: [],
        showLabels: false
      },
      showDataSourcePanel: false,
      propertyTab: "report",
      leftPanelWidth: 220,
      rightPanelWidth: 320,
      leftPanelCollapsed: false,
      rightPanelCollapsed: false,
      resizingPanel: "",
      runtimeOptions: {
        autoRefresh: false,
        refreshSeconds: 10
      },
      images: [],
      parameters: [],
      conditionRules: [],
      schemeParameterValues: {},
      aiPromptVisible: false,
      aiPrompt: "",
      aiLoading: false,
      aiError: "",
      aiPlan: null,
      aiApplied: "",
      aiPendingImages: [],
      maxImages: 4,
      maxImageBytes: 4194304
    };
  },
  computed: {
    detailRowNumber: function () {
      return (Number(this.schema && this.schema.bindings && this.schema.bindings.detailRow) || 2) + 1;
    },
    aiContextText: function () {
      var local709 = Array.isArray(this.fields) ? this.fields : [];
      if (!local709.length) return this.$t("customReport.designerAiContextEmpty");
      var local710 = local709.slice(0, 6).map(function (param715) {
          return param715.label || param715.name;
        }).join("、"),
        local711 = local709.length > 6 ? this.$t("customReport.designerAiContextMore", {
          count: local709.length - 6
        }) : "";
      return this.$t("customReport.designerAiContextValue", {
        count: local709.length,
        fields: local710 + local711
      });
    },
    aiPlanCellCount: function () {
      if (!this.aiPlan) return 0;
      if (Array.isArray(this.aiPlan.cells)) return this.aiPlan.cells.length;
      if ("rows" === this.aiPlan.layout) return (this.aiPlan.columns || []).length;
      if ("panel" === this.aiPlan.layout) return (this.aiPlan.cards || []).length;
      if ("matrix" === this.aiPlan.layout) {
        var local717 = module_672.b(this.aiPlan);
        return (local717.rowFields || []).length + (local717.buckets || []).length;
      }
      return 0;
    },
    aiPlanLayoutText: function () {
      var local719 = this.aiPlan && this.aiPlan.layout;
      if (!local719) return "";
      var local720 = String(this.$i18n && this.$i18n.locale || "CN").toUpperCase(),
        local721 = local720.indexOf("CN") === 0,
        local722 = local720.indexOf("TW") >= 0 || local720.indexOf("HANT") >= 0;
      return {
        rows: local722 ? "時間縱向明細" : local721 ? "时间纵向明细" : "Row detail",
        matrix: local722 ? "橫向時間矩陣" : local721 ? "横向时间矩阵" : "Time matrix",
        panel: local722 ? "單值看板" : local721 ? "单值看板" : "Value panel"
      }[local719] || local719;
    },
    aiPlanChartCount: function () {
      return this.aiPlan && Array.isArray(this.aiPlan.charts) ? this.aiPlan.charts.length : 0;
    },
    aiPlanRuleCount: function () {
      return this.aiPlan && Array.isArray(this.aiPlan.conditionalRules) ? this.aiPlan.conditionalRules.length : 0;
    },
    aiPlanParamCount: function () {
      return this.aiPlan && Array.isArray(this.aiPlan.parameters) ? this.aiPlan.parameters.length : 0;
    },
    aiPlanJson: function () {
      if (!this.aiPlan) return "";
      try {
        return JSON.stringify(this.aiPlan, null, 2);
      } catch (local727) {
        return "";
      }
    },
    formulaCatalogGroups: function () {
      var record729 = {
        "统计聚合": this.$t("customReport.designerFormulaGroupStat"),
        "逻辑判断": this.$t("customReport.formulaGroupLogic"),
        "文本处理": this.$t("customReport.formulaGroupText"),
        "日期时间": this.$t("customReport.formulaGroupDateTime"),
        "数学计算": this.$t("customReport.formulaGroupMath"),
        "查找引用": this.$t("customReport.formulaGroupLookup"),
        "点位取值": this.$t("customReport.formulaGroupTagValue"),
        "其他": this.$t("customReport.formulaGroupOther")
      };
      return list676.map(function (param731) {
        return module_660.a(module_660.a({}, param731), {}, {
          group: record729[param731.group] || param731.group
        });
      });
    },
    catalogTextMap: function () {
      var record733 = {};
      return list676.forEach(function (param735) {
        return param735.items.forEach(function (param737) {
          record733[param737.syntax] = "".concat(param737.name, " ").concat(param737.desc, " ").concat(param737.syntax).toLowerCase();
        });
      }), record733;
    },
    selectedFormulaDoc: function () {
      for (var vm739 = this, local740 = 0, local741 = list676; local740 < local741.length; local740++) {
        var local742 = local741[local740],
          local743 = local742.items.find(function (param749) {
            return param749.syntax === vm739.formulaDraft;
          });
        if (local743) return module_660.a(module_660.a({}, local743), {}, {
          group: this.translateFormulaGroup(local742.group),
          desc: this.translateFormulaDesc(local743.name, local743.desc)
        });
      }
      return null;
    },
    selectedFormulaSyntax: function () {
      return this.selectedFormulaDoc ? this.adaptFormulaRows(this.selectedFormulaDoc.syntax) : "";
    },
    filteredFields: function () {
      var local751 = this.fieldSearch.trim().toLowerCase();
      return local751 ? this.fields.filter(function (param753) {
        return "".concat(param753.label || "", " ").concat(param753.name || "").toLowerCase().includes(local751);
      }) : this.fields;
    },
    numericFields: function () {
      return this.fields.filter(function (param755) {
        return ["number", "numeric", "integer", "float"].includes(String(param755.type).toLowerCase());
      });
    },
    datasetLabel: function () {
      var vm757 = this,
        local758 = this.datasets.find(function (param761) {
          return param761.name === vm757.dataset;
        });
      return local758 ? local758.label || local758.name : this.dataset;
    },
    isExternalDataset: function () {
      return String(this.dataset || "").startsWith("external:");
    },
    periodLabel: function () {
      var record763 = {
        shift: this.$t("customReport.periodShift"),
        day: this.$t("customReport.periodDay"),
        week: this.$t("customReport.periodWeek"),
        month: this.$t("customReport.periodMonth"),
        quarter: this.$t("customReport.periodQuarter"),
        year: this.$t("customReport.periodYear"),
        custom: this.$t("customReport.periodCustom")
      };
      return "realtime" === this.dataset ? this.$t("customReport.periodRealtime") : record763[this.datasetOptions.periodType] || this.$t("customReport.periodLast24h");
    },
    versionColumns: function () {
      return [{
        title: this.$t("customReport.versionLabel"),
        dataIndex: "version",
        key: "version",
        width: 90
      }, {
        title: this.$t("customReport.publishedAt"),
        dataIndex: "publishedAt",
        key: "publishedAt",
        scopedSlots: {
          customRender: "publishedAt"
        }
      }, {
        title: this.$t("customReport.publishedBy"),
        dataIndex: "publishedByName",
        key: "publishedByName"
      }, {
        title: this.$t("customReport.versionAction"),
        key: "action",
        scopedSlots: {
          customRender: "versionActions"
        },
        width: 130
      }];
    },
    designerPaneStyle: function () {
      return {
        "--report-left-pane": this.leftPanelCollapsed ? "0px" : "".concat(this.leftPanelWidth, "px"),
        "--report-right-pane": this.rightPanelCollapsed ? "0px" : "".concat(this.rightPanelWidth, "px")
      };
    }
  },
  watch: {
    "$route.params.uuid": function () {
      this.initializeDesigner();
    },
    "runtimeOptions.autoRefresh": function () {
      this.scheduleRefresh();
    },
    "runtimeOptions.refreshSeconds": function () {
      this.scheduleRefresh();
    }
  },
  mounted: function () {
    this.restorePanelLayout();
    this.chartDraft.title = this.$t("customReport.designerChartDefault");
    this.initializeDesigner();
  },
  beforeDestroy: function () {
    this.initializeGeneration += 1;
    this.previewQueryGeneration += 1;
    this.fieldsGeneration += 1;
    this.stopPanelResize();
    this.clearRefreshTimer();
    this.editor && (this.editor.destroy(), this.editor = null);
  },
  methods: {
    restorePanelLayout: function () {
      try {
        var local765 = JSON.parse(window.localStorage.getItem("customReportDesignerPanels") || "{}");
        Number.isFinite(local765.leftPanelWidth) && (this.leftPanelWidth = Math.min(Math.max(local765.leftPanelWidth, 176), 420));
        Number.isFinite(local765.rightPanelWidth) && (this.rightPanelWidth = Math.min(Math.max(local765.rightPanelWidth, 260), 500));
        this.leftPanelCollapsed = Boolean(local765.leftPanelCollapsed);
        this.rightPanelCollapsed = Boolean(local765.rightPanelCollapsed);
      } catch (local767) {}
    },
    translateFormulaGroup: function (param769) {
      return {
        "统计聚合": this.$t("customReport.designerFormulaGroupStat"),
        "逻辑判断": this.$t("customReport.formulaGroupLogic"),
        "文本处理": this.$t("customReport.formulaGroupText"),
        "日期时间": this.$t("customReport.formulaGroupDateTime"),
        "数学计算": this.$t("customReport.formulaGroupMath"),
        "查找引用": this.$t("customReport.formulaGroupLookup"),
        "点位取值": this.$t("customReport.formulaGroupTagValue"),
        "其他": this.$t("customReport.formulaGroupOther")
      }[param769] || param769;
    },
    translateFormulaDesc: function (param771, param772) {
      var local773 = {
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
      }[param771];
      return local773 && (local773[this.$i18n && this.$i18n.locale ? this.$i18n.locale : "CN"] || local773.CN) || param772;
    },
    savePanelLayout: function () {
      try {
        window.localStorage.setItem("customReportDesignerPanels", JSON.stringify({
          leftPanelWidth: this.leftPanelWidth,
          rightPanelWidth: this.rightPanelWidth,
          leftPanelCollapsed: this.leftPanelCollapsed,
          rightPanelCollapsed: this.rightPanelCollapsed
        }));
      } catch (local777) {}
    },
    refreshEditorLayout: function () {
      this.$nextTick(function () {
        window.requestAnimationFrame(function () {
          return window.dispatchEvent(new Event("resize"));
        });
      });
    },
    togglePanel: function (param779) {
      "left" === param779 ? this.leftPanelCollapsed = !this.leftPanelCollapsed : this.rightPanelCollapsed = !this.rightPanelCollapsed;
      this.savePanelLayout();
      this.refreshEditorLayout();
    },
    startPanelResize: function (param781, param782) {
      param782.button === 0 && this.$refs.designerBody && (param782.preventDefault(), this.resizingPanel = param781, document.body.classList.add("report-panel-resizing"), document.addEventListener("mousemove", this.resizePanel), document.addEventListener("mouseup", this.stopPanelResize));
    },
    resizePanel: function (param785) {
      var local786 = this.$refs.designerBody;
      if (local786 && this.resizingPanel) {
        var local787 = local786.getBoundingClientRect().width,
          local788 = 360 + ("left" === this.resizingPanel ? this.rightPanelCollapsed ? 0 : this.rightPanelWidth : this.leftPanelCollapsed ? 0 : this.leftPanelWidth);
        "left" === this.resizingPanel ? this.leftPanelWidth = Math.min(Math.max(param785.clientX - local786.getBoundingClientRect().left, 176), Math.min(420, local787 - local788)) : this.rightPanelWidth = Math.min(Math.max(local786.getBoundingClientRect().right - param785.clientX, 260), Math.min(500, local787 - local788));
        this.refreshEditorLayout();
      }
    },
    stopPanelResize: function () {
      this.resizingPanel && (this.resizingPanel = "", document.body.classList.remove("report-panel-resizing"), document.removeEventListener("mousemove", this.resizePanel), document.removeEventListener("mouseup", this.stopPanelResize), this.savePanelLayout(), this.refreshEditorLayout());
    },
    handleDesignerMenu: function (param793) {
      var vm794 = this,
        record795 = {
          back: this.backToList,
          properties: this.openReportProperties,
          save: this.save,
          copy: this.copyTemplate,
          import: this.openImport,
          export: this.exportTemplate,
          jsonImport: this.openJsonImport,
          jsonExport: this.exportSchemaJson,
          image: this.openImageImport,
          chart: this.openChartProperties,
          query: function () {
            vm794.showDataSourcePanel = true;
          },
          preview: this.preview,
          publish: this.publish,
          sources: function () {
            return vm794.$refs.dataSourceManager.open();
          },
          versions: this.openVersions,
          runtime: function () {
            return vm794.$refs.runtimePanel.open(vm794.report.uuid, vm794.report.name);
          }
        };
      record795[param793.key] && record795[param793.key]();
    },
    initializeDesigner: function () {
      var vm799 = this;
      return module_659.a(module_658.a().mark(function fn801() {
        var local802;
        return module_658.a().wrap(function (param805) {
          for (;;) switch (param805.prev = param805.next) {
            case 0:
              return local802 = ++vm799.initializeGeneration, param805.prev = 1, vm799.clearRefreshTimer(), vm799.editor && vm799.editor.destroy(), vm799.editor = null, vm799.editorReady = false, vm799.invalidatePreview(), param805.next = 9, vm799.load(local802);
            case 9:
              if (local802 === vm799.initializeGeneration) {
                param805.next = 11;
                break;
              }
              return param805.abrupt("return");
            case 11:
              return param805.next = 13, vm799.loadDatasets();
            case 13:
              return param805.next = 15, vm799.loadGroups();
            case 15:
              return param805.next = 17, vm799.loadSchemes();
            case 17:
              if (local802 === vm799.initializeGeneration) {
                param805.next = 19;
                break;
              }
              return param805.abrupt("return");
            case 19:
              return param805.next = 21, vm799.loadFields();
            case 21:
              if (local802 === vm799.initializeGeneration) {
                param805.next = 23;
                break;
              }
              return param805.abrupt("return");
            case 23:
              return param805.next = 25, vm799.loadPreviewRows();
            case 25:
              if (local802 === vm799.initializeGeneration) {
                param805.next = 27;
                break;
              }
              return param805.abrupt("return");
            case 27:
              return param805.next = 29, vm799.$nextTick();
            case 29:
              return param805.next = 31, vm799.mountEditor(local802);
            case 31:
              local802 === vm799.initializeGeneration && vm799.scheduleRefresh();
              param805.next = 37;
              break;
            case 34:
              param805.prev = 34;
              param805.t0 = param805.catch(1);
              local802 === vm799.initializeGeneration && vm799.$message.error(vm799.$t("customReport.designerLoadReportFailed"));
            case 37:
            case "end":
              return param805.stop();
          }
        }, fn801, null, [[1, 34]]);
      }))();
    },
    load: function () {
      var local807 = arguments,
        vm808 = this;
      return module_659.a(module_658.a().mark(function fn811() {
        var local812, local813, local814, local815;
        return module_658.a().wrap(function (param821) {
          for (;;) switch (param821.prev = param821.next) {
            case 0:
              return local812 = local807.length > 0 && void 0 !== local807[0] ? local807[0] : vm808.initializeGeneration, param821.next = 3, module_667.l(vm808.$route.params.uuid);
            case 3:
              if (local813 = param821.sent, local812 === vm808.initializeGeneration) {
                param821.next = 6;
                break;
              }
              return param821.abrupt("return");
            case 6:
              if ((local814 = local813 && local813.data) && Number(local814.code) === 0 && local814.data) {
                param821.next = 9;
                break;
              }
              throw new Error(local814 && (local814.error || local814.msg) || "报表不存在或无权访问");
            case 9:
              vm808.report = local814.data;
              param821.prev = 10;
              vm808.schema = module_671.a("string" == typeof vm808.report.schema ? JSON.parse(vm808.report.schema) : vm808.report.schema || {});
              param821.next = 17;
              break;
            case 14:
              throw param821.prev = 14, param821.t0 = param821.catch(10), new Error("报表模板损坏，请从有效版本恢复");
            case 17:
              vm808.dataset = vm808.schema.dataset || "history";
              vm808.schemeParameterValues = {};
              vm808.datasetOptions = module_660.a(module_660.a({}, handler675()), vm808.schema.datasetOptions || {});
              vm808.datasetOptions.deviceUuids = vm808.datasetOptions.deviceUuids || vm808.datasetOptions.deviceUuidsText || [];
              vm808.datasetOptions.dataUuids = vm808.datasetOptions.dataUuids || vm808.datasetOptions.dataUuidsText || [];
              delete vm808.datasetOptions.deviceUuidsText;
              delete vm808.datasetOptions.dataUuidsText;
              vm808.datasetOptions.limit = Number(vm808.datasetOptions.limit) || 200;
              vm808.runtimeOptions = module_660.a({
                autoRefresh: false,
                refreshSeconds: 10
              }, vm808.schema.runtime || {});
              vm808.runtimeOptions.refreshSeconds = Math.min(Math.max(Number(vm808.runtimeOptions.refreshSeconds) || 10, 1), 3600);
              vm808.images = Array.isArray(vm808.schema.images) ? vm808.schema.images.map(function (param823) {
                return module_660.a({}, param823);
              }) : [];
              vm808.printOptions = module_660.a(module_660.a({}, {
                paperSize: "A4",
                orientation: "landscape",
                repeatHeader: true,
                rowsPerPage: 0,
                headerText: "",
                footerText: ""
              }), vm808.schema.print || {});
              vm808.printOptions.rowsPerPage = Number(vm808.printOptions.rowsPerPage) || 0;
              vm808.charts = Array.isArray(vm808.schema.charts) ? vm808.schema.charts.map(function (param825) {
                return module_660.a({}, param825);
              }) : [];
              vm808.selectedChartId = "";
              vm808.chartDraft = {
                type: "line",
                title: "趋势图",
                categoryField: "recordTime",
                valueFields: [],
                showLabels: false
              };
              (local815 = Array.isArray(vm808.schema.charts) ? vm808.schema.charts[0] : null) && (vm808.chartDraft = module_660.a(module_660.a({}, vm808.chartDraft), {}, {
                type: local815.type || vm808.chartDraft.type,
                title: local815.title || vm808.chartDraft.title,
                categoryField: local815.categoryField || vm808.chartDraft.categoryField,
                valueFields: Array.isArray(local815.valueFields) ? local815.valueFields.slice() : [],
                showLabels: Boolean(local815.showLabels)
              }), vm808.selectedChartId = local815.id || "");
              vm808.parameters = vm808.normaliseParameters(vm808.schema.parameters);
              vm808.conditionRules = vm808.normaliseConditionRules(vm808.schema.conditionalRules);
            case 37:
            case "end":
              return param821.stop();
          }
        }, fn811, null, [[10, 14]]);
      }))();
    },
    normaliseParameters: function (param827) {
      return Array.isArray(param827) ? param827.filter(function (param829) {
        return param829 && param829.name;
      }).map(function (param831, param832) {
        return {
          name: String(param831.name),
          label: param831.label || param831.name,
          type: param831.type || "text",
          required: Boolean(param831.required),
          defaultValue: void 0 !== param831.defaultValue ? param831.defaultValue : void 0 !== param831.default ? param831.default : "",
          optionsText: Array.isArray(param831.options) ? param831.options.join(",") : "",
          _key: "".concat(param831.name, "-").concat(param832, "-").concat(Date.now())
        };
      }) : [];
    },
    serialiseParameters: function () {
      var instance835 = new Set();
      return this.parameters.map(function (param837) {
        var local838 = String(param837.name || "").trim();
        if (!/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(local838)) throw new Error("参数名无效：".concat(local838 || "空名称"));
        if (instance835.has(local838)) throw new Error("参数名重复：".concat(local838));
        instance835.add(local838);
        var record839 = {
          name: local838,
          label: String(param837.label || local838).trim(),
          type: param837.type || "text",
          required: Boolean(param837.required),
          defaultValue: param837.defaultValue
        };
        return "select" !== record839.type && "multiSelect" !== record839.type || (record839.options = String(param837.optionsText || "").split(/[，,\n]/).map(function (param843) {
          return param843.trim();
        }).filter(Boolean)), record839;
      });
    },
    normaliseConditionRules: function (param845) {
      return (Array.isArray(param845) ? param845 : []).map(function (param847, param848) {
        return {
          field: String(param847.field || ""),
          operator: param847.operator || "eq",
          value: void 0 === param847.value || null === param847.value ? "" : String(param847.value),
          style: {
            color: param847.style && param847.style.color || "#cf1322",
            background: param847.style && param847.style.background || "#fff1f0",
            bold: Boolean(param847.style && param847.style.bold),
            italic: Boolean(param847.style && param847.style.italic)
          },
          hideRow: Boolean(param847.hideRow),
          stopIfTrue: Boolean(param847.stopIfTrue),
          _key: param847._key || "condition-".concat(param848, "-").concat(Date.now())
        };
      });
    },
    serialiseConditionRules: function () {
      return this.conditionRules.map(function (param851, param852) {
        if (!param851.field) throw new Error("第 ".concat(param852 + 1, " 条条件格式请选择字段"));
        return {
          field: param851.field,
          operator: param851.operator || "eq",
          value: param851.value,
          style: module_660.a({}, param851.style),
          hideRow: Boolean(param851.hideRow),
          stopIfTrue: Boolean(param851.stopIfTrue)
        };
      });
    },
    addConditionRule: function () {
      this.conditionRules.push({
        field: this.fields[0] ? this.fields[0].name : "",
        operator: "eq",
        value: "",
        style: {
          color: "#cf1322",
          background: "#fff1f0",
          bold: false,
          italic: false
        },
        hideRow: false,
        stopIfTrue: false,
        _key: "condition-".concat(Date.now(), "-").concat(this.conditionRules.length)
      });
    },
    removeConditionRule: function (param855) {
      this.conditionRules.splice(param855, 1);
    },
    addParameter: function () {
      var local857 = this.parameters.length + 1;
      this.parameters.push({
        name: "parameter".concat(local857),
        label: "参数".concat(local857),
        type: "text",
        required: false,
        defaultValue: "",
        optionsText: "",
        _key: "parameter-".concat(Date.now(), "-").concat(local857)
      });
    },
    removeParameter: function (param859) {
      this.parameters.splice(param859, 1);
    },
    openAiPrompt: function () {
      this.aiError = "";
      this.aiApplied = "";
      this.aiPendingImages = [];
      this.aiPromptVisible = true;
    },
    onAiPromptEnter: function (param861) {
      param861 && param861.shiftKey || (param861 && param861.preventDefault(), this.generateAiReport());
    },
    onAiPaste: function (param863) {
      var vm864 = this,
        local865 = param863.clipboardData,
        local866 = local865 && local865.items;
      if (local866 && local866.length) {
        for (var list867 = [], local868 = 0; local868 < local866.length; local868++) {
          var local869 = local866[local868];
          if ("file" === local869.kind && String(local869.type || "").indexOf("image/") === 0) {
            var local870 = local869.getAsFile();
            local870 && list867.push(local870);
          }
        }
        list867.length && (param863.preventDefault(), list867.forEach(function (param879) {
          return vm864.addAiImageFile(param879);
        }));
      }
    },
    aiPickImage: function () {
      this.aiPendingImages.length >= this.maxImages ? this.$message.warning("最多附带 " + this.maxImages + " 张图片") : this.$refs.aiImageInput && this.$refs.aiImageInput.click();
    },
    onAiImagePicked: function (param881) {
      var vm882 = this;
      (param881 && param881.target && param881.target.files ? Array.from(param881.target.files) : []).forEach(function (param885) {
        return vm882.addAiImageFile(param885);
      });
      param881 && param881.target && (param881.target.value = "");
    },
    addAiImageFile: function (param887) {
      var vm888 = this;
      if (param887) {
        if (this.aiPendingImages.length >= this.maxImages) this.$message.warning("最多附带 " + this.maxImages + " 张图片");else {
          if (-1 !== ["image/png", "image/jpeg", "image/gif", "image/webp"].indexOf(param887.type)) {
            if (param887.size > this.maxImageBytes) this.$message.warning("单张图片不能超过 4MB，请压缩后重试");else {
              var instance889 = new FileReader();
              instance889.onload = function () {
                vm888.aiPendingImages.length >= vm888.maxImages ? vm888.$message.warning("最多附带 " + vm888.maxImages + " 张图片") : vm888.aiPendingImages.push({
                  id: "ai-img-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
                  name: param887.name || "image",
                  dataUrl: instance889.result
                });
              };
              instance889.onerror = function () {
                return vm888.$message.error("图片读取失败，请重试");
              };
              instance889.readAsDataURL(param887);
            }
          } else this.$message.warning("只支持 PNG / JPG / GIF / WebP 图片");
        }
      }
    },
    removeAiImage: function (param893) {
      this.aiPendingImages = this.aiPendingImages.filter(function (param895) {
        return param895.id !== param893;
      });
    },
    buildAiContext: function () {
      var local897 = (this.fields || []).map(function (param903) {
          return {
            name: param903.name,
            label: param903.label || param903.name,
            type: param903.type || ""
          };
        }),
        local898 = (this.parameters || []).map(function (param905) {
          return param905.name;
        }).filter(Boolean),
        list899 = ["数据集：".concat(this.dataset || "history"), "明细起始行：第 ".concat(this.detailRowNumber, " 行"), "字段数量：".concat(local897.length), "已有参数：".concat(local898.length ? local898.join("、") : "无"), "已有图表：".concat((this.charts || []).length, " 个"), "已有条件格式：".concat((this.conditionRules || []).length, " 条")];
      return {
        reportName: this.report && this.report.name ? this.report.name : "",
        detailStartRow: this.detailRowNumber,
        fields: local897,
        currentSummary: list899.join("；")
      };
    },
    generateAiReport: function () {
      var vm907 = this;
      return module_659.a(module_658.a().mark(function fn909() {
        var local910, local911, local912, local913, local914, local915;
        return module_658.a().wrap(function (param923) {
          for (;;) switch (param923.prev = param923.next) {
            case 0:
              if (local910 = (vm907.aiPrompt || "").trim(), vm907.aiError = "", vm907.aiApplied = "", local910) {
                param923.next = 6;
                break;
              }
              return vm907.aiError = vm907.$t("customReport.designerAiEmptyPrompt"), param923.abrupt("return");
            case 6:
              return vm907.aiLoading = true, vm907.aiPlan = null, local911 = vm907.aiPendingImages.map(function (param925) {
                return param925.dataUrl;
              }), param923.prev = 9, param923.next = 12, module_674.f({
                prompt: local910,
                context: vm907.buildAiContext(),
                images: local911
              });
            case 12:
              if (local912 = param923.sent, !(local913 = local912 && local912.data ? local912.data : local912) || void 0 === local913.code || Number(local913.code) === 0) {
                param923.next = 17;
                break;
              }
              return vm907.aiError = vm907.$t("customReport.designerAiFail") + (local913.msg || ""), param923.abrupt("return");
            case 17:
              if (local914 = local913 && "string" == typeof local913.result ? local913.result : JSON.stringify(local913 && local913.result || {}), local915 = vm907.parseAiPlan(local914)) {
                param923.next = 22;
                break;
              }
              return vm907.aiError = vm907.$t("customReport.designerAiParseFail"), param923.abrupt("return");
            case 22:
              vm907.aiPlan = local915;
              vm907.aiPendingImages = [];
              param923.next = 29;
              break;
            case 26:
              param923.prev = 26;
              param923.t0 = param923.catch(9);
              vm907.aiError = vm907.$t("customReport.designerAiFail") + (param923.t0 && param923.t0.message ? param923.t0.message : param923.t0);
            case 29:
              return param923.prev = 29, vm907.aiLoading = false, param923.finish(29);
            case 32:
            case "end":
              return param923.stop();
          }
        }, fn909, null, [[9, 26, 29, 32]]);
      }))();
    },
    parseAiPlan: function (param927) {
      if (!param927) return null;
      var local928 = String(param927).trim(),
        local929 = local928.match(/```(?:json)?\s*([\s\S]*?)```/i);
      local929 && (local928 = local929[1].trim());
      var local930 = local928.indexOf("{"),
        local931 = local928.lastIndexOf("}");
      if (-1 === local930 || local931 <= local930) return null;
      try {
        var local932 = JSON.parse(local928.substring(local930, local931 + 1));
        return local932 && "object" === module_657.a(local932) ? local932 : null;
      } catch (local939) {
        return null;
      }
    },
    applyAiReport: function () {
      var vm941 = this;
      return module_659.a(module_658.a().mark(function fn943() {
        var local944, local945, local946, local947, local948, local949, local950, local951, local952, local953, local954, local955, local956, local957, local958, local959, local960, local961, local962, local963, local964, local965, local966, local967, local968, local969, local970, local971, local972, local973, local974, local975, local976, local977, local978;
        return module_658.a().wrap(function (param1015) {
          for (;;) switch (param1015.prev = param1015.next) {
            case 0:
              if (local944 = vm941.aiPlan) {
                param1015.next = 3;
                break;
              }
              return param1015.abrupt("return");
            case 3:
              if (local944.layout || !Array.isArray(local944.cells)) {
                param1015.next = 8;
                break;
              }
              if (!local944.cells.some(function (param1017) {
                if (!param1017 || "string" != typeof param1017.value) return false;
                var local1018 = Number((String(param1017.cell || "").match(/(\d+)\s*$/) || [])[1] || 0);
                return local1018 > 0 && local1018 <= 2 && /^\{\{[\s\S]+\}\}$/.test(param1017.value.trim());
              })) {
                param1015.next = 8;
                break;
              }
              return vm941.aiError = "AI 返回的是旧版逐格格式，表头会被写成变量。请重启后端服务加载新版提示词后重新生成。", param1015.abrupt("return");
            case 8:
              if ("matrix" === local944.layout && Array.isArray(vm941.previewRows) && vm941.previewRows.length && (local945 = Array.isArray(vm941.fields) ? vm941.fields : [], local946 = (local945.find(function (param1021) {
                return /time|date/i.test(String(param1021.type || "")) || /time/i.test(String(param1021.name || ""));
              }) || {}).name || "recordTime", local947 = local944.bucketPattern || {}, (local948 = module_673.a(vm941.previewRows, {
                hourField: local946,
                keyPrefix: local947.keyPrefix || "h",
                labelPrefix: local947.labelPrefix || "",
                labelSuffix: void 0 === local947.labelSuffix ? "h" : local947.labelSuffix,
                width: local947.width
              })) && (local949 = Number(local947.from), local950 = Number(local947.to), local951 = Number.isFinite(local949) && Number.isFinite(local950), local952 = local948.from, local953 = local948.to, local951 && (local952 = Math.min(local949, local952), local953 = Math.max(local950, local953)), local944.bucketPattern = {
                from: local952,
                to: local953,
                keyPrefix: local947.keyPrefix || "h",
                labelPrefix: local947.labelPrefix || "",
                labelSuffix: void 0 === local947.labelSuffix ? "h" : local947.labelSuffix,
                width: local947.width
              }, delete local944.buckets)), !Array.isArray(vm941.fields) || !vm941.fields.length) {
                param1015.next = 20;
                break;
              }
              if (local954 = new Set(vm941.fields.map(function (param1023) {
                return param1023.name;
              })), local955 = [], !Array.isArray(local944.columns)) {
                param1015.next = 17;
                break;
              }
              if (local944.columns = local944.columns.filter(function (param1025) {
                return !(param1025 && param1025.key && !local954.has(String(param1025.key))) || (local955.push(String(param1025.key)), false);
              }), local944.columns.length) {
                param1015.next = 17;
                break;
              }
              return vm941.aiError = "AI 生成的列全部引用了不存在的字段（".concat(Array.from(new Set(local955)).join("、"), "），已中止应用。请重新生成或先用「获取字段」确认数据集字段。"), param1015.abrupt("return");
            case 17:
              Array.isArray(local944.rowFields) && (local944.rowFields = local944.rowFields.filter(function (param1027) {
                return !(param1027 && param1027.key && !local954.has(String(param1027.key))) || (local955.push(String(param1027.key)), false);
              }));
              Array.isArray(local944.cards) && (local944.cards = local944.cards.filter(function (param1029) {
                return !(param1029 && param1029.key && !local954.has(String(param1029.key)) && !param1029.formula) || (local955.push(String(param1029.key)), false);
              }));
              local955.length && (local956 = Array.from(new Set(local955)), vm941.aiError = "已剔除不存在的字段：".concat(local956.join("、"), "（这些列不会出现在报表中）"));
            case 20:
              if (!vm941.editor || "number" == typeof vm941.editor.layoutVersion || "function" != typeof vm941.mountEditor) {
                param1015.next = 33;
                break;
              }
              try {
                "function" == typeof vm941.editor.destroy && vm941.editor.destroy();
              } catch (local1031) {}
              return vm941.editor = null, vm941.editorReady = false, (local957 = vm941.$refs && vm941.$refs.univerContainer) && (local957.innerHTML = ""), param1015.prev = 26, param1015.next = 29, vm941.mountEditor();
            case 29:
              param1015.next = 33;
              break;
            case 31:
              param1015.prev = 31;
              param1015.t0 = param1015.catch(26);
            case 33:
              if (vm941.editor && "function" == typeof vm941.editor.applyAICells) {
                param1015.next = 36;
                break;
              }
              return vm941.aiError = vm941.$t("customReport.designerAiNoEditor"), param1015.abrupt("return");
            case 36:
              if (local958 = 0, param1015.prev = 37, !local944.layout) {
                param1015.next = 47;
                break;
              }
              if ("function" == typeof vm941.editor.applyLayout) {
                param1015.next = 42;
                break;
              }
              return vm941.aiError = "当前编辑器不支持新版布局渲染，请重新构建前端（npm run build）后重试。", param1015.abrupt("return");
            case 42:
              local959 = vm941.editor.applyLayout(local944);
              (local958 = local959 && local959.cells ? local959.cells : 0) ? local959 && local959.error : (local960 = local959 && local959.error ? "（".concat(local959.error, "）") : "", vm941.aiError = "AI 结构已解析，但未写入任何单元格，请检查返回的列配置后重试。" + local960);
              param1015.next = 48;
              break;
            case 47:
              "function" == typeof vm941.editor.applyAICells && (local961 = vm941.editor.applyAICells(local944), local958 = local961 && local961.cells ? local961.cells : 0);
            case 48:
              param1015.next = 55;
              break;
            case 50:
              param1015.prev = 50;
              param1015.t1 = param1015.catch(37);
              local962 = param1015.t1 && param1015.t1.message ? param1015.t1.message : String(param1015.t1);
              vm941.aiError = "AI 结构已生成，但写入表格时出错：".concat(local962, "。请按 F12 查看 Console 中 [AI 报表] 的调用栈。");
              local958 = 0;
            case 55:
              local944.reportName && !String(vm941.report.name || "").trim() && (vm941.report.name = local944.reportName);
              local944.description && !String(vm941.report.description || "").trim() && (vm941.report.description = local944.description);
              local963 = 0;
              Array.isArray(local944.parameters) && local944.parameters.forEach(function (param1033) {
                if (param1033 && param1033.name) {
                  var local1034 = String(param1033.name).trim();
                  /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(local1034) && ((vm941.parameters || []).some(function (param1037) {
                    return param1037.name === local1034;
                  }) || (vm941.parameters.push({
                    name: local1034,
                    label: param1033.label || local1034,
                    type: param1033.type || "text",
                    required: true === param1033.required,
                    defaultValue: void 0 !== param1033.defaultValue && null !== param1033.defaultValue ? String(param1033.defaultValue) : "",
                    optionsText: Array.isArray(param1033.options) ? param1033.options.join("\n") : "",
                    _key: "parameter-ai-".concat(Date.now(), "-").concat(local963)
                  }), local963++));
                }
              });
              local964 = 0;
              Array.isArray(local944.conditionalRules) && local944.conditionalRules.forEach(function (param1039) {
                if (param1039 && param1039.field) {
                  var local1040 = param1039.style && "object" === module_657.a(param1039.style) ? param1039.style : {};
                  vm941.conditionRules.push({
                    field: String(param1039.field),
                    operator: param1039.operator || "eq",
                    value: void 0 === param1039.value || null === param1039.value ? "" : String(param1039.value),
                    style: {
                      color: local1040.color || "#cf1322",
                      background: local1040.background || "#fff1f0",
                      bold: Boolean(local1040.bold),
                      italic: Boolean(local1040.italic)
                    },
                    hideRow: Boolean(param1039.hideRow),
                    stopIfTrue: Boolean(param1039.stopIfTrue),
                    _key: "condition-ai-".concat(Date.now(), "-").concat(local964)
                  });
                  local964++;
                }
              });
              local965 = 0;
              Array.isArray(local944.charts) && "function" == typeof vm941.editor.insertChart && (local944.charts.forEach(function (param1043) {
                if (param1043 && "object" === module_657.a(param1043)) try {
                  vm941.editor.insertChart({
                    type: param1043.type || "line",
                    title: param1043.title || "",
                    categoryField: param1043.categoryField || "recordTime",
                    valueFields: Array.isArray(param1043.valueFields) ? param1043.valueFields : []
                  });
                  local965++;
                } catch (local1045) {}
              }), local965 && "function" == typeof vm941.editor.getCharts && (vm941.charts = vm941.editor.getCharts()));
              local966 = false;
              local944.datasetOptions && "object" === module_657.a(local944.datasetOptions) && (local967 = ["day", "week", "month", "quarter", "year", "shift", "custom"], local968 = ["none", "device", "data", "hour", "day"], local969 = ["none", "count", "sum", "avg", "min", "max", "first", "last", "delta"], local970 = new Set((vm941.numericFields || []).map(function (param1047) {
                return param1047.name;
              })), local971 = {}, local944.datasetOptions.periodType && -1 !== local967.indexOf(local944.datasetOptions.periodType) && (local971.periodType = local944.datasetOptions.periodType, local966 = true), void 0 !== local944.datasetOptions.periodOffset && null !== local944.datasetOptions.periodOffset && (local972 = Number(local944.datasetOptions.periodOffset), Number.isFinite(local972) && (local971.periodOffset = local972, local966 = true)), local944.datasetOptions.groupBy && -1 !== local968.indexOf(local944.datasetOptions.groupBy) && (local971.groupBy = local944.datasetOptions.groupBy, local966 = true), local944.datasetOptions.aggregate && -1 !== local969.indexOf(local944.datasetOptions.aggregate) && (local971.aggregate = local944.datasetOptions.aggregate, local966 = true), local944.datasetOptions.aggregateField && "string" == typeof local944.datasetOptions.aggregateField && local970.has(local944.datasetOptions.aggregateField) && (local971.aggregateField = local944.datasetOptions.aggregateField, local966 = true), void 0 !== local944.datasetOptions.limit && null !== local944.datasetOptions.limit && (local973 = Number(local944.datasetOptions.limit), Number.isFinite(local973) && local973 >= 1 && local973 <= 1000 && (local971.limit = local973, local966 = true)), void 0 !== local944.datasetOptions.sampleIntervalSeconds && null !== local944.datasetOptions.sampleIntervalSeconds && (local974 = Number(local944.datasetOptions.sampleIntervalSeconds), Number.isFinite(local974) && local974 >= 0 && local974 <= 86400 && (local971.sampleIntervalSeconds = local974, local966 = true)), Object.keys(local971).length && (vm941.datasetOptions = Object.assign({}, vm941.datasetOptions, local971)));
              local944.printOptions && "object" === module_657.a(local944.printOptions) && (local975 = ["A2", "A3", "A4", "A5", "A6", "Letter"], local976 = ["portrait", "landscape"], local977 = {}, local944.printOptions.paperSize && -1 !== local975.indexOf(local944.printOptions.paperSize) && (local977.paperSize = local944.printOptions.paperSize), local944.printOptions.orientation && -1 !== local976.indexOf(local944.printOptions.orientation) && (local977.orientation = local944.printOptions.orientation), "boolean" == typeof local944.printOptions.repeatHeader && (local977.repeatHeader = local944.printOptions.repeatHeader), void 0 !== local944.printOptions.rowsPerPage && null !== local944.printOptions.rowsPerPage && (local978 = Number(local944.printOptions.rowsPerPage), Number.isFinite(local978) && local978 >= 0 && local978 <= 10000 && (local977.rowsPerPage = local978)), "string" == typeof local944.printOptions.headerText && (local977.headerText = local944.printOptions.headerText), "string" == typeof local944.printOptions.footerText && (local977.footerText = local944.printOptions.footerText), Object.keys(local977).length && (vm941.printOptions = Object.assign({}, vm941.printOptions, local977)));
              local966 && "function" == typeof vm941.loadPreviewRows && vm941.$nextTick(function () {
                try {
                  vm941.loadPreviewRows();
                } catch (local1049) {}
              });
              vm941.aiApplied = vm941.$t("customReport.designerAiApplied", {
                cells: local958,
                charts: local965,
                params: local963,
                rules: local964
              });
              vm941.$message.success(vm941.aiApplied);
            case 69:
            case "end":
              return param1015.stop();
          }
        }, fn943, null, [[26, 31], [37, 50]]);
      }))();
    },
    loadFields: function () {
      var vm1051 = this;
      return module_659.a(module_658.a().mark(function fn1053() {
        var local1054, local1055, local1056, local1057, local1058, local1059, local1060;
        return module_658.a().wrap(function (param1069) {
          for (;;) switch (param1069.prev = param1069.next) {
            case 0:
              return local1054 = ++vm1051.fieldsGeneration, vm1051.fieldsLoading = true, param1069.prev = 2, param1069.next = 5, module_667.m(vm1051.dataset, {
                table: vm1051.datasetOptions.externalTable
              });
            case 5:
              if (local1055 = param1069.sent, local1054 === vm1051.fieldsGeneration) {
                param1069.next = 8;
                break;
              }
              return param1069.abrupt("return");
            case 8:
              if (local1055.data && Number(local1055.data.code) === 0) {
                param1069.next = 10;
                break;
              }
              throw new Error("字段读取失败");
            case 10:
              local1056 = local1055.data && Array.isArray(local1055.data.fields) ? local1055.data.fields : [];
              vm1051.fields = local1056.filter(function (param1071) {
                return !["deviceUuid", "modelDataUuid"].includes(String(param1071.name));
              });
              !vm1051.fields.length && vm1051.schema && Array.isArray(vm1051.schema.datasetFields) && vm1051.schema.datasetFields.length && (vm1051.fields = vm1051.schema.datasetFields);
            case 13:
              return param1069.prev = 13, local1054 === vm1051.fieldsGeneration && (vm1051.fieldsLoading = false), param1069.finish(13);
            case 16:
              vm1051.fields.some(function (param1073) {
                return param1073.name === vm1051.chartDraft.categoryField;
              }) || (local1057 = vm1051.fields.find(function (param1075) {
                return /time|date/i.test(param1075.name);
              }), vm1051.chartDraft.categoryField = local1057 ? local1057.name : vm1051.fields[0] && vm1051.fields[0].name || "");
              vm1051.numericFields.some(function (param1077) {
                return param1077.name === vm1051.datasetOptions.aggregateField;
              }) || (vm1051.datasetOptions.aggregateField = vm1051.numericFields[0] ? vm1051.numericFields[0].name : "");
              local1058 = new Set(vm1051.fields.map(function (param1079) {
                return param1079.name;
              }));
              (local1059 = (vm1051.chartDraft.valueFields || []).filter(function (param1081) {
                return local1058.has(param1081);
              })).length ? vm1051.chartDraft.valueFields = local1059 : (local1060 = vm1051.fields.filter(function (param1083) {
                return "number" === param1083.type || "numeric" === param1083.type;
              }).map(function (param1085) {
                return param1085.name;
              }), vm1051.chartDraft.valueFields = local1060.length ? local1060.slice(0, 2) : vm1051.fields[0] ? [vm1051.fields[0].name] : []);
              vm1051.pruneConditionRules();
            case 22:
            case "end":
              return param1069.stop();
          }
        }, fn1053, null, [[2,, 13, 16]]);
      }))();
    },
    loadDatasets: function () {
      var vm1087 = this;
      return module_659.a(module_658.a().mark(function fn1089() {
        var local1090, local1091;
        return module_658.a().wrap(function (param1095) {
          for (;;) switch (param1095.prev = param1095.next) {
            case 0:
              return vm1087.datasetsLoading = true, param1095.prev = 1, param1095.next = 4, module_667.v();
            case 4:
              local1090 = param1095.sent;
              local1091 = local1090.data && Array.isArray(local1090.data.datasets) ? local1090.data.datasets : [];
              vm1087.datasets = local1091.length ? local1091 : [{
                name: "history",
                label: "历史数据"
              }, {
                name: "alarm",
                label: "历史告警"
              }];
              param1095.next = 12;
              break;
            case 9:
              param1095.prev = 9;
              param1095.t0 = param1095.catch(1);
              vm1087.datasets = [{
                name: "history",
                label: "历史数据"
              }, {
                name: "alarm",
                label: "历史告警"
              }];
            case 12:
              return param1095.prev = 12, vm1087.datasetsLoading = false, param1095.finish(12);
            case 15:
            case "end":
              return param1095.stop();
          }
        }, fn1089, null, [[1, 9, 12, 15]]);
      }))();
    },
    loadGroups: function () {
      var vm1097 = this;
      return module_659.a(module_658.a().mark(function fn1099() {
        var local1100, local1101;
        return module_658.a().wrap(function (param1105) {
          for (;;) switch (param1105.prev = param1105.next) {
            case 0:
              return param1105.prev = 0, param1105.next = 3, module_667.x();
            case 3:
              local1100 = param1105.sent;
              local1101 = local1100 && local1100.data;
              vm1097.groups = local1101 && Number(local1101.code) === 0 && Array.isArray(local1101.list) ? local1101.list : [];
              param1105.next = 11;
              break;
            case 8:
              param1105.prev = 8;
              param1105.t0 = param1105.catch(0);
              vm1097.groups = [];
            case 11:
            case "end":
              return param1105.stop();
          }
        }, fn1099, null, [[0, 8]]);
      }))();
    },
    loadSchemes: function () {
      var vm1107 = this;
      return module_659.a(module_658.a().mark(function fn1109() {
        var local1110, local1111;
        return module_658.a().wrap(function (param1115) {
          for (;;) switch (param1115.prev = param1115.next) {
            case 0:
              if (vm1107.report.uuid) {
                param1115.next = 2;
                break;
              }
              return param1115.abrupt("return");
            case 2:
              return vm1107.schemesLoading = true, param1115.prev = 3, param1115.next = 6, module_667.z(vm1107.report.uuid);
            case 6:
              local1110 = param1115.sent;
              local1111 = local1110 && local1110.data;
              vm1107.schemes = local1111 && Number(local1111.code) === 0 && Array.isArray(local1111.list) ? local1111.list : [];
              param1115.next = 14;
              break;
            case 11:
              param1115.prev = 11;
              param1115.t0 = param1115.catch(3);
              vm1107.schemes = [];
            case 14:
              return param1115.prev = 14, vm1107.schemesLoading = false, param1115.finish(14);
            case 17:
            case "end":
              return param1115.stop();
          }
        }, fn1109, null, [[3, 11, 14, 17]]);
      }))();
    },
    applyScheme: function (param1117) {
      var vm1118 = this;
      return module_659.a(module_658.a().mark(function fn1121() {
        var local1122, local1123, local1124, local1125;
        return module_658.a().wrap(function (param1131) {
          for (;;) switch (param1131.prev = param1131.next) {
            case 0:
              if (local1122 = vm1118.schemes.find(function (param1133) {
                return param1133.uuid === param1117;
              })) {
                param1131.next = 3;
                break;
              }
              return param1131.abrupt("return");
            case 3:
              if (local1123 = module_660.a(module_660.a({}, vm1118.datasetOptions), local1122.datasetOptions || {}), String(local1123.externalSql || "").trim() || (local1123.externalSql = vm1118.datasetOptions.externalSql || ""), local1124 = String(local1123.dataset || "") || vm1118.dataset, local1125 = local1124 !== vm1118.dataset, vm1118.dataset = local1124, vm1118.datasetOptions = local1123, vm1118.schemeParameterValues = module_660.a({}, local1122.parameterValues || {}), !local1125) {
                param1131.next = 15;
                break;
              }
              return vm1118.fieldSearch = "", param1131.next = 14, vm1118.loadFields();
            case 14:
              vm1118.editor && "function" == typeof vm1118.editor.setFields && vm1118.editor.setFields(vm1118.fields);
            case 15:
              vm1118.loadPreviewRows();
            case 16:
            case "end":
              return param1131.stop();
          }
        }, fn1121);
      }))();
    },
    openSchemeSave: function () {
      this.schemeName = "";
      this.schemeSaveVisible = true;
    },
    saveScheme: function () {
      var vm1135 = this;
      return module_659.a(module_658.a().mark(function fn1137() {
        var local1138, local1139;
        return module_658.a().wrap(function (param1143) {
          for (;;) switch (param1143.prev = param1143.next) {
            case 0:
              if (vm1135.schemeName) {
                param1143.next = 3;
                break;
              }
              return vm1135.$message.warning(vm1135.$t("customReport.designerSchemeNameRequired")), param1143.abrupt("return");
            case 3:
              return vm1135.schemeSaving = true, param1143.prev = 4, param1143.next = 7, module_667.G({
                uuid: vm1135.selectedSchemeUuid,
                templateUuid: vm1135.report.uuid,
                name: vm1135.schemeName,
                datasetOptions: module_660.a(module_660.a({}, vm1135.datasetOptions), {}, {
                  dataset: vm1135.dataset
                }),
                parameters: vm1135.parameters,
                parameterValues: Object.keys(vm1135.schemeParameterValues || {}).length ? module_660.a({}, vm1135.schemeParameterValues) : vm1135.parameters.reduce(function (param1145, param1146) {
                  return param1145[param1146.name] = param1146.defaultValue, param1145;
                }, {})
              });
            case 7:
              if (local1138 = param1143.sent, (local1139 = local1138 && local1138.data) && Number(local1139.code) === 0) {
                param1143.next = 11;
                break;
              }
              throw new Error(local1139 && local1139.error ? local1139.error : "方案保存失败");
            case 11:
              return vm1135.schemeSaveVisible = false, param1143.next = 14, vm1135.loadSchemes();
            case 14:
              local1139.data && local1139.data.uuid && (vm1135.selectedSchemeUuid = local1139.data.uuid);
              vm1135.$message.success(vm1135.$t("customReport.designerSchemeSaved"));
              param1143.next = 21;
              break;
            case 18:
              param1143.prev = 18;
              param1143.t0 = param1143.catch(4);
              vm1135.$message.error(param1143.t0.message || vm1135.$t("customReport.designerSchemeSaveFailed"));
            case 21:
              return param1143.prev = 21, vm1135.schemeSaving = false, param1143.finish(21);
            case 24:
            case "end":
              return param1143.stop();
          }
        }, fn1137, null, [[4, 18, 21, 24]]);
      }))();
    },
    removeScheme: function () {
      var vm1149 = this;
      return module_659.a(module_658.a().mark(function fn1151() {
        var local1152;
        return module_658.a().wrap(function (param1155) {
          for (;;) switch (param1155.prev = param1155.next) {
            case 0:
              if (local1152 = vm1149.schemes.find(function (param1157) {
                return param1157.uuid === vm1149.selectedSchemeUuid;
              })) {
                param1155.next = 3;
                break;
              }
              return param1155.abrupt("return");
            case 3:
              vm1149.$confirm({
                title: "删除方案“".concat(local1152.name, "”？"),
                content: "删除后不可恢复",
                onOk: function () {
                  var local1159 = module_659.a(module_658.a().mark(function fn1161() {
                    var local1162, local1163;
                    return module_658.a().wrap(function (param1167) {
                      for (;;) switch (param1167.prev = param1167.next) {
                        case 0:
                          return param1167.prev = 0, param1167.next = 3, module_667.i(local1152.uuid, vm1149.report.uuid);
                        case 3:
                          if (local1162 = param1167.sent, (local1163 = local1162 && local1162.data) && Number(local1163.code) === 0) {
                            param1167.next = 7;
                            break;
                          }
                          throw new Error(local1163 && local1163.error ? local1163.error : "方案删除失败");
                        case 7:
                          return vm1149.selectedSchemeUuid = void 0, param1167.next = 10, vm1149.loadSchemes();
                        case 10:
                          param1167.next = 16;
                          break;
                        case 12:
                          throw param1167.prev = 12, param1167.t0 = param1167.catch(0), vm1149.$message.error(param1167.t0.message || vm1149.$t("customReport.designerSchemeDeleteFailed")), param1167.t0;
                        case 16:
                        case "end":
                          return param1167.stop();
                      }
                    }, fn1161, null, [[0, 12]]);
                  }));
                  return function () {
                    return local1159.apply(this, arguments);
                  };
                }()
              });
            case 4:
            case "end":
              return param1155.stop();
          }
        }, fn1151);
      }))();
    },
    onDataSourcesChanged: function () {
      var vm1169 = this;
      return module_659.a(module_658.a().mark(function fn1171() {
        var local1172;
        return module_658.a().wrap(function (param1175) {
          for (;;) switch (param1175.prev = param1175.next) {
            case 0:
              return local1172 = vm1169.dataset, param1175.next = 3, vm1169.loadDatasets();
            case 3:
              if (vm1169.datasets.some(function (param1177) {
                return param1177.name === local1172;
              })) {
                param1175.next = 10;
                break;
              }
              return vm1169.dataset = vm1169.datasets[0] ? vm1169.datasets[0].name : "history", vm1169.datasetOptions = module_660.a(module_660.a({}, vm1169.datasetOptions), {}, {
                externalTable: "",
                externalColumns: [],
                externalTimeColumn: "",
                externalDeviceColumn: "",
                externalDataColumn: "",
                deviceUuids: [],
                dataUuids: []
              }), param1175.next = 8, vm1169.changeDataset();
            case 8:
              param1175.next = 15;
              break;
            case 10:
              if (!String(local1172).startsWith("external:")) {
                param1175.next = 15;
                break;
              }
              return param1175.next = 13, vm1169.loadFields();
            case 13:
              return param1175.next = 15, vm1169.loadPreviewRows();
            case 15:
            case "end":
              return param1175.stop();
          }
        }, fn1171);
      }))();
    },
    pruneConditionRules: function () {
      if (this.conditionRules.length && this.fields.length) {
        var instance1179 = new Set(this.fields.map(function (param1183) {
            return param1183.name;
          })),
          list1180 = [];
        this.conditionRules = this.conditionRules.filter(function (param1185) {
          return !(param1185.field && !instance1179.has(param1185.field)) || (list1180.push(param1185.field), false);
        });
        list1180.length && this.$message.warning(this.$t("customReport.designerConditionFieldRemoved", {
          fields: module_656.a(new Set(list1180)).join("、")
        }));
      }
    },
    applyExternalFields: function (param1187) {
      var vm1188 = this;
      if (this.fields = Array.isArray(param1187) ? param1187 : [], this.editor && "function" == typeof this.editor.setFields && this.editor.setFields(this.fields), !this.fields.some(function (param1193) {
        return param1193.name === vm1188.chartDraft.categoryField;
      })) {
        var local1189 = this.fields.find(function (param1195) {
          return /time|date/i.test(param1195.name);
        });
        this.chartDraft.categoryField = local1189 ? local1189.name : this.fields[0] && this.fields[0].name || "";
      }
      this.numericFields.some(function (param1197) {
        return param1197.name === vm1188.datasetOptions.aggregateField;
      }) || (this.datasetOptions.aggregateField = this.numericFields[0] ? this.numericFields[0].name : "");
      this.pruneConditionRules();
    },
    mountEditor: function () {
      var local1199 = arguments,
        vm1200 = this;
      return module_659.a(module_658.a().mark(function fn1203() {
        var local1204, local1205, local1206;
        return module_658.a().wrap(function (param1211) {
          for (;;) switch (param1211.prev = param1211.next) {
            case 0:
              return local1204 = local1199.length > 0 && void 0 !== local1199[0] ? local1199[0] : vm1200.initializeGeneration, param1211.next = 3, Promise.resolve(module_447a);
            case 3:
              if (local1205 = param1211.sent, local1206 = local1205.createReportEditor, local1204 === vm1200.initializeGeneration && vm1200.$refs.univerContainer) {
                param1211.next = 7;
                break;
              }
              return param1211.abrupt("return");
            case 7:
              vm1200.editor = local1206(vm1200.$refs.univerContainer, vm1200.schema, {
                fields: vm1200.fields,
                title: vm1200.report.name,
                previewRows: vm1200.previewRows,
                overlayContainer: vm1200.$refs.chartOverlayContainer,
                onChartSelect: function (param1213) {
                  return vm1200.selectChart(param1213);
                },
                onChartsChange: function (param1215) {
                  vm1200.charts = param1215;
                },
                onImagesChange: function (param1217) {
                  vm1200.images = param1217;
                },
                onWarn: function (param1219) {
                  return vm1200.$message.warning(String(param1219 || "").replace(/^\[Univer\] /, ""), 3);
                }
              });
              vm1200.editorReady = true;
            case 9:
            case "end":
              return param1211.stop();
          }
        }, fn1203);
      }))();
    },
    changeDataset: function () {
      var vm1221 = this;
      return module_659.a(module_658.a().mark(function fn1223() {
        return module_658.a().wrap(function (param1225) {
          for (;;) switch (param1225.prev = param1225.next) {
            case 0:
              return vm1221.invalidatePreview(), vm1221.fieldSearch = "", vm1221.selectedSchemeUuid = void 0, vm1221.schemeParameterValues = {}, vm1221.datasetOptions.dataUuids = [], vm1221.isExternalDataset || (vm1221.datasetOptions.externalTable = "", vm1221.datasetOptions.externalColumns = [], vm1221.datasetOptions.externalTimeColumn = "", vm1221.datasetOptions.externalDeviceColumn = "", vm1221.datasetOptions.externalDataColumn = "", vm1221.datasetOptions.externalSql = "", vm1221.datasetOptions.externalSqlMode = false), param1225.next = 8, vm1221.loadFields();
            case 8:
              return vm1221.editor && "function" == typeof vm1221.editor.setFields && vm1221.editor.setFields(vm1221.fields), param1225.next = 11, vm1221.loadPreviewRows();
            case 11:
              vm1221.scheduleRefresh();
            case 12:
            case "end":
              return param1225.stop();
          }
        }, fn1223);
      }))();
    },
    loadPreviewRows: function () {
      var vm1227 = this;
      return module_659.a(module_658.a().mark(function fn1229() {
        var local1230, local1231, local1232, local1233, local1234;
        return module_658.a().wrap(function (param1241) {
          for (;;) switch (param1241.prev = param1241.next) {
            case 0:
              if (local1230 = ++vm1227.previewQueryGeneration, vm1227.previewLoading = true, vm1227.previewError = "", param1241.prev = 3, local1231 = module_668.b(vm1227.datasetOptions, vm1227.serialiseParameters(), vm1227.schemeParameterValues), !vm1227.isExternalDataset || local1231.externalTable || local1231.externalSql) {
                param1241.next = 7;
                break;
              }
              throw new Error("请先选择外部数据表或输入 SQL 查询");
            case 7:
              return param1241.next = 9, module_667.D(module_668.a(vm1227.dataset, module_660.a(module_660.a({}, local1231), {}, {
                limit: local1231.limit
              }), {
                range: local1231.range
              }));
            case 9:
              if (local1232 = param1241.sent, local1230 === vm1227.previewQueryGeneration) {
                param1241.next = 12;
                break;
              }
              return param1241.abrupt("return", false);
            case 12:
              if ((local1233 = local1232 && local1232.data) && Number(local1233.code) === 0) {
                param1241.next = 16;
                break;
              }
              throw local1234 = local1233 && void 0 !== local1233.code ? "（错误码 ".concat(local1233.code, "）") : "", new Error(local1233 && (local1233.error || local1233.msg) || "数据预览失败".concat(local1234));
            case 16:
              if (vm1227.rawPreviewRows = Array.isArray(local1233.rows) ? local1233.rows.map(function (param1243, param1244) {
                return module_660.a(module_660.a({}, param1243), {}, {
                  _row: param1244
                });
              }) : [], vm1227.previewComplete = false !== local1233.complete && !local1233.truncated, vm1227.previewAggregated = Boolean(local1233.aggregated), vm1227.previewSourceRows = Number(local1233.sourceRows) || vm1227.rawPreviewRows.length, !local1231.aggregate || "none" === local1231.aggregate || vm1227.previewAggregated) {
                param1241.next = 22;
                break;
              }
              throw new Error("统计服务未返回完整统计结果，请更新服务端后重试");
            case 22:
              return vm1227.previewRows = vm1227.rawPreviewRows, vm1227.editor && vm1227.editor.updatePreviewRows && vm1227.editor.updatePreviewRows(vm1227.previewRows), param1241.abrupt("return", true);
            case 27:
              if (param1241.prev = 27, param1241.t0 = param1241.catch(3), local1230 === vm1227.previewQueryGeneration) {
                param1241.next = 31;
                break;
              }
              return param1241.abrupt("return", false);
            case 31:
              return vm1227.rawPreviewRows = [], vm1227.previewRows = [], vm1227.editor && "function" == typeof vm1227.editor.updatePreviewRows && vm1227.editor.updatePreviewRows([]), vm1227.previewError = param1241.t0.message || "数据预览失败", param1241.abrupt("return", false);
            case 36:
              return param1241.prev = 36, local1230 === vm1227.previewQueryGeneration && (vm1227.previewLoading = false), param1241.finish(36);
            case 39:
            case "end":
              return param1241.stop();
          }
        }, fn1229, null, [[3, 27, 36, 39]]);
      }))();
    },
    runDatasetQuery: function () {
      var vm1247 = this;
      return module_659.a(module_658.a().mark(function fn1249() {
        return module_658.a().wrap(function (param1251) {
          for (;;) switch (param1251.prev = param1251.next) {
            case 0:
              return param1251.next = 2, vm1247.loadPreviewRows();
            case 2:
              if (!param1251.sent) {
                param1251.next = 4;
                break;
              }
              vm1247.showDataSourcePanel = false;
            case 4:
            case "end":
              return param1251.stop();
          }
        }, fn1249);
      }))();
    },
    updatePreviewTransform: function () {
      var local1253 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.datasetOptions;
      if (!this.previewAggregated && this.previewComplete) {
        var local1254 = this.parameters.reduce(function (param1257, param1258) {
          return void 0 !== param1258.defaultValue && "" !== param1258.defaultValue && (param1257[param1258.name] = param1258.defaultValue), param1257;
        }, module_660.a({}, this.schemeParameterValues));
        this.previewRows = module_669.a(this.rawPreviewRows, local1253).map(function (param1261) {
          return module_660.a(module_660.a({}, param1261), {}, {
            param: local1254,
            parameters: local1254
          });
        });
        this.editor && "function" == typeof this.editor.updatePreviewRows && this.editor.updatePreviewRows(this.previewRows);
      }
    },
    invalidatePreview: function () {
      this.previewQueryGeneration += 1;
      this.previewLoading = false;
      this.rawPreviewRows = [];
      this.previewRows = [];
      this.previewSourceRows = 0;
      this.previewComplete = true;
      this.previewAggregated = false;
      this.previewError = "";
      this.editor && this.editor.updatePreviewRows && this.editor.updatePreviewRows([]);
    },
    insertField: function (param1263) {
      this.editor && this.editor.insertField(param1263);
    },
    insertFormula: function () {
      this.editor && "function" == typeof this.editor.insertFormula && this.editor.insertFormula(this.adaptFormulaRows(this.formulaDraft));
    },
    adaptFormulaRows: function (param1265) {
      var local1266 = this.detailRowNumber;
      return String(param1265 || "").replace(/\b([A-Z]{1,3})3\b/g, function (param1269, param1270) {
        return "".concat(param1270).concat(local1266);
      });
    },
    filterCatalogOption: function (param1273, param1274) {
      var local1275 = param1274 && param1274.componentOptions && param1274.componentOptions.propsData ? param1274.componentOptions.propsData.value : "";
      return (this.catalogTextMap[local1275] || "").includes(String(param1273 || "").trim().toLowerCase());
    },
    freezeRows: function () {
      this.editor && this.editor.freezeRows && this.editor.freezeRows() || this.$message.info(this.$t("customReport.designerSelectFreezeRow"));
    },
    freezeColumns: function () {
      this.editor && this.editor.freezeColumns && this.editor.freezeColumns() || this.$message.info(this.$t("customReport.designerSelectFreezeCol"));
    },
    cancelFreeze: function () {
      this.editor && this.editor.cancelFreeze && this.editor.cancelFreeze();
    },
    insertChart: function () {
      if (this.editor) try {
        var local1279 = Boolean(this.selectedChartId),
          local1280 = this.selectedChartId ? this.editor.updateChart(this.selectedChartId, module_660.a({}, this.chartDraft)) : this.editor.insertChart(module_660.a({}, this.chartDraft));
        local1280 ? (this.charts = this.editor.getCharts(), this.selectedChartId = local1280.id, this.chartDraft = module_660.a(module_660.a(module_660.a({}, this.chartDraft), local1280), {}, {
          valueFields: local1280.valueFields.slice()
        }), this.$message.success(local1279 ? this.$t("customReport.designerChartUpdated") : this.$t("customReport.designerChartInserted"))) : this.$message.warning(this.$t("customReport.designerSelectArea"));
      } catch (local1283) {
        this.$message.error(this.$t("customReport.designerChartInsertFailed"));
      }
    },
    openChartProperties: function () {
      var vm1285 = this;
      this.propertyTab = "charts";
      window.innerWidth <= 1180 && this.$nextTick(function () {
        vm1285.$refs.properties && vm1285.$refs.properties.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      });
    },
    openReportProperties: function () {
      var vm1287 = this;
      this.propertyTab = "report";
      window.innerWidth <= 1180 && this.$nextTick(function () {
        vm1287.$refs.properties && vm1287.$refs.properties.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      });
    },
    selectChart: function (param1289) {
      param1289 ? (this.propertyTab = "charts", this.selectedChartId = param1289.id, this.chartDraft = module_660.a(module_660.a({}, this.chartDraft), {}, {
        type: param1289.type || "line",
        title: param1289.title || "",
        categoryField: param1289.categoryField || "",
        valueFields: Array.isArray(param1289.valueFields) ? param1289.valueFields.slice() : [],
        showLabels: Boolean(param1289.showLabels)
      })) : this.clearChartSelection();
    },
    selectChartFromPanel: function (param1291) {
      param1291 ? (this.selectChart(param1291), this.editor && "function" == typeof this.editor.selectChart && this.editor.selectChart(param1291.id)) : this.clearChartSelection();
    },
    clearChartSelection: function () {
      this.selectedChartId = "";
      this.chartDraft = {
        type: "line",
        title: "趋势图",
        categoryField: this.chartDraft.categoryField,
        valueFields: [],
        showLabels: false
      };
    },
    save: function () {
      var vm1293 = this;
      return module_659.a(module_658.a().mark(function fn1295() {
        var local1296, local1297, local1298, local1299, local1300, local1301, local1302, local1303;
        return module_658.a().wrap(function (param1313) {
          for (;;) switch (param1313.prev = param1313.next) {
            case 0:
              if (vm1293.editor && !vm1293.saving) {
                param1313.next = 2;
                break;
              }
              return param1313.abrupt("return", false);
            case 2:
              if (vm1293.saving = true, param1313.prev = 3, String(vm1293.report.name || "").trim()) {
                param1313.next = 6;
                break;
              }
              throw new Error("请输入报表名称");
            case 6:
              return local1296 = vm1293.serialiseParameters(), local1297 = vm1293.serialiseConditionRules(), param1313.next = 10, vm1293.editor.save({
                title: vm1293.report.name,
                dataset: vm1293.dataset,
                datasetOptions: vm1293.datasetOptions,
                parameters: local1296,
                print: vm1293.printOptions,
                runtime: vm1293.runtimeOptions
              });
            case 10:
              if (local1298 = param1313.sent, local1299 = new Set(vm1293.fields.map(function (param1315) {
                return param1315.name;
              })), !(local1300 = (local1298.bindings && local1298.bindings.fields || []).map(function (param1317) {
                return param1317.field || param1317.name || param1317.key;
              }).filter(function (param1319) {
                return param1319 && !local1299.has(param1319);
              })).length) {
                param1313.next = 15;
                break;
              }
              throw new Error("当前数据集不存在字段：".concat(Array.from(new Set(local1300)).join("、")));
            case 15:
              if (!(local1301 = local1297.map(function (param1321) {
                return param1321.field;
              }).filter(function (param1323) {
                return !local1299.has(param1323);
              })).length) {
                param1313.next = 18;
                break;
              }
              throw new Error("条件格式引用了当前数据集不存在的字段：".concat(Array.from(new Set(local1301)).join("、")));
            case 18:
              if (!(local1302 = (local1298.charts || []).map(function (param1325) {
                var local1326 = [param1325.categoryField].concat(module_656.a(Array.isArray(param1325.valueFields) ? param1325.valueFields : [])).filter(function (param1329) {
                  return param1329;
                }).filter(function (param1331) {
                  return !local1299.has(param1331);
                });
                return local1326.length ? "“".concat(param1325.title || param1325.type || "未命名图表", "”缺少：").concat(Array.from(new Set(local1326)).join("、")) : "";
              }).filter(Boolean)).length) {
                param1313.next = 21;
                break;
              }
              throw new Error("图表引用了当前数据集不存在的字段，请重新选择：".concat(local1302.join("；")));
            case 21:
              return param1313.next = 23, module_667.I(vm1293.report.uuid, {
                name: vm1293.report.name,
                description: vm1293.report.description,
                groupUuid: vm1293.report.groupUuid || "",
                status: vm1293.report.status || "draft",
                schema: module_660.a(module_660.a({}, local1298), {}, {
                  parameters: local1296,
                  conditionalRules: local1297,
                  datasetFields: vm1293.fields,
                  datasetOptions: module_660.a(module_660.a({}, vm1293.datasetOptions), {}, {
                    limit: Number(vm1293.datasetOptions.limit) || 200
                  }),
                  runtime: module_660.a({}, vm1293.runtimeOptions),
                  images: vm1293.images,
                  print: module_660.a({}, vm1293.printOptions)
                })
              });
            case 23:
              if ((local1303 = param1313.sent).data && Number(local1303.data.code) === 0) {
                param1313.next = 26;
                break;
              }
              throw new Error(local1303.data && (local1303.data.error || local1303.data.msg) || "保存失败");
            case 26:
              return local1303.data && local1303.data.data && (vm1293.report = module_660.a(module_660.a({}, vm1293.report), local1303.data.data)), vm1293.schema = module_660.a(module_660.a({}, local1298), {}, {
                parameters: local1296,
                conditionalRules: local1297,
                datasetFields: vm1293.fields,
                datasetOptions: module_660.a(module_660.a({}, vm1293.datasetOptions), {}, {
                  limit: Number(vm1293.datasetOptions.limit) || 200
                }),
                runtime: module_660.a({}, vm1293.runtimeOptions),
                images: vm1293.images,
                print: module_660.a({}, vm1293.printOptions)
              }), vm1293.$message.success(vm1293.$t("customReport.designerSaveSuccess")), param1313.abrupt("return", true);
            case 32:
              return param1313.prev = 32, param1313.t0 = param1313.catch(3), vm1293.$message.error(param1313.t0.message || vm1293.$t("customReport.designerSaveFailed")), param1313.abrupt("return", false);
            case 36:
              return param1313.prev = 36, vm1293.saving = false, param1313.finish(36);
            case 39:
            case "end":
              return param1313.stop();
          }
        }, fn1295, null, [[3, 32, 36, 39]]);
      }))();
    },
    publish: function () {
      var vm1333 = this;
      return module_659.a(module_658.a().mark(function fn1335() {
        var local1336, local1337;
        return module_658.a().wrap(function (param1341) {
          for (;;) switch (param1341.prev = param1341.next) {
            case 0:
              if (vm1333.editor && !vm1333.saving && !vm1333.publishing) {
                param1341.next = 2;
                break;
              }
              return param1341.abrupt("return", false);
            case 2:
              return param1341.next = 4, vm1333.save();
            case 4:
              if (param1341.sent) {
                param1341.next = 7;
                break;
              }
              return param1341.abrupt("return", false);
            case 7:
              return vm1333.publishing = true, param1341.prev = 8, param1341.next = 11, module_667.E(vm1333.report.uuid);
            case 11:
              if ((local1336 = param1341.sent).data && Number(local1336.data.code) === 0) {
                param1341.next = 14;
                break;
              }
              throw new Error(local1336.data && (local1336.data.error || local1336.data.msg) || "发布失败");
            case 14:
              return (local1337 = local1336.data && local1336.data.data) && (vm1333.report = module_660.a(module_660.a({}, vm1333.report), local1337)), vm1333.$message.success(vm1333.$t("customReport.designerPublishSuccess")), param1341.abrupt("return", true);
            case 20:
              return param1341.prev = 20, param1341.t0 = param1341.catch(8), vm1333.$message.error(param1341.t0.message || vm1333.$t("customReport.designerPublishFailed")), param1341.abrupt("return", false);
            case 24:
              return param1341.prev = 24, vm1333.publishing = false, param1341.finish(24);
            case 27:
            case "end":
              return param1341.stop();
          }
        }, fn1335, null, [[8, 20, 24, 27]]);
      }))();
    },
    openVersions: function () {
      var vm1343 = this;
      return module_659.a(module_658.a().mark(function fn1345() {
        var local1346, local1347;
        return module_658.a().wrap(function (param1351) {
          for (;;) switch (param1351.prev = param1351.next) {
            case 0:
              return vm1343.versionsVisible = true, vm1343.versionsLoading = true, param1351.prev = 2, param1351.next = 5, module_667.A(vm1343.report.uuid);
            case 5:
              if (local1346 = param1351.sent, (local1347 = local1346 && local1346.data) && Number(local1347.code) === 0) {
                param1351.next = 9;
                break;
              }
              throw new Error("版本列表加载失败");
            case 9:
              vm1343.versions = Array.isArray(local1347.list) ? local1347.list : [];
              param1351.next = 15;
              break;
            case 12:
              param1351.prev = 12;
              param1351.t0 = param1351.catch(2);
              vm1343.$message.error(param1351.t0.message || vm1343.$t("customReport.designerVersionLoadFailed"));
            case 15:
              return param1351.prev = 15, vm1343.versionsLoading = false, param1351.finish(15);
            case 18:
            case "end":
              return param1351.stop();
          }
        }, fn1345, null, [[2, 12, 15, 18]]);
      }))();
    },
    restoreVersion: function (param1353) {
      var vm1354 = this;
      return module_659.a(module_658.a().mark(function fn1357() {
        var local1358, local1359, local1360, local1361;
        return module_658.a().wrap(function (param1367) {
          for (;;) switch (param1367.prev = param1367.next) {
            case 0:
              return param1367.prev = 0, param1367.next = 3, module_667.o(vm1354.report.uuid, param1353.uuid);
            case 3:
              if (local1358 = param1367.sent, (local1359 = local1358 && local1358.data) && Number(local1359.code) === 0 && local1359.data) {
                param1367.next = 7;
                break;
              }
              throw new Error("版本读取失败");
            case 7:
              return local1360 = "string" == typeof local1359.data.schema ? JSON.parse(local1359.data.schema) : local1359.data.schema, module_671.a(local1360), module_671.b(local1360), param1367.next = 12, module_667.I(vm1354.report.uuid, {
                name: vm1354.report.name,
                description: vm1354.report.description,
                schema: local1360
              });
            case 12:
              if ((local1361 = param1367.sent).data && Number(local1361.data.code) === 0) {
                param1367.next = 15;
                break;
              }
              throw new Error("版本恢复失败");
            case 15:
              return vm1354.report = module_660.a(module_660.a({}, vm1354.report), local1361.data.data), vm1354.schema = local1360, vm1354.parameters = vm1354.normaliseParameters(vm1354.schema.parameters), vm1354.conditionRules = vm1354.normaliseConditionRules(vm1354.schema.conditionalRules), vm1354.editor && vm1354.editor.destroy(), vm1354.editor = null, vm1354.editorReady = false, vm1354.dataset = vm1354.schema.dataset || "history", vm1354.clearRefreshTimer(), vm1354.invalidatePreview(), vm1354.schemeParameterValues = {}, vm1354.selectedSchemeUuid = void 0, vm1354.datasetOptions = module_660.a(module_660.a({}, handler675()), vm1354.schema.datasetOptions || {}), vm1354.datasetOptions.deviceUuids = vm1354.datasetOptions.deviceUuids || vm1354.datasetOptions.deviceUuidsText || [], vm1354.datasetOptions.dataUuids = vm1354.datasetOptions.dataUuids || vm1354.datasetOptions.dataUuidsText || [], delete vm1354.datasetOptions.deviceUuidsText, delete vm1354.datasetOptions.dataUuidsText, vm1354.printOptions = module_660.a(module_660.a({}, {
                paperSize: "A4",
                orientation: "landscape",
                repeatHeader: true,
                rowsPerPage: 0,
                headerText: "",
                footerText: ""
              }), vm1354.schema.print || {}), vm1354.printOptions.rowsPerPage = Number(vm1354.printOptions.rowsPerPage) || 0, vm1354.runtimeOptions = module_660.a({
                autoRefresh: false,
                refreshSeconds: 10
              }, vm1354.schema.runtime || {}), vm1354.images = Array.isArray(vm1354.schema.images) ? vm1354.schema.images.map(function (param1369) {
                return module_660.a({}, param1369);
              }) : [], vm1354.charts = Array.isArray(vm1354.schema.charts) ? vm1354.schema.charts : [], param1367.next = 39, vm1354.loadFields();
            case 39:
              return param1367.next = 41, vm1354.loadPreviewRows();
            case 41:
              return param1367.next = 43, vm1354.$nextTick();
            case 43:
              return param1367.next = 45, vm1354.mountEditor();
            case 45:
              vm1354.scheduleRefresh();
              vm1354.versionsVisible = false;
              vm1354.$message.success(vm1354.$t("customReport.designerVersionRestored"));
              param1367.next = 53;
              break;
            case 50:
              param1367.prev = 50;
              param1367.t0 = param1367.catch(0);
              vm1354.$message.error(param1367.t0.message || vm1354.$t("customReport.designerVersionRestoreFailed"));
            case 53:
            case "end":
              return param1367.stop();
          }
        }, fn1357, null, [[0, 50]]);
      }))();
    },
    formatDate: function (param1371) {
      return param1371 ? new Date(param1371).toLocaleString() : "-";
    },
    backToList: function () {
      this.$router.push("/CustomReport");
    },
    copyTemplate: function () {
      var vm1373 = this;
      return module_659.a(module_658.a().mark(function fn1375() {
        var local1376, local1377;
        return module_658.a().wrap(function (param1381) {
          for (;;) switch (param1381.prev = param1381.next) {
            case 0:
              return param1381.next = 2, vm1373.save();
            case 2:
              if (param1381.sent) {
                param1381.next = 4;
                break;
              }
              return param1381.abrupt("return");
            case 4:
              return param1381.prev = 4, param1381.next = 7, module_667.a({
                name: "".concat(vm1373.report.name || "报表", " - 副本"),
                description: vm1373.report.description || "",
                schema: vm1373.schema
              });
            case 7:
              if (local1376 = param1381.sent, (local1377 = local1376 && local1376.data) && Number(local1377.code) === 0 && local1377.data && local1377.data.uuid) {
                param1381.next = 11;
                break;
              }
              throw new Error(local1377 && local1377.msg || "模板复制失败");
            case 11:
              vm1373.$router.push("/CustomReportDesigner/".concat(local1377.data.uuid));
              param1381.next = 17;
              break;
            case 14:
              param1381.prev = 14;
              param1381.t0 = param1381.catch(4);
              vm1373.$message.error(param1381.t0.message || vm1373.$t("customReport.designerCopyFailed"));
            case 17:
            case "end":
              return param1381.stop();
          }
        }, fn1375, null, [[4, 14]]);
      }))();
    },
    openImport: function () {
      this.$refs.importInput && this.$refs.importInput.click();
    },
    importTemplate: function (param1383) {
      var vm1384 = this;
      return module_659.a(module_658.a().mark(function fn1387() {
        var local1388, local1389, local1390, local1391, local1392;
        return module_658.a().wrap(function (param1399) {
          for (;;) switch (param1399.prev = param1399.next) {
            case 0:
              if (local1388 = param1383.target, local1389 = local1388.files && local1388.files[0]) {
                param1399.next = 4;
                break;
              }
              return param1399.abrupt("return");
            case 4:
              return param1399.prev = 4, vm1384.clearRefreshTimer(), vm1384.invalidatePreview(), param1399.next = 9, Promise.resolve(module_569c);
            case 9:
              return local1390 = param1399.sent, local1391 = local1390.importExcelTemplate, param1399.next = 13, local1391(local1389, vm1384.report.name);
            case 13:
              return local1392 = param1399.sent, vm1384.dataset = vm1384.dataset || local1392.dataset, vm1384.schema = module_660.a(module_660.a({}, local1392), {}, {
                dataset: vm1384.dataset,
                parameters: local1392.parameters || vm1384.schema.parameters || [],
                conditionalRules: local1392.conditionalRules || vm1384.schema.conditionalRules || [],
                datasetOptions: module_660.a(module_660.a({}, local1392.datasetOptions), vm1384.datasetOptions),
                runtime: module_660.a({}, vm1384.runtimeOptions),
                print: module_660.a({}, vm1384.printOptions)
              }), vm1384.images = Array.isArray(local1392.images) ? local1392.images.map(function (param1401) {
                return module_660.a({}, param1401);
              }) : [], vm1384.parameters = vm1384.normaliseParameters(vm1384.schema.parameters), vm1384.conditionRules = vm1384.normaliseConditionRules(vm1384.schema.conditionalRules), vm1384.datasetOptions = module_660.a(module_660.a({}, vm1384.datasetOptions), vm1384.schema.datasetOptions), vm1384.datasetOptions.deviceUuids = vm1384.datasetOptions.deviceUuids || [], vm1384.datasetOptions.dataUuids = vm1384.datasetOptions.dataUuids || [], vm1384.editor && vm1384.editor.destroy(), vm1384.editor = null, vm1384.editorReady = false, param1399.next = 27, vm1384.loadFields();
            case 27:
              return param1399.next = 29, vm1384.loadPreviewRows();
            case 29:
              return param1399.next = 31, vm1384.$nextTick();
            case 31:
              return param1399.next = 33, vm1384.mountEditor();
            case 33:
              vm1384.$message.success(vm1384.$t("customReport.designerExcelImported"));
              param1399.next = 39;
              break;
            case 36:
              param1399.prev = 36;
              param1399.t0 = param1399.catch(4);
              vm1384.$message.error(param1399.t0.message || vm1384.$t("customReport.designerExcelImportFailed"));
            case 39:
              return param1399.prev = 39, local1388.value = "", vm1384.scheduleRefresh(), param1399.finish(39);
            case 43:
            case "end":
              return param1399.stop();
          }
        }, fn1387, null, [[4, 36, 39, 43]]);
      }))();
    },
    exportTemplate: function () {
      var vm1403 = this;
      return module_659.a(module_658.a().mark(function fn1405() {
        return module_658.a().wrap(function (param1407) {
          for (;;) switch (param1407.prev = param1407.next) {
            case 0:
              return param1407.next = 2, vm1403.save();
            case 2:
              if (param1407.sent) {
                param1407.next = 4;
                break;
              }
              return param1407.abrupt("return");
            case 4:
              return param1407.prev = 4, param1407.next = 7, module_670.exportReportWorkbook(vm1403.report.name || "报表模板", vm1403.schema, []);
            case 7:
              vm1403.$message.success(vm1403.$t("customReport.designerExported"));
              param1407.next = 13;
              break;
            case 10:
              param1407.prev = 10;
              param1407.t0 = param1407.catch(4);
              vm1403.$message.error(param1407.t0.message || vm1403.$t("customReport.designerExportFailed"));
            case 13:
            case "end":
              return param1407.stop();
          }
        }, fn1405, null, [[4, 10]]);
      }))();
    },
    openJsonImport: function () {
      this.$refs.jsonInput && this.$refs.jsonInput.click();
    },
    exportSchemaJson: function () {
      var vm1409 = this;
      return module_659.a(module_658.a().mark(function fn1411() {
        var local1412, local1413, local1414, local1415;
        return module_658.a().wrap(function (param1421) {
          for (;;) switch (param1421.prev = param1421.next) {
            case 0:
              return param1421.next = 2, vm1409.save();
            case 2:
              if (param1421.sent) {
                param1421.next = 4;
                break;
              }
              return param1421.abrupt("return");
            case 4:
              local1412 = JSON.stringify(vm1409.schema || {}, null, 2);
              local1413 = new Blob([local1412], {
                type: "application/json;charset=utf-8"
              });
              local1414 = window.URL.createObjectURL(local1413);
              (local1415 = document.createElement("a")).href = local1414;
              local1415.download = "".concat((vm1409.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".json");
              document.body.appendChild(local1415);
              local1415.click();
              document.body.removeChild(local1415);
              window.setTimeout(function () {
                return window.URL.revokeObjectURL(local1414);
              }, 0);
            case 14:
            case "end":
              return param1421.stop();
          }
        }, fn1411);
      }))();
    },
    importSchemaJson: function (param1423) {
      var vm1424 = this,
        local1425 = param1423.target,
        local1426 = local1425.files && local1425.files[0];
      if (local1426) {
        if (local1426.size > 8388608) return local1425.value = "", void this.$message.error(this.$t("customReport.designerExcelSizeLimit"));
        var instance1427 = new FileReader();
        instance1427.onload = module_659.a(module_658.a().mark(function fn1433() {
          var local1434;
          return module_658.a().wrap(function (param1437) {
            for (;;) switch (param1437.prev = param1437.next) {
              case 0:
                return param1437.prev = 0, local1434 = JSON.parse(String(instance1427.result || "{}")), module_671.a(local1434), module_671.b(local1434), vm1424.clearRefreshTimer(), vm1424.invalidatePreview(), vm1424.schema = local1434, vm1424.schemeParameterValues = {}, vm1424.selectedSchemeUuid = void 0, vm1424.parameters = vm1424.normaliseParameters(local1434.parameters), vm1424.conditionRules = vm1424.normaliseConditionRules(local1434.conditionalRules), vm1424.dataset = local1434.dataset || vm1424.dataset, vm1424.datasetOptions = module_660.a(module_660.a({}, handler675()), local1434.datasetOptions || {}), vm1424.runtimeOptions = module_660.a({
                  autoRefresh: false,
                  refreshSeconds: 10
                }, local1434.runtime || {}), vm1424.printOptions = module_660.a(module_660.a({}, {
                  paperSize: "A4",
                  orientation: "landscape",
                  repeatHeader: true,
                  rowsPerPage: 0,
                  headerText: "",
                  footerText: ""
                }), local1434.print || {}), vm1424.images = Array.isArray(local1434.images) ? local1434.images : [], vm1424.charts = Array.isArray(local1434.charts) ? local1434.charts : [], vm1424.editor && vm1424.editor.destroy(), vm1424.editor = null, vm1424.editorReady = false, param1437.next = 22, vm1424.loadFields();
              case 22:
                return param1437.next = 24, vm1424.loadPreviewRows();
              case 24:
                return param1437.next = 26, vm1424.$nextTick();
              case 26:
                return param1437.next = 28, vm1424.mountEditor();
              case 28:
                vm1424.scheduleRefresh();
                vm1424.$message.success(vm1424.$t("customReport.designerJsonImported"));
                param1437.next = 35;
                break;
              case 32:
                param1437.prev = 32;
                param1437.t0 = param1437.catch(0);
                vm1424.$message.error(param1437.t0.message || vm1424.$t("customReport.designerJsonImportFailed"));
              case 35:
                return param1437.prev = 35, local1425.value = "", param1437.finish(35);
              case 38:
              case "end":
                return param1437.stop();
            }
          }, fn1433, null, [[0, 32, 35, 38]]);
        }));
        instance1427.onerror = function () {
          local1425.value = "";
          vm1424.$message.error(vm1424.$t("customReport.designerJsonReadFailed"));
        };
        instance1427.readAsText(local1426, "utf-8");
      }
    },
    openImageImport: function () {
      this.$refs.imageInput && this.$refs.imageInput.click();
    },
    insertImageFile: function (param1439) {
      var vm1440 = this,
        local1441 = param1439.target,
        local1442 = local1441.files && local1441.files[0];
      if (local1442) {
        if (this.images.reduce(function (param1449, param1450) {
          return param1449 + 0.75 * String(param1450.dataUrl || "").length;
        }, 0) + local1442.size > 5242880) return this.$message.warning(this.$t("customReport.designerImageSizeLimit")), void (local1441.value = "");
        var instance1443 = new FileReader();
        instance1443.onload = function () {
          vm1440.editor && vm1440.editor.insertImage && (vm1440.editor.insertImage(instance1443.result, local1442.name), vm1440.$message.success(vm1440.$t("customReport.designerImageInserted")));
          local1441.value = "";
        };
        instance1443.onerror = function () {
          vm1440.$message.error(vm1440.$t("customReport.designerImageReadFailed"));
          local1441.value = "";
        };
        instance1443.readAsDataURL(local1442);
      }
    },
    scheduleRefresh: function () {
      var vm1453 = this;
      if (this.clearRefreshTimer(), this.runtimeOptions.autoRefresh) {
        var local1454 = Math.min(Math.max(Number(this.runtimeOptions.refreshSeconds) || 10, 1), 3600);
        this.refreshTimer = window.setInterval(function () {
          vm1453.previewLoading || vm1453.loadPreviewRows();
        }, 1000 * local1454);
      }
    },
    clearRefreshTimer: function () {
      this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    preview: function () {
      var vm1457 = this;
      return module_659.a(module_658.a().mark(function fn1459() {
        var local1460, local1461;
        return module_658.a().wrap(function (param1465) {
          for (;;) switch (param1465.prev = param1465.next) {
            case 0:
              return param1465.next = 2, vm1457.save();
            case 2:
              param1465.sent && (local1460 = {
                path: "/CustomReportPreview/".concat(vm1457.report.uuid)
              }, (local1461 = window.open("about:blank", "_blank")) && (local1461.opener = null), local1461 && !local1461.closed ? local1461.location.replace(vm1457.$router.resolve(local1460).href) : vm1457.$router.push(local1460));
            case 4:
            case "end":
              return param1465.stop();
          }
        }, fn1459);
      }))();
    }
  }
};</script>
<style src="@/styles/chunks/chunk-f30b4c2c.css"></style>
<style src="@/styles/chunks/chunk-1d3a4fdc.css"></style>
