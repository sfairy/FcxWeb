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
import IndexComponent from "@/views/reporting/reporting.vue";
import moment from "moment";
import * as customReportApi from "@/api/services/customReportApi.js";
import * as chartRangeOptions from "@/utils/modules/chartRangeOptions.js";
import * as historyDataSeries from "@/utils/modules/historyDataSeries.js";
import * as reportExcelExporter from "@/utils/modules/reportExcelExporter.js";
import * as reportTemplateWorkbook from "@/utils/modules/reportTemplateWorkbook.js";
import * as reportBindingUtils from "@/utils/modules/reportBindingUtils.js";
import * as bindingExpressionResolver from "@/utils/modules/bindingExpressionResolver.js";
import * as aiApi from "@/api/services/aiApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
      var joinedText = selectedValue.slice(0, 6).map(function (item) {
          return item.label || item.name;
        }).join("、"),
        selectedValue2 = selectedValue.length > 6 ? this.$t("customReport.designerAiContextMore", {
          count: selectedValue.length - 6
        }) : "";
      return this.$t("customReport.designerAiContextValue", {
        count: selectedValue.length,
        fields: joinedText + selectedValue2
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
      var selectedValue3 = this.aiPlan && this.aiPlan.layout;
      if (!selectedValue3) return "";
      var normalizedText = String(this.$i18n && this.$i18n.locale || "CN").toUpperCase(),
        computedValue2 = normalizedText.indexOf("CN") === 0,
        selectedValue4 = normalizedText.indexOf("TW") >= 0 || normalizedText.indexOf("HANT") >= 0;
      return {
        rows: selectedValue4 ? "時間縱向明細" : computedValue2 ? "时间纵向明细" : "Row detail",
        matrix: selectedValue4 ? "橫向時間矩陣" : computedValue2 ? "横向时间矩阵" : "Time matrix",
        panel: selectedValue4 ? "單值看板" : computedValue2 ? "单值看板" : "Value panel"
      }[selectedValue3] || selectedValue3;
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
      return itemList.map(function (item2) {
        return extendsHelper(extendsHelper({}, item2), {}, {
          group: itemRecord[item2.group] || item2.group
        });
      });
    },
    catalogTextMap: function () {
      var resultRecord = {};
      return itemList.forEach(function (item3) {
        return item3.items.forEach(function (item4) {
          resultRecord[item4.syntax] = "".concat(item4.name, " ").concat(item4.desc, " ").concat(item4.syntax).toLowerCase();
        });
      }), resultRecord;
    },
    selectedFormulaDoc: function () {
      for (var componentInstance = this, numericValue = 0, localValue2 = itemList; numericValue < localValue2.length; numericValue++) {
        var numericValueValue = localValue2[numericValue],
          findValue = numericValueValue.items.find(function (item5) {
            return item5.syntax === componentInstance.formulaDraft;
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
      var normalizedText2 = this.fieldSearch.trim().toLowerCase();
      return normalizedText2 ? this.fields.filter(function (item6) {
        return "".concat(item6.label || "", " ").concat(item6.name || "").toLowerCase().includes(normalizedText2);
      }) : this.fields;
    },
    numericFields: function () {
      return this.fields.filter(function (item7) {
        return ["number", "numeric", "integer", "float"].includes(String(item7.type).toLowerCase());
      });
    },
    datasetLabel: function () {
      var componentInstance2 = this,
        findValue2 = this.datasets.find(function (item8) {
          return item8.name === componentInstance2.dataset;
        });
      return findValue2 ? findValue2.label || findValue2.name : this.dataset;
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
      } catch (localValue3) {}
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
      } catch (localValue4) {}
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
    handleDesignerMenu: function (record) {
      var componentInstance3 = this,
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
            componentInstance3.showDataSourcePanel = true;
          },
          preview: this.preview,
          publish: this.publish,
          sources: function () {
            return componentInstance3.$refs.dataSourceManager.open();
          },
          versions: this.openVersions,
          runtime: function () {
            return componentInstance3.$refs.runtimePanel.open(componentInstance3.report.uuid, componentInstance3.report.name);
          }
        };
      requestRecord[record.key] && requestRecord[record.key]();
    },
    initializeDesigner: function () {
      var componentInstance4 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue5;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return localValue5 = ++componentInstance4.initializeGeneration, prevValue.prev = 1, componentInstance4.clearRefreshTimer(), componentInstance4.editor && componentInstance4.editor.destroy(), componentInstance4.editor = null, componentInstance4.editorReady = false, componentInstance4.invalidatePreview(), prevValue.next = 9, componentInstance4.load(localValue5);
            case 9:
              if (localValue5 === componentInstance4.initializeGeneration) {
                prevValue.next = 11;
                break;
              }
              return prevValue.abrupt("return");
            case 11:
              return prevValue.next = 13, componentInstance4.loadDatasets();
            case 13:
              return prevValue.next = 15, componentInstance4.loadGroups();
            case 15:
              return prevValue.next = 17, componentInstance4.loadSchemes();
            case 17:
              if (localValue5 === componentInstance4.initializeGeneration) {
                prevValue.next = 19;
                break;
              }
              return prevValue.abrupt("return");
            case 19:
              return prevValue.next = 21, componentInstance4.loadFields();
            case 21:
              if (localValue5 === componentInstance4.initializeGeneration) {
                prevValue.next = 23;
                break;
              }
              return prevValue.abrupt("return");
            case 23:
              return prevValue.next = 25, componentInstance4.loadPreviewRows();
            case 25:
              if (localValue5 === componentInstance4.initializeGeneration) {
                prevValue.next = 27;
                break;
              }
              return prevValue.abrupt("return");
            case 27:
              return prevValue.next = 29, componentInstance4.$nextTick();
            case 29:
              return prevValue.next = 31, componentInstance4.mountEditor(localValue5);
            case 31:
              localValue5 === componentInstance4.initializeGeneration && componentInstance4.scheduleRefresh();
              prevValue.next = 37;
              break;
            case 34:
              prevValue.prev = 34;
              prevValue.t0 = prevValue.catch(1);
              localValue5 === componentInstance4.initializeGeneration && componentInstance4.$message.error(componentInstance4.$t("customReport.designerLoadReportFailed"));
            case 37:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 34]]);
      }))();
    },
    load: function () {
      var localValue6 = arguments,
        componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue7, localValue8, localValue9, localValue10;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              return localValue7 = localValue6.length > 0 && void 0 !== localValue6[0] ? localValue6[0] : componentInstance5.initializeGeneration, prevValue2.next = 3, customReportApi.customReportTemplate2(componentInstance5.$route.params.uuid);
            case 3:
              if (localValue8 = prevValue2.sent, localValue7 === componentInstance5.initializeGeneration) {
                prevValue2.next = 6;
                break;
              }
              return prevValue2.abrupt("return");
            case 6:
              if ((localValue9 = localValue8 && localValue8.data) && Number(localValue9.code) === 0 && localValue9.data) {
                prevValue2.next = 9;
                break;
              }
              throw new Error(localValue9 && (localValue9.error || localValue9.msg) || "报表不存在或无权访问");
            case 9:
              componentInstance5.report = localValue9.data;
              prevValue2.prev = 10;
              componentInstance5.schema = reportTemplateWorkbook.normalizeReportTemplate("string" == typeof componentInstance5.report.schema ? JSON.parse(componentInstance5.report.schema) : componentInstance5.report.schema || {});
              prevValue2.next = 17;
              break;
            case 14:
              throw prevValue2.prev = 14, prevValue2.t0 = prevValue2.catch(10), new Error("报表模板损坏，请从有效版本恢复");
            case 17:
              componentInstance5.dataset = componentInstance5.schema.dataset || "history";
              componentInstance5.schemeParameterValues = {};
              componentInstance5.datasetOptions = extendsHelper(extendsHelper({}, handleAction()), componentInstance5.schema.datasetOptions || {});
              componentInstance5.datasetOptions.deviceUuids = componentInstance5.datasetOptions.deviceUuids || componentInstance5.datasetOptions.deviceUuidsText || [];
              componentInstance5.datasetOptions.dataUuids = componentInstance5.datasetOptions.dataUuids || componentInstance5.datasetOptions.dataUuidsText || [];
              delete componentInstance5.datasetOptions.deviceUuidsText;
              delete componentInstance5.datasetOptions.dataUuidsText;
              componentInstance5.datasetOptions.limit = Number(componentInstance5.datasetOptions.limit) || 200;
              componentInstance5.runtimeOptions = extendsHelper({
                autoRefresh: false,
                refreshSeconds: 10
              }, componentInstance5.schema.runtime || {});
              componentInstance5.runtimeOptions.refreshSeconds = Math.min(Math.max(Number(componentInstance5.runtimeOptions.refreshSeconds) || 10, 1), 3600);
              componentInstance5.images = Array.isArray(componentInstance5.schema.images) ? componentInstance5.schema.images.map(function (item9) {
                return extendsHelper({}, item9);
              }) : [];
              componentInstance5.printOptions = extendsHelper(extendsHelper({}, {
                paperSize: "A4",
                orientation: "landscape",
                repeatHeader: true,
                rowsPerPage: 0,
                headerText: "",
                footerText: ""
              }), componentInstance5.schema.print || {});
              componentInstance5.printOptions.rowsPerPage = Number(componentInstance5.printOptions.rowsPerPage) || 0;
              componentInstance5.charts = Array.isArray(componentInstance5.schema.charts) ? componentInstance5.schema.charts.map(function (item10) {
                return extendsHelper({}, item10);
              }) : [];
              componentInstance5.selectedChartId = "";
              componentInstance5.chartDraft = {
                type: "line",
                title: "趋势图",
                categoryField: "recordTime",
                valueFields: [],
                showLabels: false
              };
              (localValue10 = Array.isArray(componentInstance5.schema.charts) ? componentInstance5.schema.charts[0] : null) && (componentInstance5.chartDraft = extendsHelper(extendsHelper({}, componentInstance5.chartDraft), {}, {
                type: localValue10.type || componentInstance5.chartDraft.type,
                title: localValue10.title || componentInstance5.chartDraft.title,
                categoryField: localValue10.categoryField || componentInstance5.chartDraft.categoryField,
                valueFields: Array.isArray(localValue10.valueFields) ? localValue10.valueFields.slice() : [],
                showLabels: Boolean(localValue10.showLabels)
              }), componentInstance5.selectedChartId = localValue10.id || "");
              componentInstance5.parameters = componentInstance5.normaliseParameters(componentInstance5.schema.parameters);
              componentInstance5.conditionRules = componentInstance5.normaliseConditionRules(componentInstance5.schema.conditionalRules);
            case 37:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2, null, [[10, 14]]);
      }))();
    },
    normaliseParameters: function (filterValue) {
      return Array.isArray(filterValue) ? filterValue.filter(function (item11) {
        return item11 && item11.name;
      }).map(function (item12, itemIndex) {
        return {
          name: String(item12.name),
          label: item12.label || item12.name,
          type: item12.type || "text",
          required: Boolean(item12.required),
          defaultValue: void 0 !== item12.defaultValue ? item12.defaultValue : void 0 !== item12.default ? item12.default : "",
          optionsText: Array.isArray(item12.options) ? item12.options.join(",") : "",
          _key: "".concat(item12.name, "-").concat(itemIndex, "-").concat(Date.now())
        };
      }) : [];
    },
    serialiseParameters: function () {
      var valueSet = new Set();
      return this.parameters.map(function (item13) {
        var normalizedText3 = String(item13.name || "").trim();
        if (!/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(normalizedText3)) throw new Error("参数名无效：".concat(normalizedText3 || "空名称"));
        if (valueSet.has(normalizedText3)) throw new Error("参数名重复：".concat(normalizedText3));
        valueSet.add(normalizedText3);
        var entityRecord = {
          name: normalizedText3,
          label: String(item13.label || normalizedText3).trim(),
          type: item13.type || "text",
          required: Boolean(item13.required),
          defaultValue: item13.defaultValue
        };
        return "select" !== entityRecord.type && "multiSelect" !== entityRecord.type || (entityRecord.options = String(item13.optionsText || "").split(/[，,\n]/).map(function (item14) {
          return item14.trim();
        }).filter(Boolean)), entityRecord;
      });
    },
    normaliseConditionRules: function (optionValue) {
      return (Array.isArray(optionValue) ? optionValue : []).map(function (item15, itemIndex2) {
        return {
          field: String(item15.field || ""),
          operator: item15.operator || "eq",
          value: void 0 === item15.value || null === item15.value ? "" : String(item15.value),
          style: {
            color: item15.style && item15.style.color || "#cf1322",
            background: item15.style && item15.style.background || "#fff1f0",
            bold: Boolean(item15.style && item15.style.bold),
            italic: Boolean(item15.style && item15.style.italic)
          },
          hideRow: Boolean(item15.hideRow),
          stopIfTrue: Boolean(item15.stopIfTrue),
          _key: item15._key || "condition-".concat(itemIndex2, "-").concat(Date.now())
        };
      });
    },
    serialiseConditionRules: function () {
      return this.conditionRules.map(function (item16, itemIndex3) {
        if (!item16.field) throw new Error("第 ".concat(itemIndex3 + 1, " 条条件格式请选择字段"));
        return {
          field: item16.field,
          operator: item16.operator || "eq",
          value: item16.value,
          style: extendsHelper({}, item16.style),
          hideRow: Boolean(item16.hideRow),
          stopIfTrue: Boolean(item16.stopIfTrue)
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
      var combinedText2 = this.parameters.length + 1;
      this.parameters.push({
        name: "parameter".concat(combinedText2),
        label: "参数".concat(combinedText2),
        type: "text",
        required: false,
        defaultValue: "",
        optionsText: "",
        _key: "parameter-".concat(Date.now(), "-").concat(combinedText2)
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
      var componentInstance6 = this,
        clipboardDataValue = eventData.clipboardData,
        selectedValue5 = clipboardDataValue && clipboardDataValue.items;
      if (selectedValue5 && selectedValue5.length) {
        for (var itemList2 = [], numericValue2 = 0; numericValue2 < selectedValue5.length; numericValue2++) {
          var numericValue2Value = selectedValue5[numericValue2];
          if ("file" === numericValue2Value.kind && String(numericValue2Value.type || "").indexOf("image/") === 0) {
            var getAsFileValue = numericValue2Value.getAsFile();
            getAsFileValue && itemList2.push(getAsFileValue);
          }
        }
        itemList2.length && (eventData.preventDefault(), itemList2.forEach(function (item17) {
          return componentInstance6.addAiImageFile(item17);
        }));
      }
    },
    aiPickImage: function () {
      this.aiPendingImages.length >= this.maxImages ? this.$message.warning("最多附带 " + this.maxImages + " 张图片") : this.$refs.aiImageInput && this.$refs.aiImageInput.click();
    },
    onAiImagePicked: function (eventObject) {
      var componentInstance7 = this;
      (eventObject && eventObject.target && eventObject.target.files ? Array.from(eventObject.target.files) : []).forEach(function (item18) {
        return componentInstance7.addAiImageFile(item18);
      });
      eventObject && eventObject.target && (eventObject.target.value = "");
    },
    addAiImageFile: function (recordData) {
      var componentInstance8 = this;
      if (recordData) {
        if (this.aiPendingImages.length >= this.maxImages) this.$message.warning("最多附带 " + this.maxImages + " 张图片");else {
          if (-1 !== ["image/png", "image/jpeg", "image/gif", "image/webp"].indexOf(recordData.type)) {
            if (recordData.size > this.maxImageBytes) this.$message.warning("单张图片不能超过 4MB，请压缩后重试");else {
              var fileReaderInstance = new FileReader();
              fileReaderInstance.onload = function () {
                componentInstance8.aiPendingImages.length >= componentInstance8.maxImages ? componentInstance8.$message.warning("最多附带 " + componentInstance8.maxImages + " 张图片") : componentInstance8.aiPendingImages.push({
                  id: "ai-img-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
                  name: recordData.name || "image",
                  dataUrl: fileReaderInstance.result
                });
              };
              fileReaderInstance.onerror = function () {
                return componentInstance8.$message.error("图片读取失败，请重试");
              };
              fileReaderInstance.readAsDataURL(recordData);
            }
          } else this.$message.warning("只支持 PNG / JPG / GIF / WebP 图片");
        }
      }
    },
    removeAiImage: function (cellValue) {
      this.aiPendingImages = this.aiPendingImages.filter(function (item19) {
        return item19.id !== cellValue;
      });
    },
    buildAiContext: function () {
      var derivedList = (this.fields || []).map(function (item20) {
          return {
            name: item20.name,
            label: item20.label || item20.name,
            type: item20.type || ""
          };
        }),
        derivedList2 = (this.parameters || []).map(function (item21) {
          return item21.name;
        }).filter(Boolean),
        itemList3 = ["数据集：".concat(this.dataset || "history"), "明细起始行：第 ".concat(this.detailRowNumber, " 行"), "字段数量：".concat(derivedList.length), "已有参数：".concat(derivedList2.length ? derivedList2.join("、") : "无"), "已有图表：".concat((this.charts || []).length, " 个"), "已有条件格式：".concat((this.conditionRules || []).length, " 条")];
      return {
        reportName: this.report && this.report.name ? this.report.name : "",
        detailStartRow: this.detailRowNumber,
        fields: derivedList,
        currentSummary: itemList3.join("；")
      };
    },
    generateAiReport: function () {
      var componentInstance9 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
        var localValue11, localValue12, localValue13, localValue14, localValue15, localValue16;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              if (localValue11 = (componentInstance9.aiPrompt || "").trim(), componentInstance9.aiError = "", componentInstance9.aiApplied = "", localValue11) {
                prevValue3.next = 6;
                break;
              }
              return componentInstance9.aiError = componentInstance9.$t("customReport.designerAiEmptyPrompt"), prevValue3.abrupt("return");
            case 6:
              return componentInstance9.aiLoading = true, componentInstance9.aiPlan = null, localValue12 = componentInstance9.aiPendingImages.map(function (item22) {
                return item22.dataUrl;
              }), prevValue3.prev = 9, prevValue3.next = 12, aiApi.aiReportGenerate({
                prompt: localValue11,
                context: componentInstance9.buildAiContext(),
                images: localValue12
              });
            case 12:
              if (localValue13 = prevValue3.sent, !(localValue14 = localValue13 && localValue13.data ? localValue13.data : localValue13) || void 0 === localValue14.code || Number(localValue14.code) === 0) {
                prevValue3.next = 17;
                break;
              }
              return componentInstance9.aiError = componentInstance9.$t("customReport.designerAiFail") + (localValue14.msg || ""), prevValue3.abrupt("return");
            case 17:
              if (localValue15 = localValue14 && "string" == typeof localValue14.result ? localValue14.result : JSON.stringify(localValue14 && localValue14.result || {}), localValue16 = componentInstance9.parseAiPlan(localValue15)) {
                prevValue3.next = 22;
                break;
              }
              return componentInstance9.aiError = componentInstance9.$t("customReport.designerAiParseFail"), prevValue3.abrupt("return");
            case 22:
              componentInstance9.aiPlan = localValue16;
              componentInstance9.aiPendingImages = [];
              prevValue3.next = 29;
              break;
            case 26:
              prevValue3.prev = 26;
              prevValue3.t0 = prevValue3.catch(9);
              componentInstance9.aiError = componentInstance9.$t("customReport.designerAiFail") + (prevValue3.t0 && prevValue3.t0.message ? prevValue3.t0.message : prevValue3.t0);
            case 29:
              return prevValue3.prev = 29, componentInstance9.aiLoading = false, prevValue3.finish(29);
            case 32:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue3, null, [[9, 26, 29, 32]]);
      }))();
    },
    parseAiPlan: function (rowValue) {
      if (!rowValue) return null;
      var normalizedText4 = String(rowValue).trim(),
        matchValue = normalizedText4.match(/```(?:json)?\s*([\s\S]*?)```/i);
      matchValue && (normalizedText4 = matchValue[1].trim());
      var indexOfValue = normalizedText4.indexOf("{"),
        lastIndexOfValue = normalizedText4.lastIndexOf("}");
      if (-1 === indexOfValue || lastIndexOfValue <= indexOfValue) return null;
      try {
        var parsedData2 = JSON.parse(normalizedText4.substring(indexOfValue, lastIndexOfValue + 1));
        return parsedData2 && "object" === typeofValue(parsedData2) ? parsedData2 : null;
      } catch (localValue17) {
        return null;
      }
    },
    applyAiReport: function () {
      var componentInstance10 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
        var localValue18, localValue19, localValue20, localValue21, localValue22, localValue23, localValue24, localValue25, localValue26, localValue27, localValue28, localValue29, localValue30, localValue31, localValue32, localValue33, localValue34, localValue35, localValue36, localValue37, localValue38, localValue39, localValue40, localValue41, localValue42, localValue43, localValue44, localValue45, localValue46, localValue47, localValue48, localValue49, localValue50, localValue51, localValue52;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              if (localValue18 = componentInstance10.aiPlan) {
                prevValue4.next = 3;
                break;
              }
              return prevValue4.abrupt("return");
            case 3:
              if (localValue18.layout || !Array.isArray(localValue18.cells)) {
                prevValue4.next = 8;
                break;
              }
              if (!localValue18.cells.some(function (item23) {
                if (!item23 || "string" != typeof item23.value) return false;
                var numericValue3 = Number((String(item23.cell || "").match(/(\d+)\s*$/) || [])[1] || 0);
                return numericValue3 > 0 && numericValue3 <= 2 && /^\{\{[\s\S]+\}\}$/.test(item23.value.trim());
              })) {
                prevValue4.next = 8;
                break;
              }
              return componentInstance10.aiError = "AI 返回的是旧版逐格格式，表头会被写成变量。请重启后端服务加载新版提示词后重新生成。", prevValue4.abrupt("return");
            case 8:
              if ("matrix" === localValue18.layout && Array.isArray(componentInstance10.previewRows) && componentInstance10.previewRows.length && (localValue19 = Array.isArray(componentInstance10.fields) ? componentInstance10.fields : [], localValue20 = (localValue19.find(function (item24) {
                return /time|date/i.test(String(item24.type || "")) || /time/i.test(String(item24.name || ""));
              }) || {}).name || "recordTime", localValue21 = localValue18.bucketPattern || {}, (localValue22 = bindingExpressionResolver.buildBindingHourBuckets(componentInstance10.previewRows, {
                hourField: localValue20,
                keyPrefix: localValue21.keyPrefix || "h",
                labelPrefix: localValue21.labelPrefix || "",
                labelSuffix: void 0 === localValue21.labelSuffix ? "h" : localValue21.labelSuffix,
                width: localValue21.width
              })) && (localValue23 = Number(localValue21.from), localValue24 = Number(localValue21.to), localValue25 = Number.isFinite(localValue23) && Number.isFinite(localValue24), localValue26 = localValue22.from, localValue27 = localValue22.to, localValue25 && (localValue26 = Math.min(localValue23, localValue26), localValue27 = Math.max(localValue24, localValue27)), localValue18.bucketPattern = {
                from: localValue26,
                to: localValue27,
                keyPrefix: localValue21.keyPrefix || "h",
                labelPrefix: localValue21.labelPrefix || "",
                labelSuffix: void 0 === localValue21.labelSuffix ? "h" : localValue21.labelSuffix,
                width: localValue21.width
              }, delete localValue18.buckets)), !Array.isArray(componentInstance10.fields) || !componentInstance10.fields.length) {
                prevValue4.next = 20;
                break;
              }
              if (localValue28 = new Set(componentInstance10.fields.map(function (item25) {
                return item25.name;
              })), localValue29 = [], !Array.isArray(localValue18.columns)) {
                prevValue4.next = 17;
                break;
              }
              if (localValue18.columns = localValue18.columns.filter(function (item26) {
                return !(item26 && item26.key && !localValue28.has(String(item26.key))) || (localValue29.push(String(item26.key)), false);
              }), localValue18.columns.length) {
                prevValue4.next = 17;
                break;
              }
              return componentInstance10.aiError = "AI 生成的列全部引用了不存在的字段（".concat(Array.from(new Set(localValue29)).join("、"), "），已中止应用。请重新生成或先用「获取字段」确认数据集字段。"), prevValue4.abrupt("return");
            case 17:
              Array.isArray(localValue18.rowFields) && (localValue18.rowFields = localValue18.rowFields.filter(function (item27) {
                return !(item27 && item27.key && !localValue28.has(String(item27.key))) || (localValue29.push(String(item27.key)), false);
              }));
              Array.isArray(localValue18.cards) && (localValue18.cards = localValue18.cards.filter(function (item28) {
                return !(item28 && item28.key && !localValue28.has(String(item28.key)) && !item28.formula) || (localValue29.push(String(item28.key)), false);
              }));
              localValue29.length && (localValue30 = Array.from(new Set(localValue29)), componentInstance10.aiError = "已剔除不存在的字段：".concat(localValue30.join("、"), "（这些列不会出现在报表中）"));
            case 20:
              if (!componentInstance10.editor || "number" == typeof componentInstance10.editor.layoutVersion || "function" != typeof componentInstance10.mountEditor) {
                prevValue4.next = 33;
                break;
              }
              try {
                "function" == typeof componentInstance10.editor.destroy && componentInstance10.editor.destroy();
              } catch (localValue53) {}
              return componentInstance10.editor = null, componentInstance10.editorReady = false, (localValue31 = componentInstance10.$refs && componentInstance10.$refs.univerContainer) && (localValue31.innerHTML = ""), prevValue4.prev = 26, prevValue4.next = 29, componentInstance10.mountEditor();
            case 29:
              prevValue4.next = 33;
              break;
            case 31:
              prevValue4.prev = 31;
              prevValue4.t0 = prevValue4.catch(26);
            case 33:
              if (componentInstance10.editor && "function" == typeof componentInstance10.editor.applyAICells) {
                prevValue4.next = 36;
                break;
              }
              return componentInstance10.aiError = componentInstance10.$t("customReport.designerAiNoEditor"), prevValue4.abrupt("return");
            case 36:
              if (localValue32 = 0, prevValue4.prev = 37, !localValue18.layout) {
                prevValue4.next = 47;
                break;
              }
              if ("function" == typeof componentInstance10.editor.applyLayout) {
                prevValue4.next = 42;
                break;
              }
              return componentInstance10.aiError = "当前编辑器不支持新版布局渲染，请重新构建前端（npm run build）后重试。", prevValue4.abrupt("return");
            case 42:
              localValue33 = componentInstance10.editor.applyLayout(localValue18);
              (localValue32 = localValue33 && localValue33.cells ? localValue33.cells : 0) ? localValue33 && localValue33.error : (localValue34 = localValue33 && localValue33.error ? "（".concat(localValue33.error, "）") : "", componentInstance10.aiError = "AI 结构已解析，但未写入任何单元格，请检查返回的列配置后重试。" + localValue34);
              prevValue4.next = 48;
              break;
            case 47:
              "function" == typeof componentInstance10.editor.applyAICells && (localValue35 = componentInstance10.editor.applyAICells(localValue18), localValue32 = localValue35 && localValue35.cells ? localValue35.cells : 0);
            case 48:
              prevValue4.next = 55;
              break;
            case 50:
              prevValue4.prev = 50;
              prevValue4.t1 = prevValue4.catch(37);
              localValue36 = prevValue4.t1 && prevValue4.t1.message ? prevValue4.t1.message : String(prevValue4.t1);
              componentInstance10.aiError = "AI 结构已生成，但写入表格时出错：".concat(localValue36, "。请按 F12 查看 Console 中 [AI 报表] 的调用栈。");
              localValue32 = 0;
            case 55:
              localValue18.reportName && !String(componentInstance10.report.name || "").trim() && (componentInstance10.report.name = localValue18.reportName);
              localValue18.description && !String(componentInstance10.report.description || "").trim() && (componentInstance10.report.description = localValue18.description);
              localValue37 = 0;
              Array.isArray(localValue18.parameters) && localValue18.parameters.forEach(function (item29) {
                if (item29 && item29.name) {
                  var normalizedText5 = String(item29.name).trim();
                  /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(normalizedText5) && ((componentInstance10.parameters || []).some(function (item30) {
                    return item30.name === normalizedText5;
                  }) || (componentInstance10.parameters.push({
                    name: normalizedText5,
                    label: item29.label || normalizedText5,
                    type: item29.type || "text",
                    required: true === item29.required,
                    defaultValue: void 0 !== item29.defaultValue && null !== item29.defaultValue ? String(item29.defaultValue) : "",
                    optionsText: Array.isArray(item29.options) ? item29.options.join("\n") : "",
                    _key: "parameter-ai-".concat(Date.now(), "-").concat(localValue37)
                  }), localValue37++));
                }
              });
              localValue38 = 0;
              Array.isArray(localValue18.conditionalRules) && localValue18.conditionalRules.forEach(function (item31) {
                if (item31 && item31.field) {
                  var selectedValue6 = item31.style && "object" === typeofValue(item31.style) ? item31.style : {};
                  componentInstance10.conditionRules.push({
                    field: String(item31.field),
                    operator: item31.operator || "eq",
                    value: void 0 === item31.value || null === item31.value ? "" : String(item31.value),
                    style: {
                      color: selectedValue6.color || "#cf1322",
                      background: selectedValue6.background || "#fff1f0",
                      bold: Boolean(selectedValue6.bold),
                      italic: Boolean(selectedValue6.italic)
                    },
                    hideRow: Boolean(item31.hideRow),
                    stopIfTrue: Boolean(item31.stopIfTrue),
                    _key: "condition-ai-".concat(Date.now(), "-").concat(localValue38)
                  });
                  localValue38++;
                }
              });
              localValue39 = 0;
              Array.isArray(localValue18.charts) && "function" == typeof componentInstance10.editor.insertChart && (localValue18.charts.forEach(function (item32) {
                if (item32 && "object" === typeofValue(item32)) try {
                  componentInstance10.editor.insertChart({
                    type: item32.type || "line",
                    title: item32.title || "",
                    categoryField: item32.categoryField || "recordTime",
                    valueFields: Array.isArray(item32.valueFields) ? item32.valueFields : []
                  });
                  localValue39++;
                } catch (localValue54) {}
              }), localValue39 && "function" == typeof componentInstance10.editor.getCharts && (componentInstance10.charts = componentInstance10.editor.getCharts()));
              localValue40 = false;
              localValue18.datasetOptions && "object" === typeofValue(localValue18.datasetOptions) && (localValue41 = ["day", "week", "month", "quarter", "year", "shift", "custom"], localValue42 = ["none", "device", "data", "hour", "day"], localValue43 = ["none", "count", "sum", "avg", "min", "max", "first", "last", "delta"], localValue44 = new Set((componentInstance10.numericFields || []).map(function (item33) {
                return item33.name;
              })), localValue45 = {}, localValue18.datasetOptions.periodType && -1 !== localValue41.indexOf(localValue18.datasetOptions.periodType) && (localValue45.periodType = localValue18.datasetOptions.periodType, localValue40 = true), void 0 !== localValue18.datasetOptions.periodOffset && null !== localValue18.datasetOptions.periodOffset && (localValue46 = Number(localValue18.datasetOptions.periodOffset), Number.isFinite(localValue46) && (localValue45.periodOffset = localValue46, localValue40 = true)), localValue18.datasetOptions.groupBy && -1 !== localValue42.indexOf(localValue18.datasetOptions.groupBy) && (localValue45.groupBy = localValue18.datasetOptions.groupBy, localValue40 = true), localValue18.datasetOptions.aggregate && -1 !== localValue43.indexOf(localValue18.datasetOptions.aggregate) && (localValue45.aggregate = localValue18.datasetOptions.aggregate, localValue40 = true), localValue18.datasetOptions.aggregateField && "string" == typeof localValue18.datasetOptions.aggregateField && localValue44.has(localValue18.datasetOptions.aggregateField) && (localValue45.aggregateField = localValue18.datasetOptions.aggregateField, localValue40 = true), void 0 !== localValue18.datasetOptions.limit && null !== localValue18.datasetOptions.limit && (localValue47 = Number(localValue18.datasetOptions.limit), Number.isFinite(localValue47) && localValue47 >= 1 && localValue47 <= 1000 && (localValue45.limit = localValue47, localValue40 = true)), void 0 !== localValue18.datasetOptions.sampleIntervalSeconds && null !== localValue18.datasetOptions.sampleIntervalSeconds && (localValue48 = Number(localValue18.datasetOptions.sampleIntervalSeconds), Number.isFinite(localValue48) && localValue48 >= 0 && localValue48 <= 86400 && (localValue45.sampleIntervalSeconds = localValue48, localValue40 = true)), Object.keys(localValue45).length && (componentInstance10.datasetOptions = Object.assign({}, componentInstance10.datasetOptions, localValue45)));
              localValue18.printOptions && "object" === typeofValue(localValue18.printOptions) && (localValue49 = ["A2", "A3", "A4", "A5", "A6", "Letter"], localValue50 = ["portrait", "landscape"], localValue51 = {}, localValue18.printOptions.paperSize && -1 !== localValue49.indexOf(localValue18.printOptions.paperSize) && (localValue51.paperSize = localValue18.printOptions.paperSize), localValue18.printOptions.orientation && -1 !== localValue50.indexOf(localValue18.printOptions.orientation) && (localValue51.orientation = localValue18.printOptions.orientation), "boolean" == typeof localValue18.printOptions.repeatHeader && (localValue51.repeatHeader = localValue18.printOptions.repeatHeader), void 0 !== localValue18.printOptions.rowsPerPage && null !== localValue18.printOptions.rowsPerPage && (localValue52 = Number(localValue18.printOptions.rowsPerPage), Number.isFinite(localValue52) && localValue52 >= 0 && localValue52 <= 10000 && (localValue51.rowsPerPage = localValue52)), "string" == typeof localValue18.printOptions.headerText && (localValue51.headerText = localValue18.printOptions.headerText), "string" == typeof localValue18.printOptions.footerText && (localValue51.footerText = localValue18.printOptions.footerText), Object.keys(localValue51).length && (componentInstance10.printOptions = Object.assign({}, componentInstance10.printOptions, localValue51)));
              localValue40 && "function" == typeof componentInstance10.loadPreviewRows && componentInstance10.$nextTick(function () {
                try {
                  componentInstance10.loadPreviewRows();
                } catch (localValue55) {}
              });
              componentInstance10.aiApplied = componentInstance10.$t("customReport.designerAiApplied", {
                cells: localValue32,
                charts: localValue39,
                params: localValue37,
                rules: localValue38
              });
              componentInstance10.$message.success(componentInstance10.aiApplied);
            case 69:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue4, null, [[26, 31], [37, 50]]);
      }))();
    },
    loadFields: function () {
      var componentInstance11 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5() {
        var localValue56, localValue57, localValue58, localValue59, localValue60, localValue61, localValue62;
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              return localValue56 = ++componentInstance11.fieldsGeneration, componentInstance11.fieldsLoading = true, prevValue5.prev = 2, prevValue5.next = 5, customReportApi.customReportDatasetFields(componentInstance11.dataset, {
                table: componentInstance11.datasetOptions.externalTable
              });
            case 5:
              if (localValue57 = prevValue5.sent, localValue56 === componentInstance11.fieldsGeneration) {
                prevValue5.next = 8;
                break;
              }
              return prevValue5.abrupt("return");
            case 8:
              if (localValue57.data && Number(localValue57.data.code) === 0) {
                prevValue5.next = 10;
                break;
              }
              throw new Error("字段读取失败");
            case 10:
              localValue58 = localValue57.data && Array.isArray(localValue57.data.fields) ? localValue57.data.fields : [];
              componentInstance11.fields = localValue58.filter(function (item34) {
                return !["deviceUuid", "modelDataUuid"].includes(String(item34.name));
              });
              !componentInstance11.fields.length && componentInstance11.schema && Array.isArray(componentInstance11.schema.datasetFields) && componentInstance11.schema.datasetFields.length && (componentInstance11.fields = componentInstance11.schema.datasetFields);
            case 13:
              return prevValue5.prev = 13, localValue56 === componentInstance11.fieldsGeneration && (componentInstance11.fieldsLoading = false), prevValue5.finish(13);
            case 16:
              componentInstance11.fields.some(function (item35) {
                return item35.name === componentInstance11.chartDraft.categoryField;
              }) || (localValue59 = componentInstance11.fields.find(function (item36) {
                return /time|date/i.test(item36.name);
              }), componentInstance11.chartDraft.categoryField = localValue59 ? localValue59.name : componentInstance11.fields[0] && componentInstance11.fields[0].name || "");
              componentInstance11.numericFields.some(function (item37) {
                return item37.name === componentInstance11.datasetOptions.aggregateField;
              }) || (componentInstance11.datasetOptions.aggregateField = componentInstance11.numericFields[0] ? componentInstance11.numericFields[0].name : "");
              localValue60 = new Set(componentInstance11.fields.map(function (item38) {
                return item38.name;
              }));
              (localValue61 = (componentInstance11.chartDraft.valueFields || []).filter(function (item39) {
                return localValue60.has(item39);
              })).length ? componentInstance11.chartDraft.valueFields = localValue61 : (localValue62 = componentInstance11.fields.filter(function (item40) {
                return "number" === item40.type || "numeric" === item40.type;
              }).map(function (item41) {
                return item41.name;
              }), componentInstance11.chartDraft.valueFields = localValue62.length ? localValue62.slice(0, 2) : componentInstance11.fields[0] ? [componentInstance11.fields[0].name] : []);
              componentInstance11.pruneConditionRules();
            case 22:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue5, null, [[2,, 13, 16]]);
      }))();
    },
    loadDatasets: function () {
      var componentInstance12 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6() {
        var localValue63, localValue64;
        return regeneratorRuntime.a().wrap(function (prevValue6) {
          for (;;) switch (prevValue6.prev = prevValue6.next) {
            case 0:
              return componentInstance12.datasetsLoading = true, prevValue6.prev = 1, prevValue6.next = 4, customReportApi.customReportDatasets();
            case 4:
              localValue63 = prevValue6.sent;
              localValue64 = localValue63.data && Array.isArray(localValue63.data.datasets) ? localValue63.data.datasets : [];
              componentInstance12.datasets = localValue64.length ? localValue64 : [{
                name: "history",
                label: "历史数据"
              }, {
                name: "alarm",
                label: "历史告警"
              }];
              prevValue6.next = 12;
              break;
            case 9:
              prevValue6.prev = 9;
              prevValue6.t0 = prevValue6.catch(1);
              componentInstance12.datasets = [{
                name: "history",
                label: "历史数据"
              }, {
                name: "alarm",
                label: "历史告警"
              }];
            case 12:
              return prevValue6.prev = 12, componentInstance12.datasetsLoading = false, prevValue6.finish(12);
            case 15:
            case "end":
              return prevValue6.stop();
          }
        }, resolveValue6, null, [[1, 9, 12, 15]]);
      }))();
    },
    loadGroups: function () {
      var componentInstance13 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7() {
        var localValue65, localValue66;
        return regeneratorRuntime.a().wrap(function (prevValue7) {
          for (;;) switch (prevValue7.prev = prevValue7.next) {
            case 0:
              return prevValue7.prev = 0, prevValue7.next = 3, customReportApi.customReportGroups();
            case 3:
              localValue65 = prevValue7.sent;
              localValue66 = localValue65 && localValue65.data;
              componentInstance13.groups = localValue66 && Number(localValue66.code) === 0 && Array.isArray(localValue66.list) ? localValue66.list : [];
              prevValue7.next = 11;
              break;
            case 8:
              prevValue7.prev = 8;
              prevValue7.t0 = prevValue7.catch(0);
              componentInstance13.groups = [];
            case 11:
            case "end":
              return prevValue7.stop();
          }
        }, resolveValue7, null, [[0, 8]]);
      }))();
    },
    loadSchemes: function () {
      var componentInstance14 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8() {
        var localValue67, localValue68;
        return regeneratorRuntime.a().wrap(function (prevValue8) {
          for (;;) switch (prevValue8.prev = prevValue8.next) {
            case 0:
              if (componentInstance14.report.uuid) {
                prevValue8.next = 2;
                break;
              }
              return prevValue8.abrupt("return");
            case 2:
              return componentInstance14.schemesLoading = true, prevValue8.prev = 3, prevValue8.next = 6, customReportApi.customReportSchemes(componentInstance14.report.uuid);
            case 6:
              localValue67 = prevValue8.sent;
              localValue68 = localValue67 && localValue67.data;
              componentInstance14.schemes = localValue68 && Number(localValue68.code) === 0 && Array.isArray(localValue68.list) ? localValue68.list : [];
              prevValue8.next = 14;
              break;
            case 11:
              prevValue8.prev = 11;
              prevValue8.t0 = prevValue8.catch(3);
              componentInstance14.schemes = [];
            case 14:
              return prevValue8.prev = 14, componentInstance14.schemesLoading = false, prevValue8.finish(14);
            case 17:
            case "end":
              return prevValue8.stop();
          }
        }, resolveValue8, null, [[3, 11, 14, 17]]);
      }))();
    },
    applyScheme: function (payloadValue) {
      var componentInstance15 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9() {
        var localValue69, localValue70, localValue71, localValue72;
        return regeneratorRuntime.a().wrap(function (prevValue9) {
          for (;;) switch (prevValue9.prev = prevValue9.next) {
            case 0:
              if (localValue69 = componentInstance15.schemes.find(function (item42) {
                return item42.uuid === payloadValue;
              })) {
                prevValue9.next = 3;
                break;
              }
              return prevValue9.abrupt("return");
            case 3:
              if (localValue70 = extendsHelper(extendsHelper({}, componentInstance15.datasetOptions), localValue69.datasetOptions || {}), String(localValue70.externalSql || "").trim() || (localValue70.externalSql = componentInstance15.datasetOptions.externalSql || ""), localValue71 = String(localValue70.dataset || "") || componentInstance15.dataset, localValue72 = localValue71 !== componentInstance15.dataset, componentInstance15.dataset = localValue71, componentInstance15.datasetOptions = localValue70, componentInstance15.schemeParameterValues = extendsHelper({}, localValue69.parameterValues || {}), !localValue72) {
                prevValue9.next = 15;
                break;
              }
              return componentInstance15.fieldSearch = "", prevValue9.next = 14, componentInstance15.loadFields();
            case 14:
              componentInstance15.editor && "function" == typeof componentInstance15.editor.setFields && componentInstance15.editor.setFields(componentInstance15.fields);
            case 15:
              componentInstance15.loadPreviewRows();
            case 16:
            case "end":
              return prevValue9.stop();
          }
        }, resolveValue9);
      }))();
    },
    openSchemeSave: function () {
      this.schemeName = "";
      this.schemeSaveVisible = true;
    },
    saveScheme: function () {
      var componentInstance16 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10() {
        var localValue73, localValue74;
        return regeneratorRuntime.a().wrap(function (prevValue10) {
          for (;;) switch (prevValue10.prev = prevValue10.next) {
            case 0:
              if (componentInstance16.schemeName) {
                prevValue10.next = 3;
                break;
              }
              return componentInstance16.$message.warning(componentInstance16.$t("customReport.designerSchemeNameRequired")), prevValue10.abrupt("return");
            case 3:
              return componentInstance16.schemeSaving = true, prevValue10.prev = 4, prevValue10.next = 7, customReportApi.customReportScheme({
                uuid: componentInstance16.selectedSchemeUuid,
                templateUuid: componentInstance16.report.uuid,
                name: componentInstance16.schemeName,
                datasetOptions: extendsHelper(extendsHelper({}, componentInstance16.datasetOptions), {}, {
                  dataset: componentInstance16.dataset
                }),
                parameters: componentInstance16.parameters,
                parameterValues: Object.keys(componentInstance16.schemeParameterValues || {}).length ? extendsHelper({}, componentInstance16.schemeParameterValues) : componentInstance16.parameters.reduce(function (accumulator, currentItem) {
                  return accumulator[currentItem.name] = currentItem.defaultValue, accumulator;
                }, {})
              });
            case 7:
              if (localValue73 = prevValue10.sent, (localValue74 = localValue73 && localValue73.data) && Number(localValue74.code) === 0) {
                prevValue10.next = 11;
                break;
              }
              throw new Error(localValue74 && localValue74.error ? localValue74.error : "方案保存失败");
            case 11:
              return componentInstance16.schemeSaveVisible = false, prevValue10.next = 14, componentInstance16.loadSchemes();
            case 14:
              localValue74.data && localValue74.data.uuid && (componentInstance16.selectedSchemeUuid = localValue74.data.uuid);
              componentInstance16.$message.success(componentInstance16.$t("customReport.designerSchemeSaved"));
              prevValue10.next = 21;
              break;
            case 18:
              prevValue10.prev = 18;
              prevValue10.t0 = prevValue10.catch(4);
              componentInstance16.$message.error(prevValue10.t0.message || componentInstance16.$t("customReport.designerSchemeSaveFailed"));
            case 21:
              return prevValue10.prev = 21, componentInstance16.schemeSaving = false, prevValue10.finish(21);
            case 24:
            case "end":
              return prevValue10.stop();
          }
        }, resolveValue10, null, [[4, 18, 21, 24]]);
      }))();
    },
    removeScheme: function () {
      var componentInstance17 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11() {
        var localValue75;
        return regeneratorRuntime.a().wrap(function (prevValue11) {
          for (;;) switch (prevValue11.prev = prevValue11.next) {
            case 0:
              if (localValue75 = componentInstance17.schemes.find(function (item43) {
                return item43.uuid === componentInstance17.selectedSchemeUuid;
              })) {
                prevValue11.next = 3;
                break;
              }
              return prevValue11.abrupt("return");
            case 3:
              componentInstance17.$confirm({
                title: "删除方案“".concat(localValue75.name, "”？"),
                content: "删除后不可恢复",
                onOk: function () {
                  var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue12() {
                    var localValue76, localValue77;
                    return regeneratorRuntime.a().wrap(function (prevValue12) {
                      for (;;) switch (prevValue12.prev = prevValue12.next) {
                        case 0:
                          return prevValue12.prev = 0, prevValue12.next = 3, customReportApi.customReportSchemeDelete(localValue75.uuid, componentInstance17.report.uuid);
                        case 3:
                          if (localValue76 = prevValue12.sent, (localValue77 = localValue76 && localValue76.data) && Number(localValue77.code) === 0) {
                            prevValue12.next = 7;
                            break;
                          }
                          throw new Error(localValue77 && localValue77.error ? localValue77.error : "方案删除失败");
                        case 7:
                          return componentInstance17.selectedSchemeUuid = void 0, prevValue12.next = 10, componentInstance17.loadSchemes();
                        case 10:
                          prevValue12.next = 16;
                          break;
                        case 12:
                          throw prevValue12.prev = 12, prevValue12.t0 = prevValue12.catch(0), componentInstance17.$message.error(prevValue12.t0.message || componentInstance17.$t("customReport.designerSchemeDeleteFailed")), prevValue12.t0;
                        case 16:
                        case "end":
                          return prevValue12.stop();
                      }
                    }, resolveValue12, null, [[0, 12]]);
                  }));
                  return function () {
                    return resolvedValue.apply(this, arguments);
                  };
                }()
              });
            case 4:
            case "end":
              return prevValue11.stop();
          }
        }, resolveValue11);
      }))();
    },
    onDataSourcesChanged: function () {
      var componentInstance18 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue13() {
        var localValue78;
        return regeneratorRuntime.a().wrap(function (prevValue13) {
          for (;;) switch (prevValue13.prev = prevValue13.next) {
            case 0:
              return localValue78 = componentInstance18.dataset, prevValue13.next = 3, componentInstance18.loadDatasets();
            case 3:
              if (componentInstance18.datasets.some(function (item44) {
                return item44.name === localValue78;
              })) {
                prevValue13.next = 10;
                break;
              }
              return componentInstance18.dataset = componentInstance18.datasets[0] ? componentInstance18.datasets[0].name : "history", componentInstance18.datasetOptions = extendsHelper(extendsHelper({}, componentInstance18.datasetOptions), {}, {
                externalTable: "",
                externalColumns: [],
                externalTimeColumn: "",
                externalDeviceColumn: "",
                externalDataColumn: "",
                deviceUuids: [],
                dataUuids: []
              }), prevValue13.next = 8, componentInstance18.changeDataset();
            case 8:
              prevValue13.next = 15;
              break;
            case 10:
              if (!String(localValue78).startsWith("external:")) {
                prevValue13.next = 15;
                break;
              }
              return prevValue13.next = 13, componentInstance18.loadFields();
            case 13:
              return prevValue13.next = 15, componentInstance18.loadPreviewRows();
            case 15:
            case "end":
              return prevValue13.stop();
          }
        }, resolveValue13);
      }))();
    },
    pruneConditionRules: function () {
      if (this.conditionRules.length && this.fields.length) {
        var valueSet2 = new Set(this.fields.map(function (item45) {
            return item45.name;
          })),
          itemList4 = [];
        this.conditionRules = this.conditionRules.filter(function (item46) {
          return !(item46.field && !valueSet2.has(item46.field)) || (itemList4.push(item46.field), false);
        });
        itemList4.length && this.$message.warning(this.$t("customReport.designerConditionFieldRemoved", {
          fields: toConsumableArray(new Set(itemList4)).join("、")
        }));
      }
    },
    applyExternalFields: function (valueA) {
      var componentInstance19 = this;
      if (this.fields = Array.isArray(valueA) ? valueA : [], this.editor && "function" == typeof this.editor.setFields && this.editor.setFields(this.fields), !this.fields.some(function (item47) {
        return item47.name === componentInstance19.chartDraft.categoryField;
      })) {
        var findValue3 = this.fields.find(function (item48) {
          return /time|date/i.test(item48.name);
        });
        this.chartDraft.categoryField = findValue3 ? findValue3.name : this.fields[0] && this.fields[0].name || "";
      }
      this.numericFields.some(function (item49) {
        return item49.name === componentInstance19.datasetOptions.aggregateField;
      }) || (this.datasetOptions.aggregateField = this.numericFields[0] ? this.numericFields[0].name : "");
      this.pruneConditionRules();
    },
    mountEditor: function () {
      var localValue79 = arguments,
        componentInstance20 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue14() {
        var localValue80, localValue81, localValue82;
        return regeneratorRuntime.a().wrap(function (prevValue14) {
          for (;;) switch (prevValue14.prev = prevValue14.next) {
            case 0:
              return localValue80 = localValue79.length > 0 && void 0 !== localValue79[0] ? localValue79[0] : componentInstance20.initializeGeneration, prevValue14.next = 3, Promise.resolve(module_447a);
            case 3:
              if (localValue81 = prevValue14.sent, localValue82 = localValue81.createReportEditor, localValue80 === componentInstance20.initializeGeneration && componentInstance20.$refs.univerContainer) {
                prevValue14.next = 7;
                break;
              }
              return prevValue14.abrupt("return");
            case 7:
              componentInstance20.editor = localValue82(componentInstance20.$refs.univerContainer, componentInstance20.schema, {
                fields: componentInstance20.fields,
                title: componentInstance20.report.name,
                previewRows: componentInstance20.previewRows,
                overlayContainer: componentInstance20.$refs.chartOverlayContainer,
                onChartSelect: function (valueB) {
                  return componentInstance20.selectChart(valueB);
                },
                onChartsChange: function (valueC) {
                  componentInstance20.charts = valueC;
                },
                onImagesChange: function (valueD) {
                  componentInstance20.images = valueD;
                },
                onWarn: function (valueE) {
                  return componentInstance20.$message.warning(String(valueE || "").replace(/^\[Univer\] /, ""), 3);
                }
              });
              componentInstance20.editorReady = true;
            case 9:
            case "end":
              return prevValue14.stop();
          }
        }, resolveValue14);
      }))();
    },
    changeDataset: function () {
      var componentInstance21 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue15() {
        return regeneratorRuntime.a().wrap(function (prevValue15) {
          for (;;) switch (prevValue15.prev = prevValue15.next) {
            case 0:
              return componentInstance21.invalidatePreview(), componentInstance21.fieldSearch = "", componentInstance21.selectedSchemeUuid = void 0, componentInstance21.schemeParameterValues = {}, componentInstance21.datasetOptions.dataUuids = [], componentInstance21.isExternalDataset || (componentInstance21.datasetOptions.externalTable = "", componentInstance21.datasetOptions.externalColumns = [], componentInstance21.datasetOptions.externalTimeColumn = "", componentInstance21.datasetOptions.externalDeviceColumn = "", componentInstance21.datasetOptions.externalDataColumn = "", componentInstance21.datasetOptions.externalSql = "", componentInstance21.datasetOptions.externalSqlMode = false), prevValue15.next = 8, componentInstance21.loadFields();
            case 8:
              return componentInstance21.editor && "function" == typeof componentInstance21.editor.setFields && componentInstance21.editor.setFields(componentInstance21.fields), prevValue15.next = 11, componentInstance21.loadPreviewRows();
            case 11:
              componentInstance21.scheduleRefresh();
            case 12:
            case "end":
              return prevValue15.stop();
          }
        }, resolveValue15);
      }))();
    },
    loadPreviewRows: function () {
      var componentInstance22 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue16() {
        var localValue83, localValue84, localValue85, localValue86, localValue87;
        return regeneratorRuntime.a().wrap(function (prevValue16) {
          for (;;) switch (prevValue16.prev = prevValue16.next) {
            case 0:
              if (localValue83 = ++componentInstance22.previewQueryGeneration, componentInstance22.previewLoading = true, componentInstance22.previewError = "", prevValue16.prev = 3, localValue84 = chartRangeOptions.createChartRangeSelection(componentInstance22.datasetOptions, componentInstance22.serialiseParameters(), componentInstance22.schemeParameterValues), !componentInstance22.isExternalDataset || localValue84.externalTable || localValue84.externalSql) {
                prevValue16.next = 7;
                break;
              }
              throw new Error("请先选择外部数据表或输入 SQL 查询");
            case 7:
              return prevValue16.next = 9, customReportApi.customReportDatasetPreview(chartRangeOptions.buildChartRangeParams(componentInstance22.dataset, extendsHelper(extendsHelper({}, localValue84), {}, {
                limit: localValue84.limit
              }), {
                range: localValue84.range
              }));
            case 9:
              if (localValue85 = prevValue16.sent, localValue83 === componentInstance22.previewQueryGeneration) {
                prevValue16.next = 12;
                break;
              }
              return prevValue16.abrupt("return", false);
            case 12:
              if ((localValue86 = localValue85 && localValue85.data) && Number(localValue86.code) === 0) {
                prevValue16.next = 16;
                break;
              }
              throw localValue87 = localValue86 && void 0 !== localValue86.code ? "（错误码 ".concat(localValue86.code, "）") : "", new Error(localValue86 && (localValue86.error || localValue86.msg) || "数据预览失败".concat(localValue87));
            case 16:
              if (componentInstance22.rawPreviewRows = Array.isArray(localValue86.rows) ? localValue86.rows.map(function (item50, itemIndex4) {
                return extendsHelper(extendsHelper({}, item50), {}, {
                  _row: itemIndex4
                });
              }) : [], componentInstance22.previewComplete = false !== localValue86.complete && !localValue86.truncated, componentInstance22.previewAggregated = Boolean(localValue86.aggregated), componentInstance22.previewSourceRows = Number(localValue86.sourceRows) || componentInstance22.rawPreviewRows.length, !localValue84.aggregate || "none" === localValue84.aggregate || componentInstance22.previewAggregated) {
                prevValue16.next = 22;
                break;
              }
              throw new Error("统计服务未返回完整统计结果，请更新服务端后重试");
            case 22:
              return componentInstance22.previewRows = componentInstance22.rawPreviewRows, componentInstance22.editor && componentInstance22.editor.updatePreviewRows && componentInstance22.editor.updatePreviewRows(componentInstance22.previewRows), prevValue16.abrupt("return", true);
            case 27:
              if (prevValue16.prev = 27, prevValue16.t0 = prevValue16.catch(3), localValue83 === componentInstance22.previewQueryGeneration) {
                prevValue16.next = 31;
                break;
              }
              return prevValue16.abrupt("return", false);
            case 31:
              return componentInstance22.rawPreviewRows = [], componentInstance22.previewRows = [], componentInstance22.editor && "function" == typeof componentInstance22.editor.updatePreviewRows && componentInstance22.editor.updatePreviewRows([]), componentInstance22.previewError = prevValue16.t0.message || "数据预览失败", prevValue16.abrupt("return", false);
            case 36:
              return prevValue16.prev = 36, localValue83 === componentInstance22.previewQueryGeneration && (componentInstance22.previewLoading = false), prevValue16.finish(36);
            case 39:
            case "end":
              return prevValue16.stop();
          }
        }, resolveValue16, null, [[3, 27, 36, 39]]);
      }))();
    },
    runDatasetQuery: function () {
      var componentInstance23 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue17() {
        return regeneratorRuntime.a().wrap(function (prevValue17) {
          for (;;) switch (prevValue17.prev = prevValue17.next) {
            case 0:
              return prevValue17.next = 2, componentInstance23.loadPreviewRows();
            case 2:
              if (!prevValue17.sent) {
                prevValue17.next = 4;
                break;
              }
              componentInstance23.showDataSourcePanel = false;
            case 4:
            case "end":
              return prevValue17.stop();
          }
        }, resolveValue17);
      }))();
    },
    updatePreviewTransform: function () {
      var selectedValue7 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.datasetOptions;
      if (!this.previewAggregated && this.previewComplete) {
        var reduceValue = this.parameters.reduce(function (accumulator2, currentItem2) {
          return void 0 !== currentItem2.defaultValue && "" !== currentItem2.defaultValue && (accumulator2[currentItem2.name] = currentItem2.defaultValue), accumulator2;
        }, extendsHelper({}, this.schemeParameterValues));
        this.previewRows = historyDataSeries.buildHistoryDataSeries(this.rawPreviewRows, selectedValue7).map(function (item51) {
          return extendsHelper(extendsHelper({}, item51), {}, {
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
    insertField: function (valueF) {
      this.editor && this.editor.insertField(valueF);
    },
    insertFormula: function () {
      this.editor && "function" == typeof this.editor.insertFormula && this.editor.insertFormula(this.adaptFormulaRows(this.formulaDraft));
    },
    adaptFormulaRows: function (valueG) {
      var detailRowNumberValue = this.detailRowNumber;
      return String(valueG || "").replace(/\b([A-Z]{1,3})3\b/g, function (leftItem, leftItem2) {
        return "".concat(leftItem2).concat(detailRowNumberValue);
      });
    },
    filterCatalogOption: function (valueH, componentOptionsValue) {
      var selectedValue8 = componentOptionsValue && componentOptionsValue.componentOptions && componentOptionsValue.componentOptions.propsData ? componentOptionsValue.componentOptions.propsData.value : "";
      return (this.catalogTextMap[selectedValue8] || "").includes(String(valueH || "").trim().toLowerCase());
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
          selectedValue9 = this.selectedChartId ? this.editor.updateChart(this.selectedChartId, extendsHelper({}, this.chartDraft)) : this.editor.insertChart(extendsHelper({}, this.chartDraft));
        selectedValue9 ? (this.charts = this.editor.getCharts(), this.selectedChartId = selectedValue9.id, this.chartDraft = extendsHelper(extendsHelper(extendsHelper({}, this.chartDraft), selectedValue9), {}, {
          valueFields: selectedValue9.valueFields.slice()
        }), this.$message.success(booleanValue ? this.$t("customReport.designerChartUpdated") : this.$t("customReport.designerChartInserted"))) : this.$message.warning(this.$t("customReport.designerSelectArea"));
      } catch (localValue88) {
        this.$message.error(this.$t("customReport.designerChartInsertFailed"));
      }
    },
    openChartProperties: function () {
      var componentInstance24 = this;
      this.propertyTab = "charts";
      window.innerWidth <= 1180 && this.$nextTick(function () {
        componentInstance24.$refs.properties && componentInstance24.$refs.properties.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      });
    },
    openReportProperties: function () {
      var componentInstance25 = this;
      this.propertyTab = "report";
      window.innerWidth <= 1180 && this.$nextTick(function () {
        componentInstance25.$refs.properties && componentInstance25.$refs.properties.scrollIntoView({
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
      var componentInstance26 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue18() {
        var localValue89, localValue90, localValue91, localValue92, localValue93, localValue94, localValue95, localValue96;
        return regeneratorRuntime.a().wrap(function (prevValue18) {
          for (;;) switch (prevValue18.prev = prevValue18.next) {
            case 0:
              if (componentInstance26.editor && !componentInstance26.saving) {
                prevValue18.next = 2;
                break;
              }
              return prevValue18.abrupt("return", false);
            case 2:
              if (componentInstance26.saving = true, prevValue18.prev = 3, String(componentInstance26.report.name || "").trim()) {
                prevValue18.next = 6;
                break;
              }
              throw new Error("请输入报表名称");
            case 6:
              return localValue89 = componentInstance26.serialiseParameters(), localValue90 = componentInstance26.serialiseConditionRules(), prevValue18.next = 10, componentInstance26.editor.save({
                title: componentInstance26.report.name,
                dataset: componentInstance26.dataset,
                datasetOptions: componentInstance26.datasetOptions,
                parameters: localValue89,
                print: componentInstance26.printOptions,
                runtime: componentInstance26.runtimeOptions
              });
            case 10:
              if (localValue91 = prevValue18.sent, localValue92 = new Set(componentInstance26.fields.map(function (item52) {
                return item52.name;
              })), !(localValue93 = (localValue91.bindings && localValue91.bindings.fields || []).map(function (item53) {
                return item53.field || item53.name || item53.key;
              }).filter(function (item54) {
                return item54 && !localValue92.has(item54);
              })).length) {
                prevValue18.next = 15;
                break;
              }
              throw new Error("当前数据集不存在字段：".concat(Array.from(new Set(localValue93)).join("、")));
            case 15:
              if (!(localValue94 = localValue90.map(function (item55) {
                return item55.field;
              }).filter(function (item56) {
                return !localValue92.has(item56);
              })).length) {
                prevValue18.next = 18;
                break;
              }
              throw new Error("条件格式引用了当前数据集不存在的字段：".concat(Array.from(new Set(localValue94)).join("、")));
            case 18:
              if (!(localValue95 = (localValue91.charts || []).map(function (item57) {
                var derivedList3 = [item57.categoryField].concat(toConsumableArray(Array.isArray(item57.valueFields) ? item57.valueFields : [])).filter(function (item58) {
                  return item58;
                }).filter(function (item59) {
                  return !localValue92.has(item59);
                });
                return derivedList3.length ? "“".concat(item57.title || item57.type || "未命名图表", "”缺少：").concat(Array.from(new Set(derivedList3)).join("、")) : "";
              }).filter(Boolean)).length) {
                prevValue18.next = 21;
                break;
              }
              throw new Error("图表引用了当前数据集不存在的字段，请重新选择：".concat(localValue95.join("；")));
            case 21:
              return prevValue18.next = 23, customReportApi.customReportTemplate3(componentInstance26.report.uuid, {
                name: componentInstance26.report.name,
                description: componentInstance26.report.description,
                groupUuid: componentInstance26.report.groupUuid || "",
                status: componentInstance26.report.status || "draft",
                schema: extendsHelper(extendsHelper({}, localValue91), {}, {
                  parameters: localValue89,
                  conditionalRules: localValue90,
                  datasetFields: componentInstance26.fields,
                  datasetOptions: extendsHelper(extendsHelper({}, componentInstance26.datasetOptions), {}, {
                    limit: Number(componentInstance26.datasetOptions.limit) || 200
                  }),
                  runtime: extendsHelper({}, componentInstance26.runtimeOptions),
                  images: componentInstance26.images,
                  print: extendsHelper({}, componentInstance26.printOptions)
                })
              });
            case 23:
              if ((localValue96 = prevValue18.sent).data && Number(localValue96.data.code) === 0) {
                prevValue18.next = 26;
                break;
              }
              throw new Error(localValue96.data && (localValue96.data.error || localValue96.data.msg) || "保存失败");
            case 26:
              return localValue96.data && localValue96.data.data && (componentInstance26.report = extendsHelper(extendsHelper({}, componentInstance26.report), localValue96.data.data)), componentInstance26.schema = extendsHelper(extendsHelper({}, localValue91), {}, {
                parameters: localValue89,
                conditionalRules: localValue90,
                datasetFields: componentInstance26.fields,
                datasetOptions: extendsHelper(extendsHelper({}, componentInstance26.datasetOptions), {}, {
                  limit: Number(componentInstance26.datasetOptions.limit) || 200
                }),
                runtime: extendsHelper({}, componentInstance26.runtimeOptions),
                images: componentInstance26.images,
                print: extendsHelper({}, componentInstance26.printOptions)
              }), componentInstance26.$message.success(componentInstance26.$t("customReport.designerSaveSuccess")), prevValue18.abrupt("return", true);
            case 32:
              return prevValue18.prev = 32, prevValue18.t0 = prevValue18.catch(3), componentInstance26.$message.error(prevValue18.t0.message || componentInstance26.$t("customReport.designerSaveFailed")), prevValue18.abrupt("return", false);
            case 36:
              return prevValue18.prev = 36, componentInstance26.saving = false, prevValue18.finish(36);
            case 39:
            case "end":
              return prevValue18.stop();
          }
        }, resolveValue18, null, [[3, 32, 36, 39]]);
      }))();
    },
    publish: function () {
      var componentInstance27 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue19() {
        var localValue97, localValue98;
        return regeneratorRuntime.a().wrap(function (prevValue19) {
          for (;;) switch (prevValue19.prev = prevValue19.next) {
            case 0:
              if (componentInstance27.editor && !componentInstance27.saving && !componentInstance27.publishing) {
                prevValue19.next = 2;
                break;
              }
              return prevValue19.abrupt("return", false);
            case 2:
              return prevValue19.next = 4, componentInstance27.save();
            case 4:
              if (prevValue19.sent) {
                prevValue19.next = 7;
                break;
              }
              return prevValue19.abrupt("return", false);
            case 7:
              return componentInstance27.publishing = true, prevValue19.prev = 8, prevValue19.next = 11, customReportApi.customReportTemplate4(componentInstance27.report.uuid);
            case 11:
              if ((localValue97 = prevValue19.sent).data && Number(localValue97.data.code) === 0) {
                prevValue19.next = 14;
                break;
              }
              throw new Error(localValue97.data && (localValue97.data.error || localValue97.data.msg) || "发布失败");
            case 14:
              return (localValue98 = localValue97.data && localValue97.data.data) && (componentInstance27.report = extendsHelper(extendsHelper({}, componentInstance27.report), localValue98)), componentInstance27.$message.success(componentInstance27.$t("customReport.designerPublishSuccess")), prevValue19.abrupt("return", true);
            case 20:
              return prevValue19.prev = 20, prevValue19.t0 = prevValue19.catch(8), componentInstance27.$message.error(prevValue19.t0.message || componentInstance27.$t("customReport.designerPublishFailed")), prevValue19.abrupt("return", false);
            case 24:
              return prevValue19.prev = 24, componentInstance27.publishing = false, prevValue19.finish(24);
            case 27:
            case "end":
              return prevValue19.stop();
          }
        }, resolveValue19, null, [[8, 20, 24, 27]]);
      }))();
    },
    openVersions: function () {
      var componentInstance28 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue20() {
        var localValue99, localValue100;
        return regeneratorRuntime.a().wrap(function (prevValue20) {
          for (;;) switch (prevValue20.prev = prevValue20.next) {
            case 0:
              return componentInstance28.versionsVisible = true, componentInstance28.versionsLoading = true, prevValue20.prev = 2, prevValue20.next = 5, customReportApi.customReportTemplate5(componentInstance28.report.uuid);
            case 5:
              if (localValue99 = prevValue20.sent, (localValue100 = localValue99 && localValue99.data) && Number(localValue100.code) === 0) {
                prevValue20.next = 9;
                break;
              }
              throw new Error("版本列表加载失败");
            case 9:
              componentInstance28.versions = Array.isArray(localValue100.list) ? localValue100.list : [];
              prevValue20.next = 15;
              break;
            case 12:
              prevValue20.prev = 12;
              prevValue20.t0 = prevValue20.catch(2);
              componentInstance28.$message.error(prevValue20.t0.message || componentInstance28.$t("customReport.designerVersionLoadFailed"));
            case 15:
              return prevValue20.prev = 15, componentInstance28.versionsLoading = false, prevValue20.finish(15);
            case 18:
            case "end":
              return prevValue20.stop();
          }
        }, resolveValue20, null, [[2, 12, 15, 18]]);
      }))();
    },
    restoreVersion: function (recordEntry) {
      var componentInstance29 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue21() {
        var localValue101, localValue102, localValue103, localValue104;
        return regeneratorRuntime.a().wrap(function (prevValue21) {
          for (;;) switch (prevValue21.prev = prevValue21.next) {
            case 0:
              return prevValue21.prev = 0, prevValue21.next = 3, customReportApi.customReportTemplate6(componentInstance29.report.uuid, recordEntry.uuid);
            case 3:
              if (localValue101 = prevValue21.sent, (localValue102 = localValue101 && localValue101.data) && Number(localValue102.code) === 0 && localValue102.data) {
                prevValue21.next = 7;
                break;
              }
              throw new Error("版本读取失败");
            case 7:
              return localValue103 = "string" == typeof localValue102.data.schema ? JSON.parse(localValue102.data.schema) : localValue102.data.schema, reportTemplateWorkbook.normalizeReportTemplate(localValue103), reportTemplateWorkbook.validateReportTemplate(localValue103), prevValue21.next = 12, customReportApi.customReportTemplate3(componentInstance29.report.uuid, {
                name: componentInstance29.report.name,
                description: componentInstance29.report.description,
                schema: localValue103
              });
            case 12:
              if ((localValue104 = prevValue21.sent).data && Number(localValue104.data.code) === 0) {
                prevValue21.next = 15;
                break;
              }
              throw new Error("版本恢复失败");
            case 15:
              return componentInstance29.report = extendsHelper(extendsHelper({}, componentInstance29.report), localValue104.data.data), componentInstance29.schema = localValue103, componentInstance29.parameters = componentInstance29.normaliseParameters(componentInstance29.schema.parameters), componentInstance29.conditionRules = componentInstance29.normaliseConditionRules(componentInstance29.schema.conditionalRules), componentInstance29.editor && componentInstance29.editor.destroy(), componentInstance29.editor = null, componentInstance29.editorReady = false, componentInstance29.dataset = componentInstance29.schema.dataset || "history", componentInstance29.clearRefreshTimer(), componentInstance29.invalidatePreview(), componentInstance29.schemeParameterValues = {}, componentInstance29.selectedSchemeUuid = void 0, componentInstance29.datasetOptions = extendsHelper(extendsHelper({}, handleAction()), componentInstance29.schema.datasetOptions || {}), componentInstance29.datasetOptions.deviceUuids = componentInstance29.datasetOptions.deviceUuids || componentInstance29.datasetOptions.deviceUuidsText || [], componentInstance29.datasetOptions.dataUuids = componentInstance29.datasetOptions.dataUuids || componentInstance29.datasetOptions.dataUuidsText || [], delete componentInstance29.datasetOptions.deviceUuidsText, delete componentInstance29.datasetOptions.dataUuidsText, componentInstance29.printOptions = extendsHelper(extendsHelper({}, {
                paperSize: "A4",
                orientation: "landscape",
                repeatHeader: true,
                rowsPerPage: 0,
                headerText: "",
                footerText: ""
              }), componentInstance29.schema.print || {}), componentInstance29.printOptions.rowsPerPage = Number(componentInstance29.printOptions.rowsPerPage) || 0, componentInstance29.runtimeOptions = extendsHelper({
                autoRefresh: false,
                refreshSeconds: 10
              }, componentInstance29.schema.runtime || {}), componentInstance29.images = Array.isArray(componentInstance29.schema.images) ? componentInstance29.schema.images.map(function (item60) {
                return extendsHelper({}, item60);
              }) : [], componentInstance29.charts = Array.isArray(componentInstance29.schema.charts) ? componentInstance29.schema.charts : [], prevValue21.next = 39, componentInstance29.loadFields();
            case 39:
              return prevValue21.next = 41, componentInstance29.loadPreviewRows();
            case 41:
              return prevValue21.next = 43, componentInstance29.$nextTick();
            case 43:
              return prevValue21.next = 45, componentInstance29.mountEditor();
            case 45:
              componentInstance29.scheduleRefresh();
              componentInstance29.versionsVisible = false;
              componentInstance29.$message.success(componentInstance29.$t("customReport.designerVersionRestored"));
              prevValue21.next = 53;
              break;
            case 50:
              prevValue21.prev = 50;
              prevValue21.t0 = prevValue21.catch(0);
              componentInstance29.$message.error(prevValue21.t0.message || componentInstance29.$t("customReport.designerVersionRestoreFailed"));
            case 53:
            case "end":
              return prevValue21.stop();
          }
        }, resolveValue21, null, [[0, 50]]);
      }))();
    },
    formatDate: function (valueJ) {
      return valueJ ? new Date(valueJ).toLocaleString() : "-";
    },
    backToList: function () {
      this.$router.push("/CustomReport");
    },
    copyTemplate: function () {
      var componentInstance30 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue22() {
        var localValue105, localValue106;
        return regeneratorRuntime.a().wrap(function (prevValue22) {
          for (;;) switch (prevValue22.prev = prevValue22.next) {
            case 0:
              return prevValue22.next = 2, componentInstance30.save();
            case 2:
              if (prevValue22.sent) {
                prevValue22.next = 4;
                break;
              }
              return prevValue22.abrupt("return");
            case 4:
              return prevValue22.prev = 4, prevValue22.next = 7, customReportApi.customReportTemplate({
                name: "".concat(componentInstance30.report.name || "报表", " - 副本"),
                description: componentInstance30.report.description || "",
                schema: componentInstance30.schema
              });
            case 7:
              if (localValue105 = prevValue22.sent, (localValue106 = localValue105 && localValue105.data) && Number(localValue106.code) === 0 && localValue106.data && localValue106.data.uuid) {
                prevValue22.next = 11;
                break;
              }
              throw new Error(localValue106 && localValue106.msg || "模板复制失败");
            case 11:
              componentInstance30.$router.push("/CustomReportDesigner/".concat(localValue106.data.uuid));
              prevValue22.next = 17;
              break;
            case 14:
              prevValue22.prev = 14;
              prevValue22.t0 = prevValue22.catch(4);
              componentInstance30.$message.error(prevValue22.t0.message || componentInstance30.$t("customReport.designerCopyFailed"));
            case 17:
            case "end":
              return prevValue22.stop();
          }
        }, resolveValue22, null, [[4, 14]]);
      }))();
    },
    openImport: function () {
      this.$refs.importInput && this.$refs.importInput.click();
    },
    importTemplate: function (eventTarget) {
      var componentInstance31 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue23() {
        var localValue107, localValue108, localValue109, localValue110, localValue111;
        return regeneratorRuntime.a().wrap(function (prevValue23) {
          for (;;) switch (prevValue23.prev = prevValue23.next) {
            case 0:
              if (localValue107 = eventTarget.target, localValue108 = localValue107.files && localValue107.files[0]) {
                prevValue23.next = 4;
                break;
              }
              return prevValue23.abrupt("return");
            case 4:
              return prevValue23.prev = 4, componentInstance31.clearRefreshTimer(), componentInstance31.invalidatePreview(), prevValue23.next = 9, Promise.resolve(module_569c);
            case 9:
              return localValue109 = prevValue23.sent, localValue110 = localValue109.importExcelTemplate, prevValue23.next = 13, localValue110(localValue108, componentInstance31.report.name);
            case 13:
              return localValue111 = prevValue23.sent, componentInstance31.dataset = componentInstance31.dataset || localValue111.dataset, componentInstance31.schema = extendsHelper(extendsHelper({}, localValue111), {}, {
                dataset: componentInstance31.dataset,
                parameters: localValue111.parameters || componentInstance31.schema.parameters || [],
                conditionalRules: localValue111.conditionalRules || componentInstance31.schema.conditionalRules || [],
                datasetOptions: extendsHelper(extendsHelper({}, localValue111.datasetOptions), componentInstance31.datasetOptions),
                runtime: extendsHelper({}, componentInstance31.runtimeOptions),
                print: extendsHelper({}, componentInstance31.printOptions)
              }), componentInstance31.images = Array.isArray(localValue111.images) ? localValue111.images.map(function (item61) {
                return extendsHelper({}, item61);
              }) : [], componentInstance31.parameters = componentInstance31.normaliseParameters(componentInstance31.schema.parameters), componentInstance31.conditionRules = componentInstance31.normaliseConditionRules(componentInstance31.schema.conditionalRules), componentInstance31.datasetOptions = extendsHelper(extendsHelper({}, componentInstance31.datasetOptions), componentInstance31.schema.datasetOptions), componentInstance31.datasetOptions.deviceUuids = componentInstance31.datasetOptions.deviceUuids || [], componentInstance31.datasetOptions.dataUuids = componentInstance31.datasetOptions.dataUuids || [], componentInstance31.editor && componentInstance31.editor.destroy(), componentInstance31.editor = null, componentInstance31.editorReady = false, prevValue23.next = 27, componentInstance31.loadFields();
            case 27:
              return prevValue23.next = 29, componentInstance31.loadPreviewRows();
            case 29:
              return prevValue23.next = 31, componentInstance31.$nextTick();
            case 31:
              return prevValue23.next = 33, componentInstance31.mountEditor();
            case 33:
              componentInstance31.$message.success(componentInstance31.$t("customReport.designerExcelImported"));
              prevValue23.next = 39;
              break;
            case 36:
              prevValue23.prev = 36;
              prevValue23.t0 = prevValue23.catch(4);
              componentInstance31.$message.error(prevValue23.t0.message || componentInstance31.$t("customReport.designerExcelImportFailed"));
            case 39:
              return prevValue23.prev = 39, localValue107.value = "", componentInstance31.scheduleRefresh(), prevValue23.finish(39);
            case 43:
            case "end":
              return prevValue23.stop();
          }
        }, resolveValue23, null, [[4, 36, 39, 43]]);
      }))();
    },
    exportTemplate: function () {
      var componentInstance32 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue24() {
        return regeneratorRuntime.a().wrap(function (prevValue24) {
          for (;;) switch (prevValue24.prev = prevValue24.next) {
            case 0:
              return prevValue24.next = 2, componentInstance32.save();
            case 2:
              if (prevValue24.sent) {
                prevValue24.next = 4;
                break;
              }
              return prevValue24.abrupt("return");
            case 4:
              return prevValue24.prev = 4, prevValue24.next = 7, reportExcelExporter.exportReportWorkbook(componentInstance32.report.name || "报表模板", componentInstance32.schema, []);
            case 7:
              componentInstance32.$message.success(componentInstance32.$t("customReport.designerExported"));
              prevValue24.next = 13;
              break;
            case 10:
              prevValue24.prev = 10;
              prevValue24.t0 = prevValue24.catch(4);
              componentInstance32.$message.error(prevValue24.t0.message || componentInstance32.$t("customReport.designerExportFailed"));
            case 13:
            case "end":
              return prevValue24.stop();
          }
        }, resolveValue24, null, [[4, 10]]);
      }))();
    },
    openJsonImport: function () {
      this.$refs.jsonInput && this.$refs.jsonInput.click();
    },
    exportSchemaJson: function () {
      var componentInstance33 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue25() {
        var localValue112, localValue113, localValue114, localValue115;
        return regeneratorRuntime.a().wrap(function (prevValue25) {
          for (;;) switch (prevValue25.prev = prevValue25.next) {
            case 0:
              return prevValue25.next = 2, componentInstance33.save();
            case 2:
              if (prevValue25.sent) {
                prevValue25.next = 4;
                break;
              }
              return prevValue25.abrupt("return");
            case 4:
              localValue112 = JSON.stringify(componentInstance33.schema || {}, null, 2);
              localValue113 = new Blob([localValue112], {
                type: "application/json;charset=utf-8"
              });
              localValue114 = window.URL.createObjectURL(localValue113);
              (localValue115 = document.createElement("a")).href = localValue114;
              localValue115.download = "".concat((componentInstance33.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".json");
              document.body.appendChild(localValue115);
              localValue115.click();
              document.body.removeChild(localValue115);
              window.setTimeout(function () {
                return window.URL.revokeObjectURL(localValue114);
              }, 0);
            case 14:
            case "end":
              return prevValue25.stop();
          }
        }, resolveValue25);
      }))();
    },
    importSchemaJson: function (nodeEvent) {
      var componentInstance34 = this,
        targetValue = nodeEvent.target,
        selectedValue10 = targetValue.files && targetValue.files[0];
      if (selectedValue10) {
        if (selectedValue10.size > 8388608) return targetValue.value = "", void this.$message.error(this.$t("customReport.designerExcelSizeLimit"));
        var fileReaderInstance2 = new FileReader();
        fileReaderInstance2.onload = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue26() {
          var localValue116;
          return regeneratorRuntime.a().wrap(function (prevValue26) {
            for (;;) switch (prevValue26.prev = prevValue26.next) {
              case 0:
                return prevValue26.prev = 0, localValue116 = JSON.parse(String(fileReaderInstance2.result || "{}")), reportTemplateWorkbook.normalizeReportTemplate(localValue116), reportTemplateWorkbook.validateReportTemplate(localValue116), componentInstance34.clearRefreshTimer(), componentInstance34.invalidatePreview(), componentInstance34.schema = localValue116, componentInstance34.schemeParameterValues = {}, componentInstance34.selectedSchemeUuid = void 0, componentInstance34.parameters = componentInstance34.normaliseParameters(localValue116.parameters), componentInstance34.conditionRules = componentInstance34.normaliseConditionRules(localValue116.conditionalRules), componentInstance34.dataset = localValue116.dataset || componentInstance34.dataset, componentInstance34.datasetOptions = extendsHelper(extendsHelper({}, handleAction()), localValue116.datasetOptions || {}), componentInstance34.runtimeOptions = extendsHelper({
                  autoRefresh: false,
                  refreshSeconds: 10
                }, localValue116.runtime || {}), componentInstance34.printOptions = extendsHelper(extendsHelper({}, {
                  paperSize: "A4",
                  orientation: "landscape",
                  repeatHeader: true,
                  rowsPerPage: 0,
                  headerText: "",
                  footerText: ""
                }), localValue116.print || {}), componentInstance34.images = Array.isArray(localValue116.images) ? localValue116.images : [], componentInstance34.charts = Array.isArray(localValue116.charts) ? localValue116.charts : [], componentInstance34.editor && componentInstance34.editor.destroy(), componentInstance34.editor = null, componentInstance34.editorReady = false, prevValue26.next = 22, componentInstance34.loadFields();
              case 22:
                return prevValue26.next = 24, componentInstance34.loadPreviewRows();
              case 24:
                return prevValue26.next = 26, componentInstance34.$nextTick();
              case 26:
                return prevValue26.next = 28, componentInstance34.mountEditor();
              case 28:
                componentInstance34.scheduleRefresh();
                componentInstance34.$message.success(componentInstance34.$t("customReport.designerJsonImported"));
                prevValue26.next = 35;
                break;
              case 32:
                prevValue26.prev = 32;
                prevValue26.t0 = prevValue26.catch(0);
                componentInstance34.$message.error(prevValue26.t0.message || componentInstance34.$t("customReport.designerJsonImportFailed"));
              case 35:
                return prevValue26.prev = 35, targetValue.value = "", prevValue26.finish(35);
              case 38:
              case "end":
                return prevValue26.stop();
            }
          }, resolveValue26, null, [[0, 32, 35, 38]]);
        }));
        fileReaderInstance2.onerror = function () {
          targetValue.value = "";
          componentInstance34.$message.error(componentInstance34.$t("customReport.designerJsonReadFailed"));
        };
        fileReaderInstance2.readAsText(selectedValue10, "utf-8");
      }
    },
    openImageImport: function () {
      this.$refs.imageInput && this.$refs.imageInput.click();
    },
    insertImageFile: function (eventA) {
      var componentInstance35 = this,
        targetValue2 = eventA.target,
        selectedValue11 = targetValue2.files && targetValue2.files[0];
      if (selectedValue11) {
        if (this.images.reduce(function (accumulator3, currentItem3) {
          return accumulator3 + 0.75 * String(currentItem3.dataUrl || "").length;
        }, 0) + selectedValue11.size > 5242880) return this.$message.warning(this.$t("customReport.designerImageSizeLimit")), void (targetValue2.value = "");
        var fileReaderInstance3 = new FileReader();
        fileReaderInstance3.onload = function () {
          componentInstance35.editor && componentInstance35.editor.insertImage && (componentInstance35.editor.insertImage(fileReaderInstance3.result, selectedValue11.name), componentInstance35.$message.success(componentInstance35.$t("customReport.designerImageInserted")));
          targetValue2.value = "";
        };
        fileReaderInstance3.onerror = function () {
          componentInstance35.$message.error(componentInstance35.$t("customReport.designerImageReadFailed"));
          targetValue2.value = "";
        };
        fileReaderInstance3.readAsDataURL(selectedValue11);
      }
    },
    scheduleRefresh: function () {
      var componentInstance36 = this;
      if (this.clearRefreshTimer(), this.runtimeOptions.autoRefresh) {
        var minValue = Math.min(Math.max(Number(this.runtimeOptions.refreshSeconds) || 10, 1), 3600);
        this.refreshTimer = window.setInterval(function () {
          componentInstance36.previewLoading || componentInstance36.loadPreviewRows();
        }, 1000 * minValue);
      }
    },
    clearRefreshTimer: function () {
      this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    preview: function () {
      var componentInstance37 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue27() {
        var localValue117, localValue118;
        return regeneratorRuntime.a().wrap(function (prevValue27) {
          for (;;) switch (prevValue27.prev = prevValue27.next) {
            case 0:
              return prevValue27.next = 2, componentInstance37.save();
            case 2:
              prevValue27.sent && (localValue117 = {
                path: "/CustomReportPreview/".concat(componentInstance37.report.uuid)
              }, (localValue118 = window.open("about:blank", "_blank")) && (localValue118.opener = null), localValue118 && !localValue118.closed ? localValue118.location.replace(componentInstance37.$router.resolve(localValue117).href) : componentInstance37.$router.push(localValue117));
            case 4:
            case "end":
              return prevValue27.stop();
          }
        }, resolveValue27);
      }))();
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-f30b4c2c.css */
.custom-report-dialog .ant-modal {
  top: 6vh;
  padding-bottom: 24px;
}
.custom-report-dialog .ant-modal-content {
  overflow: hidden;
  border-radius: 8px;
  -webkit-box-shadow: 0 18px 48px rgba(20, 42, 51, 0.18);
  box-shadow: 0 18px 48px rgba(20, 42, 51, 0.18);
}
.custom-report-dialog .ant-modal-header {
  min-height: 52px;
  padding: 14px 20px;
  border-bottom: 1px solid #e6ecef;
  background: #fff;
}
.custom-report-dialog .ant-modal-title {
  color: #1f323b;
  font-size: 15px;
  font-weight: 600;
  line-height: 24px;
}
.custom-report-dialog .ant-modal-close-x {
  width: 52px;
  height: 52px;
  color: #7c8b93;
  line-height: 52px;
}
.custom-report-dialog .ant-modal-close:hover .ant-modal-close-x {
  color: #0f8a80;
}
.custom-report-dialog .ant-modal-body {
  max-height: calc(100vh - 168px);
  padding: 18px 20px 20px;
  overflow-y: auto;
  color: #32424c;
}
.custom-report-dialog .ant-modal-footer {
  padding: 12px 20px;
  border-top: 1px solid #e6ecef;
  background: #fbfcfd;
}
.custom-report-dialog .ant-modal-footer .ant-btn + .ant-btn {
  margin-left: 8px;
}
.custom-report-dialog .ant-calendar-picker-input,
.custom-report-dialog .ant-input,
.custom-report-dialog .ant-input-number,
.custom-report-dialog .ant-select-selection--multiple,
.custom-report-dialog .ant-select-selection--single,
.custom-report-dialog .ant-time-picker-input {
  height: 32px;
  min-height: 32px;
  max-height: 32px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border-radius: 4px;
}
.custom-report-dialog .ant-input {
  padding: 4px 11px;
  line-height: 22px;
}
.custom-report-dialog textarea.ant-input {
  height: auto;
  min-height: 0;
  max-height: none;
  padding: 6px 11px;
  line-height: 20px;
}
.custom-report-dialog .ant-input-number-input {
  height: 30px;
  line-height: 30px;
}
.custom-report-dialog .ant-input-number-handler-wrap {
  height: 32px;
}
.custom-report-dialog .ant-input-number-sm,
.custom-report-dialog .ant-input-sm,
.custom-report-dialog .ant-select-sm .ant-select-selection,
.custom-report-dialog .ant-select-sm .ant-select-selection--multiple,
.custom-report-dialog .ant-select-sm .ant-select-selection--single {
  height: 32px;
  min-height: 32px;
  max-height: 32px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.custom-report-dialog .ant-input-sm {
  padding: 4px 11px;
  line-height: 22px;
}
.custom-report-dialog .ant-input-number-sm .ant-input-number-input {
  height: 30px;
  line-height: 30px;
}
.custom-report-dialog .ant-select-sm .ant-select-selection--single,
.custom-report-dialog .ant-select-sm .ant-select-selection__rendered {
  line-height: 30px;
}
.custom-report-dialog .ant-select-sm .ant-select-selection--multiple {
  padding: 1px 26px 1px 4px;
}
.custom-report-dialog .ant-select-sm .ant-select-selection--multiple .ant-select-selection__rendered {
  height: 28px;
  line-height: 28px;
}
.custom-report-dialog .ant-select-sm .ant-select-selection--multiple .ant-select-selection__choice {
  height: 24px;
  margin-top: 2px;
  line-height: 22px;
}
.custom-report-dialog .ant-calendar-picker-input.ant-input-sm {
  height: 32px;
  line-height: 30px;
}
.custom-report-dialog .ant-select-selection--single,
.custom-report-dialog .ant-select-selection__rendered {
  line-height: 30px;
}
.custom-report-dialog .ant-select-selection__placeholder {
  height: 20px;
  margin-top: -10px;
  line-height: 20px;
}
.custom-report-dialog .ant-select-selection--multiple {
  padding: 1px 26px 1px 4px;
  overflow: hidden;
}
.custom-report-dialog .ant-select-selection--multiple .ant-select-selection__rendered {
  height: 28px;
  margin: 0 4px 0 0;
  line-height: 28px;
}
.custom-report-dialog .ant-select-selection--multiple .ant-select-selection__rendered > ul {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  height: 28px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  overflow: hidden;
  white-space: nowrap;
}
.custom-report-dialog .ant-select-selection--multiple .ant-select-selection__rendered > ul > li {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
}
.custom-report-dialog .ant-select-selection--multiple .ant-select-selection__choice {
  height: 24px;
  max-width: 180px;
  margin: 2px 4px 0 0;
  overflow: hidden;
  line-height: 22px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.custom-report-dialog .ant-select-selection--multiple .ant-select-search__field__wrap {
  height: 26px;
}
.custom-report-dialog .ant-calendar-picker,
.custom-report-dialog .ant-time-picker {
  width: 100%;
}
.custom-report-dialog .ant-calendar-range-picker-input {
  height: 22px;
  line-height: 22px;
}
.custom-report-dialog .ant-form-item {
  margin-bottom: 12px;
}
.custom-report-dialog .ant-form-item-label {
  padding: 0 0 4px;
  line-height: 20px;
}
.custom-report-dialog .ant-form-item-label > label {
  height: auto;
  color: #5b6a73;
  font-size: 12px;
}
.custom-report-dialog .ant-form-explain {
  margin-top: 3px;
  font-size: 11px;
}
.custom-report-dialog .ant-modal-body .ant-btn:not(.ant-btn-link):not(.ant-btn-text),
.custom-report-dialog .ant-modal-footer .ant-btn {
  height: 32px;
  padding: 0 15px;
  border-radius: 4px;
  font-size: 13px;
  line-height: 30px;
}
.custom-report-dialog .ant-btn-sm {
  height: 28px;
  padding: 0 11px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 26px;
}
.custom-report-dialog .ant-btn-link {
  height: 28px;
  padding: 0 6px;
  line-height: 28px;
}
.custom-report-dialog .ant-table-small .ant-table-thead > tr > th {
  padding: 9px 10px;
  font-size: 12px;
}
.custom-report-dialog .ant-table-small .ant-table-tbody > tr > td {
  padding: 8px 10px;
  font-size: 12px;
}
.custom-report-dialog .ant-tabs-small .ant-tabs-bar {
  margin-bottom: 14px;
}
.custom-report-dialog .ant-tabs-small .ant-tabs-tab {
  padding: 8px 12px;
  font-size: 13px;
}
.custom-report-dialog .ant-alert {
  margin-top: 12px;
  padding: 8px 12px 8px 36px;
}
.custom-report-dialog .ant-alert .ant-alert-icon {
  top: 50%;
  left: 12px;
  -webkit-transform: translateY(-50%);
  transform: translateY(-50%);
}
.custom-report-dialog .ant-alert .ant-alert-message {
  font-size: 12px;
}
.custom-report-dialog .ant-modal-body > .ant-alert:first-child {
  margin-top: 0;
}
.custom-report-dialog .ant-empty {
  margin: 16px 0;
}
@media (max-width: 760px) {
  .custom-report-dialog .ant-modal {
    top: 0;
    margin: 8px auto;
  }
  .custom-report-dialog .ant-modal-body {
    max-height: calc(100vh - 132px);
    padding: 14px;
  }
}
.custom-report-dialog .event-form .ant-form-item {
  margin-bottom: 12px;
}
.custom-report-dialog .event-form .event-type-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  width: 100%;
}
.custom-report-dialog .event-form .event-type-group .ant-radio-button-wrapper {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  text-align: center;
}
.custom-report-dialog .event-form .event-form-hint {
  margin: -6px 0 12px;
  font-size: 12px;
  line-height: 16px;
  color: #8fa4b0;
}
.custom-report-dialog .event-form .ant-checkbox-wrapper {
  margin-bottom: 4px;
}
.custom-report-dialog .json-help-trigger {
  margin-left: 4px;
  font-size: 13px;
  vertical-align: -2px;
  color: #8c9aa5;
  cursor: pointer;
}
.custom-report-dialog .json-help-trigger:hover {
  color: #13c2c2;
}
.custom-report-dialog .json-help-body h4 {
  margin: 14px 0 4px;
  font-size: 13px;
  color: #2f3b44;
}
.custom-report-dialog .json-help-body h4:first-child {
  margin-top: 0;
}
.custom-report-dialog .json-help-body p,
.custom-report-dialog .json-help-body ul {
  margin: 0 0 6px;
  font-size: 12px;
  line-height: 20px;
  color: #5b6a73;
}
.custom-report-dialog .json-help-body ul {
  padding-left: 18px;
}
.custom-report-dialog .json-help-body pre {
  margin: 6px 0;
  padding: 8px 10px;
  background: #f6f8f9;
  border-radius: 4px;
  font-family: Consolas, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
  color: #4a5b66;
  white-space: pre-wrap;
}
.custom-report-dialog .json-help-params {
  margin-bottom: 4px;
}
.custom-report-dialog .json-help-param {
  margin-bottom: 8px;
  padding: 6px 8px;
  background: #f6f8f9;
  border-radius: 4px;
}
.custom-report-dialog .json-help-param-head {
  font-size: 12px;
  line-height: 18px;
  color: #2f3b44;
}
.custom-report-dialog .json-help-param-head b {
  font-weight: 600;
}
.custom-report-dialog .json-help-param-name {
  margin-left: 6px;
  font-family: Consolas, Menlo, monospace;
  color: #8c9aa5;
}
.custom-report-dialog .json-help-param-tag {
  margin: 0 0 0 6px;
  line-height: 16px;
}
.custom-report-dialog .json-help-param-desc {
  margin-top: 2px;
  font-size: 11px;
  line-height: 16px;
  color: #5b6a73;
}
.custom-report-dialog .ant-modal-body::-webkit-scrollbar {
  width: 1px;
  height: 1px;
}
.custom-report-dialog .ant-modal-body::-webkit-scrollbar-thumb {
  border-radius: 1px;
  background: #13c2c2;
}
.custom-report-dialog .ant-modal-body::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #e6fffb;
}
.custom-report-dialog .ant-modal-body::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-1d3a4fdc.css */
.report-workbench {
  --cr-border: #dfe7e9;
  --cr-panel: #fff;
  --cr-text: #2b3b44;
  --cr-muted: #7d8c93;
  --cr-accent: #0f8a80;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  width: 100%;
  min-width: 0;
  height: 100vh;
  min-height: 0;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  overflow: hidden;
  color: var(--cr-text);
  background: #eef2f3;
}
.designer-topbar {
  min-height: 52px;
  -ms-flex: 0 0 52px;
  flex: 0 0 52px;
  -ms-flex-align: center;
  gap: 14px;
  padding: 8px 16px;
  background: var(--cr-panel);
  border-bottom: 1px solid var(--cr-border);
  -webkit-box-shadow: 0 1px 3px rgba(24, 46, 55, 0.05);
  box-shadow: 0 1px 3px rgba(24, 46, 55, 0.05);
}
.designer-topbar,
.designer-brand {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-flex: 0;
  -webkit-box-align: center;
  align-items: center;
}
.designer-brand {
  min-width: 0;
  -ms-flex: 0 1 300px;
  flex: 0 1 300px;
  -ms-flex-align: center;
  gap: 10px;
}
.designer-back {
  width: 32px;
  height: 32px;
  padding: 0;
  border-radius: 6px;
  color: #5a6a72;
}
.designer-back:hover {
  color: var(--cr-accent);
  border-color: #9bd4ce;
  background: #eef8f6;
}
.designer-title {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-width: 0;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  line-height: 1.3;
}
.designer-title-name {
  overflow: hidden;
  color: #21343c;
  font-size: 14px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.designer-title-meta {
  margin-top: 1px;
  overflow: hidden;
  color: var(--cr-muted);
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.designer-menus {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  height: 34px;
  min-width: 0;
  -webkit-box-flex: 0;
  -ms-flex: 0 1 auto;
  flex: 0 1 auto;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  gap: 2px;
  margin: 0 auto;
  padding: 0 6px;
  border: 1px solid #e8edef;
  border-radius: 6px;
  background: #f8fbfb;
}
.designer-menus .ant-btn {
  height: 30px;
  padding: 0 11px;
  border-radius: 5px;
  color: #3d5058;
  font-size: 13px;
  line-height: 30px;
}
.designer-menus .ant-btn:focus,
.designer-menus .ant-btn:hover {
  color: var(--cr-accent);
  background: #eef8f6;
}
.designer-menus .anticon-down {
  margin-left: 5px;
  color: #8b9aa1;
  font-size: 9px;
}
.designer-quick-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
}
.designer-quick-actions .ant-btn {
  height: 32px;
  padding: 0 14px;
  border-radius: 5px;
  font-size: 13px;
}
.designer-quick-actions .ant-btn-primary {
  -webkit-box-shadow: 0 2px 6px rgba(15, 138, 128, 0.2);
  box-shadow: 0 2px 6px rgba(15, 138, 128, 0.2);
}
.designer-body {
  position: relative;
  display: grid;
  width: 100%;
  min-width: 0;
  min-height: 0;
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  grid-template-columns: var(--report-left-pane) 6px minmax(0, 1fr) 6px var(--report-right-pane);
  overflow: hidden;
}
.report-explorer,
.report-properties {
  min-width: 0;
  overflow: auto;
  background: #fff;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.report-explorer {
  grid-column: 1;
  border-right: 1px solid #dbe3e0;
}
.report-properties {
  width: auto;
  grid-column: 5;
  border-left: 1px solid #dbe3e0;
}
.side-heading {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-height: 42px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  padding: 0 8px 0 14px;
  border-bottom: 1px solid #edf1f2;
  color: #35474f;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.2px;
}
.side-heading .ant-btn {
  width: 24px;
  height: 24px;
  padding: 0;
  color: #6f7f86;
  line-height: 22px;
}
.side-heading .ant-btn:hover {
  color: #087f78;
  background: #edf7f5;
}
.parameter-editor {
  padding: 0 12px 12px;
}
.parameter-editor-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  margin-bottom: 8px;
  color: #748089;
  font-size: 11px;
}
.parameter-editor-list {
  display: grid;
  gap: 8px;
}
.parameter-editor-item {
  padding: 8px;
  border: 1px solid #e1e7e5;
  background: #fff;
}
.parameter-editor-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 96px 28px;
  gap: 5px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.parameter-editor-row:not(.parameter-editor-row-secondary) > .ant-input:first-child {
  grid-column: 1/-1;
}
.parameter-editor-row-secondary {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
  margin-top: 6px;
}
.parameter-editor-row .ant-input,
.parameter-editor-row .ant-select {
  min-width: 0;
}
.condition-editor-item {
  padding: 8px;
  border: 1px solid #e1e7e5;
  background: #fff;
}
.condition-editor-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 112px;
  gap: 6px;
}
.condition-editor-value {
  margin-top: 6px;
}
.condition-editor-style {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  margin-top: 7px;
  color: #59666f;
  font-size: 11px;
}
.condition-editor-style label {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 3px;
  cursor: pointer;
}
.condition-editor-style input[type="color"] {
  width: 22px;
  height: 22px;
  padding: 1px;
  border: 1px solid #d7dfdf;
  background: #fff;
  cursor: pointer;
}
.scheme-controls {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
}
.scheme-label {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  color: #7a8991;
  font-size: 12px;
  white-space: nowrap;
}
.scheme-controls > .ant-select {
  width: 180px;
}
.scheme-controls .ant-btn,
.scheme-controls .ant-select-selection--single {
  height: 32px;
  line-height: 30px;
}
.explorer-dataset {
  min-height: 42px;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 6px;
  padding: 0 8px 0 14px;
  border-bottom: 1px solid #edf1f2;
  color: #35474f;
  background: #f8fbfa;
  font-size: 12px;
  font-weight: 600;
}
.explorer-dataset,
.explorer-dataset-name {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  overflow: hidden;
}
.explorer-dataset-name {
  min-width: 0;
  gap: 7px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.explorer-dataset .anticon {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  color: #178b83;
}
.explorer-dataset .ant-btn {
  width: 24px;
  height: 24px;
  padding: 0;
  color: #6f7f86;
  line-height: 22px;
}
.panel-resizer {
  position: relative;
  z-index: 10;
  width: 6px;
  cursor: col-resize;
  background: transparent;
}
.panel-resizer:after {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 2px;
  width: 1px;
  content: "";
  background: transparent;
  -webkit-transition: background 0.12s ease;
  transition: background 0.12s ease;
}
.panel-resizer:hover:after,
.report-panel-resizing .panel-resizer:after {
  background: #16a39a;
}
.panel-resizer-left {
  grid-column: 2;
}
.panel-resizer-right {
  grid-column: 4;
}
.collapsed-panel-toggle {
  z-index: 12;
  -ms-flex-item-align: start;
  align-self: start;
  width: 22px;
  height: 46px;
  margin-top: 10px;
  padding: 0;
  border: 1px solid #d7e1e2;
  border-radius: 0 5px 5px 0;
  color: #5c6d74;
  background: #fff;
  -webkit-box-shadow: 1px 2px 5px rgba(32, 57, 62, 0.08);
  box-shadow: 1px 2px 5px rgba(32, 57, 62, 0.08);
  cursor: pointer;
}
.collapsed-panel-toggle:hover {
  color: var(--cr-accent);
  border-color: #83c8c1;
  background: #f1faf8;
}
.collapsed-panel-toggle-left {
  grid-column: 1;
  justify-self: start;
}
.collapsed-panel-toggle-right {
  grid-column: 5;
  justify-self: end;
  border-radius: 5px 0 0 5px;
}
.explorer-tabs .ant-tabs-bar {
  margin: 0 12px 8px;
}
.explorer-tabs .ant-tabs-tab {
  padding: 9px 10px;
  font-size: 12px;
}
.explorer-object {
  margin-top: 0;
}
.field-search {
  display: block;
  width: calc(100% - 24px);
  margin: 0 12px 8px;
}
.field-search .ant-input {
  height: 30px;
  border-radius: 4px;
}
.field-heading small {
  margin-left: 2px;
  color: #8b979b;
  font-size: 11px;
  font-weight: 400;
}
.field-heading {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
.field-heading .ant-btn {
  padding: 0 5px;
}
.resource-field {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-height: 32px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  padding: 5px 14px;
  color: #4a5963;
  cursor: pointer;
  -webkit-transition: background 0.12s ease, color 0.12s ease;
  transition: background 0.12s ease, color 0.12s ease;
}
.resource-field:hover {
  color: #167b76;
  background: #eef7f6;
}
.resource-field span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.resource-field .anticon {
  color: #41a39c;
}
.formula-tools {
  display: grid;
  gap: 8px;
  padding: 12px;
}
.formula-doc {
  display: grid;
  gap: 6px;
  padding: 10px;
  border: 1px solid #e8eef0;
  border-radius: 6px;
  background: #fbfcfd;
}
.formula-doc-name {
  margin: 0;
  color: #35474f;
  font-size: 13px;
  font-weight: 600;
}
.formula-doc-group {
  margin-left: 8px;
  color: #8a99a1;
  font-size: 11px;
  font-weight: 400;
}
.formula-doc-syntax {
  -ms-flex-item-align: start;
  align-self: flex-start;
  padding: 4px 6px;
  border-radius: 3px;
  background: #eef4f6;
  color: #17a197;
  font-size: 11px;
  word-break: break-all;
}
.formula-doc-desc {
  margin: 0;
  color: #5d6d76;
  font-size: 12px;
  line-height: 1.6;
}
.formula-doc-note {
  margin: 0;
  color: #b07a2a;
  font-size: 11px;
  line-height: 1.6;
}
.designer-center {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-width: 0;
  min-height: 0;
  grid-column: 3;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  overflow: hidden;
}
.source-panel {
  display: grid;
  width: 100%;
  min-width: 0;
  gap: 14px;
  padding: 0;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  background: transparent;
}
.source-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-height: 40px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 14px;
  padding: 0 14px 12px;
  border-bottom: 1px solid #e9eef1;
}
.source-head-main {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-width: 0;
  -webkit-box-align: baseline;
  -ms-flex-align: baseline;
  align-items: baseline;
  gap: 10px;
}
.source-head-title {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  color: #23363f;
  font-size: 13px;
  font-weight: 600;
}
.source-context {
  min-width: 0;
  overflow: hidden;
  color: #7a8991;
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.source-section {
  padding: 14px;
  border: 1px solid #e8eef0;
  border-radius: 6px;
  background: #fbfcfd;
}
.source-section-head {
  min-height: 32px;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 14px;
}
.source-section-head,
.source-section-title {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  margin-bottom: 12px;
}
.source-section-title {
  gap: 7px;
  color: #35474f;
  font-size: 12px;
  font-weight: 600;
}
.source-section-title:before {
  width: 3px;
  height: 12px;
  border-radius: 2px;
  background: #17a197;
  content: "";
}
.source-section-head .source-section-title {
  margin-bottom: 0;
}
.dataset-select {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-width: 0;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
}
.dataset-select label {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  margin: 0;
  color: #5b6a73;
  font-size: 12px;
  line-height: 32px;
}
.dataset-select .ant-select {
  width: 180px;
  height: 32px !important;
}
.dataset-select .ant-select-selection {
  height: 32px;
  min-height: 32px;
  max-height: 32px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.dataset-select .ant-select-selection--single {
  height: 32px;
  line-height: 30px;
}
.dataset-select .ant-select-selection__rendered {
  line-height: 30px;
}
.summary-controls {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.summary-control {
  display: grid;
  min-width: 0;
  grid-template-rows: 18px 32px;
  -ms-flex-line-pack: start;
  align-content: start;
}
.summary-control label {
  display: block;
  height: 18px;
  margin: 0 0 2px;
  color: #5b6a73;
  font-size: 12px;
  line-height: 18px;
}
.summary-controls .ant-select {
  display: block;
  width: 100%;
  height: 32px !important;
}
.summary-controls .ant-select-selection {
  height: 32px;
  min-height: 32px;
  max-height: 32px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.summary-controls .ant-select-selection--single {
  height: 32px;
  line-height: 30px;
}
.summary-controls .ant-select-selection__rendered {
  line-height: 30px;
}
.preview-count {
  color: #697982;
  font-size: 12px;
  white-space: nowrap;
}
.source-modal-footer {
  min-height: 52px;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
  padding: 12px 14px 0;
  border-top: 1px solid #e6ecef;
}
.source-modal-footer,
.source-modal-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.source-modal-actions {
  gap: 8px;
}
.source-modal-actions .ant-btn {
  height: 32px;
  padding: 0 18px;
  border-radius: 4px;
}
.editor-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-width: 0;
  min-height: 0;
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  overflow: hidden;
  background: #e8edf0;
}
.editor-caption {
  height: 34px;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 34px;
  flex: 0 0 34px;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  padding: 0 12px;
  color: #46545d;
  background: #f9fbfb;
  border-bottom: 1px solid #dde5e7;
  font-size: 12px;
  font-weight: 600;
}
.editor-caption,
.editor-caption-title {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.editor-caption-title {
  gap: 7px;
}
.sheet-tools {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 4px;
}
.sheet-tools .ant-btn {
  width: 28px;
  height: 26px;
  padding: 0;
  border-radius: 4px;
  color: #59676d;
  line-height: 24px;
}
.sheet-tools .ant-btn:hover {
  color: #147d77;
}
.editor-surface {
  position: relative;
  min-height: 0;
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  overflow: hidden;
}
.editor-stage {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
.univer-container {
  position: absolute;
  z-index: 1;
  inset: 0;
  width: 100%;
  height: 100%;
}
.chart-overlay-host {
  position: absolute;
  z-index: 30;
  inset: 0;
  pointer-events: none;
}
.editor-loading {
  position: absolute;
  z-index: 40;
  top: 50%;
  left: 50%;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  color: #6f7c84;
  -webkit-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}
.chart-tools {
  padding: 0 12px 16px;
}
.chart-tools-controls {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.chart-tools-controls > .ant-input,
.chart-tools-controls > .ant-select {
  width: 100%;
  min-width: 0;
}
.chart-tools-controls > .ant-btn,
.chart-tools-controls > .ant-checkbox-wrapper {
  grid-column: 1/-1;
}
.chart-list {
  display: grid;
  gap: 5px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #e4e9e7;
}
.chart-list .ant-btn {
  width: 100%;
  overflow: hidden;
  text-align: left;
  text-overflow: ellipsis;
}
.property-form {
  padding: 0 12px 14px;
}
.property-form .ant-form-item {
  margin-bottom: 12px;
}
.property-form .ant-form-item-label {
  padding: 0 0 3px;
  line-height: 18px;
}
.property-form .ant-form-item-label label {
  color: #5b6a73;
  font-size: 11px;
}
.property-form .ant-input-number,
.property-form .ant-select {
  width: 100%;
}
.property-form .ant-input,
.property-form .ant-input-number,
.property-form .ant-select-selection {
  height: 28px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border-radius: 4px;
}
.property-form .ant-select-selection--single,
.property-form .ant-select-selection__rendered {
  line-height: 26px;
}
.property-form .ant-input-number-input {
  height: 26px;
}
.property-form textarea.ant-input {
  height: auto;
  padding: 4px 8px;
  line-height: 18px;
}
.property-form .ant-radio-button-wrapper {
  height: 28px;
  line-height: 26px;
}
.property-form .ant-switch + .ant-input-number {
  width: 96px;
  margin-left: 8px;
}
.property-form .ant-radio-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
}
.property-form .ant-radio-button-wrapper {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  text-align: center;
}
.runtime-refresh-control {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
}
.runtime-refresh-control .ant-input-number {
  width: 92px;
}
.property-suffix {
  margin-left: 5px;
  color: #748089;
  font-size: 11px;
}
.report-properties .ant-tabs-bar {
  margin: 0 12px 10px;
}
.report-properties .ant-tabs-nav {
  max-width: 100%;
}
.report-properties .ant-tabs-tab {
  padding: 9px 7px;
  font-size: 12px;
  white-space: nowrap;
}
.report-properties .ant-input-number,
.report-properties .ant-input:not(textarea),
.report-properties .ant-select-selection {
  height: 28px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border-radius: 4px;
}
.report-properties textarea.ant-input {
  height: auto;
}
.report-properties .ant-select-selection--single,
.report-properties .ant-select-selection__rendered {
  line-height: 26px;
}
.report-properties .ant-select-selection--multiple {
  height: 28px;
  overflow: hidden;
  padding: 1px 24px 1px 4px;
}
.report-properties .ant-select-selection--multiple .ant-select-selection__rendered {
  height: 24px;
  line-height: 24px;
}
.report-properties .ant-select-selection--multiple .ant-select-selection__choice {
  height: 22px;
  margin-top: 1px;
  line-height: 20px;
}
.report-properties .ant-input-number-input {
  height: 26px;
}
.report-properties .ant-btn:not(.ant-btn-link) {
  height: 28px;
  padding: 0 11px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 26px;
}
.hidden-file-input {
  display: none;
}
.ai-prompt-tip {
  margin-bottom: 10px;
}
.ai-pending-images {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}
.ai-pending-image {
  position: relative;
  width: 56px;
  height: 56px;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e3e9ec;
  background: #f6f8f9;
}
.ai-pending-image img {
  width: 100%;
  height: 100%;
  -o-object-fit: cover;
  object-fit: cover;
  display: block;
}
.ai-pending-image-remove {
  position: absolute;
  top: -6px;
  right: -6px;
  font-size: 12px;
  color: #fff;
  background: rgba(0, 0, 0, 0.55);
  border-radius: 50%;
  padding: 2px;
  cursor: pointer;
}
.ai-context-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 8px;
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.6;
}
.ai-context-label {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  color: #5f6b7a;
}
.ai-context-value {
  color: #8c98a8;
}
.ai-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
}
.ai-applied {
  font-size: 12px;
  color: #389e0d;
}
.ai-error {
  margin-top: 12px;
}
.ai-divider {
  margin: 16px 0 12px;
  font-size: 13px;
}
.ai-plan-summary {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}
.ai-plan-summary,
.ai-plan-title {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: baseline;
  -ms-flex-align: baseline;
  align-items: baseline;
}
.ai-plan-title {
  gap: 8px;
}
.ai-plan-desc {
  font-size: 12px;
  color: #8c98a8;
}
.ai-plan-layout {
  font-size: 11px;
  line-height: 1.7;
  padding: 0 6px;
  border: 1px solid #b5d4f4;
  border-radius: 3px;
  color: #185fa5;
  white-space: nowrap;
}
.ai-plan-stats {
  font-size: 12px;
  color: #5f6b7a;
}
.ai-plan-json {
  margin: 10px 0 0;
  padding: 10px 12px;
  max-height: 260px;
  overflow: auto;
  background: #f6f8fa;
  border: 1px solid #e3e8ee;
  border-radius: 4px;
  font-family: Consolas, Monaco, monospace;
  font-size: 12px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-all;
}
.ai-plan-notes {
  margin-top: 8px;
  font-size: 12px;
  color: #5f6b7a;
}
.ai-apply-button {
  margin-top: 12px;
}
.ai-apply-hint {
  margin: 6px 0 0;
  font-size: 12px;
  color: #8c98a8;
}
@media (max-width: 1280px) {
  .designer-brand {
    -ms-flex-preferred-size: 220px;
    flex-basis: 220px;
  }
  .designer-quick-actions .ant-btn {
    padding: 0 10px;
  }
}
@media (max-width: 1180px) {
  .designer-topbar {
    gap: 8px;
  }
  .designer-brand {
    -ms-flex-preferred-size: 190px;
    flex-basis: 190px;
  }
  .designer-menus {
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    overflow-x: auto;
  }
  .designer-body {
    grid-template-columns: var(--report-left-pane) minmax(0, 1fr);
    grid-template-rows: minmax(560px, 1fr) auto;
    overflow: auto;
  }
  .report-explorer {
    grid-column: 1;
    grid-row: 1;
  }
  .designer-center {
    grid-column: 2;
    grid-row: 1;
  }
  .report-properties {
    width: auto;
    grid-column: 1/-1;
    grid-row: 2;
    border-top: 1px solid #d8dee4;
    border-left: 0;
  }
  .panel-resizer {
    display: none;
  }
  .collapsed-panel-toggle {
    position: absolute;
    display: block;
    top: 0;
  }
  .collapsed-panel-toggle-left {
    left: 0;
  }
  .collapsed-panel-toggle-right {
    right: 0;
  }
}
@media (max-width: 900px) {
  .designer-title {
    display: none;
  }
  .designer-brand {
    -ms-flex-preferred-size: auto;
    flex-basis: auto;
  }
  .designer-quick-actions .ant-btn span {
    display: none;
  }
  .designer-quick-actions .ant-btn {
    width: 32px;
    padding: 0;
  }
}
@media (max-width: 760px) {
  .report-workbench {
    height: auto;
    min-height: 0;
    overflow: visible;
  }
  .designer-topbar {
    padding: 8px;
  }
  .designer-menus {
    width: 100%;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    overflow-x: auto;
  }
  .designer-body {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    height: auto;
    min-height: 0;
    -webkit-box-flex: 0;
    -ms-flex: 0 0 auto;
    flex: 0 0 auto;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    overflow: visible;
  }
  .report-explorer {
    max-height: 240px;
    border-right: 0;
    border-bottom: 1px solid #d8dee4;
  }
  .designer-center {
    min-height: 0;
  }
  .source-head,
  .source-section-head {
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }
  .source-section-head {
    gap: 8px;
  }
  .dataset-select {
    width: 100%;
  }
  .dataset-select .ant-select {
    width: auto;
    -webkit-box-flex: 1;
    -ms-flex: 1 1 auto;
    flex: 1 1 auto;
  }
  .source-modal-footer {
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }
  .source-modal-actions {
    width: 100%;
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
  }
  .summary-controls {
    width: 100%;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .editor-panel {
    min-height: 520px;
  }
  .editor-surface {
    min-height: 480px;
  }
  .chart-tools-controls {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 560px) {
  .summary-controls {
    grid-template-columns: 1fr;
  }
  .preview-count {
    white-space: normal;
  }
}
</style>
