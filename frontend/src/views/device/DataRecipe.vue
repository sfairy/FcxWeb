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
                  <template #status="slotScope">
                    <a-tag :color="statusColor(slotScope)">
                      {{ statusText(slotScope) }}</a-tag>
                    </template>
                    <template #parameterCount="slotScope, slotData">
                      {{ slotData.draft.items.length }}</template>
                      <template #updatedAt="slotScope">
                        {{ formatDate(slotScope) }}</template>
                        <template #recipeActions="slotScope, slotData">
                          <span class="recipe-actions">
                            <a-button type="link" icon="edit" @click="openEdit(slotData)">
                              {{ $t('recipe.edit') }}</a-button>
                              <template v-if="0===slotData.status">
                                <a-button type="link" icon="upload" @click="publish(slotData)">
                                  {{ $t('recipe.publish') }}</a-button>
                                </template>
                                <a-button type="link" icon="download" @click="download(slotData)">
                                  {{ $t('recipe.download') }}</a-button>
                                  <a-dropdown>
                                    <a-button type="link" icon="ellipsis">
                                      {{ $t('recipe.more') }}</a-button>
                                      <template #overlay><a-menu >
                                        <a-menu-item key="records" @click="showExecutions(slotData)">
                                          <AppIcon name="history">
                                          </AppIcon>
                                          {{ $t('recipe.records') }}</a-menu-item>
                                          <a-menu-item key="versions" @click="showVersions(slotData)">
                                            <AppIcon name="branches">
                                            </AppIcon>
                                            {{ $t('recipe.versions') }}</a-menu-item>
                                            <a-menu-item key="export" @click="exportRecipe(slotData)">
                                              <AppIcon name="export">
                                              </AppIcon>
                                              {{ $t('recipe.export') }}</a-menu-item>
                                              <template v-if="slotData.requireApproval">
                                                <a-menu-item key="approvals" @click="showApprovals(slotData)">
                                                  <AppIcon name="audit">
                                                  </AppIcon>
                                                  {{ $t('recipe.approvals') }}</a-menu-item>
                                                </template>
                                                <a-menu-item key="schedules" @click="showSchedules(slotData)">
                                                  <AppIcon name="clock-circle">
                                                  </AppIcon>
                                                  {{ $t('recipe.schedules') }}</a-menu-item>
                                                  <a-menu-divider>
                                                  </a-menu-divider>
                                                  <a-menu-item key="delete" @click="confirmRemove(slotData)">
                                                    <AppIcon name="delete">
                                                    </AppIcon>
                                                    <span class="danger-text">
                                                      {{ $t('recipe.delete') }}</span>
                                                    </a-menu-item>
                                                  </a-menu></template>
                                                </a-dropdown>
                                              </span>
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
                                                                      <template #parameterName="slotScope, slotData">
                                                                        <a-input :disabled="saving" :placeholder="$t('recipe.parameterName')" v-model:value="slotData.parameterName">
                                                                        </a-input>
                                                                      </template>
                                                                      <template #deviceName="slotScope, slotData">
                                                                        <span>
                                                                          {{ slotData.deviceName||slotData.deviceKey }}</span>
                                                                        </template>
                                                                        <template #dataName="slotScope, slotData">
                                                                          <span>
                                                                            {{ slotData.dataName||slotData.pointKey }}</span>
                                                                          </template>
                                                                          <template #setpoint="slotScope, slotData">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.setpoint')" v-model:value="slotData.value">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #unit="slotScope, slotData">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.unit')" v-model:value="slotData.unit">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #minimumValue="slotScope, slotData">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="slotData.minimumValue">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #maximumValue="slotScope, slotData">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="slotData.maximumValue">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #verify="slotScope, slotData">
                                                                            <a-switch :disabled="saving" size="small" v-model:checked="slotData.verify">
                                                                            </a-switch>
                                                                          </template>
                                                                          <template #feedbackPointKey="slotScope, slotData">
                                                                            <div class="feedback-cell">
                                                                              <a-button type="link" size="small" icon="plus" :disabled="saving" @click="pickFeedbackPoint(slotData)">
                                                                                {{ slotData.feedbackPointKey?slotData.feedbackName||slotData.feedbackPointKey:$t('recipe.pickFeedbackPoint') }}
                                                                              </a-button>
                                                                              <template v-if="slotData.feedbackPointKey">
                                                                                <AppIcon class="feedback-clear" name="close-circle" :title="$t('recipe.clearFeedback')" @click="clearFeedbackPoint(slotData)">
                                                                                </AppIcon>
                                                                              </template>
                                                                            </div>
                                                                          </template>
                                                                          <template #tolerance="slotScope, slotData">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="slotData.tolerance">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #verifyDelayMs="slotScope, slotData">
                                                                            <a-input-number class="u-width-100pct" :min="0" :max="5000" :precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="slotData.verifyDelayMs">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #timeoutMs="slotScope, slotData">
                                                                            <a-input-number class="u-width-100pct" :min="0" :max="30000" :precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="slotData.timeoutMs">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #retryCount="slotScope, slotData">
                                                                            <a-input-number class="u-width-100pct" :min="0" :max="5" :precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="slotData.retryCount">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #parameterActions="slotScope, slotData">
                                                                            <a-popconfirm :title="$t('recipe.confirmRemoveParameter')" @confirm="removeParameter(slotData)">
                                                                              <a-button class="danger-link" type="link" icon="delete">
                                                                                {{ $t('recipe.remove') }}</a-button>
                                                                              </a-popconfirm>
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
                                                                          <template #executionStatus="slotScope">
                                                                            <a-tag :color="3===slotScope?'green':2===slotScope?'red':'blue'">
                                                                              {{ executionStatus(slotScope) }}</a-tag>
                                                                            </template>
                                                                            <template #executionBatchNo="slotScope">
                                                                              <span>
                                                                                {{ slotScope||'-' }}</span>
                                                                              </template>
                                                                              <template #startedAt="slotScope">
                                                                                {{ formatDate(slotScope) }}</template>
                                                                                <template #finishedAt="slotScope">
                                                                                  {{ formatDate(slotScope) }}</template>
                                                                                  <template #executionActions="slotScope, slotData">
                                                                                    <a-button type="link" icon="eye" @click="showExecutionDetail(slotData)">
                                                                                      {{ $t('recipe.executionDetail') }}</a-button>
                                                                                    </template>
                                                                                  </a-table>
                                                                                </a-modal>
                                                                                <a-modal :title="$t('recipe.versions')" :footer="null" width="720px" v-model:open="versionVisible">
                                                                                  <a-table size="small" row-key="uuid" :columns="versionColumns" :data-source="versions" :loading="versionLoading" :pagination="false" :locale="{emptyText:$t('recipe.noVersions')}">
                                                                                    <template #versionPublishedAt="slotScope">
                                                                                      {{ formatDate(slotScope) }}</template>
                                                                                      <template #versionPublisher="slotScope, slotData">
                                                                                        <span :title="slotScope&amp;&amp;slotData.publishedBy?slotData.publishedBy:''">
                                                                                          {{ slotScope||slotData.publishedBy||'-' }}</span>
                                                                                        </template>
                                                                                        <template #versionActions="slotScope, slotData">
                                                                                          <a-popconfirm :title="$t('recipe.confirmRollback')" @confirm="rollback(slotData)">
                                                                                            <a-button type="link" icon="rollback">
                                                                                              {{ $t('recipe.rollback') }}</a-button>
                                                                                            </a-popconfirm>
                                                                                          </template>
                                                                                        </a-table>
                                                                                      </a-modal>
                                                                                      <a-modal :title="$t('recipe.executionDetail')" :footer="null" width="900px" v-model:open="detailVisible">
                                                                                        <a-table size="small" row-key="index" :columns="detailColumns" :data-source="details" :loading="detailLoading" :pagination="false" bordered="">
                                                                                          <template #detailDevice="slotScope, slotData">
                                                                                            <span>
                                                                                              {{ slotData.deviceName||slotData.deviceKey }}</span>
                                                                                            </template>
                                                                                            <template #detailPoint="slotScope, slotData">
                                                                                              <span>
                                                                                                {{ slotData.dataName||slotData.pointKey }}</span>
                                                                                              </template>
                                                                                              <template #verifiedRender="slotScope, slotData">
                                                                                                {{ recipeVerifyLabel(slotData) }}</template>
                                                                                                <template #itemSuccessRender="slotScope">
                                                                                                  <a-tag :color="slotScope?'green':'red'">
                                                                                                    {{ slotScope?$t('recipe.success'):$t('recipe.failed') }}</a-tag>
                                                                                                  </template>
                                                                                                  <template #attemptsRender="slotScope">
                                                                                                    {{ slotScope>1?slotScope:'-' }}</template>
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
                                                                                                    <template #approvalVersion="slotScope, slotData">
                                                                                                      {{ slotData.version||slotData.versionUuid }}</template>
                                                                                                      <template #decisionRender="slotScope">
                                                                                                        <a-tag :color="2===slotScope?'green':1===slotScope?'orange':'red'">
                                                                                                          {{ 2===slotScope?$t('recipe.approveYes'):1===slotScope?$t('recipe.approvePending'):$t('recipe.approveNo') }}
                                                                                                        </a-tag>
                                                                                                      </template>
                                                                                                      <template #approvalApprover="slotScope, slotData">
                                                                                                        <span :title="slotScope&amp;&amp;slotData.approvedBy?slotData.approvedBy:''">
                                                                                                          {{ slotScope||slotData.approvedBy||'-' }}</span>
                                                                                                        </template>
                                                                                                        <template #decidedAtRender="slotScope">
                                                                                                          {{ formatDate(slotScope) }}</template>
                                                                                                          <template #approvalActions="slotScope, slotData">
                                                                                                            <template v-if="slotData.pending||1===slotData.decision">
                                                                                                              <a-popconfirm :title="$t('recipe.confirmApprove')" @confirm="decideApproval(slotData,2)">
                                                                                                                <a-button type="link">
                                                                                                                  {{ $t('recipe.approveYes') }}</a-button>
                                                                                                                </a-popconfirm>
                                                                                                                <a-popconfirm :title="$t('recipe.confirmReject')" @confirm="decideApproval(slotData,3)">
                                                                                                                  <a-button class="danger-link" type="link">
                                                                                                                    {{ $t('recipe.approveNo') }}</a-button>
                                                                                                                  </a-popconfirm>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                  <span>
                                                                                                                    -</span>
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
                                                                                                                      <template #enabledRender="slotScope, slotData">
                                                                                                                        <a-switch :checked="!!slotScope" @change="(event) => { return toggleSchedule(slotData,event); }">
                                                                                                                        </a-switch>
                                                                                                                      </template>
                                                                                                                      <template #lastRunRender="slotScope">
                                                                                                                        {{ formatDate(slotScope) }}</template>
                                                                                                                        <template #scheduleActions="slotScope, slotData">
                                                                                                                          <a-popconfirm :title="$t('recipe.confirmDeleteSchedule')" @confirm="removeSchedule(slotData)">
                                                                                                                            <a-button class="danger-link" type="link" icon="delete">
                                                                                                                              {{ $t('recipe.delete') }}</a-button>
                                                                                                                            </a-popconfirm>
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
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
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
const {__getPath, deviceDataModel, __route, __router, __t, __te, __locale, __vuex, __form_ref_form, form, __ref_excelInput, __ref_deviceDataModel, loading, saving, recipes, editorVisible, editing, editingUuid, draft, feedbackTarget, executionVisible, executionLoading, executions, currentExecutionRecipe, versionVisible, versionLoading, versions, currentVersionRecipe, detailVisible, detailLoading, details, batchVisible, downloadBatchNo, currentDownloadRecipe, approvalVisible, approvalLoading, approvals, currentApprovalRecipe, scheduleVisible, scheduleLoading, schedules, currentScheduleRecipe, scheduleEditorVisible, scheduleSaving, scheduleDraft, chainVisible, chainReport, recipeColumns, parameterColumns, executionColumns, versionColumns, detailColumns, approvalColumns, scheduleColumns, chainColumns, loadRecipes, normalizeRecipe, normalizeItem, openCreate, openEdit, closeEditor, openPointPicker, pickFeedbackPoint, clearFeedbackPoint, onPointSelected, removeParameter, validateDraft, ensureSuccess, saveRecipe, publish, download, confirmDownload, showExecutions, showExecutionDetail, showVersions, rollback, saveBlob, downloadTemplate, openImport, onImportFile, exportRecipe, showChainReport, showApprovals, decideApproval, showSchedules, refreshSchedules, openScheduleCreate, saveSchedule, toggleSchedule, removeSchedule, recipeVerifyLabel, statusText, statusColor, executionStatus, formatDate, confirmRemove, remove, __refsList, __refs, __i18nProxy, __state} = useDeviceDataRecipeLogic(__emitDecl);
defineExpose(__state);
</script>
<style src="@/styles/views/device/DataRecipe.css"></style>
