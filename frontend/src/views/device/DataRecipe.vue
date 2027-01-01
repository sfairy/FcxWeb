<template>

<div class="recipe-page">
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
                <input style="display: none" type="file" accept=".xlsx" ref="__ref_excelInput" @change="onImportFile"/>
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
                                                                            <a-input-number style="width: 100%" :min="0" :max="5000" :precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="slotData.verifyDelayMs">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #timeoutMs="slotScope, slotData">
                                                                            <a-input-number style="width: 100%" :min="0" :max="30000" :precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="slotData.timeoutMs">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #retryCount="slotScope, slotData">
                                                                            <a-input-number style="width: 100%" :min="0" :max="5" :precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model:value="slotData.retryCount">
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
                                                                                                                                <a-table style="margin-top: 12px" size="small" row-key="executionUuid" :columns="chainColumns" :data-source="chainReport.issues" :pagination="false">
                                                                                                                                </a-table>
                                                                                                                              </template>
                                                                                                                            </a-modal>
                                                                                                                            <device-data-model ref="__ref_deviceDataModel" @onSelectDataModel="onPointSelected">
                                                                                                                            </device-data-model>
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
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import CronEditor from "@/components/device/CronEditor.vue";
import { toPair } from "@/utils/common/collection";
import { toArray } from "@/utils/common/collection";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as recipemodelMod from "@/features/device/recipes/RecipeModel";
import * as recipelifecycleMod from "@/features/device/recipes/RecipeLifecycle";
import * as recipeapprovalsMod from "@/features/device/recipes/RecipeApprovals";
import * as recipeschedulesMod from "@/features/device/recipes/RecipeSchedules";
import type { DynamicValue } from "@/types/dynamic";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
defineOptions({ name: "DataRecipeManager" });
const __emitDecl = defineEmits(["input"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const deviceDataModel = DeviceDataModelComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const __ref_excelInput = __ref(null);
const __ref_deviceDataModel = __ref(null);
const loading = __ref(undefined);
const saving = __ref(undefined);
const recipes = __ref(undefined);
const editorVisible = __ref(undefined);
const editing = __ref(undefined);
const editingUuid = __ref(undefined);
const draft = __ref(undefined);
const feedbackTarget = __ref(undefined);
const executionVisible = __ref(undefined);
const executionLoading = __ref(undefined);
const executions = __ref(undefined);
const currentExecutionRecipe = __ref(undefined);
const versionVisible = __ref(undefined);
const versionLoading = __ref(undefined);
const versions = __ref(undefined);
const currentVersionRecipe = __ref(undefined);
const detailVisible = __ref(undefined);
const detailLoading = __ref(undefined);
const details = __ref(undefined);
const batchVisible = __ref(undefined);
const downloadBatchNo = __ref(undefined);
const currentDownloadRecipe = __ref(undefined);
const approvalVisible = __ref(undefined);
const approvalLoading = __ref(undefined);
const approvals = __ref(undefined);
const currentApprovalRecipe = __ref(undefined);
const scheduleVisible = __ref(undefined);
const scheduleLoading = __ref(undefined);
const schedules = __ref(undefined);
const currentScheduleRecipe = __ref(undefined);
const scheduleEditorVisible = __ref(undefined);
const scheduleSaving = __ref(undefined);
const scheduleDraft = __ref(undefined);
const chainVisible = __ref(undefined);
const chainReport = __ref(undefined);
const recipeColumns = __ref(undefined);
const parameterColumns = __ref(undefined);
const executionColumns = __ref(undefined);
const versionColumns = __ref(undefined);
const detailColumns = __ref(undefined);
const approvalColumns = __ref(undefined);
const scheduleColumns = __ref(undefined);
const chainColumns = __ref(undefined);
function loadRecipes() {
  return recipelifecycleMod.loadRecipes.apply(__vm, arguments as DynamicValue);
}
function normalizeRecipe(fieldValueSecondary) {
  return recipemodelMod.normalizeRecipe.apply(__vm, arguments as DynamicValue);
}
function normalizeItem(fieldValueTertiary, fieldValueQuaternary) {
  return recipemodelMod.normalizeItem.apply(__vm, arguments as DynamicValue);
}
function openCreate() {
  return recipelifecycleMod.openCreate.apply(__vm, arguments as DynamicValue);
}
function openEdit(recordItem) {
  return recipelifecycleMod.openEdit.apply(__vm, arguments as DynamicValue);
}
function closeEditor() {
  return recipelifecycleMod.closeEditor.apply(__vm, arguments as DynamicValue);
}
function openPointPicker() {
  __vm.feedbackTarget = null;
  __vm.$refs.deviceDataModel.showDataModal();
}
function pickFeedbackPoint(fieldValueQuinary) {
  __vm.feedbackTarget = fieldValueQuinary;
  __vm.$refs.deviceDataModel.showDataModal();
}
function clearFeedbackPoint(feedbackPointKeyValue) {
  feedbackPointKeyValue.feedbackPointKey = "";
  feedbackPointKeyValue.feedbackName = "";
}
function onPointSelected(recordInfo) {
  if (recordInfo && -1 === recordInfo.DeviceType && recordInfo.DeviceSN && recordInfo.uuid) {
    if (__vm.feedbackTarget) {
      var feedbackTargetValue = __vm.feedbackTarget;
      return __vm.feedbackTarget = null, recordInfo.DeviceSN !== feedbackTargetValue.deviceKey ? void __message.error(__vm.$t("recipe.feedbackDeviceMismatch")) : (__setProperty(feedbackTargetValue, "feedbackPointKey", recordInfo.uuid), __setProperty(feedbackTargetValue, "feedbackName", recordInfo.name), void __message.success(__vm.$t("recipe.feedbackPointSelected")));
    }
    __vm.draft.items.some(function (entryItemSecondary?: DynamicValue) {
      return entryItemSecondary.deviceKey === recordInfo.DeviceSN && entryItemSecondary.pointKey === recordInfo.uuid;
    }) ? __message.warning(__vm.$t("recipe.parameterAlreadyAdded")) : __vm.draft.items.push(__vm.normalizeItem({
      parameterName: recordInfo.name,
      deviceName: recordInfo.DeviceName,
      deviceKey: recordInfo.DeviceSN,
      dataName: recordInfo.name,
      pointKey: recordInfo.uuid,
      unit: recordInfo.unit || "",
      value: "",
      tolerance: 0,
      verify: false,
      verifyDelayMs: 500,
      timeoutMs: 1000,
      retryCount: 1
    }, __vm.draft.items.length));
  } else __message.error(__vm.$t("recipe.selectRealtimeVariable"));
}
function removeParameter(keyValue) {
  __vm.draft.items = __vm.draft.items.filter(function (entryItemTertiary?: DynamicValue) {
    return entryItemTertiary._key !== keyValue._key;
  });
  __vm.draft.items.forEach(function (entryItemQuaternary?: DynamicValue, itemIndex?: DynamicValue) {
    entryItemQuaternary.order = itemIndex + 1;
  });
}
function validateDraft() {
  return recipemodelMod.validateDraft.apply(__vm, arguments as DynamicValue);
}
function ensureSuccess(response) {
  var selectedValueDenary = response && response.data ? response.data : response;
  if (!selectedValueDenary || selectedValueDenary.code !== 0 && selectedValueDenary.code !== 200) throw new Error(selectedValueDenary && selectedValueDenary.msg || __vm.$t("recipe.operationFailed"));
  return selectedValueDenary;
}
function saveRecipe() {
  return recipelifecycleMod.saveRecipe.apply(__vm, arguments as DynamicValue);
}
function publish(recordEntry) {
  return recipelifecycleMod.publish.apply(__vm, arguments as DynamicValue);
}
function download(draftValue) {
  __vm.currentDownloadRecipe = draftValue;
  __vm.downloadBatchNo = draftValue.draft && draftValue.draft.batchNo || "";
  __vm.batchVisible = true;
}
function confirmDownload() {
  var componentInstanceSeptenary = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueQuaternary() {
    var currentValueNonary: DynamicValue, currentValueDenary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          if (componentInstanceSeptenary.currentDownloadRecipe) {
            iteratorStateTertiary.next = 2;
            break;
          }
          return iteratorStateTertiary.abrupt("return");
        case 2:
          return currentValueNonary = componentInstanceSeptenary.currentDownloadRecipe, componentInstanceSeptenary.batchVisible = false, iteratorStateTertiary.prev = 4, iteratorStateTertiary.t0 = componentInstanceSeptenary, iteratorStateTertiary.next = 8, dataRecipeApi.dataRecipeExecute(currentValueNonary.uuid, componentInstanceSeptenary.downloadBatchNo);
        case 8:
          return iteratorStateTertiary.t1 = iteratorStateTertiary.sent, currentValueDenary = iteratorStateTertiary.t0.ensureSuccess.call(iteratorStateTertiary.t0, iteratorStateTertiary.t1).data, __message[currentValueDenary && currentValueDenary.failed ? "warning" : "success"](currentValueDenary && currentValueDenary.failed ? componentInstanceSeptenary.$t("recipe.downloadFailed") : componentInstanceSeptenary.$t("recipe.downloaded")), iteratorStateTertiary.next = 13, componentInstanceSeptenary.loadRecipes();
        case 13:
          iteratorStateTertiary.next = 18;
          break;
        case 15:
          iteratorStateTertiary.prev = 15;
          iteratorStateTertiary.t2 = iteratorStateTertiary.catch(4);
          __message.error(iteratorStateTertiary.t2.message || componentInstanceSeptenary.$t("recipe.downloadFailed"));
        case 18:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueQuaternary, null, [[4, 15]]);
  }))();
}
function showExecutions(entityRecord) {
  var componentInstanceOctonary = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueQuinary() {
    return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return componentInstanceOctonary.currentExecutionRecipe = entityRecord, componentInstanceOctonary.executionVisible = true, componentInstanceOctonary.executionLoading = true, iteratorStateQuaternary.prev = 3, iteratorStateQuaternary.t1 = componentInstanceOctonary, iteratorStateQuaternary.next = 7, dataRecipeApi.dataRecipeExecutions(entityRecord.uuid);
        case 7:
          if (iteratorStateQuaternary.t2 = iteratorStateQuaternary.sent, iteratorStateQuaternary.t0 = iteratorStateQuaternary.t1.ensureSuccess.call(iteratorStateQuaternary.t1, iteratorStateQuaternary.t2).data, iteratorStateQuaternary.t0) {
            iteratorStateQuaternary.next = 11;
            break;
          }
          iteratorStateQuaternary.t0 = [];
        case 11:
          componentInstanceOctonary.executions = iteratorStateQuaternary.t0;
          iteratorStateQuaternary.next = 17;
          break;
        case 14:
          iteratorStateQuaternary.prev = 14;
          iteratorStateQuaternary.t3 = iteratorStateQuaternary.catch(3);
          __message.error(iteratorStateQuaternary.t3.message || componentInstanceOctonary.$t("recipe.recordLoadFailed"));
        case 17:
          return iteratorStateQuaternary.prev = 17, componentInstanceOctonary.executionLoading = false, iteratorStateQuaternary.finish(17);
        case 20:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueQuinary, null, [[3, 14, 17, 20]]);
  }))();
}
function showExecutionDetail(optionRecord) {
  var componentInstanceNonary = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSenary() {
    var currentValueAuxiliary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateQuinary?: DynamicValue) {
      for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
        case 0:
          if (componentInstanceNonary.currentExecutionRecipe) {
            iteratorStateQuinary.next = 2;
            break;
          }
          return iteratorStateQuinary.abrupt("return");
        case 2:
          return componentInstanceNonary.detailVisible = true, componentInstanceNonary.detailLoading = true, iteratorStateQuinary.prev = 4, iteratorStateQuinary.t0 = componentInstanceNonary, iteratorStateQuinary.next = 8, dataRecipeApi.dataRecipeGetExecution(componentInstanceNonary.currentExecutionRecipe.uuid, optionRecord.uuid);
        case 8:
          iteratorStateQuinary.t1 = iteratorStateQuinary.sent;
          currentValueAuxiliary = iteratorStateQuinary.t0.ensureSuccess.call(iteratorStateQuinary.t0, iteratorStateQuinary.t1);
          componentInstanceNonary.details = currentValueAuxiliary.data && currentValueAuxiliary.data.items ? currentValueAuxiliary.data.items : [];
          iteratorStateQuinary.next = 17;
          break;
        case 13:
          iteratorStateQuinary.prev = 13;
          iteratorStateQuinary.t2 = iteratorStateQuinary.catch(4);
          componentInstanceNonary.details = [];
          __message.error(iteratorStateQuinary.t2.message || componentInstanceNonary.$t("recipe.recordLoadFailed"));
        case 17:
          return iteratorStateQuinary.prev = 17, componentInstanceNonary.detailLoading = false, iteratorStateQuinary.finish(17);
        case 20:
        case "end":
          return iteratorStateQuinary.stop();
      }
    }, resolveValueSenary, null, [[4, 13, 17, 20]]);
  }))();
}
function showVersions(currentRecord) {
  return recipeapprovalsMod.showVersions.apply(__vm, arguments as DynamicValue);
}
function rollback(selectedRecord) {
  return recipelifecycleMod.rollback.apply(__vm, arguments as DynamicValue);
}
function saveBlob(responseSecondary, fieldValueSenary) {
  var selectedValueAuxiliary = responseSecondary && void 0 !== responseSecondary.data ? responseSecondary.data : responseSecondary,
    selectedValueAlternate = selectedValueAuxiliary instanceof Blob ? selectedValueAuxiliary : new Blob([selectedValueAuxiliary]),
    createObjectURLValue = URL.createObjectURL(selectedValueAlternate),
    createElementValue = document.createElement("a");
  createElementValue.href = createObjectURLValue;
  createElementValue.download = fieldValueSenary;
  document.body.appendChild(createElementValue);
  createElementValue.click();
  document.body.removeChild(createElementValue);
  URL.revokeObjectURL(createObjectURLValue);
}
function downloadTemplate() {
  var componentInstanceAlternate = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueNonary() {
    var currentValueBackup: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateOctonary?: DynamicValue) {
      for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
        case 0:
          return iteratorStateOctonary.prev = 0, iteratorStateOctonary.next = 3, dataRecipeApi.dataRecipeTemplate();
        case 3:
          currentValueBackup = iteratorStateOctonary.sent;
          componentInstanceAlternate.saveBlob(currentValueBackup, "recipe-template.xlsx");
          iteratorStateOctonary.next = 10;
          break;
        case 7:
          iteratorStateOctonary.prev = 7;
          iteratorStateOctonary.t0 = iteratorStateOctonary.catch(0);
          __message.error(iteratorStateOctonary.t0.message || componentInstanceAlternate.$t("recipe.operationFailed"));
        case 10:
        case "end":
          return iteratorStateOctonary.stop();
      }
    }, resolveValueNonary, null, [[0, 7]]);
  }))();
}
function openImport() {
  __vm.$refs.excelInput.value = "";
  __vm.$refs.excelInput.click();
}
function onImportFile(event) {
  var componentInstanceBackup = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueDenary() {
    var currentValueCached: DynamicValue, currentValueCandidate: DynamicValue, currentValueCaptured: DynamicValue, currentValueCombined: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateNonary?: DynamicValue) {
      for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
        case 0:
          if (currentValueCached = event.target.files && event.target.files[0]) {
            iteratorStateNonary.next = 3;
            break;
          }
          return iteratorStateNonary.abrupt("return");
        case 3:
          return iteratorStateNonary.prev = 3, iteratorStateNonary.t0 = componentInstanceBackup, iteratorStateNonary.next = 7, dataRecipeApi.dataRecipeImport(currentValueCached);
        case 7:
          iteratorStateNonary.t1 = iteratorStateNonary.sent;
          currentValueCandidate = iteratorStateNonary.t0.ensureSuccess.call(iteratorStateNonary.t0, iteratorStateNonary.t1);
          currentValueCaptured = currentValueCandidate.data || {};
          currentValueCombined = currentValueCaptured.definition || {};
          componentInstanceBackup.editing = false;
          componentInstanceBackup.editingUuid = "";
          componentInstanceBackup.draft = Object.assign({
            name: "",
            recipeNo: "",
            description: "",
            version: "",
            stopOnError: true,
            requireApproval: false,
            items: []
          }, {
            name: currentValueCombined.name || currentValueCached.name.replace(/\.xlsx$/i, ""),
            recipeNo: currentValueCombined.recipeNo || "",
            description: currentValueCombined.description || "",
            version: "",
            requireApproval: false,
            batchNo: currentValueCaptured.batchNo || "",
            items: (currentValueCombined.items || []).map(componentInstanceBackup.normalizeItem)
          });
          componentInstanceBackup.editorVisible = true;
          __message.success(componentInstanceBackup.$t("recipe.importSuccess"));
          iteratorStateNonary.next = 21;
          break;
        case 18:
          iteratorStateNonary.prev = 18;
          iteratorStateNonary.t2 = iteratorStateNonary.catch(3);
          __message.error(iteratorStateNonary.t2.message || componentInstanceBackup.$t("recipe.importFailed"));
        case 21:
        case "end":
          return iteratorStateNonary.stop();
      }
    }, resolveValueDenary, null, [[3, 18]]);
  }))();
}
function exportRecipe(recordItemTertiary) {
  var componentInstanceCached = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueAuxiliary() {
    var currentValueCompact: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateDenary?: DynamicValue) {
      for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
        case 0:
          return iteratorStateDenary.prev = 0, iteratorStateDenary.next = 3, dataRecipeApi.dataRecipeExport(recordItemTertiary.uuid);
        case 3:
          currentValueCompact = iteratorStateDenary.sent;
          componentInstanceCached.saveBlob(currentValueCompact, "recipe-" + recordItemTertiary.uuid + ".xlsx");
          iteratorStateDenary.next = 10;
          break;
        case 7:
          iteratorStateDenary.prev = 7;
          iteratorStateDenary.t0 = iteratorStateDenary.catch(0);
          __message.error(iteratorStateDenary.t0.message || componentInstanceCached.$t("recipe.operationFailed"));
        case 10:
        case "end":
          return iteratorStateDenary.stop();
      }
    }, resolveValueAuxiliary, null, [[0, 7]]);
  }))();
}
function showChainReport() {
  return recipeapprovalsMod.showChainReport.apply(__vm, arguments as DynamicValue);
}
function showApprovals(recordItemQuaternary) {
  return recipeapprovalsMod.showApprovals.apply(__vm, arguments as DynamicValue);
}
function decideApproval(versionUuidValue, fieldValueSeptenary) {
  return recipeapprovalsMod.decideApproval.apply(__vm, arguments as DynamicValue);
}
function showSchedules(fieldValueOctonary) {
  return recipeschedulesMod.showSchedules.apply(__vm, arguments as DynamicValue);
}
function refreshSchedules() {
  return recipeschedulesMod.refreshSchedules.apply(__vm, arguments as DynamicValue);
}
function openScheduleCreate() {
  return recipeschedulesMod.openScheduleCreate.apply(__vm, arguments as DynamicValue);
}
function saveSchedule() {
  return recipeschedulesMod.saveSchedule.apply(__vm, arguments as DynamicValue);
}
function toggleSchedule(recordItemQuinary, fieldValueNonary) {
  return recipeschedulesMod.toggleSchedule.apply(__vm, arguments as DynamicValue);
}
function removeSchedule(recordItemSenary) {
  return recipeschedulesMod.removeSchedule.apply(__vm, arguments as DynamicValue);
}
function recipeVerifyLabel(recordItemSeptenary) {
  return recordItemSeptenary.value ? recordItemSeptenary.verified ? __vm.$t("recipe.verified") : __vm.$t("recipe.verifyNo") : "-";
}
function statusText(fieldValueDenary) {
  return fieldValueDenary === 1 ? __vm.$t("recipe.published") : fieldValueDenary === 5 ? __vm.$t("recipe.approvePending") : fieldValueDenary === 2 ? __vm.$t("recipe.failed") : fieldValueDenary === 4 ? __vm.$t("recipe.running") : __vm.$t("recipe.draft");
}
function statusColor(fieldValueAuxiliary) {
  return fieldValueAuxiliary === 1 ? "green" : fieldValueAuxiliary === 2 ? "red" : fieldValueAuxiliary === 5 ? "blue" : fieldValueAuxiliary === 4 ? "cyan" : "orange";
}
function executionStatus(fieldValueAlternate) {
  return fieldValueAlternate === 3 ? __vm.$t("recipe.success") : fieldValueAlternate === 2 ? __vm.$t("recipe.failed") : __vm.$t("recipe.running");
}
function formatDate(fieldValueBackup) {
  return fieldValueBackup ? dateFormat.formatDateTimeValue(fieldValueBackup, "yyyy-MM-dd hh:mm:ss") : "-";
}
function confirmRemove(fieldValueCached) {
  return recipelifecycleMod.confirmRemove.apply(__vm, arguments as DynamicValue);
}
function remove(recordItemOctonary) {
  return recipelifecycleMod.remove.apply(__vm, arguments as DynamicValue);
}
const __state: Record<string, DynamicValue> = {
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get saving() {return saving.value;},
  set saving(v: DynamicValue) {saving.value = v;},
  get recipes() {return recipes.value;},
  set recipes(v: DynamicValue) {recipes.value = v;},
  get editorVisible() {return editorVisible.value;},
  set editorVisible(v: DynamicValue) {editorVisible.value = v;},
  get editing() {return editing.value;},
  set editing(v: DynamicValue) {editing.value = v;},
  get editingUuid() {return editingUuid.value;},
  set editingUuid(v: DynamicValue) {editingUuid.value = v;},
  get draft() {return draft.value;},
  set draft(v: DynamicValue) {draft.value = v;},
  get feedbackTarget() {return feedbackTarget.value;},
  set feedbackTarget(v: DynamicValue) {feedbackTarget.value = v;},
  get executionVisible() {return executionVisible.value;},
  set executionVisible(v: DynamicValue) {executionVisible.value = v;},
  get executionLoading() {return executionLoading.value;},
  set executionLoading(v: DynamicValue) {executionLoading.value = v;},
  get executions() {return executions.value;},
  set executions(v: DynamicValue) {executions.value = v;},
  get currentExecutionRecipe() {return currentExecutionRecipe.value;},
  set currentExecutionRecipe(v: DynamicValue) {currentExecutionRecipe.value = v;},
  get versionVisible() {return versionVisible.value;},
  set versionVisible(v: DynamicValue) {versionVisible.value = v;},
  get versionLoading() {return versionLoading.value;},
  set versionLoading(v: DynamicValue) {versionLoading.value = v;},
  get versions() {return versions.value;},
  set versions(v: DynamicValue) {versions.value = v;},
  get currentVersionRecipe() {return currentVersionRecipe.value;},
  set currentVersionRecipe(v: DynamicValue) {currentVersionRecipe.value = v;},
  get detailVisible() {return detailVisible.value;},
  set detailVisible(v: DynamicValue) {detailVisible.value = v;},
  get detailLoading() {return detailLoading.value;},
  set detailLoading(v: DynamicValue) {detailLoading.value = v;},
  get details() {return details.value;},
  set details(v: DynamicValue) {details.value = v;},
  get batchVisible() {return batchVisible.value;},
  set batchVisible(v: DynamicValue) {batchVisible.value = v;},
  get downloadBatchNo() {return downloadBatchNo.value;},
  set downloadBatchNo(v: DynamicValue) {downloadBatchNo.value = v;},
  get currentDownloadRecipe() {return currentDownloadRecipe.value;},
  set currentDownloadRecipe(v: DynamicValue) {currentDownloadRecipe.value = v;},
  get approvalVisible() {return approvalVisible.value;},
  set approvalVisible(v: DynamicValue) {approvalVisible.value = v;},
  get approvalLoading() {return approvalLoading.value;},
  set approvalLoading(v: DynamicValue) {approvalLoading.value = v;},
  get approvals() {return approvals.value;},
  set approvals(v: DynamicValue) {approvals.value = v;},
  get currentApprovalRecipe() {return currentApprovalRecipe.value;},
  set currentApprovalRecipe(v: DynamicValue) {currentApprovalRecipe.value = v;},
  get scheduleVisible() {return scheduleVisible.value;},
  set scheduleVisible(v: DynamicValue) {scheduleVisible.value = v;},
  get scheduleLoading() {return scheduleLoading.value;},
  set scheduleLoading(v: DynamicValue) {scheduleLoading.value = v;},
  get schedules() {return schedules.value;},
  set schedules(v: DynamicValue) {schedules.value = v;},
  get currentScheduleRecipe() {return currentScheduleRecipe.value;},
  set currentScheduleRecipe(v: DynamicValue) {currentScheduleRecipe.value = v;},
  get scheduleEditorVisible() {return scheduleEditorVisible.value;},
  set scheduleEditorVisible(v: DynamicValue) {scheduleEditorVisible.value = v;},
  get scheduleSaving() {return scheduleSaving.value;},
  set scheduleSaving(v: DynamicValue) {scheduleSaving.value = v;},
  get scheduleDraft() {return scheduleDraft.value;},
  set scheduleDraft(v: DynamicValue) {scheduleDraft.value = v;},
  get chainVisible() {return chainVisible.value;},
  set chainVisible(v: DynamicValue) {chainVisible.value = v;},
  get chainReport() {return chainReport.value;},
  set chainReport(v: DynamicValue) {chainReport.value = v;},
  get recipeColumns() {return recipeColumns.value;},
  set recipeColumns(v: DynamicValue) {recipeColumns.value = v;},
  get parameterColumns() {return parameterColumns.value;},
  set parameterColumns(v: DynamicValue) {parameterColumns.value = v;},
  get executionColumns() {return executionColumns.value;},
  set executionColumns(v: DynamicValue) {executionColumns.value = v;},
  get versionColumns() {return versionColumns.value;},
  set versionColumns(v: DynamicValue) {versionColumns.value = v;},
  get detailColumns() {return detailColumns.value;},
  set detailColumns(v: DynamicValue) {detailColumns.value = v;},
  get approvalColumns() {return approvalColumns.value;},
  set approvalColumns(v: DynamicValue) {approvalColumns.value = v;},
  get scheduleColumns() {return scheduleColumns.value;},
  set scheduleColumns(v: DynamicValue) {scheduleColumns.value = v;},
  get chainColumns() {return chainColumns.value;},
  set chainColumns(v: DynamicValue) {chainColumns.value = v;},
  get form() {return form;},
  loadRecipes: loadRecipes,
  normalizeRecipe: normalizeRecipe,
  normalizeItem: normalizeItem,
  openCreate: openCreate,
  openEdit: openEdit,
  closeEditor: closeEditor,
  openPointPicker: openPointPicker,
  pickFeedbackPoint: pickFeedbackPoint,
  clearFeedbackPoint: clearFeedbackPoint,
  onPointSelected: onPointSelected,
  removeParameter: removeParameter,
  validateDraft: validateDraft,
  ensureSuccess: ensureSuccess,
  saveRecipe: saveRecipe,
  publish: publish,
  download: download,
  confirmDownload: confirmDownload,
  showExecutions: showExecutions,
  showExecutionDetail: showExecutionDetail,
  showVersions: showVersions,
  rollback: rollback,
  saveBlob: saveBlob,
  downloadTemplate: downloadTemplate,
  openImport: openImport,
  onImportFile: onImportFile,
  exportRecipe: exportRecipe,
  showChainReport: showChainReport,
  showApprovals: showApprovals,
  decideApproval: decideApproval,
  showSchedules: showSchedules,
  refreshSchedules: refreshSchedules,
  openScheduleCreate: openScheduleCreate,
  saveSchedule: saveSchedule,
  toggleSchedule: toggleSchedule,
  removeSchedule: removeSchedule,
  recipeVerifyLabel: recipeVerifyLabel,
  statusText: statusText,
  statusColor: statusColor,
  executionStatus: executionStatus,
  formatDate: formatDate,
  confirmRemove: confirmRemove,
  remove: remove
};
const __refsList: Record<string, DynamicValue> = { "excelInput": __ref_excelInput, "deviceDataModel": __ref_deviceDataModel };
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
loading.value = false;
saving.value = false;
recipes.value = [];
editorVisible.value = false;
editing.value = false;
editingUuid.value = "";
draft.value = {
  name: "",
  recipeNo: "",
  description: "",
  version: "",
  stopOnError: true,
  requireApproval: false,
  items: []
};
feedbackTarget.value = null;
executionVisible.value = false;
executionLoading.value = false;
executions.value = [];
currentExecutionRecipe.value = null;
versionVisible.value = false;
versionLoading.value = false;
versions.value = [];
currentVersionRecipe.value = null;
detailVisible.value = false;
detailLoading.value = false;
details.value = [];
batchVisible.value = false;
downloadBatchNo.value = "";
currentDownloadRecipe.value = null;
approvalVisible.value = false;
approvalLoading.value = false;
approvals.value = [];
currentApprovalRecipe.value = null;
scheduleVisible.value = false;
scheduleLoading.value = false;
schedules.value = [];
currentScheduleRecipe.value = null;
scheduleEditorVisible.value = false;
scheduleSaving.value = false;
scheduleDraft.value = {
  name: "",
  cronExpression: "",
  batchNo: ""
};
chainVisible.value = false;
chainReport.value = {};
recipeColumns.value = [{
  title: __vm.$t("recipe.name"),
  dataIndex: "name",
  key: "name",
  width: 200
}, {
  title: __vm.$t("recipe.recipeNo"),
  dataIndex: "recipeNo",
  key: "recipeNo",
  width: 110
}, {
  title: __vm.$t("recipe.status"),
  dataIndex: "status",
  key: "status",
  scopedSlots: {
    customRender: "status"
  },
  width: 100
}, {
  title: __vm.$t("recipe.parameterCount"),
  key: "parameterCount",
  scopedSlots: {
    customRender: "parameterCount"
  },
  width: 110
}, {
  title: __vm.$t("recipe.publishedVersion"),
  dataIndex: "publishedVersion",
  key: "publishedVersion",
  width: 100
}, {
  title: __vm.$t("recipe.updatedAt"),
  dataIndex: "updatedAt",
  key: "updatedAt",
  scopedSlots: {
    customRender: "updatedAt"
  },
  width: 190
}, {
  title: __vm.$t("recipe.action"),
  key: "actions",
  scopedSlots: {
    customRender: "recipeActions"
  },
  width: 300
}];
parameterColumns.value = [{
  title: __vm.$t("recipe.parameterName"),
  key: "parameterName",
  scopedSlots: {
    customRender: "parameterName"
  },
  width: 150
}, {
  title: __vm.$t("recipe.device"),
  key: "deviceName",
  scopedSlots: {
    customRender: "deviceName"
  },
  width: 150
}, {
  title: __vm.$t("recipe.variable"),
  key: "dataName",
  scopedSlots: {
    customRender: "dataName"
  },
  width: 150
}, {
  title: __vm.$t("recipe.setpoint"),
  key: "setpoint",
  scopedSlots: {
    customRender: "setpoint"
  },
  width: 130
}, {
  title: __vm.$t("recipe.unit"),
  key: "unit",
  scopedSlots: {
    customRender: "unit"
  },
  width: 90
}, {
  title: __vm.$t("recipe.minimumValue"),
  key: "minimumValue",
  scopedSlots: {
    customRender: "minimumValue"
  },
  width: 100
}, {
  title: __vm.$t("recipe.maximumValue"),
  key: "maximumValue",
  scopedSlots: {
    customRender: "maximumValue"
  },
  width: 100
}, {
  title: __vm.$t("recipe.verify"),
  key: "verify",
  scopedSlots: {
    customRender: "verify"
  },
  width: 90
}, {
  title: __vm.$t("recipe.feedbackPointKey"),
  key: "feedbackPointKey",
  scopedSlots: {
    customRender: "feedbackPointKey"
  },
  width: 150
}, {
  title: __vm.$t("recipe.tolerance"),
  key: "tolerance",
  scopedSlots: {
    customRender: "tolerance"
  },
  width: 90
}, {
  title: __vm.$t("recipe.verifyDelayMs"),
  key: "verifyDelayMs",
  scopedSlots: {
    customRender: "verifyDelayMs"
  },
  width: 110
}, {
  title: __vm.$t("recipe.timeoutMs"),
  key: "timeoutMs",
  scopedSlots: {
    customRender: "timeoutMs"
  },
  width: 110
}, {
  title: __vm.$t("recipe.retryCount"),
  key: "retryCount",
  scopedSlots: {
    customRender: "retryCount"
  },
  width: 90
}, {
  title: __vm.$t("recipe.action"),
  key: "actions",
  scopedSlots: {
    customRender: "parameterActions"
  },
  width: 90
}];
executionColumns.value = [{
  title: __vm.$t("recipe.status"),
  dataIndex: "status",
  key: "status",
  scopedSlots: {
    customRender: "executionStatus"
  },
  width: 100
}, {
  title: __vm.$t("recipe.batchNo"),
  dataIndex: "batchNo",
  key: "batchNo",
  scopedSlots: {
    customRender: "executionBatchNo"
  }
}, {
  title: __vm.$t("recipe.total"),
  dataIndex: "total",
  key: "total",
  width: 90
}, {
  title: __vm.$t("recipe.succeeded"),
  dataIndex: "succeeded",
  key: "succeeded",
  width: 70
}, {
  title: __vm.$t("recipe.failed"),
  dataIndex: "failed",
  key: "failed",
  width: 70
}, {
  title: __vm.$t("recipe.startedAt"),
  dataIndex: "startedAt",
  key: "startedAt",
  scopedSlots: {
    customRender: "startedAt"
  }
}, {
  title: __vm.$t("recipe.finishedAt"),
  dataIndex: "finishedAt",
  key: "finishedAt",
  scopedSlots: {
    customRender: "finishedAt"
  }
}, {
  title: __vm.$t("recipe.action"),
  key: "actions",
  scopedSlots: {
    customRender: "executionActions"
  },
  width: 110
}];
versionColumns.value = [{
  title: __vm.$t("recipe.version"),
  dataIndex: "version",
  key: "version",
  width: 90
}, {
  title: __vm.$t("recipe.publishedAt"),
  dataIndex: "publishedAt",
  key: "publishedAt",
  scopedSlots: {
    customRender: "versionPublishedAt"
  }
}, {
  title: __vm.$t("recipe.publishedBy"),
  dataIndex: "publishedByName",
  key: "publishedBy",
  scopedSlots: {
    customRender: "versionPublisher"
  }
}, {
  title: __vm.$t("recipe.action"),
  key: "actions",
  scopedSlots: {
    customRender: "versionActions"
  },
  width: 120
}];
detailColumns.value = [{
  title: __vm.$t("recipe.device"),
  dataIndex: "deviceKey",
  key: "deviceKey",
  scopedSlots: {
    customRender: "detailDevice"
  }
}, {
  title: __vm.$t("recipe.variable"),
  dataIndex: "pointKey",
  key: "pointKey",
  scopedSlots: {
    customRender: "detailPoint"
  }
}, {
  title: __vm.$t("recipe.setpoint"),
  dataIndex: "value",
  key: "value"
}, {
  title: __vm.$t("recipe.actualValue"),
  dataIndex: "actualValue",
  key: "actualValue"
}, {
  title: __vm.$t("recipe.verified"),
  dataIndex: "verified",
  key: "verified",
  scopedSlots: {
    customRender: "verifiedRender"
  }
}, {
  title: __vm.$t("recipe.attempts"),
  dataIndex: "attempts",
  key: "attempts",
  scopedSlots: {
    customRender: "attemptsRender"
  },
  width: 90
}, {
  title: __vm.$t("recipe.status"),
  dataIndex: "success",
  key: "success",
  scopedSlots: {
    customRender: "itemSuccessRender"
  },
  width: 90
}];
approvalColumns.value = [{
  title: __vm.$t("recipe.version"),
  dataIndex: "version",
  key: "version",
  scopedSlots: {
    customRender: "approvalVersion"
  }
}, {
  title: __vm.$t("recipe.decision"),
  dataIndex: "decision",
  key: "decision",
  scopedSlots: {
    customRender: "decisionRender"
  },
  width: 100
}, {
  title: __vm.$t("recipe.approvedBy"),
  dataIndex: "approvedByName",
  key: "approvedBy",
  scopedSlots: {
    customRender: "approvalApprover"
  }
}, {
  title: __vm.$t("recipe.comment"),
  dataIndex: "comment",
  key: "comment"
}, {
  title: __vm.$t("recipe.decidedAt"),
  dataIndex: "decidedAt",
  key: "decidedAt",
  scopedSlots: {
    customRender: "decidedAtRender"
  }
}, {
  title: __vm.$t("recipe.action"),
  key: "actions",
  scopedSlots: {
    customRender: "approvalActions"
  },
  width: 160
}];
scheduleColumns.value = [{
  title: __vm.$t("recipe.scheduleName"),
  dataIndex: "name",
  key: "name"
}, {
  title: __vm.$t("recipe.cron"),
  dataIndex: "cronExpression",
  key: "cronExpression"
}, {
  title: __vm.$t("recipe.batchNo"),
  dataIndex: "batchNo",
  key: "batchNo"
}, {
  title: __vm.$t("recipe.enabled"),
  dataIndex: "enabled",
  key: "enabled",
  scopedSlots: {
    customRender: "enabledRender"
  },
  width: 90
}, {
  title: __vm.$t("recipe.lastRun"),
  dataIndex: "lastRunAt",
  key: "lastRunAt",
  scopedSlots: {
    customRender: "lastRunRender"
  }
}, {
  title: __vm.$t("recipe.action"),
  key: "actions",
  scopedSlots: {
    customRender: "scheduleActions"
  },
  width: 90
}];
chainColumns.value = [{
  title: __vm.$t("recipe.executionDetail"),
  dataIndex: "executionUuid",
  key: "executionUuid"
}, {
  title: __vm.$t("recipe.reason"),
  dataIndex: "reason",
  key: "reason"
}];
__onMounted(function () {
  __vm.loadRecipes();
});
defineExpose(__vm);</script>
<style src="@/styles/views/device/DataRecipe.css"></style>
