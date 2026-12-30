<template>
<div class="recipe-page">
  <a-card class="recipe-list-card">
    <span slot="title" class="card-title">
      <a-icon type="appstore">
      </a-icon>
      {{ $t("recipe.pageTitle") }}</span>
      <div class="recipe-toolbar">
        <a-button type="primary" icon="plus" @click="openCreate">
          {{ $t("recipe.newRecipe") }}</a-button>
          <span class="toolbar-divider">
          </span>
          <a-button icon="upload" @click="openImport">
            {{ $t("recipe.import") }}</a-button>
            <a-button icon="download" @click="downloadTemplate">
              {{ $t("recipe.template") }}</a-button>
              <span class="toolbar-divider">
              </span>
              <a-button icon="safety-certificate" @click="showChainReport">
                {{ $t("recipe.verifyChain") }}</a-button>
                <a-button icon="reload" :loading="loading" @click="loadRecipes">
                  {{ $t("recipe.refresh") }}</a-button>
                </div>
                <input type="file" accept=".xlsx" ref="excelInput" style="display: none" @change="onImportFile"/>
                <a-table row-key="uuid" :columns="recipeColumns" :data-source="recipes" :loading="loading" :pagination="{pageSize:10,showSizeChanger:true}" bordered="">
                  <template #status="slotScope">
                    <a-tag :color="statusColor(slotScope)">
                      {{ statusText(slotScope) }}</a-tag>
                    </template>
                    <template #parameterCount="slotScope">
                      {{ slotData.draft.items.length }}</template>
                      <template #updatedAt="slotScope">
                        {{ formatDate(slotScope) }}</template>
                        <template #recipeActions="slotScope">
                          <span class="recipe-actions">
                            <a-button type="link" icon="edit" @click="(clickEvent) => (openEdit(slotData))">
                              {{ $t("recipe.edit") }}</a-button>
                              <template v-if="0===slotData.status">
                                <a-button type="link" icon="upload" @click="(clickEvent2) => (publish(slotData))">
                                  {{ $t("recipe.publish") }}</a-button>
                                </template>
                                <template v-else>
                                </template>
                                <a-button type="link" icon="download" @click="(clickEvent3) => (download(slotData))">
                                  {{ $t("recipe.download") }}</a-button>
                                  <a-dropdown>
                                    <a-button type="link" icon="ellipsis">
                                      {{ $t("recipe.more") }}</a-button>
                                      <a-menu slot="overlay">
                                        <a-menu-item key="records" @click="(clickEvent4) => (showExecutions(slotData))">
                                          <a-icon type="history">
                                          </a-icon>
                                          {{ $t("recipe.records") }}</a-menu-item>
                                          <a-menu-item key="versions" @click="(clickEvent5) => (showVersions(slotData))">
                                            <a-icon type="branches">
                                            </a-icon>
                                            {{ $t("recipe.versions") }}</a-menu-item>
                                            <a-menu-item key="export" @click="(clickEvent6) => (exportRecipe(slotData))">
                                              <a-icon type="export">
                                              </a-icon>
                                              {{ $t("recipe.export") }}</a-menu-item>
                                              <template v-if="slotData.requireApproval">
                                                <a-menu-item key="approvals" @click="(clickEvent7) => (showApprovals(slotData))">
                                                  <a-icon type="audit">
                                                  </a-icon>
                                                  {{ $t("recipe.approvals") }}</a-menu-item>
                                                </template>
                                                <template v-else>
                                                </template>
                                                <a-menu-item key="schedules" @click="(clickEvent8) => (showSchedules(slotData))">
                                                  <a-icon type="clock-circle">
                                                  </a-icon>
                                                  {{ $t("recipe.schedules") }}</a-menu-item>
                                                  <a-menu-divider>
                                                  </a-menu-divider>
                                                  <a-menu-item key="delete" @click="(clickEvent9) => (confirmRemove(slotData))">
                                                    <a-icon type="delete">
                                                    </a-icon>
                                                    <span class="danger-text">
                                                      {{ $t("recipe.delete") }}</span>
                                                    </a-menu-item>
                                                  </a-menu>
                                                </a-dropdown>
                                              </span>
                                            </template>
                                          </a-table>
                                        </a-card>
                                        <a-modal :visible="editorVisible" width="1080" :confirm-loading="saving" :ok-text="editing?$t('recipe.save'):$t('recipe.create')" class="recipe-editor-modal" @ok="saveRecipe" @cancel="closeEditor">
                                          <span slot="title" class="modal-title">
                                            <a-icon :type="editing?'edit':'plus-circle'">
                                            </a-icon>
                                            {{ editing?$t("recipe.editTitle"):$t("recipe.createTitle") }}
                                          </span>
                                          <a-form layout="vertical" class="recipe-editor-form">
                                            <div class="form-section">
                                              <div class="form-section-title">
                                                <span class="section-index">
                                                  01</span>
                                                  {{ $t("recipe.sectionBasic") }}</div>
                                                  <a-row gutter="20">
                                                    <a-col span="8">
                                                      <a-form-item :label="$t('recipe.name')" required="">
                                                        <a-input :disabled="saving" :placeholder="$t('recipe.namePlaceholder')" v-model="draft.name">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col span="8">
                                                      <a-form-item :label="$t('recipe.recipeNo')">
                                                        <a-input :disabled="saving" :placeholder="$t('recipe.recipeNoPlaceholder')" v-model="draft.recipeNo">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col span="8">
                                                      <a-form-item :label="$t('recipe.version')" required="">
                                                        <a-input :disabled="saving" :placeholder="$t('recipe.versionPlaceholder')" v-model="draft.version">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col span="24" class="section-tail">
                                                      <a-form-item :label="$t('recipe.description')">
                                                        <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model="draft.description">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                  </a-row>
                                                </div>
                                                <div class="form-section">
                                                  <div class="form-section-title">
                                                    <span class="section-index">
                                                      02</span>
                                                      {{ $t("recipe.sectionExecute") }}</div>
                                                      <a-row gutter="20" class="section-tail">
                                                        <a-col span="12">
                                                          <a-form-item :label="$t('recipe.batchNo')">
                                                            <a-input :disabled="saving" :placeholder="$t('recipe.batchNoPlaceholder')" v-model="draft.batchNo">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                        <a-col span="12">
                                                          <a-form-item :label="$t('recipe.stopOnError')">
                                                            <div class="switch-field">
                                                              <a-switch :disabled="saving" v-model="draft.stopOnError">
                                                              </a-switch>
                                                              <span class="switch-label">
                                                                {{ draft.stopOnError?$t("recipe.stopOnErrorOn"):$t("recipe.stopOnErrorOff") }}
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
                                                          {{ $t("recipe.sectionApproval") }}</div>
                                                          <a-form-item class="section-tail">
                                                            <div class="switch-field">
                                                              <a-switch :disabled="saving||editing" v-model="draft.requireApproval">
                                                              </a-switch>
                                                              <span class="switch-label">
                                                                {{ $t("recipe.requireApprovalHint") }}</span>
                                                              </div>
                                                            </a-form-item>
                                                          </div>
                                                          <div class="form-section form-section-parameters">
                                                            <div class="form-section-title">
                                                              <span class="section-index">
                                                                04</span>
                                                                {{ $t("recipe.parameters")+" " }}
                                                                <span class="parameter-count">
                                                                  {{ draft.items.length }}</span>
                                                                </div>
                                                                <div class="parameter-toolbar">
                                                                  <span class="parameter-toolbar-hint">
                                                                    {{ $t("recipe.parameterHint") }}</span>
                                                                    <a-button type="primary" icon="plus" :disabled="saving" class="add-parameter-button" @click="openPointPicker">
                                                                      {{ " "+$t("recipe.addParameter")+" " }}</a-button>
                                                                    </div>
                                                                    <a-table row-key="_key" size="middle" :columns="parameterColumns" :data-source="draft.items" :pagination="false" :locale="{emptyText:$t('recipe.emptyParameters')}" bordered="" :scroll="{x:1530}">
                                                                      <template #parameterName="slotScope">
                                                                        <a-input :disabled="saving" :placeholder="$t('recipe.parameterName')" v-model="record.parameterName">
                                                                        </a-input>
                                                                      </template>
                                                                      <template #deviceName="slotScope">
                                                                        <span>
                                                                          {{ slotData.deviceName||slotData.deviceKey }}</span>
                                                                        </template>
                                                                        <template #dataName="slotScope">
                                                                          <span>
                                                                            {{ slotData.dataName||slotData.pointKey }}</span>
                                                                          </template>
                                                                          <template #setpoint="slotScope">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.setpoint')" v-model="record.value">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #unit="slotScope">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.unit')" v-model="record.unit">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #minimumValue="slotScope">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model="record.minimumValue">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #maximumValue="slotScope">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model="record.maximumValue">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #verify="slotScope">
                                                                            <a-switch :disabled="saving" size="small" v-model="record.verify">
                                                                            </a-switch>
                                                                          </template>
                                                                          <template #feedbackPointKey="slotScope">
                                                                            <div class="feedback-cell">
                                                                              <a-button type="link" size="small" icon="plus" :disabled="saving" @click="(clickEvent10) => (pickFeedbackPoint(slotData))">
                                                                                {{ slotData.feedbackPointKey?slotData.feedbackName||slotData.feedbackPointKey:$t("recipe.pickFeedbackPoint") }}
                                                                              </a-button>
                                                                              <template v-if="slotData.feedbackPointKey">
                                                                                <a-icon type="close-circle" :title="$t('recipe.clearFeedback')" class="feedback-clear" @click="(clickEvent11) => (clearFeedbackPoint(slotData))">
                                                                                </a-icon>
                                                                              </template>
                                                                              <template v-else>
                                                                              </template>
                                                                            </div>
                                                                          </template>
                                                                          <template #tolerance="slotScope">
                                                                            <a-input :disabled="saving" :placeholder="$t('recipe.optional')" v-model="record.tolerance">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #verifyDelayMs="slotScope">
                                                                            <a-input-number min="0" max="5000" precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model="record.verifyDelayMs" style="width: 100%">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #timeoutMs="slotScope">
                                                                            <a-input-number min="0" max="30000" precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model="record.timeoutMs" style="width: 100%">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #retryCount="slotScope">
                                                                            <a-input-number min="0" max="5" precision="0" :disabled="saving" :placeholder="$t('recipe.optional')" v-model="record.retryCount" style="width: 100%">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #parameterActions="slotScope">
                                                                            <a-popconfirm :title="$t('recipe.confirmRemoveParameter')" @confirm="(confirmEvent) => (removeParameter(slotData))">
                                                                              <a-button type="link" icon="delete" class="danger-link">
                                                                                {{ $t("recipe.remove") }}</a-button>
                                                                              </a-popconfirm>
                                                                            </template>
                                                                          </a-table>
                                                                          <div class="recipe-note">
                                                                            <a-icon type="info-circle">
                                                                            </a-icon>
                                                                            {{ $t("recipe.note") }}</div>
                                                                          </div>
                                                                        </a-form>
                                                                      </a-modal>
                                                                      <a-modal :title="$t('recipe.records')" footer="" width="900px" v-model="executionVisible">
                                                                        <a-table size="small" row-key="uuid" :columns="executionColumns" :data-source="executions" :loading="executionLoading" :pagination="{pageSize:8}">
                                                                          <template #executionStatus="slotScope">
                                                                            <a-tag :color="3===slotScope?'green':2===slotScope?'red':'blue'">
                                                                              {{ executionStatus(slotScope) }}</a-tag>
                                                                            </template>
                                                                            <template #executionBatchNo="slotScope">
                                                                              <span>
                                                                                {{ slotScope||"-" }}</span>
                                                                              </template>
                                                                              <template #startedAt="slotScope">
                                                                                {{ formatDate(slotScope) }}</template>
                                                                                <template #finishedAt="slotScope">
                                                                                  {{ formatDate(slotScope) }}</template>
                                                                                  <template #executionActions="slotScope">
                                                                                    <a-button type="link" icon="eye" @click="(clickEvent12) => (showExecutionDetail(slotData))">
                                                                                      {{ $t("recipe.executionDetail") }}</a-button>
                                                                                    </template>
                                                                                  </a-table>
                                                                                </a-modal>
                                                                                <a-modal :title="$t('recipe.versions')" footer="" width="720px" v-model="versionVisible">
                                                                                  <a-table size="small" row-key="uuid" :columns="versionColumns" :data-source="versions" :loading="versionLoading" :pagination="false" :locale="{emptyText:$t('recipe.noVersions')}">
                                                                                    <template #versionPublishedAt="slotScope">
                                                                                      {{ formatDate(slotScope) }}</template>
                                                                                      <template #versionPublisher="slotScope">
                                                                                        <span :title="slotScope&&slotData.publishedBy?slotData.publishedBy:''">
                                                                                          {{ slotScope||slotData.publishedBy||"-" }}</span>
                                                                                        </template>
                                                                                        <template #versionActions="slotScope">
                                                                                          <a-popconfirm :title="$t('recipe.confirmRollback')" @confirm="(confirmEvent2) => (rollback(slotData))">
                                                                                            <a-button type="link" icon="rollback">
                                                                                              {{ $t("recipe.rollback") }}</a-button>
                                                                                            </a-popconfirm>
                                                                                          </template>
                                                                                        </a-table>
                                                                                      </a-modal>
                                                                                      <a-modal :title="$t('recipe.executionDetail')" footer="" width="900px" v-model="detailVisible">
                                                                                        <a-table size="small" row-key="index" :columns="detailColumns" :data-source="details" :loading="detailLoading" :pagination="false" bordered="">
                                                                                          <template #detailDevice="slotScope">
                                                                                            <span>
                                                                                              {{ slotData.deviceName||slotData.deviceKey }}</span>
                                                                                            </template>
                                                                                            <template #detailPoint="slotScope">
                                                                                              <span>
                                                                                                {{ slotData.dataName||slotData.pointKey }}</span>
                                                                                              </template>
                                                                                              <template #verifiedRender="slotScope">
                                                                                                {{ recipeVerifyLabel(slotData) }}</template>
                                                                                                <template #itemSuccessRender="slotScope">
                                                                                                  <a-tag :color="slotScope?'green':'red'">
                                                                                                    {{ slotScope?$t("recipe.success"):$t("recipe.failed") }}</a-tag>
                                                                                                  </template>
                                                                                                  <template #attemptsRender="slotScope">
                                                                                                    {{ slotScope>1?slotScope:"-" }}</template>
                                                                                                  </a-table>
                                                                                                </a-modal>
                                                                                                <a-modal :title="$t('recipe.download')" :ok-text="$t('recipe.download')" :cancel-text="$t('recipe.close')" v-model="batchVisible" @ok="confirmDownload">
                                                                                                  <a-form layout="vertical">
                                                                                                    <a-form-item :label="$t('recipe.batchNo')">
                                                                                                      <a-input :placeholder="$t('recipe.batchNoPlaceholder')" v-model="downloadBatchNo">
                                                                                                      </a-input>
                                                                                                    </a-form-item>
                                                                                                  </a-form>
                                                                                                </a-modal>
                                                                                                <a-modal :title="$t('recipe.approvals')" footer="" width="820px" v-model="approvalVisible">
                                                                                                  <a-table size="small" row-key="uuid" :columns="approvalColumns" :data-source="approvals" :loading="approvalLoading" :pagination="false" :locale="{emptyText:$t('recipe.noApprovals')}" bordered="">
                                                                                                    <template #approvalVersion="slotScope">
                                                                                                      {{ slotData.version||slotData.versionUuid }}</template>
                                                                                                      <template #decisionRender="slotScope">
                                                                                                        <a-tag :color="2===slotScope?'green':1===slotScope?'orange':'red'">
                                                                                                          {{ 2===slotScope?$t("recipe.approveYes"):1===slotScope?$t("recipe.approvePending"):$t("recipe.approveNo") }}
                                                                                                        </a-tag>
                                                                                                      </template>
                                                                                                      <template #approvalApprover="slotScope">
                                                                                                        <span :title="slotScope&&slotData.approvedBy?slotData.approvedBy:''">
                                                                                                          {{ slotScope||slotData.approvedBy||"-" }}</span>
                                                                                                        </template>
                                                                                                        <template #decidedAtRender="slotScope">
                                                                                                          {{ formatDate(slotScope) }}</template>
                                                                                                          <template #approvalActions="slotScope">
                                                                                                            <template v-if="slotData.pending||1===slotData.decision">
                                                                                                              <a-popconfirm :title="$t('recipe.confirmApprove')" @confirm="(confirmEvent3) => (decideApproval(slotData,2))">
                                                                                                                <a-button type="link">
                                                                                                                  {{ $t("recipe.approveYes") }}</a-button>
                                                                                                                </a-popconfirm>
                                                                                                                <a-popconfirm :title="$t('recipe.confirmReject')" @confirm="(confirmEvent4) => (decideApproval(slotData,3))">
                                                                                                                  <a-button type="link" class="danger-link">
                                                                                                                    {{ $t("recipe.approveNo") }}</a-button>
                                                                                                                  </a-popconfirm>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                  <span>
                                                                                                                    -</span>
                                                                                                                  </template>
                                                                                                                </template>
                                                                                                              </a-table>
                                                                                                              <div class="recipe-note">
                                                                                                                {{ $t("recipe.approvalNote") }}</div>
                                                                                                              </a-modal>
                                                                                                              <a-modal :title="$t('recipe.schedules')" footer="" width="860px" v-model="scheduleVisible">
                                                                                                                <div class="parameter-toolbar">
                                                                                                                  <strong>
                                                                                                                    {{ $t("recipe.schedules") }}</strong>
                                                                                                                    <a-button type="primary" icon="plus" @click="openScheduleCreate">
                                                                                                                      {{ $t("recipe.addSchedule") }}</a-button>
                                                                                                                    </div>
                                                                                                                    <a-table size="small" row-key="uuid" :columns="scheduleColumns" :data-source="schedules" :loading="scheduleLoading" :pagination="false" :locale="{emptyText:$t('recipe.noSchedules')}" bordered="">
                                                                                                                      <template #enabledRender="slotScope">
                                                                                                                        <a-switch :checked="!!slotScope" @change="(changeEvent) => (toggleSchedule(slotData,changeEvent))">
                                                                                                                        </a-switch>
                                                                                                                      </template>
                                                                                                                      <template #lastRunRender="slotScope">
                                                                                                                        {{ formatDate(slotScope) }}</template>
                                                                                                                        <template #scheduleActions="slotScope">
                                                                                                                          <a-popconfirm :title="$t('recipe.confirmDeleteSchedule')" @confirm="(confirmEvent5) => (removeSchedule(slotData))">
                                                                                                                            <a-button type="link" icon="delete" class="danger-link">
                                                                                                                              {{ $t("recipe.delete") }}</a-button>
                                                                                                                            </a-popconfirm>
                                                                                                                          </template>
                                                                                                                        </a-table>
                                                                                                                      </a-modal>
                                                                                                                      <a-modal :title="$t('recipe.addSchedule')" :confirm-loading="scheduleSaving" v-model="scheduleEditorVisible" @ok="saveSchedule">
                                                                                                                        <a-form layout="vertical" class="recipe-editor-form">
                                                                                                                          <a-form-item :label="$t('recipe.scheduleName')" required="">
                                                                                                                            <a-input v-model="scheduleDraft.name">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                          <cron-editor v-model="scheduleDraft.cronExpression">
                                                                                                                          </cron-editor>
                                                                                                                          <a-form-item :label="$t('recipe.batchNo')">
                                                                                                                            <a-input :placeholder="$t('recipe.optional')" v-model="scheduleDraft.batchNo">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-form>
                                                                                                                      </a-modal>
                                                                                                                      <a-modal :title="$t('recipe.verifyChain')" footer="" width="720px" v-model="chainVisible">
                                                                                                                        <a-descriptions column="1" bordered="" size="small">
                                                                                                                          <a-descriptions-item :label="$t('recipe.chainTotal')">
                                                                                                                            {{ chainReport.total }}</a-descriptions-item>
                                                                                                                            <a-descriptions-item :label="$t('recipe.chainValid')">
                                                                                                                              {{ chainReport.valid }}</a-descriptions-item>
                                                                                                                              <a-descriptions-item :label="$t('recipe.chainIssues')">
                                                                                                                                {{ chainReport.issues?chainReport.issues.length:0 }}</a-descriptions-item>
                                                                                                                              </a-descriptions>
                                                                                                                              <template v-if="chainReport.issues&&chainReport.issues.length">
                                                                                                                                <a-table size="small" row-key="executionUuid" :columns="chainColumns" :data-source="chainReport.issues" :pagination="false" style="margin-top: 12px">
                                                                                                                                </a-table>
                                                                                                                              </template>
                                                                                                                              <template v-else>
                                                                                                                              </template>
                                                                                                                            </a-modal>
                                                                                                                            <device-data-model ref="deviceDataModel" @onSelectDataModel="onPointSelected">
                                                                                                                            </device-data-model>
                                                                                                                          </div>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import DeviceDataModelComponent from "@/components/device/deviceDataModel.vue";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import moment from "moment";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
import * as dataRecipeApi from "@/api/services/dataRecipeApi.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as cronEditorI18nModule from "@/locales/cronEditorI18n.js";
const computedValue = moment;
var componentOptions = {
    name: "CronEditor",
    i18n: cronEditorI18nModule,
    props: {
      value: {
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
            var selectedValue2 = this.weekdays && this.weekdays.length ? toConsumableArray(this.weekdays).sort(function (leftItem, leftItem2) {
              return leftItem - leftItem2;
            }).join(",") : "*";
            return "0 ".concat(mValue, " ").concat(memberValue, " * * ").concat(selectedValue2);
          case "month":
            return "0 ".concat(mValue, " ").concat(memberValue, " ").concat(this.monthDay, " * *");
          default:
            return "";
        }
      }
    },
    watch: {
      value: {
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
          var selectedValue3 = derivedList.length === 6 ? derivedList : ["0"].concat(toConsumableArray(derivedList)),
            computedValue2 = slicedToArray(selectedValue3, 6),
            memberValue2 = computedValue2[0],
            memberValue3 = computedValue2[1],
            memberValue4 = computedValue2[2],
            memberValue5 = computedValue2[3],
            memberValue6 = computedValue2[4],
            memberValue7 = computedValue2[5],
            resolvedValue = computedValue.a("".concat(String(memberValue4).padStart(2, "0"), ":").concat(String(memberValue3).padStart(2, "0")), "HH:mm");
          resolvedValue.isValid() && (this.timeValue = resolvedValue);
          var selectedValue4 = memberValue7 || "*";
          if ("*" !== selectedValue4 && !selectedValue4.includes("/") && /^[\d,?-]+$/.test(selectedValue4)) {
            var derivedList2 = selectedValue4.split(",").map(Number).filter(function (item) {
              return item >= 0 && item <= 6;
            });
            if (derivedList2.length) return this.mode = "week", void (this.weekdays = derivedList2);
          }
          if ("*" === memberValue6 && "*" === memberValue2) {
            if ("*" !== memberValue5) {
              var numericValue = Number(memberValue5);
              if (numericValue >= 1 && numericValue <= 31) return this.mode = "month", void (this.monthDay = numericValue);
            }
            if (memberValue3.startsWith("*/")) {
              var numericValue2 = Number(memberValue3.slice(2));
              if (numericValue2 >= 1 && numericValue2 <= 59) return this.mode = "minute", void (this.minuteStep = numericValue2);
            }
            if (memberValue4.startsWith("*/")) {
              var numericValue3 = Number(memberValue4.slice(2));
              if (numericValue3 >= 1 && numericValue3 <= 23) return this.mode = "hour", this.hourStep = numericValue3, void (this.atMinute = Number(memberValue3) || 0);
            }
            this.mode = "day";
          }
        }
      }
    }
  },
  componentOptions2 = componentNormalizer.normalizeComponent(componentOptions, function () {
    var componentInstance2 = this,
      cValue = componentInstance2._self._c;
    return cValue("div", {
      staticClass: "cron-editor"
    }, [cValue("a-form-item", {
      attrs: {
        label: componentInstance2.$t("cronEditor.cronLabel"),
        required: ""
      }
    }, [cValue("a-select", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        value: componentInstance2.mode
      },
      on: {
        change: componentInstance2.onModeChange
      }
    }, componentInstance2._l(componentInstance2.modeOptions, function (record) {
      return cValue("a-select-option", {
        key: record.value,
        attrs: {
          value: record.value
        }
      }, [componentInstance2._v(componentInstance2._s(componentInstance2.$t("cronEditor." + record.label)))]);
    }), 1)], 1), "minute" === componentInstance2.mode ? cValue("a-form-item", {
      attrs: {
        label: componentInstance2.$t("cronEditor.every")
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
        value: componentInstance2.minuteStep,
        callback: function (dataValue) {
          componentInstance2.minuteStep = dataValue;
        },
        expression: "minuteStep"
      }
    })], 1), cValue("a-col", {
      staticClass: "cron-static",
      attrs: {
        span: 12
      }
    }, [componentInstance2._v(componentInstance2._s(componentInstance2.$t("cronEditor.minutes")))])], 1)], 1) : "hour" === componentInstance2.mode ? cValue("a-form-item", {
      attrs: {
        label: componentInstance2.$t("cronEditor.every")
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
        value: componentInstance2.hourStep,
        callback: function (optionValue) {
          componentInstance2.hourStep = optionValue;
        },
        expression: "hourStep"
      }
    })], 1), cValue("a-col", {
      staticClass: "cron-static",
      attrs: {
        span: 4
      }
    }, [componentInstance2._v(componentInstance2._s(componentInstance2.$t("cronEditor.hours")))]), cValue("a-col", {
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
        value: componentInstance2.atMinute,
        callback: function (inputValue) {
          componentInstance2.atMinute = inputValue;
        },
        expression: "atMinute"
      }
    })], 1), cValue("a-col", {
      staticClass: "cron-static",
      attrs: {
        span: 4
      }
    }, [componentInstance2._v(componentInstance2._s(componentInstance2.$t("cronEditor.minuteLabel")))])], 1)], 1) : "day" === componentInstance2.mode || "week" === componentInstance2.mode ? cValue("a-form-item", {
      attrs: {
        label: componentInstance2.$t("cronEditor.atTime")
      }
    }, [cValue("a-time-picker", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        format: "HH:mm"
      },
      model: {
        value: componentInstance2.timeValue,
        callback: function (resultValue) {
          componentInstance2.timeValue = resultValue;
        },
        expression: "timeValue"
      }
    })], 1) : componentInstance2._e(), "week" === componentInstance2.mode ? cValue("a-form-item", {
      attrs: {
        label: componentInstance2.$t("cronEditor.onWeekday")
      }
    }, [cValue("a-select", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        mode: "multiple",
        placeholder: componentInstance2.$t("cronEditor.selectWeekday")
      },
      model: {
        value: componentInstance2.weekdays,
        callback: function (cellValue) {
          componentInstance2.weekdays = cellValue;
        },
        expression: "weekdays"
      }
    }, componentInstance2._l(componentInstance2.weekdayOptions, function (recordData) {
      return cValue("a-select-option", {
        key: recordData.value,
        attrs: {
          value: recordData.value
        }
      }, [componentInstance2._v(componentInstance2._s(componentInstance2.$t("cronEditor." + recordData.label)))]);
    }), 1)], 1) : "month" === componentInstance2.mode ? cValue("a-form-item", {
      attrs: {
        label: componentInstance2.$t("cronEditor.onDayOfMonth")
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
        value: componentInstance2.monthDay,
        callback: function (rowValue) {
          componentInstance2.monthDay = rowValue;
        },
        expression: "monthDay"
      }
    })], 1), cValue("a-col", {
      staticClass: "cron-static",
      attrs: {
        span: 12
      }
    }, [componentInstance2._v(componentInstance2._s(componentInstance2.$t("cronEditor.daySuffix")))])], 1)], 1) : componentInstance2._e(), "month" === componentInstance2.mode ? cValue("a-form-item", {
      attrs: {
        label: componentInstance2.$t("cronEditor.atTime")
      }
    }, [cValue("a-time-picker", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        format: "HH:mm"
      },
      model: {
        value: componentInstance2.timeValue,
        callback: function (payloadValue) {
          componentInstance2.timeValue = payloadValue;
        },
        expression: "timeValue"
      }
    })], 1) : componentInstance2._e(), cValue("a-form-item", [cValue("div", {
      staticClass: "cron-preview"
    }, [cValue("span", {
      staticClass: "cron-preview-label"
    }, [componentInstance2._v(componentInstance2._s(componentInstance2.$t("cronEditor.expression")) + "：")]), cValue("code", [componentInstance2._v(componentInstance2._s(componentInstance2.expression))]), cValue("div", {
      staticClass: "cron-format-hint"
    }, [componentInstance2._v(componentInstance2._s(componentInstance2.$t("cronEditor.formatHint")))])])])], 1);
  }, [], false, null, "13964f68", null).exports;
export default {
  name: "DataRecipeManager",
  components: {
    deviceDataModel: DeviceDataModelComponent,
    cronEditor: componentOptions2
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
      var componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue, localValue2, localValue3;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance3.loading = true, prevValue.prev = 1, prevValue.next = 4, dataRecipeApi.dataRecipeList();
            case 4:
              if (localValue = prevValue.sent, (localValue2 = localValue && localValue.data ? localValue.data : localValue) && (localValue2.code === 0 || localValue2.code === 200)) {
                prevValue.next = 8;
                break;
              }
              throw new Error(localValue2 && localValue2.msg || componentInstance3.$t("recipe.listFailed"));
            case 8:
              localValue3 = Array.isArray(localValue2.data) ? localValue2.data : Array.isArray(localValue2.list) ? localValue2.list : [];
              componentInstance3.recipes = localValue3.map(componentInstance3.normalizeRecipe);
              prevValue.next = 16;
              break;
            case 12:
              prevValue.prev = 12;
              prevValue.t0 = prevValue.catch(1);
              componentInstance3.recipes = [];
              componentInstance3.$message.error(prevValue.t0.message || componentInstance3.$t("recipe.listFailed"));
            case 16:
              return prevValue.prev = 16, componentInstance3.loading = false, prevValue.finish(16);
            case 19:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 12, 16, 19]]);
      }))();
    },
    normalizeRecipe: function (valueA) {
      var selectedValue5 = valueA || {},
        selectedValue6 = selectedValue5.draft || selectedValue5.Draft || {};
      if ("string" == typeof selectedValue6) try {
        selectedValue6 = JSON.parse(selectedValue6);
      } catch (localValue4) {
        selectedValue6 = {};
      }
      var selectedValue7 = Array.isArray(selectedValue6.items) ? selectedValue6.items : Array.isArray(selectedValue6.Items) ? selectedValue6.Items : [],
        selectedValue8 = selectedValue5.recipeNo || selectedValue5.RecipeNo || selectedValue6.recipeNo || selectedValue6.RecipeNo || "";
      return Object.assign({}, selectedValue5, {
        uuid: selectedValue5.uuid || selectedValue5.UUID || selectedValue5.RecipeUuid || selectedValue5.recipeUuid,
        name: selectedValue5.name || selectedValue5.Name || "",
        recipeNo: selectedValue8,
        description: selectedValue5.description || selectedValue5.Description || "",
        status: void 0 !== selectedValue5.status ? selectedValue5.status : selectedValue5.Status || 0,
        publishedVersion: void 0 !== selectedValue5.publishedVersion ? selectedValue5.publishedVersion : selectedValue5.PublishedVersion || 0,
        requireApproval: void 0 !== selectedValue5.requireApproval ? !!selectedValue5.requireApproval : !!selectedValue5.RequireApproval,
        approvalStatus: void 0 !== selectedValue5.approvalStatus ? selectedValue5.approvalStatus : selectedValue5.ApprovalStatus || 0,
        updatedAt: selectedValue5.updatedAt || selectedValue5.UpdatedAt,
        draft: Object.assign({}, selectedValue6, {
          recipeNo: selectedValue8,
          version: selectedValue6.version || selectedValue6.Version || selectedValue5.publishedVersion || selectedValue5.PublishedVersion || "",
          requireApproval: void 0 !== selectedValue6.requireApproval ? !!selectedValue6.requireApproval : !!selectedValue5.RequireApproval,
          batchNo: selectedValue6.batchNo || "",
          items: selectedValue7.map(this.normalizeItem)
        })
      });
    },
    normalizeItem: function (valueB, valueC) {
      var selectedValue9 = valueB || {};
      return Object.assign({}, selectedValue9, {
        _key: selectedValue9._key || "".concat(selectedValue9.deviceKey || selectedValue9.DeviceKey || selectedValue9.deviceUuid || selectedValue9.DeviceUuid || "point", "-").concat(selectedValue9.pointKey || selectedValue9.PointKey || valueC, "-").concat(valueC),
        parameterName: selectedValue9.parameterName || selectedValue9.ParameterName || selectedValue9.dataName || selectedValue9.DataName || "",
        deviceName: selectedValue9.deviceName || selectedValue9.DeviceName || "",
        deviceKey: selectedValue9.deviceKey || selectedValue9.DeviceKey || selectedValue9.deviceUuid || selectedValue9.DeviceUuid || "",
        dataName: selectedValue9.dataName || selectedValue9.DataName || selectedValue9.pointKey || selectedValue9.PointKey || "",
        pointKey: selectedValue9.pointKey || selectedValue9.PointKey || selectedValue9.dataUuid || selectedValue9.DataUuid || "",
        value: void 0 !== selectedValue9.value ? selectedValue9.value : selectedValue9.Value || "",
        unit: selectedValue9.unit || selectedValue9.Unit || "",
        minimumValue: selectedValue9.minimumValue || selectedValue9.MinimumValue || "",
        maximumValue: selectedValue9.maximumValue || selectedValue9.MaximumValue || "",
        verify: void 0 !== selectedValue9.verify ? !!selectedValue9.verify : !!selectedValue9.Verify,
        feedbackPointKey: selectedValue9.feedbackPointKey || selectedValue9.FeedbackPointKey || "",
        feedbackName: selectedValue9.feedbackName || "",
        tolerance: void 0 !== selectedValue9.tolerance ? selectedValue9.tolerance : selectedValue9.Tolerance || 0,
        verifyDelayMs: Number(selectedValue9.verifyDelayMs || selectedValue9.VerifyDelayMs || 500),
        timeoutMs: Number(selectedValue9.timeoutMs || selectedValue9.TimeoutMs || 1000),
        retryCount: Number(selectedValue9.retryCount || selectedValue9.RetryCount || 1),
        order: selectedValue9.order || selectedValue9.Order || valueC + 1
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
    pickFeedbackPoint: function (valueD) {
      this.feedbackTarget = valueD;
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
        this.draft.items.some(function (item2) {
          return item2.deviceKey === recordInfo.DeviceSN && item2.pointKey === recordInfo.uuid;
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
      this.draft.items = this.draft.items.filter(function (item3) {
        return item3._key !== keyValue._key;
      });
      this.draft.items.forEach(function (item4, itemIndex) {
        item4.order = itemIndex + 1;
      });
    },
    validateDraft: function () {
      var componentInstance4 = this;
      if (!this.draft.name.trim()) throw new Error(this.$t("recipe.enterName"));
      if (!String(this.draft.version || "").trim()) throw new Error(this.$t("recipe.enterVersion"));
      if (!this.draft.items.length) throw new Error(this.$t("recipe.addParameterFirst"));
      this.draft.items.forEach(function (item5, itemIndex2) {
        if (!item5.deviceKey || !item5.pointKey) throw new Error(componentInstance4.$t("recipe.missingBinding", {
          index: itemIndex2 + 1
        }));
        if ("" === item5.value || null === item5.value || void 0 === item5.value) throw new Error(componentInstance4.$t("recipe.missingSetpoint", {
          name: item5.parameterName || item5.dataName
        }));
        if ("" !== item5.minimumValue && Number(item5.value) < Number(item5.minimumValue)) throw new Error(componentInstance4.$t("recipe.belowMinimum", {
          name: item5.parameterName
        }));
        if ("" !== item5.maximumValue && Number(item5.value) > Number(item5.maximumValue)) throw new Error(componentInstance4.$t("recipe.aboveMaximum", {
          name: item5.parameterName
        }));
        if (Number(item5.tolerance || 0) < 0) throw new Error(componentInstance4.$t("recipe.invalidTolerance"));
        if (Number(item5.verifyDelayMs || 0) < 0 || Number(item5.verifyDelayMs || 0) > 5000) throw new Error(componentInstance4.$t("recipe.invalidVerifyDelay"));
        if (Number(item5.timeoutMs || 0) < 0 || Number(item5.timeoutMs || 0) > 30000) throw new Error(componentInstance4.$t("recipe.invalidTimeout"));
        if (Number(item5.retryCount || 0) < 0 || Number(item5.retryCount || 0) > 5) throw new Error(componentInstance4.$t("recipe.invalidRetry"));
      });
    },
    ensureSuccess: function (response) {
      var selectedValue10 = response && response.data ? response.data : response;
      if (!selectedValue10 || selectedValue10.code !== 0 && selectedValue10.code !== 200) throw new Error(selectedValue10 && selectedValue10.msg || this.$t("recipe.operationFailed"));
      return selectedValue10;
    },
    saveRecipe: function () {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue5, localValue6, localValue7;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              prevValue2.prev = 0;
              componentInstance5.validateDraft();
              prevValue2.next = 8;
              break;
            case 4:
              return prevValue2.prev = 4, prevValue2.t0 = prevValue2.catch(0), componentInstance5.$message.error(prevValue2.t0.message), prevValue2.abrupt("return");
            case 8:
              if (localValue5 = {
                name: componentInstance5.draft.name.trim(),
                recipeNo: String(componentInstance5.draft.recipeNo || "").trim(),
                description: componentInstance5.draft.description,
                version: String(componentInstance5.draft.version || "").trim(),
                stopOnError: componentInstance5.draft.stopOnError,
                requireApproval: !!componentInstance5.draft.requireApproval,
                batchNo: componentInstance5.draft.batchNo || "",
                items: componentInstance5.draft.items.map(function (item6, itemIndex3) {
                  return {
                    parameterName: item6.parameterName || item6.dataName,
                    deviceName: item6.deviceName,
                    dataName: item6.dataName,
                    deviceKey: item6.deviceKey,
                    pointKey: item6.pointKey,
                    value: String(item6.value),
                    unit: item6.unit,
                    minimumValue: item6.minimumValue,
                    maximumValue: item6.maximumValue,
                    verify: !!item6.verify,
                    feedbackPointKey: item6.feedbackPointKey,
                    tolerance: Number(item6.tolerance || 0),
                    verifyDelayMs: Number(item6.verifyDelayMs || 0),
                    timeoutMs: Number(item6.timeoutMs || 0),
                    retryCount: Number(item6.retryCount || 0),
                    order: itemIndex3 + 1
                  };
                })
              }, componentInstance5.saving = true, prevValue2.prev = 10, !componentInstance5.editing) {
                prevValue2.next = 17;
                break;
              }
              return prevValue2.next = 14, dataRecipeApi.dataRecipeSave(componentInstance5.editingUuid, localValue5);
            case 14:
              prevValue2.t1 = prevValue2.sent;
              prevValue2.next = 20;
              break;
            case 17:
              return prevValue2.next = 19, dataRecipeApi.dataRecipeCreate(localValue5);
            case 19:
              prevValue2.t1 = prevValue2.sent;
            case 20:
              return localValue6 = prevValue2.t1, localValue7 = componentInstance5.ensureSuccess(localValue6), componentInstance5.$message.success(localValue7 && localValue7.msg || componentInstance5.$t("recipe.saved")), componentInstance5.editorVisible = false, prevValue2.next = 26, componentInstance5.loadRecipes();
            case 26:
              prevValue2.next = 31;
              break;
            case 28:
              prevValue2.prev = 28;
              prevValue2.t2 = prevValue2.catch(10);
              componentInstance5.$message.error(prevValue2.t2.message || componentInstance5.$t("recipe.saveFailed"));
            case 31:
              return prevValue2.prev = 31, componentInstance5.saving = false, prevValue2.finish(31);
            case 34:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2, null, [[0, 4], [10, 28, 31, 34]]);
      }))();
    },
    publish: function (recordEntry) {
      var componentInstance6 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
        var localValue8;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              if (!(localValue8 = recordEntry.draft && recordEntry.draft.version) || String(localValue8) !== String(recordEntry.publishedVersion || "")) {
                prevValue3.next = 4;
                break;
              }
              return componentInstance6.$message.warning(componentInstance6.$t("recipe.publishSameVersion")), prevValue3.abrupt("return");
            case 4:
              return prevValue3.prev = 4, prevValue3.t0 = componentInstance6, prevValue3.next = 8, dataRecipeApi.dataRecipePublish(recordEntry.uuid);
            case 8:
              return prevValue3.t1 = prevValue3.sent, prevValue3.t0.ensureSuccess.call(prevValue3.t0, prevValue3.t1), componentInstance6.$message.success(componentInstance6.$t("recipe.publishSuccess")), prevValue3.next = 13, componentInstance6.loadRecipes();
            case 13:
              prevValue3.next = 18;
              break;
            case 15:
              prevValue3.prev = 15;
              prevValue3.t2 = prevValue3.catch(4);
              componentInstance6.$message.error(prevValue3.t2.message || componentInstance6.$t("recipe.publishFailed"));
            case 18:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue3, null, [[4, 15]]);
      }))();
    },
    download: function (draftValue) {
      this.currentDownloadRecipe = draftValue;
      this.downloadBatchNo = draftValue.draft && draftValue.draft.batchNo || "";
      this.batchVisible = true;
    },
    confirmDownload: function () {
      var componentInstance7 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
        var localValue9, localValue10;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              if (componentInstance7.currentDownloadRecipe) {
                prevValue4.next = 2;
                break;
              }
              return prevValue4.abrupt("return");
            case 2:
              return localValue9 = componentInstance7.currentDownloadRecipe, componentInstance7.batchVisible = false, prevValue4.prev = 4, prevValue4.t0 = componentInstance7, prevValue4.next = 8, dataRecipeApi.dataRecipeExecute(localValue9.uuid, componentInstance7.downloadBatchNo);
            case 8:
              return prevValue4.t1 = prevValue4.sent, localValue10 = prevValue4.t0.ensureSuccess.call(prevValue4.t0, prevValue4.t1).data, componentInstance7.$message[localValue10 && localValue10.failed ? "warning" : "success"](localValue10 && localValue10.failed ? componentInstance7.$t("recipe.downloadFailed") : componentInstance7.$t("recipe.downloaded")), prevValue4.next = 13, componentInstance7.loadRecipes();
            case 13:
              prevValue4.next = 18;
              break;
            case 15:
              prevValue4.prev = 15;
              prevValue4.t2 = prevValue4.catch(4);
              componentInstance7.$message.error(prevValue4.t2.message || componentInstance7.$t("recipe.downloadFailed"));
            case 18:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue4, null, [[4, 15]]);
      }))();
    },
    showExecutions: function (entityRecord) {
      var componentInstance8 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5() {
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              return componentInstance8.currentExecutionRecipe = entityRecord, componentInstance8.executionVisible = true, componentInstance8.executionLoading = true, prevValue5.prev = 3, prevValue5.t1 = componentInstance8, prevValue5.next = 7, dataRecipeApi.dataRecipeExecutions(entityRecord.uuid);
            case 7:
              if (prevValue5.t2 = prevValue5.sent, prevValue5.t0 = prevValue5.t1.ensureSuccess.call(prevValue5.t1, prevValue5.t2).data, prevValue5.t0) {
                prevValue5.next = 11;
                break;
              }
              prevValue5.t0 = [];
            case 11:
              componentInstance8.executions = prevValue5.t0;
              prevValue5.next = 17;
              break;
            case 14:
              prevValue5.prev = 14;
              prevValue5.t3 = prevValue5.catch(3);
              componentInstance8.$message.error(prevValue5.t3.message || componentInstance8.$t("recipe.recordLoadFailed"));
            case 17:
              return prevValue5.prev = 17, componentInstance8.executionLoading = false, prevValue5.finish(17);
            case 20:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue5, null, [[3, 14, 17, 20]]);
      }))();
    },
    showExecutionDetail: function (optionRecord) {
      var componentInstance9 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6() {
        var localValue11;
        return regeneratorRuntime.a().wrap(function (prevValue6) {
          for (;;) switch (prevValue6.prev = prevValue6.next) {
            case 0:
              if (componentInstance9.currentExecutionRecipe) {
                prevValue6.next = 2;
                break;
              }
              return prevValue6.abrupt("return");
            case 2:
              return componentInstance9.detailVisible = true, componentInstance9.detailLoading = true, prevValue6.prev = 4, prevValue6.t0 = componentInstance9, prevValue6.next = 8, dataRecipeApi.dataRecipeGetExecution(componentInstance9.currentExecutionRecipe.uuid, optionRecord.uuid);
            case 8:
              prevValue6.t1 = prevValue6.sent;
              localValue11 = prevValue6.t0.ensureSuccess.call(prevValue6.t0, prevValue6.t1);
              componentInstance9.details = localValue11.data && localValue11.data.items ? localValue11.data.items : [];
              prevValue6.next = 17;
              break;
            case 13:
              prevValue6.prev = 13;
              prevValue6.t2 = prevValue6.catch(4);
              componentInstance9.details = [];
              componentInstance9.$message.error(prevValue6.t2.message || componentInstance9.$t("recipe.recordLoadFailed"));
            case 17:
              return prevValue6.prev = 17, componentInstance9.detailLoading = false, prevValue6.finish(17);
            case 20:
            case "end":
              return prevValue6.stop();
          }
        }, resolveValue6, null, [[4, 13, 17, 20]]);
      }))();
    },
    showVersions: function (currentRecord) {
      var componentInstance10 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7() {
        var localValue12;
        return regeneratorRuntime.a().wrap(function (prevValue7) {
          for (;;) switch (prevValue7.prev = prevValue7.next) {
            case 0:
              return componentInstance10.currentVersionRecipe = currentRecord, componentInstance10.versionVisible = true, componentInstance10.versionLoading = true, prevValue7.prev = 3, prevValue7.t0 = componentInstance10, prevValue7.next = 7, dataRecipeApi.dataRecipeVersions(currentRecord.uuid);
            case 7:
              prevValue7.t1 = prevValue7.sent;
              localValue12 = prevValue7.t0.ensureSuccess.call(prevValue7.t0, prevValue7.t1);
              componentInstance10.versions = localValue12.data || [];
              prevValue7.next = 16;
              break;
            case 12:
              prevValue7.prev = 12;
              prevValue7.t2 = prevValue7.catch(3);
              componentInstance10.versions = [];
              componentInstance10.$message.error(prevValue7.t2.message || componentInstance10.$t("recipe.listFailed"));
            case 16:
              return prevValue7.prev = 16, componentInstance10.versionLoading = false, prevValue7.finish(16);
            case 19:
            case "end":
              return prevValue7.stop();
          }
        }, resolveValue7, null, [[3, 12, 16, 19]]);
      }))();
    },
    rollback: function (selectedRecord) {
      var componentInstance11 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8() {
        return regeneratorRuntime.a().wrap(function (prevValue8) {
          for (;;) switch (prevValue8.prev = prevValue8.next) {
            case 0:
              if (componentInstance11.currentVersionRecipe) {
                prevValue8.next = 2;
                break;
              }
              return prevValue8.abrupt("return");
            case 2:
              return prevValue8.prev = 2, prevValue8.t0 = componentInstance11, prevValue8.next = 6, dataRecipeApi.dataRecipeRollback(componentInstance11.currentVersionRecipe.uuid, selectedRecord.uuid);
            case 6:
              return prevValue8.t1 = prevValue8.sent, prevValue8.t0.ensureSuccess.call(prevValue8.t0, prevValue8.t1), componentInstance11.$message.success(componentInstance11.$t("recipe.rollback") + " " + componentInstance11.$t("recipe.publishSuccess")), componentInstance11.versionVisible = false, prevValue8.next = 12, componentInstance11.loadRecipes();
            case 12:
              prevValue8.next = 17;
              break;
            case 14:
              prevValue8.prev = 14;
              prevValue8.t2 = prevValue8.catch(2);
              componentInstance11.$message.error(prevValue8.t2.message || componentInstance11.$t("recipe.operationFailed"));
            case 17:
            case "end":
              return prevValue8.stop();
          }
        }, resolveValue8, null, [[2, 14]]);
      }))();
    },
    saveBlob: function (response2, valueE) {
      var selectedValue11 = response2 && void 0 !== response2.data ? response2.data : response2,
        selectedValue12 = selectedValue11 instanceof Blob ? selectedValue11 : new Blob([selectedValue11]),
        createObjectURLValue = URL.createObjectURL(selectedValue12),
        createElementValue = document.createElement("a");
      createElementValue.href = createObjectURLValue;
      createElementValue.download = valueE;
      document.body.appendChild(createElementValue);
      createElementValue.click();
      document.body.removeChild(createElementValue);
      URL.revokeObjectURL(createObjectURLValue);
    },
    downloadTemplate: function () {
      var componentInstance12 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9() {
        var localValue13;
        return regeneratorRuntime.a().wrap(function (prevValue9) {
          for (;;) switch (prevValue9.prev = prevValue9.next) {
            case 0:
              return prevValue9.prev = 0, prevValue9.next = 3, dataRecipeApi.dataRecipeTemplate();
            case 3:
              localValue13 = prevValue9.sent;
              componentInstance12.saveBlob(localValue13, "recipe-template.xlsx");
              prevValue9.next = 10;
              break;
            case 7:
              prevValue9.prev = 7;
              prevValue9.t0 = prevValue9.catch(0);
              componentInstance12.$message.error(prevValue9.t0.message || componentInstance12.$t("recipe.operationFailed"));
            case 10:
            case "end":
              return prevValue9.stop();
          }
        }, resolveValue9, null, [[0, 7]]);
      }))();
    },
    openImport: function () {
      this.$refs.excelInput.value = "";
      this.$refs.excelInput.click();
    },
    onImportFile: function (event) {
      var componentInstance13 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10() {
        var localValue14, localValue15, localValue16, localValue17;
        return regeneratorRuntime.a().wrap(function (prevValue10) {
          for (;;) switch (prevValue10.prev = prevValue10.next) {
            case 0:
              if (localValue14 = event.target.files && event.target.files[0]) {
                prevValue10.next = 3;
                break;
              }
              return prevValue10.abrupt("return");
            case 3:
              return prevValue10.prev = 3, prevValue10.t0 = componentInstance13, prevValue10.next = 7, dataRecipeApi.dataRecipeImport(localValue14);
            case 7:
              prevValue10.t1 = prevValue10.sent;
              localValue15 = prevValue10.t0.ensureSuccess.call(prevValue10.t0, prevValue10.t1);
              localValue16 = localValue15.data || {};
              localValue17 = localValue16.definition || {};
              componentInstance13.editing = false;
              componentInstance13.editingUuid = "";
              componentInstance13.draft = Object.assign({
                name: "",
                recipeNo: "",
                description: "",
                version: "",
                stopOnError: true,
                requireApproval: false,
                items: []
              }, {
                name: localValue17.name || localValue14.name.replace(/\.xlsx$/i, ""),
                recipeNo: localValue17.recipeNo || "",
                description: localValue17.description || "",
                version: "",
                requireApproval: false,
                batchNo: localValue16.batchNo || "",
                items: (localValue17.items || []).map(componentInstance13.normalizeItem)
              });
              componentInstance13.editorVisible = true;
              componentInstance13.$message.success(componentInstance13.$t("recipe.importSuccess"));
              prevValue10.next = 21;
              break;
            case 18:
              prevValue10.prev = 18;
              prevValue10.t2 = prevValue10.catch(3);
              componentInstance13.$message.error(prevValue10.t2.message || componentInstance13.$t("recipe.importFailed"));
            case 21:
            case "end":
              return prevValue10.stop();
          }
        }, resolveValue10, null, [[3, 18]]);
      }))();
    },
    exportRecipe: function (recordA) {
      var componentInstance14 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11() {
        var localValue18;
        return regeneratorRuntime.a().wrap(function (prevValue11) {
          for (;;) switch (prevValue11.prev = prevValue11.next) {
            case 0:
              return prevValue11.prev = 0, prevValue11.next = 3, dataRecipeApi.dataRecipeExport(recordA.uuid);
            case 3:
              localValue18 = prevValue11.sent;
              componentInstance14.saveBlob(localValue18, "recipe-" + recordA.uuid + ".xlsx");
              prevValue11.next = 10;
              break;
            case 7:
              prevValue11.prev = 7;
              prevValue11.t0 = prevValue11.catch(0);
              componentInstance14.$message.error(prevValue11.t0.message || componentInstance14.$t("recipe.operationFailed"));
            case 10:
            case "end":
              return prevValue11.stop();
          }
        }, resolveValue11, null, [[0, 7]]);
      }))();
    },
    showChainReport: function () {
      var componentInstance15 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue12() {
        return regeneratorRuntime.a().wrap(function (prevValue12) {
          for (;;) switch (prevValue12.prev = prevValue12.next) {
            case 0:
              return componentInstance15.chainVisible = true, componentInstance15.chainReport = {}, prevValue12.prev = 2, prevValue12.t1 = componentInstance15, prevValue12.next = 6, dataRecipeApi.dataRecipeVerifyChain();
            case 6:
              if (prevValue12.t2 = prevValue12.sent, prevValue12.t0 = prevValue12.t1.ensureSuccess.call(prevValue12.t1, prevValue12.t2).data, prevValue12.t0) {
                prevValue12.next = 10;
                break;
              }
              prevValue12.t0 = {};
            case 10:
              componentInstance15.chainReport = prevValue12.t0;
              prevValue12.next = 16;
              break;
            case 13:
              prevValue12.prev = 13;
              prevValue12.t3 = prevValue12.catch(2);
              componentInstance15.$message.error(prevValue12.t3.message || componentInstance15.$t("recipe.operationFailed"));
            case 16:
            case "end":
              return prevValue12.stop();
          }
        }, resolveValue12, null, [[2, 13]]);
      }))();
    },
    showApprovals: function (recordB) {
      var componentInstance16 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue13() {
        return regeneratorRuntime.a().wrap(function (prevValue13) {
          for (;;) switch (prevValue13.prev = prevValue13.next) {
            case 0:
              return componentInstance16.currentApprovalRecipe = recordB, componentInstance16.approvalVisible = true, componentInstance16.approvalLoading = true, prevValue13.prev = 3, prevValue13.t1 = componentInstance16, prevValue13.next = 7, dataRecipeApi.dataRecipeApprovals(recordB.uuid);
            case 7:
              if (prevValue13.t2 = prevValue13.sent, prevValue13.t0 = prevValue13.t1.ensureSuccess.call(prevValue13.t1, prevValue13.t2).data, prevValue13.t0) {
                prevValue13.next = 11;
                break;
              }
              prevValue13.t0 = [];
            case 11:
              componentInstance16.approvals = prevValue13.t0;
              prevValue13.next = 18;
              break;
            case 14:
              prevValue13.prev = 14;
              prevValue13.t3 = prevValue13.catch(3);
              componentInstance16.approvals = [];
              componentInstance16.$message.error(prevValue13.t3.message || componentInstance16.$t("recipe.operationFailed"));
            case 18:
              return prevValue13.prev = 18, componentInstance16.approvalLoading = false, prevValue13.finish(18);
            case 21:
            case "end":
              return prevValue13.stop();
          }
        }, resolveValue13, null, [[3, 14, 18, 21]]);
      }))();
    },
    decideApproval: function (versionUuidValue, valueF) {
      var componentInstance17 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue14() {
        return regeneratorRuntime.a().wrap(function (prevValue14) {
          for (;;) switch (prevValue14.prev = prevValue14.next) {
            case 0:
              if (componentInstance17.currentApprovalRecipe) {
                prevValue14.next = 2;
                break;
              }
              return prevValue14.abrupt("return");
            case 2:
              return prevValue14.prev = 2, prevValue14.t0 = componentInstance17, prevValue14.next = 6, dataRecipeApi.dataRecipeApprove(componentInstance17.currentApprovalRecipe.uuid, versionUuidValue.versionUuid, valueF, "");
            case 6:
              return prevValue14.t1 = prevValue14.sent, prevValue14.t0.ensureSuccess.call(prevValue14.t0, prevValue14.t1), componentInstance17.$message.success(componentInstance17.$t("recipe.approveSuccess")), prevValue14.t3 = componentInstance17, prevValue14.next = 12, dataRecipeApi.dataRecipeApprovals(componentInstance17.currentApprovalRecipe.uuid);
            case 12:
              if (prevValue14.t4 = prevValue14.sent, prevValue14.t2 = prevValue14.t3.ensureSuccess.call(prevValue14.t3, prevValue14.t4).data, prevValue14.t2) {
                prevValue14.next = 16;
                break;
              }
              prevValue14.t2 = [];
            case 16:
              return componentInstance17.approvals = prevValue14.t2, prevValue14.next = 19, componentInstance17.loadRecipes();
            case 19:
              prevValue14.next = 24;
              break;
            case 21:
              prevValue14.prev = 21;
              prevValue14.t5 = prevValue14.catch(2);
              componentInstance17.$message.error(prevValue14.t5.message || componentInstance17.$t("recipe.operationFailed"));
            case 24:
            case "end":
              return prevValue14.stop();
          }
        }, resolveValue14, null, [[2, 21]]);
      }))();
    },
    showSchedules: function (valueG) {
      var componentInstance18 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue15() {
        return regeneratorRuntime.a().wrap(function (prevValue15) {
          for (;;) switch (prevValue15.prev = prevValue15.next) {
            case 0:
              return componentInstance18.currentScheduleRecipe = valueG, componentInstance18.scheduleVisible = true, prevValue15.next = 4, componentInstance18.refreshSchedules();
            case 4:
            case "end":
              return prevValue15.stop();
          }
        }, resolveValue15);
      }))();
    },
    refreshSchedules: function () {
      var componentInstance19 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue16() {
        return regeneratorRuntime.a().wrap(function (prevValue16) {
          for (;;) switch (prevValue16.prev = prevValue16.next) {
            case 0:
              if (componentInstance19.currentScheduleRecipe) {
                prevValue16.next = 2;
                break;
              }
              return prevValue16.abrupt("return");
            case 2:
              return componentInstance19.scheduleLoading = true, prevValue16.prev = 3, prevValue16.t1 = componentInstance19, prevValue16.next = 7, dataRecipeApi.dataRecipeSchedules(componentInstance19.currentScheduleRecipe.uuid);
            case 7:
              if (prevValue16.t2 = prevValue16.sent, prevValue16.t0 = prevValue16.t1.ensureSuccess.call(prevValue16.t1, prevValue16.t2).data, prevValue16.t0) {
                prevValue16.next = 11;
                break;
              }
              prevValue16.t0 = [];
            case 11:
              componentInstance19.schedules = prevValue16.t0;
              prevValue16.next = 18;
              break;
            case 14:
              prevValue16.prev = 14;
              prevValue16.t3 = prevValue16.catch(3);
              componentInstance19.schedules = [];
              componentInstance19.$message.error(prevValue16.t3.message || componentInstance19.$t("recipe.operationFailed"));
            case 18:
              return prevValue16.prev = 18, componentInstance19.scheduleLoading = false, prevValue16.finish(18);
            case 21:
            case "end":
              return prevValue16.stop();
          }
        }, resolveValue16, null, [[3, 14, 18, 21]]);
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
      var componentInstance20 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue17() {
        return regeneratorRuntime.a().wrap(function (prevValue17) {
          for (;;) switch (prevValue17.prev = prevValue17.next) {
            case 0:
              if (componentInstance20.currentScheduleRecipe) {
                prevValue17.next = 2;
                break;
              }
              return prevValue17.abrupt("return");
            case 2:
              if (componentInstance20.scheduleDraft.cronExpression) {
                prevValue17.next = 5;
                break;
              }
              return componentInstance20.$message.error(componentInstance20.$t("recipe.cronRequired")), prevValue17.abrupt("return");
            case 5:
              return componentInstance20.scheduleSaving = true, prevValue17.prev = 6, prevValue17.t0 = componentInstance20, prevValue17.next = 10, dataRecipeApi.dataRecipeScheduleCreate(componentInstance20.currentScheduleRecipe.uuid, componentInstance20.scheduleDraft.cronExpression, componentInstance20.scheduleDraft.name, componentInstance20.scheduleDraft.batchNo);
            case 10:
              return prevValue17.t1 = prevValue17.sent, prevValue17.t0.ensureSuccess.call(prevValue17.t0, prevValue17.t1), componentInstance20.$message.success(componentInstance20.$t("recipe.scheduleSaved")), componentInstance20.scheduleEditorVisible = false, prevValue17.next = 16, componentInstance20.refreshSchedules();
            case 16:
              prevValue17.next = 21;
              break;
            case 18:
              prevValue17.prev = 18;
              prevValue17.t2 = prevValue17.catch(6);
              componentInstance20.$message.error(prevValue17.t2.message || componentInstance20.$t("recipe.operationFailed"));
            case 21:
              return prevValue17.prev = 21, componentInstance20.scheduleSaving = false, prevValue17.finish(21);
            case 24:
            case "end":
              return prevValue17.stop();
          }
        }, resolveValue17, null, [[6, 18, 21, 24]]);
      }))();
    },
    toggleSchedule: function (recordC, valueH) {
      var componentInstance21 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue18() {
        return regeneratorRuntime.a().wrap(function (prevValue18) {
          for (;;) switch (prevValue18.prev = prevValue18.next) {
            case 0:
              return prevValue18.prev = 0, prevValue18.t0 = componentInstance21, prevValue18.next = 4, dataRecipeApi.dataRecipeScheduleUpdate(recordC.uuid, recordC.cronExpression, recordC.name, recordC.batchNo, valueH);
            case 4:
              return prevValue18.t1 = prevValue18.sent, prevValue18.t0.ensureSuccess.call(prevValue18.t0, prevValue18.t1), prevValue18.next = 8, componentInstance21.refreshSchedules();
            case 8:
              prevValue18.next = 13;
              break;
            case 10:
              prevValue18.prev = 10;
              prevValue18.t2 = prevValue18.catch(0);
              componentInstance21.$message.error(prevValue18.t2.message || componentInstance21.$t("recipe.operationFailed"));
            case 13:
            case "end":
              return prevValue18.stop();
          }
        }, resolveValue18, null, [[0, 10]]);
      }))();
    },
    removeSchedule: function (recordD) {
      var componentInstance22 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue19() {
        return regeneratorRuntime.a().wrap(function (prevValue19) {
          for (;;) switch (prevValue19.prev = prevValue19.next) {
            case 0:
              return prevValue19.prev = 0, prevValue19.t0 = componentInstance22, prevValue19.next = 4, dataRecipeApi.dataRecipeScheduleDelete(recordD.uuid);
            case 4:
              return prevValue19.t1 = prevValue19.sent, prevValue19.t0.ensureSuccess.call(prevValue19.t0, prevValue19.t1), componentInstance22.$message.success(componentInstance22.$t("recipe.scheduleDeleted")), prevValue19.next = 9, componentInstance22.refreshSchedules();
            case 9:
              prevValue19.next = 14;
              break;
            case 11:
              prevValue19.prev = 11;
              prevValue19.t2 = prevValue19.catch(0);
              componentInstance22.$message.error(prevValue19.t2.message || componentInstance22.$t("recipe.operationFailed"));
            case 14:
            case "end":
              return prevValue19.stop();
          }
        }, resolveValue19, null, [[0, 11]]);
      }))();
    },
    recipeVerifyLabel: function (recordE) {
      return recordE.value ? recordE.verified ? this.$t("recipe.verified") : this.$t("recipe.verifyNo") : "-";
    },
    statusText: function (valueJ) {
      return valueJ === 1 ? this.$t("recipe.published") : valueJ === 5 ? this.$t("recipe.approvePending") : valueJ === 2 ? this.$t("recipe.failed") : valueJ === 4 ? this.$t("recipe.running") : this.$t("recipe.draft");
    },
    statusColor: function (valueK) {
      return valueK === 1 ? "green" : valueK === 2 ? "red" : valueK === 5 ? "blue" : valueK === 4 ? "cyan" : "orange";
    },
    executionStatus: function (valueL) {
      return valueL === 3 ? this.$t("recipe.success") : valueL === 2 ? this.$t("recipe.failed") : this.$t("recipe.running");
    },
    formatDate: function (valueM) {
      return valueM ? dateFormat.formatDateTimeValue(valueM, "yyyy-MM-dd hh:mm:ss") : "-";
    },
    confirmRemove: function (valueN) {
      var componentInstance23 = this;
      this.$confirm({
        title: this.$t("recipe.confirmDelete"),
        okType: "danger",
        okText: this.$t("recipe.delete"),
        cancelText: this.$t("recipe.close"),
        onOk: function () {
          return componentInstance23.remove(valueN);
        }
      });
    },
    remove: function (recordF) {
      var componentInstance24 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue20() {
        return regeneratorRuntime.a().wrap(function (prevValue20) {
          for (;;) switch (prevValue20.prev = prevValue20.next) {
            case 0:
              return prevValue20.prev = 0, prevValue20.t0 = componentInstance24, prevValue20.next = 4, dataRecipeApi.dataRecipeDelete(recordF.uuid);
            case 4:
              return prevValue20.t1 = prevValue20.sent, prevValue20.t0.ensureSuccess.call(prevValue20.t0, prevValue20.t1), componentInstance24.$message.success(componentInstance24.$t("recipe.deleted")), prevValue20.next = 9, componentInstance24.loadRecipes();
            case 9:
              prevValue20.next = 14;
              break;
            case 11:
              prevValue20.prev = 11;
              prevValue20.t2 = prevValue20.catch(0);
              componentInstance24.$message.error(prevValue20.t2.message || componentInstance24.$t("recipe.deleteFailed"));
            case 14:
            case "end":
              return prevValue20.stop();
          }
        }, resolveValue20, null, [[0, 11]]);
      }))();
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4647540c.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
  animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.permission-block {
  margin-bottom: 8px;
}
.permission-title {
  margin-bottom: 10px;
  color: #606266;
  font-weight: 500;
}
.menu-permission-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
}
.menu-operation-pane,
.menu-tree-pane {
  max-height: 470px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
}
.menu-tree-pane {
  padding: 8px 8px 8px 4px;
  min-height: 310px;
}
.menu-operation-pane {
  padding: 10px 12px;
  max-height: none;
}
.menu-operation-title {
  margin-bottom: 10px;
  color: #606266;
  font-size: 13px;
  font-weight: 500;
}
.menu-operation-list {
  display: block;
}
.menu-operation-row {
  display: grid;
  grid-template-columns: minmax(120px, 160px) 1fr;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-height: 38px;
  padding: 4px 0;
}
.menu-operation-name {
  min-width: 0;
  overflow: hidden;
  color: #303133;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-operation-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  -webkit-column-gap: 22px;
  -moz-column-gap: 22px;
  column-gap: 22px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.menu-operation-group .ant-checkbox-wrapper {
  margin-left: 0;
  line-height: 24px;
  white-space: nowrap;
}
.device-permission-block {
  height: 100%;
  margin-bottom: 0;
}
.device-permission-tip {
  margin-bottom: 8px;
  color: #909399;
  font-size: 12px;
}
.device-tree-pane {
  height: 430px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 8px 8px 8px 4px;
  background: #fff;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-1ce8e6ca.css */
.cron-editor .cron-static {
  line-height: 32px;
  color: #595959;
}
.cron-preview {
  padding: 10px 12px;
  background: #f7f7f7;
  border-radius: 4px;
}
.cron-preview-label {
  color: #595959;
}
.cron-preview code {
  color: #1890ff;
  font-weight: 600;
  font-size: 14px;
}
.cron-format-hint {
  margin-top: 4px;
  color: #8c8c8c;
  font-size: 12px;
}
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-482310d4 0.4s linear infinite;
  animation: nprogress-spinner-482310d4 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-482310d4 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-482310d4 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.recipe-page {
  width: 100%;
  min-height: 520px;
}
.recipe-list-card {
  width: 100%;
}
.recipe-list-card .ant-card-head {
  border-bottom: 2px solid #13c2c2;
}
.recipe-list-card .ant-card-head .ant-card-head-title {
  padding: 14px 0;
}
.recipe-list-card .ant-table-thead > tr > th {
  background: #f4f7fa;
  color: #1f2d3d;
  font-weight: 600;
  padding: 4px 12px;
}
.recipe-list-card .ant-table-tbody > tr > td {
  padding: 4px 12px;
}
.recipe-list-card .ant-table-tbody > tr:hover > td {
  background: #f0f9f9;
}
.card-title {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #1f2d3d;
}
.card-title .anticon {
  color: #13c2c2;
}
.modal-title {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}
.modal-title .anticon {
  color: #13c2c2;
}
.recipe-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e8edf2;
}
.recipe-toolbar .ant-btn {
  border-radius: 3px;
}
.recipe-toolbar .toolbar-divider {
  width: 1px;
  height: 20px;
  margin: 0 4px;
  background: #e8edf2;
}
.recipe-actions {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 2px;
  white-space: nowrap;
}
.recipe-actions .ant-btn-link {
  padding: 0 6px;
  height: 28px;
}
.danger-text {
  color: #ff4d4f;
}
.recipe-editor-form .form-section {
  padding: 0 0 2px;
  margin-bottom: 12px;
  border-bottom: 1px dashed #e8edf2;
}
.recipe-editor-form .form-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}
.recipe-editor-form .form-section-title {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #1f2d3d;
  line-height: 1;
}
.recipe-editor-form .form-section-title .section-index {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  min-width: 24px;
  height: 20px;
  padding: 0 5px;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  background: #13c2c2;
  border-radius: 2px;
  letter-spacing: 0.5px;
}
.recipe-editor-form .ant-form-item-label {
  padding-bottom: 4px;
  line-height: 18px;
}
.recipe-editor-form .ant-form-item-label > label {
  color: #6b7c8f;
  font-weight: 500;
}
.recipe-editor-form .ant-form-item {
  margin-bottom: 12px;
}
.recipe-editor-form .section-tail,
.recipe-editor-form .section-tail .ant-form-item {
  margin-bottom: 0;
}
.recipe-editor-form .ant-table-body::-webkit-scrollbar,
.recipe-editor-form .ant-table-content::-webkit-scrollbar {
  width: 8px;
  height: 10px;
}
.recipe-editor-form .ant-table-body::-webkit-scrollbar-thumb,
.recipe-editor-form .ant-table-content::-webkit-scrollbar-thumb {
  border-radius: 5px;
  background: #13c2c2;
  border: 2px solid #e6fffb;
}
.recipe-editor-form .ant-table-body::-webkit-scrollbar-thumb:hover,
.recipe-editor-form .ant-table-content::-webkit-scrollbar-thumb:hover {
  background: #09a8a8;
}
.recipe-editor-form .ant-table-body::-webkit-scrollbar-track,
.recipe-editor-form .ant-table-content::-webkit-scrollbar-track {
  border-radius: 5px;
  background: #e6fffb;
}
.recipe-editor-form .ant-table-body::-webkit-scrollbar-button,
.recipe-editor-form .ant-table-content::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.recipe-editor-modal .ant-modal-body::-webkit-scrollbar {
  width: 8px;
  height: 10px;
}
.recipe-editor-modal .ant-modal-body::-webkit-scrollbar-thumb {
  border-radius: 5px;
  background: #13c2c2;
  border: 2px solid #e6fffb;
}
.recipe-editor-modal .ant-modal-body::-webkit-scrollbar-thumb:hover {
  background: #09a8a8;
}
.recipe-editor-modal .ant-modal-body::-webkit-scrollbar-track {
  border-radius: 5px;
  background: #e6fffb;
}
.recipe-editor-modal .ant-modal-body::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.switch-field {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 10px;
  height: 32px;
}
.switch-field .switch-label {
  color: #6b7c8f;
  font-size: 13px;
}
.feedback-cell {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 2px;
}
.feedback-cell .ant-btn-link {
  padding: 0 4px;
  height: 28px;
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.feedback-cell .feedback-clear {
  -webkit-box-flex: 0;
  -ms-flex: none;
  flex: none;
  color: #ff4d4f;
  cursor: pointer;
  font-size: 14px;
}
.form-section-parameters .parameter-count {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  min-width: 22px;
  height: 20px;
  padding: 0 6px;
  font-size: 12px;
  font-weight: 600;
  color: #13c2c2;
  background: rgba(19, 194, 194, 0.1);
  border-radius: 10px;
}
.parameter-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  margin: 0 0 12px;
  padding: 10px 14px;
  background: #f4f7fa;
  border: 1px solid #e8edf2;
  border-radius: 3px;
}
.parameter-toolbar .parameter-toolbar-hint {
  color: #6b7c8f;
  font-size: 12px;
}
.recipe-note {
  color: #6b7c8f;
  margin-top: 12px;
  font-size: 12px;
  line-height: 1.6;
}
.recipe-note .anticon {
  margin-right: 6px;
  color: #13c2c2;
}
.danger-link {
  color: #ff4d4f;
}
.add-parameter-button > span {
  display: inline !important;
  color: #fff !important;
}
@media (max-width: 1100px) {
  .recipe-list-card {
    margin-bottom: 16px;
  }
}
</style>
