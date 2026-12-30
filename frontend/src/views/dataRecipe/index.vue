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
                <input type="file" accept=".xlsx" ref="&quot;excelInput&quot;" style="display: none" @change="onImportFile"/>
                <a-table row-key="uuid" :columns="recipeColumns" :data-source="recipes" :loading="loading" :pagination="{pageSize:10,showSizeChanger:true}" bordered="">
                  <template #status="slotProps">
                    <a-tag :color="statusColor(slotProps)">
                      {{ statusText(slotProps) }}</a-tag>
                    </template>
                    <template #parameterCount="slotProps">
                      {{ slotIndex.draft.items.length }}</template>
                      <template #updatedAt="slotProps">
                        {{ formatDate(slotProps) }}</template>
                        <template #recipeActions="slotProps">
                          <span class="recipe-actions">
                            <a-button type="link" icon="edit" @click="(event549) => (openEdit(slotIndex))">
                              {{ $t("recipe.edit") }}</a-button>
                              <template v-if="0===slotIndex.status">
                                <a-button type="link" icon="upload" @click="(event551) => (publish(slotIndex))">
                                  {{ $t("recipe.publish") }}</a-button>
                                </template>
                                <template v-else>
                                </template>
                                <a-button type="link" icon="download" @click="(event553) => (download(slotIndex))">
                                  {{ $t("recipe.download") }}</a-button>
                                  <a-dropdown>
                                    <a-button type="link" icon="ellipsis">
                                      {{ $t("recipe.more") }}</a-button>
                                      <a-menu slot="overlay">
                                        <a-menu-item key="records" @click="(event555) => (showExecutions(slotIndex))">
                                          <a-icon type="history">
                                          </a-icon>
                                          {{ $t("recipe.records") }}</a-menu-item>
                                          <a-menu-item key="versions" @click="(event557) => (showVersions(slotIndex))">
                                            <a-icon type="branches">
                                            </a-icon>
                                            {{ $t("recipe.versions") }}</a-menu-item>
                                            <a-menu-item key="export" @click="(event559) => (exportRecipe(slotIndex))">
                                              <a-icon type="export">
                                              </a-icon>
                                              {{ $t("recipe.export") }}</a-menu-item>
                                              <template v-if="slotIndex.requireApproval">
                                                <a-menu-item key="approvals" @click="(event561) => (showApprovals(slotIndex))">
                                                  <a-icon type="audit">
                                                  </a-icon>
                                                  {{ $t("recipe.approvals") }}</a-menu-item>
                                                </template>
                                                <template v-else>
                                                </template>
                                                <a-menu-item key="schedules" @click="(event563) => (showSchedules(slotIndex))">
                                                  <a-icon type="clock-circle">
                                                  </a-icon>
                                                  {{ $t("recipe.schedules") }}</a-menu-item>
                                                  <a-menu-divider>
                                                  </a-menu-divider>
                                                  <a-menu-item key="delete" @click="(event565) => (confirmRemove(slotIndex))">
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
                                        <a-modal :visible="editorVisible" width="1080" :confirm-loading="saving" :ok-text="editing?$t(&quot;recipe.save&quot;):$t(&quot;recipe.create&quot;)" class="recipe-editor-modal" @ok="saveRecipe" @cancel="closeEditor">
                                          <span slot="title" class="modal-title">
                                            <a-icon :type="editing?&quot;edit&quot;:&quot;plus-circle&quot;">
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
                                                      <a-form-item :label="$t(&quot;recipe.name&quot;)" required="">
                                                        <a-input :disabled="saving" :placeholder="$t(&quot;recipe.namePlaceholder&quot;)" v-model="draft.name">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col span="8">
                                                      <a-form-item :label="$t(&quot;recipe.recipeNo&quot;)">
                                                        <a-input :disabled="saving" :placeholder="$t(&quot;recipe.recipeNoPlaceholder&quot;)" v-model="draft.recipeNo">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col span="8">
                                                      <a-form-item :label="$t(&quot;recipe.version&quot;)" required="">
                                                        <a-input :disabled="saving" :placeholder="$t(&quot;recipe.versionPlaceholder&quot;)" v-model="draft.version">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col span="24" class="section-tail">
                                                      <a-form-item :label="$t(&quot;recipe.description&quot;)">
                                                        <a-input :disabled="saving" :placeholder="$t(&quot;recipe.optional&quot;)" v-model="draft.description">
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
                                                          <a-form-item :label="$t(&quot;recipe.batchNo&quot;)">
                                                            <a-input :disabled="saving" :placeholder="$t(&quot;recipe.batchNoPlaceholder&quot;)" v-model="draft.batchNo">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                        <a-col span="12">
                                                          <a-form-item :label="$t(&quot;recipe.stopOnError&quot;)">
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
                                                                    <a-table row-key="_key" size="middle" :columns="parameterColumns" :data-source="draft.items" :pagination="false" :locale="{emptyText:$t(&quot;recipe.emptyParameters&quot;)}" bordered="" :scroll="{x:1530}">
                                                                      <template #parameterName="slotProps">
                                                                        <a-input :disabled="saving" :placeholder="$t(&quot;recipe.parameterName&quot;)" v-model="record.parameterName">
                                                                        </a-input>
                                                                      </template>
                                                                      <template #deviceName="slotProps">
                                                                        <span>
                                                                          {{ slotIndex.deviceName||slotIndex.deviceKey }}</span>
                                                                        </template>
                                                                        <template #dataName="slotProps">
                                                                          <span>
                                                                            {{ slotIndex.dataName||slotIndex.pointKey }}</span>
                                                                          </template>
                                                                          <template #setpoint="slotProps">
                                                                            <a-input :disabled="saving" :placeholder="$t(&quot;recipe.setpoint&quot;)" v-model="record.value">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #unit="slotProps">
                                                                            <a-input :disabled="saving" :placeholder="$t(&quot;recipe.unit&quot;)" v-model="record.unit">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #minimumValue="slotProps">
                                                                            <a-input :disabled="saving" :placeholder="$t(&quot;recipe.optional&quot;)" v-model="record.minimumValue">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #maximumValue="slotProps">
                                                                            <a-input :disabled="saving" :placeholder="$t(&quot;recipe.optional&quot;)" v-model="record.maximumValue">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #verify="slotProps">
                                                                            <a-switch :disabled="saving" size="small" v-model="record.verify">
                                                                            </a-switch>
                                                                          </template>
                                                                          <template #feedbackPointKey="slotProps">
                                                                            <div class="feedback-cell">
                                                                              <a-button type="link" size="small" icon="plus" :disabled="saving" @click="(event629) => (pickFeedbackPoint(slotIndex))">
                                                                                {{ slotIndex.feedbackPointKey?slotIndex.feedbackName||slotIndex.feedbackPointKey:$t("recipe.pickFeedbackPoint") }}
                                                                              </a-button>
                                                                              <template v-if="slotIndex.feedbackPointKey">
                                                                                <a-icon type="close-circle" :title="$t(&quot;recipe.clearFeedback&quot;)" class="feedback-clear" @click="(event631) => (clearFeedbackPoint(slotIndex))">
                                                                                </a-icon>
                                                                              </template>
                                                                              <template v-else>
                                                                              </template>
                                                                            </div>
                                                                          </template>
                                                                          <template #tolerance="slotProps">
                                                                            <a-input :disabled="saving" :placeholder="$t(&quot;recipe.optional&quot;)" v-model="record.tolerance">
                                                                            </a-input>
                                                                          </template>
                                                                          <template #verifyDelayMs="slotProps">
                                                                            <a-input-number min="0" max="5000" precision="0" :disabled="saving" :placeholder="$t(&quot;recipe.optional&quot;)" v-model="record.verifyDelayMs" style="width: 100%">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #timeoutMs="slotProps">
                                                                            <a-input-number min="0" max="30000" precision="0" :disabled="saving" :placeholder="$t(&quot;recipe.optional&quot;)" v-model="record.timeoutMs" style="width: 100%">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #retryCount="slotProps">
                                                                            <a-input-number min="0" max="5" precision="0" :disabled="saving" :placeholder="$t(&quot;recipe.optional&quot;)" v-model="record.retryCount" style="width: 100%">
                                                                            </a-input-number>
                                                                          </template>
                                                                          <template #parameterActions="slotProps">
                                                                            <a-popconfirm :title="$t(&quot;recipe.confirmRemoveParameter&quot;)" @confirm="(event661) => (removeParameter(slotIndex))">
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
                                                                      <a-modal :title="$t(&quot;recipe.records&quot;)" footer="" width="900px" v-model="executionVisible">
                                                                        <a-table size="small" row-key="uuid" :columns="executionColumns" :data-source="executions" :loading="executionLoading" :pagination="{pageSize:8}">
                                                                          <template #executionStatus="slotProps">
                                                                            <a-tag :color="3===slotProps?&quot;green&quot;:2===slotProps?&quot;red&quot;:&quot;blue&quot;">
                                                                              {{ executionStatus(slotProps) }}</a-tag>
                                                                            </template>
                                                                            <template #executionBatchNo="slotProps">
                                                                              <span>
                                                                                {{ slotProps||"-" }}</span>
                                                                              </template>
                                                                              <template #startedAt="slotProps">
                                                                                {{ formatDate(slotProps) }}</template>
                                                                                <template #finishedAt="slotProps">
                                                                                  {{ formatDate(slotProps) }}</template>
                                                                                  <template #executionActions="slotProps">
                                                                                    <a-button type="link" icon="eye" @click="(event677) => (showExecutionDetail(slotIndex))">
                                                                                      {{ $t("recipe.executionDetail") }}</a-button>
                                                                                    </template>
                                                                                  </a-table>
                                                                                </a-modal>
                                                                                <a-modal :title="$t(&quot;recipe.versions&quot;)" footer="" width="720px" v-model="versionVisible">
                                                                                  <a-table size="small" row-key="uuid" :columns="versionColumns" :data-source="versions" :loading="versionLoading" :pagination="false" :locale="{emptyText:$t(&quot;recipe.noVersions&quot;)}">
                                                                                    <template #versionPublishedAt="slotProps">
                                                                                      {{ formatDate(slotProps) }}</template>
                                                                                      <template #versionPublisher="slotProps">
                                                                                        <span :title="slotProps&&slotIndex.publishedBy?slotIndex.publishedBy:&quot;&quot;">
                                                                                          {{ slotProps||slotIndex.publishedBy||"-" }}</span>
                                                                                        </template>
                                                                                        <template #versionActions="slotProps">
                                                                                          <a-popconfirm :title="$t(&quot;recipe.confirmRollback&quot;)" @confirm="(event691) => (rollback(slotIndex))">
                                                                                            <a-button type="link" icon="rollback">
                                                                                              {{ $t("recipe.rollback") }}</a-button>
                                                                                            </a-popconfirm>
                                                                                          </template>
                                                                                        </a-table>
                                                                                      </a-modal>
                                                                                      <a-modal :title="$t(&quot;recipe.executionDetail&quot;)" footer="" width="900px" v-model="detailVisible">
                                                                                        <a-table size="small" row-key="index" :columns="detailColumns" :data-source="details" :loading="detailLoading" :pagination="false" bordered="">
                                                                                          <template #detailDevice="slotProps">
                                                                                            <span>
                                                                                              {{ slotIndex.deviceName||slotIndex.deviceKey }}</span>
                                                                                            </template>
                                                                                            <template #detailPoint="slotProps">
                                                                                              <span>
                                                                                                {{ slotIndex.dataName||slotIndex.pointKey }}</span>
                                                                                              </template>
                                                                                              <template #verifiedRender="slotProps">
                                                                                                {{ recipeVerifyLabel(slotIndex) }}</template>
                                                                                                <template #itemSuccessRender="slotProps">
                                                                                                  <a-tag :color="slotProps?&quot;green&quot;:&quot;red&quot;">
                                                                                                    {{ slotProps?$t("recipe.success"):$t("recipe.failed") }}</a-tag>
                                                                                                  </template>
                                                                                                  <template #attemptsRender="slotProps">
                                                                                                    {{ slotProps>1?slotProps:"-" }}</template>
                                                                                                  </a-table>
                                                                                                </a-modal>
                                                                                                <a-modal :title="$t(&quot;recipe.download&quot;)" :ok-text="$t(&quot;recipe.download&quot;)" :cancel-text="$t(&quot;recipe.close&quot;)" v-model="batchVisible" @ok="confirmDownload">
                                                                                                  <a-form layout="vertical">
                                                                                                    <a-form-item :label="$t(&quot;recipe.batchNo&quot;)">
                                                                                                      <a-input :placeholder="$t(&quot;recipe.batchNoPlaceholder&quot;)" v-model="downloadBatchNo">
                                                                                                      </a-input>
                                                                                                    </a-form-item>
                                                                                                  </a-form>
                                                                                                </a-modal>
                                                                                                <a-modal :title="$t(&quot;recipe.approvals&quot;)" footer="" width="820px" v-model="approvalVisible">
                                                                                                  <a-table size="small" row-key="uuid" :columns="approvalColumns" :data-source="approvals" :loading="approvalLoading" :pagination="false" :locale="{emptyText:$t(&quot;recipe.noApprovals&quot;)}" bordered="">
                                                                                                    <template #approvalVersion="slotProps">
                                                                                                      {{ slotIndex.version||slotIndex.versionUuid }}</template>
                                                                                                      <template #decisionRender="slotProps">
                                                                                                        <a-tag :color="2===slotProps?&quot;green&quot;:1===slotProps?&quot;orange&quot;:&quot;red&quot;">
                                                                                                          {{ 2===slotProps?$t("recipe.approveYes"):1===slotProps?$t("recipe.approvePending"):$t("recipe.approveNo") }}
                                                                                                        </a-tag>
                                                                                                      </template>
                                                                                                      <template #approvalApprover="slotProps">
                                                                                                        <span :title="slotProps&&slotIndex.approvedBy?slotIndex.approvedBy:&quot;&quot;">
                                                                                                          {{ slotProps||slotIndex.approvedBy||"-" }}</span>
                                                                                                        </template>
                                                                                                        <template #decidedAtRender="slotProps">
                                                                                                          {{ formatDate(slotProps) }}</template>
                                                                                                          <template #approvalActions="slotProps">
                                                                                                            <template v-if="slotIndex.pending||1===slotIndex.decision">
                                                                                                              <a-popconfirm :title="$t(&quot;recipe.confirmApprove&quot;)" @confirm="(event733) => (decideApproval(slotIndex,2))">
                                                                                                                <a-button type="link">
                                                                                                                  {{ $t("recipe.approveYes") }}</a-button>
                                                                                                                </a-popconfirm>
                                                                                                                <a-popconfirm :title="$t(&quot;recipe.confirmReject&quot;)" @confirm="(event735) => (decideApproval(slotIndex,3))">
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
                                                                                                              <a-modal :title="$t(&quot;recipe.schedules&quot;)" footer="" width="860px" v-model="scheduleVisible">
                                                                                                                <div class="parameter-toolbar">
                                                                                                                  <strong>
                                                                                                                    {{ $t("recipe.schedules") }}</strong>
                                                                                                                    <a-button type="primary" icon="plus" @click="openScheduleCreate">
                                                                                                                      {{ $t("recipe.addSchedule") }}</a-button>
                                                                                                                    </div>
                                                                                                                    <a-table size="small" row-key="uuid" :columns="scheduleColumns" :data-source="schedules" :loading="scheduleLoading" :pagination="false" :locale="{emptyText:$t(&quot;recipe.noSchedules&quot;)}" bordered="">
                                                                                                                      <template #enabledRender="slotProps">
                                                                                                                        <a-switch :checked="!!slotProps" @change="(event743) => (toggleSchedule(slotIndex,event743))">
                                                                                                                        </a-switch>
                                                                                                                      </template>
                                                                                                                      <template #lastRunRender="slotProps">
                                                                                                                        {{ formatDate(slotProps) }}</template>
                                                                                                                        <template #scheduleActions="slotProps">
                                                                                                                          <a-popconfirm :title="$t(&quot;recipe.confirmDeleteSchedule&quot;)" @confirm="(event751) => (removeSchedule(slotIndex))">
                                                                                                                            <a-button type="link" icon="delete" class="danger-link">
                                                                                                                              {{ $t("recipe.delete") }}</a-button>
                                                                                                                            </a-popconfirm>
                                                                                                                          </template>
                                                                                                                        </a-table>
                                                                                                                      </a-modal>
                                                                                                                      <a-modal :title="$t(&quot;recipe.addSchedule&quot;)" :confirm-loading="scheduleSaving" v-model="scheduleEditorVisible" @ok="saveSchedule">
                                                                                                                        <a-form layout="vertical" class="recipe-editor-form">
                                                                                                                          <a-form-item :label="$t(&quot;recipe.scheduleName&quot;)" required="">
                                                                                                                            <a-input v-model="scheduleDraft.name">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                          <cron-editor v-model="scheduleDraft.cronExpression">
                                                                                                                          </cron-editor>
                                                                                                                          <a-form-item :label="$t(&quot;recipe.batchNo&quot;)">
                                                                                                                            <a-input :placeholder="$t(&quot;recipe.optional&quot;)" v-model="scheduleDraft.batchNo">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-form>
                                                                                                                      </a-modal>
                                                                                                                      <a-modal :title="$t(&quot;recipe.verifyChain&quot;)" footer="" width="720px" v-model="chainVisible">
                                                                                                                        <a-descriptions column="1" bordered="" size="small">
                                                                                                                          <a-descriptions-item :label="$t(&quot;recipe.chainTotal&quot;)">
                                                                                                                            {{ chainReport.total }}</a-descriptions-item>
                                                                                                                            <a-descriptions-item :label="$t(&quot;recipe.chainValid&quot;)">
                                                                                                                              {{ chainReport.valid }}</a-descriptions-item>
                                                                                                                              <a-descriptions-item :label="$t(&quot;recipe.chainIssues&quot;)">
                                                                                                                                {{ chainReport.issues?chainReport.issues.length:0 }}</a-descriptions-item>
                                                                                                                              </a-descriptions>
                                                                                                                              <template v-if="chainReport.issues&&chainReport.issues.length">
                                                                                                                                <a-table size="small" row-key="executionUuid" :columns="chainColumns" :data-source="chainReport.issues" :pagination="false" style="margin-top: 12px">
                                                                                                                                </a-table>
                                                                                                                              </template>
                                                                                                                              <template v-else>
                                                                                                                              </template>
                                                                                                                            </a-modal>
                                                                                                                            <device-data-model ref="&quot;deviceDataModel&quot;" @onSelectDataModel="onPointSelected">
                                                                                                                            </device-data-model>
                                                                                                                          </div>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_160 from "@/utils/runtime/c7eb.js";
import * as module_161 from "@/utils/runtime/1da1.js";
import * as module_162 from "@/constants/modules/comp_a2db0.js";
import * as module_163 from "@/utils/modules/3835.js";
import * as module_164 from "@/utils/modules/2909.js";
import * as module_165 from "@/constants/modules/c1df.js";
import * as module_168 from "@/utils/modules/2877.js";
import * as module_170 from "@/api/services/32e4.js";
import * as module_171 from "@/utils/modules/cf45.js";
import * as module_173 from "@/constants/modules/1fc9.js";
import * as __inline_a2db0 from "@/utils/modules/a2db0.js";
import * as __inline_a790 from "@/constants/modules/a790.js";
import * as __inline_7a6a from "@/constants/modules/7a6a.js";
import * as __inline_32e4 from "@/api/services/32e4.js";
import * as __inline_7a9d from "@/constants/modules/7a9d.js";
import * as __inline_1fc9 from "@/constants/modules/1fc9.js";
const local166 = __interopDefault(module_165);
var record167 = {
    name: "CronEditor",
    i18n: __inline_a790,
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
        timeValue: local166()("09:00", "HH:mm"),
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
        var local191 = this.timeValue ? local166()(this.timeValue) : local166()("09:00", "HH:mm");
        return {
          h: local191.hour(),
          m: local191.minute()
        };
      },
      expression: function () {
        var local193 = this.hhmm,
          local194 = local193.h,
          local195 = local193.m;
        switch (this.mode) {
          case "minute":
            return "0 */".concat(this.minuteStep, " * * * *");
          case "hour":
            return "0 ".concat(this.atMinute, " */").concat(this.hourStep, " * * *");
          case "day":
            return "0 ".concat(local195, " ").concat(local194, " * * *");
          case "week":
            var local196 = this.weekdays && this.weekdays.length ? module_164.a(this.weekdays).sort(function (param201, param202) {
              return param201 - param202;
            }).join(",") : "*";
            return "0 ".concat(local195, " ").concat(local194, " * * ").concat(local196);
          case "month":
            return "0 ".concat(local195, " ").concat(local194, " ").concat(this.monthDay, " * *");
          default:
            return "";
        }
      }
    },
    watch: {
      value: {
        immediate: true,
        handler: function (param205) {
          !this.internalUpdate && param205 && this.applyExpression(param205);
        }
      },
      expression: function (param207) {
        var vm208 = this;
        this.internalUpdate || (this.internalUpdate = true, this.$emit("input", param207), this.$nextTick(function () {
          vm208.internalUpdate = false;
        }));
      }
    },
    methods: {
      onModeChange: function (param211) {
        this.mode = param211;
      },
      applyExpression: function (param213) {
        var local214 = String(param213).trim().split(/\s+/);
        if (!(local214.length < 5 || local214.length > 6)) {
          var local215 = local214.length === 6 ? local214 : ["0"].concat(module_164.a(local214)),
            local216 = module_163.a(local215, 6),
            local217 = local216[0],
            local218 = local216[1],
            local219 = local216[2],
            local220 = local216[3],
            local221 = local216[4],
            local222 = local216[5],
            local223 = local166()("".concat(String(local219).padStart(2, "0"), ":").concat(String(local218).padStart(2, "0")), "HH:mm");
          local223.isValid() && (this.timeValue = local223);
          var local224 = local222 || "*";
          if ("*" !== local224 && !local224.includes("/") && /^[\d,?-]+$/.test(local224)) {
            var local225 = local224.split(",").map(Number).filter(function (param245) {
              return param245 >= 0 && param245 <= 6;
            });
            if (local225.length) return this.mode = "week", void (this.weekdays = local225);
          }
          if ("*" === local221 && "*" === local217) {
            if ("*" !== local220) {
              var local226 = Number(local220);
              if (local226 >= 1 && local226 <= 31) return this.mode = "month", void (this.monthDay = local226);
            }
            if (local218.startsWith("*/")) {
              var local227 = Number(local218.slice(2));
              if (local227 >= 1 && local227 <= 59) return this.mode = "minute", void (this.minuteStep = local227);
            }
            if (local219.startsWith("*/")) {
              var local228 = Number(local219.slice(2));
              if (local228 >= 1 && local228 <= 23) return this.mode = "hour", this.hourStep = local228, void (this.atMinute = Number(local218) || 0);
            }
            this.mode = "day";
          }
        }
      }
    }
  },
  local169 = module_168.a(record167, function () {
    var vm247 = this,
      local248 = vm247._self._c;
    return local248("div", {
      staticClass: "cron-editor"
    }, [local248("a-form-item", {
      attrs: {
        label: vm247.$t("cronEditor.cronLabel"),
        required: ""
      }
    }, [local248("a-select", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        value: vm247.mode
      },
      on: {
        change: vm247.onModeChange
      }
    }, vm247._l(vm247.modeOptions, function (param251) {
      return local248("a-select-option", {
        key: param251.value,
        attrs: {
          value: param251.value
        }
      }, [vm247._v(vm247._s(vm247.$t("cronEditor." + param251.label)))]);
    }), 1)], 1), "minute" === vm247.mode ? local248("a-form-item", {
      attrs: {
        label: vm247.$t("cronEditor.every")
      }
    }, [local248("a-row", {
      attrs: {
        gutter: 8
      }
    }, [local248("a-col", {
      attrs: {
        span: 12
      }
    }, [local248("a-input-number", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        min: 1,
        max: 59
      },
      model: {
        value: vm247.minuteStep,
        callback: function (param253) {
          vm247.minuteStep = param253;
        },
        expression: "minuteStep"
      }
    })], 1), local248("a-col", {
      staticClass: "cron-static",
      attrs: {
        span: 12
      }
    }, [vm247._v(vm247._s(vm247.$t("cronEditor.minutes")))])], 1)], 1) : "hour" === vm247.mode ? local248("a-form-item", {
      attrs: {
        label: vm247.$t("cronEditor.every")
      }
    }, [local248("a-row", {
      attrs: {
        gutter: 8
      }
    }, [local248("a-col", {
      attrs: {
        span: 8
      }
    }, [local248("a-input-number", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        min: 1,
        max: 23
      },
      model: {
        value: vm247.hourStep,
        callback: function (param255) {
          vm247.hourStep = param255;
        },
        expression: "hourStep"
      }
    })], 1), local248("a-col", {
      staticClass: "cron-static",
      attrs: {
        span: 4
      }
    }, [vm247._v(vm247._s(vm247.$t("cronEditor.hours")))]), local248("a-col", {
      attrs: {
        span: 8
      }
    }, [local248("a-input-number", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        min: 0,
        max: 59
      },
      model: {
        value: vm247.atMinute,
        callback: function (param257) {
          vm247.atMinute = param257;
        },
        expression: "atMinute"
      }
    })], 1), local248("a-col", {
      staticClass: "cron-static",
      attrs: {
        span: 4
      }
    }, [vm247._v(vm247._s(vm247.$t("cronEditor.minuteLabel")))])], 1)], 1) : "day" === vm247.mode || "week" === vm247.mode ? local248("a-form-item", {
      attrs: {
        label: vm247.$t("cronEditor.atTime")
      }
    }, [local248("a-time-picker", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        format: "HH:mm"
      },
      model: {
        value: vm247.timeValue,
        callback: function (param259) {
          vm247.timeValue = param259;
        },
        expression: "timeValue"
      }
    })], 1) : vm247._e(), "week" === vm247.mode ? local248("a-form-item", {
      attrs: {
        label: vm247.$t("cronEditor.onWeekday")
      }
    }, [local248("a-select", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        mode: "multiple",
        placeholder: vm247.$t("cronEditor.selectWeekday")
      },
      model: {
        value: vm247.weekdays,
        callback: function (param261) {
          vm247.weekdays = param261;
        },
        expression: "weekdays"
      }
    }, vm247._l(vm247.weekdayOptions, function (param263) {
      return local248("a-select-option", {
        key: param263.value,
        attrs: {
          value: param263.value
        }
      }, [vm247._v(vm247._s(vm247.$t("cronEditor." + param263.label)))]);
    }), 1)], 1) : "month" === vm247.mode ? local248("a-form-item", {
      attrs: {
        label: vm247.$t("cronEditor.onDayOfMonth")
      }
    }, [local248("a-row", {
      attrs: {
        gutter: 8
      }
    }, [local248("a-col", {
      attrs: {
        span: 12
      }
    }, [local248("a-input-number", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        min: 1,
        max: 31
      },
      model: {
        value: vm247.monthDay,
        callback: function (param265) {
          vm247.monthDay = param265;
        },
        expression: "monthDay"
      }
    })], 1), local248("a-col", {
      staticClass: "cron-static",
      attrs: {
        span: 12
      }
    }, [vm247._v(vm247._s(vm247.$t("cronEditor.daySuffix")))])], 1)], 1) : vm247._e(), "month" === vm247.mode ? local248("a-form-item", {
      attrs: {
        label: vm247.$t("cronEditor.atTime")
      }
    }, [local248("a-time-picker", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        format: "HH:mm"
      },
      model: {
        value: vm247.timeValue,
        callback: function (param267) {
          vm247.timeValue = param267;
        },
        expression: "timeValue"
      }
    })], 1) : vm247._e(), local248("a-form-item", [local248("div", {
      staticClass: "cron-preview"
    }, [local248("span", {
      staticClass: "cron-preview-label"
    }, [vm247._v(vm247._s(vm247.$t("cronEditor.expression")) + "：")]), local248("code", [vm247._v(vm247._s(vm247.expression))]), local248("div", {
      staticClass: "cron-format-hint"
    }, [vm247._v(vm247._s(vm247.$t("cronEditor.formatHint")))])])])], 1);
  }, [], false, null, "13964f68", null).exports;
export default {
  name: "DataRecipeManager",
  components: {
    deviceDataModel: module_162.a,
    cronEditor: local169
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
      var vm269 = this;
      return module_161.a(module_160.a().mark(function fn271() {
        var local272, local273, local274;
        return module_160.a().wrap(function (param279) {
          for (;;) switch (param279.prev = param279.next) {
            case 0:
              return vm269.loading = true, param279.prev = 1, param279.next = 4, module_170.o();
            case 4:
              if (local272 = param279.sent, (local273 = local272 && local272.data ? local272.data : local272) && (local273.code === 0 || local273.code === 200)) {
                param279.next = 8;
                break;
              }
              throw new Error(local273 && local273.msg || vm269.$t("recipe.listFailed"));
            case 8:
              local274 = Array.isArray(local273.data) ? local273.data : Array.isArray(local273.list) ? local273.list : [];
              vm269.recipes = local274.map(vm269.normalizeRecipe);
              param279.next = 16;
              break;
            case 12:
              param279.prev = 12;
              param279.t0 = param279.catch(1);
              vm269.recipes = [];
              vm269.$message.error(param279.t0.message || vm269.$t("recipe.listFailed"));
            case 16:
              return param279.prev = 16, vm269.loading = false, param279.finish(16);
            case 19:
            case "end":
              return param279.stop();
          }
        }, fn271, null, [[1, 12, 16, 19]]);
      }))();
    },
    normalizeRecipe: function (param281) {
      var local282 = param281 || {},
        local283 = local282.draft || local282.Draft || {};
      if ("string" == typeof local283) try {
        local283 = JSON.parse(local283);
      } catch (local291) {
        local283 = {};
      }
      var local284 = Array.isArray(local283.items) ? local283.items : Array.isArray(local283.Items) ? local283.Items : [],
        local285 = local282.recipeNo || local282.RecipeNo || local283.recipeNo || local283.RecipeNo || "";
      return Object.assign({}, local282, {
        uuid: local282.uuid || local282.UUID || local282.RecipeUuid || local282.recipeUuid,
        name: local282.name || local282.Name || "",
        recipeNo: local285,
        description: local282.description || local282.Description || "",
        status: void 0 !== local282.status ? local282.status : local282.Status || 0,
        publishedVersion: void 0 !== local282.publishedVersion ? local282.publishedVersion : local282.PublishedVersion || 0,
        requireApproval: void 0 !== local282.requireApproval ? !!local282.requireApproval : !!local282.RequireApproval,
        approvalStatus: void 0 !== local282.approvalStatus ? local282.approvalStatus : local282.ApprovalStatus || 0,
        updatedAt: local282.updatedAt || local282.UpdatedAt,
        draft: Object.assign({}, local283, {
          recipeNo: local285,
          version: local283.version || local283.Version || local282.publishedVersion || local282.PublishedVersion || "",
          requireApproval: void 0 !== local283.requireApproval ? !!local283.requireApproval : !!local282.RequireApproval,
          batchNo: local283.batchNo || "",
          items: local284.map(this.normalizeItem)
        })
      });
    },
    normalizeItem: function (param293, param294) {
      var local295 = param293 || {};
      return Object.assign({}, local295, {
        _key: local295._key || "".concat(local295.deviceKey || local295.DeviceKey || local295.deviceUuid || local295.DeviceUuid || "point", "-").concat(local295.pointKey || local295.PointKey || param294, "-").concat(param294),
        parameterName: local295.parameterName || local295.ParameterName || local295.dataName || local295.DataName || "",
        deviceName: local295.deviceName || local295.DeviceName || "",
        deviceKey: local295.deviceKey || local295.DeviceKey || local295.deviceUuid || local295.DeviceUuid || "",
        dataName: local295.dataName || local295.DataName || local295.pointKey || local295.PointKey || "",
        pointKey: local295.pointKey || local295.PointKey || local295.dataUuid || local295.DataUuid || "",
        value: void 0 !== local295.value ? local295.value : local295.Value || "",
        unit: local295.unit || local295.Unit || "",
        minimumValue: local295.minimumValue || local295.MinimumValue || "",
        maximumValue: local295.maximumValue || local295.MaximumValue || "",
        verify: void 0 !== local295.verify ? !!local295.verify : !!local295.Verify,
        feedbackPointKey: local295.feedbackPointKey || local295.FeedbackPointKey || "",
        feedbackName: local295.feedbackName || "",
        tolerance: void 0 !== local295.tolerance ? local295.tolerance : local295.Tolerance || 0,
        verifyDelayMs: Number(local295.verifyDelayMs || local295.VerifyDelayMs || 500),
        timeoutMs: Number(local295.timeoutMs || local295.TimeoutMs || 1000),
        retryCount: Number(local295.retryCount || local295.RetryCount || 1),
        order: local295.order || local295.Order || param294 + 1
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
    openEdit: function (param299) {
      this.editing = true;
      this.editingUuid = param299.uuid;
      this.draft = Object.assign({
        name: "",
        recipeNo: "",
        description: "",
        version: "",
        stopOnError: true,
        requireApproval: false,
        items: []
      }, JSON.parse(JSON.stringify(param299.draft || {})));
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
    pickFeedbackPoint: function (param301) {
      this.feedbackTarget = param301;
      this.$refs.deviceDataModel.showDataModal();
    },
    clearFeedbackPoint: function (param303) {
      param303.feedbackPointKey = "";
      param303.feedbackName = "";
    },
    onPointSelected: function (param305) {
      if (param305 && -1 === param305.DeviceType && param305.DeviceSN && param305.uuid) {
        if (this.feedbackTarget) {
          var local306 = this.feedbackTarget;
          return this.feedbackTarget = null, param305.DeviceSN !== local306.deviceKey ? void this.$message.error(this.$t("recipe.feedbackDeviceMismatch")) : (this.$set(local306, "feedbackPointKey", param305.uuid), this.$set(local306, "feedbackName", param305.name), void this.$message.success(this.$t("recipe.feedbackPointSelected")));
        }
        this.draft.items.some(function (param309) {
          return param309.deviceKey === param305.DeviceSN && param309.pointKey === param305.uuid;
        }) ? this.$message.warning(this.$t("recipe.parameterAlreadyAdded")) : this.draft.items.push(this.normalizeItem({
          parameterName: param305.name,
          deviceName: param305.DeviceName,
          deviceKey: param305.DeviceSN,
          dataName: param305.name,
          pointKey: param305.uuid,
          unit: param305.unit || "",
          value: "",
          tolerance: 0,
          verify: false,
          verifyDelayMs: 500,
          timeoutMs: 1000,
          retryCount: 1
        }, this.draft.items.length));
      } else this.$message.error(this.$t("recipe.selectRealtimeVariable"));
    },
    removeParameter: function (param311) {
      this.draft.items = this.draft.items.filter(function (param313) {
        return param313._key !== param311._key;
      });
      this.draft.items.forEach(function (param315, param316) {
        param315.order = param316 + 1;
      });
    },
    validateDraft: function () {
      var vm319 = this;
      if (!this.draft.name.trim()) throw new Error(this.$t("recipe.enterName"));
      if (!String(this.draft.version || "").trim()) throw new Error(this.$t("recipe.enterVersion"));
      if (!this.draft.items.length) throw new Error(this.$t("recipe.addParameterFirst"));
      this.draft.items.forEach(function (param321, param322) {
        if (!param321.deviceKey || !param321.pointKey) throw new Error(vm319.$t("recipe.missingBinding", {
          index: param322 + 1
        }));
        if ("" === param321.value || null === param321.value || void 0 === param321.value) throw new Error(vm319.$t("recipe.missingSetpoint", {
          name: param321.parameterName || param321.dataName
        }));
        if ("" !== param321.minimumValue && Number(param321.value) < Number(param321.minimumValue)) throw new Error(vm319.$t("recipe.belowMinimum", {
          name: param321.parameterName
        }));
        if ("" !== param321.maximumValue && Number(param321.value) > Number(param321.maximumValue)) throw new Error(vm319.$t("recipe.aboveMaximum", {
          name: param321.parameterName
        }));
        if (Number(param321.tolerance || 0) < 0) throw new Error(vm319.$t("recipe.invalidTolerance"));
        if (Number(param321.verifyDelayMs || 0) < 0 || Number(param321.verifyDelayMs || 0) > 5000) throw new Error(vm319.$t("recipe.invalidVerifyDelay"));
        if (Number(param321.timeoutMs || 0) < 0 || Number(param321.timeoutMs || 0) > 30000) throw new Error(vm319.$t("recipe.invalidTimeout"));
        if (Number(param321.retryCount || 0) < 0 || Number(param321.retryCount || 0) > 5) throw new Error(vm319.$t("recipe.invalidRetry"));
      });
    },
    ensureSuccess: function (param325) {
      var local326 = param325 && param325.data ? param325.data : param325;
      if (!local326 || local326.code !== 0 && local326.code !== 200) throw new Error(local326 && local326.msg || this.$t("recipe.operationFailed"));
      return local326;
    },
    saveRecipe: function () {
      var vm329 = this;
      return module_161.a(module_160.a().mark(function fn331() {
        var local332, local333, local334;
        return module_160.a().wrap(function (param339) {
          for (;;) switch (param339.prev = param339.next) {
            case 0:
              param339.prev = 0;
              vm329.validateDraft();
              param339.next = 8;
              break;
            case 4:
              return param339.prev = 4, param339.t0 = param339.catch(0), vm329.$message.error(param339.t0.message), param339.abrupt("return");
            case 8:
              if (local332 = {
                name: vm329.draft.name.trim(),
                recipeNo: String(vm329.draft.recipeNo || "").trim(),
                description: vm329.draft.description,
                version: String(vm329.draft.version || "").trim(),
                stopOnError: vm329.draft.stopOnError,
                requireApproval: !!vm329.draft.requireApproval,
                batchNo: vm329.draft.batchNo || "",
                items: vm329.draft.items.map(function (param341, param342) {
                  return {
                    parameterName: param341.parameterName || param341.dataName,
                    deviceName: param341.deviceName,
                    dataName: param341.dataName,
                    deviceKey: param341.deviceKey,
                    pointKey: param341.pointKey,
                    value: String(param341.value),
                    unit: param341.unit,
                    minimumValue: param341.minimumValue,
                    maximumValue: param341.maximumValue,
                    verify: !!param341.verify,
                    feedbackPointKey: param341.feedbackPointKey,
                    tolerance: Number(param341.tolerance || 0),
                    verifyDelayMs: Number(param341.verifyDelayMs || 0),
                    timeoutMs: Number(param341.timeoutMs || 0),
                    retryCount: Number(param341.retryCount || 0),
                    order: param342 + 1
                  };
                })
              }, vm329.saving = true, param339.prev = 10, !vm329.editing) {
                param339.next = 17;
                break;
              }
              return param339.next = 14, module_170.s(vm329.editingUuid, local332);
            case 14:
              param339.t1 = param339.sent;
              param339.next = 20;
              break;
            case 17:
              return param339.next = 19, module_170.b(local332);
            case 19:
              param339.t1 = param339.sent;
            case 20:
              return local333 = param339.t1, local334 = vm329.ensureSuccess(local333), vm329.$message.success(local334 && local334.msg || vm329.$t("recipe.saved")), vm329.editorVisible = false, param339.next = 26, vm329.loadRecipes();
            case 26:
              param339.next = 31;
              break;
            case 28:
              param339.prev = 28;
              param339.t2 = param339.catch(10);
              vm329.$message.error(param339.t2.message || vm329.$t("recipe.saveFailed"));
            case 31:
              return param339.prev = 31, vm329.saving = false, param339.finish(31);
            case 34:
            case "end":
              return param339.stop();
          }
        }, fn331, null, [[0, 4], [10, 28, 31, 34]]);
      }))();
    },
    publish: function (param345) {
      var vm346 = this;
      return module_161.a(module_160.a().mark(function fn349() {
        var local350;
        return module_160.a().wrap(function (param353) {
          for (;;) switch (param353.prev = param353.next) {
            case 0:
              if (!(local350 = param345.draft && param345.draft.version) || String(local350) !== String(param345.publishedVersion || "")) {
                param353.next = 4;
                break;
              }
              return vm346.$message.warning(vm346.$t("recipe.publishSameVersion")), param353.abrupt("return");
            case 4:
              return param353.prev = 4, param353.t0 = vm346, param353.next = 8, module_170.q(param345.uuid);
            case 8:
              return param353.t1 = param353.sent, param353.t0.ensureSuccess.call(param353.t0, param353.t1), vm346.$message.success(vm346.$t("recipe.publishSuccess")), param353.next = 13, vm346.loadRecipes();
            case 13:
              param353.next = 18;
              break;
            case 15:
              param353.prev = 15;
              param353.t2 = param353.catch(4);
              vm346.$message.error(param353.t2.message || vm346.$t("recipe.publishFailed"));
            case 18:
            case "end":
              return param353.stop();
          }
        }, fn349, null, [[4, 15]]);
      }))();
    },
    download: function (param355) {
      this.currentDownloadRecipe = param355;
      this.downloadBatchNo = param355.draft && param355.draft.batchNo || "";
      this.batchVisible = true;
    },
    confirmDownload: function () {
      var vm357 = this;
      return module_161.a(module_160.a().mark(function fn359() {
        var local360, local361;
        return module_160.a().wrap(function (param365) {
          for (;;) switch (param365.prev = param365.next) {
            case 0:
              if (vm357.currentDownloadRecipe) {
                param365.next = 2;
                break;
              }
              return param365.abrupt("return");
            case 2:
              return local360 = vm357.currentDownloadRecipe, vm357.batchVisible = false, param365.prev = 4, param365.t0 = vm357, param365.next = 8, module_170.g(local360.uuid, vm357.downloadBatchNo);
            case 8:
              return param365.t1 = param365.sent, local361 = param365.t0.ensureSuccess.call(param365.t0, param365.t1).data, vm357.$message[local361 && local361.failed ? "warning" : "success"](local361 && local361.failed ? vm357.$t("recipe.downloadFailed") : vm357.$t("recipe.downloaded")), param365.next = 13, vm357.loadRecipes();
            case 13:
              param365.next = 18;
              break;
            case 15:
              param365.prev = 15;
              param365.t2 = param365.catch(4);
              vm357.$message.error(param365.t2.message || vm357.$t("recipe.downloadFailed"));
            case 18:
            case "end":
              return param365.stop();
          }
        }, fn359, null, [[4, 15]]);
      }))();
    },
    showExecutions: function (param367) {
      var vm368 = this;
      return module_161.a(module_160.a().mark(function fn371() {
        return module_160.a().wrap(function (param373) {
          for (;;) switch (param373.prev = param373.next) {
            case 0:
              return vm368.currentExecutionRecipe = param367, vm368.executionVisible = true, vm368.executionLoading = true, param373.prev = 3, param373.t1 = vm368, param373.next = 7, module_170.m(param367.uuid);
            case 7:
              if (param373.t2 = param373.sent, param373.t0 = param373.t1.ensureSuccess.call(param373.t1, param373.t2).data, param373.t0) {
                param373.next = 11;
                break;
              }
              param373.t0 = [];
            case 11:
              vm368.executions = param373.t0;
              param373.next = 17;
              break;
            case 14:
              param373.prev = 14;
              param373.t3 = param373.catch(3);
              vm368.$message.error(param373.t3.message || vm368.$t("recipe.recordLoadFailed"));
            case 17:
              return param373.prev = 17, vm368.executionLoading = false, param373.finish(17);
            case 20:
            case "end":
              return param373.stop();
          }
        }, fn371, null, [[3, 14, 17, 20]]);
      }))();
    },
    showExecutionDetail: function (param375) {
      var vm376 = this;
      return module_161.a(module_160.a().mark(function fn379() {
        var local380;
        return module_160.a().wrap(function (param383) {
          for (;;) switch (param383.prev = param383.next) {
            case 0:
              if (vm376.currentExecutionRecipe) {
                param383.next = 2;
                break;
              }
              return param383.abrupt("return");
            case 2:
              return vm376.detailVisible = true, vm376.detailLoading = true, param383.prev = 4, param383.t0 = vm376, param383.next = 8, module_170.j(vm376.currentExecutionRecipe.uuid, param375.uuid);
            case 8:
              param383.t1 = param383.sent;
              local380 = param383.t0.ensureSuccess.call(param383.t0, param383.t1);
              vm376.details = local380.data && local380.data.items ? local380.data.items : [];
              param383.next = 17;
              break;
            case 13:
              param383.prev = 13;
              param383.t2 = param383.catch(4);
              vm376.details = [];
              vm376.$message.error(param383.t2.message || vm376.$t("recipe.recordLoadFailed"));
            case 17:
              return param383.prev = 17, vm376.detailLoading = false, param383.finish(17);
            case 20:
            case "end":
              return param383.stop();
          }
        }, fn379, null, [[4, 13, 17, 20]]);
      }))();
    },
    showVersions: function (param385) {
      var vm386 = this;
      return module_161.a(module_160.a().mark(function fn389() {
        var local390;
        return module_160.a().wrap(function (param393) {
          for (;;) switch (param393.prev = param393.next) {
            case 0:
              return vm386.currentVersionRecipe = param385, vm386.versionVisible = true, vm386.versionLoading = true, param393.prev = 3, param393.t0 = vm386, param393.next = 7, module_170.n(param385.uuid);
            case 7:
              param393.t1 = param393.sent;
              local390 = param393.t0.ensureSuccess.call(param393.t0, param393.t1);
              vm386.versions = local390.data || [];
              param393.next = 16;
              break;
            case 12:
              param393.prev = 12;
              param393.t2 = param393.catch(3);
              vm386.versions = [];
              vm386.$message.error(param393.t2.message || vm386.$t("recipe.listFailed"));
            case 16:
              return param393.prev = 16, vm386.versionLoading = false, param393.finish(16);
            case 19:
            case "end":
              return param393.stop();
          }
        }, fn389, null, [[3, 12, 16, 19]]);
      }))();
    },
    rollback: function (param395) {
      var vm396 = this;
      return module_161.a(module_160.a().mark(function fn399() {
        return module_160.a().wrap(function (param401) {
          for (;;) switch (param401.prev = param401.next) {
            case 0:
              if (vm396.currentVersionRecipe) {
                param401.next = 2;
                break;
              }
              return param401.abrupt("return");
            case 2:
              return param401.prev = 2, param401.t0 = vm396, param401.next = 6, module_170.r(vm396.currentVersionRecipe.uuid, param395.uuid);
            case 6:
              return param401.t1 = param401.sent, param401.t0.ensureSuccess.call(param401.t0, param401.t1), vm396.$message.success(vm396.$t("recipe.rollback") + " " + vm396.$t("recipe.publishSuccess")), vm396.versionVisible = false, param401.next = 12, vm396.loadRecipes();
            case 12:
              param401.next = 17;
              break;
            case 14:
              param401.prev = 14;
              param401.t2 = param401.catch(2);
              vm396.$message.error(param401.t2.message || vm396.$t("recipe.operationFailed"));
            case 17:
            case "end":
              return param401.stop();
          }
        }, fn399, null, [[2, 14]]);
      }))();
    },
    saveBlob: function (param403, param404) {
      var local405 = param403 && void 0 !== param403.data ? param403.data : param403,
        local406 = local405 instanceof Blob ? local405 : new Blob([local405]),
        local407 = URL.createObjectURL(local406),
        local408 = document.createElement("a");
      local408.href = local407;
      local408.download = param404;
      document.body.appendChild(local408);
      local408.click();
      document.body.removeChild(local408);
      URL.revokeObjectURL(local407);
    },
    downloadTemplate: function () {
      var vm415 = this;
      return module_161.a(module_160.a().mark(function fn417() {
        var local418;
        return module_160.a().wrap(function (param421) {
          for (;;) switch (param421.prev = param421.next) {
            case 0:
              return param421.prev = 0, param421.next = 3, module_170.f();
            case 3:
              local418 = param421.sent;
              vm415.saveBlob(local418, "recipe-template.xlsx");
              param421.next = 10;
              break;
            case 7:
              param421.prev = 7;
              param421.t0 = param421.catch(0);
              vm415.$message.error(param421.t0.message || vm415.$t("recipe.operationFailed"));
            case 10:
            case "end":
              return param421.stop();
          }
        }, fn417, null, [[0, 7]]);
      }))();
    },
    openImport: function () {
      this.$refs.excelInput.value = "";
      this.$refs.excelInput.click();
    },
    onImportFile: function (param423) {
      var vm424 = this;
      return module_161.a(module_160.a().mark(function fn427() {
        var local428, local429, local430, local431;
        return module_160.a().wrap(function (param437) {
          for (;;) switch (param437.prev = param437.next) {
            case 0:
              if (local428 = param423.target.files && param423.target.files[0]) {
                param437.next = 3;
                break;
              }
              return param437.abrupt("return");
            case 3:
              return param437.prev = 3, param437.t0 = vm424, param437.next = 7, module_170.k(local428);
            case 7:
              param437.t1 = param437.sent;
              local429 = param437.t0.ensureSuccess.call(param437.t0, param437.t1);
              local430 = local429.data || {};
              local431 = local430.definition || {};
              vm424.editing = false;
              vm424.editingUuid = "";
              vm424.draft = Object.assign({
                name: "",
                recipeNo: "",
                description: "",
                version: "",
                stopOnError: true,
                requireApproval: false,
                items: []
              }, {
                name: local431.name || local428.name.replace(/\.xlsx$/i, ""),
                recipeNo: local431.recipeNo || "",
                description: local431.description || "",
                version: "",
                requireApproval: false,
                batchNo: local430.batchNo || "",
                items: (local431.items || []).map(vm424.normalizeItem)
              });
              vm424.editorVisible = true;
              vm424.$message.success(vm424.$t("recipe.importSuccess"));
              param437.next = 21;
              break;
            case 18:
              param437.prev = 18;
              param437.t2 = param437.catch(3);
              vm424.$message.error(param437.t2.message || vm424.$t("recipe.importFailed"));
            case 21:
            case "end":
              return param437.stop();
          }
        }, fn427, null, [[3, 18]]);
      }))();
    },
    exportRecipe: function (param439) {
      var vm440 = this;
      return module_161.a(module_160.a().mark(function fn443() {
        var local444;
        return module_160.a().wrap(function (param447) {
          for (;;) switch (param447.prev = param447.next) {
            case 0:
              return param447.prev = 0, param447.next = 3, module_170.h(param439.uuid);
            case 3:
              local444 = param447.sent;
              vm440.saveBlob(local444, "recipe-" + param439.uuid + ".xlsx");
              param447.next = 10;
              break;
            case 7:
              param447.prev = 7;
              param447.t0 = param447.catch(0);
              vm440.$message.error(param447.t0.message || vm440.$t("recipe.operationFailed"));
            case 10:
            case "end":
              return param447.stop();
          }
        }, fn443, null, [[0, 7]]);
      }))();
    },
    showChainReport: function () {
      var vm449 = this;
      return module_161.a(module_160.a().mark(function fn451() {
        return module_160.a().wrap(function (param453) {
          for (;;) switch (param453.prev = param453.next) {
            case 0:
              return vm449.chainVisible = true, vm449.chainReport = {}, param453.prev = 2, param453.t1 = vm449, param453.next = 6, module_170.v();
            case 6:
              if (param453.t2 = param453.sent, param453.t0 = param453.t1.ensureSuccess.call(param453.t1, param453.t2).data, param453.t0) {
                param453.next = 10;
                break;
              }
              param453.t0 = {};
            case 10:
              vm449.chainReport = param453.t0;
              param453.next = 16;
              break;
            case 13:
              param453.prev = 13;
              param453.t3 = param453.catch(2);
              vm449.$message.error(param453.t3.message || vm449.$t("recipe.operationFailed"));
            case 16:
            case "end":
              return param453.stop();
          }
        }, fn451, null, [[2, 13]]);
      }))();
    },
    showApprovals: function (param455) {
      var vm456 = this;
      return module_161.a(module_160.a().mark(function fn459() {
        return module_160.a().wrap(function (param461) {
          for (;;) switch (param461.prev = param461.next) {
            case 0:
              return vm456.currentApprovalRecipe = param455, vm456.approvalVisible = true, vm456.approvalLoading = true, param461.prev = 3, param461.t1 = vm456, param461.next = 7, module_170.l(param455.uuid);
            case 7:
              if (param461.t2 = param461.sent, param461.t0 = param461.t1.ensureSuccess.call(param461.t1, param461.t2).data, param461.t0) {
                param461.next = 11;
                break;
              }
              param461.t0 = [];
            case 11:
              vm456.approvals = param461.t0;
              param461.next = 18;
              break;
            case 14:
              param461.prev = 14;
              param461.t3 = param461.catch(3);
              vm456.approvals = [];
              vm456.$message.error(param461.t3.message || vm456.$t("recipe.operationFailed"));
            case 18:
              return param461.prev = 18, vm456.approvalLoading = false, param461.finish(18);
            case 21:
            case "end":
              return param461.stop();
          }
        }, fn459, null, [[3, 14, 18, 21]]);
      }))();
    },
    decideApproval: function (param463, param464) {
      var vm465 = this;
      return module_161.a(module_160.a().mark(function fn469() {
        return module_160.a().wrap(function (param471) {
          for (;;) switch (param471.prev = param471.next) {
            case 0:
              if (vm465.currentApprovalRecipe) {
                param471.next = 2;
                break;
              }
              return param471.abrupt("return");
            case 2:
              return param471.prev = 2, param471.t0 = vm465, param471.next = 6, module_170.a(vm465.currentApprovalRecipe.uuid, param463.versionUuid, param464, "");
            case 6:
              return param471.t1 = param471.sent, param471.t0.ensureSuccess.call(param471.t0, param471.t1), vm465.$message.success(vm465.$t("recipe.approveSuccess")), param471.t3 = vm465, param471.next = 12, module_170.l(vm465.currentApprovalRecipe.uuid);
            case 12:
              if (param471.t4 = param471.sent, param471.t2 = param471.t3.ensureSuccess.call(param471.t3, param471.t4).data, param471.t2) {
                param471.next = 16;
                break;
              }
              param471.t2 = [];
            case 16:
              return vm465.approvals = param471.t2, param471.next = 19, vm465.loadRecipes();
            case 19:
              param471.next = 24;
              break;
            case 21:
              param471.prev = 21;
              param471.t5 = param471.catch(2);
              vm465.$message.error(param471.t5.message || vm465.$t("recipe.operationFailed"));
            case 24:
            case "end":
              return param471.stop();
          }
        }, fn469, null, [[2, 21]]);
      }))();
    },
    showSchedules: function (param473) {
      var vm474 = this;
      return module_161.a(module_160.a().mark(function fn477() {
        return module_160.a().wrap(function (param479) {
          for (;;) switch (param479.prev = param479.next) {
            case 0:
              return vm474.currentScheduleRecipe = param473, vm474.scheduleVisible = true, param479.next = 4, vm474.refreshSchedules();
            case 4:
            case "end":
              return param479.stop();
          }
        }, fn477);
      }))();
    },
    refreshSchedules: function () {
      var vm481 = this;
      return module_161.a(module_160.a().mark(function fn483() {
        return module_160.a().wrap(function (param485) {
          for (;;) switch (param485.prev = param485.next) {
            case 0:
              if (vm481.currentScheduleRecipe) {
                param485.next = 2;
                break;
              }
              return param485.abrupt("return");
            case 2:
              return vm481.scheduleLoading = true, param485.prev = 3, param485.t1 = vm481, param485.next = 7, module_170.p(vm481.currentScheduleRecipe.uuid);
            case 7:
              if (param485.t2 = param485.sent, param485.t0 = param485.t1.ensureSuccess.call(param485.t1, param485.t2).data, param485.t0) {
                param485.next = 11;
                break;
              }
              param485.t0 = [];
            case 11:
              vm481.schedules = param485.t0;
              param485.next = 18;
              break;
            case 14:
              param485.prev = 14;
              param485.t3 = param485.catch(3);
              vm481.schedules = [];
              vm481.$message.error(param485.t3.message || vm481.$t("recipe.operationFailed"));
            case 18:
              return param485.prev = 18, vm481.scheduleLoading = false, param485.finish(18);
            case 21:
            case "end":
              return param485.stop();
          }
        }, fn483, null, [[3, 14, 18, 21]]);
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
      var vm487 = this;
      return module_161.a(module_160.a().mark(function fn489() {
        return module_160.a().wrap(function (param491) {
          for (;;) switch (param491.prev = param491.next) {
            case 0:
              if (vm487.currentScheduleRecipe) {
                param491.next = 2;
                break;
              }
              return param491.abrupt("return");
            case 2:
              if (vm487.scheduleDraft.cronExpression) {
                param491.next = 5;
                break;
              }
              return vm487.$message.error(vm487.$t("recipe.cronRequired")), param491.abrupt("return");
            case 5:
              return vm487.scheduleSaving = true, param491.prev = 6, param491.t0 = vm487, param491.next = 10, module_170.c(vm487.currentScheduleRecipe.uuid, vm487.scheduleDraft.cronExpression, vm487.scheduleDraft.name, vm487.scheduleDraft.batchNo);
            case 10:
              return param491.t1 = param491.sent, param491.t0.ensureSuccess.call(param491.t0, param491.t1), vm487.$message.success(vm487.$t("recipe.scheduleSaved")), vm487.scheduleEditorVisible = false, param491.next = 16, vm487.refreshSchedules();
            case 16:
              param491.next = 21;
              break;
            case 18:
              param491.prev = 18;
              param491.t2 = param491.catch(6);
              vm487.$message.error(param491.t2.message || vm487.$t("recipe.operationFailed"));
            case 21:
              return param491.prev = 21, vm487.scheduleSaving = false, param491.finish(21);
            case 24:
            case "end":
              return param491.stop();
          }
        }, fn489, null, [[6, 18, 21, 24]]);
      }))();
    },
    toggleSchedule: function (param493, param494) {
      var vm495 = this;
      return module_161.a(module_160.a().mark(function fn499() {
        return module_160.a().wrap(function (param501) {
          for (;;) switch (param501.prev = param501.next) {
            case 0:
              return param501.prev = 0, param501.t0 = vm495, param501.next = 4, module_170.u(param493.uuid, param493.cronExpression, param493.name, param493.batchNo, param494);
            case 4:
              return param501.t1 = param501.sent, param501.t0.ensureSuccess.call(param501.t0, param501.t1), param501.next = 8, vm495.refreshSchedules();
            case 8:
              param501.next = 13;
              break;
            case 10:
              param501.prev = 10;
              param501.t2 = param501.catch(0);
              vm495.$message.error(param501.t2.message || vm495.$t("recipe.operationFailed"));
            case 13:
            case "end":
              return param501.stop();
          }
        }, fn499, null, [[0, 10]]);
      }))();
    },
    removeSchedule: function (param503) {
      var vm504 = this;
      return module_161.a(module_160.a().mark(function fn507() {
        return module_160.a().wrap(function (param509) {
          for (;;) switch (param509.prev = param509.next) {
            case 0:
              return param509.prev = 0, param509.t0 = vm504, param509.next = 4, module_170.e(param503.uuid);
            case 4:
              return param509.t1 = param509.sent, param509.t0.ensureSuccess.call(param509.t0, param509.t1), vm504.$message.success(vm504.$t("recipe.scheduleDeleted")), param509.next = 9, vm504.refreshSchedules();
            case 9:
              param509.next = 14;
              break;
            case 11:
              param509.prev = 11;
              param509.t2 = param509.catch(0);
              vm504.$message.error(param509.t2.message || vm504.$t("recipe.operationFailed"));
            case 14:
            case "end":
              return param509.stop();
          }
        }, fn507, null, [[0, 11]]);
      }))();
    },
    recipeVerifyLabel: function (param511) {
      return param511.value ? param511.verified ? this.$t("recipe.verified") : this.$t("recipe.verifyNo") : "-";
    },
    statusText: function (param513) {
      return param513 === 1 ? this.$t("recipe.published") : param513 === 5 ? this.$t("recipe.approvePending") : param513 === 2 ? this.$t("recipe.failed") : param513 === 4 ? this.$t("recipe.running") : this.$t("recipe.draft");
    },
    statusColor: function (param515) {
      return param515 === 1 ? "green" : param515 === 2 ? "red" : param515 === 5 ? "blue" : param515 === 4 ? "cyan" : "orange";
    },
    executionStatus: function (param517) {
      return param517 === 3 ? this.$t("recipe.success") : param517 === 2 ? this.$t("recipe.failed") : this.$t("recipe.running");
    },
    formatDate: function (param519) {
      return param519 ? module_171.a(param519, "yyyy-MM-dd hh:mm:ss") : "-";
    },
    confirmRemove: function (param521) {
      var vm522 = this;
      this.$confirm({
        title: this.$t("recipe.confirmDelete"),
        okType: "danger",
        okText: this.$t("recipe.delete"),
        cancelText: this.$t("recipe.close"),
        onOk: function () {
          return vm522.remove(param521);
        }
      });
    },
    remove: function (param525) {
      var vm526 = this;
      return module_161.a(module_160.a().mark(function fn529() {
        return module_160.a().wrap(function (param531) {
          for (;;) switch (param531.prev = param531.next) {
            case 0:
              return param531.prev = 0, param531.t0 = vm526, param531.next = 4, module_170.d(param525.uuid);
            case 4:
              return param531.t1 = param531.sent, param531.t0.ensureSuccess.call(param531.t0, param531.t1), vm526.$message.success(vm526.$t("recipe.deleted")), param531.next = 9, vm526.loadRecipes();
            case 9:
              param531.next = 14;
              break;
            case 11:
              param531.prev = 11;
              param531.t2 = param531.catch(0);
              vm526.$message.error(param531.t2.message || vm526.$t("recipe.deleteFailed"));
            case 14:
            case "end":
              return param531.stop();
          }
        }, fn529, null, [[0, 11]]);
      }))();
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-1ce8e6ca.css"></style>
