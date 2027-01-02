<template>

<div class="report-designer report-workbench view-custom-report-designer">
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
            <AppIcon name="down">
            </AppIcon>
          </a-button>
          <template #overlay><a-menu  @click="handleDesignerMenu">
            <a-menu-item key="back">
              <AppIcon name="folder-open">
              </AppIcon>
              {{ $t('customReport.designerMenuBackToList') }}</a-menu-item>
              <a-menu-divider>
              </a-menu-divider>
              <a-menu-item key="properties">
                <AppIcon name="setting">
                </AppIcon>
                {{ $t('customReport.designerMenuProperties') }}</a-menu-item>
                <a-menu-item :disabled="!editorReady||saving" key="save">
                  <AppIcon name="save">
                  </AppIcon>
                  {{ $t('customReport.designerMenuSave') }}</a-menu-item>
                  <a-menu-item key="copy">
                    <AppIcon name="copy">
                    </AppIcon>
                    {{ $t('customReport.designerMenuCopy') }}</a-menu-item>
                    <a-menu-item key="import">
                      <AppIcon name="file-excel">
                      </AppIcon>
                      {{ $t('customReport.designerMenuImportExcel') }}</a-menu-item>
                      <a-menu-item key="export">
                        <AppIcon name="download">
                        </AppIcon>
                        {{ $t('customReport.designerMenuExport') }}</a-menu-item>
                        <a-menu-divider>
                        </a-menu-divider>
                        <a-menu-item key="jsonImport">
                          <AppIcon name="import">
                          </AppIcon>
                          {{ $t('customReport.designerMenuImportJson') }}</a-menu-item>
                          <a-menu-item key="jsonExport">
                            <AppIcon name="export">
                            </AppIcon>
                            {{ $t('customReport.designerMenuExportJson') }}</a-menu-item>
                          </a-menu></template>
                        </a-dropdown>
                        <a-dropdown placement="bottomLeft">
                          <a-button type="link">
                            {{ $t('customReport.designerInsertMenu') }}
                            <AppIcon name="down">
                            </AppIcon>
                          </a-button>
                          <template #overlay><a-menu  @click="handleDesignerMenu">
                            <a-menu-item key="image">
                              <AppIcon name="picture">
                              </AppIcon>
                              {{ $t('customReport.designerMenuInsertImage') }}</a-menu-item>
                              <a-menu-item key="chart">
                                <AppIcon name="bar-chart">
                                </AppIcon>
                                {{ $t('customReport.designerMenuInsertChart') }}</a-menu-item>
                              </a-menu></template>
                            </a-dropdown>
                            <a-dropdown placement="bottomLeft">
                              <a-button type="link">
                                {{ $t('customReport.designerDataMenu') }}
                                <AppIcon name="down">
                                </AppIcon>
                              </a-button>
                              <template #overlay><a-menu  @click="handleDesignerMenu">
                                <a-menu-item key="query">
                                  <AppIcon name="filter">
                                  </AppIcon>
                                  {{ $t('customReport.designerMenuQuery') }}</a-menu-item>
                                  <a-menu-item key="sources">
                                    <AppIcon name="database">
                                    </AppIcon>
                                    {{ $t('customReport.designerMenuSources') }}</a-menu-item>
                                  </a-menu></template>
                                </a-dropdown>
                                <a-dropdown placement="bottomLeft">
                                  <a-button type="link">
                                    {{ $t('customReport.designerRunMenu') }}
                                    <AppIcon name="down">
                                    </AppIcon>
                                  </a-button>
                                  <template #overlay><a-menu  @click="handleDesignerMenu">
                                    <a-menu-item :disabled="!editorReady||saving" key="preview">
                                      <AppIcon name="eye">
                                      </AppIcon>
                                      {{ $t('customReport.designerMenuPreview') }}</a-menu-item>
                                      <a-menu-item :disabled="!editorReady||saving||publishing" key="publish">
                                        <AppIcon name="cloud-upload">
                                        </AppIcon>
                                        {{ $t('customReport.designerMenuPublish') }}</a-menu-item>
                                        <a-menu-divider>
                                        </a-menu-divider>
                                        <a-menu-item key="versions">
                                          <AppIcon name="history">
                                          </AppIcon>
                                          {{ $t('customReport.designerMenuVersions') }}</a-menu-item>
                                          <a-menu-item key="runtime">
                                            <AppIcon name="clock-circle">
                                            </AppIcon>
                                            {{ $t('customReport.designerMenuRuntime') }}</a-menu-item>
                                            <a-menu-divider>
                                            </a-menu-divider>
                                            <a-menu-item disabled="">
                                              <AppIcon name="info-circle">
                                              </AppIcon>
                                              {{ $t('customReport.designerStatusLabel') }}：{{ 'published'===report.status?$t('customReport.designerPublished'):$t('customReport.designerDraft') }}
                                            </a-menu-item>
                                          </a-menu></template>
                                        </a-dropdown>
                                      </nav>
                                      <div class="designer-quick-actions">
                                        <a-button icon="bulb" :disabled="!editorReady||saving" @click="openAiPrompt">
                                          {{ $t('customReport.designerAiPrompt') }}</a-button>
                                          <a-button icon="save" :loading="saving" :disabled="!editorReady" @click="save">
                                            {{ $t('customReport.designerSave') }}</a-button>
                                            <a-button icon="eye" :disabled="!editorReady||saving" @click="preview">
                                              {{ $t('customReport.designerPreview') }}</a-button>
                                              <a-button class="designer-publish-button" type="primary" icon="cloud-upload" :loading="publishing" @click="publish">
                                                {{ $t('customReport.designerPublish') }}</a-button>
                                              </div>
                                            </div>
                                            <div class="designer-body" :style="designerPaneStyle" ref="__ref_designerBody">
                                              <aside class="report-explorer" v-show="!leftPanelCollapsed">
                                                <div class="explorer-dataset" :title="datasetLabel">
                                                  <span class="explorer-dataset-name">
                                                    <AppIcon name="database">
                                                    </AppIcon>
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
                                                          <a-input-search class="field-search" size="small" :placeholder="$t('customReport.designerSearchFields')" allow-clear="" v-model:value="fieldSearch">
                                                          </a-input-search>
                                                          <a-spin :spinning="fieldsLoading">
                                                            <template :key="item.name" v-for="item in filteredFields">
                                                              <div class="resource-field" :title="$t('customReport.designerInsertToCell')"  @click="insertField(item)">
                                                                <AppIcon name="plus-circle">
                                                                </AppIcon>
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
                                                            <a-select size="small" show-search="" :filter-option="filterCatalogOption" :default-active-first-option="false" v-model:value="formulaDraft">
                                                              <template :key="item.group" v-for="item in formulaCatalogGroups">
                                                                <a-select-opt-group :label="item.group" >
                                                                  <template :key="item.syntax" v-for="item in item.items">
                                                                    <a-select-option :value="item.syntax" >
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
                                                                  <AppIcon name="right">
                                                                  </AppIcon>
                                                                </button>
                                                              </template>
                                                              <div class="panel-resizer panel-resizer-left" role="separator" aria-orientation="vertical" :title="$t('customReport.designerDragFieldPanel')" v-show="!leftPanelCollapsed" @mousedown="(event) => { return startPanelResize('left',event); }">
                                                              </div>
                                                              <main class="designer-center">
                                                                <section class="editor-panel">
                                                                  <div class="editor-caption">
                                                                    <div class="editor-caption-title">
                                                                      <AppIcon name="table">
                                                                      </AppIcon>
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
                                                                          <div class="univer-container" ref="__ref_univerContainer">
                                                                          </div>
                                                                          <div class="chart-overlay-host" ref="__ref_chartOverlayContainer">
                                                                          </div>
                                                                        </div>
                                                                      </div>
                                                                    </section>
                                                                  </main>
                                                                  <div class="panel-resizer panel-resizer-right" role="separator" aria-orientation="vertical" :title="$t('customReport.designerDragPropsPanel')" v-show="!rightPanelCollapsed" @mousedown="(event) => { return startPanelResize('right',event); }">
                                                                  </div>
                                                                  <template v-if="rightPanelCollapsed">
                                                                    <button class="collapsed-panel-toggle collapsed-panel-toggle-right" type="button" :title="$t('customReport.designerExpandPropsPanel')" :aria-label="$t('customReport.designerExpandPropsPanel')" @click="togglePanel('right')">
                                                                      <AppIcon name="left">
                                                                      </AppIcon>
                                                                    </button>
                                                                  </template>
                                                                  <aside class="report-properties" v-show="!rightPanelCollapsed" ref="__ref_properties">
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
                                                                              <a-select class="chart-type-select" size="small" v-model:value="chartDraft.type">
                                                                                <a-select-option value="line">
                                                                                  {{ $t('customReport.designerChartTypeLine') }}</a-select-option>
                                                                                  <a-select-option value="bar">
                                                                                    {{ $t('customReport.designerChartTypeBar') }}</a-select-option>
                                                                                    <a-select-option value="pie">
                                                                                      {{ $t('customReport.designerChartTypePie') }}</a-select-option>
                                                                                      <a-select-option value="scatter">
                                                                                        {{ $t('customReport.designerChartTypeScatter') }}</a-select-option>
                                                                                      </a-select>
                                                                                      <a-input class="chart-title-input" size="small" :placeholder="$t('customReport.designerChartTitle')" v-model:value="chartDraft.title">
                                                                                      </a-input>
                                                                                      <a-select class="chart-category-select" size="small" :placeholder="$t('customReport.designerChartCategoryField')" v-model:value="chartDraft.categoryField">
                                                                                        <template :key="'category-'.concat(item.name)" v-for="item in fields">
                                                                                          <a-select-option :value="item.name" >
                                                                                            {{ item.label||item.name }}</a-select-option>
                                                                                          </template>
                                                                                        </a-select>
                                                                                        <a-select class="chart-values-select" mode="multiple" size="small" :placeholder="$t('customReport.designerChartValueField')" v-model:value="chartDraft.valueFields">
                                                                                          <template :key="'value-'.concat(item.name)" v-for="item in fields">
                                                                                            <a-select-option :value="item.name" >
                                                                                              {{ item.label||item.name }}</a-select-option>
                                                                                            </template>
                                                                                          </a-select>
                                                                                          <a-checkbox v-model:checked="chartDraft.showLabels">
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
                                                                                                <template :key="item.id" v-for="item in charts">
                                                                                                  <a-button size="small" :type="item.id===selectedChartId?'primary':'default'"  @click="selectChartFromPanel(item)">
                                                                                                    {{ item.title||$t('customReport.designerChartDefault') }}</a-button>
                                                                                                  </template>
                                                                                                </div>
                                                                                              </template>
                                                                                            </div>
                                                                                          </a-tab-pane>
                                                                                          <a-tab-pane :tab="$t('customReport.designerReportTab')" key="report">
                                                                                            <a-form class="property-form" layout="vertical">
                                                                                              <a-form-item :label="$t('customReport.designerReportName')" required="">
                                                                                                <a-input size="small" v-model:value="report.name">
                                                                                                </a-input>
                                                                                              </a-form-item>
                                                                                              <a-form-item :label="$t('customReport.designerStatusLabel')">
                                                                                                <a-tag :color="'published'===report.status?'green':'orange'">
                                                                                                  {{ 'published'===report.status?$t('customReport.designerPublished'):$t('customReport.designerDraft') }}
                                                                                                </a-tag>
                                                                                              </a-form-item>
                                                                                              <a-form-item :label="$t('customReport.designerReportDesc')">
                                                                                                <a-textarea :rows="3" v-model:value="report.description">
                                                                                                </a-textarea>
                                                                                              </a-form-item>
                                                                                              <a-form-item :label="$t('customReport.designerReportGroup')">
                                                                                                <a-select allow-clear="" size="small" :placeholder="$t('customReport.designerNoGroup')" v-model:value="report.groupUuid">
                                                                                                  <template :key="item.uuid" v-for="item in groups.filter(function(value){return!value.isRoot;})">
                                                                                                    <a-select-option :value="item.uuid" >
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
                                                                                                        <template :key="item._key" v-for="(item, index) in parameters">
                                                                                                          <div class="parameter-editor-item" >
                                                                                                            <div class="parameter-editor-row">
                                                                                                              <a-input size="small" :placeholder="$t('customReport.designerParamsName')" v-model:value="item.name">
                                                                                                              </a-input>
                                                                                                              <a-input size="small" :placeholder="$t('customReport.designerParamsLabel')" v-model:value="item.label">
                                                                                                              </a-input>
                                                                                                              <a-select size="small" :placeholder="$t('customReport.designerParamsType')" v-model:value="item.type">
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
                                                                                                                            <a-input size="small" :placeholder="$t('customReport.designerParamsDefault')" v-model:value="item.defaultValue">
                                                                                                                            </a-input>
                                                                                                                            <template v-if="'select'===item.type||'multiSelect'===item.type">
                                                                                                                              <a-input size="small" :placeholder="$t('customReport.designerParamsOptions')" v-model:value="item.optionsText">
                                                                                                                              </a-input>
                                                                                                                            </template>
                                                                                                                            <a-checkbox v-model:checked="item.required">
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
                                                                                                                            <template :key="item._key" v-for="(item, index) in conditionRules">
                                                                                                                              <div class="condition-editor-item" >
                                                                                                                                <div class="condition-editor-row">
                                                                                                                                  <a-select size="small" show-search="" option-filter-prop="children" :placeholder="$t('customReport.designerConditionsField')" v-model:value="item.field">
                                                                                                                                    <template :key="item.name" v-for="item in fields">
                                                                                                                                      <a-select-option :value="item.name" >
                                                                                                                                        {{ item.label||item.name }}</a-select-option>
                                                                                                                                      </template>
                                                                                                                                    </a-select>
                                                                                                                                    <a-select size="small" v-model:value="item.operator">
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
                                                                                                                                                        <a-input size="small" :placeholder="$t('customReport.designerConditionsValue')" v-model:value="item.value">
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
                                                                                                                                                          <a-checkbox v-model:checked="item.style.bold">
                                                                                                                                                            {{ $t('customReport.designerCondBold') }}</a-checkbox>
                                                                                                                                                            <a-checkbox v-model:checked="item.style.italic">
                                                                                                                                                              {{ $t('customReport.designerCondItalic') }}</a-checkbox>
                                                                                                                                                              <a-checkbox v-model:checked="item.hideRow">
                                                                                                                                                                {{ $t('customReport.designerCondHideRow') }}</a-checkbox>
                                                                                                                                                                <a-checkbox v-model:checked="item.stopIfTrue">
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
                                                                                                                                                            <a-switch size="small" v-model:checked="runtimeOptions.autoRefresh">
                                                                                                                                                            </a-switch>
                                                                                                                                                            <a-input-number :min="1" :max="3600" size="small" v-model:value="runtimeOptions.refreshSeconds">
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
                                                                                                                                                              <a-select size="small" v-model:value="printOptions.paperSize">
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
                                                                                                                                                                          <a-radio-group size="small" v-model:value="printOptions.orientation">
                                                                                                                                                                            <a-radio-button value="portrait">
                                                                                                                                                                              {{ $t('customReport.designerOrientationPortrait') }}</a-radio-button>
                                                                                                                                                                              <a-radio-button value="landscape">
                                                                                                                                                                                {{ $t('customReport.designerOrientationLandscape') }}</a-radio-button>
                                                                                                                                                                              </a-radio-group>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                            <a-checkbox v-model:checked="printOptions.repeatHeader">
                                                                                                                                                                              {{ $t('customReport.designerRepeatHeader') }}</a-checkbox>
                                                                                                                                                                              <a-input-number size="small" :min="0" :max="10000" :placeholder="$t('customReport.designerRowsPerPage')" v-model:value="printOptions.rowsPerPage">
                                                                                                                                                                              </a-input-number>
                                                                                                                                                                              <a-form-item :label="$t('customReport.designerPageHeader')">
                                                                                                                                                                                <a-input size="small" v-model:value="printOptions.headerText">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label="$t('customReport.designerPageFooter')">
                                                                                                                                                                                <a-input size="small" v-model:value="printOptions.footerText">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                            </a-form>
                                                                                                                                                                          </a-tab-pane>
                                                                                                                                                                        </a-tabs>
                                                                                                                                                                      </aside>
                                                                                                                                                                    </div>
                                                                                                                                                                    <a-modal :title="$t('customReport.designerDatasetTitle')" width="min(1080px, calc(100vw - 32px))" :footer="null" wrap-class-name="custom-report-dialog custom-report-query-modal" v-model:open="showDataSourcePanel">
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
                                                                                                                                                                                <a-select allow-clear="" :loading="schemesLoading" :placeholder="$t('customReport.designerSchemeSelect')" v-model:value="selectedSchemeUuid" @change="applyScheme">
                                                                                                                                                                                  <template :key="item.uuid" v-for="item in schemes">
                                                                                                                                                                                    <a-select-option :value="item.uuid" >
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
                                                                                                                                                                                            <a-select :loading="datasetsLoading||fieldsLoading" v-model:value="dataset" @change="changeDataset">
                                                                                                                                                                                              <template :key="item.name" v-for="item in datasets">
                                                                                                                                                                                                <a-select-option :value="item.name" >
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
                                                                                                                                                                                                  <a-select :disabled="'none'===datasetOptions.aggregate" v-model:value="datasetOptions.groupBy" @change="loadPreviewRows">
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
                                                                                                                                                                                                              <a-select v-model:value="datasetOptions.aggregate" @change="loadPreviewRows">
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
                                                                                                                                                                                                                                  <a-select :disabled="'none'===datasetOptions.aggregate||'count'===datasetOptions.aggregate" v-model:value="datasetOptions.aggregateField" @change="loadPreviewRows">
                                                                                                                                                                                                                                    <template :key="item.name" v-for="item in numericFields">
                                                                                                                                                                                                                                      <a-select-option :value="item.name" >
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
                                                                                                                                                                                                                              <a-modal :title="$t('customReport.designerSchemeSaveTitle')" :confirm-loading="schemeSaving" wrap-class-name="custom-report-dialog" v-model:open="schemeSaveVisible" @ok="saveScheme">
                                                                                                                                                                                                                                <a-form layout="vertical">
                                                                                                                                                                                                                                  <a-form-item :label="$t('customReport.designerSchemeName')" required="">
                                                                                                                                                                                                                                    <a-input :placeholder="$t('customReport.designerSchemeNamePlaceholder')" v-model:value="schemeName" @pressEnter="saveScheme">
                                                                                                                                                                                                                                    </a-input>
                                                                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                                                                </a-form>
                                                                                                                                                                                                                              </a-modal>
                                                                                                                                                                                                                              <input class="hidden-file-input" type="file" accept=".xlsx" ref="__ref_importInput" @change="importTemplate"/>
                                                                                                                                                                                                                              <input class="hidden-file-input" type="file" accept=".json,application/json" ref="__ref_jsonInput" @change="importSchemaJson"/>
                                                                                                                                                                                                                              <input class="hidden-file-input" type="file" accept="image/png,image/jpeg,image/gif" ref="__ref_imageInput" @change="insertImageFile"/>
                                                                                                                                                                                                                              <custom-report-data-source-manager ref="__ref_dataSourceManager" @changed="onDataSourcesChanged">
                                                                                                                                                                                                                              </custom-report-data-source-manager>
                                                                                                                                                                                                                              <custom-report-runtime-panel ref="__ref_runtimePanel" @changed="loadDatasets">
                                                                                                                                                                                                                              </custom-report-runtime-panel>
                                                                                                                                                                                                                              <a-modal :title="$t('customReport.designerVersionsTitle')" :footer="null" width="min(680px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model:open="versionsVisible">
                                                                                                                                                                                                                                <a-table size="small" row-key="uuid" :columns="versionColumns" :data-source="versions" :loading="versionsLoading" :pagination="{pageSize:6}">
                                                                                                                                                                                                                                  <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;publishedAt&quot;) || column.key === &quot;publishedAt&quot; || column.dataIndex === &quot;publishedAt&quot; || column.slotName === &quot;publishedAt&quot;">
                                                                                                                                                                                                                                    {{ formatDate(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;versionActions&quot;) || column.key === &quot;versionActions&quot; || column.dataIndex === &quot;versionActions&quot; || column.slotName === &quot;versionActions&quot;">
                                                                                                                                                                                                                                      <a-popconfirm :title="$t('customReport.designerVersionRestoreConfirm')" @confirm="restoreVersion(text)">
                                                                                                                                                                                                                                        <a-button type="link" icon="rollback">
                                                                                                                                                                                                                                          {{ $t('customReport.designerVersionRestore') }}</a-button>
                                                                                                                                                                                                                                        </a-popconfirm>
                                                                                                                                                                                                                                                </template>
                                                                                                                                                                                                                                  </template>
                                                                                                                                                                                                                                    
                                                                                                                                                                                                                                    </a-table>
                                                                                                                                                                                                                                  </a-modal>
                                                                                                                                                                                                                                  <a-modal :title="$t('customReport.designerAiPromptTitle')" width="min(720px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" :footer="null" :mask-closable="!aiLoading" v-model:open="aiPromptVisible">
                                                                                                                                                                                                                                    <a-alert class="ai-prompt-tip" type="info" show-icon="" :message="$t('customReport.designerAiPromptTip')">
                                                                                                                                                                                                                                    </a-alert>
                                                                                                                                                                                                                                    <a-textarea :rows="4" :disabled="aiLoading" :placeholder="$t('customReport.designerAiPromptPlaceholder')" v-model:value="aiPrompt" @pressEnter="onAiPromptEnter" @paste="onAiPaste">
                                                                                                                                                                                                                                    </a-textarea>
                                                                                                                                                                                                                                    <template v-if="aiPendingImages.length">
                                                                                                                                                                                                                                      <div class="ai-pending-images">
                                                                                                                                                                                                                                        <template :key="item.id" v-for="item in aiPendingImages">
                                                                                                                                                                                                                                          <div class="ai-pending-image" :title="item.name" >
                                                                                                                                                                                                                                            <img :src="item.dataUrl" :alt="item.name"/>
                                                                                                                                                                                                                                            <AppIcon class="ai-pending-image-remove" name="close" @click="removeAiImage(item.id)">
                                                                                                                                                                                                                                            </AppIcon>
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
                                                                                                                                                                                                                                                <input class="hidden-file-input" type="file" accept="image/png,image/jpeg,image/gif,image/webp" multiple="" ref="__ref_aiImageInput" @change="onAiImagePicked"/>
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

<script setup lang="ts">
import { useReportingCustomReportDesignerLogic } from "@/features/reporting/designer/CustomReportDesignerLogic";
import { ref as __ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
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
import { getLocale } from "@/locales";
defineOptions({ name: "CustomReportDesigner" });
const __emitDecl = defineEmits([]);
const {__getPath, computedValue, handleAction, ReportQueryControls, CustomReportExternalControls, CustomReportDataSourceManager, CustomReportRuntimePanel, __route, __router, __t, __te, __locale, __vuex, __form_ref_form, form, __ref_designerBody, __ref_univerContainer, __ref_chartOverlayContainer, __ref_properties, __ref_importInput, __ref_jsonInput, __ref_imageInput, __ref_dataSourceManager, __ref_runtimePanel, __ref_aiImageInput, report, schema, fields, fieldSearch, fieldsLoading, datasets, groups, datasetsLoading, schemesLoading, schemes, selectedSchemeUuid, schemeSaveVisible, schemeName, schemeSaving, previewLoading, previewQueryGeneration, fieldsGeneration, previewComplete, previewAggregated, previewSourceRows, previewError, refreshTimer, initializeGeneration, rawPreviewRows, previewRows, saving, publishing, editorReady, editor, charts, selectedChartId, formulaDraft, printOptions, versionsVisible, versionsLoading, versions, dataset, datasetOptions, chartDraft, showDataSourcePanel, propertyTab, leftPanelWidth, rightPanelWidth, leftPanelCollapsed, rightPanelCollapsed, resizingPanel, runtimeOptions, images, parameters, conditionRules, schemeParameterValues, aiPromptVisible, aiPrompt, aiLoading, aiError, aiPlan, aiApplied, aiPendingImages, maxImages, maxImageBytes, detailRowNumber, aiContextText, aiPlanCellCount, aiPlanLayoutText, aiPlanChartCount, aiPlanRuleCount, aiPlanParamCount, aiPlanJson, formulaCatalogGroups, catalogTextMap, selectedFormulaDoc, selectedFormulaSyntax, filteredFields, numericFields, datasetLabel, isExternalDataset, periodLabel, versionColumns, designerPaneStyle, restorePanelLayout, translateFormulaGroup, translateFormulaDesc, savePanelLayout, refreshEditorLayout, togglePanel, startPanelResize, resizePanel, stopPanelResize, handleDesignerMenu, initializeDesigner, load, normaliseParameters, serialiseParameters, normaliseConditionRules, serialiseConditionRules, addConditionRule, removeConditionRule, addParameter, removeParameter, openAiPrompt, onAiPromptEnter, onAiPaste, aiPickImage, onAiImagePicked, addAiImageFile, removeAiImage, buildAiContext, generateAiReport, parseAiPlan, applyAiReport, loadFields, loadDatasets, loadGroups, loadSchemes, applyScheme, openSchemeSave, saveScheme, removeScheme, onDataSourcesChanged, pruneConditionRules, applyExternalFields, mountEditor, changeDataset, loadPreviewRows, runDatasetQuery, updatePreviewTransform, invalidatePreview, insertField, insertFormula, adaptFormulaRows, filterCatalogOption, freezeRows, freezeColumns, cancelFreeze, insertChart, openChartProperties, openReportProperties, selectChart, selectChartFromPanel, clearChartSelection, save, publish, openVersions, restoreVersion, formatDate, backToList, copyTemplate, openImport, importTemplate, exportTemplate, openJsonImport, exportSchemaJson, importSchemaJson, openImageImport, insertImageFile, scheduleRefresh, clearRefreshTimer, preview, refsList, refs, __i18nProxy, state} = useReportingCustomReportDesignerLogic(__emitDecl);
defineExpose(state);
</script>
<style src="@/styles/views/reporting/CustomReportDesigner.css"></style>
