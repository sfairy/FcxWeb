<template>

<div class="recipe-page view-data-recipe">
  <a-card class="recipe-list-card">
    <template #title><span class="card-title" >
      <AppIcon name="appstore">
      </AppIcon>
      {{ $t('recipe.pageTitle') }}</span></template>
      <div class="recipe-toolbar">
        <a-button type="primary" icon="plus" @click="openCreate">
          {{ $t('recipe.newRecipe') }}</a-button>
          <span class="toolbar-divider">
          </span>
          <a-button icon="upload" @click="openImport">
            {{ $t('recipe.import') }}</a-button>
            <a-button icon="download" @click="downloadTemplate">
              {{ $t('recipe.template') }}</a-button>
              <span class="toolbar-divider">
              </span>
              <a-button icon="safety-certificate" @click="showChainReport">
                {{ $t('recipe.verifyChain') }}</a-button>
                <a-button icon="reload" :loading="loading" @click="loadRecipes">
                  {{ $t('recipe.refresh') }}</a-button>
                </div>
                <input class="u-display-none" type="file" accept=".xlsx" ref="__ref_excelInput" @change="onImportFile"/>
                <a-table row-key="uuid" :columns="recipeColumns" :data-source="recipes" :loading="loading" :pagination="{pageSize:10,showSizeChanger:true}" bordered="">
                  <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;status&quot;) || column.key === &quot;status&quot; || column.dataIndex === &quot;status&quot; || column.slotName === &quot;status&quot;">
                    <a-tag :color="statusColor(text)">
                      {{ statusText(text) }}</a-tag>
                              </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;parameterCount&quot;) || column.key === &quot;parameterCount&quot; || column.dataIndex === &quot;parameterCount&quot; || column.slotName === &quot;parameterCount&quot;">
                      {{ record.draft.items.length }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;updatedAt&quot;) || column.key === &quot;updatedAt&quot; || column.dataIndex === &quot;updatedAt&quot; || column.slotName === &quot;updatedAt&quot;">
                        {{ formatDate(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;recipeActions&quot;) || column.key === &quot;recipeActions&quot; || column.dataIndex === &quot;recipeActions&quot; || column.slotName === &quot;recipeActions&quot;">
                          <span class="recipe-actions">
                            <a-button type="link" icon="edit" @click="openEdit(record)">
                              {{ $t('recipe.edit') }}</a-button>
                              <template v-if="0===record.status">
                                <a-button type="link" icon="upload" @click="publish(record)">
                                  {{ $t('recipe.publish') }}</a-button>
                                </template>
                                <a-button type="link" icon="download" @click="download(record)">
                                  {{ $t('recipe.download') }}</a-button>
                                  <a-dropdown>
                                    <a-button type="link" icon="ellipsis">
                                      {{ $t('recipe.more') }}</a-button>
                                      <template #overlay><a-menu >
                                        <a-menu-item key="records" @click="showExecutions(record)">
                                          <AppIcon name="history">
                                          </AppIcon>
                                          {{ $t('recipe.records') }}</a-menu-item>
                                          <a-menu-item key="versions" @click="showVersions(record)">
                                            <AppIcon name="branches">
                                            </AppIcon>
                                            {{ $t('recipe.versions') }}</a-menu-item>
                                            <a-menu-item key="export" @click="exportRecipe(record)">
                                              <AppIcon name="export">
                                              </AppIcon>
                                              {{ $t('recipe.export') }}</a-menu-item>
                                              <template v-if="record.requireApproval">
                                                <a-menu-item key="approvals" @click="showApprovals(record)">
                                                  <AppIcon name="audit">
                                                  </AppIcon>
                                                  {{ $t('recipe.approvals') }}</a-menu-item>
                                                </template>
                                                <a-menu-item key="schedules" @click="showSchedules(record)">
                                                  <AppIcon name="clock-circle">
                                                  </AppIcon>
                                                  {{ $t('recipe.schedules') }}</a-menu-item>
                                                  <a-menu-divider>
                                                  </a-menu-divider>
                                                  <a-menu-item key="delete" @click="confirmRemove(record)">
                                                    <AppIcon name="delete">
                                                    </AppIcon>
                                                    <span class="danger-text">
                                                      {{ $t('recipe.delete') }}</span>
                                                    </a-menu-item>
                                                  </a-menu></template>
                                                </a-dropdown>
                                              </span>
                                                      </template>
                  </template>
                    
                      
                        
                                          </a-table>
                                        </a-card>
                                        <a-modal class="recipe-editor-modal" :open="editorVisible" :width="1080" :confirm-loading="saving" :ok-text="editing?$t('recipe.save'):$t('recipe.create')" @ok="saveRecipe" @cancel="closeEditor">
                                          <template #title><span class="modal-title" >
                                            <AppIcon :name="editing?'edit':'plus-circle'">
                                            </AppIcon>
                                            {{ editing?$t('recipe.editTitle'):$t('recipe.createTitle') }}
                                          </span></template>
                                          <a-form class="recipe-editor-form" layout="vertical">
                                            <div class="form-section">
                                              <div class="form-section-title">
                                                <span class="section-index">
                                                  01</span>
                                                  {{ $t('recipe.sectionBasic') }}</div>
                                                  <a-row :gutter="20">
                                                    <a-col :span="8">
                                                      <a-form-item :label="$t('recipe.name')" required="">
                                                        <a-input :disabled="saving" :placeholder="$t('recipe.namePlaceholder')" v-model:value="draft.name">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col :span="8">
                                                      <a-form-item :label="$t('recipe.recipeNo')">
                                                        <a-input :disabled="saving" :placeholder="$t('recipe.recipeNoPlaceholder')" v-model:value="draft.recipeNo">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col :span="8">
                                                      <a-form-item :label="$t('recipe.version')" required="">
                                                        <a-input :disabled="saving" :placeholder="$t('recipe.versionPlaceholder')" v-model:value="draft.version">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col class="section-tail" :span="24">
                                                      <a-form-item :label="$t('recipe.description')">
                                                        <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="draft.description">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                  </a-row>
                                                </div>
                                                <div class="form-section">
                                                  <div class="form-section-title">
                                                    <span class="section-index">
                                                      02</span>
                                                      {{ $t('recipe.sectionExecute') }}</div>
                                                      <a-row class="section-tail" :gutter="20">
                                                        <a-col :span="12">
                                                          <a-form-item :label="$t('recipe.batchNo')">
                                                            <a-input :disabled="saving" :placeholder="$t('recipe.batchNoPlaceholder')" v-model:value="draft.batchNo">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                        <a-col :span="12">
                                                          <a-form-item :label="$t('recipe.stopOnError')">
                                                            <div class="switch-field">
                                                              <a-switch :disabled="saving" v-model:checked="draft.stopOnError">
                                                              </a-switch>
                                                              <span class="switch-label">
                                                                {{ draft.stopOnError?$t('recipe.stopOnErrorOn'):$t('recipe.stopOnErrorOff') }}
                                                              </span>
                                                            </div>
                                                          </a-form-item>
                                                        </a-col>
                                                      </a-row>
                                                    </div>
                                                    <div class="form-section">
                                                      <div class="form-section-title">
                                                        <span class="section-index">
                                                          03</span>
                                                          {{ $t('recipe.sectionApproval') }}</div>
                                                          <a-form-item class="section-tail">
                                                            <div class="switch-field">
                                                              <a-switch :disabled="saving||editing" v-model:checked="draft.requireApproval">
                                                              </a-switch>
                                                              <span class="switch-label">
                                                                {{ $t('recipe.requireApprovalHint') }}</span>
                                                              </div>
                                                            </a-form-item>
                                                          </div>
                                                          <div class="form-section form-section-parameters">
                                                            <div class="form-section-title">
                                                              <span class="section-index">
                                                                04</span>
                                                                {{ $t('recipe.parameters') }}
                                                                <span class="parameter-count">
                                                                  {{ draft.items.length }}</span>
                                                                </div>
                                                                <div class="parameter-toolbar">
                                                                  <span class="parameter-toolbar-hint">
                                                                    {{ $t('recipe.parameterHint') }}</span>
                                                                    <a-button class="add-parameter-button" type="primary" icon="plus" :disabled="saving" @click="openPointPicker">
                                                                      {{ $t('recipe.addParameter') }}</a-button>
                                                                    </div>
                                                                    <a-table row-key="_key" size="middle" :columns="parameterColumns" :data-source="draft.items" :pagination="false" :locale="{emptyText:$t('recipe.emptyParameters')}" bordered="" :scroll="{x:1530}">
                                                                      <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;parameterName&quot;) || column.key === &quot;parameterName&quot; || column.dataIndex === &quot;parameterName&quot; || column.slotName === &quot;parameterName&quot;">
                                                                        <a-input :disabled="saving" :placeholder="$t('recipe.parameterName')" v-model:value="record.parameterName">
                                                                        </a-input>
                                                                                </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;deviceName&quot;) || column.key === &quot;deviceName&quot; || column.dataIndex === &quot;deviceName&quot; || column.slotName === &quot;deviceName&quot;">
                                                                        <span>
                                                                          {{ record.deviceName||record.deviceKey }}</span>
                                                                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;dataName&quot;) || column.key === &quot;dataName&quot; || column.dataIndex === &quot;dataName&quot; || column.slotName === &quot;dataName&quot;">
                                                                          <span>
                                                                            {{ record.dataName||record.pointKey }}</span>
                                                                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;setpoint&quot;) || column.key === &quot;setpoint&quot; || column.dataIndex === &quot;setpoint&quot; || column.slotName === &quot;setpoint&quot;">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.setpoint')" v-model:value="record.value">
                                                                            </a-input>
                                                                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;unit&quot;) || column.key === &quot;unit&quot; || column.dataIndex === &quot;unit&quot; || column.slotName === &quot;unit&quot;">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.unit')" v-model:value="record.unit">
                                                                            </a-input>
                                                                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;minimumValue&quot;) || column.key === &quot;minimumValue&quot; || column.dataIndex === &quot;minimumValue&quot; || column.slotName === &quot;minimumValue&quot;">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="record.minimumValue">
                                                                            </a-input>
                                                                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;maximumValue&quot;) || column.key === &quot;maximumValue&quot; || column.dataIndex === &quot;maximumValue&quot; || column.slotName === &quot;maximumValue&quot;">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="record.maximumValue">
                                                                            </a-input>
                                                                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;verify&quot;) || column.key === &quot;verify&quot; || column.dataIndex === &quot;verify&quot; || column.slotName === &quot;verify&quot;">
                                                                            <a-switch :disabled="saving" size="small" v-model:checked="record.verify">
                                                                            </a-switch>
                                                                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;feedbackPointKey&quot;) || column.key === &quot;feedbackPointKey&quot; || column.dataIndex === &quot;feedbackPointKey&quot; || column.slotName === &quot;feedbackPointKey&quot;">
                                                                            <div class="feedback-cell">
                                                                              <a-button type="link" size="small" icon="plus" :disabled="saving" @click="pickFeedbackPoint(record)">
                                                                                {{ record.feedbackPointKey?record.feedbackName||record.feedbackPointKey:$t('recipe.pickFeedbackPoint') }}
                                                                              </a-button>
                                                                              <template v-if="record.feedbackPointKey">
                                                                                <AppIcon class="feedback-clear" name="close-circle" :title="$t('recipe.clearFeedback')" @click="clearFeedbackPoint(record)">
                                                                                </AppIcon>
                                                                              </template>
                                                                            </div>
                                                                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;tolerance&quot;) || column.key === &quot;tolerance&quot; || column.dataIndex === &quot;tolerance&quot; || column.slotName === &quot;tolerance&quot;">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="record.tolerance">
                                                                            </a-input>
                                                                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;verifyDelayMs&quot;) || column.key === &quot;verifyDelayMs&quot; || column.dataIndex === &quot;verifyDelayMs&quot; || column.slotName === &quot;verifyDelayMs&quot;">
                                                                            <a-input-number class="u-width-100pct" :min="0" :max="5000" :precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="record.verifyDelayMs">
                                                                            </a-input-number>
                                                                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;timeoutMs&quot;) || column.key === &quot;timeoutMs&quot; || column.dataIndex === &quot;timeoutMs&quot; || column.slotName === &quot;timeoutMs&quot;">
                                                                            <a-input-number class="u-width-100pct" :min="0" :max="30000" :precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="record.timeoutMs">
                                                                            </a-input-number>
                                                                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;retryCount&quot;) || column.key === &quot;retryCount&quot; || column.dataIndex === &quot;retryCount&quot; || column.slotName === &quot;retryCount&quot;">
                                                                            <a-input-number class="u-width-100pct" :min="0" :max="5" :precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="record.retryCount">
                                                                            </a-input-number>
                                                                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;parameterActions&quot;) || column.key === &quot;parameterActions&quot; || column.dataIndex === &quot;parameterActions&quot; || column.slotName === &quot;parameterActions&quot;">
                                                                            <a-popconfirm :title="$t('recipe.confirmRemoveParameter')" @confirm="removeParameter(record)">
                                                                              <a-button class="danger-link" type="link" icon="delete">
                                                                                {{ $t('recipe.remove') }}</a-button>
                                                                              </a-popconfirm>
                                                                                      </template>
                                                                      </template>
                                                                      
                                                                        
                                                                          
                                                                          
                                                                          
                                                                          
                                                                          
                                                                          
                                                                          
                                                                          
                                                                          
                                                                          
                                                                          
                                                                          </a-table>
                                                                          <div class="recipe-note">
                                                                            <AppIcon name="info-circle">
                                                                            </AppIcon>
                                                                            {{ $t('recipe.note') }}</div>
                                                                          </div>
                                                                        </a-form>
                                                                      </a-modal>
                                                                      <a-modal :title="$t('recipe.records')" :footer="null" width="900px" v-model:open="executionVisible">
                                                                        <a-table size="small" row-key="uuid" :columns="executionColumns" :data-source="executions" :loading="executionLoading" :pagination="{pageSize:8}">
                                                                          <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;executionStatus&quot;) || column.key === &quot;executionStatus&quot; || column.dataIndex === &quot;executionStatus&quot; || column.slotName === &quot;executionStatus&quot;">
                                                                            <a-tag :color="3===text?'green':2===text?'red':'blue'">
                                                                              {{ executionStatus(text) }}</a-tag>
                                                                                      </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;executionBatchNo&quot;) || column.key === &quot;executionBatchNo&quot; || column.dataIndex === &quot;executionBatchNo&quot; || column.slotName === &quot;executionBatchNo&quot;">
                                                                              <span>
                                                                                {{ text||'-' }}</span>
                                                                                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;startedAt&quot;) || column.key === &quot;startedAt&quot; || column.dataIndex === &quot;startedAt&quot; || column.slotName === &quot;startedAt&quot;">
                                                                                {{ formatDate(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;finishedAt&quot;) || column.key === &quot;finishedAt&quot; || column.dataIndex === &quot;finishedAt&quot; || column.slotName === &quot;finishedAt&quot;">
                                                                                  {{ formatDate(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;executionActions&quot;) || column.key === &quot;executionActions&quot; || column.dataIndex === &quot;executionActions&quot; || column.slotName === &quot;executionActions&quot;">
                                                                                    <a-button type="link" icon="eye" @click="showExecutionDetail(record)">
                                                                                      {{ $t('recipe.executionDetail') }}</a-button>
                                                                                              </template>
                                                                          </template>
                                                                            
                                                                              
                                                                                
                                                                                  
                                                                                  </a-table>
                                                                                </a-modal>
                                                                                <a-modal :title="$t('recipe.versions')" :footer="null" width="720px" v-model:open="versionVisible">
                                                                                  <a-table size="small" row-key="uuid" :columns="versionColumns" :data-source="versions" :loading="versionLoading" :pagination="false" :locale="{emptyText:$t('recipe.noVersions')}">
                                                                                    <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;versionPublishedAt&quot;) || column.key === &quot;versionPublishedAt&quot; || column.dataIndex === &quot;versionPublishedAt&quot; || column.slotName === &quot;versionPublishedAt&quot;">
                                                                                      {{ formatDate(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;versionPublisher&quot;) || column.key === &quot;versionPublisher&quot; || column.dataIndex === &quot;versionPublisher&quot; || column.slotName === &quot;versionPublisher&quot;">
                                                                                        <span :title="text&amp;&amp;record.publishedBy?record.publishedBy:''">
                                                                                          {{ text||record.publishedBy||'-' }}</span>
                                                                                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;versionActions&quot;) || column.key === &quot;versionActions&quot; || column.dataIndex === &quot;versionActions&quot; || column.slotName === &quot;versionActions&quot;">
                                                                                          <a-popconfirm :title="$t('recipe.confirmRollback')" @confirm="rollback(record)">
                                                                                            <a-button type="link" icon="rollback">
                                                                                              {{ $t('recipe.rollback') }}</a-button>
                                                                                            </a-popconfirm>
                                                                                                    </template>
                                                                                    </template>
                                                                                      
                                                                                        
                                                                                        </a-table>
                                                                                      </a-modal>
                                                                                      <a-modal :title="$t('recipe.executionDetail')" :footer="null" width="900px" v-model:open="detailVisible">
                                                                                        <a-table size="small" row-key="index" :columns="detailColumns" :data-source="details" :loading="detailLoading" :pagination="false" bordered="">
                                                                                          <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;detailDevice&quot;) || column.key === &quot;detailDevice&quot; || column.dataIndex === &quot;detailDevice&quot; || column.slotName === &quot;detailDevice&quot;">
                                                                                            <span>
                                                                                              {{ record.deviceName||record.deviceKey }}</span>
                                                                                                      </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;detailPoint&quot;) || column.key === &quot;detailPoint&quot; || column.dataIndex === &quot;detailPoint&quot; || column.slotName === &quot;detailPoint&quot;">
                                                                                              <span>
                                                                                                {{ record.dataName||record.pointKey }}</span>
                                                                                                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;verifiedRender&quot;) || column.key === &quot;verifiedRender&quot; || column.dataIndex === &quot;verifiedRender&quot; || column.slotName === &quot;verifiedRender&quot;">
                                                                                                {{ recipeVerifyLabel(record) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;itemSuccessRender&quot;) || column.key === &quot;itemSuccessRender&quot; || column.dataIndex === &quot;itemSuccessRender&quot; || column.slotName === &quot;itemSuccessRender&quot;">
                                                                                                  <a-tag :color="text?'green':'red'">
                                                                                                    {{ text?$t('recipe.success'):$t('recipe.failed') }}</a-tag>
                                                                                                            </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;attemptsRender&quot;) || column.key === &quot;attemptsRender&quot; || column.dataIndex === &quot;attemptsRender&quot; || column.slotName === &quot;attemptsRender&quot;">
                                                                                                    {{ text>1?text:'-' }}          </template>
                                                                                          </template>
                                                                                            
                                                                                              
                                                                                                
                                                                                                  
                                                                                                  </a-table>
                                                                                                </a-modal>
                                                                                                <a-modal :title="$t('recipe.download')" :ok-text="$t('recipe.download')" :cancel-text="$t('recipe.close')" v-model:open="batchVisible" @ok="confirmDownload">
                                                                                                  <a-form layout="vertical">
                                                                                                    <a-form-item :label="$t('recipe.batchNo')">
                                                                                                      <a-input :placeholder="$t('recipe.batchNoPlaceholder')" v-model:value="downloadBatchNo">
                                                                                                      </a-input>
                                                                                                    </a-form-item>
                                                                                                  </a-form>
                                                                                                </a-modal>
                                                                                                <a-modal :title="$t('recipe.approvals')" :footer="null" width="820px" v-model:open="approvalVisible">
                                                                                                  <a-table size="small" row-key="uuid" :columns="approvalColumns" :data-source="approvals" :loading="approvalLoading" :pagination="false" :locale="{emptyText:$t('recipe.noApprovals')}" bordered="">
                                                                                                    <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;approvalVersion&quot;) || column.key === &quot;approvalVersion&quot; || column.dataIndex === &quot;approvalVersion&quot; || column.slotName === &quot;approvalVersion&quot;">
                                                                                                      {{ record.version||record.versionUuid }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;decisionRender&quot;) || column.key === &quot;decisionRender&quot; || column.dataIndex === &quot;decisionRender&quot; || column.slotName === &quot;decisionRender&quot;">
                                                                                                        <a-tag :color="2===text?'green':1===text?'orange':'red'">
                                                                                                          {{ 2===text?$t('recipe.approveYes'):1===text?$t('recipe.approvePending'):$t('recipe.approveNo') }}
                                                                                                        </a-tag>
                                                                                                                </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;approvalApprover&quot;) || column.key === &quot;approvalApprover&quot; || column.dataIndex === &quot;approvalApprover&quot; || column.slotName === &quot;approvalApprover&quot;">
                                                                                                        <span :title="text&amp;&amp;record.approvedBy?record.approvedBy:''">
                                                                                                          {{ text||record.approvedBy||'-' }}</span>
                                                                                                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;decidedAtRender&quot;) || column.key === &quot;decidedAtRender&quot; || column.dataIndex === &quot;decidedAtRender&quot; || column.slotName === &quot;decidedAtRender&quot;">
                                                                                                          {{ formatDate(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;approvalActions&quot;) || column.key === &quot;approvalActions&quot; || column.dataIndex === &quot;approvalActions&quot; || column.slotName === &quot;approvalActions&quot;">
                                                                                                            <template v-if="record.pending||1===record.decision">
                                                                                                              <a-popconfirm :title="$t('recipe.confirmApprove')" @confirm="decideApproval(record,2)">
                                                                                                                <a-button type="link">
                                                                                                                  {{ $t('recipe.approveYes') }}</a-button>
                                                                                                                </a-popconfirm>
                                                                                                                <a-popconfirm :title="$t('recipe.confirmReject')" @confirm="decideApproval(record,3)">
                                                                                                                  <a-button class="danger-link" type="link">
                                                                                                                    {{ $t('recipe.approveNo') }}</a-button>
                                                                                                                  </a-popconfirm>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                  <span>
                                                                                                                    -</span>
                                                                                                                  </template>
                                                                                                                          </template>
                                                                                                    </template>
                                                                                                      
                                                                                                      
                                                                                                        
                                                                                                          
                                                                                                              </a-table>
                                                                                                              <div class="recipe-note">
                                                                                                                {{ $t('recipe.approvalNote') }}</div>
                                                                                                              </a-modal>
                                                                                                              <a-modal :title="$t('recipe.schedules')" :footer="null" width="860px" v-model:open="scheduleVisible">
                                                                                                                <div class="parameter-toolbar">
                                                                                                                  <strong>
                                                                                                                    {{ $t('recipe.schedules') }}</strong>
                                                                                                                    <a-button type="primary" icon="plus" @click="openScheduleCreate">
                                                                                                                      {{ $t('recipe.addSchedule') }}</a-button>
                                                                                                                    </div>
                                                                                                                    <a-table size="small" row-key="uuid" :columns="scheduleColumns" :data-source="schedules" :loading="scheduleLoading" :pagination="false" :locale="{emptyText:$t('recipe.noSchedules')}" bordered="">
                                                                                                                      <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;enabledRender&quot;) || column.key === &quot;enabledRender&quot; || column.dataIndex === &quot;enabledRender&quot; || column.slotName === &quot;enabledRender&quot;">
                                                                                                                        <a-switch :checked="!!text" @change="(event) => { return toggleSchedule(record,event); }">
                                                                                                                        </a-switch>
                                                                                                                                </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;lastRunRender&quot;) || column.key === &quot;lastRunRender&quot; || column.dataIndex === &quot;lastRunRender&quot; || column.slotName === &quot;lastRunRender&quot;">
                                                                                                                        {{ formatDate(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;scheduleActions&quot;) || column.key === &quot;scheduleActions&quot; || column.dataIndex === &quot;scheduleActions&quot; || column.slotName === &quot;scheduleActions&quot;">
                                                                                                                          <a-popconfirm :title="$t('recipe.confirmDeleteSchedule')" @confirm="removeSchedule(record)">
                                                                                                                            <a-button class="danger-link" type="link" icon="delete">
                                                                                                                              {{ $t('recipe.delete') }}</a-button>
                                                                                                                            </a-popconfirm>
                                                                                                                                    </template>
                                                                                                                      </template>
                                                                                                                      
                                                                                                                        
                                                                                                                        </a-table>
                                                                                                                      </a-modal>
                                                                                                                      <a-modal :title="$t('recipe.addSchedule')" :confirm-loading="scheduleSaving" v-model:open="scheduleEditorVisible" @ok="saveSchedule">
                                                                                                                        <a-form class="recipe-editor-form" layout="vertical">
                                                                                                                          <a-form-item :label="$t('recipe.scheduleName')" required="">
                                                                                                                            <a-input v-model:value="scheduleDraft.name">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                          <CronEditor v-model:cron-expression="scheduleDraft.cronExpression">
                                                                                                                          </CronEditor>
                                                                                                                          <a-form-item :label="$t('recipe.batchNo')">
                                                                                                                            <a-input :placeholder="$t('recipe.optional')" v-model:value="scheduleDraft.batchNo">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-form>
                                                                                                                      </a-modal>
                                                                                                                      <a-modal :title="$t('recipe.verifyChain')" :footer="null" width="720px" v-model:open="chainVisible">
                                                                                                                        <a-descriptions :column="1" bordered="" size="small">
                                                                                                                          <a-descriptions-item :label="$t('recipe.chainTotal')">
                                                                                                                            {{ chainReport.total }}</a-descriptions-item>
                                                                                                                            <a-descriptions-item :label="$t('recipe.chainValid')">
                                                                                                                              {{ chainReport.valid }}</a-descriptions-item>
                                                                                                                              <a-descriptions-item :label="$t('recipe.chainIssues')">
                                                                                                                                {{ chainReport.issues?chainReport.issues.length:0 }}</a-descriptions-item>
                                                                                                                              </a-descriptions>
                                                                                                                              <template v-if="chainReport.issues&amp;&amp;chainReport.issues.length">
                                                                                                                                <a-table class="u-margin-top-12px" size="small" row-key="executionUuid" :columns="chainColumns" :data-source="chainReport.issues" :pagination="false">
                                                                                                                                </a-table>
                                                                                                                              </template>
                                                                                                                            </a-modal>
                                                                                                                            <device-data-model ref="__ref_deviceDataModel" @onSelectDataModel="onPointSelected">
                                                                                                                            </device-data-model>
                                                                                                                          </div>

</template>

<script setup lang="ts">
import { useDeviceDataRecipeLogic } from "@/features/device/recipes/DataRecipeLogic";
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import CronEditor from "@/components/device/CronEditor.vue";
import { toPair } from "@/utils/common/collection";
import { toArray } from "@/utils/common/collection";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import * as recipemodelMod from "@/features/device/recipes/RecipeModel";
import * as recipelifecycleMod from "@/features/device/recipes/RecipeLifecycle";
import * as recipeapprovalsMod from "@/features/device/recipes/RecipeApprovals";
import * as recipeschedulesMod from "@/features/device/recipes/RecipeSchedules";
import type { DynamicValue } from "@/types/dynamic";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
import * as dateUtils from "@/utils/date";
defineOptions({ name: "DataRecipeManager" });
const __emitDecl = defineEmits(["input"]);
const {__getPath, deviceDataModel, __route, __router, __t, __te, __locale, __vuex, __form_ref_form, form, __ref_excelInput, __ref_deviceDataModel, loading, saving, recipes, editorVisible, editing, editingUuid, draft, feedbackTarget, executionVisible, executionLoading, executions, currentExecutionRecipe, versionVisible, versionLoading, versions, currentVersionRecipe, detailVisible, detailLoading, details, batchVisible, downloadBatchNo, currentDownloadRecipe, approvalVisible, approvalLoading, approvals, currentApprovalRecipe, scheduleVisible, scheduleLoading, schedules, currentScheduleRecipe, scheduleEditorVisible, scheduleSaving, scheduleDraft, chainVisible, chainReport, recipeColumns, parameterColumns, executionColumns, versionColumns, detailColumns, approvalColumns, scheduleColumns, chainColumns, loadRecipes, normalizeRecipe, normalizeItem, openCreate, openEdit, closeEditor, openPointPicker, pickFeedbackPoint, clearFeedbackPoint, onPointSelected, removeParameter, validateDraft, ensureSuccess, saveRecipe, publish, download, confirmDownload, showExecutions, showExecutionDetail, showVersions, rollback, saveBlob, downloadTemplate, openImport, onImportFile, exportRecipe, showChainReport, showApprovals, decideApproval, showSchedules, refreshSchedules, openScheduleCreate, saveSchedule, toggleSchedule, removeSchedule, recipeVerifyLabel, statusText, statusColor, executionStatus, formatDate, confirmRemove, remove, refsList, refs, __i18nProxy, state} = useDeviceDataRecipeLogic(__emitDecl);
defineExpose(state);
</script>
<style src="@/styles/views/device/DataRecipe.css"></style>
