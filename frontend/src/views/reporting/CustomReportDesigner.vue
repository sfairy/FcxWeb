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
                                              <a-button type="primary" icon="cloud-upload" :loading="publishing" :disabled="!editorReady||saving" @click="publish">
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
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as module_447a from "@/utils/modules/UniverReportEditor";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { mergeRecords } from "@/utils/common/collection";
import ReportQueryControlsComponent from "@/components/report/ReportQueryControls.vue";
import CustomReportExternalControlsComponent from "@/components/report/CustomReportExternalControls.vue";
import CustomReportDataSourceManagerComponent from "@/components/report/CustomReportDataSourceManager.vue";
import IndexComponent from "@/views/reporting/Reporting.vue";
import moment from "moment";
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
import { getLocale as __getLocale } from "@/locales";
defineOptions({ name: "CustomReportDesigner" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = moment;
var handleAction = function () {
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
  itemList: DynamicValue[] = [{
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
const ReportQueryControls = ReportQueryControlsComponent;
const CustomReportExternalControls = CustomReportExternalControlsComponent;
const CustomReportDataSourceManager = CustomReportDataSourceManagerComponent;
const CustomReportRuntimePanel = IndexComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const __ref_designerBody = __ref(null);
const __ref_univerContainer = __ref(null);
const __ref_chartOverlayContainer = __ref(null);
const __ref_properties = __ref(null);
const __ref_importInput = __ref(null);
const __ref_jsonInput = __ref(null);
const __ref_imageInput = __ref(null);
const __ref_dataSourceManager = __ref(null);
const __ref_runtimePanel = __ref(null);
const __ref_aiImageInput = __ref(null);
const report = __ref(undefined);
const schema = __ref(undefined);
const fields = __ref(undefined);
const fieldSearch = __ref(undefined);
const fieldsLoading = __ref(undefined);
const datasets = __ref(undefined);
const groups = __ref(undefined);
const datasetsLoading = __ref(undefined);
const schemesLoading = __ref(undefined);
const schemes = __ref(undefined);
const selectedSchemeUuid = __ref(undefined);
const schemeSaveVisible = __ref(undefined);
const schemeName = __ref(undefined);
const schemeSaving = __ref(undefined);
const previewLoading = __ref(undefined);
const previewQueryGeneration = __ref(undefined);
const fieldsGeneration = __ref(undefined);
const previewComplete = __ref(undefined);
const previewAggregated = __ref(undefined);
const previewSourceRows = __ref(undefined);
const previewError = __ref(undefined);
const refreshTimer = __ref(undefined);
const initializeGeneration = __ref(undefined);
const rawPreviewRows = __ref(undefined);
const previewRows = __ref(undefined);
const saving = __ref(undefined);
const publishing = __ref(undefined);
const editorReady = __ref(undefined);
const editor = __ref(undefined);
const charts = __ref(undefined);
const selectedChartId = __ref(undefined);
const formulaDraft = __ref(undefined);
const printOptions = __ref(undefined);
const versionsVisible = __ref(undefined);
const versionsLoading = __ref(undefined);
const versions = __ref(undefined);
const dataset = __ref(undefined);
const datasetOptions = __ref(undefined);
const chartDraft = __ref(undefined);
const showDataSourcePanel = __ref(undefined);
const propertyTab = __ref(undefined);
const leftPanelWidth = __ref(undefined);
const rightPanelWidth = __ref(undefined);
const leftPanelCollapsed = __ref(undefined);
const rightPanelCollapsed = __ref(undefined);
const resizingPanel = __ref(undefined);
const runtimeOptions = __ref(undefined);
const images = __ref(undefined);
const parameters = __ref(undefined);
const conditionRules = __ref(undefined);
const schemeParameterValues = __ref(undefined);
const aiPromptVisible = __ref(undefined);
const aiPrompt = __ref(undefined);
const aiLoading = __ref(undefined);
const aiError = __ref(undefined);
const aiPlan = __ref(undefined);
const aiApplied = __ref(undefined);
const aiPendingImages = __ref(undefined);
const maxImages = __ref(undefined);
const maxImageBytes = __ref(undefined);
const detailRowNumber = __computed(function () {
  return (Number(__vm.schema && __vm.schema.bindings && __vm.schema.bindings.detailRow) || 2) + 1;
});
const aiContextText = __computed(function () {
  var selectedValue = Array.isArray(__vm.fields) ? __vm.fields : [];
  if (!selectedValue.length) return __vm.$t("customReport.designerAiContextEmpty");
  var joinedText = selectedValue.slice(0, 6).map(function (entryItem?: DynamicValue) {
      return entryItem.label || entryItem.name;
    }).join("、"),
    selectedValueSecondary = selectedValue.length > 6 ? __vm.$t("customReport.designerAiContextMore", {
      count: selectedValue.length - 6
    }) : "";
  return __vm.$t("customReport.designerAiContextValue", {
    count: selectedValue.length,
    fields: joinedText + selectedValueSecondary
  });
});
const aiPlanCellCount = __computed(function () {
  if (!__vm.aiPlan) return 0;
  if (Array.isArray(__vm.aiPlan.cells)) return __vm.aiPlan.cells.length;
  if ("rows" === __vm.aiPlan.layout) return (__vm.aiPlan.columns || []).length;
  if ("panel" === __vm.aiPlan.layout) return (__vm.aiPlan.cards || []).length;
  if ("matrix" === __vm.aiPlan.layout) {
    var normalizeReportBindingLayoutValue = reportBindingUtils.normalizeReportBindingLayout(__vm.aiPlan);
    return (normalizeReportBindingLayoutValue.rowFields || []).length + (normalizeReportBindingLayoutValue.buckets || []).length;
  }
  return 0;
});
const aiPlanLayoutText = __computed(function () {
  var selectedValueTertiary = __vm.aiPlan && __vm.aiPlan.layout;
  if (!selectedValueTertiary) return "";
  var normalizedText = String(__vm.$i18n && __getLocale() || "CN").toUpperCase(),
    computedValueSecondary = normalizedText.indexOf("CN") === 0,
    selectedValueQuaternary = normalizedText.indexOf("TW") >= 0 || normalizedText.indexOf("HANT") >= 0;
  return ({
    rows: selectedValueQuaternary ? "時間縱向明細" : computedValueSecondary ? "时间纵向明细" : "Row detail",
    matrix: selectedValueQuaternary ? "橫向時間矩陣" : computedValueSecondary ? "横向时间矩阵" : "Time matrix",
    panel: selectedValueQuaternary ? "單值看板" : computedValueSecondary ? "单值看板" : "Value panel"
  } as Record<string, DynamicValue>)[selectedValueTertiary] || selectedValueTertiary;
});
const aiPlanChartCount = __computed(function () {
  return __vm.aiPlan && Array.isArray(__vm.aiPlan.charts) ? __vm.aiPlan.charts.length : 0;
});
const aiPlanRuleCount = __computed(function () {
  return __vm.aiPlan && Array.isArray(__vm.aiPlan.conditionalRules) ? __vm.aiPlan.conditionalRules.length : 0;
});
const aiPlanParamCount = __computed(function () {
  return __vm.aiPlan && Array.isArray(__vm.aiPlan.parameters) ? __vm.aiPlan.parameters.length : 0;
});
const aiPlanJson = __computed(function () {
  if (!__vm.aiPlan) return "";
  try {
    return JSON.stringify(__vm.aiPlan, null, 2);
  } catch (localValue: DynamicValue) {
    return "";
  }
});
const formulaCatalogGroups = __computed(function () {
  var itemRecord: Record<string, DynamicValue> = {
    "统计聚合": __vm.$t("customReport.designerFormulaGroupStat"),
    "逻辑判断": __vm.$t("customReport.formulaGroupLogic"),
    "文本处理": __vm.$t("customReport.formulaGroupText"),
    "日期时间": __vm.$t("customReport.formulaGroupDateTime"),
    "数学计算": __vm.$t("customReport.formulaGroupMath"),
    "查找引用": __vm.$t("customReport.formulaGroupLookup"),
    "点位取值": __vm.$t("customReport.formulaGroupTagValue"),
    "其他": __vm.$t("customReport.formulaGroupOther")
  };
  return itemList.map(function (entryItemSecondary?: DynamicValue) {
    return mergeRecords(mergeRecords({}, entryItemSecondary), {}, {
      group: itemRecord[entryItemSecondary.group] || entryItemSecondary.group
    });
  });
});
const catalogTextMap = __computed(function () {
  var resultRecord: DynamicValue = {};
  return itemList.forEach(function (entryItemTertiary?: DynamicValue) {
    return entryItemTertiary.items.forEach(function (entryItemQuaternary?: DynamicValue) {
      resultRecord[entryItemQuaternary.syntax] = "".concat(entryItemQuaternary.name, " ").concat(entryItemQuaternary.desc, " ").concat(entryItemQuaternary.syntax).toLowerCase();
    });
  }), resultRecord;
});
const selectedFormulaDoc = __computed(function () {
  for (var componentInstance = __vm, numericValue = 0, currentValueSecondary = itemList; numericValue < currentValueSecondary.length; numericValue++) {
    var numericValueValue = currentValueSecondary[numericValue],
      findValue = numericValueValue.items.find(function (entryItemQuinary?: DynamicValue) {
        return entryItemQuinary.syntax === componentInstance.formulaDraft;
      });
    if (findValue) return mergeRecords(mergeRecords({}, findValue), {}, {
      group: __vm.translateFormulaGroup(numericValueValue.group),
      desc: __vm.translateFormulaDesc(findValue.name, findValue.desc)
    });
  }
  return null;
});
const selectedFormulaSyntax = __computed(function () {
  return __vm.selectedFormulaDoc ? __vm.adaptFormulaRows(__vm.selectedFormulaDoc.syntax) : "";
});
const filteredFields = __computed(function () {
  var normalizedTextSecondary = __vm.fieldSearch.trim().toLowerCase();
  return normalizedTextSecondary ? __vm.fields.filter(function (entryItemSenary?: DynamicValue) {
    return "".concat(entryItemSenary.label || "", " ").concat(entryItemSenary.name || "").toLowerCase().includes(normalizedTextSecondary);
  }) : __vm.fields;
});
const numericFields = __computed(function () {
  return __vm.fields.filter(function (entryItemSeptenary?: DynamicValue) {
    return ["number", "numeric", "integer", "float"].includes(String(entryItemSeptenary.type).toLowerCase());
  });
});
const datasetLabel = __computed(function () {
  var componentInstanceSecondary = __vm,
    findValueSecondary = __vm.datasets.find(function (entryItemOctonary?: DynamicValue) {
      return entryItemOctonary.name === componentInstanceSecondary.dataset;
    });
  return findValueSecondary ? findValueSecondary.label || findValueSecondary.name : __vm.dataset;
});
const isExternalDataset = __computed(function () {
  return String(__vm.dataset || "").startsWith("external:");
});
const periodLabel = __computed(function () {
  var shiftRecord: Record<string, DynamicValue> = {
    shift: __vm.$t("customReport.periodShift"),
    day: __vm.$t("customReport.periodDay"),
    week: __vm.$t("customReport.periodWeek"),
    month: __vm.$t("customReport.periodMonth"),
    quarter: __vm.$t("customReport.periodQuarter"),
    year: __vm.$t("customReport.periodYear"),
    custom: __vm.$t("customReport.periodCustom")
  };
  return "realtime" === __vm.dataset ? __vm.$t("customReport.periodRealtime") : shiftRecord[__vm.datasetOptions.periodType] || __vm.$t("customReport.periodLast24h");
});
const versionColumns = __computed(function () {
  return [{
    title: __vm.$t("customReport.versionLabel"),
    dataIndex: "version",
    key: "version",
    width: 90
  }, {
    title: __vm.$t("customReport.publishedAt"),
    dataIndex: "publishedAt",
    key: "publishedAt",
    scopedSlots: {
      customRender: "publishedAt"
    }
  }, {
    title: __vm.$t("customReport.publishedBy"),
    dataIndex: "publishedByName",
    key: "publishedByName"
  }, {
    title: __vm.$t("customReport.versionAction"),
    key: "action",
    scopedSlots: {
      customRender: "versionActions"
    },
    width: 130
  }];
});
const designerPaneStyle = __computed(function () {
  return {
    "--report-left-pane": __vm.leftPanelCollapsed ? "0px" : "".concat(__vm.leftPanelWidth, "px"),
    "--report-right-pane": __vm.rightPanelCollapsed ? "0px" : "".concat(__vm.rightPanelWidth, "px")
  };
});
function restorePanelLayout() {
  return reportpanelayoutMod.restorePanelLayout.apply(__vm, arguments as DynamicValue);
}
function translateFormulaGroup(itemValue) {
  return ({
    "统计聚合": __vm.$t("customReport.designerFormulaGroupStat"),
    "逻辑判断": __vm.$t("customReport.formulaGroupLogic"),
    "文本处理": __vm.$t("customReport.formulaGroupText"),
    "日期时间": __vm.$t("customReport.formulaGroupDateTime"),
    "数学计算": __vm.$t("customReport.formulaGroupMath"),
    "查找引用": __vm.$t("customReport.formulaGroupLookup"),
    "点位取值": __vm.$t("customReport.formulaGroupTagValue"),
    "其他": __vm.$t("customReport.formulaGroupOther")
  } as Record<string, DynamicValue>)[itemValue] || itemValue;
}
function translateFormulaDesc(currentValue, fieldValue) {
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
  } as Record<string, DynamicValue>)[currentValue];
  return value3Value && (value3Value[__vm.$i18n && __getLocale() ? __getLocale() : "CN"] || value3Value.CN) || fieldValue;
}
function savePanelLayout() {
  return reportpanelayoutMod.savePanelLayout.apply(__vm, arguments as DynamicValue);
}
function refreshEditorLayout() {
  return reportpanelayoutMod.refreshEditorLayout.apply(__vm, arguments as DynamicValue);
}
function togglePanel(entryValue) {
  return reportpanelayoutMod.togglePanel.apply(__vm, arguments as DynamicValue);
}
function startPanelResize(dataValue, event) {
  return reportpanelayoutMod.startPanelResize.apply(__vm, arguments as DynamicValue);
}
function resizePanel(eventInfo) {
  return reportpanelayoutMod.resizePanel.apply(__vm, arguments as DynamicValue);
}
function stopPanelResize() {
  return reportpanelayoutMod.stopPanelResize.apply(__vm, arguments as DynamicValue);
}
function handleDesignerMenu(recordItemSecondary) {
  var componentInstanceTertiary = __vm,
    requestRecord: Record<string, DynamicValue> = {
      back: __vm.backToList,
      properties: __vm.openReportProperties,
      save: __vm.save,
      copy: __vm.copyTemplate,
      import: __vm.openImport,
      export: __vm.exportTemplate,
      jsonImport: __vm.openJsonImport,
      jsonExport: __vm.exportSchemaJson,
      image: __vm.openImageImport,
      chart: __vm.openChartProperties,
      query: function () {
        componentInstanceTertiary.showDataSourcePanel = true;
      },
      preview: __vm.preview,
      publish: __vm.publish,
      sources: function () {
        return componentInstanceTertiary.$refs.dataSourceManager.open();
      },
      versions: __vm.openVersions,
      runtime: function () {
        return componentInstanceTertiary.$refs.runtimePanel.open(componentInstanceTertiary.report.uuid, componentInstanceTertiary.report.name);
      }
    };
  requestRecord[recordItemSecondary.key] && requestRecord[recordItemSecondary.key]();
}
function initializeDesigner() {
  var componentInstanceQuaternary = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var currentValueQuinary: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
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
          return prevValue.next = 29, __nextTick();
        case 29:
          return prevValue.next = 31, componentInstanceQuaternary.mountEditor(currentValueQuinary);
        case 31:
          currentValueQuinary === componentInstanceQuaternary.initializeGeneration && componentInstanceQuaternary.scheduleRefresh();
          prevValue.next = 37;
          break;
        case 34:
          prevValue.prev = 34;
          prevValue.t0 = prevValue.catch(1);
          currentValueQuinary === componentInstanceQuaternary.initializeGeneration && __message.error(componentInstanceQuaternary.$t("customReport.designerLoadReportFailed"));
        case 37:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 34]]);
  }))();
}
function load(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var currentValueSenary = arguments,
    componentInstanceQuinary = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSecondary() {
    var currentValueSeptenary: DynamicValue, currentValueOctonary: DynamicValue, currentValueNonary: DynamicValue, currentValueDenary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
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
          componentInstanceQuinary.datasetOptions = mergeRecords(mergeRecords({}, handleAction()), componentInstanceQuinary.schema.datasetOptions || {});
          componentInstanceQuinary.datasetOptions.deviceUuids = componentInstanceQuinary.datasetOptions.deviceUuids || componentInstanceQuinary.datasetOptions.deviceUuidsText || [];
          componentInstanceQuinary.datasetOptions.dataUuids = componentInstanceQuinary.datasetOptions.dataUuids || componentInstanceQuinary.datasetOptions.dataUuidsText || [];
          delete componentInstanceQuinary.datasetOptions.deviceUuidsText;
          delete componentInstanceQuinary.datasetOptions.dataUuidsText;
          componentInstanceQuinary.datasetOptions.limit = Number(componentInstanceQuinary.datasetOptions.limit) || 200;
          componentInstanceQuinary.runtimeOptions = mergeRecords({
            autoRefresh: false,
            refreshSeconds: 10
          }, componentInstanceQuinary.schema.runtime || {});
          componentInstanceQuinary.runtimeOptions.refreshSeconds = Math.min(Math.max(Number(componentInstanceQuinary.runtimeOptions.refreshSeconds) || 10, 1), 3600);
          componentInstanceQuinary.images = Array.isArray(componentInstanceQuinary.schema.images) ? componentInstanceQuinary.schema.images.map(function (entryItemNonary?: DynamicValue) {
            return mergeRecords({}, entryItemNonary);
          }) : [];
          componentInstanceQuinary.printOptions = mergeRecords(mergeRecords({}, {
            paperSize: "A4",
            orientation: "landscape",
            repeatHeader: true,
            rowsPerPage: 0,
            headerText: "",
            footerText: ""
          }), componentInstanceQuinary.schema.print || {});
          componentInstanceQuinary.printOptions.rowsPerPage = Number(componentInstanceQuinary.printOptions.rowsPerPage) || 0;
          componentInstanceQuinary.charts = Array.isArray(componentInstanceQuinary.schema.charts) ? componentInstanceQuinary.schema.charts.map(function (entryItemDenary?: DynamicValue) {
            return mergeRecords({}, entryItemDenary);
          }) : [];
          componentInstanceQuinary.selectedChartId = "";
          componentInstanceQuinary.chartDraft = {
            type: "line",
            title: "趋势图",
            categoryField: "recordTime",
            valueFields: [],
            showLabels: false
          };
          (currentValueDenary = Array.isArray(componentInstanceQuinary.schema.charts) ? componentInstanceQuinary.schema.charts[0] : null) && (componentInstanceQuinary.chartDraft = mergeRecords(mergeRecords({}, componentInstanceQuinary.chartDraft), {}, {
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
}
function normaliseParameters(filterValue) {
  return reportparametersMod.normaliseParameters.apply(__vm, arguments as DynamicValue);
}
function serialiseParameters() {
  return reportparametersMod.serialiseParameters.apply(__vm, arguments as DynamicValue);
}
function normaliseConditionRules(optionValue) {
  return reportparametersMod.normaliseConditionRules.apply(__vm, arguments as DynamicValue);
}
function serialiseConditionRules() {
  return reportparametersMod.serialiseConditionRules.apply(__vm, arguments as DynamicValue);
}
function addConditionRule() {
  return reportparametersMod.addConditionRule.apply(__vm, arguments as DynamicValue);
}
function removeConditionRule(inputValue) {
  return reportparametersMod.removeConditionRule.apply(__vm, arguments as DynamicValue);
}
function addParameter() {
  return reportparametersMod.addParameter.apply(__vm, arguments as DynamicValue);
}
function removeParameter(resultValue) {
  return reportparametersMod.removeParameter.apply(__vm, arguments as DynamicValue);
}
function openAiPrompt() {
  __vm.aiError = "";
  __vm.aiApplied = "";
  __vm.aiPendingImages = [];
  __vm.aiPromptVisible = true;
}
function onAiPromptEnter(eventPayload) {
  eventPayload && eventPayload.shiftKey || (eventPayload && eventPayload.preventDefault(), __vm.generateAiReport());
}
function onAiPaste(eventData) {
  var componentInstanceSenary = __vm,
    clipboardDataValue = eventData.clipboardData,
    selectedValueQuinary = clipboardDataValue && clipboardDataValue.items;
  if (selectedValueQuinary && selectedValueQuinary.length) {
    for (var itemListSecondary: DynamicValue[] = [], numericValueSecondary = 0; numericValueSecondary < selectedValueQuinary.length; numericValueSecondary++) {
      var numericValue2Value = selectedValueQuinary[numericValueSecondary];
      if ("file" === numericValue2Value.kind && String(numericValue2Value.type || "").indexOf("image/") === 0) {
        var getAsFileValue = numericValue2Value.getAsFile();
        getAsFileValue && itemListSecondary.push(getAsFileValue);
      }
    }
    itemListSecondary.length && (eventData.preventDefault(), itemListSecondary.forEach(function (entryItemCombined?: DynamicValue) {
      return componentInstanceSenary.addAiImageFile(entryItemCombined);
    }));
  }
}
function aiPickImage() {
  __vm.aiPendingImages.length >= __vm.maxImages ? __message.warning("最多附带 " + __vm.maxImages + " 张图片") : __vm.$refs.aiImageInput && __vm.$refs.aiImageInput.click();
}
function onAiImagePicked(eventObject) {
  var componentInstanceSeptenary = __vm;
  (eventObject && eventObject.target && eventObject.target.files ? Array.from(eventObject.target.files) : []).forEach(function (entryItemCompact?: DynamicValue) {
    return componentInstanceSeptenary.addAiImageFile(entryItemCompact);
  });
  eventObject && eventObject.target && (eventObject.target.value = "");
}
function addAiImageFile(recordData) {
  var componentInstanceOctonary = __vm;
  if (recordData) {
    if (__vm.aiPendingImages.length >= __vm.maxImages) __message.warning("最多附带 " + __vm.maxImages + " 张图片");else {
      if (-1 !== ["image/png", "image/jpeg", "image/gif", "image/webp"].indexOf(recordData.type)) {
        if (recordData.size > __vm.maxImageBytes) __message.warning("单张图片不能超过 4MB，请压缩后重试");else {
          var fileReaderInstance = new FileReader();
          fileReaderInstance.onload = function () {
            componentInstanceOctonary.aiPendingImages.length >= componentInstanceOctonary.maxImages ? __message.warning("最多附带 " + componentInstanceOctonary.maxImages + " 张图片") : componentInstanceOctonary.aiPendingImages.push({
              id: "ai-img-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
              name: recordData.name || "image",
              dataUrl: fileReaderInstance.result
            });
          };
          fileReaderInstance.onerror = function () {
            return __message.error("图片读取失败，请重试");
          };
          fileReaderInstance.readAsDataURL(recordData);
        }
      } else __message.warning("只支持 PNG / JPG / GIF / WebP 图片");
    }
  }
}
function removeAiImage(cellValue) {
  __vm.aiPendingImages = __vm.aiPendingImages.filter(function (entryItemComputed?: DynamicValue) {
    return entryItemComputed.id !== cellValue;
  });
}
function buildAiContext() {
  return reportaiplanMod.buildAiContext.apply(__vm, arguments as DynamicValue);
}
function generateAiReport() {
  return reportaiplanMod.generateAiReport.apply(__vm, arguments as DynamicValue);
}
function parseAiPlan(rowValue) {
  return reportaiplanMod.parseAiPlan.apply(__vm, arguments as DynamicValue);
}
function applyAiReport() {
  return reportaiplanMod.applyAiReport.apply(__vm, arguments as DynamicValue);
}
function loadFields() {
  return reportfieldsMod.loadFields.apply(__vm, arguments as DynamicValue);
}
function loadDatasets() {
  var componentInstanceAlternate = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSenary() {
    var currentValueSecondaryItem: DynamicValue, currentValueSecondaryCandidate: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateQuinary?: DynamicValue) {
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
}
function loadGroups() {
  var componentInstanceBackup = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSeptenary() {
    var currentValueSecondaryContext: DynamicValue, currentValueSecondaryReference: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateSenary?: DynamicValue) {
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
}
function loadSchemes() {
  var componentInstanceCached = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueOctonary() {
    var currentValueSecondarySummary: DynamicValue, currentValueSecondaryDetail: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateSeptenary?: DynamicValue) {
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
}
function applyScheme(payloadValue) {
  var componentInstanceCandidate = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueNonary() {
    var currentValueSecondaryPayload: DynamicValue, currentValueSecondaryResponse: DynamicValue, currentValueSecondaryRequest: DynamicValue, currentValueSecondaryOption: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateOctonary?: DynamicValue) {
      for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
        case 0:
          if (currentValueSecondaryPayload = componentInstanceCandidate.schemes.find(function (entryItemOutgoing?: DynamicValue) {
            return entryItemOutgoing.uuid === payloadValue;
          })) {
            iteratorStateOctonary.next = 3;
            break;
          }
          return iteratorStateOctonary.abrupt("return");
        case 3:
          if (currentValueSecondaryResponse = mergeRecords(mergeRecords({}, componentInstanceCandidate.datasetOptions), currentValueSecondaryPayload.datasetOptions || {}), String(currentValueSecondaryResponse.externalSql || "").trim() || (currentValueSecondaryResponse.externalSql = componentInstanceCandidate.datasetOptions.externalSql || ""), currentValueSecondaryRequest = String(currentValueSecondaryResponse.dataset || "") || componentInstanceCandidate.dataset, currentValueSecondaryOption = currentValueSecondaryRequest !== componentInstanceCandidate.dataset, componentInstanceCandidate.dataset = currentValueSecondaryRequest, componentInstanceCandidate.datasetOptions = currentValueSecondaryResponse, componentInstanceCandidate.schemeParameterValues = mergeRecords({}, currentValueSecondaryPayload.parameterValues || {}), !currentValueSecondaryOption) {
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
}
function openSchemeSave() {
  __vm.schemeName = "";
  __vm.schemeSaveVisible = true;
}
function saveScheme() {
  var componentInstanceCaptured = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueDenary() {
    var currentValueSecondaryState: DynamicValue, currentValueSecondarySnapshot: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateNonary?: DynamicValue) {
      for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
        case 0:
          if (componentInstanceCaptured.schemeName) {
            iteratorStateNonary.next = 3;
            break;
          }
          return __message.warning(componentInstanceCaptured.$t("customReport.designerSchemeNameRequired")), iteratorStateNonary.abrupt("return");
        case 3:
          return componentInstanceCaptured.schemeSaving = true, iteratorStateNonary.prev = 4, iteratorStateNonary.next = 7, customReportApi.customReportScheme({
            uuid: componentInstanceCaptured.selectedSchemeUuid,
            templateUuid: componentInstanceCaptured.report.uuid,
            name: componentInstanceCaptured.schemeName,
            datasetOptions: mergeRecords(mergeRecords({}, componentInstanceCaptured.datasetOptions), {}, {
              dataset: componentInstanceCaptured.dataset
            }),
            parameters: componentInstanceCaptured.parameters,
            parameterValues: Object.keys(componentInstanceCaptured.schemeParameterValues || {}).length ? mergeRecords({}, componentInstanceCaptured.schemeParameterValues) : componentInstanceCaptured.parameters.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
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
          __message.success(componentInstanceCaptured.$t("customReport.designerSchemeSaved"));
          iteratorStateNonary.next = 21;
          break;
        case 18:
          iteratorStateNonary.prev = 18;
          iteratorStateNonary.t0 = iteratorStateNonary.catch(4);
          __message.error(iteratorStateNonary.t0.message || componentInstanceCaptured.$t("customReport.designerSchemeSaveFailed"));
        case 21:
          return iteratorStateNonary.prev = 21, componentInstanceCaptured.schemeSaving = false, iteratorStateNonary.finish(21);
        case 24:
        case "end":
          return iteratorStateNonary.stop();
      }
    }, resolveValueDenary, null, [[4, 18, 21, 24]]);
  }))();
}
function removeScheme(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var componentInstanceCombined = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueAuxiliary(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var currentValueSecondaryHandle: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateDenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
        case 0:
          if (currentValueSecondaryHandle = componentInstanceCombined.schemes.find(function (entryItemPending?: DynamicValue) {
            return entryItemPending.uuid === componentInstanceCombined.selectedSchemeUuid;
          })) {
            iteratorStateDenary.next = 3;
            break;
          }
          return iteratorStateDenary.abrupt("return");
        case 3:
          __confirm({
            title: "删除方案“".concat(currentValueSecondaryHandle.name, "”？"),
            content: "删除后不可恢复",
            onOk: function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
              var resolvedValue = runAsync(getAsyncRuntime().mark(function resolveValueAlternate() {
                var currentValueSecondaryBuffer: DynamicValue, currentValueSecondaryList: DynamicValue;
                return getAsyncRuntime().wrap(function (iteratorStateAuxiliary?: DynamicValue) {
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
                      throw iteratorStateAuxiliary.prev = 12, iteratorStateAuxiliary.t0 = iteratorStateAuxiliary.catch(0), __message.error(iteratorStateAuxiliary.t0.message || componentInstanceCombined.$t("customReport.designerSchemeDeleteFailed")), iteratorStateAuxiliary.t0;
                    case 16:
                    case "end":
                      return iteratorStateAuxiliary.stop();
                  }
                }, resolveValueAlternate, null, [[0, 12]]);
              }));
              return function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
                return resolvedValue.apply(__vm, arguments as DynamicValue);
              };
            }()
          });
        case 4:
        case "end":
          return iteratorStateDenary.stop();
      }
    }, resolveValueAuxiliary);
  }))();
}
function onDataSourcesChanged() {
  var componentInstanceCompact = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueBackup() {
    var currentValueSecondaryMap: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateAlternate?: DynamicValue) {
      for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
        case 0:
          return currentValueSecondaryMap = componentInstanceCompact.dataset, iteratorStateAlternate.next = 3, componentInstanceCompact.loadDatasets();
        case 3:
          if (componentInstanceCompact.datasets.some(function (entryItemPreferred?: DynamicValue) {
            return entryItemPreferred.name === currentValueSecondaryMap;
          })) {
            iteratorStateAlternate.next = 10;
            break;
          }
          return componentInstanceCompact.dataset = componentInstanceCompact.datasets[0] ? componentInstanceCompact.datasets[0].name : "history", componentInstanceCompact.datasetOptions = mergeRecords(mergeRecords({}, componentInstanceCompact.datasetOptions), {}, {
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
}
function pruneConditionRules() {
  return reportparametersMod.pruneConditionRules.apply(__vm, arguments as DynamicValue);
}
function applyExternalFields(fieldValueSecondary) {
  return reportfieldsMod.applyExternalFields.apply(__vm, arguments as DynamicValue);
}
function mountEditor(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var currentValueSecondaryGroup = arguments,
    componentInstanceContextual = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueCached() {
    var currentValueSecondaryNode: DynamicValue, currentValueSecondaryField: DynamicValue, currentValueSecondaryFlag: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateBackup?: DynamicValue) {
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
            onChartSelect: function (fieldValueTertiary?: DynamicValue) {
              return componentInstanceContextual.selectChart(fieldValueTertiary);
            },
            onChartsChange: function (fieldValueQuaternary?: DynamicValue) {
              componentInstanceContextual.charts = fieldValueQuaternary;
            },
            onImagesChange: function (fieldValueQuinary?: DynamicValue) {
              componentInstanceContextual.images = fieldValueQuinary;
            },
            onWarn: function (fieldValueSenary?: DynamicValue) {
              return __message.warning(String(fieldValueSenary || "").replace(/^\[Univer\] /, ""), 3);
            }
          });
          componentInstanceContextual.editorReady = true;
        case 9:
        case "end":
          return iteratorStateBackup.stop();
      }
    }, resolveValueCached);
  }))();
}
function changeDataset() {
  return reportfieldsMod.changeDataset.apply(__vm, arguments as DynamicValue);
}
function loadPreviewRows() {
  return reportfieldsMod.loadPreviewRows.apply(__vm, arguments as DynamicValue);
}
function runDatasetQuery() {
  var componentInstanceDetailed = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueCombined() {
    return getAsyncRuntime().wrap(function (iteratorStateCaptured?: DynamicValue) {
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
}
function updatePreviewTransform(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var selectedValueSeptenary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : __vm.datasetOptions;
  if (!__vm.previewAggregated && __vm.previewComplete) {
    var reduceValue = __vm.parameters.reduce(function (accumulatorSecondary?: DynamicValue, currentItemSecondary?: DynamicValue) {
      return void 0 !== currentItemSecondary.defaultValue && "" !== currentItemSecondary.defaultValue && (accumulatorSecondary[currentItemSecondary.name] = currentItemSecondary.defaultValue), accumulatorSecondary;
    }, mergeRecords({}, __vm.schemeParameterValues));
    __vm.previewRows = historyDataSeries.buildHistoryDataSeries(__vm.rawPreviewRows, selectedValueSeptenary).map(function (entryItemShared?: DynamicValue) {
      return mergeRecords(mergeRecords({}, entryItemShared), {}, {
        param: reduceValue,
        parameters: reduceValue
      });
    });
    __vm.editor && "function" == typeof __vm.editor.updatePreviewRows && __vm.editor.updatePreviewRows(__vm.previewRows);
  }
}
function invalidatePreview() {
  __vm.previewQueryGeneration += 1;
  __vm.previewLoading = false;
  __vm.rawPreviewRows = [];
  __vm.previewRows = [];
  __vm.previewSourceRows = 0;
  __vm.previewComplete = true;
  __vm.previewAggregated = false;
  __vm.previewError = "";
  __vm.editor && __vm.editor.updatePreviewRows && __vm.editor.updatePreviewRows([]);
}
function insertField(fieldValueSeptenary) {
  __vm.editor && __vm.editor.insertField(fieldValueSeptenary);
}
function insertFormula() {
  __vm.editor && "function" == typeof __vm.editor.insertFormula && __vm.editor.insertFormula(__vm.adaptFormulaRows(__vm.formulaDraft));
}
function adaptFormulaRows(fieldValueOctonary) {
  var detailRowNumberValue = __vm.detailRowNumber;
  return String(fieldValueOctonary || "").replace(/\b([A-Z]{1,3})3\b/g, function (leftItem?: DynamicValue, leftItemSecondary?: DynamicValue) {
    return "".concat(leftItemSecondary).concat(detailRowNumberValue);
  });
}
function filterCatalogOption(fieldValueNonary, componentOptionsValue) {
  var selectedValueOctonary = componentOptionsValue && componentOptionsValue.componentOptions && componentOptionsValue.componentOptions.propsData ? componentOptionsValue.componentOptions.propsData.value : "";
  return (__vm.catalogTextMap[selectedValueOctonary] || "").includes(String(fieldValueNonary || "").trim().toLowerCase());
}
function freezeRows() {
  __vm.editor && __vm.editor.freezeRows && __vm.editor.freezeRows() || __message.info(__vm.$t("customReport.designerSelectFreezeRow"));
}
function freezeColumns() {
  __vm.editor && __vm.editor.freezeColumns && __vm.editor.freezeColumns() || __message.info(__vm.$t("customReport.designerSelectFreezeCol"));
}
function cancelFreeze() {
  __vm.editor && __vm.editor.cancelFreeze && __vm.editor.cancelFreeze();
}
function insertChart() {
  if (__vm.editor) try {
    var booleanValue = Boolean(__vm.selectedChartId),
      selectedValueNonary = __vm.selectedChartId ? __vm.editor.updateChart(__vm.selectedChartId, mergeRecords({}, __vm.chartDraft)) : __vm.editor.insertChart(mergeRecords({}, __vm.chartDraft));
    selectedValueNonary ? (__vm.charts = __vm.editor.getCharts(), __vm.selectedChartId = selectedValueNonary.id, __vm.chartDraft = mergeRecords(mergeRecords(mergeRecords({}, __vm.chartDraft), selectedValueNonary), {}, {
      valueFields: selectedValueNonary.valueFields.slice()
    }), __message.success(booleanValue ? __vm.$t("customReport.designerChartUpdated") : __vm.$t("customReport.designerChartInserted"))) : __message.warning(__vm.$t("customReport.designerSelectArea"));
  } catch (currentValueTertiaryEntry: DynamicValue) {
    __message.error(__vm.$t("customReport.designerChartInsertFailed"));
  }
}
function openChartProperties() {
  var componentInstanceEffective = __vm;
  __vm.propertyTab = "charts";
  window.innerWidth <= 1180 && __nextTick(function () {
    componentInstanceEffective.$refs.properties && componentInstanceEffective.$refs.properties.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  });
}
function openReportProperties() {
  var componentInstanceExpanded = __vm;
  __vm.propertyTab = "report";
  window.innerWidth <= 1180 && __nextTick(function () {
    componentInstanceExpanded.$refs.properties && componentInstanceExpanded.$refs.properties.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  });
}
function selectChart(recordItem) {
  recordItem ? (__vm.propertyTab = "charts", __vm.selectedChartId = recordItem.id, __vm.chartDraft = mergeRecords(mergeRecords({}, __vm.chartDraft), {}, {
    type: recordItem.type || "line",
    title: recordItem.title || "",
    categoryField: recordItem.categoryField || "",
    valueFields: Array.isArray(recordItem.valueFields) ? recordItem.valueFields.slice() : [],
    showLabels: Boolean(recordItem.showLabels)
  })) : __vm.clearChartSelection();
}
function selectChartFromPanel(recordInfo) {
  recordInfo ? (__vm.selectChart(recordInfo), __vm.editor && "function" == typeof __vm.editor.selectChart && __vm.editor.selectChart(recordInfo.id)) : __vm.clearChartSelection();
}
function clearChartSelection() {
  __vm.selectedChartId = "";
  __vm.chartDraft = {
    type: "line",
    title: "趋势图",
    categoryField: __vm.chartDraft.categoryField,
    valueFields: [],
    showLabels: false
  };
}
function save() {
  return reportpersistenceMod.save.apply(__vm, arguments as DynamicValue);
}
function publish() {
  return reportpersistenceMod.publish.apply(__vm, arguments as DynamicValue);
}
function openVersions() {
  return reportpersistenceMod.openVersions.apply(__vm, arguments as DynamicValue);
}
function restoreVersion(recordEntry) {
  return reportpersistenceMod.restoreVersion.apply(__vm, arguments as DynamicValue);
}
function formatDate(fieldValueDenary) {
  return fieldValueDenary ? new Date(fieldValueDenary).toLocaleString() : "-";
}
function backToList() {
  __vm.$router.push("/CustomReport");
}
function copyTemplate() {
  return reportpersistenceMod.copyTemplate.apply(__vm, arguments as DynamicValue);
}
function openImport() {
  __vm.$refs.importInput && __vm.$refs.importInput.click();
}
function importTemplate(eventTarget) {
  return reportpersistenceMod.importTemplate.apply(__vm, arguments as DynamicValue);
}
function exportTemplate() {
  return reportpersistenceMod.exportTemplate.apply(__vm, arguments as DynamicValue);
}
function openJsonImport() {
  __vm.$refs.jsonInput && __vm.$refs.jsonInput.click();
}
function exportSchemaJson() {
  return reportpersistenceMod.exportSchemaJson.apply(__vm, arguments as DynamicValue);
}
function importSchemaJson(nodeEvent) {
  return reportpersistenceMod.importSchemaJson.apply(__vm, arguments as DynamicValue);
}
function openImageImport() {
  __vm.$refs.imageInput && __vm.$refs.imageInput.click();
}
function insertImageFile(eventSecondary) {
  var componentInstanceLinked = __vm,
    targetValueSecondary = eventSecondary.target,
    selectedValueAuxiliary = targetValueSecondary.files && targetValueSecondary.files[0];
  if (selectedValueAuxiliary) {
    if (__vm.images.reduce(function (accumulatorTertiary?: DynamicValue, currentItemTertiary?: DynamicValue) {
      return accumulatorTertiary + 0.75 * String(currentItemTertiary.dataUrl || "").length;
    }, 0) + selectedValueAuxiliary.size > 5242880) return __message.warning(__vm.$t("customReport.designerImageSizeLimit")), void (targetValueSecondary.value = "");
    var fileReaderInstanceTertiary = new FileReader();
    fileReaderInstanceTertiary.onload = function () {
      componentInstanceLinked.editor && componentInstanceLinked.editor.insertImage && (componentInstanceLinked.editor.insertImage(fileReaderInstanceTertiary.result, selectedValueAuxiliary.name), __message.success(componentInstanceLinked.$t("customReport.designerImageInserted")));
      targetValueSecondary.value = "";
    };
    fileReaderInstanceTertiary.onerror = function () {
      __message.error(componentInstanceLinked.$t("customReport.designerImageReadFailed"));
      targetValueSecondary.value = "";
    };
    fileReaderInstanceTertiary.readAsDataURL(selectedValueAuxiliary);
  }
}
function scheduleRefresh() {
  var componentInstanceLocal = __vm;
  if (__vm.clearRefreshTimer(), __vm.runtimeOptions.autoRefresh) {
    var minValue = Math.min(Math.max(Number(__vm.runtimeOptions.refreshSeconds) || 10, 1), 3600);
    __vm.refreshTimer = window.setInterval(function () {
      componentInstanceLocal.previewLoading || componentInstanceLocal.loadPreviewRows();
    }, 1000 * minValue);
  }
}
function clearRefreshTimer() {
  __vm.refreshTimer && (window.clearInterval(__vm.refreshTimer), __vm.refreshTimer = null);
}
function preview() {
  var componentInstanceMapped = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueFallback() {
    var currentValueQuaternaryEntry: DynamicValue, currentValueQuaternaryRecord: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateExtended?: DynamicValue) {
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
const __state: Record<string, DynamicValue> = {
  get report() {return report.value;},
  set report(v: DynamicValue) {report.value = v;},
  get schema() {return schema.value;},
  set schema(v: DynamicValue) {schema.value = v;},
  get fields() {return fields.value;},
  set fields(v: DynamicValue) {fields.value = v;},
  get fieldSearch() {return fieldSearch.value;},
  set fieldSearch(v: DynamicValue) {fieldSearch.value = v;},
  get fieldsLoading() {return fieldsLoading.value;},
  set fieldsLoading(v: DynamicValue) {fieldsLoading.value = v;},
  get datasets() {return datasets.value;},
  set datasets(v: DynamicValue) {datasets.value = v;},
  get groups() {return groups.value;},
  set groups(v: DynamicValue) {groups.value = v;},
  get datasetsLoading() {return datasetsLoading.value;},
  set datasetsLoading(v: DynamicValue) {datasetsLoading.value = v;},
  get schemesLoading() {return schemesLoading.value;},
  set schemesLoading(v: DynamicValue) {schemesLoading.value = v;},
  get schemes() {return schemes.value;},
  set schemes(v: DynamicValue) {schemes.value = v;},
  get selectedSchemeUuid() {return selectedSchemeUuid.value;},
  set selectedSchemeUuid(v: DynamicValue) {selectedSchemeUuid.value = v;},
  get schemeSaveVisible() {return schemeSaveVisible.value;},
  set schemeSaveVisible(v: DynamicValue) {schemeSaveVisible.value = v;},
  get schemeName() {return schemeName.value;},
  set schemeName(v: DynamicValue) {schemeName.value = v;},
  get schemeSaving() {return schemeSaving.value;},
  set schemeSaving(v: DynamicValue) {schemeSaving.value = v;},
  get previewLoading() {return previewLoading.value;},
  set previewLoading(v: DynamicValue) {previewLoading.value = v;},
  get previewQueryGeneration() {return previewQueryGeneration.value;},
  set previewQueryGeneration(v: DynamicValue) {previewQueryGeneration.value = v;},
  get fieldsGeneration() {return fieldsGeneration.value;},
  set fieldsGeneration(v: DynamicValue) {fieldsGeneration.value = v;},
  get previewComplete() {return previewComplete.value;},
  set previewComplete(v: DynamicValue) {previewComplete.value = v;},
  get previewAggregated() {return previewAggregated.value;},
  set previewAggregated(v: DynamicValue) {previewAggregated.value = v;},
  get previewSourceRows() {return previewSourceRows.value;},
  set previewSourceRows(v: DynamicValue) {previewSourceRows.value = v;},
  get previewError() {return previewError.value;},
  set previewError(v: DynamicValue) {previewError.value = v;},
  get refreshTimer() {return refreshTimer.value;},
  set refreshTimer(v: DynamicValue) {refreshTimer.value = v;},
  get initializeGeneration() {return initializeGeneration.value;},
  set initializeGeneration(v: DynamicValue) {initializeGeneration.value = v;},
  get rawPreviewRows() {return rawPreviewRows.value;},
  set rawPreviewRows(v: DynamicValue) {rawPreviewRows.value = v;},
  get previewRows() {return previewRows.value;},
  set previewRows(v: DynamicValue) {previewRows.value = v;},
  get saving() {return saving.value;},
  set saving(v: DynamicValue) {saving.value = v;},
  get publishing() {return publishing.value;},
  set publishing(v: DynamicValue) {publishing.value = v;},
  get editorReady() {return editorReady.value;},
  set editorReady(v: DynamicValue) {editorReady.value = v;},
  get editor() {return editor.value;},
  set editor(v: DynamicValue) {editor.value = v;},
  get charts() {return charts.value;},
  set charts(v: DynamicValue) {charts.value = v;},
  get selectedChartId() {return selectedChartId.value;},
  set selectedChartId(v: DynamicValue) {selectedChartId.value = v;},
  get formulaDraft() {return formulaDraft.value;},
  set formulaDraft(v: DynamicValue) {formulaDraft.value = v;},
  get printOptions() {return printOptions.value;},
  set printOptions(v: DynamicValue) {printOptions.value = v;},
  get versionsVisible() {return versionsVisible.value;},
  set versionsVisible(v: DynamicValue) {versionsVisible.value = v;},
  get versionsLoading() {return versionsLoading.value;},
  set versionsLoading(v: DynamicValue) {versionsLoading.value = v;},
  get versions() {return versions.value;},
  set versions(v: DynamicValue) {versions.value = v;},
  get dataset() {return dataset.value;},
  set dataset(v: DynamicValue) {dataset.value = v;},
  get datasetOptions() {return datasetOptions.value;},
  set datasetOptions(v: DynamicValue) {datasetOptions.value = v;},
  get chartDraft() {return chartDraft.value;},
  set chartDraft(v: DynamicValue) {chartDraft.value = v;},
  get showDataSourcePanel() {return showDataSourcePanel.value;},
  set showDataSourcePanel(v: DynamicValue) {showDataSourcePanel.value = v;},
  get propertyTab() {return propertyTab.value;},
  set propertyTab(v: DynamicValue) {propertyTab.value = v;},
  get leftPanelWidth() {return leftPanelWidth.value;},
  set leftPanelWidth(v: DynamicValue) {leftPanelWidth.value = v;},
  get rightPanelWidth() {return rightPanelWidth.value;},
  set rightPanelWidth(v: DynamicValue) {rightPanelWidth.value = v;},
  get leftPanelCollapsed() {return leftPanelCollapsed.value;},
  set leftPanelCollapsed(v: DynamicValue) {leftPanelCollapsed.value = v;},
  get rightPanelCollapsed() {return rightPanelCollapsed.value;},
  set rightPanelCollapsed(v: DynamicValue) {rightPanelCollapsed.value = v;},
  get resizingPanel() {return resizingPanel.value;},
  set resizingPanel(v: DynamicValue) {resizingPanel.value = v;},
  get runtimeOptions() {return runtimeOptions.value;},
  set runtimeOptions(v: DynamicValue) {runtimeOptions.value = v;},
  get images() {return images.value;},
  set images(v: DynamicValue) {images.value = v;},
  get parameters() {return parameters.value;},
  set parameters(v: DynamicValue) {parameters.value = v;},
  get conditionRules() {return conditionRules.value;},
  set conditionRules(v: DynamicValue) {conditionRules.value = v;},
  get schemeParameterValues() {return schemeParameterValues.value;},
  set schemeParameterValues(v: DynamicValue) {schemeParameterValues.value = v;},
  get aiPromptVisible() {return aiPromptVisible.value;},
  set aiPromptVisible(v: DynamicValue) {aiPromptVisible.value = v;},
  get aiPrompt() {return aiPrompt.value;},
  set aiPrompt(v: DynamicValue) {aiPrompt.value = v;},
  get aiLoading() {return aiLoading.value;},
  set aiLoading(v: DynamicValue) {aiLoading.value = v;},
  get aiError() {return aiError.value;},
  set aiError(v: DynamicValue) {aiError.value = v;},
  get aiPlan() {return aiPlan.value;},
  set aiPlan(v: DynamicValue) {aiPlan.value = v;},
  get aiApplied() {return aiApplied.value;},
  set aiApplied(v: DynamicValue) {aiApplied.value = v;},
  get aiPendingImages() {return aiPendingImages.value;},
  set aiPendingImages(v: DynamicValue) {aiPendingImages.value = v;},
  get maxImages() {return maxImages.value;},
  set maxImages(v: DynamicValue) {maxImages.value = v;},
  get maxImageBytes() {return maxImageBytes.value;},
  set maxImageBytes(v: DynamicValue) {maxImageBytes.value = v;},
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
const __refsList: Record<string, DynamicValue> = { "designerBody": __ref_designerBody, "univerContainer": __ref_univerContainer, "chartOverlayContainer": __ref_chartOverlayContainer, "properties": __ref_properties, "importInput": __ref_importInput, "jsonInput": __ref_jsonInput, "imageInput": __ref_imageInput, "dataSourceManager": __ref_dataSourceManager, "runtimePanel": __ref_runtimePanel, "aiImageInput": __ref_aiImageInput };
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const __vm: DynamicValue = new Proxy(__state, {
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
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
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
__watch(() => __getPath(__vm, "$route.params.uuid"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  __vm.initializeDesigner();
});
__watch(() => __getPath(__vm, "runtimeOptions.autoRefresh"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  __vm.scheduleRefresh();
});
__watch(() => __getPath(__vm, "runtimeOptions.refreshSeconds"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  __vm.scheduleRefresh();
});
__onMounted(function () {
  __vm.restorePanelLayout();
  __vm.chartDraft.title = __vm.$t("customReport.designerChartDefault");
  __vm.initializeDesigner();
});
__onBeforeUnmount(function () {
  __vm.initializeGeneration += 1;
  __vm.previewQueryGeneration += 1;
  __vm.fieldsGeneration += 1;
  __vm.stopPanelResize();
  __vm.clearRefreshTimer();
  __vm.editor && (__vm.editor.destroy(), __vm.editor = null);
});
defineExpose(__vm);</script>
<style src="@/styles/views/reporting/CustomReportDesigner.css"></style>
