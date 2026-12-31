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

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import moment from "moment";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as cronEditorI18nModule from "@/locales/CronEditorI18n";
const computedValue = moment;
var componentOptions = {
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
    data: function () {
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
      modeOptions: function () {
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
      weekdayOptions: function () {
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
      hhmm: function () {
        var selectedValue = this.timeValue ? computedValue.a(this.timeValue) : computedValue.a("09:00", "HH:mm");
        return {
          h: selectedValue.hour(),
          m: selectedValue.minute()
        };
      },
      expression: function () {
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
            var selectedValueSecondary = this.weekdays && this.weekdays.length ? toConsumableArray(this.weekdays).sort(function (leftItem, leftItemSecondary) {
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
        handler: function (itemValue) {
          !this.internalUpdate && itemValue && this.applyExpression(itemValue);
        }
      },
      expression: function (currentValue) {
        var componentInstance = this;
        this.internalUpdate || (this.internalUpdate = true, this.$emit("input", currentValue), this.$nextTick(function () {
          componentInstance.internalUpdate = false;
        }));
      }
    },
    methods: {
      onModeChange: function (fieldValue) {
        this.mode = fieldValue;
      },
      applyExpression: function (entryValue) {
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
            var derivedListSecondary = selectedValueQuaternary.split(",").map(Number).filter(function (entryItem) {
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
  componentOptionsSecondary = componentNormalizer.normalizeComponent(componentOptions, function () {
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
    }, componentInstanceSecondary._l(componentInstanceSecondary.modeOptions, function (recordItemSecondary) {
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
        callback: function (dataValue) {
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
        callback: function (optionValue) {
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
        callback: function (inputValue) {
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
        callback: function (resultValue) {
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
        callback: function (cellValue) {
          componentInstanceSecondary.weekdays = cellValue;
        },
        expression: "weekdays"
      }
    }, componentInstanceSecondary._l(componentInstanceSecondary.weekdayOptions, function (recordData) {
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
        callback: function (rowValue) {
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
        callback: function (payloadValue) {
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
export default {
  name: "DataRecipeManager",
  components: {
    deviceDataModel: DeviceDataModelComponent,
    cronEditor: componentOptionsSecondary
  },
  data: function () {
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
  mounted: function () {
    this.loadRecipes();
  },
  methods: {
    loadRecipes: function () {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue, currentValueSecondary, currentValueTertiary;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstanceTertiary.loading = true, prevValue.prev = 1, prevValue.next = 4, dataRecipeApi.dataRecipeList();
            case 4:
              if (localValue = prevValue.sent, (currentValueSecondary = localValue && localValue.data ? localValue.data : localValue) && (currentValueSecondary.code === 0 || currentValueSecondary.code === 200)) {
                prevValue.next = 8;
                break;
              }
              throw new Error(currentValueSecondary && currentValueSecondary.msg || componentInstanceTertiary.$t("recipe.listFailed"));
            case 8:
              currentValueTertiary = Array.isArray(currentValueSecondary.data) ? currentValueSecondary.data : Array.isArray(currentValueSecondary.list) ? currentValueSecondary.list : [];
              componentInstanceTertiary.recipes = currentValueTertiary.map(componentInstanceTertiary.normalizeRecipe);
              prevValue.next = 16;
              break;
            case 12:
              prevValue.prev = 12;
              prevValue.t0 = prevValue.catch(1);
              componentInstanceTertiary.recipes = [];
              componentInstanceTertiary.$message.error(prevValue.t0.message || componentInstanceTertiary.$t("recipe.listFailed"));
            case 16:
              return prevValue.prev = 16, componentInstanceTertiary.loading = false, prevValue.finish(16);
            case 19:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 12, 16, 19]]);
      }))();
    },
    normalizeRecipe: function (fieldValueSecondary) {
      var selectedValueQuinary = fieldValueSecondary || {},
        selectedValueSenary = selectedValueQuinary.draft || selectedValueQuinary.Draft || {};
      if ("string" == typeof selectedValueSenary) try {
        selectedValueSenary = JSON.parse(selectedValueSenary);
      } catch (currentValueQuaternary) {
        selectedValueSenary = {};
      }
      var selectedValueSeptenary = Array.isArray(selectedValueSenary.items) ? selectedValueSenary.items : Array.isArray(selectedValueSenary.Items) ? selectedValueSenary.Items : [],
        selectedValueOctonary = selectedValueQuinary.recipeNo || selectedValueQuinary.RecipeNo || selectedValueSenary.recipeNo || selectedValueSenary.RecipeNo || "";
      return Object.assign({}, selectedValueQuinary, {
        uuid: selectedValueQuinary.uuid || selectedValueQuinary.UUID || selectedValueQuinary.RecipeUuid || selectedValueQuinary.recipeUuid,
        name: selectedValueQuinary.name || selectedValueQuinary.Name || "",
        recipeNo: selectedValueOctonary,
        description: selectedValueQuinary.description || selectedValueQuinary.Description || "",
        status: void 0 !== selectedValueQuinary.status ? selectedValueQuinary.status : selectedValueQuinary.Status || 0,
        publishedVersion: void 0 !== selectedValueQuinary.publishedVersion ? selectedValueQuinary.publishedVersion : selectedValueQuinary.PublishedVersion || 0,
        requireApproval: void 0 !== selectedValueQuinary.requireApproval ? !!selectedValueQuinary.requireApproval : !!selectedValueQuinary.RequireApproval,
        approvalStatus: void 0 !== selectedValueQuinary.approvalStatus ? selectedValueQuinary.approvalStatus : selectedValueQuinary.ApprovalStatus || 0,
        updatedAt: selectedValueQuinary.updatedAt || selectedValueQuinary.UpdatedAt,
        draft: Object.assign({}, selectedValueSenary, {
          recipeNo: selectedValueOctonary,
          version: selectedValueSenary.version || selectedValueSenary.Version || selectedValueQuinary.publishedVersion || selectedValueQuinary.PublishedVersion || "",
          requireApproval: void 0 !== selectedValueSenary.requireApproval ? !!selectedValueSenary.requireApproval : !!selectedValueQuinary.RequireApproval,
          batchNo: selectedValueSenary.batchNo || "",
          items: selectedValueSeptenary.map(this.normalizeItem)
        })
      });
    },
    normalizeItem: function (fieldValueTertiary, fieldValueQuaternary) {
      var selectedValueNonary = fieldValueTertiary || {};
      return Object.assign({}, selectedValueNonary, {
        _key: selectedValueNonary._key || "".concat(selectedValueNonary.deviceKey || selectedValueNonary.DeviceKey || selectedValueNonary.deviceUuid || selectedValueNonary.DeviceUuid || "point", "-").concat(selectedValueNonary.pointKey || selectedValueNonary.PointKey || fieldValueQuaternary, "-").concat(fieldValueQuaternary),
        parameterName: selectedValueNonary.parameterName || selectedValueNonary.ParameterName || selectedValueNonary.dataName || selectedValueNonary.DataName || "",
        deviceName: selectedValueNonary.deviceName || selectedValueNonary.DeviceName || "",
        deviceKey: selectedValueNonary.deviceKey || selectedValueNonary.DeviceKey || selectedValueNonary.deviceUuid || selectedValueNonary.DeviceUuid || "",
        dataName: selectedValueNonary.dataName || selectedValueNonary.DataName || selectedValueNonary.pointKey || selectedValueNonary.PointKey || "",
        pointKey: selectedValueNonary.pointKey || selectedValueNonary.PointKey || selectedValueNonary.dataUuid || selectedValueNonary.DataUuid || "",
        value: void 0 !== selectedValueNonary.value ? selectedValueNonary.value : selectedValueNonary.Value || "",
        unit: selectedValueNonary.unit || selectedValueNonary.Unit || "",
        minimumValue: selectedValueNonary.minimumValue || selectedValueNonary.MinimumValue || "",
        maximumValue: selectedValueNonary.maximumValue || selectedValueNonary.MaximumValue || "",
        verify: void 0 !== selectedValueNonary.verify ? !!selectedValueNonary.verify : !!selectedValueNonary.Verify,
        feedbackPointKey: selectedValueNonary.feedbackPointKey || selectedValueNonary.FeedbackPointKey || "",
        feedbackName: selectedValueNonary.feedbackName || "",
        tolerance: void 0 !== selectedValueNonary.tolerance ? selectedValueNonary.tolerance : selectedValueNonary.Tolerance || 0,
        verifyDelayMs: Number(selectedValueNonary.verifyDelayMs || selectedValueNonary.VerifyDelayMs || 500),
        timeoutMs: Number(selectedValueNonary.timeoutMs || selectedValueNonary.TimeoutMs || 1000),
        retryCount: Number(selectedValueNonary.retryCount || selectedValueNonary.RetryCount || 1),
        order: selectedValueNonary.order || selectedValueNonary.Order || fieldValueQuaternary + 1
      });
    },
    openCreate: function () {
      this.editing = false;
      this.editingUuid = "";
      this.draft = {
        name: "",
        recipeNo: "",
        description: "",
        version: "",
        stopOnError: true,
        requireApproval: false,
        items: []
      };
      this.editorVisible = true;
    },
    openEdit: function (recordItem) {
      this.editing = true;
      this.editingUuid = recordItem.uuid;
      this.draft = Object.assign({
        name: "",
        recipeNo: "",
        description: "",
        version: "",
        stopOnError: true,
        requireApproval: false,
        items: []
      }, JSON.parse(JSON.stringify(recordItem.draft || {})));
      this.draft.items = (this.draft.items || []).map(this.normalizeItem);
      this.editorVisible = true;
    },
    closeEditor: function () {
      this.saving || (this.editorVisible = false);
    },
    openPointPicker: function () {
      this.feedbackTarget = null;
      this.$refs.deviceDataModel.showDataModal();
    },
    pickFeedbackPoint: function (fieldValueQuinary) {
      this.feedbackTarget = fieldValueQuinary;
      this.$refs.deviceDataModel.showDataModal();
    },
    clearFeedbackPoint: function (feedbackPointKeyValue) {
      feedbackPointKeyValue.feedbackPointKey = "";
      feedbackPointKeyValue.feedbackName = "";
    },
    onPointSelected: function (recordInfo) {
      if (recordInfo && -1 === recordInfo.DeviceType && recordInfo.DeviceSN && recordInfo.uuid) {
        if (this.feedbackTarget) {
          var feedbackTargetValue = this.feedbackTarget;
          return this.feedbackTarget = null, recordInfo.DeviceSN !== feedbackTargetValue.deviceKey ? void this.$message.error(this.$t("recipe.feedbackDeviceMismatch")) : (this.$set(feedbackTargetValue, "feedbackPointKey", recordInfo.uuid), this.$set(feedbackTargetValue, "feedbackName", recordInfo.name), void this.$message.success(this.$t("recipe.feedbackPointSelected")));
        }
        this.draft.items.some(function (entryItemSecondary) {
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
    removeParameter: function (keyValue) {
      this.draft.items = this.draft.items.filter(function (entryItemTertiary) {
        return entryItemTertiary._key !== keyValue._key;
      });
      this.draft.items.forEach(function (entryItemQuaternary, itemIndex) {
        entryItemQuaternary.order = itemIndex + 1;
      });
    },
    validateDraft: function () {
      var componentInstanceQuaternary = this;
      if (!this.draft.name.trim()) throw new Error(this.$t("recipe.enterName"));
      if (!String(this.draft.version || "").trim()) throw new Error(this.$t("recipe.enterVersion"));
      if (!this.draft.items.length) throw new Error(this.$t("recipe.addParameterFirst"));
      this.draft.items.forEach(function (entryItemQuinary, itemIndexSecondary) {
        if (!entryItemQuinary.deviceKey || !entryItemQuinary.pointKey) throw new Error(componentInstanceQuaternary.$t("recipe.missingBinding", {
          index: itemIndexSecondary + 1
        }));
        if ("" === entryItemQuinary.value || null === entryItemQuinary.value || void 0 === entryItemQuinary.value) throw new Error(componentInstanceQuaternary.$t("recipe.missingSetpoint", {
          name: entryItemQuinary.parameterName || entryItemQuinary.dataName
        }));
        if ("" !== entryItemQuinary.minimumValue && Number(entryItemQuinary.value) < Number(entryItemQuinary.minimumValue)) throw new Error(componentInstanceQuaternary.$t("recipe.belowMinimum", {
          name: entryItemQuinary.parameterName
        }));
        if ("" !== entryItemQuinary.maximumValue && Number(entryItemQuinary.value) > Number(entryItemQuinary.maximumValue)) throw new Error(componentInstanceQuaternary.$t("recipe.aboveMaximum", {
          name: entryItemQuinary.parameterName
        }));
        if (Number(entryItemQuinary.tolerance || 0) < 0) throw new Error(componentInstanceQuaternary.$t("recipe.invalidTolerance"));
        if (Number(entryItemQuinary.verifyDelayMs || 0) < 0 || Number(entryItemQuinary.verifyDelayMs || 0) > 5000) throw new Error(componentInstanceQuaternary.$t("recipe.invalidVerifyDelay"));
        if (Number(entryItemQuinary.timeoutMs || 0) < 0 || Number(entryItemQuinary.timeoutMs || 0) > 30000) throw new Error(componentInstanceQuaternary.$t("recipe.invalidTimeout"));
        if (Number(entryItemQuinary.retryCount || 0) < 0 || Number(entryItemQuinary.retryCount || 0) > 5) throw new Error(componentInstanceQuaternary.$t("recipe.invalidRetry"));
      });
    },
    ensureSuccess: function (response) {
      var selectedValueDenary = response && response.data ? response.data : response;
      if (!selectedValueDenary || selectedValueDenary.code !== 0 && selectedValueDenary.code !== 200) throw new Error(selectedValueDenary && selectedValueDenary.msg || this.$t("recipe.operationFailed"));
      return selectedValueDenary;
    },
    saveRecipe: function () {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
        var currentValueQuinary, currentValueSenary, currentValueSeptenary;
        return regeneratorRuntime.a().wrap(function (iteratorState) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              iteratorState.prev = 0;
              componentInstanceQuinary.validateDraft();
              iteratorState.next = 8;
              break;
            case 4:
              return iteratorState.prev = 4, iteratorState.t0 = iteratorState.catch(0), componentInstanceQuinary.$message.error(iteratorState.t0.message), iteratorState.abrupt("return");
            case 8:
              if (currentValueQuinary = {
                name: componentInstanceQuinary.draft.name.trim(),
                recipeNo: String(componentInstanceQuinary.draft.recipeNo || "").trim(),
                description: componentInstanceQuinary.draft.description,
                version: String(componentInstanceQuinary.draft.version || "").trim(),
                stopOnError: componentInstanceQuinary.draft.stopOnError,
                requireApproval: !!componentInstanceQuinary.draft.requireApproval,
                batchNo: componentInstanceQuinary.draft.batchNo || "",
                items: componentInstanceQuinary.draft.items.map(function (entryItemSenary, itemIndexTertiary) {
                  return {
                    parameterName: entryItemSenary.parameterName || entryItemSenary.dataName,
                    deviceName: entryItemSenary.deviceName,
                    dataName: entryItemSenary.dataName,
                    deviceKey: entryItemSenary.deviceKey,
                    pointKey: entryItemSenary.pointKey,
                    value: String(entryItemSenary.value),
                    unit: entryItemSenary.unit,
                    minimumValue: entryItemSenary.minimumValue,
                    maximumValue: entryItemSenary.maximumValue,
                    verify: !!entryItemSenary.verify,
                    feedbackPointKey: entryItemSenary.feedbackPointKey,
                    tolerance: Number(entryItemSenary.tolerance || 0),
                    verifyDelayMs: Number(entryItemSenary.verifyDelayMs || 0),
                    timeoutMs: Number(entryItemSenary.timeoutMs || 0),
                    retryCount: Number(entryItemSenary.retryCount || 0),
                    order: itemIndexTertiary + 1
                  };
                })
              }, componentInstanceQuinary.saving = true, iteratorState.prev = 10, !componentInstanceQuinary.editing) {
                iteratorState.next = 17;
                break;
              }
              return iteratorState.next = 14, dataRecipeApi.dataRecipeSave(componentInstanceQuinary.editingUuid, currentValueQuinary);
            case 14:
              iteratorState.t1 = iteratorState.sent;
              iteratorState.next = 20;
              break;
            case 17:
              return iteratorState.next = 19, dataRecipeApi.dataRecipeCreate(currentValueQuinary);
            case 19:
              iteratorState.t1 = iteratorState.sent;
            case 20:
              return currentValueSenary = iteratorState.t1, currentValueSeptenary = componentInstanceQuinary.ensureSuccess(currentValueSenary), componentInstanceQuinary.$message.success(currentValueSeptenary && currentValueSeptenary.msg || componentInstanceQuinary.$t("recipe.saved")), componentInstanceQuinary.editorVisible = false, iteratorState.next = 26, componentInstanceQuinary.loadRecipes();
            case 26:
              iteratorState.next = 31;
              break;
            case 28:
              iteratorState.prev = 28;
              iteratorState.t2 = iteratorState.catch(10);
              componentInstanceQuinary.$message.error(iteratorState.t2.message || componentInstanceQuinary.$t("recipe.saveFailed"));
            case 31:
              return iteratorState.prev = 31, componentInstanceQuinary.saving = false, iteratorState.finish(31);
            case 34:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[0, 4], [10, 28, 31, 34]]);
      }))();
    },
    publish: function (recordEntry) {
      var componentInstanceSenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary() {
        var currentValueOctonary;
        return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              if (!(currentValueOctonary = recordEntry.draft && recordEntry.draft.version) || String(currentValueOctonary) !== String(recordEntry.publishedVersion || "")) {
                iteratorStateSecondary.next = 4;
                break;
              }
              return componentInstanceSenary.$message.warning(componentInstanceSenary.$t("recipe.publishSameVersion")), iteratorStateSecondary.abrupt("return");
            case 4:
              return iteratorStateSecondary.prev = 4, iteratorStateSecondary.t0 = componentInstanceSenary, iteratorStateSecondary.next = 8, dataRecipeApi.dataRecipePublish(recordEntry.uuid);
            case 8:
              return iteratorStateSecondary.t1 = iteratorStateSecondary.sent, iteratorStateSecondary.t0.ensureSuccess.call(iteratorStateSecondary.t0, iteratorStateSecondary.t1), componentInstanceSenary.$message.success(componentInstanceSenary.$t("recipe.publishSuccess")), iteratorStateSecondary.next = 13, componentInstanceSenary.loadRecipes();
            case 13:
              iteratorStateSecondary.next = 18;
              break;
            case 15:
              iteratorStateSecondary.prev = 15;
              iteratorStateSecondary.t2 = iteratorStateSecondary.catch(4);
              componentInstanceSenary.$message.error(iteratorStateSecondary.t2.message || componentInstanceSenary.$t("recipe.publishFailed"));
            case 18:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[4, 15]]);
      }))();
    },
    download: function (draftValue) {
      this.currentDownloadRecipe = draftValue;
      this.downloadBatchNo = draftValue.draft && draftValue.draft.batchNo || "";
      this.batchVisible = true;
    },
    confirmDownload: function () {
      var componentInstanceSeptenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary() {
        var currentValueNonary, currentValueDenary;
        return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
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
    showExecutions: function (entityRecord) {
      var componentInstanceOctonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary() {
        return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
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
    showExecutionDetail: function (optionRecord) {
      var componentInstanceNonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary() {
        var currentValueAuxiliary;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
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
    showVersions: function (currentRecord) {
      var componentInstanceDenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary() {
        var currentValueAlternate;
        return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
          for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
            case 0:
              return componentInstanceDenary.currentVersionRecipe = currentRecord, componentInstanceDenary.versionVisible = true, componentInstanceDenary.versionLoading = true, iteratorStateSenary.prev = 3, iteratorStateSenary.t0 = componentInstanceDenary, iteratorStateSenary.next = 7, dataRecipeApi.dataRecipeVersions(currentRecord.uuid);
            case 7:
              iteratorStateSenary.t1 = iteratorStateSenary.sent;
              currentValueAlternate = iteratorStateSenary.t0.ensureSuccess.call(iteratorStateSenary.t0, iteratorStateSenary.t1);
              componentInstanceDenary.versions = currentValueAlternate.data || [];
              iteratorStateSenary.next = 16;
              break;
            case 12:
              iteratorStateSenary.prev = 12;
              iteratorStateSenary.t2 = iteratorStateSenary.catch(3);
              componentInstanceDenary.versions = [];
              componentInstanceDenary.$message.error(iteratorStateSenary.t2.message || componentInstanceDenary.$t("recipe.listFailed"));
            case 16:
              return iteratorStateSenary.prev = 16, componentInstanceDenary.versionLoading = false, iteratorStateSenary.finish(16);
            case 19:
            case "end":
              return iteratorStateSenary.stop();
          }
        }, resolveValueSeptenary, null, [[3, 12, 16, 19]]);
      }))();
    },
    rollback: function (selectedRecord) {
      var componentInstanceAuxiliary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary() {
        return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
          for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
            case 0:
              if (componentInstanceAuxiliary.currentVersionRecipe) {
                iteratorStateSeptenary.next = 2;
                break;
              }
              return iteratorStateSeptenary.abrupt("return");
            case 2:
              return iteratorStateSeptenary.prev = 2, iteratorStateSeptenary.t0 = componentInstanceAuxiliary, iteratorStateSeptenary.next = 6, dataRecipeApi.dataRecipeRollback(componentInstanceAuxiliary.currentVersionRecipe.uuid, selectedRecord.uuid);
            case 6:
              return iteratorStateSeptenary.t1 = iteratorStateSeptenary.sent, iteratorStateSeptenary.t0.ensureSuccess.call(iteratorStateSeptenary.t0, iteratorStateSeptenary.t1), componentInstanceAuxiliary.$message.success(componentInstanceAuxiliary.$t("recipe.rollback") + " " + componentInstanceAuxiliary.$t("recipe.publishSuccess")), componentInstanceAuxiliary.versionVisible = false, iteratorStateSeptenary.next = 12, componentInstanceAuxiliary.loadRecipes();
            case 12:
              iteratorStateSeptenary.next = 17;
              break;
            case 14:
              iteratorStateSeptenary.prev = 14;
              iteratorStateSeptenary.t2 = iteratorStateSeptenary.catch(2);
              componentInstanceAuxiliary.$message.error(iteratorStateSeptenary.t2.message || componentInstanceAuxiliary.$t("recipe.operationFailed"));
            case 17:
            case "end":
              return iteratorStateSeptenary.stop();
          }
        }, resolveValueOctonary, null, [[2, 14]]);
      }))();
    },
    saveBlob: function (responseSecondary, fieldValueSenary) {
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
    downloadTemplate: function () {
      var componentInstanceAlternate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary() {
        var currentValueBackup;
        return regeneratorRuntime.a().wrap(function (iteratorStateOctonary) {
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
    openImport: function () {
      this.$refs.excelInput.value = "";
      this.$refs.excelInput.click();
    },
    onImportFile: function (event) {
      var componentInstanceBackup = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary() {
        var currentValueCached, currentValueCandidate, currentValueCaptured, currentValueCombined;
        return regeneratorRuntime.a().wrap(function (iteratorStateNonary) {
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
    exportRecipe: function (recordItemTertiary) {
      var componentInstanceCached = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary() {
        var currentValueCompact;
        return regeneratorRuntime.a().wrap(function (iteratorStateDenary) {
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
    showChainReport: function () {
      var componentInstanceCandidate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate() {
        return regeneratorRuntime.a().wrap(function (iteratorStateAuxiliary) {
          for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
            case 0:
              return componentInstanceCandidate.chainVisible = true, componentInstanceCandidate.chainReport = {}, iteratorStateAuxiliary.prev = 2, iteratorStateAuxiliary.t1 = componentInstanceCandidate, iteratorStateAuxiliary.next = 6, dataRecipeApi.dataRecipeVerifyChain();
            case 6:
              if (iteratorStateAuxiliary.t2 = iteratorStateAuxiliary.sent, iteratorStateAuxiliary.t0 = iteratorStateAuxiliary.t1.ensureSuccess.call(iteratorStateAuxiliary.t1, iteratorStateAuxiliary.t2).data, iteratorStateAuxiliary.t0) {
                iteratorStateAuxiliary.next = 10;
                break;
              }
              iteratorStateAuxiliary.t0 = {};
            case 10:
              componentInstanceCandidate.chainReport = iteratorStateAuxiliary.t0;
              iteratorStateAuxiliary.next = 16;
              break;
            case 13:
              iteratorStateAuxiliary.prev = 13;
              iteratorStateAuxiliary.t3 = iteratorStateAuxiliary.catch(2);
              componentInstanceCandidate.$message.error(iteratorStateAuxiliary.t3.message || componentInstanceCandidate.$t("recipe.operationFailed"));
            case 16:
            case "end":
              return iteratorStateAuxiliary.stop();
          }
        }, resolveValueAlternate, null, [[2, 13]]);
      }))();
    },
    showApprovals: function (recordItemQuaternary) {
      var componentInstanceCaptured = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup() {
        return regeneratorRuntime.a().wrap(function (iteratorStateAlternate) {
          for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
            case 0:
              return componentInstanceCaptured.currentApprovalRecipe = recordItemQuaternary, componentInstanceCaptured.approvalVisible = true, componentInstanceCaptured.approvalLoading = true, iteratorStateAlternate.prev = 3, iteratorStateAlternate.t1 = componentInstanceCaptured, iteratorStateAlternate.next = 7, dataRecipeApi.dataRecipeApprovals(recordItemQuaternary.uuid);
            case 7:
              if (iteratorStateAlternate.t2 = iteratorStateAlternate.sent, iteratorStateAlternate.t0 = iteratorStateAlternate.t1.ensureSuccess.call(iteratorStateAlternate.t1, iteratorStateAlternate.t2).data, iteratorStateAlternate.t0) {
                iteratorStateAlternate.next = 11;
                break;
              }
              iteratorStateAlternate.t0 = [];
            case 11:
              componentInstanceCaptured.approvals = iteratorStateAlternate.t0;
              iteratorStateAlternate.next = 18;
              break;
            case 14:
              iteratorStateAlternate.prev = 14;
              iteratorStateAlternate.t3 = iteratorStateAlternate.catch(3);
              componentInstanceCaptured.approvals = [];
              componentInstanceCaptured.$message.error(iteratorStateAlternate.t3.message || componentInstanceCaptured.$t("recipe.operationFailed"));
            case 18:
              return iteratorStateAlternate.prev = 18, componentInstanceCaptured.approvalLoading = false, iteratorStateAlternate.finish(18);
            case 21:
            case "end":
              return iteratorStateAlternate.stop();
          }
        }, resolveValueBackup, null, [[3, 14, 18, 21]]);
      }))();
    },
    decideApproval: function (versionUuidValue, fieldValueSeptenary) {
      var componentInstanceCombined = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached() {
        return regeneratorRuntime.a().wrap(function (iteratorStateBackup) {
          for (;;) switch (iteratorStateBackup.prev = iteratorStateBackup.next) {
            case 0:
              if (componentInstanceCombined.currentApprovalRecipe) {
                iteratorStateBackup.next = 2;
                break;
              }
              return iteratorStateBackup.abrupt("return");
            case 2:
              return iteratorStateBackup.prev = 2, iteratorStateBackup.t0 = componentInstanceCombined, iteratorStateBackup.next = 6, dataRecipeApi.dataRecipeApprove(componentInstanceCombined.currentApprovalRecipe.uuid, versionUuidValue.versionUuid, fieldValueSeptenary, "");
            case 6:
              return iteratorStateBackup.t1 = iteratorStateBackup.sent, iteratorStateBackup.t0.ensureSuccess.call(iteratorStateBackup.t0, iteratorStateBackup.t1), componentInstanceCombined.$message.success(componentInstanceCombined.$t("recipe.approveSuccess")), iteratorStateBackup.t3 = componentInstanceCombined, iteratorStateBackup.next = 12, dataRecipeApi.dataRecipeApprovals(componentInstanceCombined.currentApprovalRecipe.uuid);
            case 12:
              if (iteratorStateBackup.t4 = iteratorStateBackup.sent, iteratorStateBackup.t2 = iteratorStateBackup.t3.ensureSuccess.call(iteratorStateBackup.t3, iteratorStateBackup.t4).data, iteratorStateBackup.t2) {
                iteratorStateBackup.next = 16;
                break;
              }
              iteratorStateBackup.t2 = [];
            case 16:
              return componentInstanceCombined.approvals = iteratorStateBackup.t2, iteratorStateBackup.next = 19, componentInstanceCombined.loadRecipes();
            case 19:
              iteratorStateBackup.next = 24;
              break;
            case 21:
              iteratorStateBackup.prev = 21;
              iteratorStateBackup.t5 = iteratorStateBackup.catch(2);
              componentInstanceCombined.$message.error(iteratorStateBackup.t5.message || componentInstanceCombined.$t("recipe.operationFailed"));
            case 24:
            case "end":
              return iteratorStateBackup.stop();
          }
        }, resolveValueCached, null, [[2, 21]]);
      }))();
    },
    showSchedules: function (fieldValueOctonary) {
      var componentInstanceCompact = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate() {
        return regeneratorRuntime.a().wrap(function (iteratorStateCached) {
          for (;;) switch (iteratorStateCached.prev = iteratorStateCached.next) {
            case 0:
              return componentInstanceCompact.currentScheduleRecipe = fieldValueOctonary, componentInstanceCompact.scheduleVisible = true, iteratorStateCached.next = 4, componentInstanceCompact.refreshSchedules();
            case 4:
            case "end":
              return iteratorStateCached.stop();
          }
        }, resolveValueCandidate);
      }))();
    },
    refreshSchedules: function () {
      var componentInstanceComputed = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured() {
        return regeneratorRuntime.a().wrap(function (iteratorStateCandidate) {
          for (;;) switch (iteratorStateCandidate.prev = iteratorStateCandidate.next) {
            case 0:
              if (componentInstanceComputed.currentScheduleRecipe) {
                iteratorStateCandidate.next = 2;
                break;
              }
              return iteratorStateCandidate.abrupt("return");
            case 2:
              return componentInstanceComputed.scheduleLoading = true, iteratorStateCandidate.prev = 3, iteratorStateCandidate.t1 = componentInstanceComputed, iteratorStateCandidate.next = 7, dataRecipeApi.dataRecipeSchedules(componentInstanceComputed.currentScheduleRecipe.uuid);
            case 7:
              if (iteratorStateCandidate.t2 = iteratorStateCandidate.sent, iteratorStateCandidate.t0 = iteratorStateCandidate.t1.ensureSuccess.call(iteratorStateCandidate.t1, iteratorStateCandidate.t2).data, iteratorStateCandidate.t0) {
                iteratorStateCandidate.next = 11;
                break;
              }
              iteratorStateCandidate.t0 = [];
            case 11:
              componentInstanceComputed.schedules = iteratorStateCandidate.t0;
              iteratorStateCandidate.next = 18;
              break;
            case 14:
              iteratorStateCandidate.prev = 14;
              iteratorStateCandidate.t3 = iteratorStateCandidate.catch(3);
              componentInstanceComputed.schedules = [];
              componentInstanceComputed.$message.error(iteratorStateCandidate.t3.message || componentInstanceComputed.$t("recipe.operationFailed"));
            case 18:
              return iteratorStateCandidate.prev = 18, componentInstanceComputed.scheduleLoading = false, iteratorStateCandidate.finish(18);
            case 21:
            case "end":
              return iteratorStateCandidate.stop();
          }
        }, resolveValueCaptured, null, [[3, 14, 18, 21]]);
      }))();
    },
    openScheduleCreate: function () {
      this.scheduleDraft = {
        name: "",
        cronExpression: "0 0 9 * * *",
        batchNo: ""
      };
      this.scheduleEditorVisible = true;
    },
    saveSchedule: function () {
      var componentInstanceContextual = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCombined() {
        return regeneratorRuntime.a().wrap(function (iteratorStateCaptured) {
          for (;;) switch (iteratorStateCaptured.prev = iteratorStateCaptured.next) {
            case 0:
              if (componentInstanceContextual.currentScheduleRecipe) {
                iteratorStateCaptured.next = 2;
                break;
              }
              return iteratorStateCaptured.abrupt("return");
            case 2:
              if (componentInstanceContextual.scheduleDraft.cronExpression) {
                iteratorStateCaptured.next = 5;
                break;
              }
              return componentInstanceContextual.$message.error(componentInstanceContextual.$t("recipe.cronRequired")), iteratorStateCaptured.abrupt("return");
            case 5:
              return componentInstanceContextual.scheduleSaving = true, iteratorStateCaptured.prev = 6, iteratorStateCaptured.t0 = componentInstanceContextual, iteratorStateCaptured.next = 10, dataRecipeApi.dataRecipeScheduleCreate(componentInstanceContextual.currentScheduleRecipe.uuid, componentInstanceContextual.scheduleDraft.cronExpression, componentInstanceContextual.scheduleDraft.name, componentInstanceContextual.scheduleDraft.batchNo);
            case 10:
              return iteratorStateCaptured.t1 = iteratorStateCaptured.sent, iteratorStateCaptured.t0.ensureSuccess.call(iteratorStateCaptured.t0, iteratorStateCaptured.t1), componentInstanceContextual.$message.success(componentInstanceContextual.$t("recipe.scheduleSaved")), componentInstanceContextual.scheduleEditorVisible = false, iteratorStateCaptured.next = 16, componentInstanceContextual.refreshSchedules();
            case 16:
              iteratorStateCaptured.next = 21;
              break;
            case 18:
              iteratorStateCaptured.prev = 18;
              iteratorStateCaptured.t2 = iteratorStateCaptured.catch(6);
              componentInstanceContextual.$message.error(iteratorStateCaptured.t2.message || componentInstanceContextual.$t("recipe.operationFailed"));
            case 21:
              return iteratorStateCaptured.prev = 21, componentInstanceContextual.scheduleSaving = false, iteratorStateCaptured.finish(21);
            case 24:
            case "end":
              return iteratorStateCaptured.stop();
          }
        }, resolveValueCombined, null, [[6, 18, 21, 24]]);
      }))();
    },
    toggleSchedule: function (recordItemQuinary, fieldValueNonary) {
      var componentInstanceCurrent = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCompact() {
        return regeneratorRuntime.a().wrap(function (iteratorStateCombined) {
          for (;;) switch (iteratorStateCombined.prev = iteratorStateCombined.next) {
            case 0:
              return iteratorStateCombined.prev = 0, iteratorStateCombined.t0 = componentInstanceCurrent, iteratorStateCombined.next = 4, dataRecipeApi.dataRecipeScheduleUpdate(recordItemQuinary.uuid, recordItemQuinary.cronExpression, recordItemQuinary.name, recordItemQuinary.batchNo, fieldValueNonary);
            case 4:
              return iteratorStateCombined.t1 = iteratorStateCombined.sent, iteratorStateCombined.t0.ensureSuccess.call(iteratorStateCombined.t0, iteratorStateCombined.t1), iteratorStateCombined.next = 8, componentInstanceCurrent.refreshSchedules();
            case 8:
              iteratorStateCombined.next = 13;
              break;
            case 10:
              iteratorStateCombined.prev = 10;
              iteratorStateCombined.t2 = iteratorStateCombined.catch(0);
              componentInstanceCurrent.$message.error(iteratorStateCombined.t2.message || componentInstanceCurrent.$t("recipe.operationFailed"));
            case 13:
            case "end":
              return iteratorStateCombined.stop();
          }
        }, resolveValueCompact, null, [[0, 10]]);
      }))();
    },
    removeSchedule: function (recordItemSenary) {
      var componentInstanceDerived = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueComputed() {
        return regeneratorRuntime.a().wrap(function (iteratorStateCompact) {
          for (;;) switch (iteratorStateCompact.prev = iteratorStateCompact.next) {
            case 0:
              return iteratorStateCompact.prev = 0, iteratorStateCompact.t0 = componentInstanceDerived, iteratorStateCompact.next = 4, dataRecipeApi.dataRecipeScheduleDelete(recordItemSenary.uuid);
            case 4:
              return iteratorStateCompact.t1 = iteratorStateCompact.sent, iteratorStateCompact.t0.ensureSuccess.call(iteratorStateCompact.t0, iteratorStateCompact.t1), componentInstanceDerived.$message.success(componentInstanceDerived.$t("recipe.scheduleDeleted")), iteratorStateCompact.next = 9, componentInstanceDerived.refreshSchedules();
            case 9:
              iteratorStateCompact.next = 14;
              break;
            case 11:
              iteratorStateCompact.prev = 11;
              iteratorStateCompact.t2 = iteratorStateCompact.catch(0);
              componentInstanceDerived.$message.error(iteratorStateCompact.t2.message || componentInstanceDerived.$t("recipe.operationFailed"));
            case 14:
            case "end":
              return iteratorStateCompact.stop();
          }
        }, resolveValueComputed, null, [[0, 11]]);
      }))();
    },
    recipeVerifyLabel: function (recordItemSeptenary) {
      return recordItemSeptenary.value ? recordItemSeptenary.verified ? this.$t("recipe.verified") : this.$t("recipe.verifyNo") : "-";
    },
    statusText: function (fieldValueDenary) {
      return fieldValueDenary === 1 ? this.$t("recipe.published") : fieldValueDenary === 5 ? this.$t("recipe.approvePending") : fieldValueDenary === 2 ? this.$t("recipe.failed") : fieldValueDenary === 4 ? this.$t("recipe.running") : this.$t("recipe.draft");
    },
    statusColor: function (fieldValueAuxiliary) {
      return fieldValueAuxiliary === 1 ? "green" : fieldValueAuxiliary === 2 ? "red" : fieldValueAuxiliary === 5 ? "blue" : fieldValueAuxiliary === 4 ? "cyan" : "orange";
    },
    executionStatus: function (fieldValueAlternate) {
      return fieldValueAlternate === 3 ? this.$t("recipe.success") : fieldValueAlternate === 2 ? this.$t("recipe.failed") : this.$t("recipe.running");
    },
    formatDate: function (fieldValueBackup) {
      return fieldValueBackup ? dateFormat.formatDateTimeValue(fieldValueBackup, "yyyy-MM-dd hh:mm:ss") : "-";
    },
    confirmRemove: function (fieldValueCached) {
      var componentInstanceDetailed = this;
      this.$confirm({
        title: this.$t("recipe.confirmDelete"),
        okType: "danger",
        okText: this.$t("recipe.delete"),
        cancelText: this.$t("recipe.close"),
        onOk: function () {
          return componentInstanceDetailed.remove(fieldValueCached);
        }
      });
    },
    remove: function (recordItemOctonary) {
      var componentInstanceEffective = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueContextual() {
        return regeneratorRuntime.a().wrap(function (iteratorStateComputed) {
          for (;;) switch (iteratorStateComputed.prev = iteratorStateComputed.next) {
            case 0:
              return iteratorStateComputed.prev = 0, iteratorStateComputed.t0 = componentInstanceEffective, iteratorStateComputed.next = 4, dataRecipeApi.dataRecipeDelete(recordItemOctonary.uuid);
            case 4:
              return iteratorStateComputed.t1 = iteratorStateComputed.sent, iteratorStateComputed.t0.ensureSuccess.call(iteratorStateComputed.t0, iteratorStateComputed.t1), componentInstanceEffective.$message.success(componentInstanceEffective.$t("recipe.deleted")), iteratorStateComputed.next = 9, componentInstanceEffective.loadRecipes();
            case 9:
              iteratorStateComputed.next = 14;
              break;
            case 11:
              iteratorStateComputed.prev = 11;
              iteratorStateComputed.t2 = iteratorStateComputed.catch(0);
              componentInstanceEffective.$message.error(iteratorStateComputed.t2.message || componentInstanceEffective.$t("recipe.deleteFailed"));
            case 14:
            case "end":
              return iteratorStateComputed.stop();
          }
        }, resolveValueContextual, null, [[0, 11]]);
      }))();
    }
  }
};</script>
<style>
.cron-editor .cron-static[data-v-13964f68]{line-height:32px;color:#595959}.cron-preview[data-v-13964f68]{padding:10px 12px;background:#f7f7f7;border-radius:4px}.cron-preview-label[data-v-13964f68]{color:#595959}.cron-preview code[data-v-13964f68]{color:#1890ff;font-weight:600;font-size:14px}.cron-format-hint[data-v-13964f68]{margin-top:4px;color:#8c8c8c;font-size:12px}.week-mode[data-v-482310d4]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-482310d4]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-482310d4]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-482310d4]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-482310d4]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-482310d4],.ant-select-dropdown-menu[data-v-482310d4],.ant-select-tree[data-v-482310d4]{-ms-overflow-style:none}.ant-cascader-menu[data-v-482310d4]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-482310d4]::-webkit-scrollbar,.ant-select-tree[data-v-482310d4]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-482310d4]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-482310d4]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-482310d4]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-482310d4]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-482310d4]::-webkit-scrollbar-track,.ant-select-tree[data-v-482310d4]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-482310d4]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-482310d4]::-webkit-scrollbar-button,.ant-select-tree[data-v-482310d4]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-482310d4]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-482310d4]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-482310d4]{pointer-events:none}#nprogress .bar[data-v-482310d4]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-482310d4]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-482310d4]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-482310d4]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-482310d4 .4s linear infinite;animation:nprogress-spinner-482310d4 .4s linear infinite}.nprogress-custom-parent[data-v-482310d4]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-482310d4],.nprogress-custom-parent #nprogress .spinner[data-v-482310d4]{position:absolute}@-webkit-keyframes nprogress-spinner-482310d4{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-482310d4{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.recipe-page[data-v-482310d4]{width:100%;min-height:520px}.recipe-list-card[data-v-482310d4]{width:100%}.recipe-list-card[data-v-482310d4] .ant-card-head{border-bottom:2px solid #13c2c2}.recipe-list-card[data-v-482310d4] .ant-card-head .ant-card-head-title{padding:14px 0}.recipe-list-card[data-v-482310d4] .ant-table-thead>tr>th{background:#f4f7fa;color:#1f2d3d;font-weight:600;padding:4px 12px}.recipe-list-card[data-v-482310d4] .ant-table-tbody>tr>td{padding:4px 12px}.recipe-list-card[data-v-482310d4] .ant-table-tbody>tr:hover>td{background:#f0f9f9}.card-title[data-v-482310d4]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;font-size:16px;font-weight:600;color:#1f2d3d}.card-title .anticon[data-v-482310d4]{color:#13c2c2}.modal-title[data-v-482310d4]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;font-weight:600}.modal-title .anticon[data-v-482310d4]{color:#13c2c2}.recipe-toolbar[data-v-482310d4]{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;margin-bottom:18px;padding-bottom:16px;border-bottom:1px solid #e8edf2}.recipe-toolbar .ant-btn[data-v-482310d4]{border-radius:3px}.recipe-toolbar .toolbar-divider[data-v-482310d4]{width:1px;height:20px;margin:0 4px;background:#e8edf2}.recipe-actions[data-v-482310d4]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:2px;white-space:nowrap}.recipe-actions .ant-btn-link[data-v-482310d4]{padding:0 6px;height:28px}.danger-text[data-v-482310d4]{color:#ff4d4f}.recipe-editor-form .form-section[data-v-482310d4]{padding:0 0 2px;margin-bottom:12px;border-bottom:1px dashed #e8edf2}.recipe-editor-form .form-section[data-v-482310d4]:last-child{border-bottom:none;margin-bottom:0;padding-bottom:0}.recipe-editor-form .form-section-title[data-v-482310d4]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;margin-bottom:6px;font-size:14px;font-weight:600;color:#1f2d3d;line-height:1}.recipe-editor-form .form-section-title .section-index[data-v-482310d4]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;min-width:24px;height:20px;padding:0 5px;font-size:12px;font-weight:700;color:#fff;background:#13c2c2;border-radius:2px;letter-spacing:.5px}.recipe-editor-form[data-v-482310d4] .ant-form-item-label{padding-bottom:4px;line-height:18px}.recipe-editor-form[data-v-482310d4] .ant-form-item-label>label{color:#6b7c8f;font-weight:500}.recipe-editor-form[data-v-482310d4] .ant-form-item{margin-bottom:12px}.recipe-editor-form[data-v-482310d4] .section-tail,.recipe-editor-form[data-v-482310d4] .section-tail .ant-form-item{margin-bottom:0}.recipe-editor-form[data-v-482310d4] .ant-table-body::-webkit-scrollbar,.recipe-editor-form[data-v-482310d4] .ant-table-content::-webkit-scrollbar{width:8px;height:10px}.recipe-editor-form[data-v-482310d4] .ant-table-body::-webkit-scrollbar-thumb,.recipe-editor-form[data-v-482310d4] .ant-table-content::-webkit-scrollbar-thumb{border-radius:5px;background:#13c2c2;border:2px solid #e6fffb}.recipe-editor-form[data-v-482310d4] .ant-table-body::-webkit-scrollbar-thumb:hover,.recipe-editor-form[data-v-482310d4] .ant-table-content::-webkit-scrollbar-thumb:hover{background:#09a8a8}.recipe-editor-form[data-v-482310d4] .ant-table-body::-webkit-scrollbar-track,.recipe-editor-form[data-v-482310d4] .ant-table-content::-webkit-scrollbar-track{border-radius:5px;background:#e6fffb}.recipe-editor-form[data-v-482310d4] .ant-table-body::-webkit-scrollbar-button,.recipe-editor-form[data-v-482310d4] .ant-table-content::-webkit-scrollbar-button{display:none;width:0;height:0}.recipe-editor-modal[data-v-482310d4] .ant-modal-body::-webkit-scrollbar{width:8px;height:10px}.recipe-editor-modal[data-v-482310d4] .ant-modal-body::-webkit-scrollbar-thumb{border-radius:5px;background:#13c2c2;border:2px solid #e6fffb}.recipe-editor-modal[data-v-482310d4] .ant-modal-body::-webkit-scrollbar-thumb:hover{background:#09a8a8}.recipe-editor-modal[data-v-482310d4] .ant-modal-body::-webkit-scrollbar-track{border-radius:5px;background:#e6fffb}.recipe-editor-modal[data-v-482310d4] .ant-modal-body::-webkit-scrollbar-button{display:none;width:0;height:0}.switch-field[data-v-482310d4]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:10px;height:32px}.switch-field .switch-label[data-v-482310d4]{color:#6b7c8f;font-size:13px}.feedback-cell[data-v-482310d4]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:2px}.feedback-cell .ant-btn-link[data-v-482310d4]{padding:0 4px;height:28px;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.feedback-cell .feedback-clear[data-v-482310d4]{-webkit-box-flex:0;-ms-flex:none;flex:none;color:#ff4d4f;cursor:pointer;font-size:14px}.form-section-parameters .parameter-count[data-v-482310d4]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;min-width:22px;height:20px;padding:0 6px;font-size:12px;font-weight:600;color:#13c2c2;background:rgba(19,194,194,.1);border-radius:10px}.parameter-toolbar[data-v-482310d4]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;margin:0 0 12px;padding:10px 14px;background:#f4f7fa;border:1px solid #e8edf2;border-radius:3px}.parameter-toolbar .parameter-toolbar-hint[data-v-482310d4]{color:#6b7c8f;font-size:12px}.recipe-note[data-v-482310d4]{color:#6b7c8f;margin-top:12px;font-size:12px;line-height:1.6}.recipe-note .anticon[data-v-482310d4]{margin-right:6px;color:#13c2c2}.danger-link[data-v-482310d4]{color:#ff4d4f}[data-v-482310d4] .add-parameter-button>span{display:inline!important;color:#fff!important}@media (max-width:1100px){.recipe-list-card[data-v-482310d4]{margin-bottom:16px}}
</style>

