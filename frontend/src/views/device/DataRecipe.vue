<template>
<div class="recipe-page">
  <a-card class="recipe-list-card">
    <span class="card-title" slot="title">
      <a-icon type="appstore">
      </a-icon>
      {{ $t('recipe.pageTitle') }}</span>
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
                <input style="display: none" type="file" accept=".xlsx" ref="excelInput" @change="onImportFile"/>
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
                                      <a-menu slot="overlay">
                                        <a-menu-item key="records" @click="showExecutions(slotData)">
                                          <a-icon type="history">
                                          </a-icon>
                                          {{ $t('recipe.records') }}</a-menu-item>
                                          <a-menu-item key="versions" @click="showVersions(slotData)">
                                            <a-icon type="branches">
                                            </a-icon>
                                            {{ $t('recipe.versions') }}</a-menu-item>
                                            <a-menu-item key="export" @click="exportRecipe(slotData)">
                                              <a-icon type="export">
                                              </a-icon>
                                              {{ $t('recipe.export') }}</a-menu-item>
                                              <template v-if="slotData.requireApproval">
                                                <a-menu-item key="approvals" @click="showApprovals(slotData)">
                                                  <a-icon type="audit">
                                                  </a-icon>
                                                  {{ $t('recipe.approvals') }}</a-menu-item>
                                                </template>
                                                <a-menu-item key="schedules" @click="showSchedules(slotData)">
                                                  <a-icon type="clock-circle">
                                                  </a-icon>
                                                  {{ $t('recipe.schedules') }}</a-menu-item>
                                                  <a-menu-divider>
                                                  </a-menu-divider>
                                                  <a-menu-item key="delete" @click="confirmRemove(slotData)">
                                                    <a-icon type="delete">
                                                    </a-icon>
                                                    <span class="danger-text">
                                                      {{ $t('recipe.delete') }}</span>
                                                    </a-menu-item>
                                                  </a-menu>
                                                </a-dropdown>
                                              </span>
                                            </template>
                                          </a-table>
                                        </a-card>
                                        <a-modal class="recipe-editor-modal" :visible="editorVisible" :width="1080" :confirm-loading="saving" :ok-text="editing?$t('recipe.save'):$t('recipe.create')" @ok="saveRecipe" @cancel="closeEditor">
                                          <span class="modal-title" slot="title">
                                            <a-icon :type="editing?'edit':'plus-circle'">
                                            </a-icon>
                                            {{ editing?$t('recipe.editTitle'):$t('recipe.createTitle') }}
                                          </span>
                                          <a-form class="recipe-editor-form" layout="vertical">
                                            <div class="form-section">
                                              <div class="form-section-title">
                                                <span class="section-index">
                                                  01</span>
                                                  {{ $t('recipe.sectionBasic') }}</div>
                                                  <a-row :gutter="20">
                                                    <a-col :span="8">
                                                      <a-form-item :label="$t('recipe.name')" required="">
                                                        <a-input :disabled="saving" :placeholder="$t('recipe.namePlaceholder')" v-model.trim="draft.name">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col :span="8">
                                                      <a-form-item :label="$t('recipe.recipeNo')">
                                                        <a-input :disabled="saving" :placeholder="$t('recipe.recipeNoPlaceholder')" v-model.trim="draft.recipeNo">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col :span="8">
                                                      <a-form-item :label="$t('recipe.version')" required="">
                                                        <a-input :disabled="saving" :placeholder="$t('recipe.versionPlaceholder')" v-model.trim="draft.version">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col class="section-tail" :span="24">
                                                      <a-form-item :label="$t('recipe.description')">
                                                        <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model.trim="draft.description">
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
                                                            <a-input :disabled="saving" :placeholder="$t('recipe.batchNoPlaceholder')" v-model.trim="draft.batchNo">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                        <a-col :span="12">
                                                          <a-form-item :label="$t('recipe.stopOnError')">
                                                            <div class="switch-field">
                                                              <a-switch :disabled="saving" v-model="draft.stopOnError">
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
                                                              <a-switch :disabled="saving||editing" v-model="draft.requireApproval">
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
                                                                        <a-input :disabled="saving" :placeholder="$t('recipe.parameterName')" v-model.trim="slotData.parameterName">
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
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.setpoint')" v-model.trim="slotData.value">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #unit="slotScope, slotData">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.unit')" v-model.trim="slotData.unit">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #minimumValue="slotScope, slotData">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model.trim="slotData.minimumValue">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #maximumValue="slotScope, slotData">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model.trim="slotData.maximumValue">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #verify="slotScope, slotData">
                                                                            <a-switch :disabled="saving" size="small" v-model="slotData.verify">
                                                                            </a-switch>
                                                                          </template>
                                                                          <template #feedbackPointKey="slotScope, slotData">
                                                                            <div class="feedback-cell">
                                                                              <a-button type="link" size="small" icon="plus" :disabled="saving" @click="pickFeedbackPoint(slotData)">
                                                                                {{ slotData.feedbackPointKey?slotData.feedbackName||slotData.feedbackPointKey:$t('recipe.pickFeedbackPoint') }}
                                                                              </a-button>
                                                                              <template v-if="slotData.feedbackPointKey">
                                                                                <a-icon class="feedback-clear" type="close-circle" :title="$t('recipe.clearFeedback')" @click="clearFeedbackPoint(slotData)">
                                                                                </a-icon>
                                                                              </template>
                                                                            </div>
                                                                          </template>
                                                                          <template #tolerance="slotScope, slotData">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model.trim="slotData.tolerance">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #verifyDelayMs="slotScope, slotData">
                                                                            <a-input-number style="width: 100%" :min="0" :max="5000" :precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model="slotData.verifyDelayMs">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #timeoutMs="slotScope, slotData">
                                                                            <a-input-number style="width: 100%" :min="0" :max="30000" :precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model="slotData.timeoutMs">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #retryCount="slotScope, slotData">
                                                                            <a-input-number style="width: 100%" :min="0" :max="5" :precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model="slotData.retryCount">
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
                                                                            <a-icon type="info-circle">
                                                                            </a-icon>
                                                                            {{ $t('recipe.note') }}</div>
                                                                          </div>
                                                                        </a-form>
                                                                      </a-modal>
                                                                      <a-modal :title="$t('recipe.records')" :footer="null" width="900px" v-model="executionVisible">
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
                                                                                <a-modal :title="$t('recipe.versions')" :footer="null" width="720px" v-model="versionVisible">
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
                                                                                      <a-modal :title="$t('recipe.executionDetail')" :footer="null" width="900px" v-model="detailVisible">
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
                                                                                                <a-modal :title="$t('recipe.download')" :ok-text="$t('recipe.download')" :cancel-text="$t('recipe.close')" v-model="batchVisible" @ok="confirmDownload">
                                                                                                  <a-form layout="vertical">
                                                                                                    <a-form-item :label="$t('recipe.batchNo')">
                                                                                                      <a-input :placeholder="$t('recipe.batchNoPlaceholder')" v-model.trim="downloadBatchNo">
                                                                                                      </a-input>
                                                                                                    </a-form-item>
                                                                                                  </a-form>
                                                                                                </a-modal>
                                                                                                <a-modal :title="$t('recipe.approvals')" :footer="null" width="820px" v-model="approvalVisible">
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
                                                                                                              <a-modal :title="$t('recipe.schedules')" :footer="null" width="860px" v-model="scheduleVisible">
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
                                                                                                                      <a-modal :title="$t('recipe.addSchedule')" :confirm-loading="scheduleSaving" v-model="scheduleEditorVisible" @ok="saveSchedule">
                                                                                                                        <a-form class="recipe-editor-form" layout="vertical">
                                                                                                                          <a-form-item :label="$t('recipe.scheduleName')" required="">
                                                                                                                            <a-input v-model.trim="scheduleDraft.name">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                          <cron-editor v-model="scheduleDraft.cronExpression">
                                                                                                                          </cron-editor>
                                                                                                                          <a-form-item :label="$t('recipe.batchNo')">
                                                                                                                            <a-input :placeholder="$t('recipe.optional')" v-model.trim="scheduleDraft.batchNo">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-form>
                                                                                                                      </a-modal>
                                                                                                                      <a-modal :title="$t('recipe.verifyChain')" :footer="null" width="720px" v-model="chainVisible">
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
                                                                                                                            <device-data-model ref="deviceDataModel" @onSelectDataModel="onPointSelected">
                                                                                                                            </device-data-model>
                                                                                                                          </div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import moment from "moment";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as cronEditorI18nModule from "@/locales/CronEditorI18n";
const computedValue: any = moment;
var componentOptions: Record<string, any> = {
    model: {
      prop: "cronExpression",
      event: "input"
    },
    name: "CronEditor",
    i18n: cronEditorI18nModule,
    props: {
      cronExpression: {
        type: String,
        default: ""
      }
    },
    data: function(this: any) {
      return {
        mode: "day",
        minuteStep: 5,
        hourStep: 1,
        atMinute: 0,
        timeValue: computedValue.a("09:00", "HH:mm"),
        weekdays: [1],
        monthDay: 1,
        internalUpdate: false
      };
    },
    computed: {
      modeOptions: function(this: any) {
        return [{
          value: "minute",
          label: "everyMinute"
        }, {
          value: "hour",
          label: "everyHour"
        }, {
          value: "day",
          label: "daily"
        }, {
          value: "week",
          label: "weekly"
        }, {
          value: "month",
          label: "monthly"
        }];
      },
      weekdayOptions: function(this: any) {
        return [{
          value: 0,
          label: "sun"
        }, {
          value: 1,
          label: "mon"
        }, {
          value: 2,
          label: "tue"
        }, {
          value: 3,
          label: "wed"
        }, {
          value: 4,
          label: "thu"
        }, {
          value: 5,
          label: "fri"
        }, {
          value: 6,
          label: "sat"
        }];
      },
      hhmm: function(this: any) {
        var selectedValue = this.timeValue ? computedValue.a(this.timeValue) : computedValue.a("09:00", "HH:mm");
        return {
          h: selectedValue.hour(),
          m: selectedValue.minute()
        };
      },
      expression: function(this: any) {
        var hhmmValue = this.hhmm,
          memberValue = hhmmValue.h,
          mValue = hhmmValue.m;
        switch (this.mode) {
          case "minute":
            return "0 */".concat(this.minuteStep, " * * * *");
          case "hour":
            return "0 ".concat(this.atMinute, " */").concat(this.hourStep, " * * *");
          case "day":
            return "0 ".concat(mValue, " ").concat(memberValue, " * * *");
          case "week":
            var selectedValueSecondary = this.weekdays && this.weekdays.length ? toConsumableArray(this.weekdays).sort(function(this: any, leftItem?: any, leftItemSecondary?: any) {
              return leftItem - leftItemSecondary;
            }).join(",") : "*";
            return "0 ".concat(mValue, " ").concat(memberValue, " * * ").concat(selectedValueSecondary);
          case "month":
            return "0 ".concat(mValue, " ").concat(memberValue, " ").concat(this.monthDay, " * *");
          default:
            return "";
        }
      }
    },
    watch: {
      cronExpression: {
        immediate: true,
        handler: function(this: any, itemValue?: any) {
          !this.internalUpdate && itemValue && this.applyExpression(itemValue);
        }
      },
      expression: function(this: any, currentValue?: any) {
        var componentInstance = this;
        this.internalUpdate || (this.internalUpdate = true, this.$emit("input", currentValue), this.$nextTick(function(this: any) {
          componentInstance.internalUpdate = false;
        }));
      }
    },
    methods: {
      onModeChange: function(this: any, fieldValue?: any) {
        this.mode = fieldValue;
      },
      applyExpression: function(this: any, entryValue?: any) {
        var derivedList = String(entryValue).trim().split(/\s+/);
        if (!(derivedList.length < 5 || derivedList.length > 6)) {
          var selectedValueTertiary = derivedList.length === 6 ? derivedList : ["0"].concat(toConsumableArray(derivedList)),
            computedValueSecondary = slicedToArray(selectedValueTertiary, 6),
            memberValueSecondary = computedValueSecondary[0],
            memberValueTertiary = computedValueSecondary[1],
            memberValueQuaternary = computedValueSecondary[2],
            memberValueQuinary = computedValueSecondary[3],
            memberValueSenary = computedValueSecondary[4],
            memberValueSeptenary = computedValueSecondary[5],
            resolvedValue = computedValue.a("".concat(String(memberValueQuaternary).padStart(2, "0"), ":").concat(String(memberValueTertiary).padStart(2, "0")), "HH:mm");
          resolvedValue.isValid() && (this.timeValue = resolvedValue);
          var selectedValueQuaternary = memberValueSeptenary || "*";
          if ("*" !== selectedValueQuaternary && !selectedValueQuaternary.includes("/") && /^[\d,?-]+$/.test(selectedValueQuaternary)) {
            var derivedListSecondary = selectedValueQuaternary.split(",").map(Number).filter(function(this: any, entryItem?: any) {
              return entryItem >= 0 && entryItem <= 6;
            });
            if (derivedListSecondary.length) return this.mode = "week", void (this.weekdays = derivedListSecondary);
          }
          if ("*" === memberValueSenary && "*" === memberValueSecondary) {
            if ("*" !== memberValueQuinary) {
              var numericValue = Number(memberValueQuinary);
              if (numericValue >= 1 && numericValue <= 31) return this.mode = "month", void (this.monthDay = numericValue);
            }
            if (memberValueTertiary.startsWith("*/")) {
              var numericValueSecondary = Number(memberValueTertiary.slice(2));
              if (numericValueSecondary >= 1 && numericValueSecondary <= 59) return this.mode = "minute", void (this.minuteStep = numericValueSecondary);
            }
            if (memberValueQuaternary.startsWith("*/")) {
              var numericValueTertiary = Number(memberValueQuaternary.slice(2));
              if (numericValueTertiary >= 1 && numericValueTertiary <= 23) return this.mode = "hour", this.hourStep = numericValueTertiary, void (this.atMinute = Number(memberValueTertiary) || 0);
            }
            this.mode = "day";
          }
        }
      }
    }
  },
  componentOptionsSecondary = componentNormalizer.normalizeComponent(componentOptions, function(this: any) {
    var componentInstanceSecondary = this,
      cValue = componentInstanceSecondary._self._c;
    return cValue("div", {
      staticClass: "cron-editor"
    }, [cValue("a-form-item", {
      attrs: {
        label: componentInstanceSecondary.$t("cronEditor.cronLabel"),
        required: ""
      }
    }, [cValue("a-select", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        value: componentInstanceSecondary.mode
      },
      on: {
        change: componentInstanceSecondary.onModeChange
      }
    }, componentInstanceSecondary._l(componentInstanceSecondary.modeOptions, function(this: any, recordItemSecondary?: any) {
      return cValue("a-select-option", {
        key: recordItemSecondary.value,
        attrs: {
          value: recordItemSecondary.value
        }
      }, [componentInstanceSecondary._v(componentInstanceSecondary._s(componentInstanceSecondary.$t("cronEditor." + recordItemSecondary.label)))]);
    }), 1)], 1), "minute" === componentInstanceSecondary.mode ? cValue("a-form-item", {
      attrs: {
        label: componentInstanceSecondary.$t("cronEditor.every")
      }
    }, [cValue("a-row", {
      attrs: {
        gutter: 8
      }
    }, [cValue("a-col", {
      attrs: {
        span: 12
      }
    }, [cValue("a-input-number", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        min: 1,
        max: 59
      },
      model: {
        value: componentInstanceSecondary.minuteStep,
        callback: function(this: any, dataValue?: any) {
          componentInstanceSecondary.minuteStep = dataValue;
        },
        expression: "minuteStep"
      }
    })], 1), cValue("a-col", {
      staticClass: "cron-static",
      attrs: {
        span: 12
      }
    }, [componentInstanceSecondary._v(componentInstanceSecondary._s(componentInstanceSecondary.$t("cronEditor.minutes")))])], 1)], 1) : "hour" === componentInstanceSecondary.mode ? cValue("a-form-item", {
      attrs: {
        label: componentInstanceSecondary.$t("cronEditor.every")
      }
    }, [cValue("a-row", {
      attrs: {
        gutter: 8
      }
    }, [cValue("a-col", {
      attrs: {
        span: 8
      }
    }, [cValue("a-input-number", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        min: 1,
        max: 23
      },
      model: {
        value: componentInstanceSecondary.hourStep,
        callback: function(this: any, optionValue?: any) {
          componentInstanceSecondary.hourStep = optionValue;
        },
        expression: "hourStep"
      }
    })], 1), cValue("a-col", {
      staticClass: "cron-static",
      attrs: {
        span: 4
      }
    }, [componentInstanceSecondary._v(componentInstanceSecondary._s(componentInstanceSecondary.$t("cronEditor.hours")))]), cValue("a-col", {
      attrs: {
        span: 8
      }
    }, [cValue("a-input-number", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        min: 0,
        max: 59
      },
      model: {
        value: componentInstanceSecondary.atMinute,
        callback: function(this: any, inputValue?: any) {
          componentInstanceSecondary.atMinute = inputValue;
        },
        expression: "atMinute"
      }
    })], 1), cValue("a-col", {
      staticClass: "cron-static",
      attrs: {
        span: 4
      }
    }, [componentInstanceSecondary._v(componentInstanceSecondary._s(componentInstanceSecondary.$t("cronEditor.minuteLabel")))])], 1)], 1) : "day" === componentInstanceSecondary.mode || "week" === componentInstanceSecondary.mode ? cValue("a-form-item", {
      attrs: {
        label: componentInstanceSecondary.$t("cronEditor.atTime")
      }
    }, [cValue("a-time-picker", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        format: "HH:mm"
      },
      model: {
        value: componentInstanceSecondary.timeValue,
        callback: function(this: any, resultValue?: any) {
          componentInstanceSecondary.timeValue = resultValue;
        },
        expression: "timeValue"
      }
    })], 1) : componentInstanceSecondary._e(), "week" === componentInstanceSecondary.mode ? cValue("a-form-item", {
      attrs: {
        label: componentInstanceSecondary.$t("cronEditor.onWeekday")
      }
    }, [cValue("a-select", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        mode: "multiple",
        placeholder: componentInstanceSecondary.$t("cronEditor.selectWeekday")
      },
      model: {
        value: componentInstanceSecondary.weekdays,
        callback: function(this: any, cellValue?: any) {
          componentInstanceSecondary.weekdays = cellValue;
        },
        expression: "weekdays"
      }
    }, componentInstanceSecondary._l(componentInstanceSecondary.weekdayOptions, function(this: any, recordData?: any) {
      return cValue("a-select-option", {
        key: recordData.value,
        attrs: {
          value: recordData.value
        }
      }, [componentInstanceSecondary._v(componentInstanceSecondary._s(componentInstanceSecondary.$t("cronEditor." + recordData.label)))]);
    }), 1)], 1) : "month" === componentInstanceSecondary.mode ? cValue("a-form-item", {
      attrs: {
        label: componentInstanceSecondary.$t("cronEditor.onDayOfMonth")
      }
    }, [cValue("a-row", {
      attrs: {
        gutter: 8
      }
    }, [cValue("a-col", {
      attrs: {
        span: 12
      }
    }, [cValue("a-input-number", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        min: 1,
        max: 31
      },
      model: {
        value: componentInstanceSecondary.monthDay,
        callback: function(this: any, rowValue?: any) {
          componentInstanceSecondary.monthDay = rowValue;
        },
        expression: "monthDay"
      }
    })], 1), cValue("a-col", {
      staticClass: "cron-static",
      attrs: {
        span: 12
      }
    }, [componentInstanceSecondary._v(componentInstanceSecondary._s(componentInstanceSecondary.$t("cronEditor.daySuffix")))])], 1)], 1) : componentInstanceSecondary._e(), "month" === componentInstanceSecondary.mode ? cValue("a-form-item", {
      attrs: {
        label: componentInstanceSecondary.$t("cronEditor.atTime")
      }
    }, [cValue("a-time-picker", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        format: "HH:mm"
      },
      model: {
        value: componentInstanceSecondary.timeValue,
        callback: function(this: any, payloadValue?: any) {
          componentInstanceSecondary.timeValue = payloadValue;
        },
        expression: "timeValue"
      }
    })], 1) : componentInstanceSecondary._e(), cValue("a-form-item", [cValue("div", {
      staticClass: "cron-preview"
    }, [cValue("span", {
      staticClass: "cron-preview-label"
    }, [componentInstanceSecondary._v(componentInstanceSecondary._s(componentInstanceSecondary.$t("cronEditor.expression")) + "：")]), cValue("code", [componentInstanceSecondary._v(componentInstanceSecondary._s(componentInstanceSecondary.expression))]), cValue("div", {
      staticClass: "cron-format-hint"
    }, [componentInstanceSecondary._v(componentInstanceSecondary._s(componentInstanceSecondary.$t("cronEditor.formatHint")))])])])], 1);
  }, [], false, null, "13964f68", null).exports;
import * as recipemodelMod from "@/features/device/recipes/RecipeModel";
import * as recipelifecycleMod from "@/features/device/recipes/RecipeLifecycle";
import * as recipeapprovalsMod from "@/features/device/recipes/RecipeApprovals";
import * as recipeschedulesMod from "@/features/device/recipes/RecipeSchedules";
export default defineLooseComponent({
  name: "DataRecipeManager",
  components: {
    deviceDataModel: DeviceDataModelComponent,
    cronEditor: componentOptionsSecondary
  },
  data: function(this: any) {
    return {
      loading: false,
      saving: false,
      recipes: [],
      editorVisible: false,
      editing: false,
      editingUuid: "",
      draft: {
        name: "",
        recipeNo: "",
        description: "",
        version: "",
        stopOnError: true,
        requireApproval: false,
        items: []
      },
      feedbackTarget: null,
      executionVisible: false,
      executionLoading: false,
      executions: [],
      currentExecutionRecipe: null,
      versionVisible: false,
      versionLoading: false,
      versions: [],
      currentVersionRecipe: null,
      detailVisible: false,
      detailLoading: false,
      details: [],
      batchVisible: false,
      downloadBatchNo: "",
      currentDownloadRecipe: null,
      approvalVisible: false,
      approvalLoading: false,
      approvals: [],
      currentApprovalRecipe: null,
      scheduleVisible: false,
      scheduleLoading: false,
      schedules: [],
      currentScheduleRecipe: null,
      scheduleEditorVisible: false,
      scheduleSaving: false,
      scheduleDraft: {
        name: "",
        cronExpression: "",
        batchNo: ""
      },
      chainVisible: false,
      chainReport: {},
      recipeColumns: [{
        title: this.$t("recipe.name"),
        dataIndex: "name",
        key: "name",
        width: 200
      }, {
        title: this.$t("recipe.recipeNo"),
        dataIndex: "recipeNo",
        key: "recipeNo",
        width: 110
      }, {
        title: this.$t("recipe.status"),
        dataIndex: "status",
        key: "status",
        scopedSlots: {
          customRender: "status"
        },
        width: 100
      }, {
        title: this.$t("recipe.parameterCount"),
        key: "parameterCount",
        scopedSlots: {
          customRender: "parameterCount"
        },
        width: 110
      }, {
        title: this.$t("recipe.publishedVersion"),
        dataIndex: "publishedVersion",
        key: "publishedVersion",
        width: 100
      }, {
        title: this.$t("recipe.updatedAt"),
        dataIndex: "updatedAt",
        key: "updatedAt",
        scopedSlots: {
          customRender: "updatedAt"
        },
        width: 190
      }, {
        title: this.$t("recipe.action"),
        key: "actions",
        scopedSlots: {
          customRender: "recipeActions"
        },
        width: 300
      }],
      parameterColumns: [{
        title: this.$t("recipe.parameterName"),
        key: "parameterName",
        scopedSlots: {
          customRender: "parameterName"
        },
        width: 150
      }, {
        title: this.$t("recipe.device"),
        key: "deviceName",
        scopedSlots: {
          customRender: "deviceName"
        },
        width: 150
      }, {
        title: this.$t("recipe.variable"),
        key: "dataName",
        scopedSlots: {
          customRender: "dataName"
        },
        width: 150
      }, {
        title: this.$t("recipe.setpoint"),
        key: "setpoint",
        scopedSlots: {
          customRender: "setpoint"
        },
        width: 130
      }, {
        title: this.$t("recipe.unit"),
        key: "unit",
        scopedSlots: {
          customRender: "unit"
        },
        width: 90
      }, {
        title: this.$t("recipe.minimumValue"),
        key: "minimumValue",
        scopedSlots: {
          customRender: "minimumValue"
        },
        width: 100
      }, {
        title: this.$t("recipe.maximumValue"),
        key: "maximumValue",
        scopedSlots: {
          customRender: "maximumValue"
        },
        width: 100
      }, {
        title: this.$t("recipe.verify"),
        key: "verify",
        scopedSlots: {
          customRender: "verify"
        },
        width: 90
      }, {
        title: this.$t("recipe.feedbackPointKey"),
        key: "feedbackPointKey",
        scopedSlots: {
          customRender: "feedbackPointKey"
        },
        width: 150
      }, {
        title: this.$t("recipe.tolerance"),
        key: "tolerance",
        scopedSlots: {
          customRender: "tolerance"
        },
        width: 90
      }, {
        title: this.$t("recipe.verifyDelayMs"),
        key: "verifyDelayMs",
        scopedSlots: {
          customRender: "verifyDelayMs"
        },
        width: 110
      }, {
        title: this.$t("recipe.timeoutMs"),
        key: "timeoutMs",
        scopedSlots: {
          customRender: "timeoutMs"
        },
        width: 110
      }, {
        title: this.$t("recipe.retryCount"),
        key: "retryCount",
        scopedSlots: {
          customRender: "retryCount"
        },
        width: 90
      }, {
        title: this.$t("recipe.action"),
        key: "actions",
        scopedSlots: {
          customRender: "parameterActions"
        },
        width: 90
      }],
      executionColumns: [{
        title: this.$t("recipe.status"),
        dataIndex: "status",
        key: "status",
        scopedSlots: {
          customRender: "executionStatus"
        },
        width: 100
      }, {
        title: this.$t("recipe.batchNo"),
        dataIndex: "batchNo",
        key: "batchNo",
        scopedSlots: {
          customRender: "executionBatchNo"
        }
      }, {
        title: this.$t("recipe.total"),
        dataIndex: "total",
        key: "total",
        width: 90
      }, {
        title: this.$t("recipe.succeeded"),
        dataIndex: "succeeded",
        key: "succeeded",
        width: 70
      }, {
        title: this.$t("recipe.failed"),
        dataIndex: "failed",
        key: "failed",
        width: 70
      }, {
        title: this.$t("recipe.startedAt"),
        dataIndex: "startedAt",
        key: "startedAt",
        scopedSlots: {
          customRender: "startedAt"
        }
      }, {
        title: this.$t("recipe.finishedAt"),
        dataIndex: "finishedAt",
        key: "finishedAt",
        scopedSlots: {
          customRender: "finishedAt"
        }
      }, {
        title: this.$t("recipe.action"),
        key: "actions",
        scopedSlots: {
          customRender: "executionActions"
        },
        width: 110
      }],
      versionColumns: [{
        title: this.$t("recipe.version"),
        dataIndex: "version",
        key: "version",
        width: 90
      }, {
        title: this.$t("recipe.publishedAt"),
        dataIndex: "publishedAt",
        key: "publishedAt",
        scopedSlots: {
          customRender: "versionPublishedAt"
        }
      }, {
        title: this.$t("recipe.publishedBy"),
        dataIndex: "publishedByName",
        key: "publishedBy",
        scopedSlots: {
          customRender: "versionPublisher"
        }
      }, {
        title: this.$t("recipe.action"),
        key: "actions",
        scopedSlots: {
          customRender: "versionActions"
        },
        width: 120
      }],
      detailColumns: [{
        title: this.$t("recipe.device"),
        dataIndex: "deviceKey",
        key: "deviceKey",
        scopedSlots: {
          customRender: "detailDevice"
        }
      }, {
        title: this.$t("recipe.variable"),
        dataIndex: "pointKey",
        key: "pointKey",
        scopedSlots: {
          customRender: "detailPoint"
        }
      }, {
        title: this.$t("recipe.setpoint"),
        dataIndex: "value",
        key: "value"
      }, {
        title: this.$t("recipe.actualValue"),
        dataIndex: "actualValue",
        key: "actualValue"
      }, {
        title: this.$t("recipe.verified"),
        dataIndex: "verified",
        key: "verified",
        scopedSlots: {
          customRender: "verifiedRender"
        }
      }, {
        title: this.$t("recipe.attempts"),
        dataIndex: "attempts",
        key: "attempts",
        scopedSlots: {
          customRender: "attemptsRender"
        },
        width: 90
      }, {
        title: this.$t("recipe.status"),
        dataIndex: "success",
        key: "success",
        scopedSlots: {
          customRender: "itemSuccessRender"
        },
        width: 90
      }],
      approvalColumns: [{
        title: this.$t("recipe.version"),
        dataIndex: "version",
        key: "version",
        scopedSlots: {
          customRender: "approvalVersion"
        }
      }, {
        title: this.$t("recipe.decision"),
        dataIndex: "decision",
        key: "decision",
        scopedSlots: {
          customRender: "decisionRender"
        },
        width: 100
      }, {
        title: this.$t("recipe.approvedBy"),
        dataIndex: "approvedByName",
        key: "approvedBy",
        scopedSlots: {
          customRender: "approvalApprover"
        }
      }, {
        title: this.$t("recipe.comment"),
        dataIndex: "comment",
        key: "comment"
      }, {
        title: this.$t("recipe.decidedAt"),
        dataIndex: "decidedAt",
        key: "decidedAt",
        scopedSlots: {
          customRender: "decidedAtRender"
        }
      }, {
        title: this.$t("recipe.action"),
        key: "actions",
        scopedSlots: {
          customRender: "approvalActions"
        },
        width: 160
      }],
      scheduleColumns: [{
        title: this.$t("recipe.scheduleName"),
        dataIndex: "name",
        key: "name"
      }, {
        title: this.$t("recipe.cron"),
        dataIndex: "cronExpression",
        key: "cronExpression"
      }, {
        title: this.$t("recipe.batchNo"),
        dataIndex: "batchNo",
        key: "batchNo"
      }, {
        title: this.$t("recipe.enabled"),
        dataIndex: "enabled",
        key: "enabled",
        scopedSlots: {
          customRender: "enabledRender"
        },
        width: 90
      }, {
        title: this.$t("recipe.lastRun"),
        dataIndex: "lastRunAt",
        key: "lastRunAt",
        scopedSlots: {
          customRender: "lastRunRender"
        }
      }, {
        title: this.$t("recipe.action"),
        key: "actions",
        scopedSlots: {
          customRender: "scheduleActions"
        },
        width: 90
      }],
      chainColumns: [{
        title: this.$t("recipe.executionDetail"),
        dataIndex: "executionUuid",
        key: "executionUuid"
      }, {
        title: this.$t("recipe.reason"),
        dataIndex: "reason",
        key: "reason"
      }]
    };
  },
  mounted: function(this: any) {
    this.loadRecipes();
  },
  methods: {
    loadRecipes: function(this: any) {
      return recipelifecycleMod.loadRecipes.apply(this, arguments as any);
    },
    normalizeRecipe: function(this: any, fieldValueSecondary?: any) {
      return recipemodelMod.normalizeRecipe.apply(this, arguments as any);
    },
    normalizeItem: function(this: any, fieldValueTertiary?: any, fieldValueQuaternary?: any) {
      return recipemodelMod.normalizeItem.apply(this, arguments as any);
    },
    openCreate: function(this: any) {
      return recipelifecycleMod.openCreate.apply(this, arguments as any);
    },
    openEdit: function(this: any, recordItem?: any) {
      return recipelifecycleMod.openEdit.apply(this, arguments as any);
    },
    closeEditor: function(this: any) {
      return recipelifecycleMod.closeEditor.apply(this, arguments as any);
    },
    openPointPicker: function(this: any) {
      this.feedbackTarget = null;
      this.$refs.deviceDataModel.showDataModal();
    },
    pickFeedbackPoint: function(this: any, fieldValueQuinary?: any) {
      this.feedbackTarget = fieldValueQuinary;
      this.$refs.deviceDataModel.showDataModal();
    },
    clearFeedbackPoint: function(this: any, feedbackPointKeyValue?: any) {
      feedbackPointKeyValue.feedbackPointKey = "";
      feedbackPointKeyValue.feedbackName = "";
    },
    onPointSelected: function(this: any, recordInfo?: any) {
      if (recordInfo && -1 === recordInfo.DeviceType && recordInfo.DeviceSN && recordInfo.uuid) {
        if (this.feedbackTarget) {
          var feedbackTargetValue = this.feedbackTarget;
          return this.feedbackTarget = null, recordInfo.DeviceSN !== feedbackTargetValue.deviceKey ? void this.$message.error(this.$t("recipe.feedbackDeviceMismatch")) : (this.$set(feedbackTargetValue, "feedbackPointKey", recordInfo.uuid), this.$set(feedbackTargetValue, "feedbackName", recordInfo.name), void this.$message.success(this.$t("recipe.feedbackPointSelected")));
        }
        this.draft.items.some(function(this: any, entryItemSecondary?: any) {
          return entryItemSecondary.deviceKey === recordInfo.DeviceSN && entryItemSecondary.pointKey === recordInfo.uuid;
        }) ? this.$message.warning(this.$t("recipe.parameterAlreadyAdded")) : this.draft.items.push(this.normalizeItem({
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
        }, this.draft.items.length));
      } else this.$message.error(this.$t("recipe.selectRealtimeVariable"));
    },
    removeParameter: function(this: any, keyValue?: any) {
      this.draft.items = this.draft.items.filter(function(this: any, entryItemTertiary?: any) {
        return entryItemTertiary._key !== keyValue._key;
      });
      this.draft.items.forEach(function(this: any, entryItemQuaternary?: any, itemIndex?: any) {
        entryItemQuaternary.order = itemIndex + 1;
      });
    },
    validateDraft: function(this: any) {
      return recipemodelMod.validateDraft.apply(this, arguments as any);
    },
    ensureSuccess: function(this: any, response?: any) {
      var selectedValueDenary = response && response.data ? response.data : response;
      if (!selectedValueDenary || selectedValueDenary.code !== 0 && selectedValueDenary.code !== 200) throw new Error(selectedValueDenary && selectedValueDenary.msg || this.$t("recipe.operationFailed"));
      return selectedValueDenary;
    },
    saveRecipe: function(this: any) {
      return recipelifecycleMod.saveRecipe.apply(this, arguments as any);
    },
    publish: function(this: any, recordEntry?: any) {
      return recipelifecycleMod.publish.apply(this, arguments as any);
    },
    download: function(this: any, draftValue?: any) {
      this.currentDownloadRecipe = draftValue;
      this.downloadBatchNo = draftValue.draft && draftValue.draft.batchNo || "";
      this.batchVisible = true;
    },
    confirmDownload: function(this: any) {
      var componentInstanceSeptenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any) {
        var currentValueNonary: any, currentValueDenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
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
              return iteratorStateTertiary.t1 = iteratorStateTertiary.sent, currentValueDenary = iteratorStateTertiary.t0.ensureSuccess.call(iteratorStateTertiary.t0, iteratorStateTertiary.t1).data, componentInstanceSeptenary.$message[currentValueDenary && currentValueDenary.failed ? "warning" : "success"](currentValueDenary && currentValueDenary.failed ? componentInstanceSeptenary.$t("recipe.downloadFailed") : componentInstanceSeptenary.$t("recipe.downloaded")), iteratorStateTertiary.next = 13, componentInstanceSeptenary.loadRecipes();
            case 13:
              iteratorStateTertiary.next = 18;
              break;
            case 15:
              iteratorStateTertiary.prev = 15;
              iteratorStateTertiary.t2 = iteratorStateTertiary.catch(4);
              componentInstanceSeptenary.$message.error(iteratorStateTertiary.t2.message || componentInstanceSeptenary.$t("recipe.downloadFailed"));
            case 18:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuaternary, null, [[4, 15]]);
      }))();
    },
    showExecutions: function(this: any, entityRecord?: any) {
      var componentInstanceOctonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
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
              componentInstanceOctonary.$message.error(iteratorStateQuaternary.t3.message || componentInstanceOctonary.$t("recipe.recordLoadFailed"));
            case 17:
              return iteratorStateQuaternary.prev = 17, componentInstanceOctonary.executionLoading = false, iteratorStateQuaternary.finish(17);
            case 20:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueQuinary, null, [[3, 14, 17, 20]]);
      }))();
    },
    showExecutionDetail: function(this: any, optionRecord?: any) {
      var componentInstanceNonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(this: any) {
        var currentValueAuxiliary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuinary?: any) {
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
              componentInstanceNonary.$message.error(iteratorStateQuinary.t2.message || componentInstanceNonary.$t("recipe.recordLoadFailed"));
            case 17:
              return iteratorStateQuinary.prev = 17, componentInstanceNonary.detailLoading = false, iteratorStateQuinary.finish(17);
            case 20:
            case "end":
              return iteratorStateQuinary.stop();
          }
        }, resolveValueSenary, null, [[4, 13, 17, 20]]);
      }))();
    },
    showVersions: function(this: any, currentRecord?: any) {
      return recipeapprovalsMod.showVersions.apply(this, arguments as any);
    },
    rollback: function(this: any, selectedRecord?: any) {
      return recipelifecycleMod.rollback.apply(this, arguments as any);
    },
    saveBlob: function(this: any, responseSecondary?: any, fieldValueSenary?: any) {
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
    },
    downloadTemplate: function(this: any) {
      var componentInstanceAlternate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(this: any) {
        var currentValueBackup: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateOctonary?: any) {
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
              componentInstanceAlternate.$message.error(iteratorStateOctonary.t0.message || componentInstanceAlternate.$t("recipe.operationFailed"));
            case 10:
            case "end":
              return iteratorStateOctonary.stop();
          }
        }, resolveValueNonary, null, [[0, 7]]);
      }))();
    },
    openImport: function(this: any) {
      this.$refs.excelInput.value = "";
      this.$refs.excelInput.click();
    },
    onImportFile: function(this: any, event?: any) {
      var componentInstanceBackup = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(this: any) {
        var currentValueCached: any, currentValueCandidate: any, currentValueCaptured: any, currentValueCombined: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateNonary?: any) {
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
              componentInstanceBackup.$message.success(componentInstanceBackup.$t("recipe.importSuccess"));
              iteratorStateNonary.next = 21;
              break;
            case 18:
              iteratorStateNonary.prev = 18;
              iteratorStateNonary.t2 = iteratorStateNonary.catch(3);
              componentInstanceBackup.$message.error(iteratorStateNonary.t2.message || componentInstanceBackup.$t("recipe.importFailed"));
            case 21:
            case "end":
              return iteratorStateNonary.stop();
          }
        }, resolveValueDenary, null, [[3, 18]]);
      }))();
    },
    exportRecipe: function(this: any, recordItemTertiary?: any) {
      var componentInstanceCached = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(this: any) {
        var currentValueCompact: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateDenary?: any) {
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
              componentInstanceCached.$message.error(iteratorStateDenary.t0.message || componentInstanceCached.$t("recipe.operationFailed"));
            case 10:
            case "end":
              return iteratorStateDenary.stop();
          }
        }, resolveValueAuxiliary, null, [[0, 7]]);
      }))();
    },
    showChainReport: function(this: any) {
      return recipeapprovalsMod.showChainReport.apply(this, arguments as any);
    },
    showApprovals: function(this: any, recordItemQuaternary?: any) {
      return recipeapprovalsMod.showApprovals.apply(this, arguments as any);
    },
    decideApproval: function(this: any, versionUuidValue?: any, fieldValueSeptenary?: any) {
      return recipeapprovalsMod.decideApproval.apply(this, arguments as any);
    },
    showSchedules: function(this: any, fieldValueOctonary?: any) {
      return recipeschedulesMod.showSchedules.apply(this, arguments as any);
    },
    refreshSchedules: function(this: any) {
      return recipeschedulesMod.refreshSchedules.apply(this, arguments as any);
    },
    openScheduleCreate: function(this: any) {
      return recipeschedulesMod.openScheduleCreate.apply(this, arguments as any);
    },
    saveSchedule: function(this: any) {
      return recipeschedulesMod.saveSchedule.apply(this, arguments as any);
    },
    toggleSchedule: function(this: any, recordItemQuinary?: any, fieldValueNonary?: any) {
      return recipeschedulesMod.toggleSchedule.apply(this, arguments as any);
    },
    removeSchedule: function(this: any, recordItemSenary?: any) {
      return recipeschedulesMod.removeSchedule.apply(this, arguments as any);
    },
    recipeVerifyLabel: function(this: any, recordItemSeptenary?: any) {
      return recordItemSeptenary.value ? recordItemSeptenary.verified ? this.$t("recipe.verified") : this.$t("recipe.verifyNo") : "-";
    },
    statusText: function(this: any, fieldValueDenary?: any) {
      return fieldValueDenary === 1 ? this.$t("recipe.published") : fieldValueDenary === 5 ? this.$t("recipe.approvePending") : fieldValueDenary === 2 ? this.$t("recipe.failed") : fieldValueDenary === 4 ? this.$t("recipe.running") : this.$t("recipe.draft");
    },
    statusColor: function(this: any, fieldValueAuxiliary?: any) {
      return fieldValueAuxiliary === 1 ? "green" : fieldValueAuxiliary === 2 ? "red" : fieldValueAuxiliary === 5 ? "blue" : fieldValueAuxiliary === 4 ? "cyan" : "orange";
    },
    executionStatus: function(this: any, fieldValueAlternate?: any) {
      return fieldValueAlternate === 3 ? this.$t("recipe.success") : fieldValueAlternate === 2 ? this.$t("recipe.failed") : this.$t("recipe.running");
    },
    formatDate: function(this: any, fieldValueBackup?: any) {
      return fieldValueBackup ? dateFormat.formatDateTimeValue(fieldValueBackup, "yyyy-MM-dd hh:mm:ss") : "-";
    },
    confirmRemove: function(this: any, fieldValueCached?: any) {
      return recipelifecycleMod.confirmRemove.apply(this, arguments as any);
    },
    remove: function(this: any, recordItemOctonary?: any) {
      return recipelifecycleMod.remove.apply(this, arguments as any);
    },
  }
});
</script>
<style src="@/styles/views/device/DataRecipe.css"></style>

