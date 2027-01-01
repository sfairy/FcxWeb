<template>

<a-modal :title="$t('customReport.runtimeTitle')" :footer="null" width="min(920px, calc(100vw - 24px))" wrap-class-name="custom-report-dialog" v-model:open="visible">
  <a-tabs size="small" v-model:activeKey="activeTab">
    <a-tab-pane :tab="$t('customReport.runtimeTabEvents')" key="events">
      <div class="panel-toolbar">
        <span>
          {{ $t('customReport.runtimeEventsHint') }}</span>
          <a-button type="primary" icon="plus" @click="openEvent">
            {{ $t('customReport.runtimeNewEvent') }}</a-button>
          </div>
          <a-alert class="runtime-mail-hint" type="info" show-icon="" :message="$t('customReport.runtimeMailHint')">
          </a-alert>
          <a-table size="small" row-key="uuid" :columns="eventColumns" :data-source="events" :loading="eventsLoading" :pagination="{pageSize:6}">
            <template #enabled="slotScope, slotData">
              <a-switch :checked="slotScope" size="small" :disabled="eventTogglingUuid===slotData.uuid" @change="toggleEvent(slotData)">
              </a-switch>
            </template>
            <template #actions="slotScope, slotData">
              <span style="display: inline-flex; gap: 8px; align-items: center">
                <a-button type="link" icon="edit" @click="editEvent(slotData)">
                  {{ $t('customReport.edit') }}</a-button>
                  <a-popconfirm :title="$t('customReport.runtimeDeleteConfirm')" @confirm="removeEvent(slotData)">
                    <a-button type="link" danger="" icon="delete">
                      {{ $t('customReport.delete') }}</a-button>
                    </a-popconfirm>
                  </span>
                </template>
              </a-table>
            </a-tab-pane>
            <a-tab-pane :tab="$t('customReport.runtimeTabRuns')" key="runs">
              <div class="panel-toolbar">
                <span>
                  {{ $t('customReport.runtimeRunsCount',{total:runsPagination.total}) }}
                </span>
                <div class="panel-actions">
                  <a-select style="width: 95px" v-model:value="runFormat">
                    <template :key="item" v-for="item in supportedFormats">
                      <a-select-option :value="item" >
                        {{ item.toUpperCase() }}</a-select-option>
                      </template>
                    </a-select>
                    <a-button icon="setting" @click="(event) => { runParameterVisible=true; }">
                      {{ $t('customReport.runtimeRunParams') }}</a-button>
                      <a-button type="primary" icon="play-circle" :loading="executing" @click="execute">
                        {{ $t('customReport.runtimeExecute') }}</a-button>
                        <a-button icon="reload" :loading="runsLoading" @click="loadRuns">
                          {{ $t('customReport.runtimeRefresh') }}</a-button>
                        </div>
                      </div>
                      <a-table size="small" row-key="uuid" :columns="runColumns" :data-source="runs" :loading="runsLoading" :pagination="runsPagination" @change="changeRunsPage">
                        <template #status="slotScope">
                          <a-tag :color="runColor(slotScope)">
                            {{ runText(slotScope) }}</a-tag>
                          </template>
                          <template #output="slotScope, slotData">
                            <template v-if="slotData.outputPath">
                              <a @click="download(slotData)">
                                {{ $t('customReport.runtimeDownload') }}</a>
                              </template>
                              <template v-else>
                                <span>
                                  -</span>
                                </template>
                              </template>
                              <template #error="slotScope">
                                <a-tooltip :title="slotScope?String(slotScope):''">
                                  <span class="run-error">
                                    {{ slotScope?friendlyError(slotScope,'-'):'-' }}</span>
                                  </a-tooltip>
                                </template>
                                <template #actions="slotScope, slotData">
                                  <template v-if="'failed'===slotData.status">
                                    <a-button type="link" icon="reload" @click="retry(slotData)">
                                      {{ $t('customReport.runtimeRetry') }}</a-button>
                                    </template>
                                  </template>
                                </a-table>
                              </a-tab-pane>
                              <a-tab-pane :tab="$t('customReport.runtimeTabRetention')" key="retention">
                                <div class="retention-form">
                                  <div class="retention-row">
                                    <div class="retention-field">
                                      <span class="retention-label">
                                        {{ $t('customReport.runtimeRetentionOutputDays') }}</span>
                                        <a-input-number class="retention-day-input" :min="1" :max="3650" v-model:value="retention.outputDays">
                                        </a-input-number>
                                        <span class="retention-unit">
                                          {{ $t('customReport.runtimeDays') }}</span>
                                        </div>
                                        <div class="retention-field">
                                          <span class="retention-label">
                                            {{ $t('customReport.runtimeRetentionRunDays') }}</span>
                                            <a-input-number class="retention-day-input" :min="1" :max="3650" v-model:value="retention.runDays">
                                            </a-input-number>
                                            <span class="retention-unit">
                                              {{ $t('customReport.runtimeDays') }}</span>
                                            </div>
                                            <div class="retention-field">
                                              <span class="retention-label">
                                                {{ $t('customReport.runtimeRetentionFillDays') }}</span>
                                                <a-input-number class="retention-day-input" :min="1" :max="3650" v-model:value="retention.fillDays">
                                                </a-input-number>
                                                <span class="retention-unit">
                                                  {{ $t('customReport.runtimeDays') }}</span>
                                                </div>
                                              </div>
                                              <div class="retention-row">
                                                <a-checkbox v-model:checked="retention.archiveEnabled">
                                                  {{ $t('customReport.runtimeArchiveEnabled') }}</a-checkbox>
                                                  <a-button type="primary" :loading="retentionSaving" @click="saveRetention">
                                                    {{ $t('customReport.runtimeSavePolicy') }}</a-button>
                                                  </div>
                                                </div>
                                              </a-tab-pane>
                                            </a-tabs>
                                            <a-modal :title="$t('customReport.runtimeRunParams')" width="min(520px, calc(100vw - 24px))" wrap-class-name="custom-report-dialog" v-model:open="runParameterVisible" @ok="(event) => { runParameterVisible=false; }">
                                              <a-form class="run-parameter-form" layout="vertical">
                                                <template :key="item.name" v-for="item in runParameterDefinitions">
                                                  <a-form-item :label="item.label||item.name" :required="item.required" >
                                                    <template v-if="Array.isArray(item.options)&amp;&amp;item.options.length">
                                                      <a-select :mode="'multiselect'===String(item.type||'').toLowerCase()?'multiple':void 0" allow-clear="" v-model:value="runParameterValues[item.name]">
                                                        <template :key="String(void 0!==item.value?item.value:item)" v-for="item in item.options">
                                                          <a-select-option :value="void 0!==item.value?item.value:item" >
                                                            {{ void 0!==item.label?item.label:item }}</a-select-option>
                                                          </template>
                                                        </a-select>
                                                      </template>
                                                      <template v-else>
                                                        <template v-if="'boolean'===String(item.type||'').toLowerCase()">
                                                          <a-switch v-model:checked="runParameterValues[item.name]">
                                                          </a-switch>
                                                        </template>
                                                        <template v-else>
                                                          <template v-if="'number'===String(item.type||'').toLowerCase()">
                                                            <a-input-number style="width: 100%" v-model:value="runParameterValues[item.name]">
                                                            </a-input-number>
                                                          </template>
                                                          <template v-else>
                                                            <template v-if="['date','datetime'].includes(String(item.type||'').toLowerCase())">
                                                              <a-date-picker style="width: 100%" :show-time="'datetime'===item.type" :value-format="'datetime'===item.type?'YYYY-MM-DD HH:mm:ss':'YYYY-MM-DD'" v-model:value="runParameterValues[item.name]">
                                                              </a-date-picker>
                                                            </template>
                                                            <template v-else>
                                                              <a-input v-model:value="runParameterValues[item.name]">
                                                              </a-input>
                                                            </template>
                                                          </template>
                                                        </template>
                                                      </template>
                                                    </a-form-item>
                                                  </template>
                                                  <a-form-item :label="$t('customReport.runtimeAdvJson')" :tooltip="$t('customReport.runtimeViewDetail')">
                                                    <a-textarea :rows="3" :placeholder="$t('customReport.runtimeAdvJsonPlaceholder')" v-model:value="runParametersText">
                                                    </a-textarea>
                                                  </a-form-item>
                                                </a-form>
                                              </a-modal>
                                              <a-modal :title="editingEvent?$t('customReport.runtimeEditEvent'):$t('customReport.runtimeNewEvent')" :confirm-loading="eventSaving" width="min(640px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model:open="eventVisible" @ok="saveEvent">
                                                <a-form class="event-form" layout="vertical">
                                                  <a-row :gutter="12">
                                                    <a-col :span="14">
                                                      <a-form-item :label="$t('customReport.runtimeEventName')" required="">
                                                        <a-input v-model:value="eventDraft.name">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col :span="10">
                                                      <a-form-item :label="$t('customReport.runtimeEventType')">
                                                        <a-radio-group class="event-type-group" v-model:value="eventDraft.eventType">
                                                          <a-radio-button value="output">
                                                            {{ $t('customReport.runtimeEventTypeOutput') }}</a-radio-button>
                                                            <a-radio-button value="fill">
                                                              {{ $t('customReport.runtimeEventTypeFill') }}</a-radio-button>
                                                            </a-radio-group>
                                                          </a-form-item>
                                                        </a-col>
                                                      </a-row>
                                                      <a-row :gutter="12">
                                                        <a-col :span="8">
                                                          <a-form-item :label="$t('customReport.runtimeScheduleMode')">
                                                            <a-select v-model:value="scheduleMode">
                                                              <a-select-option value="daily">
                                                                {{ $t('customReport.runtimeScheduleDaily') }}</a-select-option>
                                                                <a-select-option value="weekly">
                                                                  {{ $t('customReport.runtimeScheduleWeekly') }}</a-select-option>
                                                                  <a-select-option value="monthly">
                                                                    {{ $t('customReport.runtimeScheduleMonthly') }}</a-select-option>
                                                                    <a-select-option value="interval">
                                                                      {{ $t('customReport.runtimeScheduleInterval') }}</a-select-option>
                                                                      <a-select-option value="advanced">
                                                                        {{ $t('customReport.runtimeScheduleAdvanced') }}</a-select-option>
                                                                      </a-select>
                                                                    </a-form-item>
                                                                  </a-col>
                                                                  <a-col :span="16">
                                                                    <template v-if="'daily'===scheduleMode">
                                                                      <a-form-item :label="$t('customReport.runtimeScheduleTime')">
                                                                        <a-input placeholder="08:00" v-model:value="scheduleTime">
                                                                        </a-input>
                                                                      </a-form-item>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="'weekly'===scheduleMode">
                                                                        <a-form-item :label="$t('customReport.runtimeScheduleTime')">
                                                                          <a-row :gutter="8">
                                                                            <a-col :span="13">
                                                                              <a-select mode="multiple" :placeholder="$t('customReport.runtimeScheduleWeekdays')" v-model:value="scheduleWeekdays">
                                                                                <template :key="item.value" v-for="item in weekdayOptions">
                                                                                  <a-select-option :value="item.value" >
                                                                                    {{ item.label }}</a-select-option>
                                                                                  </template>
                                                                                </a-select>
                                                                              </a-col>
                                                                              <a-col :span="11">
                                                                                <a-input placeholder="08:00" v-model:value="scheduleTime">
                                                                                </a-input>
                                                                              </a-col>
                                                                            </a-row>
                                                                          </a-form-item>
                                                                        </template>
                                                                        <template v-else>
                                                                          <template v-if="'monthly'===scheduleMode">
                                                                            <a-form-item :label="$t('customReport.runtimeScheduleTime')">
                                                                              <a-row :gutter="8">
                                                                                <a-col :span="11">
                                                                                  <a-select show-search="" option-filter-prop="children" v-model:value="scheduleMonthDay">
                                                                                    <template :key="item" v-for="item in 31">
                                                                                      <a-select-option :value="item" >
                                                                                        {{ $t('customReport.runtimeDay',{day:item}) }}</a-select-option>
                                                                                      </template>
                                                                                    </a-select>
                                                                                  </a-col>
                                                                                  <a-col :span="13">
                                                                                    <a-input placeholder="08:00" v-model:value="scheduleTime">
                                                                                    </a-input>
                                                                                  </a-col>
                                                                                </a-row>
                                                                              </a-form-item>
                                                                            </template>
                                                                            <template v-else>
                                                                              <template v-if="'interval'===scheduleMode">
                                                                                <a-form-item :label="$t('customReport.runtimeIntervalSeconds')">
                                                                                  <a-input-number style="width: 100%" :min="1" :max="31536000" v-model:value="eventDraft.intervalSeconds">
                                                                                  </a-input-number>
                                                                                </a-form-item>
                                                                              </template>
                                                                              <template v-else>
                                                                                <a-form-item :label="$t('customReport.runtimeCronExpression')">
                                                                                  <a-input :placeholder="$t('customReport.runtimeCronPlaceholder')" v-model:value="eventDraft.cronExpression">
                                                                                  </a-input>
                                                                                </a-form-item>
                                                                              </template>
                                                                            </template>
                                                                          </template>
                                                                        </template>
                                                                      </a-col>
                                                                    </a-row>
                                                                    <div class="event-form-hint">
                                                                      {{ $t('customReport.runtimeScheduleHint') }}</div>
                                                                      <a-row :gutter="12">
                                                                        <a-col :span="14">
                                                                          <a-form-item :label="$t('customReport.runtimeTimeZone')">
                                                                            <a-select show-search="" allow-clear="" option-filter-prop="children" :dropdown-match-select-width="false" :placeholder="$t('customReport.runtimeTimeZonePlaceholder')" v-model:value="eventDraft.timeZone">
                                                                              <template :key="item.value" v-for="item in timeZoneOptions">
                                                                                <a-select-option :value="item.value" >
                                                                                  {{ item.label }}</a-select-option>
                                                                                </template>
                                                                              </a-select>
                                                                            </a-form-item>
                                                                          </a-col>
                                                                          <a-col :span="10">
                                                                            <a-form-item :label="$t('customReport.runtimePeriod')">
                                                                              <a-select :dropdown-match-select-width="false" v-model:value="eventPeriodOffset">
                                                                                <a-select-option :value="0">
                                                                                  {{ $t('customReport.runtimePeriodCurrent') }}</a-select-option>
                                                                                  <a-select-option :value="-1">
                                                                                    {{ $t('customReport.runtimePeriodPrevious') }}</a-select-option>
                                                                                    <template v-if="!([0,-1].includes(eventPeriodOffset))">
                                                                                      <a-select-option :value="eventPeriodOffset">
                                                                                        {{ $t('customReport.runtimePeriodOffsetBy',{n:eventPeriodOffset}) }}
                                                                                      </a-select-option>
                                                                                    </template>
                                                                                  </a-select>
                                                                                </a-form-item>
                                                                              </a-col>
                                                                            </a-row>
                                                                            <div class="event-form-hint">
                                                                              {{ $t('customReport.runtimePeriodHint') }}</div>
                                                                              <a-form-item :label="$t('customReport.runtimeOutputFormat')">
                                                                                <a-select mode="multiple" v-model:value="eventFormats">
                                                                                  <a-select-option value="xlsx">
                                                                                    Excel</a-select-option>
                                                                                    <a-select-option value="csv">
                                                                                      CSV</a-select-option>
                                                                                      <a-select-option value="json">
                                                                                        JSON</a-select-option>
                                                                                        <a-select-option value="html">
                                                                                          HTML</a-select-option>
                                                                                          <a-select-option value="pdf">
                                                                                            PDF</a-select-option>
                                                                                          </a-select>
                                                                                        </a-form-item>
                                                                                        <template v-if="'output'===eventDraft.eventType">
                                                                                          <a-form-item :label="$t('customReport.runtimeRecipients')">
                                                                                            <a-input :placeholder="$t('customReport.runtimeRecipientsPlaceholder')" v-model:value="eventDraft.recipients">
                                                                                            </a-input>
                                                                                          </a-form-item>
                                                                                        </template>
                                                                                        <template v-if="'fill'===eventDraft.eventType">
                                                                                          <a-form-item :label="$t('customReport.runtimeFillOutputFile')" required="">
                                                                                            <a-input :placeholder="$t('customReport.runtimeFillOutputFileHint')" v-model:value="fillTargetPath">
                                                                                            </a-input>
                                                                                          </a-form-item>
                                                                                        </template>
                                                                                        <a-form-item :label="$t('customReport.runtimeEventConfigJson')" :tooltip="$t('customReport.runtimeViewDetail')">
                                                                                          <a-textarea :rows="3" :placeholder="$t('customReport.runtimeEventConfigPlaceholder')" v-model:value="eventDraft.config">
                                                                                          </a-textarea>
                                                                                        </a-form-item>
                                                                                        <a-checkbox v-model:checked="eventDraft.enabled">
                                                                                          {{ $t('customReport.runtimeEnable') }}</a-checkbox>
                                                                                        </a-form>
                                                                                      </a-modal>
                                                                                      <a-modal :title="$t('event'===jsonHelpTarget?'customReport.runtimeJsonHelpTitleEvent':'customReport.runtimeJsonHelpTitleRun')" :footer="null" width="min(640px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model:open="jsonHelpVisible">
                                                                                        <div class="json-help-body">
                                                                                          <template v-if="'event'===jsonHelpTarget">
                                                                                            <h4>
                                                                                              {{ $t('customReport.runtimeJsonPurpose') }}</h4>
                                                                                              <p>
                                                                                                {{ $t('customReport.runtimeJsonPurposeEvent') }}</p>
                                                                                                <h4>
                                                                                                  {{ $t('customReport.runtimeJsonFieldDesc') }}</h4>
                                                                                                  <ul>
                                                                                                    <li>
                                                                                                      {{ $t('customReport.runtimeJsonFieldDescEvent1') }}</li>
                                                                                                      <li>
                                                                                                        {{ $t('customReport.runtimeJsonFieldDescEvent2') }}</li>
                                                                                                        <li>
                                                                                                          {{ $t('customReport.runtimeJsonFieldDescEvent3') }}</li>
                                                                                                        </ul>
                                                                                                        <h4>
                                                                                                          {{ $t('customReport.runtimeJsonExample') }}</h4>
                                                                                                          <template v-if="jsonHelpExampleText">
                                                                                                            <p>
                                                                                                              {{ $t('customReport.runtimeJsonExampleEvent') }}</p>
                                                                                                              <pre>
                                                                                                                {{ jsonHelpExampleText }}</pre>
                                                                                                              </template>
                                                                                                              <template v-else>
                                                                                                                <p>
                                                                                                                  {{ $t('customReport.runtimeJsonNoParamsEvent') }}</p>
                                                                                                                </template>
                                                                                                              </template>
                                                                                                              <template v-else>
                                                                                                                <h4>
                                                                                                                  {{ $t('customReport.runtimeJsonPurpose') }}</h4>
                                                                                                                  <p>
                                                                                                                    {{ $t('customReport.runtimeJsonPurposeRun') }}</p>
                                                                                                                    <h4>
                                                                                                                      {{ $t('customReport.runtimeJsonPriority') }}</h4>
                                                                                                                      <p>
                                                                                                                        {{ $t('customReport.runtimeJsonPriorityDesc') }}</p>
                                                                                                                        <h4>
                                                                                                                          {{ $t('customReport.runtimeJsonFieldDesc') }}</h4>
                                                                                                                          <ul>
                                                                                                                            <li>
                                                                                                                              {{ $t('customReport.runtimeJsonFieldDescRun1') }}</li>
                                                                                                                              <li>
                                                                                                                                {{ $t('customReport.runtimeJsonFieldDescRun2') }}</li>
                                                                                                                              </ul>
                                                                                                                              <h4>
                                                                                                                                {{ $t('customReport.runtimeJsonExample') }}</h4>
                                                                                                                                <template v-if="jsonHelpExampleText">
                                                                                                                                  <p>
                                                                                                                                    {{ $t('customReport.runtimeJsonExampleRun') }}</p>
                                                                                                                                    <pre>
                                                                                                                                      {{ jsonHelpExampleText }}</pre>
                                                                                                                                    </template>
                                                                                                                                    <template v-else>
                                                                                                                                      <p>
                                                                                                                                        {{ $t('customReport.runtimeJsonNoParamsRun') }}</p>
                                                                                                                                        <pre>
                                                                                                                                          { "periodOffset": -1 }</pre>
                                                                                                                                        </template>
                                                                                                                                      </template>
                                                                                                                                      <h4>
                                                                                                                                        {{ $t('customReport.runtimeJsonParamDetail') }}</h4>
                                                                                                                                        <div class="json-help-params">
                                                                                                                                          <div class="json-help-param">
                                                                                                                                            <div class="json-help-param-head">
                                                                                                                                              <b>
                                                                                                                                                {{ $t('customReport.runtimeJsonPeriodOffset') }}</b>
                                                                                                                                                <span class="json-help-param-name">
                                                                                                                                                  periodOffset</span>
                                                                                                                                                  <a-tag class="json-help-param-tag" color="cyan">
                                                                                                                                                    {{ $t('customReport.runtimeJsonBuiltin') }}</a-tag>
                                                                                                                                                  </div>
                                                                                                                                                  <div class="json-help-param-desc">
                                                                                                                                                    {{ $t('customReport.runtimeJsonPeriodOffsetDesc') }}</div>
                                                                                                                                                  </div>
                                                                                                                                                  <template :key="item.name" v-for="item in runParameterDefinitions">
                                                                                                                                                    <div class="json-help-param" >
                                                                                                                                                      <div class="json-help-param-head">
                                                                                                                                                        <b>
                                                                                                                                                          {{ item.label||item.name }}</b>
                                                                                                                                                          <span class="json-help-param-name">
                                                                                                                                                            {{ item.name }}</span>
                                                                                                                                                            <template v-if="item.required">
                                                                                                                                                              <a-tag class="json-help-param-tag" color="red">
                                                                                                                                                                {{ $t('customReport.runtimeRequired') }}</a-tag>
                                                                                                                                                              </template>
                                                                                                                                                            </div>
                                                                                                                                                            <div class="json-help-param-desc">
                                                                                                                                                              {{ $t('customReport.runtimeJsonType') }}{{ parameterTypeText(item.type) }}
                                                                                                                                                              <template v-if="Array.isArray(item.options)&amp;&amp;item.options.length">
                                                                                                                                                                ；{{ $t('customReport.runtimeJsonOptions') }}{{ parameterOptionsText(item) }}
                                                                                                                                                              </template>
                                                                                                                                                              <template v-if="void 0!==parameterDefault(item)&amp;&amp;''!==parameterDefault(item)">
                                                                                                                                                                ；{{ $t('customReport.runtimeJsonDefault') }}{{ parameterDefault(item) }}
                                                                                                                                                              </template>
                                                                                                                                                            </div>
                                                                                                                                                          </div>
                                                                                                                                                        </template>
                                                                                                                                                      </div>
                                                                                                                                                      <template v-if="!(runParameterDefinitions.length)">
                                                                                                                                                        <p>
                                                                                                                                                          {{ $t('customReport.runtimeJsonNoCustomParams') }}</p>
                                                                                                                                                        </template>
                                                                                                                                                      </div>
                                                                                                                                                    </a-modal>
                                                                                                                                                  </a-modal>

</template>

<script setup lang="ts">
import { useReportingReportTemplateContentLogic } from "@/composables/legacy/reporting/ReportTemplateContentLogic";
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { typeOfValue } from "@/utils/common/collection";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { mergeRecords } from "@/utils/common/collection";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as reportscheduleMod from "@/features/reporting/runtime/ReportSchedule";
import * as reportruntimeserviceMod from "@/features/reporting/runtime/ReportRuntimeService";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "CustomReportRuntimePanel" });
const __emitDecl = defineEmits([]);
const { __getPath, __route, __router, __t, __te, __locale, __vuex, __form_ref_form, form, visible, activeTab, templateUuid, templateName, events, runs, retention, eventsLoading, runsLoading, retentionSaving, eventVisible, eventSaving, editingEvent, executing, runFormat, runParametersText, runParameterVisible, runParameterDefinitions, runParameterValues, supportedFormats, requestGeneration, fillTargetPath, eventPeriodOffset, eventTogglingUuid, jsonHelpVisible, jsonHelpTarget, runsPagination, archiveDirs, archiveParent, archiveDirsLoading, scheduleMode, scheduleTime, scheduleWeekdays, scheduleMonthDay, eventFormats, eventDraft, weekdayOptions, eventColumns, runColumns, jsonHelpExampleText, timeZoneOptions, open, loadRunParameters, loadEvents, loadRuns, loadRetention, loadArchiveDirs, changeArchivePath, changeRunsPage, openEvent, editEvent, parseSchedule, scheduleLabel, buildSchedule, saveEvent, toggleEvent, removeEvent, retry, download, execute, saveRetention, runColor, runText, friendlyError, openJsonHelp, parameterTypeText, parameterOptionsText, parameterDefault, parameterExampleValue, __state, __refsList, __refs, __i18nProxy, sfcVm } = useReportingReportTemplateContentLogic(__emitDecl);
defineExpose(sfcVm);
</script>
<style src="@/styles/views/reporting/ReportTemplateContent.css"></style>
