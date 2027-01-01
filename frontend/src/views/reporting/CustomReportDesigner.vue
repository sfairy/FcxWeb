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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as module_447a from "@/utils/modules/UniverReportEditor";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import ReportQueryControlsComponent from "@/components/report/ReportQueryControls.vue";
import CustomReportExternalControlsComponent from "@/components/report/CustomReportExternalControls.vue";
import CustomReportDataSourceManagerComponent from "@/components/report/CustomReportDataSourceManager.vue";
import IndexComponent from "@/views/reporting/Reporting.vue";
import moment from "moment";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as historyDataSeries from "@/utils/modules/HistoryDataSeries";
import * as reportTemplateWorkbook from "@/utils/modules/ReportTemplateWorkbook";
import * as reportBindingUtils from "@/utils/modules/ReportBindingUtils";
const computedValue: any = moment;
var handleAction = function(this: any) {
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
  itemList: any[] = [{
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
import * as reportparametersMod from "@/features/reporting/shared/ReportParameters";
import * as reportaiplanMod from "@/features/reporting/designer/ReportAiPlan";
import * as reportfieldsMod from "@/features/reporting/designer/ReportFields";
import * as reportpanelayoutMod from "@/features/reporting/designer/ReportPaneLayout";
import * as reportpersistenceMod from "@/features/reporting/designer/ReportPersistence";
export default defineLooseComponent({
  name: "CustomReportDesigner",
  components: {
    ReportQueryControls: ReportQueryControlsComponent,
    CustomReportExternalControls: CustomReportExternalControlsComponent,
    CustomReportDataSourceManager: CustomReportDataSourceManagerComponent,
    CustomReportRuntimePanel: IndexComponent
  },
  data: function(this: any) {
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
    detailRowNumber: function(this: any) {
      return (Number(this.schema && this.schema.bindings && this.schema.bindings.detailRow) || 2) + 1;
    },
    aiContextText: function(this: any) {
      var selectedValue = Array.isArray(this.fields) ? this.fields : [];
      if (!selectedValue.length) return this.$t("customReport.designerAiContextEmpty");
      var joinedText = selectedValue.slice(0, 6).map(function(this: any, entryItem?: any) {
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
    aiPlanCellCount: function(this: any) {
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
    aiPlanLayoutText: function(this: any) {
      var selectedValueTertiary = this.aiPlan && this.aiPlan.layout;
      if (!selectedValueTertiary) return "";
      var normalizedText = String(this.$i18n && this.$i18n.locale || "CN").toUpperCase(),
        computedValueSecondary = normalizedText.indexOf("CN") === 0,
        selectedValueQuaternary = normalizedText.indexOf("TW") >= 0 || normalizedText.indexOf("HANT") >= 0;
      return ({
        rows: selectedValueQuaternary ? "時間縱向明細" : computedValueSecondary ? "时间纵向明细" : "Row detail",
        matrix: selectedValueQuaternary ? "橫向時間矩陣" : computedValueSecondary ? "横向时间矩阵" : "Time matrix",
        panel: selectedValueQuaternary ? "單值看板" : computedValueSecondary ? "单值看板" : "Value panel"
      } as Record<string, any>)[selectedValueTertiary] || selectedValueTertiary;
    },
    aiPlanChartCount: function(this: any) {
      return this.aiPlan && Array.isArray(this.aiPlan.charts) ? this.aiPlan.charts.length : 0;
    },
    aiPlanRuleCount: function(this: any) {
      return this.aiPlan && Array.isArray(this.aiPlan.conditionalRules) ? this.aiPlan.conditionalRules.length : 0;
    },
    aiPlanParamCount: function(this: any) {
      return this.aiPlan && Array.isArray(this.aiPlan.parameters) ? this.aiPlan.parameters.length : 0;
    },
    aiPlanJson: function(this: any) {
      if (!this.aiPlan) return "";
      try {
        return JSON.stringify(this.aiPlan, null, 2);
      } catch (localValue: any) {
        return "";
      }
    },
    formulaCatalogGroups: function(this: any) {
      var itemRecord: Record<string, any> = {
        "统计聚合": this.$t("customReport.designerFormulaGroupStat"),
        "逻辑判断": this.$t("customReport.formulaGroupLogic"),
        "文本处理": this.$t("customReport.formulaGroupText"),
        "日期时间": this.$t("customReport.formulaGroupDateTime"),
        "数学计算": this.$t("customReport.formulaGroupMath"),
        "查找引用": this.$t("customReport.formulaGroupLookup"),
        "点位取值": this.$t("customReport.formulaGroupTagValue"),
        "其他": this.$t("customReport.formulaGroupOther")
      };
      return itemList.map(function(this: any, entryItemSecondary?: any) {
        return extendsHelper(extendsHelper({}, entryItemSecondary), {}, {
          group: itemRecord[entryItemSecondary.group] || entryItemSecondary.group
        });
      });
    },
    catalogTextMap: function(this: any) {
      var resultRecord: any = {};
      return itemList.forEach(function(this: any, entryItemTertiary?: any) {
        return entryItemTertiary.items.forEach(function(this: any, entryItemQuaternary?: any) {
          resultRecord[entryItemQuaternary.syntax] = "".concat(entryItemQuaternary.name, " ").concat(entryItemQuaternary.desc, " ").concat(entryItemQuaternary.syntax).toLowerCase();
        });
      }), resultRecord;
    },
    selectedFormulaDoc: function(this: any) {
      for (var componentInstance = this, numericValue = 0, currentValueSecondary = itemList; numericValue < currentValueSecondary.length; numericValue++) {
        var numericValueValue = currentValueSecondary[numericValue],
          findValue = numericValueValue.items.find(function(this: any, entryItemQuinary?: any) {
            return entryItemQuinary.syntax === componentInstance.formulaDraft;
          });
        if (findValue) return extendsHelper(extendsHelper({}, findValue), {}, {
          group: this.translateFormulaGroup(numericValueValue.group),
          desc: this.translateFormulaDesc(findValue.name, findValue.desc)
        });
      }
      return null;
    },
    selectedFormulaSyntax: function(this: any) {
      return this.selectedFormulaDoc ? this.adaptFormulaRows(this.selectedFormulaDoc.syntax) : "";
    },
    filteredFields: function(this: any) {
      var normalizedTextSecondary = this.fieldSearch.trim().toLowerCase();
      return normalizedTextSecondary ? this.fields.filter(function(this: any, entryItemSenary?: any) {
        return "".concat(entryItemSenary.label || "", " ").concat(entryItemSenary.name || "").toLowerCase().includes(normalizedTextSecondary);
      }) : this.fields;
    },
    numericFields: function(this: any) {
      return this.fields.filter(function(this: any, entryItemSeptenary?: any) {
        return ["number", "numeric", "integer", "float"].includes(String(entryItemSeptenary.type).toLowerCase());
      });
    },
    datasetLabel: function(this: any) {
      var componentInstanceSecondary = this,
        findValueSecondary = this.datasets.find(function(this: any, entryItemOctonary?: any) {
          return entryItemOctonary.name === componentInstanceSecondary.dataset;
        });
      return findValueSecondary ? findValueSecondary.label || findValueSecondary.name : this.dataset;
    },
    isExternalDataset: function(this: any) {
      return String(this.dataset || "").startsWith("external:");
    },
    periodLabel: function(this: any) {
      var shiftRecord: Record<string, any> = {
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
    versionColumns: function(this: any) {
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
    designerPaneStyle: function(this: any) {
      return {
        "--report-left-pane": this.leftPanelCollapsed ? "0px" : "".concat(this.leftPanelWidth, "px"),
        "--report-right-pane": this.rightPanelCollapsed ? "0px" : "".concat(this.rightPanelWidth, "px")
      };
    }
  },
  watch: {
    "$route.params.uuid": function(this: any) {
      this.initializeDesigner();
    },
    "runtimeOptions.autoRefresh": function(this: any) {
      this.scheduleRefresh();
    },
    "runtimeOptions.refreshSeconds": function(this: any) {
      this.scheduleRefresh();
    }
  },
  mounted: function(this: any) {
    this.restorePanelLayout();
    this.chartDraft.title = this.$t("customReport.designerChartDefault");
    this.initializeDesigner();
  },
  beforeDestroy: function(this: any) {
    this.initializeGeneration += 1;
    this.previewQueryGeneration += 1;
    this.fieldsGeneration += 1;
    this.stopPanelResize();
    this.clearRefreshTimer();
    this.editor && (this.editor.destroy(), this.editor = null);
  },
  methods: {
    restorePanelLayout: function(this: any) {
      return reportpanelayoutMod.restorePanelLayout.apply(this, arguments as any);
    },
    translateFormulaGroup: function(this: any, itemValue?: any) {
      return ({
        "统计聚合": this.$t("customReport.designerFormulaGroupStat"),
        "逻辑判断": this.$t("customReport.formulaGroupLogic"),
        "文本处理": this.$t("customReport.formulaGroupText"),
        "日期时间": this.$t("customReport.formulaGroupDateTime"),
        "数学计算": this.$t("customReport.formulaGroupMath"),
        "查找引用": this.$t("customReport.formulaGroupLookup"),
        "点位取值": this.$t("customReport.formulaGroupTagValue"),
        "其他": this.$t("customReport.formulaGroupOther")
      } as Record<string, any>)[itemValue] || itemValue;
    },
    translateFormulaDesc: function(this: any, currentValue?: any, fieldValue?: any) {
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
      } as Record<string, any>)[currentValue];
      return value3Value && (value3Value[this.$i18n && this.$i18n.locale ? this.$i18n.locale : "CN"] || value3Value.CN) || fieldValue;
    },
    savePanelLayout: function(this: any) {
      return reportpanelayoutMod.savePanelLayout.apply(this, arguments as any);
    },
    refreshEditorLayout: function(this: any) {
      return reportpanelayoutMod.refreshEditorLayout.apply(this, arguments as any);
    },
    togglePanel: function(this: any, entryValue?: any) {
      return reportpanelayoutMod.togglePanel.apply(this, arguments as any);
    },
    startPanelResize: function(this: any, dataValue?: any, event?: any) {
      return reportpanelayoutMod.startPanelResize.apply(this, arguments as any);
    },
    resizePanel: function(this: any, eventInfo?: any) {
      return reportpanelayoutMod.resizePanel.apply(this, arguments as any);
    },
    stopPanelResize: function(this: any) {
      return reportpanelayoutMod.stopPanelResize.apply(this, arguments as any);
    },
    handleDesignerMenu: function(this: any, recordItemSecondary?: any) {
      var componentInstanceTertiary = this,
        requestRecord: Record<string, any> = {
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
          query: function(this: any) {
            componentInstanceTertiary.showDataSourcePanel = true;
          },
          preview: this.preview,
          publish: this.publish,
          sources: function(this: any) {
            return componentInstanceTertiary.$refs.dataSourceManager.open();
          },
          versions: this.openVersions,
          runtime: function(this: any) {
            return componentInstanceTertiary.$refs.runtimePanel.open(componentInstanceTertiary.report.uuid, componentInstanceTertiary.report.name);
          }
        };
      requestRecord[recordItemSecondary.key] && requestRecord[recordItemSecondary.key]();
    },
    initializeDesigner: function(this: any) {
      var componentInstanceQuaternary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var currentValueQuinary: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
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
    load: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var currentValueSenary = arguments,
        componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValueSeptenary: any, currentValueOctonary: any, currentValueNonary: any, currentValueDenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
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
              componentInstanceQuinary.images = Array.isArray(componentInstanceQuinary.schema.images) ? componentInstanceQuinary.schema.images.map(function(this: any, entryItemNonary?: any) {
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
              componentInstanceQuinary.charts = Array.isArray(componentInstanceQuinary.schema.charts) ? componentInstanceQuinary.schema.charts.map(function(this: any, entryItemDenary?: any) {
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
    normaliseParameters: function(this: any, filterValue?: any) {
      return reportparametersMod.normaliseParameters.apply(this, arguments as any);
    },
    serialiseParameters: function(this: any) {
      return reportparametersMod.serialiseParameters.apply(this, arguments as any);
    },
    normaliseConditionRules: function(this: any, optionValue?: any) {
      return reportparametersMod.normaliseConditionRules.apply(this, arguments as any);
    },
    serialiseConditionRules: function(this: any) {
      return reportparametersMod.serialiseConditionRules.apply(this, arguments as any);
    },
    addConditionRule: function(this: any) {
      return reportparametersMod.addConditionRule.apply(this, arguments as any);
    },
    removeConditionRule: function(this: any, inputValue?: any) {
      return reportparametersMod.removeConditionRule.apply(this, arguments as any);
    },
    addParameter: function(this: any) {
      return reportparametersMod.addParameter.apply(this, arguments as any);
    },
    removeParameter: function(this: any, resultValue?: any) {
      return reportparametersMod.removeParameter.apply(this, arguments as any);
    },
    openAiPrompt: function(this: any) {
      this.aiError = "";
      this.aiApplied = "";
      this.aiPendingImages = [];
      this.aiPromptVisible = true;
    },
    onAiPromptEnter: function(this: any, eventPayload?: any) {
      eventPayload && eventPayload.shiftKey || (eventPayload && eventPayload.preventDefault(), this.generateAiReport());
    },
    onAiPaste: function(this: any, eventData?: any) {
      var componentInstanceSenary = this,
        clipboardDataValue = eventData.clipboardData,
        selectedValueQuinary = clipboardDataValue && clipboardDataValue.items;
      if (selectedValueQuinary && selectedValueQuinary.length) {
        for (var itemListSecondary: any[] = [], numericValueSecondary = 0; numericValueSecondary < selectedValueQuinary.length; numericValueSecondary++) {
          var numericValue2Value = selectedValueQuinary[numericValueSecondary];
          if ("file" === numericValue2Value.kind && String(numericValue2Value.type || "").indexOf("image/") === 0) {
            var getAsFileValue = numericValue2Value.getAsFile();
            getAsFileValue && itemListSecondary.push(getAsFileValue);
          }
        }
        itemListSecondary.length && (eventData.preventDefault(), itemListSecondary.forEach(function(this: any, entryItemCombined?: any) {
          return componentInstanceSenary.addAiImageFile(entryItemCombined);
        }));
      }
    },
    aiPickImage: function(this: any) {
      this.aiPendingImages.length >= this.maxImages ? this.$message.warning("最多附带 " + this.maxImages + " 张图片") : this.$refs.aiImageInput && this.$refs.aiImageInput.click();
    },
    onAiImagePicked: function(this: any, eventObject?: any) {
      var componentInstanceSeptenary = this;
      (eventObject && eventObject.target && eventObject.target.files ? Array.from(eventObject.target.files) : []).forEach(function(this: any, entryItemCompact?: any) {
        return componentInstanceSeptenary.addAiImageFile(entryItemCompact);
      });
      eventObject && eventObject.target && (eventObject.target.value = "");
    },
    addAiImageFile: function(this: any, recordData?: any) {
      var componentInstanceOctonary = this;
      if (recordData) {
        if (this.aiPendingImages.length >= this.maxImages) this.$message.warning("最多附带 " + this.maxImages + " 张图片");else {
          if (-1 !== ["image/png", "image/jpeg", "image/gif", "image/webp"].indexOf(recordData.type)) {
            if (recordData.size > this.maxImageBytes) this.$message.warning("单张图片不能超过 4MB，请压缩后重试");else {
              var fileReaderInstance = new FileReader();
              fileReaderInstance.onload = function(this: any) {
                componentInstanceOctonary.aiPendingImages.length >= componentInstanceOctonary.maxImages ? componentInstanceOctonary.$message.warning("最多附带 " + componentInstanceOctonary.maxImages + " 张图片") : componentInstanceOctonary.aiPendingImages.push({
                  id: "ai-img-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
                  name: recordData.name || "image",
                  dataUrl: fileReaderInstance.result
                });
              };
              fileReaderInstance.onerror = function(this: any) {
                return componentInstanceOctonary.$message.error("图片读取失败，请重试");
              };
              fileReaderInstance.readAsDataURL(recordData);
            }
          } else this.$message.warning("只支持 PNG / JPG / GIF / WebP 图片");
        }
      }
    },
    removeAiImage: function(this: any, cellValue?: any) {
      this.aiPendingImages = this.aiPendingImages.filter(function(this: any, entryItemComputed?: any) {
        return entryItemComputed.id !== cellValue;
      });
    },
    buildAiContext: function(this: any) {
      return reportaiplanMod.buildAiContext.apply(this, arguments as any);
    },
    generateAiReport: function(this: any) {
      return reportaiplanMod.generateAiReport.apply(this, arguments as any);
    },
    parseAiPlan: function(this: any, rowValue?: any) {
      return reportaiplanMod.parseAiPlan.apply(this, arguments as any);
    },
    applyAiReport: function(this: any) {
      return reportaiplanMod.applyAiReport.apply(this, arguments as any);
    },
    loadFields: function(this: any) {
      return reportfieldsMod.loadFields.apply(this, arguments as any);
    },
    loadDatasets: function(this: any) {
      var componentInstanceAlternate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(this: any) {
        var currentValueSecondaryItem: any, currentValueSecondaryCandidate: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuinary?: any) {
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
    loadGroups: function(this: any) {
      var componentInstanceBackup = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(this: any) {
        var currentValueSecondaryContext: any, currentValueSecondaryReference: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSenary?: any) {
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
    loadSchemes: function(this: any) {
      var componentInstanceCached = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(this: any) {
        var currentValueSecondarySummary: any, currentValueSecondaryDetail: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSeptenary?: any) {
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
    applyScheme: function(this: any, payloadValue?: any) {
      var componentInstanceCandidate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(this: any) {
        var currentValueSecondaryPayload: any, currentValueSecondaryResponse: any, currentValueSecondaryRequest: any, currentValueSecondaryOption: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateOctonary?: any) {
          for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
            case 0:
              if (currentValueSecondaryPayload = componentInstanceCandidate.schemes.find(function(this: any, entryItemOutgoing?: any) {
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
    openSchemeSave: function(this: any) {
      this.schemeName = "";
      this.schemeSaveVisible = true;
    },
    saveScheme: function(this: any) {
      var componentInstanceCaptured = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(this: any) {
        var currentValueSecondaryState: any, currentValueSecondarySnapshot: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateNonary?: any) {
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
                parameterValues: Object.keys(componentInstanceCaptured.schemeParameterValues || {}).length ? extendsHelper({}, componentInstanceCaptured.schemeParameterValues) : componentInstanceCaptured.parameters.reduce(function(this: any, accumulator?: any, currentItem?: any) {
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
    removeScheme: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var componentInstanceCombined = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
        var currentValueSecondaryHandle: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateDenary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
          for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
            case 0:
              if (currentValueSecondaryHandle = componentInstanceCombined.schemes.find(function(this: any, entryItemPending?: any) {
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
                onOk: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
                  var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(this: any) {
                    var currentValueSecondaryBuffer: any, currentValueSecondaryList: any;
                    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateAuxiliary?: any) {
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
                  return function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
                    return resolvedValue.apply(this, arguments as any);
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
    onDataSourcesChanged: function(this: any) {
      var componentInstanceCompact = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup(this: any) {
        var currentValueSecondaryMap: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateAlternate?: any) {
          for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
            case 0:
              return currentValueSecondaryMap = componentInstanceCompact.dataset, iteratorStateAlternate.next = 3, componentInstanceCompact.loadDatasets();
            case 3:
              if (componentInstanceCompact.datasets.some(function(this: any, entryItemPreferred?: any) {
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
    pruneConditionRules: function(this: any) {
      return reportparametersMod.pruneConditionRules.apply(this, arguments as any);
    },
    applyExternalFields: function(this: any, fieldValueSecondary?: any) {
      return reportfieldsMod.applyExternalFields.apply(this, arguments as any);
    },
    mountEditor: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var currentValueSecondaryGroup = arguments,
        componentInstanceContextual = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached(this: any) {
        var currentValueSecondaryNode: any, currentValueSecondaryField: any, currentValueSecondaryFlag: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateBackup?: any) {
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
                onChartSelect: function(this: any, fieldValueTertiary?: any) {
                  return componentInstanceContextual.selectChart(fieldValueTertiary);
                },
                onChartsChange: function(this: any, fieldValueQuaternary?: any) {
                  componentInstanceContextual.charts = fieldValueQuaternary;
                },
                onImagesChange: function(this: any, fieldValueQuinary?: any) {
                  componentInstanceContextual.images = fieldValueQuinary;
                },
                onWarn: function(this: any, fieldValueSenary?: any) {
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
    changeDataset: function(this: any) {
      return reportfieldsMod.changeDataset.apply(this, arguments as any);
    },
    loadPreviewRows: function(this: any) {
      return reportfieldsMod.loadPreviewRows.apply(this, arguments as any);
    },
    runDatasetQuery: function(this: any) {
      var componentInstanceDetailed = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCombined(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCaptured?: any) {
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
    updatePreviewTransform: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueSeptenary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.datasetOptions;
      if (!this.previewAggregated && this.previewComplete) {
        var reduceValue = this.parameters.reduce(function(this: any, accumulatorSecondary?: any, currentItemSecondary?: any) {
          return void 0 !== currentItemSecondary.defaultValue && "" !== currentItemSecondary.defaultValue && (accumulatorSecondary[currentItemSecondary.name] = currentItemSecondary.defaultValue), accumulatorSecondary;
        }, extendsHelper({}, this.schemeParameterValues));
        this.previewRows = historyDataSeries.buildHistoryDataSeries(this.rawPreviewRows, selectedValueSeptenary).map(function(this: any, entryItemShared?: any) {
          return extendsHelper(extendsHelper({}, entryItemShared), {}, {
            param: reduceValue,
            parameters: reduceValue
          });
        });
        this.editor && "function" == typeof this.editor.updatePreviewRows && this.editor.updatePreviewRows(this.previewRows);
      }
    },
    invalidatePreview: function(this: any) {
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
    insertField: function(this: any, fieldValueSeptenary?: any) {
      this.editor && this.editor.insertField(fieldValueSeptenary);
    },
    insertFormula: function(this: any) {
      this.editor && "function" == typeof this.editor.insertFormula && this.editor.insertFormula(this.adaptFormulaRows(this.formulaDraft));
    },
    adaptFormulaRows: function(this: any, fieldValueOctonary?: any) {
      var detailRowNumberValue = this.detailRowNumber;
      return String(fieldValueOctonary || "").replace(/\b([A-Z]{1,3})3\b/g, function(this: any, leftItem?: any, leftItemSecondary?: any) {
        return "".concat(leftItemSecondary).concat(detailRowNumberValue);
      });
    },
    filterCatalogOption: function(this: any, fieldValueNonary?: any, componentOptionsValue?: any) {
      var selectedValueOctonary = componentOptionsValue && componentOptionsValue.componentOptions && componentOptionsValue.componentOptions.propsData ? componentOptionsValue.componentOptions.propsData.value : "";
      return (this.catalogTextMap[selectedValueOctonary] || "").includes(String(fieldValueNonary || "").trim().toLowerCase());
    },
    freezeRows: function(this: any) {
      this.editor && this.editor.freezeRows && this.editor.freezeRows() || this.$message.info(this.$t("customReport.designerSelectFreezeRow"));
    },
    freezeColumns: function(this: any) {
      this.editor && this.editor.freezeColumns && this.editor.freezeColumns() || this.$message.info(this.$t("customReport.designerSelectFreezeCol"));
    },
    cancelFreeze: function(this: any) {
      this.editor && this.editor.cancelFreeze && this.editor.cancelFreeze();
    },
    insertChart: function(this: any) {
      if (this.editor) try {
        var booleanValue = Boolean(this.selectedChartId),
          selectedValueNonary = this.selectedChartId ? this.editor.updateChart(this.selectedChartId, extendsHelper({}, this.chartDraft)) : this.editor.insertChart(extendsHelper({}, this.chartDraft));
        selectedValueNonary ? (this.charts = this.editor.getCharts(), this.selectedChartId = selectedValueNonary.id, this.chartDraft = extendsHelper(extendsHelper(extendsHelper({}, this.chartDraft), selectedValueNonary), {}, {
          valueFields: selectedValueNonary.valueFields.slice()
        }), this.$message.success(booleanValue ? this.$t("customReport.designerChartUpdated") : this.$t("customReport.designerChartInserted"))) : this.$message.warning(this.$t("customReport.designerSelectArea"));
      } catch (currentValueTertiaryEntry: any) {
        this.$message.error(this.$t("customReport.designerChartInsertFailed"));
      }
    },
    openChartProperties: function(this: any) {
      var componentInstanceEffective = this;
      this.propertyTab = "charts";
      window.innerWidth <= 1180 && this.$nextTick(function(this: any) {
        componentInstanceEffective.$refs.properties && componentInstanceEffective.$refs.properties.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      });
    },
    openReportProperties: function(this: any) {
      var componentInstanceExpanded = this;
      this.propertyTab = "report";
      window.innerWidth <= 1180 && this.$nextTick(function(this: any) {
        componentInstanceExpanded.$refs.properties && componentInstanceExpanded.$refs.properties.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      });
    },
    selectChart: function(this: any, recordItem?: any) {
      recordItem ? (this.propertyTab = "charts", this.selectedChartId = recordItem.id, this.chartDraft = extendsHelper(extendsHelper({}, this.chartDraft), {}, {
        type: recordItem.type || "line",
        title: recordItem.title || "",
        categoryField: recordItem.categoryField || "",
        valueFields: Array.isArray(recordItem.valueFields) ? recordItem.valueFields.slice() : [],
        showLabels: Boolean(recordItem.showLabels)
      })) : this.clearChartSelection();
    },
    selectChartFromPanel: function(this: any, recordInfo?: any) {
      recordInfo ? (this.selectChart(recordInfo), this.editor && "function" == typeof this.editor.selectChart && this.editor.selectChart(recordInfo.id)) : this.clearChartSelection();
    },
    clearChartSelection: function(this: any) {
      this.selectedChartId = "";
      this.chartDraft = {
        type: "line",
        title: "趋势图",
        categoryField: this.chartDraft.categoryField,
        valueFields: [],
        showLabels: false
      };
    },
    save: function(this: any) {
      return reportpersistenceMod.save.apply(this, arguments as any);
    },
    publish: function(this: any) {
      return reportpersistenceMod.publish.apply(this, arguments as any);
    },
    openVersions: function(this: any) {
      return reportpersistenceMod.openVersions.apply(this, arguments as any);
    },
    restoreVersion: function(this: any, recordEntry?: any) {
      return reportpersistenceMod.restoreVersion.apply(this, arguments as any);
    },
    formatDate: function(this: any, fieldValueDenary?: any) {
      return fieldValueDenary ? new Date(fieldValueDenary).toLocaleString() : "-";
    },
    backToList: function(this: any) {
      this.$router.push("/CustomReport");
    },
    copyTemplate: function(this: any) {
      return reportpersistenceMod.copyTemplate.apply(this, arguments as any);
    },
    openImport: function(this: any) {
      this.$refs.importInput && this.$refs.importInput.click();
    },
    importTemplate: function(this: any, eventTarget?: any) {
      return reportpersistenceMod.importTemplate.apply(this, arguments as any);
    },
    exportTemplate: function(this: any) {
      return reportpersistenceMod.exportTemplate.apply(this, arguments as any);
    },
    openJsonImport: function(this: any) {
      this.$refs.jsonInput && this.$refs.jsonInput.click();
    },
    exportSchemaJson: function(this: any) {
      return reportpersistenceMod.exportSchemaJson.apply(this, arguments as any);
    },
    importSchemaJson: function(this: any, nodeEvent?: any) {
      return reportpersistenceMod.importSchemaJson.apply(this, arguments as any);
    },
    openImageImport: function(this: any) {
      this.$refs.imageInput && this.$refs.imageInput.click();
    },
    insertImageFile: function(this: any, eventSecondary?: any) {
      var componentInstanceLinked = this,
        targetValueSecondary = eventSecondary.target,
        selectedValueAuxiliary = targetValueSecondary.files && targetValueSecondary.files[0];
      if (selectedValueAuxiliary) {
        if (this.images.reduce(function(this: any, accumulatorTertiary?: any, currentItemTertiary?: any) {
          return accumulatorTertiary + 0.75 * String(currentItemTertiary.dataUrl || "").length;
        }, 0) + selectedValueAuxiliary.size > 5242880) return this.$message.warning(this.$t("customReport.designerImageSizeLimit")), void (targetValueSecondary.value = "");
        var fileReaderInstanceTertiary = new FileReader();
        fileReaderInstanceTertiary.onload = function(this: any) {
          componentInstanceLinked.editor && componentInstanceLinked.editor.insertImage && (componentInstanceLinked.editor.insertImage(fileReaderInstanceTertiary.result, selectedValueAuxiliary.name), componentInstanceLinked.$message.success(componentInstanceLinked.$t("customReport.designerImageInserted")));
          targetValueSecondary.value = "";
        };
        fileReaderInstanceTertiary.onerror = function(this: any) {
          componentInstanceLinked.$message.error(componentInstanceLinked.$t("customReport.designerImageReadFailed"));
          targetValueSecondary.value = "";
        };
        fileReaderInstanceTertiary.readAsDataURL(selectedValueAuxiliary);
      }
    },
    scheduleRefresh: function(this: any) {
      var componentInstanceLocal = this;
      if (this.clearRefreshTimer(), this.runtimeOptions.autoRefresh) {
        var minValue = Math.min(Math.max(Number(this.runtimeOptions.refreshSeconds) || 10, 1), 3600);
        this.refreshTimer = window.setInterval(function(this: any) {
          componentInstanceLocal.previewLoading || componentInstanceLocal.loadPreviewRows();
        }, 1000 * minValue);
      }
    },
    clearRefreshTimer: function(this: any) {
      this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    preview: function(this: any) {
      var componentInstanceMapped = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueFallback(this: any) {
        var currentValueQuaternaryEntry: any, currentValueQuaternaryRecord: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateExtended?: any) {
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
});
</script>
<style src="@/styles/views/reporting/CustomReportDesigner.css"></style>

