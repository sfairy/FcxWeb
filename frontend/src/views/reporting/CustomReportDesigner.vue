<template>
<div class="report-designer report-workbench">
  <div class="designer-topbar">
    <div class="designer-brand">
      <a-tooltip :title="$t('customReport.designerBack')">
        <a-button class="designer-back" icon="left" :aria-label="$t('customReport.designerBack')" @click="backToList">
        </a-button>
      </a-tooltip>
      <div class="designer-title">
        <span class="designer-title-name" :title="report.name">
          {{ report.name||$t('customReport.designerUntitled') }}</span>
          <span class="designer-title-meta">
            {{ datasetLabel }} · {{ 'published'===report.status?$t('customReport.designerPublished'):$t('customReport.designerDraft') }}
          </span>
        </div>
      </div>
      <nav class="designer-menus" :aria-label="$t('customReport.designerAriaDesignMenu')">
        <a-dropdown placement="bottomLeft">
          <a-button type="link">
            {{ $t('customReport.designerFileMenu') }}
            <a-icon type="down">
            </a-icon>
          </a-button>
          <a-menu slot="overlay" @click="handleDesignerMenu">
            <a-menu-item key="back">
              <a-icon type="folder-open">
              </a-icon>
              {{ $t('customReport.designerMenuBackToList') }}</a-menu-item>
              <a-menu-divider>
              </a-menu-divider>
              <a-menu-item key="properties">
                <a-icon type="setting">
                </a-icon>
                {{ $t('customReport.designerMenuProperties') }}</a-menu-item>
                <a-menu-item :disabled="!editorReady||saving" key="save">
                  <a-icon type="save">
                  </a-icon>
                  {{ $t('customReport.designerMenuSave') }}</a-menu-item>
                  <a-menu-item key="copy">
                    <a-icon type="copy">
                    </a-icon>
                    {{ $t('customReport.designerMenuCopy') }}</a-menu-item>
                    <a-menu-item key="import">
                      <a-icon type="file-excel">
                      </a-icon>
                      {{ $t('customReport.designerMenuImportExcel') }}</a-menu-item>
                      <a-menu-item key="export">
                        <a-icon type="download">
                        </a-icon>
                        {{ $t('customReport.designerMenuExport') }}</a-menu-item>
                        <a-menu-divider>
                        </a-menu-divider>
                        <a-menu-item key="jsonImport">
                          <a-icon type="import">
                          </a-icon>
                          {{ $t('customReport.designerMenuImportJson') }}</a-menu-item>
                          <a-menu-item key="jsonExport">
                            <a-icon type="export">
                            </a-icon>
                            {{ $t('customReport.designerMenuExportJson') }}</a-menu-item>
                          </a-menu>
                        </a-dropdown>
                        <a-dropdown placement="bottomLeft">
                          <a-button type="link">
                            {{ $t('customReport.designerInsertMenu') }}
                            <a-icon type="down">
                            </a-icon>
                          </a-button>
                          <a-menu slot="overlay" @click="handleDesignerMenu">
                            <a-menu-item key="image">
                              <a-icon type="picture">
                              </a-icon>
                              {{ $t('customReport.designerMenuInsertImage') }}</a-menu-item>
                              <a-menu-item key="chart">
                                <a-icon type="bar-chart">
                                </a-icon>
                                {{ $t('customReport.designerMenuInsertChart') }}</a-menu-item>
                              </a-menu>
                            </a-dropdown>
                            <a-dropdown placement="bottomLeft">
                              <a-button type="link">
                                {{ $t('customReport.designerDataMenu') }}
                                <a-icon type="down">
                                </a-icon>
                              </a-button>
                              <a-menu slot="overlay" @click="handleDesignerMenu">
                                <a-menu-item key="query">
                                  <a-icon type="filter">
                                  </a-icon>
                                  {{ $t('customReport.designerMenuQuery') }}</a-menu-item>
                                  <a-menu-item key="sources">
                                    <a-icon type="database">
                                    </a-icon>
                                    {{ $t('customReport.designerMenuSources') }}</a-menu-item>
                                  </a-menu>
                                </a-dropdown>
                                <a-dropdown placement="bottomLeft">
                                  <a-button type="link">
                                    {{ $t('customReport.designerRunMenu') }}
                                    <a-icon type="down">
                                    </a-icon>
                                  </a-button>
                                  <a-menu slot="overlay" @click="handleDesignerMenu">
                                    <a-menu-item :disabled="!editorReady||saving" key="preview">
                                      <a-icon type="eye">
                                      </a-icon>
                                      {{ $t('customReport.designerMenuPreview') }}</a-menu-item>
                                      <a-menu-item :disabled="!editorReady||saving||publishing" key="publish">
                                        <a-icon type="cloud-upload">
                                        </a-icon>
                                        {{ $t('customReport.designerMenuPublish') }}</a-menu-item>
                                        <a-menu-divider>
                                        </a-menu-divider>
                                        <a-menu-item key="versions">
                                          <a-icon type="history">
                                          </a-icon>
                                          {{ $t('customReport.designerMenuVersions') }}</a-menu-item>
                                          <a-menu-item key="runtime">
                                            <a-icon type="clock-circle">
                                            </a-icon>
                                            {{ $t('customReport.designerMenuRuntime') }}</a-menu-item>
                                            <a-menu-divider>
                                            </a-menu-divider>
                                            <a-menu-item disabled="">
                                              <a-icon type="info-circle">
                                              </a-icon>
                                              {{ $t('customReport.designerStatusLabel') }}：{{ 'published'===report.status?$t('customReport.designerPublished'):$t('customReport.designerDraft') }}
                                            </a-menu-item>
                                          </a-menu>
                                        </a-dropdown>
                                      </nav>
                                      <div class="designer-quick-actions">
                                        <a-button icon="bulb" :disabled="!editorReady||saving" @click="openAiPrompt">
                                          {{ $t('customReport.designerAiPrompt') }}</a-button>
                                          <a-button icon="save" :loading="saving" :disabled="!editorReady" @click="save">
                                            {{ $t('customReport.designerSave') }}</a-button>
                                            <a-button icon="eye" :disabled="!editorReady||saving" @click="preview">
                                              {{ $t('customReport.designerPreview') }}</a-button>
                                              <a-button type="primary" icon="cloud-upload" :loading="publishing" :disabled="!editorReady||saving" @click="publish">
                                                {{ $t('customReport.designerPublish') }}</a-button>
                                              </div>
                                            </div>
                                            <div class="designer-body" :style="designerPaneStyle" ref="designerBody">
                                              <aside class="report-explorer" v-show="!leftPanelCollapsed">
                                                <div class="explorer-dataset" :title="datasetLabel">
                                                  <span class="explorer-dataset-name">
                                                    <a-icon type="database">
                                                    </a-icon>
                                                    {{ datasetLabel }}</span>
                                                    <a-tooltip :title="$t('customReport.designerCollapseFieldPanel')">
                                                      <a-button type="link" size="small" icon="left" :aria-label="$t('customReport.designerCollapseFieldPanel')" @click="togglePanel('left')">
                                                      </a-button>
                                                    </a-tooltip>
                                                  </div>
                                                  <a-tabs class="explorer-tabs" size="small" default-active-key="fields">
                                                    <a-tab-pane :tab="$t('customReport.designerFieldsTab')" key="fields">
                                                      <div class="explorer-object">
                                                        <div class="side-heading field-heading">
                                                          <span>
                                                            {{ $t('customReport.designerDataFields') }}
                                                            <small>
                                                              {{ fields.length }}</small>
                                                            </span>
                                                            <a-button type="link" size="small" icon="reload" :title="$t('customReport.designerRefreshFields')" :loading="fieldsLoading" @click="loadFields">
                                                            </a-button>
                                                          </div>
                                                          <a-input-search class="field-search" size="small" :placeholder="$t('customReport.designerSearchFields')" allow-clear="" v-model.trim="fieldSearch">
                                                          </a-input-search>
                                                          <a-spin :spinning="fieldsLoading">
                                                            <template v-for="item in filteredFields">
                                                              <div class="resource-field" :title="$t('customReport.designerInsertToCell')" :key="item.name" @click="insertField(item)">
                                                                <a-icon type="plus-circle">
                                                                </a-icon>
                                                                <span>
                                                                  {{ item.label||item.name }}</span>
                                                                </div>
                                                              </template>
                                                              <template v-if="!(filteredFields.length)">
                                                                <a-empty :description="fields.length?$t('customReport.designerNoMatchingFields'):$t('customReport.designerNoFields')">
                                                                </a-empty>
                                                              </template>
                                                            </a-spin>
                                                          </div>
                                                        </a-tab-pane>
                                                        <a-tab-pane :tab="$t('customReport.designerFormulasTab')" key="formulas">
                                                          <div class="formula-tools">
                                                            <a-select size="small" show-search="" :filter-option="filterCatalogOption" :default-active-first-option="false" v-model="formulaDraft">
                                                              <template v-for="item in formulaCatalogGroups">
                                                                <a-select-opt-group :label="item.group" :key="item.group">
                                                                  <template v-for="item in item.items">
                                                                    <a-select-option :value="item.syntax" :key="item.syntax">
                                                                      {{ item.name }}</a-select-option>
                                                                    </template>
                                                                  </a-select-opt-group>
                                                                </template>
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
                                                                        <template v-if="selectedFormulaDoc.group===$t('customReport.designerFormulaGroupStat')">
                                                                          <p class="formula-doc-note">
                                                                            {{ $t('customReport.designerFormulaAggNote',{row:detailRowNumber}) }}
                                                                          </p>
                                                                        </template>
                                                                      </div>
                                                                    </template>
                                                                    <a-button block="" size="small" icon="calculator" @click="insertFormula">
                                                                      {{ $t('customReport.designerInsertFormula') }}</a-button>
                                                                    </div>
                                                                  </a-tab-pane>
                                                                </a-tabs>
                                                              </aside>
                                                              <template v-if="leftPanelCollapsed">
                                                                <button class="collapsed-panel-toggle collapsed-panel-toggle-left" type="button" :title="$t('customReport.designerExpandFieldPanel')" :aria-label="$t('customReport.designerExpandFieldPanel')" @click="togglePanel('left')">
                                                                  <a-icon type="right">
                                                                  </a-icon>
                                                                </button>
                                                              </template>
                                                              <div class="panel-resizer panel-resizer-left" role="separator" aria-orientation="vertical" :title="$t('customReport.designerDragFieldPanel')" v-show="!leftPanelCollapsed" @mousedown="(event) => { return startPanelResize('left',event); }">
                                                              </div>
                                                              <main class="designer-center">
                                                                <section class="editor-panel">
                                                                  <div class="editor-caption">
                                                                    <div class="editor-caption-title">
                                                                      <a-icon type="table">
                                                                      </a-icon>
                                                                      {{ $t('customReport.designerSheetCaption') }}</div>
                                                                      <div class="sheet-tools" :aria-label="$t('customReport.designerAriaFreezePane')">
                                                                        <a-tooltip :title="$t('customReport.designerFreezeRows')">
                                                                          <a-button size="small" icon="vertical-align-top" :aria-label="$t('customReport.designerFreezeRows')" @click="freezeRows">
                                                                          </a-button>
                                                                        </a-tooltip>
                                                                        <a-tooltip :title="$t('customReport.designerFreezeColumns')">
                                                                          <a-button size="small" icon="column-width" :aria-label="$t('customReport.designerFreezeColumns')" @click="freezeColumns">
                                                                          </a-button>
                                                                        </a-tooltip>
                                                                        <a-tooltip :title="$t('customReport.designerCancelFreeze')">
                                                                          <a-button size="small" icon="unlock" :aria-label="$t('customReport.designerCancelFreeze')" @click="cancelFreeze">
                                                                          </a-button>
                                                                        </a-tooltip>
                                                                      </div>
                                                                    </div>
                                                                    <div class="editor-surface">
                                                                      <template v-if="!(editorReady)">
                                                                        <div class="editor-loading">
                                                                          <a-spin size="large">
                                                                          </a-spin>
                                                                          <span>
                                                                            {{ $t('customReport.designerLoading') }}</span>
                                                                          </div>
                                                                        </template>
                                                                        <div class="editor-stage">
                                                                          <div class="univer-container" ref="univerContainer">
                                                                          </div>
                                                                          <div class="chart-overlay-host" ref="chartOverlayContainer">
                                                                          </div>
                                                                        </div>
                                                                      </div>
                                                                    </section>
                                                                  </main>
                                                                  <div class="panel-resizer panel-resizer-right" role="separator" aria-orientation="vertical" :title="$t('customReport.designerDragPropsPanel')" v-show="!rightPanelCollapsed" @mousedown="(event) => { return startPanelResize('right',event); }">
                                                                  </div>
                                                                  <template v-if="rightPanelCollapsed">
                                                                    <button class="collapsed-panel-toggle collapsed-panel-toggle-right" type="button" :title="$t('customReport.designerExpandPropsPanel')" :aria-label="$t('customReport.designerExpandPropsPanel')" @click="togglePanel('right')">
                                                                      <a-icon type="left">
                                                                      </a-icon>
                                                                    </button>
                                                                  </template>
                                                                  <aside class="report-properties" v-show="!rightPanelCollapsed" ref="properties">
                                                                    <div class="side-heading">
                                                                      <span>
                                                                        {{ $t('customReport.designerProperties') }}</span>
                                                                        <a-tooltip :title="$t('customReport.designerCollapsePropsPanel')">
                                                                          <a-button type="link" size="small" icon="right" :aria-label="$t('customReport.designerCollapsePropsPanel')" @click="togglePanel('right')">
                                                                          </a-button>
                                                                        </a-tooltip>
                                                                      </div>
                                                                      <a-tabs size="small" :active-key="propertyTab" @change="(event) => { propertyTab=event; }">
                                                                        <a-tab-pane :tab="$t('customReport.designerChartsTab')" key="charts">
                                                                          <div class="chart-tools">
                                                                            <div class="chart-tools-controls">
                                                                              <a-select class="chart-type-select" size="small" v-model="chartDraft.type">
                                                                                <a-select-option value="line">
                                                                                  {{ $t('customReport.designerChartTypeLine') }}</a-select-option>
                                                                                  <a-select-option value="bar">
                                                                                    {{ $t('customReport.designerChartTypeBar') }}</a-select-option>
                                                                                    <a-select-option value="pie">
                                                                                      {{ $t('customReport.designerChartTypePie') }}</a-select-option>
                                                                                      <a-select-option value="scatter">
                                                                                        {{ $t('customReport.designerChartTypeScatter') }}</a-select-option>
                                                                                      </a-select>
                                                                                      <a-input class="chart-title-input" size="small" :placeholder="$t('customReport.designerChartTitle')" v-model="chartDraft.title">
                                                                                      </a-input>
                                                                                      <a-select class="chart-category-select" size="small" :placeholder="$t('customReport.designerChartCategoryField')" v-model="chartDraft.categoryField">
                                                                                        <template v-for="item in fields">
                                                                                          <a-select-option :value="item.name" :key="'category-'.concat(item.name)">
                                                                                            {{ item.label||item.name }}</a-select-option>
                                                                                          </template>
                                                                                        </a-select>
                                                                                        <a-select class="chart-values-select" mode="multiple" size="small" :placeholder="$t('customReport.designerChartValueField')" v-model="chartDraft.valueFields">
                                                                                          <template v-for="item in fields">
                                                                                            <a-select-option :value="item.name" :key="'value-'.concat(item.name)">
                                                                                              {{ item.label||item.name }}</a-select-option>
                                                                                            </template>
                                                                                          </a-select>
                                                                                          <a-checkbox v-model="chartDraft.showLabels">
                                                                                            {{ $t('customReport.designerChartShowLabels') }}</a-checkbox>
                                                                                            <a-button size="small" type="primary" :icon="selectedChartId?'edit':'plus'" @click="insertChart">
                                                                                              {{ selectedChartId?$t('customReport.designerChartUpdate'):$t('customReport.designerChartInsert') }}
                                                                                            </a-button>
                                                                                            <template v-if="selectedChartId">
                                                                                              <a-button size="small" icon="close" @click="clearChartSelection">
                                                                                                {{ $t('customReport.designerChartCancel') }}</a-button>
                                                                                              </template>
                                                                                            </div>
                                                                                            <template v-if="charts.length">
                                                                                              <div class="chart-list">
                                                                                                <template v-for="item in charts">
                                                                                                  <a-button size="small" :type="item.id===selectedChartId?'primary':'default'" :key="item.id" @click="selectChartFromPanel(item)">
                                                                                                    {{ item.title||$t('customReport.designerChartDefault') }}</a-button>
                                                                                                  </template>
                                                                                                </div>
                                                                                              </template>
                                                                                            </div>
                                                                                          </a-tab-pane>
                                                                                          <a-tab-pane :tab="$t('customReport.designerReportTab')" key="report">
                                                                                            <a-form class="property-form" layout="vertical">
                                                                                              <a-form-item :label="$t('customReport.designerReportName')" required="">
                                                                                                <a-input size="small" v-model.trim="report.name">
                                                                                                </a-input>
                                                                                              </a-form-item>
                                                                                              <a-form-item :label="$t('customReport.designerStatusLabel')">
                                                                                                <a-tag :color="'published'===report.status?'green':'orange'">
                                                                                                  {{ 'published'===report.status?$t('customReport.designerPublished'):$t('customReport.designerDraft') }}
                                                                                                </a-tag>
                                                                                              </a-form-item>
                                                                                              <a-form-item :label="$t('customReport.designerReportDesc')">
                                                                                                <a-textarea :rows="3" v-model.trim="report.description">
                                                                                                </a-textarea>
                                                                                              </a-form-item>
                                                                                              <a-form-item :label="$t('customReport.designerReportGroup')">
                                                                                                <a-select allow-clear="" size="small" :placeholder="$t('customReport.designerNoGroup')" v-model="report.groupUuid">
                                                                                                  <template v-for="item in groups.filter(function(value){return!value.isRoot;})">
                                                                                                    <a-select-option :value="item.uuid" :key="item.uuid">
                                                                                                      {{ item.name }}</a-select-option>
                                                                                                    </template>
                                                                                                  </a-select>
                                                                                                </a-form-item>
                                                                                              </a-form>
                                                                                            </a-tab-pane>
                                                                                            <a-tab-pane :tab="$t('customReport.designerParamsTab')" key="parameters">
                                                                                              <div class="parameter-editor">
                                                                                                <div class="parameter-editor-toolbar">
                                                                                                  <span>
                                                                                                    {{ $t('customReport.designerParamsHint') }}</span>
                                                                                                    <a-button type="link" size="small" icon="plus" @click="addParameter">
                                                                                                      {{ $t('customReport.designerParamsAdd') }}</a-button>
                                                                                                    </div>
                                                                                                    <template v-if="parameters.length">
                                                                                                      <div class="parameter-editor-list">
                                                                                                        <template v-for="(item, index) in parameters">
                                                                                                          <div class="parameter-editor-item" :key="item._key">
                                                                                                            <div class="parameter-editor-row">
                                                                                                              <a-input size="small" :placeholder="$t('customReport.designerParamsName')" v-model.trim="item.name">
                                                                                                              </a-input>
                                                                                                              <a-input size="small" :placeholder="$t('customReport.designerParamsLabel')" v-model.trim="item.label">
                                                                                                              </a-input>
                                                                                                              <a-select size="small" :placeholder="$t('customReport.designerParamsType')" v-model="item.type">
                                                                                                                <a-select-option value="text">
                                                                                                                  {{ $t('customReport.designerConditionContains') }}</a-select-option>
                                                                                                                  <a-select-option value="number">
                                                                                                                    {{ $t('customReport.designerConditionNe') }}</a-select-option>
                                                                                                                    <a-select-option value="boolean">
                                                                                                                      {{ $t('customReport.designerCondBold') }}</a-select-option>
                                                                                                                      <a-select-option value="date">
                                                                                                                        {{ $t('customReport.designerConditionEmpty') }}</a-select-option>
                                                                                                                        <a-select-option value="datetime">
                                                                                                                          datetime</a-select-option>
                                                                                                                          <a-select-option value="select">
                                                                                                                            select</a-select-option>
                                                                                                                            <a-select-option value="multiSelect">
                                                                                                                              multiSelect</a-select-option>
                                                                                                                            </a-select>
                                                                                                                            <a-button type="link" icon="delete" @click="removeParameter(index)">
                                                                                                                            </a-button>
                                                                                                                          </div>
                                                                                                                          <div class="parameter-editor-row parameter-editor-row-secondary">
                                                                                                                            <a-input size="small" :placeholder="$t('customReport.designerParamsDefault')" v-model="item.defaultValue">
                                                                                                                            </a-input>
                                                                                                                            <template v-if="'select'===item.type||'multiSelect'===item.type">
                                                                                                                              <a-input size="small" :placeholder="$t('customReport.designerParamsOptions')" v-model="item.optionsText">
                                                                                                                              </a-input>
                                                                                                                            </template>
                                                                                                                            <a-checkbox v-model="item.required">
                                                                                                                              {{ $t('customReport.designerParamsRequired') }}</a-checkbox>
                                                                                                                            </div>
                                                                                                                          </div>
                                                                                                                        </template>
                                                                                                                      </div>
                                                                                                                    </template>
                                                                                                                    <template v-else>
                                                                                                                      <a-empty :description="$t('customReport.designerParamsNone')">
                                                                                                                      </a-empty>
                                                                                                                    </template>
                                                                                                                  </div>
                                                                                                                </a-tab-pane>
                                                                                                                <a-tab-pane :tab="$t('customReport.designerConditionsTab')" key="conditions">
                                                                                                                  <div class="parameter-editor">
                                                                                                                    <div class="parameter-editor-toolbar">
                                                                                                                      <span>
                                                                                                                        {{ $t('customReport.designerConditionsHint') }}</span>
                                                                                                                        <a-button type="link" size="small" icon="plus" @click="addConditionRule">
                                                                                                                          {{ $t('customReport.designerConditionsAdd') }}</a-button>
                                                                                                                        </div>
                                                                                                                        <template v-if="conditionRules.length">
                                                                                                                          <div class="parameter-editor-list">
                                                                                                                            <template v-for="(item, index) in conditionRules">
                                                                                                                              <div class="condition-editor-item" :key="item._key">
                                                                                                                                <div class="condition-editor-row">
                                                                                                                                  <a-select size="small" show-search="" option-filter-prop="children" :placeholder="$t('customReport.designerConditionsField')" v-model="item.field">
                                                                                                                                    <template v-for="item in fields">
                                                                                                                                      <a-select-option :value="item.name" :key="item.name">
                                                                                                                                        {{ item.label||item.name }}</a-select-option>
                                                                                                                                      </template>
                                                                                                                                    </a-select>
                                                                                                                                    <a-select size="small" v-model="item.operator">
                                                                                                                                      <a-select-option value="eq">
                                                                                                                                        {{ $t('customReport.designerConditionEq') }}</a-select-option>
                                                                                                                                        <a-select-option value="ne">
                                                                                                                                          {{ $t('customReport.designerConditionNe') }}</a-select-option>
                                                                                                                                          <a-select-option value="gt">
                                                                                                                                            {{ $t('customReport.designerConditionGt') }}</a-select-option>
                                                                                                                                            <a-select-option value="gte">
                                                                                                                                              {{ $t('customReport.designerConditionGte') }}</a-select-option>
                                                                                                                                              <a-select-option value="lt">
                                                                                                                                                {{ $t('customReport.designerConditionLt') }}</a-select-option>
                                                                                                                                                <a-select-option value="lte">
                                                                                                                                                  {{ $t('customReport.designerConditionLte') }}</a-select-option>
                                                                                                                                                  <a-select-option value="contains">
                                                                                                                                                    {{ $t('customReport.designerConditionContains') }}</a-select-option>
                                                                                                                                                    <a-select-option value="empty">
                                                                                                                                                      {{ $t('customReport.designerConditionEmpty') }}</a-select-option>
                                                                                                                                                      <a-select-option value="notEmpty">
                                                                                                                                                        {{ $t('customReport.designerConditionNotEmpty') }}</a-select-option>
                                                                                                                                                      </a-select>
                                                                                                                                                    </div>
                                                                                                                                                    <template v-if="!(['empty','notEmpty'].includes(item.operator))">
                                                                                                                                                      <div class="condition-editor-value">
                                                                                                                                                        <a-input size="small" :placeholder="$t('customReport.designerConditionsValue')" v-model.trim="item.value">
                                                                                                                                                        </a-input>
                                                                                                                                                      </div>
                                                                                                                                                    </template>
                                                                                                                                                    <div class="condition-editor-style">
                                                                                                                                                      <label :title="$t('customReport.designerCondFontColor')">
                                                                                                                                                        <span>
                                                                                                                                                          {{ $t('customReport.designerCondFont') }}</span>
                                                                                                                                                          <input type="color" :aria-label="$t('customReport.designerCondFontColor')" v-model="item.style.color"/>
                                                                                                                                                        </label>
                                                                                                                                                        <label :title="$t('customReport.designerCondBgColor')">
                                                                                                                                                          <span>
                                                                                                                                                            {{ $t('customReport.designerCondBg') }}</span>
                                                                                                                                                            <input type="color" :aria-label="$t('customReport.designerCondBgColor')" v-model="item.style.background"/>
                                                                                                                                                          </label>
                                                                                                                                                          <a-checkbox v-model="item.style.bold">
                                                                                                                                                            {{ $t('customReport.designerCondBold') }}</a-checkbox>
                                                                                                                                                            <a-checkbox v-model="item.style.italic">
                                                                                                                                                              {{ $t('customReport.designerCondItalic') }}</a-checkbox>
                                                                                                                                                              <a-checkbox v-model="item.hideRow">
                                                                                                                                                                {{ $t('customReport.designerCondHideRow') }}</a-checkbox>
                                                                                                                                                                <a-checkbox v-model="item.stopIfTrue">
                                                                                                                                                                  {{ $t('customReport.designerCondStopIfTrue') }}</a-checkbox>
                                                                                                                                                                  <a-button type="link" icon="delete" @click="removeConditionRule(index)">
                                                                                                                                                                  </a-button>
                                                                                                                                                                </div>
                                                                                                                                                              </div>
                                                                                                                                                            </template>
                                                                                                                                                          </div>
                                                                                                                                                        </template>
                                                                                                                                                        <template v-else>
                                                                                                                                                          <a-empty :description="$t('customReport.designerConditionsNone')">
                                                                                                                                                          </a-empty>
                                                                                                                                                        </template>
                                                                                                                                                      </div>
                                                                                                                                                    </a-tab-pane>
                                                                                                                                                    <a-tab-pane :tab="$t('customReport.designerRuntimeTab')" key="runtime">
                                                                                                                                                      <a-form class="property-form" layout="vertical">
                                                                                                                                                        <a-form-item :label="$t('customReport.designerAutoRefresh')">
                                                                                                                                                          <div class="runtime-refresh-control">
                                                                                                                                                            <a-switch size="small" v-model="runtimeOptions.autoRefresh">
                                                                                                                                                            </a-switch>
                                                                                                                                                            <a-input-number :min="1" :max="3600" size="small" v-model="runtimeOptions.refreshSeconds">
                                                                                                                                                            </a-input-number>
                                                                                                                                                            <span class="property-suffix">
                                                                                                                                                              {{ $t('customReport.designerSeconds') }}</span>
                                                                                                                                                            </div>
                                                                                                                                                            <span class="property-suffix">
                                                                                                                                                              {{ $t('customReport.designerRefreshHint') }}</span>
                                                                                                                                                            </a-form-item>
                                                                                                                                                          </a-form>
                                                                                                                                                        </a-tab-pane>
                                                                                                                                                        <a-tab-pane :tab="$t('customReport.designerPrintTab')" key="print">
                                                                                                                                                          <a-form class="property-form" layout="vertical">
                                                                                                                                                            <a-form-item :label="$t('customReport.designerPaperSize')">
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
                                                                                                                                                                        <a-form-item :label="$t('customReport.designerPrintOrientation')">
                                                                                                                                                                          <a-radio-group size="small" v-model="printOptions.orientation">
                                                                                                                                                                            <a-radio-button value="portrait">
                                                                                                                                                                              {{ $t('customReport.designerOrientationPortrait') }}</a-radio-button>
                                                                                                                                                                              <a-radio-button value="landscape">
                                                                                                                                                                                {{ $t('customReport.designerOrientationLandscape') }}</a-radio-button>
                                                                                                                                                                              </a-radio-group>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                            <a-checkbox v-model="printOptions.repeatHeader">
                                                                                                                                                                              {{ $t('customReport.designerRepeatHeader') }}</a-checkbox>
                                                                                                                                                                              <a-input-number size="small" :min="0" :max="10000" :placeholder="$t('customReport.designerRowsPerPage')" v-model="printOptions.rowsPerPage">
                                                                                                                                                                              </a-input-number>
                                                                                                                                                                              <a-form-item :label="$t('customReport.designerPageHeader')">
                                                                                                                                                                                <a-input size="small" v-model.trim="printOptions.headerText">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label="$t('customReport.designerPageFooter')">
                                                                                                                                                                                <a-input size="small" v-model.trim="printOptions.footerText">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                            </a-form>
                                                                                                                                                                          </a-tab-pane>
                                                                                                                                                                        </a-tabs>
                                                                                                                                                                      </aside>
                                                                                                                                                                    </div>
                                                                                                                                                                    <a-modal :title="$t('customReport.designerDatasetTitle')" width="min(1080px, calc(100vw - 32px))" :footer="null" wrap-class-name="custom-report-dialog custom-report-query-modal" v-model="showDataSourcePanel">
                                                                                                                                                                      <section class="source-panel">
                                                                                                                                                                        <header class="source-head">
                                                                                                                                                                          <div class="source-head-main">
                                                                                                                                                                            <span class="source-head-title">
                                                                                                                                                                              {{ $t('customReport.designerQueryCondition') }}</span>
                                                                                                                                                                              <span class="source-context">
                                                                                                                                                                                {{ datasetLabel }} · {{ periodLabel }} · {{ rawPreviewRows.length }} {{ $t('customReport.itemsUnit') }}
                                                                                                                                                                              </span>
                                                                                                                                                                            </div>
                                                                                                                                                                            <div class="scheme-controls">
                                                                                                                                                                              <span class="scheme-label">
                                                                                                                                                                                {{ $t('customReport.designerQueryScheme') }}</span>
                                                                                                                                                                                <a-select allow-clear="" :loading="schemesLoading" :placeholder="$t('customReport.designerSchemeSelect')" v-model="selectedSchemeUuid" @change="applyScheme">
                                                                                                                                                                                  <template v-for="item in schemes">
                                                                                                                                                                                    <a-select-option :value="item.uuid" :key="item.uuid">
                                                                                                                                                                                      {{ item.name }}</a-select-option>
                                                                                                                                                                                    </template>
                                                                                                                                                                                  </a-select>
                                                                                                                                                                                  <a-button icon="save" @click="openSchemeSave">
                                                                                                                                                                                    {{ $t('customReport.designerSchemeSave') }}</a-button>
                                                                                                                                                                                    <template v-if="selectedSchemeUuid">
                                                                                                                                                                                      <a-button type="link" icon="delete" @click="removeScheme">
                                                                                                                                                                                        {{ $t('customReport.designerSchemeDelete') }}</a-button>
                                                                                                                                                                                      </template>
                                                                                                                                                                                    </div>
                                                                                                                                                                                  </header>
                                                                                                                                                                                  <div class="source-section">
                                                                                                                                                                                    <div class="source-section-head">
                                                                                                                                                                                      <div class="source-section-title">
                                                                                                                                                                                        {{ $t('customReport.designerDatasetAndFilter') }}</div>
                                                                                                                                                                                        <div class="dataset-select">
                                                                                                                                                                                          <label>
                                                                                                                                                                                            {{ $t('customReport.designerDataset') }}</label>
                                                                                                                                                                                            <a-select :loading="datasetsLoading||fieldsLoading" v-model="dataset" @change="changeDataset">
                                                                                                                                                                                              <template v-for="item in datasets">
                                                                                                                                                                                                <a-select-option :value="item.name" :key="item.name">
                                                                                                                                                                                                  {{ item.label||item.name }}</a-select-option>
                                                                                                                                                                                                </template>
                                                                                                                                                                                              </a-select>
                                                                                                                                                                                            </div>
                                                                                                                                                                                          </div>
                                                                                                                                                                                          <report-query-controls :dataset="dataset" v-model="datasetOptions" @input="invalidatePreview">
                                                                                                                                                                                          </report-query-controls>
                                                                                                                                                                                          <template v-if="isExternalDataset">
                                                                                                                                                                                            <custom-report-external-controls :dataset="dataset" v-model="datasetOptions" @fields="applyExternalFields" @input="invalidatePreview">
                                                                                                                                                                                            </custom-report-external-controls>
                                                                                                                                                                                          </template>
                                                                                                                                                                                        </div>
                                                                                                                                                                                        <div class="source-section">
                                                                                                                                                                                          <div class="source-section-title">
                                                                                                                                                                                            {{ $t('customReport.designerSummaryTitle') }}</div>
                                                                                                                                                                                            <div class="summary-controls">
                                                                                                                                                                                              <div class="summary-control">
                                                                                                                                                                                                <label>
                                                                                                                                                                                                  {{ $t('customReport.designerGroupBy') }}</label>
                                                                                                                                                                                                  <a-select :disabled="'none'===datasetOptions.aggregate" v-model="datasetOptions.groupBy" @change="loadPreviewRows">
                                                                                                                                                                                                    <a-select-option value="none">
                                                                                                                                                                                                      {{ $t('customReport.designerGroupNone') }}</a-select-option>
                                                                                                                                                                                                      <a-select-option value="device">
                                                                                                                                                                                                        {{ $t('customReport.designerGroupDevice') }}</a-select-option>
                                                                                                                                                                                                        <a-select-option value="data">
                                                                                                                                                                                                          {{ $t('customReport.designerGroupData') }}</a-select-option>
                                                                                                                                                                                                          <a-select-option value="hour">
                                                                                                                                                                                                            {{ $t('customReport.designerGroupHour') }}</a-select-option>
                                                                                                                                                                                                            <a-select-option value="day">
                                                                                                                                                                                                              {{ $t('customReport.designerGroupDay') }}</a-select-option>
                                                                                                                                                                                                            </a-select>
                                                                                                                                                                                                          </div>
                                                                                                                                                                                                          <div class="summary-control">
                                                                                                                                                                                                            <label>
                                                                                                                                                                                                              {{ $t('customReport.designerAggregate') }}</label>
                                                                                                                                                                                                              <a-select v-model="datasetOptions.aggregate" @change="loadPreviewRows">
                                                                                                                                                                                                                <a-select-option value="none">
                                                                                                                                                                                                                  {{ $t('customReport.designerAggregateDetail') }}</a-select-option>
                                                                                                                                                                                                                  <a-select-option value="count">
                                                                                                                                                                                                                    {{ $t('customReport.designerAggregateCount') }}</a-select-option>
                                                                                                                                                                                                                    <a-select-option value="sum">
                                                                                                                                                                                                                      {{ $t('customReport.designerAggregateSum') }}</a-select-option>
                                                                                                                                                                                                                      <a-select-option value="avg">
                                                                                                                                                                                                                        {{ $t('customReport.designerAggregateAvg') }}</a-select-option>
                                                                                                                                                                                                                        <a-select-option value="min">
                                                                                                                                                                                                                          {{ $t('customReport.designerAggregateMin') }}</a-select-option>
                                                                                                                                                                                                                          <a-select-option value="max">
                                                                                                                                                                                                                            {{ $t('customReport.designerAggregateMax') }}</a-select-option>
                                                                                                                                                                                                                            <a-select-option value="first">
                                                                                                                                                                                                                              {{ $t('customReport.designerAggregateFirst') }}</a-select-option>
                                                                                                                                                                                                                              <a-select-option value="last">
                                                                                                                                                                                                                                {{ $t('customReport.designerAggregateLast') }}</a-select-option>
                                                                                                                                                                                                                                <a-select-option value="delta">
                                                                                                                                                                                                                                  {{ $t('customReport.designerAggregateDelta') }}</a-select-option>
                                                                                                                                                                                                                                </a-select>
                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                              <div class="summary-control">
                                                                                                                                                                                                                                <label>
                                                                                                                                                                                                                                  {{ $t('customReport.designerAggregateField') }}</label>
                                                                                                                                                                                                                                  <a-select :disabled="'none'===datasetOptions.aggregate||'count'===datasetOptions.aggregate" v-model="datasetOptions.aggregateField" @change="loadPreviewRows">
                                                                                                                                                                                                                                    <template v-for="item in numericFields">
                                                                                                                                                                                                                                      <a-select-option :value="item.name" :key="item.name">
                                                                                                                                                                                                                                        {{ item.label||item.name }}</a-select-option>
                                                                                                                                                                                                                                      </template>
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
                                                                                                                                                                                                                              <template v-if="!(previewComplete)">
                                                                                                                                                                                                                                <a-alert type="warning" :message="$t('customReport.designerPreviewLimited')" show-icon="">
                                                                                                                                                                                                                                </a-alert>
                                                                                                                                                                                                                              </template>
                                                                                                                                                                                                                            </template>
                                                                                                                                                                                                                            <div class="source-modal-footer">
                                                                                                                                                                                                                              <span class="preview-count">
                                                                                                                                                                                                                                {{ previewLoading?$t('customReport.designerQuerying'):''.concat($t('customReport.sourceRowsText'),' ').concat(previewSourceRows,' ').concat($t('customReport.itemsUnit'),' / ').concat($t('customReport.currentRowsText'),' ').concat(previewRows.length,' ').concat($t('customReport.itemsUnit')) }}
                                                                                                                                                                                                                              </span>
                                                                                                                                                                                                                              <div class="source-modal-actions">
                                                                                                                                                                                                                                <a-button @click="(event) => { showDataSourcePanel=false; }">
                                                                                                                                                                                                                                  {{ $t('customReport.designerCancel') }}</a-button>
                                                                                                                                                                                                                                  <a-button type="primary" icon="reload" :loading="previewLoading" @click="runDatasetQuery">
                                                                                                                                                                                                                                    {{ $t('customReport.designerQueryData') }}</a-button>
                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                              </a-modal>
                                                                                                                                                                                                                              <a-modal :title="$t('customReport.designerSchemeSaveTitle')" :confirm-loading="schemeSaving" wrap-class-name="custom-report-dialog" v-model="schemeSaveVisible" @ok="saveScheme">
                                                                                                                                                                                                                                <a-form layout="vertical">
                                                                                                                                                                                                                                  <a-form-item :label="$t('customReport.designerSchemeName')" required="">
                                                                                                                                                                                                                                    <a-input :placeholder="$t('customReport.designerSchemeNamePlaceholder')" v-model.trim="schemeName" @pressEnter="saveScheme">
                                                                                                                                                                                                                                    </a-input>
                                                                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                                                                </a-form>
                                                                                                                                                                                                                              </a-modal>
                                                                                                                                                                                                                              <input class="hidden-file-input" type="file" accept=".xlsx" ref="importInput" @change="importTemplate"/>
                                                                                                                                                                                                                              <input class="hidden-file-input" type="file" accept=".json,application/json" ref="jsonInput" @change="importSchemaJson"/>
                                                                                                                                                                                                                              <input class="hidden-file-input" type="file" accept="image/png,image/jpeg,image/gif" ref="imageInput" @change="insertImageFile"/>
                                                                                                                                                                                                                              <custom-report-data-source-manager ref="dataSourceManager" @changed="onDataSourcesChanged">
                                                                                                                                                                                                                              </custom-report-data-source-manager>
                                                                                                                                                                                                                              <custom-report-runtime-panel ref="runtimePanel" @changed="loadDatasets">
                                                                                                                                                                                                                              </custom-report-runtime-panel>
                                                                                                                                                                                                                              <a-modal :title="$t('customReport.designerVersionsTitle')" :footer="null" width="min(680px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="versionsVisible">
                                                                                                                                                                                                                                <a-table size="small" row-key="uuid" :columns="versionColumns" :data-source="versions" :loading="versionsLoading" :pagination="{pageSize:6}">
                                                                                                                                                                                                                                  <template #publishedAt="slotScope">
                                                                                                                                                                                                                                    {{ formatDate(slotScope) }}</template>
                                                                                                                                                                                                                                    <template #versionActions="slotScope">
                                                                                                                                                                                                                                      <a-popconfirm :title="$t('customReport.designerVersionRestoreConfirm')" @confirm="restoreVersion(slotScope)">
                                                                                                                                                                                                                                        <a-button type="link" icon="rollback">
                                                                                                                                                                                                                                          {{ $t('customReport.designerVersionRestore') }}</a-button>
                                                                                                                                                                                                                                        </a-popconfirm>
                                                                                                                                                                                                                                      </template>
                                                                                                                                                                                                                                    </a-table>
                                                                                                                                                                                                                                  </a-modal>
                                                                                                                                                                                                                                  <a-modal :title="$t('customReport.designerAiPromptTitle')" width="min(720px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" :footer="null" :mask-closable="!aiLoading" v-model="aiPromptVisible">
                                                                                                                                                                                                                                    <a-alert class="ai-prompt-tip" type="info" show-icon="" :message="$t('customReport.designerAiPromptTip')">
                                                                                                                                                                                                                                    </a-alert>
                                                                                                                                                                                                                                    <a-textarea :rows="4" :disabled="aiLoading" :placeholder="$t('customReport.designerAiPromptPlaceholder')" v-model="aiPrompt" @pressEnter="onAiPromptEnter" @paste.native="onAiPaste">
                                                                                                                                                                                                                                    </a-textarea>
                                                                                                                                                                                                                                    <template v-if="aiPendingImages.length">
                                                                                                                                                                                                                                      <div class="ai-pending-images">
                                                                                                                                                                                                                                        <template v-for="item in aiPendingImages">
                                                                                                                                                                                                                                          <div class="ai-pending-image" :title="item.name" :key="item.id">
                                                                                                                                                                                                                                            <img :src="item.dataUrl" :alt="item.name"/>
                                                                                                                                                                                                                                            <a-icon class="ai-pending-image-remove" type="close" @click="removeAiImage(item.id)">
                                                                                                                                                                                                                                            </a-icon>
                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                        </template>
                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                    </template>
                                                                                                                                                                                                                                    <div class="ai-context-row">
                                                                                                                                                                                                                                      <span class="ai-context-label">
                                                                                                                                                                                                                                        {{ $t('customReport.designerAiContext') }}</span>
                                                                                                                                                                                                                                        <span class="ai-context-value">
                                                                                                                                                                                                                                          {{ aiContextText }}</span>
                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                        <div class="ai-actions">
                                                                                                                                                                                                                                          <a-tooltip :title="'上传参考图片（最多 '+maxImages+' 张，单张 ≤ 4MB）'">
                                                                                                                                                                                                                                            <a-button icon="picture" :disabled="aiLoading||aiPendingImages.length>=maxImages" @click="aiPickImage">
                                                                                                                                                                                                                                              上传图片</a-button>
                                                                                                                                                                                                                                            </a-tooltip>
                                                                                                                                                                                                                                            <a-button type="primary" icon="thunderbolt" :loading="aiLoading" @click="generateAiReport">
                                                                                                                                                                                                                                              {{ $t('customReport.designerAiGenerate') }}</a-button>
                                                                                                                                                                                                                                              <a-button :disabled="aiLoading" @click="(event) => { aiPromptVisible=false; }">
                                                                                                                                                                                                                                                {{ $t('customReport.designerCancel') }}</a-button>
                                                                                                                                                                                                                                                <template v-if="aiApplied">
                                                                                                                                                                                                                                                  <span class="ai-applied">
                                                                                                                                                                                                                                                    {{ aiApplied }}</span>
                                                                                                                                                                                                                                                  </template>
                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                <template v-if="aiError">
                                                                                                                                                                                                                                                  <a-alert class="ai-error" type="error" show-icon="" :message="aiError">
                                                                                                                                                                                                                                                  </a-alert>
                                                                                                                                                                                                                                                </template>
                                                                                                                                                                                                                                                <input class="hidden-file-input" type="file" accept="image/png,image/jpeg,image/gif,image/webp" multiple="" ref="aiImageInput" @change="onAiImagePicked"/>
                                                                                                                                                                                                                                                <template v-if="aiPlan">
                                                                                                                                                                                                                                                  <a-divider class="ai-divider" orientation="left">
                                                                                                                                                                                                                                                    {{ $t('customReport.designerAiResult') }}</a-divider>
                                                                                                                                                                                                                                                    <div class="ai-plan-summary">
                                                                                                                                                                                                                                                      <div class="ai-plan-title">
                                                                                                                                                                                                                                                        <strong>
                                                                                                                                                                                                                                                          {{ aiPlan.reportName||$t('customReport.designerAiUntitled') }}
                                                                                                                                                                                                                                                        </strong>
                                                                                                                                                                                                                                                        <template v-if="aiPlanLayoutText">
                                                                                                                                                                                                                                                          <span class="ai-plan-layout">
                                                                                                                                                                                                                                                            {{ aiPlanLayoutText }}</span>
                                                                                                                                                                                                                                                          </template>
                                                                                                                                                                                                                                                          <template v-if="aiPlan.description">
                                                                                                                                                                                                                                                            <span class="ai-plan-desc">
                                                                                                                                                                                                                                                              {{ aiPlan.description }}</span>
                                                                                                                                                                                                                                                            </template>
                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                          <div class="ai-plan-stats">
                                                                                                                                                                                                                                                            {{ $t('customReport.designerAiStats',{cells:aiPlanCellCount,charts:aiPlanChartCount,rules:aiPlanRuleCount,params:aiPlanParamCount}) }}
                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                        <pre class="ai-plan-json">
                                                                                                                                                                                                                                                          {{ aiPlanJson }}</pre>
                                                                                                                                                                                                                                                          <template v-if="aiPlan.notes">
                                                                                                                                                                                                                                                            <div class="ai-plan-notes">
                                                                                                                                                                                                                                                              {{ aiPlan.notes }}</div>
                                                                                                                                                                                                                                                            </template>
                                                                                                                                                                                                                                                            <a-button class="ai-apply-button" type="primary" icon="check" @click="applyAiReport">
                                                                                                                                                                                                                                                              {{ $t('customReport.designerAiApply') }}</a-button>
                                                                                                                                                                                                                                                              <p class="ai-apply-hint">
                                                                                                                                                                                                                                                                {{ $t('customReport.designerAiApplyHint') }}</p>
                                                                                                                                                                                                                                                              </template>
                                                                                                                                                                                                                                                            </a-modal>
                                                                                                                                                                                                                                                          </div>
</template>

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import ReportQueryControlsComponent from "@/components/report/ReportQueryControls.vue";
import CustomReportExternalControlsComponent from "@/components/report/CustomReportExternalControls.vue";
import CustomReportDataSourceManagerComponent from "@/components/report/CustomReportDataSourceManager.vue";
import IndexComponent from "@/views/reporting/Reporting.vue";
import moment from "moment";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as chartRangeOptions from "@/utils/modules/ChartRangeOptions";
import * as historyDataSeries from "@/utils/modules/HistoryDataSeries";
import * as reportExcelExporter from "@/utils/modules/ReportExcelExporter";
import * as reportTemplateWorkbook from "@/utils/modules/ReportTemplateWorkbook";
import * as reportBindingUtils from "@/utils/modules/ReportBindingUtils";
import * as bindingExpressionResolver from "@/utils/modules/BindingExpressionResolver";
import * as aiApi from "@/api/services/AiApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
const computedValue = moment;
var handleAction = function () {
    return {
      range: "last24h",
      periodType: "day",
      periodDate: computedValue.a().format("YYYY-MM-DD"),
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
  itemList = [{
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
    ReportQueryControls: ReportQueryControlsComponent,
    CustomReportExternalControls: CustomReportExternalControlsComponent,
    CustomReportDataSourceManager: CustomReportDataSourceManagerComponent,
    CustomReportRuntimePanel: IndexComponent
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
      formulaDraft: itemList[0].items[0].syntax,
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
        periodDate: computedValue.a().format("YYYY-MM-DD"),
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
      var selectedValue = Array.isArray(this.fields) ? this.fields : [];
      if (!selectedValue.length) return this.$t("customReport.designerAiContextEmpty");
      var joinedText = selectedValue.slice(0, 6).map(function (entryItem) {
          return entryItem.label || entryItem.name;
        }).join("、"),
        selectedValueSecondary = selectedValue.length > 6 ? this.$t("customReport.designerAiContextMore", {
          count: selectedValue.length - 6
        }) : "";
      return this.$t("customReport.designerAiContextValue", {
        count: selectedValue.length,
        fields: joinedText + selectedValueSecondary
      });
    },
    aiPlanCellCount: function () {
      if (!this.aiPlan) return 0;
      if (Array.isArray(this.aiPlan.cells)) return this.aiPlan.cells.length;
      if ("rows" === this.aiPlan.layout) return (this.aiPlan.columns || []).length;
      if ("panel" === this.aiPlan.layout) return (this.aiPlan.cards || []).length;
      if ("matrix" === this.aiPlan.layout) {
        var normalizeReportBindingLayoutValue = reportBindingUtils.normalizeReportBindingLayout(this.aiPlan);
        return (normalizeReportBindingLayoutValue.rowFields || []).length + (normalizeReportBindingLayoutValue.buckets || []).length;
      }
      return 0;
    },
    aiPlanLayoutText: function () {
      var selectedValueTertiary = this.aiPlan && this.aiPlan.layout;
      if (!selectedValueTertiary) return "";
      var normalizedText = String(this.$i18n && this.$i18n.locale || "CN").toUpperCase(),
        computedValueSecondary = normalizedText.indexOf("CN") === 0,
        selectedValueQuaternary = normalizedText.indexOf("TW") >= 0 || normalizedText.indexOf("HANT") >= 0;
      return {
        rows: selectedValueQuaternary ? "時間縱向明細" : computedValueSecondary ? "时间纵向明细" : "Row detail",
        matrix: selectedValueQuaternary ? "橫向時間矩陣" : computedValueSecondary ? "横向时间矩阵" : "Time matrix",
        panel: selectedValueQuaternary ? "單值看板" : computedValueSecondary ? "单值看板" : "Value panel"
      }[selectedValueTertiary] || selectedValueTertiary;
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
      } catch (localValue) {
        return "";
      }
    },
    formulaCatalogGroups: function () {
      var itemRecord = {
        "统计聚合": this.$t("customReport.designerFormulaGroupStat"),
        "逻辑判断": this.$t("customReport.formulaGroupLogic"),
        "文本处理": this.$t("customReport.formulaGroupText"),
        "日期时间": this.$t("customReport.formulaGroupDateTime"),
        "数学计算": this.$t("customReport.formulaGroupMath"),
        "查找引用": this.$t("customReport.formulaGroupLookup"),
        "点位取值": this.$t("customReport.formulaGroupTagValue"),
        "其他": this.$t("customReport.formulaGroupOther")
      };
      return itemList.map(function (entryItemSecondary) {
        return extendsHelper(extendsHelper({}, entryItemSecondary), {}, {
          group: itemRecord[entryItemSecondary.group] || entryItemSecondary.group
        });
      });
    },
    catalogTextMap: function () {
      var resultRecord = {};
      return itemList.forEach(function (entryItemTertiary) {
        return entryItemTertiary.items.forEach(function (entryItemQuaternary) {
          resultRecord[entryItemQuaternary.syntax] = "".concat(entryItemQuaternary.name, " ").concat(entryItemQuaternary.desc, " ").concat(entryItemQuaternary.syntax).toLowerCase();
        });
      }), resultRecord;
    },
    selectedFormulaDoc: function () {
      for (var componentInstance = this, numericValue = 0, currentValueSecondary = itemList; numericValue < currentValueSecondary.length; numericValue++) {
        var numericValueValue = currentValueSecondary[numericValue],
          findValue = numericValueValue.items.find(function (entryItemQuinary) {
            return entryItemQuinary.syntax === componentInstance.formulaDraft;
          });
        if (findValue) return extendsHelper(extendsHelper({}, findValue), {}, {
          group: this.translateFormulaGroup(numericValueValue.group),
          desc: this.translateFormulaDesc(findValue.name, findValue.desc)
        });
      }
      return null;
    },
    selectedFormulaSyntax: function () {
      return this.selectedFormulaDoc ? this.adaptFormulaRows(this.selectedFormulaDoc.syntax) : "";
    },
    filteredFields: function () {
      var normalizedTextSecondary = this.fieldSearch.trim().toLowerCase();
      return normalizedTextSecondary ? this.fields.filter(function (entryItemSenary) {
        return "".concat(entryItemSenary.label || "", " ").concat(entryItemSenary.name || "").toLowerCase().includes(normalizedTextSecondary);
      }) : this.fields;
    },
    numericFields: function () {
      return this.fields.filter(function (entryItemSeptenary) {
        return ["number", "numeric", "integer", "float"].includes(String(entryItemSeptenary.type).toLowerCase());
      });
    },
    datasetLabel: function () {
      var componentInstanceSecondary = this,
        findValueSecondary = this.datasets.find(function (entryItemOctonary) {
          return entryItemOctonary.name === componentInstanceSecondary.dataset;
        });
      return findValueSecondary ? findValueSecondary.label || findValueSecondary.name : this.dataset;
    },
    isExternalDataset: function () {
      return String(this.dataset || "").startsWith("external:");
    },
    periodLabel: function () {
      var shiftRecord = {
        shift: this.$t("customReport.periodShift"),
        day: this.$t("customReport.periodDay"),
        week: this.$t("customReport.periodWeek"),
        month: this.$t("customReport.periodMonth"),
        quarter: this.$t("customReport.periodQuarter"),
        year: this.$t("customReport.periodYear"),
        custom: this.$t("customReport.periodCustom")
      };
      return "realtime" === this.dataset ? this.$t("customReport.periodRealtime") : shiftRecord[this.datasetOptions.periodType] || this.$t("customReport.periodLast24h");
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
        var parsedData = JSON.parse(window.localStorage.getItem("customReportDesignerPanels") || "{}");
        Number.isFinite(parsedData.leftPanelWidth) && (this.leftPanelWidth = Math.min(Math.max(parsedData.leftPanelWidth, 176), 420));
        Number.isFinite(parsedData.rightPanelWidth) && (this.rightPanelWidth = Math.min(Math.max(parsedData.rightPanelWidth, 260), 500));
        this.leftPanelCollapsed = Boolean(parsedData.leftPanelCollapsed);
        this.rightPanelCollapsed = Boolean(parsedData.rightPanelCollapsed);
      } catch (currentValueTertiary) {}
    },
    translateFormulaGroup: function (itemValue) {
      return {
        "统计聚合": this.$t("customReport.designerFormulaGroupStat"),
        "逻辑判断": this.$t("customReport.formulaGroupLogic"),
        "文本处理": this.$t("customReport.formulaGroupText"),
        "日期时间": this.$t("customReport.formulaGroupDateTime"),
        "数学计算": this.$t("customReport.formulaGroupMath"),
        "查找引用": this.$t("customReport.formulaGroupLookup"),
        "点位取值": this.$t("customReport.formulaGroupTagValue"),
        "其他": this.$t("customReport.formulaGroupOther")
      }[itemValue] || itemValue;
    },
    translateFormulaDesc: function (currentValue, fieldValue) {
      var value3Value = {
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
      }[currentValue];
      return value3Value && (value3Value[this.$i18n && this.$i18n.locale ? this.$i18n.locale : "CN"] || value3Value.CN) || fieldValue;
    },
    savePanelLayout: function () {
      try {
        window.localStorage.setItem("customReportDesignerPanels", JSON.stringify({
          leftPanelWidth: this.leftPanelWidth,
          rightPanelWidth: this.rightPanelWidth,
          leftPanelCollapsed: this.leftPanelCollapsed,
          rightPanelCollapsed: this.rightPanelCollapsed
        }));
      } catch (currentValueQuaternary) {}
    },
    refreshEditorLayout: function () {
      this.$nextTick(function () {
        window.requestAnimationFrame(function () {
          return window.dispatchEvent(new Event("resize"));
        });
      });
    },
    togglePanel: function (entryValue) {
      "left" === entryValue ? this.leftPanelCollapsed = !this.leftPanelCollapsed : this.rightPanelCollapsed = !this.rightPanelCollapsed;
      this.savePanelLayout();
      this.refreshEditorLayout();
    },
    startPanelResize: function (dataValue, event) {
      event.button === 0 && this.$refs.designerBody && (event.preventDefault(), this.resizingPanel = dataValue, document.body.classList.add("report-panel-resizing"), document.addEventListener("mousemove", this.resizePanel), document.addEventListener("mouseup", this.stopPanelResize));
    },
    resizePanel: function (eventInfo) {
      var designerBodyValue = this.$refs.designerBody;
      if (designerBodyValue && this.resizingPanel) {
        var widthValue = designerBodyValue.getBoundingClientRect().width,
          combinedText = 360 + ("left" === this.resizingPanel ? this.rightPanelCollapsed ? 0 : this.rightPanelWidth : this.leftPanelCollapsed ? 0 : this.leftPanelWidth);
        "left" === this.resizingPanel ? this.leftPanelWidth = Math.min(Math.max(eventInfo.clientX - designerBodyValue.getBoundingClientRect().left, 176), Math.min(420, widthValue - combinedText)) : this.rightPanelWidth = Math.min(Math.max(designerBodyValue.getBoundingClientRect().right - eventInfo.clientX, 260), Math.min(500, widthValue - combinedText));
        this.refreshEditorLayout();
      }
    },
    stopPanelResize: function () {
      this.resizingPanel && (this.resizingPanel = "", document.body.classList.remove("report-panel-resizing"), document.removeEventListener("mousemove", this.resizePanel), document.removeEventListener("mouseup", this.stopPanelResize), this.savePanelLayout(), this.refreshEditorLayout());
    },
    handleDesignerMenu: function (recordItemSecondary) {
      var componentInstanceTertiary = this,
        requestRecord = {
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
            componentInstanceTertiary.showDataSourcePanel = true;
          },
          preview: this.preview,
          publish: this.publish,
          sources: function () {
            return componentInstanceTertiary.$refs.dataSourceManager.open();
          },
          versions: this.openVersions,
          runtime: function () {
            return componentInstanceTertiary.$refs.runtimePanel.open(componentInstanceTertiary.report.uuid, componentInstanceTertiary.report.name);
          }
        };
      requestRecord[recordItemSecondary.key] && requestRecord[recordItemSecondary.key]();
    },
    initializeDesigner: function () {
      var componentInstanceQuaternary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var currentValueQuinary;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return currentValueQuinary = ++componentInstanceQuaternary.initializeGeneration, prevValue.prev = 1, componentInstanceQuaternary.clearRefreshTimer(), componentInstanceQuaternary.editor && componentInstanceQuaternary.editor.destroy(), componentInstanceQuaternary.editor = null, componentInstanceQuaternary.editorReady = false, componentInstanceQuaternary.invalidatePreview(), prevValue.next = 9, componentInstanceQuaternary.load(currentValueQuinary);
            case 9:
              if (currentValueQuinary === componentInstanceQuaternary.initializeGeneration) {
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
              if (currentValueQuinary === componentInstanceQuaternary.initializeGeneration) {
                prevValue.next = 19;
                break;
              }
              return prevValue.abrupt("return");
            case 19:
              return prevValue.next = 21, componentInstanceQuaternary.loadFields();
            case 21:
              if (currentValueQuinary === componentInstanceQuaternary.initializeGeneration) {
                prevValue.next = 23;
                break;
              }
              return prevValue.abrupt("return");
            case 23:
              return prevValue.next = 25, componentInstanceQuaternary.loadPreviewRows();
            case 25:
              if (currentValueQuinary === componentInstanceQuaternary.initializeGeneration) {
                prevValue.next = 27;
                break;
              }
              return prevValue.abrupt("return");
            case 27:
              return prevValue.next = 29, componentInstanceQuaternary.$nextTick();
            case 29:
              return prevValue.next = 31, componentInstanceQuaternary.mountEditor(currentValueQuinary);
            case 31:
              currentValueQuinary === componentInstanceQuaternary.initializeGeneration && componentInstanceQuaternary.scheduleRefresh();
              prevValue.next = 37;
              break;
            case 34:
              prevValue.prev = 34;
              prevValue.t0 = prevValue.catch(1);
              currentValueQuinary === componentInstanceQuaternary.initializeGeneration && componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("customReport.designerLoadReportFailed"));
            case 37:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 34]]);
      }))();
    },
    load: function () {
      var currentValueSenary = arguments,
        componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
        var currentValueSeptenary, currentValueOctonary, currentValueNonary, currentValueDenary;
        return regeneratorRuntime.a().wrap(function (iteratorState) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              return currentValueSeptenary = currentValueSenary.length > 0 && void 0 !== currentValueSenary[0] ? currentValueSenary[0] : componentInstanceQuinary.initializeGeneration, iteratorState.next = 3, customReportApi.customReportTemplateSecondary(componentInstanceQuinary.$route.params.uuid);
            case 3:
              if (currentValueOctonary = iteratorState.sent, currentValueSeptenary === componentInstanceQuinary.initializeGeneration) {
                iteratorState.next = 6;
                break;
              }
              return iteratorState.abrupt("return");
            case 6:
              if ((currentValueNonary = currentValueOctonary && currentValueOctonary.data) && Number(currentValueNonary.code) === 0 && currentValueNonary.data) {
                iteratorState.next = 9;
                break;
              }
              throw new Error(currentValueNonary && (currentValueNonary.error || currentValueNonary.msg) || "报表不存在或无权访问");
            case 9:
              componentInstanceQuinary.report = currentValueNonary.data;
              iteratorState.prev = 10;
              componentInstanceQuinary.schema = reportTemplateWorkbook.normalizeReportTemplate("string" == typeof componentInstanceQuinary.report.schema ? JSON.parse(componentInstanceQuinary.report.schema) : componentInstanceQuinary.report.schema || {});
              iteratorState.next = 17;
              break;
            case 14:
              throw iteratorState.prev = 14, iteratorState.t0 = iteratorState.catch(10), new Error("报表模板损坏，请从有效版本恢复");
            case 17:
              componentInstanceQuinary.dataset = componentInstanceQuinary.schema.dataset || "history";
              componentInstanceQuinary.schemeParameterValues = {};
              componentInstanceQuinary.datasetOptions = extendsHelper(extendsHelper({}, handleAction()), componentInstanceQuinary.schema.datasetOptions || {});
              componentInstanceQuinary.datasetOptions.deviceUuids = componentInstanceQuinary.datasetOptions.deviceUuids || componentInstanceQuinary.datasetOptions.deviceUuidsText || [];
              componentInstanceQuinary.datasetOptions.dataUuids = componentInstanceQuinary.datasetOptions.dataUuids || componentInstanceQuinary.datasetOptions.dataUuidsText || [];
              delete componentInstanceQuinary.datasetOptions.deviceUuidsText;
              delete componentInstanceQuinary.datasetOptions.dataUuidsText;
              componentInstanceQuinary.datasetOptions.limit = Number(componentInstanceQuinary.datasetOptions.limit) || 200;
              componentInstanceQuinary.runtimeOptions = extendsHelper({
                autoRefresh: false,
                refreshSeconds: 10
              }, componentInstanceQuinary.schema.runtime || {});
              componentInstanceQuinary.runtimeOptions.refreshSeconds = Math.min(Math.max(Number(componentInstanceQuinary.runtimeOptions.refreshSeconds) || 10, 1), 3600);
              componentInstanceQuinary.images = Array.isArray(componentInstanceQuinary.schema.images) ? componentInstanceQuinary.schema.images.map(function (entryItemNonary) {
                return extendsHelper({}, entryItemNonary);
              }) : [];
              componentInstanceQuinary.printOptions = extendsHelper(extendsHelper({}, {
                paperSize: "A4",
                orientation: "landscape",
                repeatHeader: true,
                rowsPerPage: 0,
                headerText: "",
                footerText: ""
              }), componentInstanceQuinary.schema.print || {});
              componentInstanceQuinary.printOptions.rowsPerPage = Number(componentInstanceQuinary.printOptions.rowsPerPage) || 0;
              componentInstanceQuinary.charts = Array.isArray(componentInstanceQuinary.schema.charts) ? componentInstanceQuinary.schema.charts.map(function (entryItemDenary) {
                return extendsHelper({}, entryItemDenary);
              }) : [];
              componentInstanceQuinary.selectedChartId = "";
              componentInstanceQuinary.chartDraft = {
                type: "line",
                title: "趋势图",
                categoryField: "recordTime",
                valueFields: [],
                showLabels: false
              };
              (currentValueDenary = Array.isArray(componentInstanceQuinary.schema.charts) ? componentInstanceQuinary.schema.charts[0] : null) && (componentInstanceQuinary.chartDraft = extendsHelper(extendsHelper({}, componentInstanceQuinary.chartDraft), {}, {
                type: currentValueDenary.type || componentInstanceQuinary.chartDraft.type,
                title: currentValueDenary.title || componentInstanceQuinary.chartDraft.title,
                categoryField: currentValueDenary.categoryField || componentInstanceQuinary.chartDraft.categoryField,
                valueFields: Array.isArray(currentValueDenary.valueFields) ? currentValueDenary.valueFields.slice() : [],
                showLabels: Boolean(currentValueDenary.showLabels)
              }), componentInstanceQuinary.selectedChartId = currentValueDenary.id || "");
              componentInstanceQuinary.parameters = componentInstanceQuinary.normaliseParameters(componentInstanceQuinary.schema.parameters);
              componentInstanceQuinary.conditionRules = componentInstanceQuinary.normaliseConditionRules(componentInstanceQuinary.schema.conditionalRules);
            case 37:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[10, 14]]);
      }))();
    },
    normaliseParameters: function (filterValue) {
      return Array.isArray(filterValue) ? filterValue.filter(function (entryItemAuxiliary) {
        return entryItemAuxiliary && entryItemAuxiliary.name;
      }).map(function (entryItemAlternate, itemIndex) {
        return {
          name: String(entryItemAlternate.name),
          label: entryItemAlternate.label || entryItemAlternate.name,
          type: entryItemAlternate.type || "text",
          required: Boolean(entryItemAlternate.required),
          defaultValue: void 0 !== entryItemAlternate.defaultValue ? entryItemAlternate.defaultValue : void 0 !== entryItemAlternate.default ? entryItemAlternate.default : "",
          optionsText: Array.isArray(entryItemAlternate.options) ? entryItemAlternate.options.join(",") : "",
          _key: "".concat(entryItemAlternate.name, "-").concat(itemIndex, "-").concat(Date.now())
        };
      }) : [];
    },
    serialiseParameters: function () {
      var valueSet = new Set();
      return this.parameters.map(function (entryItemBackup) {
        var normalizedTextTertiary = String(entryItemBackup.name || "").trim();
        if (!/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(normalizedTextTertiary)) throw new Error("参数名无效：".concat(normalizedTextTertiary || "空名称"));
        if (valueSet.has(normalizedTextTertiary)) throw new Error("参数名重复：".concat(normalizedTextTertiary));
        valueSet.add(normalizedTextTertiary);
        var entityRecord = {
          name: normalizedTextTertiary,
          label: String(entryItemBackup.label || normalizedTextTertiary).trim(),
          type: entryItemBackup.type || "text",
          required: Boolean(entryItemBackup.required),
          defaultValue: entryItemBackup.defaultValue
        };
        return "select" !== entityRecord.type && "multiSelect" !== entityRecord.type || (entityRecord.options = String(entryItemBackup.optionsText || "").split(/[，,\n]/).map(function (entryItemCached) {
          return entryItemCached.trim();
        }).filter(Boolean)), entityRecord;
      });
    },
    normaliseConditionRules: function (optionValue) {
      return (Array.isArray(optionValue) ? optionValue : []).map(function (entryItemCandidate, itemIndexSecondary) {
        return {
          field: String(entryItemCandidate.field || ""),
          operator: entryItemCandidate.operator || "eq",
          value: void 0 === entryItemCandidate.value || null === entryItemCandidate.value ? "" : String(entryItemCandidate.value),
          style: {
            color: entryItemCandidate.style && entryItemCandidate.style.color || "#cf1322",
            background: entryItemCandidate.style && entryItemCandidate.style.background || "#fff1f0",
            bold: Boolean(entryItemCandidate.style && entryItemCandidate.style.bold),
            italic: Boolean(entryItemCandidate.style && entryItemCandidate.style.italic)
          },
          hideRow: Boolean(entryItemCandidate.hideRow),
          stopIfTrue: Boolean(entryItemCandidate.stopIfTrue),
          _key: entryItemCandidate._key || "condition-".concat(itemIndexSecondary, "-").concat(Date.now())
        };
      });
    },
    serialiseConditionRules: function () {
      return this.conditionRules.map(function (entryItemCaptured, itemIndexTertiary) {
        if (!entryItemCaptured.field) throw new Error("第 ".concat(itemIndexTertiary + 1, " 条条件格式请选择字段"));
        return {
          field: entryItemCaptured.field,
          operator: entryItemCaptured.operator || "eq",
          value: entryItemCaptured.value,
          style: extendsHelper({}, entryItemCaptured.style),
          hideRow: Boolean(entryItemCaptured.hideRow),
          stopIfTrue: Boolean(entryItemCaptured.stopIfTrue)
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
    removeConditionRule: function (inputValue) {
      this.conditionRules.splice(inputValue, 1);
    },
    addParameter: function () {
      var combinedTextSecondary = this.parameters.length + 1;
      this.parameters.push({
        name: "parameter".concat(combinedTextSecondary),
        label: "参数".concat(combinedTextSecondary),
        type: "text",
        required: false,
        defaultValue: "",
        optionsText: "",
        _key: "parameter-".concat(Date.now(), "-").concat(combinedTextSecondary)
      });
    },
    removeParameter: function (resultValue) {
      this.parameters.splice(resultValue, 1);
    },
    openAiPrompt: function () {
      this.aiError = "";
      this.aiApplied = "";
      this.aiPendingImages = [];
      this.aiPromptVisible = true;
    },
    onAiPromptEnter: function (eventPayload) {
      eventPayload && eventPayload.shiftKey || (eventPayload && eventPayload.preventDefault(), this.generateAiReport());
    },
    onAiPaste: function (eventData) {
      var componentInstanceSenary = this,
        clipboardDataValue = eventData.clipboardData,
        selectedValueQuinary = clipboardDataValue && clipboardDataValue.items;
      if (selectedValueQuinary && selectedValueQuinary.length) {
        for (var itemListSecondary = [], numericValueSecondary = 0; numericValueSecondary < selectedValueQuinary.length; numericValueSecondary++) {
          var numericValue2Value = selectedValueQuinary[numericValueSecondary];
          if ("file" === numericValue2Value.kind && String(numericValue2Value.type || "").indexOf("image/") === 0) {
            var getAsFileValue = numericValue2Value.getAsFile();
            getAsFileValue && itemListSecondary.push(getAsFileValue);
          }
        }
        itemListSecondary.length && (eventData.preventDefault(), itemListSecondary.forEach(function (entryItemCombined) {
          return componentInstanceSenary.addAiImageFile(entryItemCombined);
        }));
      }
    },
    aiPickImage: function () {
      this.aiPendingImages.length >= this.maxImages ? this.$message.warning("最多附带 " + this.maxImages + " 张图片") : this.$refs.aiImageInput && this.$refs.aiImageInput.click();
    },
    onAiImagePicked: function (eventObject) {
      var componentInstanceSeptenary = this;
      (eventObject && eventObject.target && eventObject.target.files ? Array.from(eventObject.target.files) : []).forEach(function (entryItemCompact) {
        return componentInstanceSeptenary.addAiImageFile(entryItemCompact);
      });
      eventObject && eventObject.target && (eventObject.target.value = "");
    },
    addAiImageFile: function (recordData) {
      var componentInstanceOctonary = this;
      if (recordData) {
        if (this.aiPendingImages.length >= this.maxImages) this.$message.warning("最多附带 " + this.maxImages + " 张图片");else {
          if (-1 !== ["image/png", "image/jpeg", "image/gif", "image/webp"].indexOf(recordData.type)) {
            if (recordData.size > this.maxImageBytes) this.$message.warning("单张图片不能超过 4MB，请压缩后重试");else {
              var fileReaderInstance = new FileReader();
              fileReaderInstance.onload = function () {
                componentInstanceOctonary.aiPendingImages.length >= componentInstanceOctonary.maxImages ? componentInstanceOctonary.$message.warning("最多附带 " + componentInstanceOctonary.maxImages + " 张图片") : componentInstanceOctonary.aiPendingImages.push({
                  id: "ai-img-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
                  name: recordData.name || "image",
                  dataUrl: fileReaderInstance.result
                });
              };
              fileReaderInstance.onerror = function () {
                return componentInstanceOctonary.$message.error("图片读取失败，请重试");
              };
              fileReaderInstance.readAsDataURL(recordData);
            }
          } else this.$message.warning("只支持 PNG / JPG / GIF / WebP 图片");
        }
      }
    },
    removeAiImage: function (cellValue) {
      this.aiPendingImages = this.aiPendingImages.filter(function (entryItemComputed) {
        return entryItemComputed.id !== cellValue;
      });
    },
    buildAiContext: function () {
      var derivedList = (this.fields || []).map(function (entryItemContextual) {
          return {
            name: entryItemContextual.name,
            label: entryItemContextual.label || entryItemContextual.name,
            type: entryItemContextual.type || ""
          };
        }),
        derivedListSecondary = (this.parameters || []).map(function (entryItemCurrent) {
          return entryItemCurrent.name;
        }).filter(Boolean),
        itemListTertiary = ["数据集：".concat(this.dataset || "history"), "明细起始行：第 ".concat(this.detailRowNumber, " 行"), "字段数量：".concat(derivedList.length), "已有参数：".concat(derivedListSecondary.length ? derivedListSecondary.join("、") : "无"), "已有图表：".concat((this.charts || []).length, " 个"), "已有条件格式：".concat((this.conditionRules || []).length, " 条")];
      return {
        reportName: this.report && this.report.name ? this.report.name : "",
        detailStartRow: this.detailRowNumber,
        fields: derivedList,
        currentSummary: itemListTertiary.join("；")
      };
    },
    generateAiReport: function () {
      var componentInstanceNonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary() {
        var currentValueAuxiliary, currentValueAlternate, currentValueBackup, currentValueCached, currentValueCandidate, currentValueCaptured;
        return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              if (currentValueAuxiliary = (componentInstanceNonary.aiPrompt || "").trim(), componentInstanceNonary.aiError = "", componentInstanceNonary.aiApplied = "", currentValueAuxiliary) {
                iteratorStateSecondary.next = 6;
                break;
              }
              return componentInstanceNonary.aiError = componentInstanceNonary.$t("customReport.designerAiEmptyPrompt"), iteratorStateSecondary.abrupt("return");
            case 6:
              return componentInstanceNonary.aiLoading = true, componentInstanceNonary.aiPlan = null, currentValueAlternate = componentInstanceNonary.aiPendingImages.map(function (entryItemDerived) {
                return entryItemDerived.dataUrl;
              }), iteratorStateSecondary.prev = 9, iteratorStateSecondary.next = 12, aiApi.aiReportGenerate({
                prompt: currentValueAuxiliary,
                context: componentInstanceNonary.buildAiContext(),
                images: currentValueAlternate
              });
            case 12:
              if (currentValueBackup = iteratorStateSecondary.sent, !(currentValueCached = currentValueBackup && currentValueBackup.data ? currentValueBackup.data : currentValueBackup) || void 0 === currentValueCached.code || Number(currentValueCached.code) === 0) {
                iteratorStateSecondary.next = 17;
                break;
              }
              return componentInstanceNonary.aiError = componentInstanceNonary.$t("customReport.designerAiFail") + (currentValueCached.msg || ""), iteratorStateSecondary.abrupt("return");
            case 17:
              if (currentValueCandidate = currentValueCached && "string" == typeof currentValueCached.result ? currentValueCached.result : JSON.stringify(currentValueCached && currentValueCached.result || {}), currentValueCaptured = componentInstanceNonary.parseAiPlan(currentValueCandidate)) {
                iteratorStateSecondary.next = 22;
                break;
              }
              return componentInstanceNonary.aiError = componentInstanceNonary.$t("customReport.designerAiParseFail"), iteratorStateSecondary.abrupt("return");
            case 22:
              componentInstanceNonary.aiPlan = currentValueCaptured;
              componentInstanceNonary.aiPendingImages = [];
              iteratorStateSecondary.next = 29;
              break;
            case 26:
              iteratorStateSecondary.prev = 26;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(9);
              componentInstanceNonary.aiError = componentInstanceNonary.$t("customReport.designerAiFail") + (iteratorStateSecondary.t0 && iteratorStateSecondary.t0.message ? iteratorStateSecondary.t0.message : iteratorStateSecondary.t0);
            case 29:
              return iteratorStateSecondary.prev = 29, componentInstanceNonary.aiLoading = false, iteratorStateSecondary.finish(29);
            case 32:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[9, 26, 29, 32]]);
      }))();
    },
    parseAiPlan: function (rowValue) {
      if (!rowValue) return null;
      var normalizedTextQuaternary = String(rowValue).trim(),
        matchValue = normalizedTextQuaternary.match(/```(?:json)?\s*([\s\S]*?)```/i);
      matchValue && (normalizedTextQuaternary = matchValue[1].trim());
      var indexOfValue = normalizedTextQuaternary.indexOf("{"),
        lastIndexOfValue = normalizedTextQuaternary.lastIndexOf("}");
      if (-1 === indexOfValue || lastIndexOfValue <= indexOfValue) return null;
      try {
        var parsedDataSecondary = JSON.parse(normalizedTextQuaternary.substring(indexOfValue, lastIndexOfValue + 1));
        return parsedDataSecondary && "object" === typeofValue(parsedDataSecondary) ? parsedDataSecondary : null;
      } catch (currentValueCombined) {
        return null;
      }
    },
    applyAiReport: function () {
      var componentInstanceDenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary() {
        var currentValueCompact, currentValueComputed, currentValueContextual, currentValueCurrent, currentValueDerived, currentValueDetailed, currentValueEffective, currentValueExpanded, currentValueExtended, currentValueFallback, currentValueFiltered, currentValueGrouped, currentValueHandled, currentValueIncoming, currentValueIndexed, currentValueJoined, currentValueKeyed, currentValueLinked, currentValueLocal, currentValueMapped, currentValueMerged, currentValueNested, currentValueNormalized, currentValueOrdered, currentValueOutgoing, currentValuePending, currentValuePreferred, currentValuePrepared, currentValuePrimary, currentValueQueued, currentValueReceived, currentValueResolved, currentValueSelected, currentValueShared, currentValueSource;
        return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              if (currentValueCompact = componentInstanceDenary.aiPlan) {
                iteratorStateTertiary.next = 3;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 3:
              if (currentValueCompact.layout || !Array.isArray(currentValueCompact.cells)) {
                iteratorStateTertiary.next = 8;
                break;
              }
              if (!currentValueCompact.cells.some(function (entryItemDetailed) {
                if (!entryItemDetailed || "string" != typeof entryItemDetailed.value) return false;
                var numericValueTertiary = Number((String(entryItemDetailed.cell || "").match(/(\d+)\s*$/) || [])[1] || 0);
                return numericValueTertiary > 0 && numericValueTertiary <= 2 && /^\{\{[\s\S]+\}\}$/.test(entryItemDetailed.value.trim());
              })) {
                iteratorStateTertiary.next = 8;
                break;
              }
              return componentInstanceDenary.aiError = "AI 返回的是旧版逐格格式，表头会被写成变量。请重启后端服务加载新版提示词后重新生成。", iteratorStateTertiary.abrupt("return");
            case 8:
              if ("matrix" === currentValueCompact.layout && Array.isArray(componentInstanceDenary.previewRows) && componentInstanceDenary.previewRows.length && (currentValueComputed = Array.isArray(componentInstanceDenary.fields) ? componentInstanceDenary.fields : [], currentValueContextual = (currentValueComputed.find(function (entryItemEffective) {
                return /time|date/i.test(String(entryItemEffective.type || "")) || /time/i.test(String(entryItemEffective.name || ""));
              }) || {}).name || "recordTime", currentValueCurrent = currentValueCompact.bucketPattern || {}, (currentValueDerived = bindingExpressionResolver.buildBindingHourBuckets(componentInstanceDenary.previewRows, {
                hourField: currentValueContextual,
                keyPrefix: currentValueCurrent.keyPrefix || "h",
                labelPrefix: currentValueCurrent.labelPrefix || "",
                labelSuffix: void 0 === currentValueCurrent.labelSuffix ? "h" : currentValueCurrent.labelSuffix,
                width: currentValueCurrent.width
              })) && (currentValueDetailed = Number(currentValueCurrent.from), currentValueEffective = Number(currentValueCurrent.to), currentValueExpanded = Number.isFinite(currentValueDetailed) && Number.isFinite(currentValueEffective), currentValueExtended = currentValueDerived.from, currentValueFallback = currentValueDerived.to, currentValueExpanded && (currentValueExtended = Math.min(currentValueDetailed, currentValueExtended), currentValueFallback = Math.max(currentValueEffective, currentValueFallback)), currentValueCompact.bucketPattern = {
                from: currentValueExtended,
                to: currentValueFallback,
                keyPrefix: currentValueCurrent.keyPrefix || "h",
                labelPrefix: currentValueCurrent.labelPrefix || "",
                labelSuffix: void 0 === currentValueCurrent.labelSuffix ? "h" : currentValueCurrent.labelSuffix,
                width: currentValueCurrent.width
              }, delete currentValueCompact.buckets)), !Array.isArray(componentInstanceDenary.fields) || !componentInstanceDenary.fields.length) {
                iteratorStateTertiary.next = 20;
                break;
              }
              if (currentValueFiltered = new Set(componentInstanceDenary.fields.map(function (entryItemExpanded) {
                return entryItemExpanded.name;
              })), currentValueGrouped = [], !Array.isArray(currentValueCompact.columns)) {
                iteratorStateTertiary.next = 17;
                break;
              }
              if (currentValueCompact.columns = currentValueCompact.columns.filter(function (entryItemExtended) {
                return !(entryItemExtended && entryItemExtended.key && !currentValueFiltered.has(String(entryItemExtended.key))) || (currentValueGrouped.push(String(entryItemExtended.key)), false);
              }), currentValueCompact.columns.length) {
                iteratorStateTertiary.next = 17;
                break;
              }
              return componentInstanceDenary.aiError = "AI 生成的列全部引用了不存在的字段（".concat(Array.from(new Set(currentValueGrouped)).join("、"), "），已中止应用。请重新生成或先用「获取字段」确认数据集字段。"), iteratorStateTertiary.abrupt("return");
            case 17:
              Array.isArray(currentValueCompact.rowFields) && (currentValueCompact.rowFields = currentValueCompact.rowFields.filter(function (entryItemFallback) {
                return !(entryItemFallback && entryItemFallback.key && !currentValueFiltered.has(String(entryItemFallback.key))) || (currentValueGrouped.push(String(entryItemFallback.key)), false);
              }));
              Array.isArray(currentValueCompact.cards) && (currentValueCompact.cards = currentValueCompact.cards.filter(function (entryItemFiltered) {
                return !(entryItemFiltered && entryItemFiltered.key && !currentValueFiltered.has(String(entryItemFiltered.key)) && !entryItemFiltered.formula) || (currentValueGrouped.push(String(entryItemFiltered.key)), false);
              }));
              currentValueGrouped.length && (currentValueHandled = Array.from(new Set(currentValueGrouped)), componentInstanceDenary.aiError = "已剔除不存在的字段：".concat(currentValueHandled.join("、"), "（这些列不会出现在报表中）"));
            case 20:
              if (!componentInstanceDenary.editor || "number" == typeof componentInstanceDenary.editor.layoutVersion || "function" != typeof componentInstanceDenary.mountEditor) {
                iteratorStateTertiary.next = 33;
                break;
              }
              try {
                "function" == typeof componentInstanceDenary.editor.destroy && componentInstanceDenary.editor.destroy();
              } catch (currentValueStaged) {}
              return componentInstanceDenary.editor = null, componentInstanceDenary.editorReady = false, (currentValueIncoming = componentInstanceDenary.$refs && componentInstanceDenary.$refs.univerContainer) && (currentValueIncoming.innerHTML = ""), iteratorStateTertiary.prev = 26, iteratorStateTertiary.next = 29, componentInstanceDenary.mountEditor();
            case 29:
              iteratorStateTertiary.next = 33;
              break;
            case 31:
              iteratorStateTertiary.prev = 31;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(26);
            case 33:
              if (componentInstanceDenary.editor && "function" == typeof componentInstanceDenary.editor.applyAICells) {
                iteratorStateTertiary.next = 36;
                break;
              }
              return componentInstanceDenary.aiError = componentInstanceDenary.$t("customReport.designerAiNoEditor"), iteratorStateTertiary.abrupt("return");
            case 36:
              if (currentValueIndexed = 0, iteratorStateTertiary.prev = 37, !currentValueCompact.layout) {
                iteratorStateTertiary.next = 47;
                break;
              }
              if ("function" == typeof componentInstanceDenary.editor.applyLayout) {
                iteratorStateTertiary.next = 42;
                break;
              }
              return componentInstanceDenary.aiError = "当前编辑器不支持新版布局渲染，请重新构建前端（npm run build）后重试。", iteratorStateTertiary.abrupt("return");
            case 42:
              currentValueJoined = componentInstanceDenary.editor.applyLayout(currentValueCompact);
              (currentValueIndexed = currentValueJoined && currentValueJoined.cells ? currentValueJoined.cells : 0) ? currentValueJoined && currentValueJoined.error : (currentValueKeyed = currentValueJoined && currentValueJoined.error ? "（".concat(currentValueJoined.error, "）") : "", componentInstanceDenary.aiError = "AI 结构已解析，但未写入任何单元格，请检查返回的列配置后重试。" + currentValueKeyed);
              iteratorStateTertiary.next = 48;
              break;
            case 47:
              "function" == typeof componentInstanceDenary.editor.applyAICells && (currentValueLinked = componentInstanceDenary.editor.applyAICells(currentValueCompact), currentValueIndexed = currentValueLinked && currentValueLinked.cells ? currentValueLinked.cells : 0);
            case 48:
              iteratorStateTertiary.next = 55;
              break;
            case 50:
              iteratorStateTertiary.prev = 50;
              iteratorStateTertiary.t1 = iteratorStateTertiary.catch(37);
              currentValueLocal = iteratorStateTertiary.t1 && iteratorStateTertiary.t1.message ? iteratorStateTertiary.t1.message : String(iteratorStateTertiary.t1);
              componentInstanceDenary.aiError = "AI 结构已生成，但写入表格时出错：".concat(currentValueLocal, "。请按 F12 查看 Console 中 [AI 报表] 的调用栈。");
              currentValueIndexed = 0;
            case 55:
              currentValueCompact.reportName && !String(componentInstanceDenary.report.name || "").trim() && (componentInstanceDenary.report.name = currentValueCompact.reportName);
              currentValueCompact.description && !String(componentInstanceDenary.report.description || "").trim() && (componentInstanceDenary.report.description = currentValueCompact.description);
              currentValueMapped = 0;
              Array.isArray(currentValueCompact.parameters) && currentValueCompact.parameters.forEach(function (entryItemGrouped) {
                if (entryItemGrouped && entryItemGrouped.name) {
                  var normalizedTextQuinary = String(entryItemGrouped.name).trim();
                  /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(normalizedTextQuinary) && ((componentInstanceDenary.parameters || []).some(function (entryItemHandled) {
                    return entryItemHandled.name === normalizedTextQuinary;
                  }) || (componentInstanceDenary.parameters.push({
                    name: normalizedTextQuinary,
                    label: entryItemGrouped.label || normalizedTextQuinary,
                    type: entryItemGrouped.type || "text",
                    required: true === entryItemGrouped.required,
                    defaultValue: void 0 !== entryItemGrouped.defaultValue && null !== entryItemGrouped.defaultValue ? String(entryItemGrouped.defaultValue) : "",
                    optionsText: Array.isArray(entryItemGrouped.options) ? entryItemGrouped.options.join("\n") : "",
                    _key: "parameter-ai-".concat(Date.now(), "-").concat(currentValueMapped)
                  }), currentValueMapped++));
                }
              });
              currentValueMerged = 0;
              Array.isArray(currentValueCompact.conditionalRules) && currentValueCompact.conditionalRules.forEach(function (entryItemIncoming) {
                if (entryItemIncoming && entryItemIncoming.field) {
                  var selectedValueSenary = entryItemIncoming.style && "object" === typeofValue(entryItemIncoming.style) ? entryItemIncoming.style : {};
                  componentInstanceDenary.conditionRules.push({
                    field: String(entryItemIncoming.field),
                    operator: entryItemIncoming.operator || "eq",
                    value: void 0 === entryItemIncoming.value || null === entryItemIncoming.value ? "" : String(entryItemIncoming.value),
                    style: {
                      color: selectedValueSenary.color || "#cf1322",
                      background: selectedValueSenary.background || "#fff1f0",
                      bold: Boolean(selectedValueSenary.bold),
                      italic: Boolean(selectedValueSenary.italic)
                    },
                    hideRow: Boolean(entryItemIncoming.hideRow),
                    stopIfTrue: Boolean(entryItemIncoming.stopIfTrue),
                    _key: "condition-ai-".concat(Date.now(), "-").concat(currentValueMerged)
                  });
                  currentValueMerged++;
                }
              });
              currentValueNested = 0;
              Array.isArray(currentValueCompact.charts) && "function" == typeof componentInstanceDenary.editor.insertChart && (currentValueCompact.charts.forEach(function (entryItemIndexed) {
                if (entryItemIndexed && "object" === typeofValue(entryItemIndexed)) try {
                  componentInstanceDenary.editor.insertChart({
                    type: entryItemIndexed.type || "line",
                    title: entryItemIndexed.title || "",
                    categoryField: entryItemIndexed.categoryField || "recordTime",
                    valueFields: Array.isArray(entryItemIndexed.valueFields) ? entryItemIndexed.valueFields : []
                  });
                  currentValueNested++;
                } catch (currentValueTarget) {}
              }), currentValueNested && "function" == typeof componentInstanceDenary.editor.getCharts && (componentInstanceDenary.charts = componentInstanceDenary.editor.getCharts()));
              currentValueNormalized = false;
              currentValueCompact.datasetOptions && "object" === typeofValue(currentValueCompact.datasetOptions) && (currentValueOrdered = ["day", "week", "month", "quarter", "year", "shift", "custom"], currentValueOutgoing = ["none", "device", "data", "hour", "day"], currentValuePending = ["none", "count", "sum", "avg", "min", "max", "first", "last", "delta"], currentValuePreferred = new Set((componentInstanceDenary.numericFields || []).map(function (entryItemJoined) {
                return entryItemJoined.name;
              })), currentValuePrepared = {}, currentValueCompact.datasetOptions.periodType && -1 !== currentValueOrdered.indexOf(currentValueCompact.datasetOptions.periodType) && (currentValuePrepared.periodType = currentValueCompact.datasetOptions.periodType, currentValueNormalized = true), void 0 !== currentValueCompact.datasetOptions.periodOffset && null !== currentValueCompact.datasetOptions.periodOffset && (currentValuePrimary = Number(currentValueCompact.datasetOptions.periodOffset), Number.isFinite(currentValuePrimary) && (currentValuePrepared.periodOffset = currentValuePrimary, currentValueNormalized = true)), currentValueCompact.datasetOptions.groupBy && -1 !== currentValueOutgoing.indexOf(currentValueCompact.datasetOptions.groupBy) && (currentValuePrepared.groupBy = currentValueCompact.datasetOptions.groupBy, currentValueNormalized = true), currentValueCompact.datasetOptions.aggregate && -1 !== currentValuePending.indexOf(currentValueCompact.datasetOptions.aggregate) && (currentValuePrepared.aggregate = currentValueCompact.datasetOptions.aggregate, currentValueNormalized = true), currentValueCompact.datasetOptions.aggregateField && "string" == typeof currentValueCompact.datasetOptions.aggregateField && currentValuePreferred.has(currentValueCompact.datasetOptions.aggregateField) && (currentValuePrepared.aggregateField = currentValueCompact.datasetOptions.aggregateField, currentValueNormalized = true), void 0 !== currentValueCompact.datasetOptions.limit && null !== currentValueCompact.datasetOptions.limit && (currentValueQueued = Number(currentValueCompact.datasetOptions.limit), Number.isFinite(currentValueQueued) && currentValueQueued >= 1 && currentValueQueued <= 1000 && (currentValuePrepared.limit = currentValueQueued, currentValueNormalized = true)), void 0 !== currentValueCompact.datasetOptions.sampleIntervalSeconds && null !== currentValueCompact.datasetOptions.sampleIntervalSeconds && (currentValueReceived = Number(currentValueCompact.datasetOptions.sampleIntervalSeconds), Number.isFinite(currentValueReceived) && currentValueReceived >= 0 && currentValueReceived <= 86400 && (currentValuePrepared.sampleIntervalSeconds = currentValueReceived, currentValueNormalized = true)), Object.keys(currentValuePrepared).length && (componentInstanceDenary.datasetOptions = Object.assign({}, componentInstanceDenary.datasetOptions, currentValuePrepared)));
              currentValueCompact.printOptions && "object" === typeofValue(currentValueCompact.printOptions) && (currentValueResolved = ["A2", "A3", "A4", "A5", "A6", "Letter"], currentValueSelected = ["portrait", "landscape"], currentValueShared = {}, currentValueCompact.printOptions.paperSize && -1 !== currentValueResolved.indexOf(currentValueCompact.printOptions.paperSize) && (currentValueShared.paperSize = currentValueCompact.printOptions.paperSize), currentValueCompact.printOptions.orientation && -1 !== currentValueSelected.indexOf(currentValueCompact.printOptions.orientation) && (currentValueShared.orientation = currentValueCompact.printOptions.orientation), "boolean" == typeof currentValueCompact.printOptions.repeatHeader && (currentValueShared.repeatHeader = currentValueCompact.printOptions.repeatHeader), void 0 !== currentValueCompact.printOptions.rowsPerPage && null !== currentValueCompact.printOptions.rowsPerPage && (currentValueSource = Number(currentValueCompact.printOptions.rowsPerPage), Number.isFinite(currentValueSource) && currentValueSource >= 0 && currentValueSource <= 10000 && (currentValueShared.rowsPerPage = currentValueSource)), "string" == typeof currentValueCompact.printOptions.headerText && (currentValueShared.headerText = currentValueCompact.printOptions.headerText), "string" == typeof currentValueCompact.printOptions.footerText && (currentValueShared.footerText = currentValueCompact.printOptions.footerText), Object.keys(currentValueShared).length && (componentInstanceDenary.printOptions = Object.assign({}, componentInstanceDenary.printOptions, currentValueShared)));
              currentValueNormalized && "function" == typeof componentInstanceDenary.loadPreviewRows && componentInstanceDenary.$nextTick(function () {
                try {
                  componentInstanceDenary.loadPreviewRows();
                } catch (currentValueTemporary) {}
              });
              componentInstanceDenary.aiApplied = componentInstanceDenary.$t("customReport.designerAiApplied", {
                cells: currentValueIndexed,
                charts: currentValueNested,
                params: currentValueMapped,
                rules: currentValueMerged
              });
              componentInstanceDenary.$message.success(componentInstanceDenary.aiApplied);
            case 69:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuaternary, null, [[26, 31], [37, 50]]);
      }))();
    },
    loadFields: function () {
      var componentInstanceAuxiliary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary() {
        var currentValueUpdated, currentValueValidated, currentValueWorking, currentValueSecondaryEntry, currentValueSecondaryRecord, currentValueSecondaryValue, currentValueSecondaryResult;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              return currentValueUpdated = ++componentInstanceAuxiliary.fieldsGeneration, componentInstanceAuxiliary.fieldsLoading = true, iteratorStateQuaternary.prev = 2, iteratorStateQuaternary.next = 5, customReportApi.customReportDatasetFields(componentInstanceAuxiliary.dataset, {
                table: componentInstanceAuxiliary.datasetOptions.externalTable
              });
            case 5:
              if (currentValueValidated = iteratorStateQuaternary.sent, currentValueUpdated === componentInstanceAuxiliary.fieldsGeneration) {
                iteratorStateQuaternary.next = 8;
                break;
              }
              return iteratorStateQuaternary.abrupt("return");
            case 8:
              if (currentValueValidated.data && Number(currentValueValidated.data.code) === 0) {
                iteratorStateQuaternary.next = 10;
                break;
              }
              throw new Error("字段读取失败");
            case 10:
              currentValueWorking = currentValueValidated.data && Array.isArray(currentValueValidated.data.fields) ? currentValueValidated.data.fields : [];
              componentInstanceAuxiliary.fields = currentValueWorking.filter(function (entryItemKeyed) {
                return !["deviceUuid", "modelDataUuid"].includes(String(entryItemKeyed.name));
              });
              !componentInstanceAuxiliary.fields.length && componentInstanceAuxiliary.schema && Array.isArray(componentInstanceAuxiliary.schema.datasetFields) && componentInstanceAuxiliary.schema.datasetFields.length && (componentInstanceAuxiliary.fields = componentInstanceAuxiliary.schema.datasetFields);
            case 13:
              return iteratorStateQuaternary.prev = 13, currentValueUpdated === componentInstanceAuxiliary.fieldsGeneration && (componentInstanceAuxiliary.fieldsLoading = false), iteratorStateQuaternary.finish(13);
            case 16:
              componentInstanceAuxiliary.fields.some(function (entryItemLinked) {
                return entryItemLinked.name === componentInstanceAuxiliary.chartDraft.categoryField;
              }) || (currentValueSecondaryEntry = componentInstanceAuxiliary.fields.find(function (entryItemLocal) {
                return /time|date/i.test(entryItemLocal.name);
              }), componentInstanceAuxiliary.chartDraft.categoryField = currentValueSecondaryEntry ? currentValueSecondaryEntry.name : componentInstanceAuxiliary.fields[0] && componentInstanceAuxiliary.fields[0].name || "");
              componentInstanceAuxiliary.numericFields.some(function (entryItemMapped) {
                return entryItemMapped.name === componentInstanceAuxiliary.datasetOptions.aggregateField;
              }) || (componentInstanceAuxiliary.datasetOptions.aggregateField = componentInstanceAuxiliary.numericFields[0] ? componentInstanceAuxiliary.numericFields[0].name : "");
              currentValueSecondaryRecord = new Set(componentInstanceAuxiliary.fields.map(function (entryItemMerged) {
                return entryItemMerged.name;
              }));
              (currentValueSecondaryValue = (componentInstanceAuxiliary.chartDraft.valueFields || []).filter(function (entryItemNested) {
                return currentValueSecondaryRecord.has(entryItemNested);
              })).length ? componentInstanceAuxiliary.chartDraft.valueFields = currentValueSecondaryValue : (currentValueSecondaryResult = componentInstanceAuxiliary.fields.filter(function (entryItemNormalized) {
                return "number" === entryItemNormalized.type || "numeric" === entryItemNormalized.type;
              }).map(function (entryItemOrdered) {
                return entryItemOrdered.name;
              }), componentInstanceAuxiliary.chartDraft.valueFields = currentValueSecondaryResult.length ? currentValueSecondaryResult.slice(0, 2) : componentInstanceAuxiliary.fields[0] ? [componentInstanceAuxiliary.fields[0].name] : []);
              componentInstanceAuxiliary.pruneConditionRules();
            case 22:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueQuinary, null, [[2,, 13, 16]]);
      }))();
    },
    loadDatasets: function () {
      var componentInstanceAlternate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary() {
        var currentValueSecondaryItem, currentValueSecondaryCandidate;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
          for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
            case 0:
              return componentInstanceAlternate.datasetsLoading = true, iteratorStateQuinary.prev = 1, iteratorStateQuinary.next = 4, customReportApi.customReportDatasets();
            case 4:
              currentValueSecondaryItem = iteratorStateQuinary.sent;
              currentValueSecondaryCandidate = currentValueSecondaryItem.data && Array.isArray(currentValueSecondaryItem.data.datasets) ? currentValueSecondaryItem.data.datasets : [];
              componentInstanceAlternate.datasets = currentValueSecondaryCandidate.length ? currentValueSecondaryCandidate : [{
                name: "history",
                label: "历史数据"
              }, {
                name: "alarm",
                label: "历史告警"
              }];
              iteratorStateQuinary.next = 12;
              break;
            case 9:
              iteratorStateQuinary.prev = 9;
              iteratorStateQuinary.t0 = iteratorStateQuinary.catch(1);
              componentInstanceAlternate.datasets = [{
                name: "history",
                label: "历史数据"
              }, {
                name: "alarm",
                label: "历史告警"
              }];
            case 12:
              return iteratorStateQuinary.prev = 12, componentInstanceAlternate.datasetsLoading = false, iteratorStateQuinary.finish(12);
            case 15:
            case "end":
              return iteratorStateQuinary.stop();
          }
        }, resolveValueSenary, null, [[1, 9, 12, 15]]);
      }))();
    },
    loadGroups: function () {
      var componentInstanceBackup = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary() {
        var currentValueSecondaryContext, currentValueSecondaryReference;
        return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
          for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
            case 0:
              return iteratorStateSenary.prev = 0, iteratorStateSenary.next = 3, customReportApi.customReportGroups();
            case 3:
              currentValueSecondaryContext = iteratorStateSenary.sent;
              currentValueSecondaryReference = currentValueSecondaryContext && currentValueSecondaryContext.data;
              componentInstanceBackup.groups = currentValueSecondaryReference && Number(currentValueSecondaryReference.code) === 0 && Array.isArray(currentValueSecondaryReference.list) ? currentValueSecondaryReference.list : [];
              iteratorStateSenary.next = 11;
              break;
            case 8:
              iteratorStateSenary.prev = 8;
              iteratorStateSenary.t0 = iteratorStateSenary.catch(0);
              componentInstanceBackup.groups = [];
            case 11:
            case "end":
              return iteratorStateSenary.stop();
          }
        }, resolveValueSeptenary, null, [[0, 8]]);
      }))();
    },
    loadSchemes: function () {
      var componentInstanceCached = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary() {
        var currentValueSecondarySummary, currentValueSecondaryDetail;
        return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
          for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
            case 0:
              if (componentInstanceCached.report.uuid) {
                iteratorStateSeptenary.next = 2;
                break;
              }
              return iteratorStateSeptenary.abrupt("return");
            case 2:
              return componentInstanceCached.schemesLoading = true, iteratorStateSeptenary.prev = 3, iteratorStateSeptenary.next = 6, customReportApi.customReportSchemes(componentInstanceCached.report.uuid);
            case 6:
              currentValueSecondarySummary = iteratorStateSeptenary.sent;
              currentValueSecondaryDetail = currentValueSecondarySummary && currentValueSecondarySummary.data;
              componentInstanceCached.schemes = currentValueSecondaryDetail && Number(currentValueSecondaryDetail.code) === 0 && Array.isArray(currentValueSecondaryDetail.list) ? currentValueSecondaryDetail.list : [];
              iteratorStateSeptenary.next = 14;
              break;
            case 11:
              iteratorStateSeptenary.prev = 11;
              iteratorStateSeptenary.t0 = iteratorStateSeptenary.catch(3);
              componentInstanceCached.schemes = [];
            case 14:
              return iteratorStateSeptenary.prev = 14, componentInstanceCached.schemesLoading = false, iteratorStateSeptenary.finish(14);
            case 17:
            case "end":
              return iteratorStateSeptenary.stop();
          }
        }, resolveValueOctonary, null, [[3, 11, 14, 17]]);
      }))();
    },
    applyScheme: function (payloadValue) {
      var componentInstanceCandidate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary() {
        var currentValueSecondaryPayload, currentValueSecondaryResponse, currentValueSecondaryRequest, currentValueSecondaryOption;
        return regeneratorRuntime.a().wrap(function (iteratorStateOctonary) {
          for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
            case 0:
              if (currentValueSecondaryPayload = componentInstanceCandidate.schemes.find(function (entryItemOutgoing) {
                return entryItemOutgoing.uuid === payloadValue;
              })) {
                iteratorStateOctonary.next = 3;
                break;
              }
              return iteratorStateOctonary.abrupt("return");
            case 3:
              if (currentValueSecondaryResponse = extendsHelper(extendsHelper({}, componentInstanceCandidate.datasetOptions), currentValueSecondaryPayload.datasetOptions || {}), String(currentValueSecondaryResponse.externalSql || "").trim() || (currentValueSecondaryResponse.externalSql = componentInstanceCandidate.datasetOptions.externalSql || ""), currentValueSecondaryRequest = String(currentValueSecondaryResponse.dataset || "") || componentInstanceCandidate.dataset, currentValueSecondaryOption = currentValueSecondaryRequest !== componentInstanceCandidate.dataset, componentInstanceCandidate.dataset = currentValueSecondaryRequest, componentInstanceCandidate.datasetOptions = currentValueSecondaryResponse, componentInstanceCandidate.schemeParameterValues = extendsHelper({}, currentValueSecondaryPayload.parameterValues || {}), !currentValueSecondaryOption) {
                iteratorStateOctonary.next = 15;
                break;
              }
              return componentInstanceCandidate.fieldSearch = "", iteratorStateOctonary.next = 14, componentInstanceCandidate.loadFields();
            case 14:
              componentInstanceCandidate.editor && "function" == typeof componentInstanceCandidate.editor.setFields && componentInstanceCandidate.editor.setFields(componentInstanceCandidate.fields);
            case 15:
              componentInstanceCandidate.loadPreviewRows();
            case 16:
            case "end":
              return iteratorStateOctonary.stop();
          }
        }, resolveValueNonary);
      }))();
    },
    openSchemeSave: function () {
      this.schemeName = "";
      this.schemeSaveVisible = true;
    },
    saveScheme: function () {
      var componentInstanceCaptured = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary() {
        var currentValueSecondaryState, currentValueSecondarySnapshot;
        return regeneratorRuntime.a().wrap(function (iteratorStateNonary) {
          for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
            case 0:
              if (componentInstanceCaptured.schemeName) {
                iteratorStateNonary.next = 3;
                break;
              }
              return componentInstanceCaptured.$message.warning(componentInstanceCaptured.$t("customReport.designerSchemeNameRequired")), iteratorStateNonary.abrupt("return");
            case 3:
              return componentInstanceCaptured.schemeSaving = true, iteratorStateNonary.prev = 4, iteratorStateNonary.next = 7, customReportApi.customReportScheme({
                uuid: componentInstanceCaptured.selectedSchemeUuid,
                templateUuid: componentInstanceCaptured.report.uuid,
                name: componentInstanceCaptured.schemeName,
                datasetOptions: extendsHelper(extendsHelper({}, componentInstanceCaptured.datasetOptions), {}, {
                  dataset: componentInstanceCaptured.dataset
                }),
                parameters: componentInstanceCaptured.parameters,
                parameterValues: Object.keys(componentInstanceCaptured.schemeParameterValues || {}).length ? extendsHelper({}, componentInstanceCaptured.schemeParameterValues) : componentInstanceCaptured.parameters.reduce(function (accumulator, currentItem) {
                  return accumulator[currentItem.name] = currentItem.defaultValue, accumulator;
                }, {})
              });
            case 7:
              if (currentValueSecondaryState = iteratorStateNonary.sent, (currentValueSecondarySnapshot = currentValueSecondaryState && currentValueSecondaryState.data) && Number(currentValueSecondarySnapshot.code) === 0) {
                iteratorStateNonary.next = 11;
                break;
              }
              throw new Error(currentValueSecondarySnapshot && currentValueSecondarySnapshot.error ? currentValueSecondarySnapshot.error : "方案保存失败");
            case 11:
              return componentInstanceCaptured.schemeSaveVisible = false, iteratorStateNonary.next = 14, componentInstanceCaptured.loadSchemes();
            case 14:
              currentValueSecondarySnapshot.data && currentValueSecondarySnapshot.data.uuid && (componentInstanceCaptured.selectedSchemeUuid = currentValueSecondarySnapshot.data.uuid);
              componentInstanceCaptured.$message.success(componentInstanceCaptured.$t("customReport.designerSchemeSaved"));
              iteratorStateNonary.next = 21;
              break;
            case 18:
              iteratorStateNonary.prev = 18;
              iteratorStateNonary.t0 = iteratorStateNonary.catch(4);
              componentInstanceCaptured.$message.error(iteratorStateNonary.t0.message || componentInstanceCaptured.$t("customReport.designerSchemeSaveFailed"));
            case 21:
              return iteratorStateNonary.prev = 21, componentInstanceCaptured.schemeSaving = false, iteratorStateNonary.finish(21);
            case 24:
            case "end":
              return iteratorStateNonary.stop();
          }
        }, resolveValueDenary, null, [[4, 18, 21, 24]]);
      }))();
    },
    removeScheme: function () {
      var componentInstanceCombined = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary() {
        var currentValueSecondaryHandle;
        return regeneratorRuntime.a().wrap(function (iteratorStateDenary) {
          for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
            case 0:
              if (currentValueSecondaryHandle = componentInstanceCombined.schemes.find(function (entryItemPending) {
                return entryItemPending.uuid === componentInstanceCombined.selectedSchemeUuid;
              })) {
                iteratorStateDenary.next = 3;
                break;
              }
              return iteratorStateDenary.abrupt("return");
            case 3:
              componentInstanceCombined.$confirm({
                title: "删除方案“".concat(currentValueSecondaryHandle.name, "”？"),
                content: "删除后不可恢复",
                onOk: function () {
                  var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate() {
                    var currentValueSecondaryBuffer, currentValueSecondaryList;
                    return regeneratorRuntime.a().wrap(function (iteratorStateAuxiliary) {
                      for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
                        case 0:
                          return iteratorStateAuxiliary.prev = 0, iteratorStateAuxiliary.next = 3, customReportApi.customReportSchemeDelete(currentValueSecondaryHandle.uuid, componentInstanceCombined.report.uuid);
                        case 3:
                          if (currentValueSecondaryBuffer = iteratorStateAuxiliary.sent, (currentValueSecondaryList = currentValueSecondaryBuffer && currentValueSecondaryBuffer.data) && Number(currentValueSecondaryList.code) === 0) {
                            iteratorStateAuxiliary.next = 7;
                            break;
                          }
                          throw new Error(currentValueSecondaryList && currentValueSecondaryList.error ? currentValueSecondaryList.error : "方案删除失败");
                        case 7:
                          return componentInstanceCombined.selectedSchemeUuid = void 0, iteratorStateAuxiliary.next = 10, componentInstanceCombined.loadSchemes();
                        case 10:
                          iteratorStateAuxiliary.next = 16;
                          break;
                        case 12:
                          throw iteratorStateAuxiliary.prev = 12, iteratorStateAuxiliary.t0 = iteratorStateAuxiliary.catch(0), componentInstanceCombined.$message.error(iteratorStateAuxiliary.t0.message || componentInstanceCombined.$t("customReport.designerSchemeDeleteFailed")), iteratorStateAuxiliary.t0;
                        case 16:
                        case "end":
                          return iteratorStateAuxiliary.stop();
                      }
                    }, resolveValueAlternate, null, [[0, 12]]);
                  }));
                  return function () {
                    return resolvedValue.apply(this, arguments);
                  };
                }()
              });
            case 4:
            case "end":
              return iteratorStateDenary.stop();
          }
        }, resolveValueAuxiliary);
      }))();
    },
    onDataSourcesChanged: function () {
      var componentInstanceCompact = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup() {
        var currentValueSecondaryMap;
        return regeneratorRuntime.a().wrap(function (iteratorStateAlternate) {
          for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
            case 0:
              return currentValueSecondaryMap = componentInstanceCompact.dataset, iteratorStateAlternate.next = 3, componentInstanceCompact.loadDatasets();
            case 3:
              if (componentInstanceCompact.datasets.some(function (entryItemPreferred) {
                return entryItemPreferred.name === currentValueSecondaryMap;
              })) {
                iteratorStateAlternate.next = 10;
                break;
              }
              return componentInstanceCompact.dataset = componentInstanceCompact.datasets[0] ? componentInstanceCompact.datasets[0].name : "history", componentInstanceCompact.datasetOptions = extendsHelper(extendsHelper({}, componentInstanceCompact.datasetOptions), {}, {
                externalTable: "",
                externalColumns: [],
                externalTimeColumn: "",
                externalDeviceColumn: "",
                externalDataColumn: "",
                deviceUuids: [],
                dataUuids: []
              }), iteratorStateAlternate.next = 8, componentInstanceCompact.changeDataset();
            case 8:
              iteratorStateAlternate.next = 15;
              break;
            case 10:
              if (!String(currentValueSecondaryMap).startsWith("external:")) {
                iteratorStateAlternate.next = 15;
                break;
              }
              return iteratorStateAlternate.next = 13, componentInstanceCompact.loadFields();
            case 13:
              return iteratorStateAlternate.next = 15, componentInstanceCompact.loadPreviewRows();
            case 15:
            case "end":
              return iteratorStateAlternate.stop();
          }
        }, resolveValueBackup);
      }))();
    },
    pruneConditionRules: function () {
      if (this.conditionRules.length && this.fields.length) {
        var valueSetSecondary = new Set(this.fields.map(function (entryItemPrepared) {
            return entryItemPrepared.name;
          })),
          itemListQuaternary = [];
        this.conditionRules = this.conditionRules.filter(function (entryItemPrimary) {
          return !(entryItemPrimary.field && !valueSetSecondary.has(entryItemPrimary.field)) || (itemListQuaternary.push(entryItemPrimary.field), false);
        });
        itemListQuaternary.length && this.$message.warning(this.$t("customReport.designerConditionFieldRemoved", {
          fields: toConsumableArray(new Set(itemListQuaternary)).join("、")
        }));
      }
    },
    applyExternalFields: function (fieldValueSecondary) {
      var componentInstanceComputed = this;
      if (this.fields = Array.isArray(fieldValueSecondary) ? fieldValueSecondary : [], this.editor && "function" == typeof this.editor.setFields && this.editor.setFields(this.fields), !this.fields.some(function (entryItemQueued) {
        return entryItemQueued.name === componentInstanceComputed.chartDraft.categoryField;
      })) {
        var findValueTertiary = this.fields.find(function (entryItemReceived) {
          return /time|date/i.test(entryItemReceived.name);
        });
        this.chartDraft.categoryField = findValueTertiary ? findValueTertiary.name : this.fields[0] && this.fields[0].name || "";
      }
      this.numericFields.some(function (entryItemResolved) {
        return entryItemResolved.name === componentInstanceComputed.datasetOptions.aggregateField;
      }) || (this.datasetOptions.aggregateField = this.numericFields[0] ? this.numericFields[0].name : "");
      this.pruneConditionRules();
    },
    mountEditor: function () {
      var currentValueSecondaryGroup = arguments,
        componentInstanceContextual = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached() {
        var currentValueSecondaryNode, currentValueSecondaryField, currentValueSecondaryFlag;
        return regeneratorRuntime.a().wrap(function (iteratorStateBackup) {
          for (;;) switch (iteratorStateBackup.prev = iteratorStateBackup.next) {
            case 0:
              return currentValueSecondaryNode = currentValueSecondaryGroup.length > 0 && void 0 !== currentValueSecondaryGroup[0] ? currentValueSecondaryGroup[0] : componentInstanceContextual.initializeGeneration, iteratorStateBackup.next = 3, Promise.resolve(module_447a);
            case 3:
              if (currentValueSecondaryField = iteratorStateBackup.sent, currentValueSecondaryFlag = currentValueSecondaryField.createReportEditor, currentValueSecondaryNode === componentInstanceContextual.initializeGeneration && componentInstanceContextual.$refs.univerContainer) {
                iteratorStateBackup.next = 7;
                break;
              }
              return iteratorStateBackup.abrupt("return");
            case 7:
              componentInstanceContextual.editor = currentValueSecondaryFlag(componentInstanceContextual.$refs.univerContainer, componentInstanceContextual.schema, {
                fields: componentInstanceContextual.fields,
                title: componentInstanceContextual.report.name,
                previewRows: componentInstanceContextual.previewRows,
                overlayContainer: componentInstanceContextual.$refs.chartOverlayContainer,
                onChartSelect: function (fieldValueTertiary) {
                  return componentInstanceContextual.selectChart(fieldValueTertiary);
                },
                onChartsChange: function (fieldValueQuaternary) {
                  componentInstanceContextual.charts = fieldValueQuaternary;
                },
                onImagesChange: function (fieldValueQuinary) {
                  componentInstanceContextual.images = fieldValueQuinary;
                },
                onWarn: function (fieldValueSenary) {
                  return componentInstanceContextual.$message.warning(String(fieldValueSenary || "").replace(/^\[Univer\] /, ""), 3);
                }
              });
              componentInstanceContextual.editorReady = true;
            case 9:
            case "end":
              return iteratorStateBackup.stop();
          }
        }, resolveValueCached);
      }))();
    },
    changeDataset: function () {
      var componentInstanceCurrent = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate() {
        return regeneratorRuntime.a().wrap(function (iteratorStateCached) {
          for (;;) switch (iteratorStateCached.prev = iteratorStateCached.next) {
            case 0:
              return componentInstanceCurrent.invalidatePreview(), componentInstanceCurrent.fieldSearch = "", componentInstanceCurrent.selectedSchemeUuid = void 0, componentInstanceCurrent.schemeParameterValues = {}, componentInstanceCurrent.datasetOptions.dataUuids = [], componentInstanceCurrent.isExternalDataset || (componentInstanceCurrent.datasetOptions.externalTable = "", componentInstanceCurrent.datasetOptions.externalColumns = [], componentInstanceCurrent.datasetOptions.externalTimeColumn = "", componentInstanceCurrent.datasetOptions.externalDeviceColumn = "", componentInstanceCurrent.datasetOptions.externalDataColumn = "", componentInstanceCurrent.datasetOptions.externalSql = "", componentInstanceCurrent.datasetOptions.externalSqlMode = false), iteratorStateCached.next = 8, componentInstanceCurrent.loadFields();
            case 8:
              return componentInstanceCurrent.editor && "function" == typeof componentInstanceCurrent.editor.setFields && componentInstanceCurrent.editor.setFields(componentInstanceCurrent.fields), iteratorStateCached.next = 11, componentInstanceCurrent.loadPreviewRows();
            case 11:
              componentInstanceCurrent.scheduleRefresh();
            case 12:
            case "end":
              return iteratorStateCached.stop();
          }
        }, resolveValueCandidate);
      }))();
    },
    loadPreviewRows: function () {
      var componentInstanceDerived = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured() {
        var currentValueSecondaryMessage, currentValueSecondaryTask, currentValueSecondaryStep, currentValueSecondaryFrame, currentValueSecondaryTab;
        return regeneratorRuntime.a().wrap(function (iteratorStateCandidate) {
          for (;;) switch (iteratorStateCandidate.prev = iteratorStateCandidate.next) {
            case 0:
              if (currentValueSecondaryMessage = ++componentInstanceDerived.previewQueryGeneration, componentInstanceDerived.previewLoading = true, componentInstanceDerived.previewError = "", iteratorStateCandidate.prev = 3, currentValueSecondaryTask = chartRangeOptions.createChartRangeSelection(componentInstanceDerived.datasetOptions, componentInstanceDerived.serialiseParameters(), componentInstanceDerived.schemeParameterValues), !componentInstanceDerived.isExternalDataset || currentValueSecondaryTask.externalTable || currentValueSecondaryTask.externalSql) {
                iteratorStateCandidate.next = 7;
                break;
              }
              throw new Error("请先选择外部数据表或输入 SQL 查询");
            case 7:
              return iteratorStateCandidate.next = 9, customReportApi.customReportDatasetPreview(chartRangeOptions.buildChartRangeParams(componentInstanceDerived.dataset, extendsHelper(extendsHelper({}, currentValueSecondaryTask), {}, {
                limit: currentValueSecondaryTask.limit
              }), {
                range: currentValueSecondaryTask.range
              }));
            case 9:
              if (currentValueSecondaryStep = iteratorStateCandidate.sent, currentValueSecondaryMessage === componentInstanceDerived.previewQueryGeneration) {
                iteratorStateCandidate.next = 12;
                break;
              }
              return iteratorStateCandidate.abrupt("return", false);
            case 12:
              if ((currentValueSecondaryFrame = currentValueSecondaryStep && currentValueSecondaryStep.data) && Number(currentValueSecondaryFrame.code) === 0) {
                iteratorStateCandidate.next = 16;
                break;
              }
              throw currentValueSecondaryTab = currentValueSecondaryFrame && void 0 !== currentValueSecondaryFrame.code ? "（错误码 ".concat(currentValueSecondaryFrame.code, "）") : "", new Error(currentValueSecondaryFrame && (currentValueSecondaryFrame.error || currentValueSecondaryFrame.msg) || "数据预览失败".concat(currentValueSecondaryTab));
            case 16:
              if (componentInstanceDerived.rawPreviewRows = Array.isArray(currentValueSecondaryFrame.rows) ? currentValueSecondaryFrame.rows.map(function (entryItemSelected, itemIndexQuaternary) {
                return extendsHelper(extendsHelper({}, entryItemSelected), {}, {
                  _row: itemIndexQuaternary
                });
              }) : [], componentInstanceDerived.previewComplete = false !== currentValueSecondaryFrame.complete && !currentValueSecondaryFrame.truncated, componentInstanceDerived.previewAggregated = Boolean(currentValueSecondaryFrame.aggregated), componentInstanceDerived.previewSourceRows = Number(currentValueSecondaryFrame.sourceRows) || componentInstanceDerived.rawPreviewRows.length, !currentValueSecondaryTask.aggregate || "none" === currentValueSecondaryTask.aggregate || componentInstanceDerived.previewAggregated) {
                iteratorStateCandidate.next = 22;
                break;
              }
              throw new Error("统计服务未返回完整统计结果，请更新服务端后重试");
            case 22:
              return componentInstanceDerived.previewRows = componentInstanceDerived.rawPreviewRows, componentInstanceDerived.editor && componentInstanceDerived.editor.updatePreviewRows && componentInstanceDerived.editor.updatePreviewRows(componentInstanceDerived.previewRows), iteratorStateCandidate.abrupt("return", true);
            case 27:
              if (iteratorStateCandidate.prev = 27, iteratorStateCandidate.t0 = iteratorStateCandidate.catch(3), currentValueSecondaryMessage === componentInstanceDerived.previewQueryGeneration) {
                iteratorStateCandidate.next = 31;
                break;
              }
              return iteratorStateCandidate.abrupt("return", false);
            case 31:
              return componentInstanceDerived.rawPreviewRows = [], componentInstanceDerived.previewRows = [], componentInstanceDerived.editor && "function" == typeof componentInstanceDerived.editor.updatePreviewRows && componentInstanceDerived.editor.updatePreviewRows([]), componentInstanceDerived.previewError = iteratorStateCandidate.t0.message || "数据预览失败", iteratorStateCandidate.abrupt("return", false);
            case 36:
              return iteratorStateCandidate.prev = 36, currentValueSecondaryMessage === componentInstanceDerived.previewQueryGeneration && (componentInstanceDerived.previewLoading = false), iteratorStateCandidate.finish(36);
            case 39:
            case "end":
              return iteratorStateCandidate.stop();
          }
        }, resolveValueCaptured, null, [[3, 27, 36, 39]]);
      }))();
    },
    runDatasetQuery: function () {
      var componentInstanceDetailed = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCombined() {
        return regeneratorRuntime.a().wrap(function (iteratorStateCaptured) {
          for (;;) switch (iteratorStateCaptured.prev = iteratorStateCaptured.next) {
            case 0:
              return iteratorStateCaptured.next = 2, componentInstanceDetailed.loadPreviewRows();
            case 2:
              if (!iteratorStateCaptured.sent) {
                iteratorStateCaptured.next = 4;
                break;
              }
              componentInstanceDetailed.showDataSourcePanel = false;
            case 4:
            case "end":
              return iteratorStateCaptured.stop();
          }
        }, resolveValueCombined);
      }))();
    },
    updatePreviewTransform: function () {
      var selectedValueSeptenary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.datasetOptions;
      if (!this.previewAggregated && this.previewComplete) {
        var reduceValue = this.parameters.reduce(function (accumulatorSecondary, currentItemSecondary) {
          return void 0 !== currentItemSecondary.defaultValue && "" !== currentItemSecondary.defaultValue && (accumulatorSecondary[currentItemSecondary.name] = currentItemSecondary.defaultValue), accumulatorSecondary;
        }, extendsHelper({}, this.schemeParameterValues));
        this.previewRows = historyDataSeries.buildHistoryDataSeries(this.rawPreviewRows, selectedValueSeptenary).map(function (entryItemShared) {
          return extendsHelper(extendsHelper({}, entryItemShared), {}, {
            param: reduceValue,
            parameters: reduceValue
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
    insertField: function (fieldValueSeptenary) {
      this.editor && this.editor.insertField(fieldValueSeptenary);
    },
    insertFormula: function () {
      this.editor && "function" == typeof this.editor.insertFormula && this.editor.insertFormula(this.adaptFormulaRows(this.formulaDraft));
    },
    adaptFormulaRows: function (fieldValueOctonary) {
      var detailRowNumberValue = this.detailRowNumber;
      return String(fieldValueOctonary || "").replace(/\b([A-Z]{1,3})3\b/g, function (leftItem, leftItemSecondary) {
        return "".concat(leftItemSecondary).concat(detailRowNumberValue);
      });
    },
    filterCatalogOption: function (fieldValueNonary, componentOptionsValue) {
      var selectedValueOctonary = componentOptionsValue && componentOptionsValue.componentOptions && componentOptionsValue.componentOptions.propsData ? componentOptionsValue.componentOptions.propsData.value : "";
      return (this.catalogTextMap[selectedValueOctonary] || "").includes(String(fieldValueNonary || "").trim().toLowerCase());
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
        var booleanValue = Boolean(this.selectedChartId),
          selectedValueNonary = this.selectedChartId ? this.editor.updateChart(this.selectedChartId, extendsHelper({}, this.chartDraft)) : this.editor.insertChart(extendsHelper({}, this.chartDraft));
        selectedValueNonary ? (this.charts = this.editor.getCharts(), this.selectedChartId = selectedValueNonary.id, this.chartDraft = extendsHelper(extendsHelper(extendsHelper({}, this.chartDraft), selectedValueNonary), {}, {
          valueFields: selectedValueNonary.valueFields.slice()
        }), this.$message.success(booleanValue ? this.$t("customReport.designerChartUpdated") : this.$t("customReport.designerChartInserted"))) : this.$message.warning(this.$t("customReport.designerSelectArea"));
      } catch (currentValueTertiaryEntry) {
        this.$message.error(this.$t("customReport.designerChartInsertFailed"));
      }
    },
    openChartProperties: function () {
      var componentInstanceEffective = this;
      this.propertyTab = "charts";
      window.innerWidth <= 1180 && this.$nextTick(function () {
        componentInstanceEffective.$refs.properties && componentInstanceEffective.$refs.properties.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      });
    },
    openReportProperties: function () {
      var componentInstanceExpanded = this;
      this.propertyTab = "report";
      window.innerWidth <= 1180 && this.$nextTick(function () {
        componentInstanceExpanded.$refs.properties && componentInstanceExpanded.$refs.properties.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      });
    },
    selectChart: function (recordItem) {
      recordItem ? (this.propertyTab = "charts", this.selectedChartId = recordItem.id, this.chartDraft = extendsHelper(extendsHelper({}, this.chartDraft), {}, {
        type: recordItem.type || "line",
        title: recordItem.title || "",
        categoryField: recordItem.categoryField || "",
        valueFields: Array.isArray(recordItem.valueFields) ? recordItem.valueFields.slice() : [],
        showLabels: Boolean(recordItem.showLabels)
      })) : this.clearChartSelection();
    },
    selectChartFromPanel: function (recordInfo) {
      recordInfo ? (this.selectChart(recordInfo), this.editor && "function" == typeof this.editor.selectChart && this.editor.selectChart(recordInfo.id)) : this.clearChartSelection();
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
      var componentInstanceExtended = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCompact() {
        var currentValueTertiaryRecord, currentValueTertiaryValue, currentValueTertiaryResult, currentValueTertiaryItem, currentValueTertiaryCandidate, currentValueTertiaryContext, currentValueTertiaryReference, currentValueTertiarySummary;
        return regeneratorRuntime.a().wrap(function (iteratorStateCombined) {
          for (;;) switch (iteratorStateCombined.prev = iteratorStateCombined.next) {
            case 0:
              if (componentInstanceExtended.editor && !componentInstanceExtended.saving) {
                iteratorStateCombined.next = 2;
                break;
              }
              return iteratorStateCombined.abrupt("return", false);
            case 2:
              if (componentInstanceExtended.saving = true, iteratorStateCombined.prev = 3, String(componentInstanceExtended.report.name || "").trim()) {
                iteratorStateCombined.next = 6;
                break;
              }
              throw new Error("请输入报表名称");
            case 6:
              return currentValueTertiaryRecord = componentInstanceExtended.serialiseParameters(), currentValueTertiaryValue = componentInstanceExtended.serialiseConditionRules(), iteratorStateCombined.next = 10, componentInstanceExtended.editor.save({
                title: componentInstanceExtended.report.name,
                dataset: componentInstanceExtended.dataset,
                datasetOptions: componentInstanceExtended.datasetOptions,
                parameters: currentValueTertiaryRecord,
                print: componentInstanceExtended.printOptions,
                runtime: componentInstanceExtended.runtimeOptions
              });
            case 10:
              if (currentValueTertiaryResult = iteratorStateCombined.sent, currentValueTertiaryItem = new Set(componentInstanceExtended.fields.map(function (entryItemSource) {
                return entryItemSource.name;
              })), !(currentValueTertiaryCandidate = (currentValueTertiaryResult.bindings && currentValueTertiaryResult.bindings.fields || []).map(function (entryItemStaged) {
                return entryItemStaged.field || entryItemStaged.name || entryItemStaged.key;
              }).filter(function (entryItemTarget) {
                return entryItemTarget && !currentValueTertiaryItem.has(entryItemTarget);
              })).length) {
                iteratorStateCombined.next = 15;
                break;
              }
              throw new Error("当前数据集不存在字段：".concat(Array.from(new Set(currentValueTertiaryCandidate)).join("、")));
            case 15:
              if (!(currentValueTertiaryContext = currentValueTertiaryValue.map(function (entryItemTemporary) {
                return entryItemTemporary.field;
              }).filter(function (entryItemUpdated) {
                return !currentValueTertiaryItem.has(entryItemUpdated);
              })).length) {
                iteratorStateCombined.next = 18;
                break;
              }
              throw new Error("条件格式引用了当前数据集不存在的字段：".concat(Array.from(new Set(currentValueTertiaryContext)).join("、")));
            case 18:
              if (!(currentValueTertiaryReference = (currentValueTertiaryResult.charts || []).map(function (entryItemValidated) {
                var derivedListTertiary = [entryItemValidated.categoryField].concat(toConsumableArray(Array.isArray(entryItemValidated.valueFields) ? entryItemValidated.valueFields : [])).filter(function (entryItemWorking) {
                  return entryItemWorking;
                }).filter(function (entryItemSecondaryEntry) {
                  return !currentValueTertiaryItem.has(entryItemSecondaryEntry);
                });
                return derivedListTertiary.length ? "“".concat(entryItemValidated.title || entryItemValidated.type || "未命名图表", "”缺少：").concat(Array.from(new Set(derivedListTertiary)).join("、")) : "";
              }).filter(Boolean)).length) {
                iteratorStateCombined.next = 21;
                break;
              }
              throw new Error("图表引用了当前数据集不存在的字段，请重新选择：".concat(currentValueTertiaryReference.join("；")));
            case 21:
              return iteratorStateCombined.next = 23, customReportApi.customReportTemplateTertiary(componentInstanceExtended.report.uuid, {
                name: componentInstanceExtended.report.name,
                description: componentInstanceExtended.report.description,
                groupUuid: componentInstanceExtended.report.groupUuid || "",
                status: componentInstanceExtended.report.status || "draft",
                schema: extendsHelper(extendsHelper({}, currentValueTertiaryResult), {}, {
                  parameters: currentValueTertiaryRecord,
                  conditionalRules: currentValueTertiaryValue,
                  datasetFields: componentInstanceExtended.fields,
                  datasetOptions: extendsHelper(extendsHelper({}, componentInstanceExtended.datasetOptions), {}, {
                    limit: Number(componentInstanceExtended.datasetOptions.limit) || 200
                  }),
                  runtime: extendsHelper({}, componentInstanceExtended.runtimeOptions),
                  images: componentInstanceExtended.images,
                  print: extendsHelper({}, componentInstanceExtended.printOptions)
                })
              });
            case 23:
              if ((currentValueTertiarySummary = iteratorStateCombined.sent).data && Number(currentValueTertiarySummary.data.code) === 0) {
                iteratorStateCombined.next = 26;
                break;
              }
              throw new Error(currentValueTertiarySummary.data && (currentValueTertiarySummary.data.error || currentValueTertiarySummary.data.msg) || "保存失败");
            case 26:
              return currentValueTertiarySummary.data && currentValueTertiarySummary.data.data && (componentInstanceExtended.report = extendsHelper(extendsHelper({}, componentInstanceExtended.report), currentValueTertiarySummary.data.data)), componentInstanceExtended.schema = extendsHelper(extendsHelper({}, currentValueTertiaryResult), {}, {
                parameters: currentValueTertiaryRecord,
                conditionalRules: currentValueTertiaryValue,
                datasetFields: componentInstanceExtended.fields,
                datasetOptions: extendsHelper(extendsHelper({}, componentInstanceExtended.datasetOptions), {}, {
                  limit: Number(componentInstanceExtended.datasetOptions.limit) || 200
                }),
                runtime: extendsHelper({}, componentInstanceExtended.runtimeOptions),
                images: componentInstanceExtended.images,
                print: extendsHelper({}, componentInstanceExtended.printOptions)
              }), componentInstanceExtended.$message.success(componentInstanceExtended.$t("customReport.designerSaveSuccess")), iteratorStateCombined.abrupt("return", true);
            case 32:
              return iteratorStateCombined.prev = 32, iteratorStateCombined.t0 = iteratorStateCombined.catch(3), componentInstanceExtended.$message.error(iteratorStateCombined.t0.message || componentInstanceExtended.$t("customReport.designerSaveFailed")), iteratorStateCombined.abrupt("return", false);
            case 36:
              return iteratorStateCombined.prev = 36, componentInstanceExtended.saving = false, iteratorStateCombined.finish(36);
            case 39:
            case "end":
              return iteratorStateCombined.stop();
          }
        }, resolveValueCompact, null, [[3, 32, 36, 39]]);
      }))();
    },
    publish: function () {
      var componentInstanceFallback = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueComputed() {
        var currentValueTertiaryDetail, currentValueTertiaryPayload;
        return regeneratorRuntime.a().wrap(function (iteratorStateCompact) {
          for (;;) switch (iteratorStateCompact.prev = iteratorStateCompact.next) {
            case 0:
              if (componentInstanceFallback.editor && !componentInstanceFallback.saving && !componentInstanceFallback.publishing) {
                iteratorStateCompact.next = 2;
                break;
              }
              return iteratorStateCompact.abrupt("return", false);
            case 2:
              return iteratorStateCompact.next = 4, componentInstanceFallback.save();
            case 4:
              if (iteratorStateCompact.sent) {
                iteratorStateCompact.next = 7;
                break;
              }
              return iteratorStateCompact.abrupt("return", false);
            case 7:
              return componentInstanceFallback.publishing = true, iteratorStateCompact.prev = 8, iteratorStateCompact.next = 11, customReportApi.customReportTemplateQuaternary(componentInstanceFallback.report.uuid);
            case 11:
              if ((currentValueTertiaryDetail = iteratorStateCompact.sent).data && Number(currentValueTertiaryDetail.data.code) === 0) {
                iteratorStateCompact.next = 14;
                break;
              }
              throw new Error(currentValueTertiaryDetail.data && (currentValueTertiaryDetail.data.error || currentValueTertiaryDetail.data.msg) || "发布失败");
            case 14:
              return (currentValueTertiaryPayload = currentValueTertiaryDetail.data && currentValueTertiaryDetail.data.data) && (componentInstanceFallback.report = extendsHelper(extendsHelper({}, componentInstanceFallback.report), currentValueTertiaryPayload)), componentInstanceFallback.$message.success(componentInstanceFallback.$t("customReport.designerPublishSuccess")), iteratorStateCompact.abrupt("return", true);
            case 20:
              return iteratorStateCompact.prev = 20, iteratorStateCompact.t0 = iteratorStateCompact.catch(8), componentInstanceFallback.$message.error(iteratorStateCompact.t0.message || componentInstanceFallback.$t("customReport.designerPublishFailed")), iteratorStateCompact.abrupt("return", false);
            case 24:
              return iteratorStateCompact.prev = 24, componentInstanceFallback.publishing = false, iteratorStateCompact.finish(24);
            case 27:
            case "end":
              return iteratorStateCompact.stop();
          }
        }, resolveValueComputed, null, [[8, 20, 24, 27]]);
      }))();
    },
    openVersions: function () {
      var componentInstanceFiltered = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueContextual() {
        var currentValueTertiaryResponse, currentValueTertiaryRequest;
        return regeneratorRuntime.a().wrap(function (iteratorStateComputed) {
          for (;;) switch (iteratorStateComputed.prev = iteratorStateComputed.next) {
            case 0:
              return componentInstanceFiltered.versionsVisible = true, componentInstanceFiltered.versionsLoading = true, iteratorStateComputed.prev = 2, iteratorStateComputed.next = 5, customReportApi.customReportTemplateQuinary(componentInstanceFiltered.report.uuid);
            case 5:
              if (currentValueTertiaryResponse = iteratorStateComputed.sent, (currentValueTertiaryRequest = currentValueTertiaryResponse && currentValueTertiaryResponse.data) && Number(currentValueTertiaryRequest.code) === 0) {
                iteratorStateComputed.next = 9;
                break;
              }
              throw new Error("版本列表加载失败");
            case 9:
              componentInstanceFiltered.versions = Array.isArray(currentValueTertiaryRequest.list) ? currentValueTertiaryRequest.list : [];
              iteratorStateComputed.next = 15;
              break;
            case 12:
              iteratorStateComputed.prev = 12;
              iteratorStateComputed.t0 = iteratorStateComputed.catch(2);
              componentInstanceFiltered.$message.error(iteratorStateComputed.t0.message || componentInstanceFiltered.$t("customReport.designerVersionLoadFailed"));
            case 15:
              return iteratorStateComputed.prev = 15, componentInstanceFiltered.versionsLoading = false, iteratorStateComputed.finish(15);
            case 18:
            case "end":
              return iteratorStateComputed.stop();
          }
        }, resolveValueContextual, null, [[2, 12, 15, 18]]);
      }))();
    },
    restoreVersion: function (recordEntry) {
      var componentInstanceGrouped = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCurrent() {
        var currentValueTertiaryOption, currentValueTertiaryState, currentValueTertiarySnapshot, currentValueTertiaryHandle;
        return regeneratorRuntime.a().wrap(function (iteratorStateContextual) {
          for (;;) switch (iteratorStateContextual.prev = iteratorStateContextual.next) {
            case 0:
              return iteratorStateContextual.prev = 0, iteratorStateContextual.next = 3, customReportApi.customReportTemplateSenary(componentInstanceGrouped.report.uuid, recordEntry.uuid);
            case 3:
              if (currentValueTertiaryOption = iteratorStateContextual.sent, (currentValueTertiaryState = currentValueTertiaryOption && currentValueTertiaryOption.data) && Number(currentValueTertiaryState.code) === 0 && currentValueTertiaryState.data) {
                iteratorStateContextual.next = 7;
                break;
              }
              throw new Error("版本读取失败");
            case 7:
              return currentValueTertiarySnapshot = "string" == typeof currentValueTertiaryState.data.schema ? JSON.parse(currentValueTertiaryState.data.schema) : currentValueTertiaryState.data.schema, reportTemplateWorkbook.normalizeReportTemplate(currentValueTertiarySnapshot), reportTemplateWorkbook.validateReportTemplate(currentValueTertiarySnapshot), iteratorStateContextual.next = 12, customReportApi.customReportTemplateTertiary(componentInstanceGrouped.report.uuid, {
                name: componentInstanceGrouped.report.name,
                description: componentInstanceGrouped.report.description,
                schema: currentValueTertiarySnapshot
              });
            case 12:
              if ((currentValueTertiaryHandle = iteratorStateContextual.sent).data && Number(currentValueTertiaryHandle.data.code) === 0) {
                iteratorStateContextual.next = 15;
                break;
              }
              throw new Error("版本恢复失败");
            case 15:
              return componentInstanceGrouped.report = extendsHelper(extendsHelper({}, componentInstanceGrouped.report), currentValueTertiaryHandle.data.data), componentInstanceGrouped.schema = currentValueTertiarySnapshot, componentInstanceGrouped.parameters = componentInstanceGrouped.normaliseParameters(componentInstanceGrouped.schema.parameters), componentInstanceGrouped.conditionRules = componentInstanceGrouped.normaliseConditionRules(componentInstanceGrouped.schema.conditionalRules), componentInstanceGrouped.editor && componentInstanceGrouped.editor.destroy(), componentInstanceGrouped.editor = null, componentInstanceGrouped.editorReady = false, componentInstanceGrouped.dataset = componentInstanceGrouped.schema.dataset || "history", componentInstanceGrouped.clearRefreshTimer(), componentInstanceGrouped.invalidatePreview(), componentInstanceGrouped.schemeParameterValues = {}, componentInstanceGrouped.selectedSchemeUuid = void 0, componentInstanceGrouped.datasetOptions = extendsHelper(extendsHelper({}, handleAction()), componentInstanceGrouped.schema.datasetOptions || {}), componentInstanceGrouped.datasetOptions.deviceUuids = componentInstanceGrouped.datasetOptions.deviceUuids || componentInstanceGrouped.datasetOptions.deviceUuidsText || [], componentInstanceGrouped.datasetOptions.dataUuids = componentInstanceGrouped.datasetOptions.dataUuids || componentInstanceGrouped.datasetOptions.dataUuidsText || [], delete componentInstanceGrouped.datasetOptions.deviceUuidsText, delete componentInstanceGrouped.datasetOptions.dataUuidsText, componentInstanceGrouped.printOptions = extendsHelper(extendsHelper({}, {
                paperSize: "A4",
                orientation: "landscape",
                repeatHeader: true,
                rowsPerPage: 0,
                headerText: "",
                footerText: ""
              }), componentInstanceGrouped.schema.print || {}), componentInstanceGrouped.printOptions.rowsPerPage = Number(componentInstanceGrouped.printOptions.rowsPerPage) || 0, componentInstanceGrouped.runtimeOptions = extendsHelper({
                autoRefresh: false,
                refreshSeconds: 10
              }, componentInstanceGrouped.schema.runtime || {}), componentInstanceGrouped.images = Array.isArray(componentInstanceGrouped.schema.images) ? componentInstanceGrouped.schema.images.map(function (entryItemSecondaryRecord) {
                return extendsHelper({}, entryItemSecondaryRecord);
              }) : [], componentInstanceGrouped.charts = Array.isArray(componentInstanceGrouped.schema.charts) ? componentInstanceGrouped.schema.charts : [], iteratorStateContextual.next = 39, componentInstanceGrouped.loadFields();
            case 39:
              return iteratorStateContextual.next = 41, componentInstanceGrouped.loadPreviewRows();
            case 41:
              return iteratorStateContextual.next = 43, componentInstanceGrouped.$nextTick();
            case 43:
              return iteratorStateContextual.next = 45, componentInstanceGrouped.mountEditor();
            case 45:
              componentInstanceGrouped.scheduleRefresh();
              componentInstanceGrouped.versionsVisible = false;
              componentInstanceGrouped.$message.success(componentInstanceGrouped.$t("customReport.designerVersionRestored"));
              iteratorStateContextual.next = 53;
              break;
            case 50:
              iteratorStateContextual.prev = 50;
              iteratorStateContextual.t0 = iteratorStateContextual.catch(0);
              componentInstanceGrouped.$message.error(iteratorStateContextual.t0.message || componentInstanceGrouped.$t("customReport.designerVersionRestoreFailed"));
            case 53:
            case "end":
              return iteratorStateContextual.stop();
          }
        }, resolveValueCurrent, null, [[0, 50]]);
      }))();
    },
    formatDate: function (fieldValueDenary) {
      return fieldValueDenary ? new Date(fieldValueDenary).toLocaleString() : "-";
    },
    backToList: function () {
      this.$router.push("/CustomReport");
    },
    copyTemplate: function () {
      var componentInstanceHandled = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDerived() {
        var currentValueTertiaryBuffer, currentValueTertiaryList;
        return regeneratorRuntime.a().wrap(function (iteratorStateCurrent) {
          for (;;) switch (iteratorStateCurrent.prev = iteratorStateCurrent.next) {
            case 0:
              return iteratorStateCurrent.next = 2, componentInstanceHandled.save();
            case 2:
              if (iteratorStateCurrent.sent) {
                iteratorStateCurrent.next = 4;
                break;
              }
              return iteratorStateCurrent.abrupt("return");
            case 4:
              return iteratorStateCurrent.prev = 4, iteratorStateCurrent.next = 7, customReportApi.customReportTemplate({
                name: "".concat(componentInstanceHandled.report.name || "报表", " - 副本"),
                description: componentInstanceHandled.report.description || "",
                schema: componentInstanceHandled.schema
              });
            case 7:
              if (currentValueTertiaryBuffer = iteratorStateCurrent.sent, (currentValueTertiaryList = currentValueTertiaryBuffer && currentValueTertiaryBuffer.data) && Number(currentValueTertiaryList.code) === 0 && currentValueTertiaryList.data && currentValueTertiaryList.data.uuid) {
                iteratorStateCurrent.next = 11;
                break;
              }
              throw new Error(currentValueTertiaryList && currentValueTertiaryList.msg || "模板复制失败");
            case 11:
              componentInstanceHandled.$router.push("/CustomReportDesigner/".concat(currentValueTertiaryList.data.uuid));
              iteratorStateCurrent.next = 17;
              break;
            case 14:
              iteratorStateCurrent.prev = 14;
              iteratorStateCurrent.t0 = iteratorStateCurrent.catch(4);
              componentInstanceHandled.$message.error(iteratorStateCurrent.t0.message || componentInstanceHandled.$t("customReport.designerCopyFailed"));
            case 17:
            case "end":
              return iteratorStateCurrent.stop();
          }
        }, resolveValueDerived, null, [[4, 14]]);
      }))();
    },
    openImport: function () {
      this.$refs.importInput && this.$refs.importInput.click();
    },
    importTemplate: function (eventTarget) {
      var componentInstanceIncoming = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDetailed() {
        var currentValueTertiaryMap, currentValueTertiaryGroup, currentValueTertiaryNode, currentValueTertiaryField, currentValueTertiaryFlag;
        return regeneratorRuntime.a().wrap(function (iteratorStateDerived) {
          for (;;) switch (iteratorStateDerived.prev = iteratorStateDerived.next) {
            case 0:
              if (currentValueTertiaryMap = eventTarget.target, currentValueTertiaryGroup = currentValueTertiaryMap.files && currentValueTertiaryMap.files[0]) {
                iteratorStateDerived.next = 4;
                break;
              }
              return iteratorStateDerived.abrupt("return");
            case 4:
              return iteratorStateDerived.prev = 4, componentInstanceIncoming.clearRefreshTimer(), componentInstanceIncoming.invalidatePreview(), iteratorStateDerived.next = 9, Promise.resolve(module_569c);
            case 9:
              return currentValueTertiaryNode = iteratorStateDerived.sent, currentValueTertiaryField = currentValueTertiaryNode.importExcelTemplate, iteratorStateDerived.next = 13, currentValueTertiaryField(currentValueTertiaryGroup, componentInstanceIncoming.report.name);
            case 13:
              return currentValueTertiaryFlag = iteratorStateDerived.sent, componentInstanceIncoming.dataset = componentInstanceIncoming.dataset || currentValueTertiaryFlag.dataset, componentInstanceIncoming.schema = extendsHelper(extendsHelper({}, currentValueTertiaryFlag), {}, {
                dataset: componentInstanceIncoming.dataset,
                parameters: currentValueTertiaryFlag.parameters || componentInstanceIncoming.schema.parameters || [],
                conditionalRules: currentValueTertiaryFlag.conditionalRules || componentInstanceIncoming.schema.conditionalRules || [],
                datasetOptions: extendsHelper(extendsHelper({}, currentValueTertiaryFlag.datasetOptions), componentInstanceIncoming.datasetOptions),
                runtime: extendsHelper({}, componentInstanceIncoming.runtimeOptions),
                print: extendsHelper({}, componentInstanceIncoming.printOptions)
              }), componentInstanceIncoming.images = Array.isArray(currentValueTertiaryFlag.images) ? currentValueTertiaryFlag.images.map(function (entryItemSecondaryValue) {
                return extendsHelper({}, entryItemSecondaryValue);
              }) : [], componentInstanceIncoming.parameters = componentInstanceIncoming.normaliseParameters(componentInstanceIncoming.schema.parameters), componentInstanceIncoming.conditionRules = componentInstanceIncoming.normaliseConditionRules(componentInstanceIncoming.schema.conditionalRules), componentInstanceIncoming.datasetOptions = extendsHelper(extendsHelper({}, componentInstanceIncoming.datasetOptions), componentInstanceIncoming.schema.datasetOptions), componentInstanceIncoming.datasetOptions.deviceUuids = componentInstanceIncoming.datasetOptions.deviceUuids || [], componentInstanceIncoming.datasetOptions.dataUuids = componentInstanceIncoming.datasetOptions.dataUuids || [], componentInstanceIncoming.editor && componentInstanceIncoming.editor.destroy(), componentInstanceIncoming.editor = null, componentInstanceIncoming.editorReady = false, iteratorStateDerived.next = 27, componentInstanceIncoming.loadFields();
            case 27:
              return iteratorStateDerived.next = 29, componentInstanceIncoming.loadPreviewRows();
            case 29:
              return iteratorStateDerived.next = 31, componentInstanceIncoming.$nextTick();
            case 31:
              return iteratorStateDerived.next = 33, componentInstanceIncoming.mountEditor();
            case 33:
              componentInstanceIncoming.$message.success(componentInstanceIncoming.$t("customReport.designerExcelImported"));
              iteratorStateDerived.next = 39;
              break;
            case 36:
              iteratorStateDerived.prev = 36;
              iteratorStateDerived.t0 = iteratorStateDerived.catch(4);
              componentInstanceIncoming.$message.error(iteratorStateDerived.t0.message || componentInstanceIncoming.$t("customReport.designerExcelImportFailed"));
            case 39:
              return iteratorStateDerived.prev = 39, currentValueTertiaryMap.value = "", componentInstanceIncoming.scheduleRefresh(), iteratorStateDerived.finish(39);
            case 43:
            case "end":
              return iteratorStateDerived.stop();
          }
        }, resolveValueDetailed, null, [[4, 36, 39, 43]]);
      }))();
    },
    exportTemplate: function () {
      var componentInstanceIndexed = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueEffective() {
        return regeneratorRuntime.a().wrap(function (iteratorStateDetailed) {
          for (;;) switch (iteratorStateDetailed.prev = iteratorStateDetailed.next) {
            case 0:
              return iteratorStateDetailed.next = 2, componentInstanceIndexed.save();
            case 2:
              if (iteratorStateDetailed.sent) {
                iteratorStateDetailed.next = 4;
                break;
              }
              return iteratorStateDetailed.abrupt("return");
            case 4:
              return iteratorStateDetailed.prev = 4, iteratorStateDetailed.next = 7, reportExcelExporter.exportReportWorkbook(componentInstanceIndexed.report.name || "报表模板", componentInstanceIndexed.schema, []);
            case 7:
              componentInstanceIndexed.$message.success(componentInstanceIndexed.$t("customReport.designerExported"));
              iteratorStateDetailed.next = 13;
              break;
            case 10:
              iteratorStateDetailed.prev = 10;
              iteratorStateDetailed.t0 = iteratorStateDetailed.catch(4);
              componentInstanceIndexed.$message.error(iteratorStateDetailed.t0.message || componentInstanceIndexed.$t("customReport.designerExportFailed"));
            case 13:
            case "end":
              return iteratorStateDetailed.stop();
          }
        }, resolveValueEffective, null, [[4, 10]]);
      }))();
    },
    openJsonImport: function () {
      this.$refs.jsonInput && this.$refs.jsonInput.click();
    },
    exportSchemaJson: function () {
      var componentInstanceJoined = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueExpanded() {
        var currentValueTertiaryMessage, currentValueTertiaryTask, currentValueTertiaryStep, currentValueTertiaryFrame;
        return regeneratorRuntime.a().wrap(function (iteratorStateEffective) {
          for (;;) switch (iteratorStateEffective.prev = iteratorStateEffective.next) {
            case 0:
              return iteratorStateEffective.next = 2, componentInstanceJoined.save();
            case 2:
              if (iteratorStateEffective.sent) {
                iteratorStateEffective.next = 4;
                break;
              }
              return iteratorStateEffective.abrupt("return");
            case 4:
              currentValueTertiaryMessage = JSON.stringify(componentInstanceJoined.schema || {}, null, 2);
              currentValueTertiaryTask = new Blob([currentValueTertiaryMessage], {
                type: "application/json;charset=utf-8"
              });
              currentValueTertiaryStep = window.URL.createObjectURL(currentValueTertiaryTask);
              (currentValueTertiaryFrame = document.createElement("a")).href = currentValueTertiaryStep;
              currentValueTertiaryFrame.download = "".concat((componentInstanceJoined.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".json");
              document.body.appendChild(currentValueTertiaryFrame);
              currentValueTertiaryFrame.click();
              document.body.removeChild(currentValueTertiaryFrame);
              window.setTimeout(function () {
                return window.URL.revokeObjectURL(currentValueTertiaryStep);
              }, 0);
            case 14:
            case "end":
              return iteratorStateEffective.stop();
          }
        }, resolveValueExpanded);
      }))();
    },
    importSchemaJson: function (nodeEvent) {
      var componentInstanceKeyed = this,
        targetValue = nodeEvent.target,
        selectedValueDenary = targetValue.files && targetValue.files[0];
      if (selectedValueDenary) {
        if (selectedValueDenary.size > 8388608) return targetValue.value = "", void this.$message.error(this.$t("customReport.designerExcelSizeLimit"));
        var fileReaderInstanceSecondary = new FileReader();
        fileReaderInstanceSecondary.onload = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueExtended() {
          var currentValueTertiaryTab;
          return regeneratorRuntime.a().wrap(function (iteratorStateExpanded) {
            for (;;) switch (iteratorStateExpanded.prev = iteratorStateExpanded.next) {
              case 0:
                return iteratorStateExpanded.prev = 0, currentValueTertiaryTab = JSON.parse(String(fileReaderInstanceSecondary.result || "{}")), reportTemplateWorkbook.normalizeReportTemplate(currentValueTertiaryTab), reportTemplateWorkbook.validateReportTemplate(currentValueTertiaryTab), componentInstanceKeyed.clearRefreshTimer(), componentInstanceKeyed.invalidatePreview(), componentInstanceKeyed.schema = currentValueTertiaryTab, componentInstanceKeyed.schemeParameterValues = {}, componentInstanceKeyed.selectedSchemeUuid = void 0, componentInstanceKeyed.parameters = componentInstanceKeyed.normaliseParameters(currentValueTertiaryTab.parameters), componentInstanceKeyed.conditionRules = componentInstanceKeyed.normaliseConditionRules(currentValueTertiaryTab.conditionalRules), componentInstanceKeyed.dataset = currentValueTertiaryTab.dataset || componentInstanceKeyed.dataset, componentInstanceKeyed.datasetOptions = extendsHelper(extendsHelper({}, handleAction()), currentValueTertiaryTab.datasetOptions || {}), componentInstanceKeyed.runtimeOptions = extendsHelper({
                  autoRefresh: false,
                  refreshSeconds: 10
                }, currentValueTertiaryTab.runtime || {}), componentInstanceKeyed.printOptions = extendsHelper(extendsHelper({}, {
                  paperSize: "A4",
                  orientation: "landscape",
                  repeatHeader: true,
                  rowsPerPage: 0,
                  headerText: "",
                  footerText: ""
                }), currentValueTertiaryTab.print || {}), componentInstanceKeyed.images = Array.isArray(currentValueTertiaryTab.images) ? currentValueTertiaryTab.images : [], componentInstanceKeyed.charts = Array.isArray(currentValueTertiaryTab.charts) ? currentValueTertiaryTab.charts : [], componentInstanceKeyed.editor && componentInstanceKeyed.editor.destroy(), componentInstanceKeyed.editor = null, componentInstanceKeyed.editorReady = false, iteratorStateExpanded.next = 22, componentInstanceKeyed.loadFields();
              case 22:
                return iteratorStateExpanded.next = 24, componentInstanceKeyed.loadPreviewRows();
              case 24:
                return iteratorStateExpanded.next = 26, componentInstanceKeyed.$nextTick();
              case 26:
                return iteratorStateExpanded.next = 28, componentInstanceKeyed.mountEditor();
              case 28:
                componentInstanceKeyed.scheduleRefresh();
                componentInstanceKeyed.$message.success(componentInstanceKeyed.$t("customReport.designerJsonImported"));
                iteratorStateExpanded.next = 35;
                break;
              case 32:
                iteratorStateExpanded.prev = 32;
                iteratorStateExpanded.t0 = iteratorStateExpanded.catch(0);
                componentInstanceKeyed.$message.error(iteratorStateExpanded.t0.message || componentInstanceKeyed.$t("customReport.designerJsonImportFailed"));
              case 35:
                return iteratorStateExpanded.prev = 35, targetValue.value = "", iteratorStateExpanded.finish(35);
              case 38:
              case "end":
                return iteratorStateExpanded.stop();
            }
          }, resolveValueExtended, null, [[0, 32, 35, 38]]);
        }));
        fileReaderInstanceSecondary.onerror = function () {
          targetValue.value = "";
          componentInstanceKeyed.$message.error(componentInstanceKeyed.$t("customReport.designerJsonReadFailed"));
        };
        fileReaderInstanceSecondary.readAsText(selectedValueDenary, "utf-8");
      }
    },
    openImageImport: function () {
      this.$refs.imageInput && this.$refs.imageInput.click();
    },
    insertImageFile: function (eventSecondary) {
      var componentInstanceLinked = this,
        targetValueSecondary = eventSecondary.target,
        selectedValueAuxiliary = targetValueSecondary.files && targetValueSecondary.files[0];
      if (selectedValueAuxiliary) {
        if (this.images.reduce(function (accumulatorTertiary, currentItemTertiary) {
          return accumulatorTertiary + 0.75 * String(currentItemTertiary.dataUrl || "").length;
        }, 0) + selectedValueAuxiliary.size > 5242880) return this.$message.warning(this.$t("customReport.designerImageSizeLimit")), void (targetValueSecondary.value = "");
        var fileReaderInstanceTertiary = new FileReader();
        fileReaderInstanceTertiary.onload = function () {
          componentInstanceLinked.editor && componentInstanceLinked.editor.insertImage && (componentInstanceLinked.editor.insertImage(fileReaderInstanceTertiary.result, selectedValueAuxiliary.name), componentInstanceLinked.$message.success(componentInstanceLinked.$t("customReport.designerImageInserted")));
          targetValueSecondary.value = "";
        };
        fileReaderInstanceTertiary.onerror = function () {
          componentInstanceLinked.$message.error(componentInstanceLinked.$t("customReport.designerImageReadFailed"));
          targetValueSecondary.value = "";
        };
        fileReaderInstanceTertiary.readAsDataURL(selectedValueAuxiliary);
      }
    },
    scheduleRefresh: function () {
      var componentInstanceLocal = this;
      if (this.clearRefreshTimer(), this.runtimeOptions.autoRefresh) {
        var minValue = Math.min(Math.max(Number(this.runtimeOptions.refreshSeconds) || 10, 1), 3600);
        this.refreshTimer = window.setInterval(function () {
          componentInstanceLocal.previewLoading || componentInstanceLocal.loadPreviewRows();
        }, 1000 * minValue);
      }
    },
    clearRefreshTimer: function () {
      this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    preview: function () {
      var componentInstanceMapped = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueFallback() {
        var currentValueQuaternaryEntry, currentValueQuaternaryRecord;
        return regeneratorRuntime.a().wrap(function (iteratorStateExtended) {
          for (;;) switch (iteratorStateExtended.prev = iteratorStateExtended.next) {
            case 0:
              return iteratorStateExtended.next = 2, componentInstanceMapped.save();
            case 2:
              iteratorStateExtended.sent && (currentValueQuaternaryEntry = {
                path: "/CustomReportPreview/".concat(componentInstanceMapped.report.uuid)
              }, (currentValueQuaternaryRecord = window.open("about:blank", "_blank")) && (currentValueQuaternaryRecord.opener = null), currentValueQuaternaryRecord && !currentValueQuaternaryRecord.closed ? currentValueQuaternaryRecord.location.replace(componentInstanceMapped.$router.resolve(currentValueQuaternaryEntry).href) : componentInstanceMapped.$router.push(currentValueQuaternaryEntry));
            case 4:
            case "end":
              return iteratorStateExtended.stop();
          }
        }, resolveValueFallback);
      }))();
    }
  }
};</script>
<style>
.report-workbench[data-v-008d4866]{--cr-border:#dfe7e9;--cr-panel:#fff;--cr-text:#2b3b44;--cr-muted:#7d8c93;--cr-accent:#0f8a80;display:-webkit-box;display:-ms-flexbox;display:flex;width:100%;min-width:0;height:100vh;min-height:0;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;overflow:hidden;color:var(--cr-text);background:#eef2f3}.designer-topbar[data-v-008d4866]{min-height:52px;-ms-flex:0 0 52px;flex:0 0 52px;-ms-flex-align:center;gap:14px;padding:8px 16px;background:var(--cr-panel);border-bottom:1px solid var(--cr-border);-webkit-box-shadow:0 1px 3px rgba(24,46,55,.05);box-shadow:0 1px 3px rgba(24,46,55,.05)}.designer-topbar[data-v-008d4866],.designer-brand[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-flex:0;-webkit-box-align:center;align-items:center}.designer-brand[data-v-008d4866]{min-width:0;-ms-flex:0 1 300px;flex:0 1 300px;-ms-flex-align:center;gap:10px}.designer-back[data-v-008d4866]{width:32px;height:32px;padding:0;border-radius:6px;color:#5a6a72}.designer-back[data-v-008d4866]:hover{color:var(--cr-accent);border-color:#9bd4ce;background:#eef8f6}.designer-title[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;min-width:0;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;line-height:1.3}.designer-title-name[data-v-008d4866]{overflow:hidden;color:#21343c;font-size:14px;font-weight:600;text-overflow:ellipsis;white-space:nowrap}.designer-title-meta[data-v-008d4866]{margin-top:1px;overflow:hidden;color:var(--cr-muted);font-size:11px;text-overflow:ellipsis;white-space:nowrap}.designer-menus[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;height:34px;min-width:0;-webkit-box-flex:0;-ms-flex:0 1 auto;flex:0 1 auto;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;gap:2px;margin:0 auto;padding:0 6px;border:1px solid #e8edef;border-radius:6px;background:#f8fbfb}.designer-menus[data-v-008d4866] .ant-btn{height:30px;padding:0 11px;border-radius:5px;color:#3d5058;font-size:13px;line-height:30px}.designer-menus[data-v-008d4866] .ant-btn:focus,.designer-menus[data-v-008d4866] .ant-btn:hover{color:var(--cr-accent);background:#eef8f6}.designer-menus[data-v-008d4866] .anticon-down{margin-left:5px;color:#8b9aa1;font-size:9px}.designer-quick-actions[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px}.designer-quick-actions[data-v-008d4866] .ant-btn{height:32px;padding:0 14px;border-radius:5px;font-size:13px}.designer-quick-actions[data-v-008d4866] .ant-btn-primary{-webkit-box-shadow:0 2px 6px rgba(15,138,128,.2);box-shadow:0 2px 6px rgba(15,138,128,.2)}.designer-body[data-v-008d4866]{position:relative;display:grid;width:100%;min-width:0;min-height:0;-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;grid-template-columns:var(--report-left-pane) 6px minmax(0,1fr) 6px var(--report-right-pane);overflow:hidden}.report-explorer[data-v-008d4866],.report-properties[data-v-008d4866]{min-width:0;overflow:auto;background:#fff;-webkit-box-sizing:border-box;box-sizing:border-box}.report-explorer[data-v-008d4866]{grid-column:1;border-right:1px solid #dbe3e0}.report-properties[data-v-008d4866]{width:auto;grid-column:5;border-left:1px solid #dbe3e0}.side-heading[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:42px;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:8px;padding:0 8px 0 14px;border-bottom:1px solid #edf1f2;color:#35474f;font-size:12px;font-weight:700;letter-spacing:.2px}.side-heading[data-v-008d4866] .ant-btn{width:24px;height:24px;padding:0;color:#6f7f86;line-height:22px}.side-heading[data-v-008d4866] .ant-btn:hover{color:#087f78;background:#edf7f5}.parameter-editor[data-v-008d4866]{padding:0 12px 12px}.parameter-editor-toolbar[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;margin-bottom:8px;color:#748089;font-size:11px}.parameter-editor-list[data-v-008d4866]{display:grid;gap:8px}.parameter-editor-item[data-v-008d4866]{padding:8px;border:1px solid #e1e7e5;background:#fff}.parameter-editor-row[data-v-008d4866]{display:grid;grid-template-columns:minmax(0,1fr) 96px 28px;gap:5px;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.parameter-editor-row:not(.parameter-editor-row-secondary)>.ant-input[data-v-008d4866]:first-child{grid-column:1/-1}.parameter-editor-row-secondary[data-v-008d4866]{grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;margin-top:6px}.parameter-editor-row[data-v-008d4866] .ant-input,.parameter-editor-row[data-v-008d4866] .ant-select{min-width:0}.condition-editor-item[data-v-008d4866]{padding:8px;border:1px solid #e1e7e5;background:#fff}.condition-editor-row[data-v-008d4866]{display:grid;grid-template-columns:minmax(0,1fr) 112px;gap:6px}.condition-editor-value[data-v-008d4866]{margin-top:6px}.condition-editor-style[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;margin-top:7px;color:#59666f;font-size:11px}.condition-editor-style label[data-v-008d4866]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:3px;cursor:pointer}.condition-editor-style input[type=color][data-v-008d4866]{width:22px;height:22px;padding:1px;border:1px solid #d7dfdf;background:#fff;cursor:pointer}.scheme-controls[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px}.scheme-label[data-v-008d4866]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;color:#7a8991;font-size:12px;white-space:nowrap}.scheme-controls>.ant-select[data-v-008d4866]{width:180px}.scheme-controls[data-v-008d4866] .ant-btn,.scheme-controls[data-v-008d4866] .ant-select-selection--single{height:32px;line-height:30px}.explorer-dataset[data-v-008d4866]{min-height:42px;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:6px;padding:0 8px 0 14px;border-bottom:1px solid #edf1f2;color:#35474f;background:#f8fbfa;font-size:12px;font-weight:600}.explorer-dataset[data-v-008d4866],.explorer-dataset-name[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;overflow:hidden}.explorer-dataset-name[data-v-008d4866]{min-width:0;gap:7px;text-overflow:ellipsis;white-space:nowrap}.explorer-dataset .anticon[data-v-008d4866]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;color:#178b83}.explorer-dataset[data-v-008d4866] .ant-btn{width:24px;height:24px;padding:0;color:#6f7f86;line-height:22px}.panel-resizer[data-v-008d4866]{position:relative;z-index:10;width:6px;cursor:col-resize;background:transparent}.panel-resizer[data-v-008d4866]:after{position:absolute;top:0;bottom:0;left:2px;width:1px;content:"";background:transparent;-webkit-transition:background .12s ease;transition:background .12s ease}.panel-resizer[data-v-008d4866]:hover:after,.report-panel-resizing .panel-resizer[data-v-008d4866]:after{background:#16a39a}.panel-resizer-left[data-v-008d4866]{grid-column:2}.panel-resizer-right[data-v-008d4866]{grid-column:4}.collapsed-panel-toggle[data-v-008d4866]{z-index:12;-ms-flex-item-align:start;align-self:start;width:22px;height:46px;margin-top:10px;padding:0;border:1px solid #d7e1e2;border-radius:0 5px 5px 0;color:#5c6d74;background:#fff;-webkit-box-shadow:1px 2px 5px rgba(32,57,62,.08);box-shadow:1px 2px 5px rgba(32,57,62,.08);cursor:pointer}.collapsed-panel-toggle[data-v-008d4866]:hover{color:var(--cr-accent);border-color:#83c8c1;background:#f1faf8}.collapsed-panel-toggle-left[data-v-008d4866]{grid-column:1;justify-self:start}.collapsed-panel-toggle-right[data-v-008d4866]{grid-column:5;justify-self:end;border-radius:5px 0 0 5px}.explorer-tabs[data-v-008d4866] .ant-tabs-bar{margin:0 12px 8px}.explorer-tabs[data-v-008d4866] .ant-tabs-tab{padding:9px 10px;font-size:12px}.explorer-object[data-v-008d4866]{margin-top:0}.field-search[data-v-008d4866]{display:block;width:calc(100% - 24px);margin:0 12px 8px}.field-search[data-v-008d4866] .ant-input{height:30px;border-radius:4px}.field-heading small[data-v-008d4866]{margin-left:2px;color:#8b979b;font-size:11px;font-weight:400}.field-heading[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between}.field-heading .ant-btn[data-v-008d4866]{padding:0 5px}.resource-field[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:32px;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;padding:5px 14px;color:#4a5963;cursor:pointer;-webkit-transition:background .12s ease,color .12s ease;transition:background .12s ease,color .12s ease}.resource-field[data-v-008d4866]:hover{color:#167b76;background:#eef7f6}.resource-field span[data-v-008d4866]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.resource-field[data-v-008d4866] .anticon{color:#41a39c}.formula-tools[data-v-008d4866]{display:grid;gap:8px;padding:12px}.formula-doc[data-v-008d4866]{display:grid;gap:6px;padding:10px;border:1px solid #e8eef0;border-radius:6px;background:#fbfcfd}.formula-doc-name[data-v-008d4866]{margin:0;color:#35474f;font-size:13px;font-weight:600}.formula-doc-group[data-v-008d4866]{margin-left:8px;color:#8a99a1;font-size:11px;font-weight:400}.formula-doc-syntax[data-v-008d4866]{-ms-flex-item-align:start;align-self:flex-start;padding:4px 6px;border-radius:3px;background:#eef4f6;color:#17a197;font-size:11px;word-break:break-all}.formula-doc-desc[data-v-008d4866]{margin:0;color:#5d6d76;font-size:12px;line-height:1.6}.formula-doc-note[data-v-008d4866]{margin:0;color:#b07a2a;font-size:11px;line-height:1.6}.designer-center[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;min-width:0;min-height:0;grid-column:3;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;overflow:hidden}.source-panel[data-v-008d4866]{display:grid;width:100%;min-width:0;gap:14px;padding:0;-webkit-box-sizing:border-box;box-sizing:border-box;background:transparent}.source-head[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:40px;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:14px;padding:0 14px 12px;border-bottom:1px solid #e9eef1}.source-head-main[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;min-width:0;-webkit-box-align:baseline;-ms-flex-align:baseline;align-items:baseline;gap:10px}.source-head-title[data-v-008d4866]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;color:#23363f;font-size:13px;font-weight:600}.source-context[data-v-008d4866]{min-width:0;overflow:hidden;color:#7a8991;font-size:12px;text-overflow:ellipsis;white-space:nowrap}.source-section[data-v-008d4866]{padding:14px;border:1px solid #e8eef0;border-radius:6px;background:#fbfcfd}.source-section-head[data-v-008d4866]{min-height:32px;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:14px}.source-section-head[data-v-008d4866],.source-section-title[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;margin-bottom:12px}.source-section-title[data-v-008d4866]{gap:7px;color:#35474f;font-size:12px;font-weight:600}.source-section-title[data-v-008d4866]:before{width:3px;height:12px;border-radius:2px;background:#17a197;content:""}.source-section-head .source-section-title[data-v-008d4866]{margin-bottom:0}.dataset-select[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;min-width:0;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px}.dataset-select label[data-v-008d4866]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;margin:0;color:#5b6a73;font-size:12px;line-height:32px}.dataset-select[data-v-008d4866] .ant-select{width:180px;height:32px!important}.dataset-select[data-v-008d4866] .ant-select-selection{height:32px;min-height:32px;max-height:32px;-webkit-box-sizing:border-box;box-sizing:border-box}.dataset-select[data-v-008d4866] .ant-select-selection--single{height:32px;line-height:30px}.dataset-select[data-v-008d4866] .ant-select-selection__rendered{line-height:30px}.summary-controls[data-v-008d4866]{display:grid;width:100%;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.summary-control[data-v-008d4866]{display:grid;min-width:0;grid-template-rows:18px 32px;-ms-flex-line-pack:start;align-content:start}.summary-control label[data-v-008d4866]{display:block;height:18px;margin:0 0 2px;color:#5b6a73;font-size:12px;line-height:18px}.summary-controls[data-v-008d4866] .ant-select{display:block;width:100%;height:32px!important}.summary-controls[data-v-008d4866] .ant-select-selection{height:32px;min-height:32px;max-height:32px;-webkit-box-sizing:border-box;box-sizing:border-box}.summary-controls[data-v-008d4866] .ant-select-selection--single{height:32px;line-height:30px}.summary-controls[data-v-008d4866] .ant-select-selection__rendered{line-height:30px}.preview-count[data-v-008d4866]{color:#697982;font-size:12px;white-space:nowrap}.source-modal-footer[data-v-008d4866]{min-height:52px;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:12px;margin-top:16px;padding:12px 14px 0;border-top:1px solid #e6ecef}.source-modal-footer[data-v-008d4866],.source-modal-actions[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.source-modal-actions[data-v-008d4866]{gap:8px}.source-modal-actions[data-v-008d4866] .ant-btn{height:32px;padding:0 18px;border-radius:4px}.editor-panel[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;min-width:0;min-height:0;-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;overflow:hidden;background:#e8edf0}.editor-caption[data-v-008d4866]{height:34px;-webkit-box-flex:0;-ms-flex:0 0 34px;flex:0 0 34px;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:8px;padding:0 12px;color:#46545d;background:#f9fbfb;border-bottom:1px solid #dde5e7;font-size:12px;font-weight:600}.editor-caption[data-v-008d4866],.editor-caption-title[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.editor-caption-title[data-v-008d4866]{gap:7px}.sheet-tools[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:4px}.sheet-tools[data-v-008d4866] .ant-btn{width:28px;height:26px;padding:0;border-radius:4px;color:#59676d;line-height:24px}.sheet-tools[data-v-008d4866] .ant-btn:hover{color:#147d77}.editor-surface[data-v-008d4866]{position:relative;min-height:0;-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;overflow:hidden}.editor-stage[data-v-008d4866]{position:absolute;inset:0;overflow:hidden}.univer-container[data-v-008d4866]{position:absolute;z-index:1;inset:0;width:100%;height:100%}.chart-overlay-host[data-v-008d4866]{position:absolute;z-index:30;inset:0;pointer-events:none}.editor-loading[data-v-008d4866]{position:absolute;z-index:40;top:50%;left:50%;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:12px;color:#6f7c84;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}.chart-tools[data-v-008d4866]{padding:0 12px 16px}.chart-tools-controls[data-v-008d4866]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.chart-tools-controls>.ant-input[data-v-008d4866],.chart-tools-controls>.ant-select[data-v-008d4866]{width:100%;min-width:0}.chart-tools-controls>.ant-btn[data-v-008d4866],.chart-tools-controls>.ant-checkbox-wrapper[data-v-008d4866]{grid-column:1/-1}.chart-list[data-v-008d4866]{display:grid;gap:5px;margin-top:12px;padding-top:12px;border-top:1px solid #e4e9e7}.chart-list[data-v-008d4866] .ant-btn{width:100%;overflow:hidden;text-align:left;text-overflow:ellipsis}.property-form[data-v-008d4866]{padding:0 12px 14px}.property-form[data-v-008d4866] .ant-form-item{margin-bottom:12px}.property-form[data-v-008d4866] .ant-form-item-label{padding:0 0 3px;line-height:18px}.property-form[data-v-008d4866] .ant-form-item-label label{color:#5b6a73;font-size:11px}.property-form[data-v-008d4866] .ant-input-number,.property-form[data-v-008d4866] .ant-select{width:100%}.property-form[data-v-008d4866] .ant-input,.property-form[data-v-008d4866] .ant-input-number,.property-form[data-v-008d4866] .ant-select-selection{height:28px;-webkit-box-sizing:border-box;box-sizing:border-box;border-radius:4px}.property-form[data-v-008d4866] .ant-select-selection--single,.property-form[data-v-008d4866] .ant-select-selection__rendered{line-height:26px}.property-form[data-v-008d4866] .ant-input-number-input{height:26px}.property-form textarea.ant-input[data-v-008d4866]{height:auto;padding:4px 8px;line-height:18px}.property-form[data-v-008d4866] .ant-radio-button-wrapper{height:28px;line-height:26px}.property-form[data-v-008d4866] .ant-switch+.ant-input-number{width:96px;margin-left:8px}.property-form[data-v-008d4866] .ant-radio-group{display:-webkit-box;display:-ms-flexbox;display:flex}.property-form[data-v-008d4866] .ant-radio-button-wrapper{-webkit-box-flex:1;-ms-flex:1;flex:1;text-align:center}.runtime-refresh-control[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px}.runtime-refresh-control[data-v-008d4866] .ant-input-number{width:92px}.property-suffix[data-v-008d4866]{margin-left:5px;color:#748089;font-size:11px}.report-properties[data-v-008d4866] .ant-tabs-bar{margin:0 12px 10px}.report-properties[data-v-008d4866] .ant-tabs-nav{max-width:100%}.report-properties[data-v-008d4866] .ant-tabs-tab{padding:9px 7px;font-size:12px;white-space:nowrap}.report-properties[data-v-008d4866] .ant-input-number,.report-properties[data-v-008d4866] .ant-input:not(textarea),.report-properties[data-v-008d4866] .ant-select-selection{height:28px;-webkit-box-sizing:border-box;box-sizing:border-box;border-radius:4px}.report-properties[data-v-008d4866] textarea.ant-input{height:auto}.report-properties[data-v-008d4866] .ant-select-selection--single,.report-properties[data-v-008d4866] .ant-select-selection__rendered{line-height:26px}.report-properties[data-v-008d4866] .ant-select-selection--multiple{height:28px;overflow:hidden;padding:1px 24px 1px 4px}.report-properties[data-v-008d4866] .ant-select-selection--multiple .ant-select-selection__rendered{height:24px;line-height:24px}.report-properties[data-v-008d4866] .ant-select-selection--multiple .ant-select-selection__choice{height:22px;margin-top:1px;line-height:20px}.report-properties[data-v-008d4866] .ant-input-number-input{height:26px}.report-properties[data-v-008d4866] .ant-btn:not(.ant-btn-link){height:28px;padding:0 11px;border-radius:4px;font-size:12px;line-height:26px}.hidden-file-input[data-v-008d4866]{display:none}.ai-prompt-tip[data-v-008d4866]{margin-bottom:10px}.ai-pending-images[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:8px;margin-top:8px}.ai-pending-image[data-v-008d4866]{position:relative;width:56px;height:56px;border-radius:6px;overflow:hidden;border:1px solid #e3e9ec;background:#f6f8f9}.ai-pending-image img[data-v-008d4866]{width:100%;height:100%;-o-object-fit:cover;object-fit:cover;display:block}.ai-pending-image-remove[data-v-008d4866]{position:absolute;top:-6px;right:-6px;font-size:12px;color:#fff;background:rgba(0,0,0,.55);border-radius:50%;padding:2px;cursor:pointer}.ai-context-row[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;gap:8px;margin-top:8px;font-size:12px;line-height:1.6}.ai-context-label[data-v-008d4866]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;color:#5f6b7a}.ai-context-value[data-v-008d4866]{color:#8c98a8}.ai-actions[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;margin-top:12px}.ai-applied[data-v-008d4866]{font-size:12px;color:#389e0d}.ai-error[data-v-008d4866]{margin-top:12px}.ai-divider[data-v-008d4866]{margin:16px 0 12px;font-size:13px}.ai-plan-summary[data-v-008d4866]{-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:12px;-ms-flex-wrap:wrap;flex-wrap:wrap}.ai-plan-summary[data-v-008d4866],.ai-plan-title[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:baseline;-ms-flex-align:baseline;align-items:baseline}.ai-plan-title[data-v-008d4866]{gap:8px}.ai-plan-desc[data-v-008d4866]{font-size:12px;color:#8c98a8}.ai-plan-layout[data-v-008d4866]{font-size:11px;line-height:1.7;padding:0 6px;border:1px solid #b5d4f4;border-radius:3px;color:#185fa5;white-space:nowrap}.ai-plan-stats[data-v-008d4866]{font-size:12px;color:#5f6b7a}.ai-plan-json[data-v-008d4866]{margin:10px 0 0;padding:10px 12px;max-height:260px;overflow:auto;background:#f6f8fa;border:1px solid #e3e8ee;border-radius:4px;font-family:Consolas,Monaco,monospace;font-size:12px;line-height:1.5;white-space:pre-wrap;word-break:break-all}.ai-plan-notes[data-v-008d4866]{margin-top:8px;font-size:12px;color:#5f6b7a}.ai-apply-button[data-v-008d4866]{margin-top:12px}.ai-apply-hint[data-v-008d4866]{margin:6px 0 0;font-size:12px;color:#8c98a8}@media (max-width:1280px){.designer-brand[data-v-008d4866]{-ms-flex-preferred-size:220px;flex-basis:220px}.designer-quick-actions[data-v-008d4866] .ant-btn{padding:0 10px}}@media (max-width:1180px){.designer-topbar[data-v-008d4866]{gap:8px}.designer-brand[data-v-008d4866]{-ms-flex-preferred-size:190px;flex-basis:190px}.designer-menus[data-v-008d4866]{-webkit-box-pack:start;-ms-flex-pack:start;justify-content:flex-start;overflow-x:auto}.designer-body[data-v-008d4866]{grid-template-columns:var(--report-left-pane) minmax(0,1fr);grid-template-rows:minmax(560px,1fr) auto;overflow:auto}.report-explorer[data-v-008d4866]{grid-column:1;grid-row:1}.designer-center[data-v-008d4866]{grid-column:2;grid-row:1}.report-properties[data-v-008d4866]{width:auto;grid-column:1/-1;grid-row:2;border-top:1px solid #d8dee4;border-left:0}.panel-resizer[data-v-008d4866]{display:none}.collapsed-panel-toggle[data-v-008d4866]{position:absolute;display:block;top:0}.collapsed-panel-toggle-left[data-v-008d4866]{left:0}.collapsed-panel-toggle-right[data-v-008d4866]{right:0}}@media (max-width:900px){.designer-title[data-v-008d4866]{display:none}.designer-brand[data-v-008d4866]{-ms-flex-preferred-size:auto;flex-basis:auto}.designer-quick-actions[data-v-008d4866] .ant-btn span{display:none}.designer-quick-actions[data-v-008d4866] .ant-btn{width:32px;padding:0}}@media (max-width:760px){.report-workbench[data-v-008d4866]{height:auto;min-height:0;overflow:visible}.designer-topbar[data-v-008d4866]{padding:8px}.designer-menus[data-v-008d4866]{width:100%;-webkit-box-pack:start;-ms-flex-pack:start;justify-content:flex-start;overflow-x:auto}.designer-body[data-v-008d4866]{display:-webkit-box;display:-ms-flexbox;display:flex;height:auto;min-height:0;-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;overflow:visible}.report-explorer[data-v-008d4866]{max-height:240px;border-right:0;border-bottom:1px solid #d8dee4}.designer-center[data-v-008d4866]{min-height:0}.source-head[data-v-008d4866],.source-section-head[data-v-008d4866]{-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.source-section-head[data-v-008d4866]{gap:8px}.dataset-select[data-v-008d4866]{width:100%}.dataset-select[data-v-008d4866] .ant-select{width:auto;-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto}.source-modal-footer[data-v-008d4866]{-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.source-modal-actions[data-v-008d4866]{width:100%;-webkit-box-pack:end;-ms-flex-pack:end;justify-content:flex-end}.summary-controls[data-v-008d4866]{width:100%;grid-template-columns:repeat(2,minmax(0,1fr))}.editor-panel[data-v-008d4866]{min-height:520px}.editor-surface[data-v-008d4866]{min-height:480px}.chart-tools-controls[data-v-008d4866]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:560px){.summary-controls[data-v-008d4866]{grid-template-columns:1fr}.preview-count[data-v-008d4866]{white-space:normal}}
</style>

