<template>
<a-modal :title="$t('customReport.runtimeTitle')" :footer="null" width="min(920px, calc(100vw - 24px))" wrap-class-name="custom-report-dialog" v-model="visible">
  <a-tabs size="small" v-model="activeTab">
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
                  <a-select style="width: 95px" v-model="runFormat">
                    <template v-for="item in supportedFormats">
                      <a-select-option :value="item" :key="item">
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
                                        <a-input-number class="retention-day-input" :min="1" :max="3650" v-model="retention.outputDays">
                                        </a-input-number>
                                        <span class="retention-unit">
                                          {{ $t('customReport.runtimeDays') }}</span>
                                        </div>
                                        <div class="retention-field">
                                          <span class="retention-label">
                                            {{ $t('customReport.runtimeRetentionRunDays') }}</span>
                                            <a-input-number class="retention-day-input" :min="1" :max="3650" v-model="retention.runDays">
                                            </a-input-number>
                                            <span class="retention-unit">
                                              {{ $t('customReport.runtimeDays') }}</span>
                                            </div>
                                            <div class="retention-field">
                                              <span class="retention-label">
                                                {{ $t('customReport.runtimeRetentionFillDays') }}</span>
                                                <a-input-number class="retention-day-input" :min="1" :max="3650" v-model="retention.fillDays">
                                                </a-input-number>
                                                <span class="retention-unit">
                                                  {{ $t('customReport.runtimeDays') }}</span>
                                                </div>
                                              </div>
                                              <div class="retention-row">
                                                <a-checkbox v-model="retention.archiveEnabled">
                                                  {{ $t('customReport.runtimeArchiveEnabled') }}</a-checkbox>
                                                  <a-button type="primary" :loading="retentionSaving" @click="saveRetention">
                                                    {{ $t('customReport.runtimeSavePolicy') }}</a-button>
                                                  </div>
                                                </div>
                                              </a-tab-pane>
                                            </a-tabs>
                                            <a-modal :title="$t('customReport.runtimeRunParams')" width="min(520px, calc(100vw - 24px))" wrap-class-name="custom-report-dialog" v-model="runParameterVisible" @ok="(event) => { runParameterVisible=false; }">
                                              <a-form class="run-parameter-form" layout="vertical">
                                                <template v-for="item in runParameterDefinitions">
                                                  <a-form-item :label="item.label||item.name" :required="item.required" :key="item.name">
                                                    <template v-if="Array.isArray(item.options)&amp;&amp;item.options.length">
                                                      <a-select :mode="'multiselect'===String(item.type||'').toLowerCase()?'multiple':void 0" allow-clear="" v-model="runParameterValues[item.name]">
                                                        <template v-for="item in item.options">
                                                          <a-select-option :value="void 0!==item.value?item.value:item" :key="String(void 0!==item.value?item.value:item)">
                                                            {{ void 0!==item.label?item.label:item }}</a-select-option>
                                                          </template>
                                                        </a-select>
                                                      </template>
                                                      <template v-else>
                                                        <template v-if="'boolean'===String(item.type||'').toLowerCase()">
                                                          <a-switch v-model="runParameterValues[item.name]">
                                                          </a-switch>
                                                        </template>
                                                        <template v-else>
                                                          <template v-if="'number'===String(item.type||'').toLowerCase()">
                                                            <a-input-number style="width: 100%" v-model="runParameterValues[item.name]">
                                                            </a-input-number>
                                                          </template>
                                                          <template v-else>
                                                            <template v-if="['date','datetime'].includes(String(item.type||'').toLowerCase())">
                                                              <a-date-picker style="width: 100%" :show-time="'datetime'===item.type" :value-format="'datetime'===item.type?'YYYY-MM-DD HH:mm:ss':'YYYY-MM-DD'" v-model="runParameterValues[item.name]">
                                                              </a-date-picker>
                                                            </template>
                                                            <template v-else>
                                                              <a-input v-model="runParameterValues[item.name]">
                                                              </a-input>
                                                            </template>
                                                          </template>
                                                        </template>
                                                      </template>
                                                    </a-form-item>
                                                  </template>
                                                  <a-form-item>
                                                    <template slot="label">
                                                      {{ $t('customReport.runtimeAdvJson') }}
                                                      <a-icon class="json-help-trigger" type="question-circle" :title="$t('customReport.runtimeViewDetail')" @click="openJsonHelp('run')">
                                                      </a-icon>
                                                    </template>
                                                    <a-textarea :rows="3" :placeholder="$t('customReport.runtimeAdvJsonPlaceholder')" v-model.trim="runParametersText">
                                                    </a-textarea>
                                                  </a-form-item>
                                                </a-form>
                                              </a-modal>
                                              <a-modal :title="editingEvent?$t('customReport.runtimeEditEvent'):$t('customReport.runtimeNewEvent')" :confirm-loading="eventSaving" width="min(640px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="eventVisible" @ok="saveEvent">
                                                <a-form class="event-form" layout="vertical">
                                                  <a-row :gutter="12">
                                                    <a-col :span="14">
                                                      <a-form-item :label="$t('customReport.runtimeEventName')" required="">
                                                        <a-input v-model.trim="eventDraft.name">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col :span="10">
                                                      <a-form-item :label="$t('customReport.runtimeEventType')">
                                                        <a-radio-group class="event-type-group" v-model="eventDraft.eventType">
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
                                                            <a-select v-model="scheduleMode">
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
                                                                        <a-input placeholder="08:00" v-model.trim="scheduleTime">
                                                                        </a-input>
                                                                      </a-form-item>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="'weekly'===scheduleMode">
                                                                        <a-form-item :label="$t('customReport.runtimeScheduleTime')">
                                                                          <a-row :gutter="8">
                                                                            <a-col :span="13">
                                                                              <a-select mode="multiple" :placeholder="$t('customReport.runtimeScheduleWeekdays')" v-model="scheduleWeekdays">
                                                                                <template v-for="item in weekdayOptions">
                                                                                  <a-select-option :value="item.value" :key="item.value">
                                                                                    {{ item.label }}</a-select-option>
                                                                                  </template>
                                                                                </a-select>
                                                                              </a-col>
                                                                              <a-col :span="11">
                                                                                <a-input placeholder="08:00" v-model.trim="scheduleTime">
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
                                                                                  <a-select show-search="" option-filter-prop="children" v-model="scheduleMonthDay">
                                                                                    <template v-for="item in 31">
                                                                                      <a-select-option :value="item" :key="item">
                                                                                        {{ $t('customReport.runtimeDay',{day:item}) }}</a-select-option>
                                                                                      </template>
                                                                                    </a-select>
                                                                                  </a-col>
                                                                                  <a-col :span="13">
                                                                                    <a-input placeholder="08:00" v-model.trim="scheduleTime">
                                                                                    </a-input>
                                                                                  </a-col>
                                                                                </a-row>
                                                                              </a-form-item>
                                                                            </template>
                                                                            <template v-else>
                                                                              <template v-if="'interval'===scheduleMode">
                                                                                <a-form-item :label="$t('customReport.runtimeIntervalSeconds')">
                                                                                  <a-input-number style="width: 100%" :min="1" :max="31536000" v-model="eventDraft.intervalSeconds">
                                                                                  </a-input-number>
                                                                                </a-form-item>
                                                                              </template>
                                                                              <template v-else>
                                                                                <a-form-item :label="$t('customReport.runtimeCronExpression')">
                                                                                  <a-input :placeholder="$t('customReport.runtimeCronPlaceholder')" v-model.trim="eventDraft.cronExpression">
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
                                                                            <a-select show-search="" allow-clear="" option-filter-prop="children" :dropdown-match-select-width="false" :placeholder="$t('customReport.runtimeTimeZonePlaceholder')" v-model="eventDraft.timeZone">
                                                                              <template v-for="item in timeZoneOptions">
                                                                                <a-select-option :value="item.value" :key="item.value">
                                                                                  {{ item.label }}</a-select-option>
                                                                                </template>
                                                                              </a-select>
                                                                            </a-form-item>
                                                                          </a-col>
                                                                          <a-col :span="10">
                                                                            <a-form-item :label="$t('customReport.runtimePeriod')">
                                                                              <a-select :dropdown-match-select-width="false" v-model="eventPeriodOffset">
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
                                                                                <a-select mode="multiple" v-model="eventFormats">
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
                                                                                            <a-input :placeholder="$t('customReport.runtimeRecipientsPlaceholder')" v-model.trim="eventDraft.recipients">
                                                                                            </a-input>
                                                                                          </a-form-item>
                                                                                        </template>
                                                                                        <template v-if="'fill'===eventDraft.eventType">
                                                                                          <a-form-item :label="$t('customReport.runtimeFillOutputFile')" required="">
                                                                                            <a-input :placeholder="$t('customReport.runtimeFillOutputFileHint')" v-model.trim="fillTargetPath">
                                                                                            </a-input>
                                                                                          </a-form-item>
                                                                                        </template>
                                                                                        <a-form-item>
                                                                                          <template slot="label">
                                                                                            {{ $t('customReport.runtimeEventConfigJson') }}
                                                                                            <a-icon class="json-help-trigger" type="question-circle" :title="$t('customReport.runtimeViewDetail')" @click="(event) => { return openJsonHelp('event'); }">
                                                                                            </a-icon>
                                                                                          </template>
                                                                                          <a-textarea :rows="3" :placeholder="$t('customReport.runtimeEventConfigPlaceholder')" v-model.trim="eventDraft.config">
                                                                                          </a-textarea>
                                                                                        </a-form-item>
                                                                                        <a-checkbox v-model="eventDraft.enabled">
                                                                                          {{ $t('customReport.runtimeEnable') }}</a-checkbox>
                                                                                        </a-form>
                                                                                      </a-modal>
                                                                                      <a-modal :title="$t('event'===jsonHelpTarget?'customReport.runtimeJsonHelpTitleEvent':'customReport.runtimeJsonHelpTitleRun')" :footer="null" width="min(640px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="jsonHelpVisible">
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
                                                                                                                                                  <template v-for="item in runParameterDefinitions">
                                                                                                                                                    <div class="json-help-param" :key="item.name">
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

<script>import typeofValue from "@babel/runtime/helpers/esm/typeof";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as customReportApi from "@/api/services/customReportApi.js";
import * as chartRangeOptions from "@/utils/modules/chartRangeOptions.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "CustomReportRuntimePanel",
  data: function () {
    return {
      visible: false,
      activeTab: "events",
      templateUuid: "",
      templateName: "",
      events: [],
      runs: [],
      retention: {
        outputDays: 30,
        runDays: 90,
        fillDays: 90,
        archiveEnabled: false,
        archivePath: ""
      },
      eventsLoading: false,
      runsLoading: false,
      retentionSaving: false,
      eventVisible: false,
      eventSaving: false,
      editingEvent: false,
      executing: false,
      runFormat: "xlsx",
      runParametersText: "",
      runParameterVisible: false,
      runParameterDefinitions: [],
      runParameterValues: {},
      supportedFormats: ["xlsx", "csv", "json", "html", "pdf"],
      requestGeneration: 0,
      fillTargetPath: "",
      eventPeriodOffset: 0,
      eventTogglingUuid: "",
      jsonHelpVisible: false,
      jsonHelpTarget: "event",
      runsPagination: {
        current: 1,
        pageSize: 8,
        total: 0,
        showSizeChanger: true,
        pageSizeOptions: ["8", "16", "32"]
      },
      archiveDirs: [],
      archiveParent: "",
      archiveDirsLoading: false,
      scheduleMode: "daily",
      scheduleTime: "08:00",
      scheduleWeekdays: [1],
      scheduleMonthDay: 1,
      eventFormats: ["xlsx"],
      eventDraft: {
        uuid: "",
        templateUuid: "",
        name: "",
        eventType: "output",
        cronExpression: "0 0 8 * * *",
        intervalSeconds: 0,
        timeZone: "Asia/Shanghai",
        enabled: true,
        outputFormats: "[]",
        recipients: "",
        config: ""
      }
    };
  },
  beforeDestroy: function () {
    this.requestGeneration += 1;
  },
  computed: {
    weekdayOptions: function () {
      return [{
        value: 1,
        label: this.$t("customReport.runtimeMonday")
      }, {
        value: 2,
        label: this.$t("customReport.runtimeTuesday")
      }, {
        value: 3,
        label: this.$t("customReport.runtimeWednesday")
      }, {
        value: 4,
        label: this.$t("customReport.runtimeThursday")
      }, {
        value: 5,
        label: this.$t("customReport.runtimeFriday")
      }, {
        value: 6,
        label: this.$t("customReport.runtimeSaturday")
      }, {
        value: 7,
        label: this.$t("customReport.runtimeSunday")
      }];
    },
    eventColumns: function () {
      var componentInstance = this;
      return [{
        title: this.$t("customReport.runtimeEventName"),
        dataIndex: "name",
        key: "name",
        width: 180,
        ellipsis: true
      }, {
        title: this.$t("customReport.runtimeEventType"),
        dataIndex: "eventType",
        key: "eventType",
        width: 100,
        align: "center"
      }, {
        title: this.$t("customReport.runtimeSchedule"),
        key: "schedule",
        customRender: function (itemValue, currentValue) {
          return componentInstance.scheduleLabel(currentValue);
        },
        width: 120,
        align: "center"
      }, {
        title: this.$t("customReport.runtimeEnable"),
        dataIndex: "enabled",
        key: "enabled",
        scopedSlots: {
          customRender: "enabled"
        },
        width: 70,
        align: "center"
      }, {
        title: this.$t("customReport.operation"),
        key: "actions",
        scopedSlots: {
          customRender: "actions"
        },
        width: 130,
        align: "center"
      }];
    },
    runColumns: function () {
      return [{
        title: this.$t("customReport.runtimeStartTime"),
        dataIndex: "startedAt",
        key: "startedAt",
        width: 170,
        customRender: function (fieldValue) {
          return fieldValue ? new Date(fieldValue).toLocaleString() : "-";
        }
      }, {
        title: this.$t("customReport.runtimeStatus"),
        dataIndex: "status",
        key: "status",
        scopedSlots: {
          customRender: "status"
        },
        width: 80,
        align: "center"
      }, {
        title: this.$t("customReport.runtimeFormat"),
        dataIndex: "outputFormat",
        key: "outputFormat",
        width: 80,
        align: "center"
      }, {
        title: this.$t("customReport.runtimeRows"),
        dataIndex: "rows",
        key: "rows",
        width: 70,
        align: "center"
      }, {
        title: this.$t("customReport.runtimeDuration"),
        dataIndex: "durationMs",
        key: "durationMs",
        width: 90,
        align: "center",
        customRender: function (entryValue) {
          return "".concat(entryValue || 0, " ms");
        }
      }, {
        title: this.$t("customReport.runtimeOutput"),
        key: "output",
        scopedSlots: {
          customRender: "output"
        },
        width: 70,
        align: "center"
      }, {
        title: this.$t("customReport.runtimeError"),
        dataIndex: "error",
        key: "error",
        scopedSlots: {
          customRender: "error"
        },
        ellipsis: true
      }];
    },
    jsonHelpExampleText: function () {
      var componentInstance2 = this;
      if (!this.runParameterDefinitions.length) return null;
      var derivedList = this.runParameterDefinitions.map(function (item) {
        return "    ".concat(JSON.stringify(item.name), ": ").concat(JSON.stringify(componentInstance2.parameterExampleValue(item)));
      });
      return "event" === this.jsonHelpTarget ? "{\n  \"parameters\": {\n".concat(derivedList.join(",\n"), "\n  }\n}") : "{\n".concat(derivedList.join(",\n"), ",\n  \"periodOffset\": -1\n}");
    },
    timeZoneOptions: function () {
      return [{
        value: "Asia/Shanghai",
        label: this.$t("customReport.timezoneAsiaShanghai")
      }, {
        value: "Asia/Hong_Kong",
        label: this.$t("customReport.timezoneAsiaHongKong")
      }, {
        value: "Asia/Taipei",
        label: this.$t("customReport.timezoneAsiaTaipei")
      }, {
        value: "Asia/Singapore",
        label: this.$t("customReport.timezoneAsiaSingapore")
      }, {
        value: "Asia/Tokyo",
        label: this.$t("customReport.timezoneAsiaTokyo")
      }, {
        value: "Asia/Seoul",
        label: this.$t("customReport.timezoneAsiaSeoul")
      }, {
        value: "Asia/Bangkok",
        label: this.$t("customReport.timezoneAsiaBangkok")
      }, {
        value: "Asia/Dubai",
        label: this.$t("customReport.timezoneAsiaDubai")
      }, {
        value: "Asia/Kolkata",
        label: this.$t("customReport.timezoneAsiaKolkata")
      }, {
        value: "UTC",
        label: this.$t("customReport.timezoneUTC")
      }, {
        value: "Europe/London",
        label: this.$t("customReport.timezoneEuropeLondon")
      }, {
        value: "Europe/Paris",
        label: this.$t("customReport.timezoneEuropeParis")
      }, {
        value: "Europe/Berlin",
        label: this.$t("customReport.timezoneEuropeBerlin")
      }, {
        value: "Europe/Moscow",
        label: this.$t("customReport.timezoneEuropeMoscow")
      }, {
        value: "America/New_York",
        label: this.$t("customReport.timezoneAmericaNewYork")
      }, {
        value: "America/Chicago",
        label: this.$t("customReport.timezoneAmericaChicago")
      }, {
        value: "America/Denver",
        label: this.$t("customReport.timezoneAmericaDenver")
      }, {
        value: "America/Los_Angeles",
        label: this.$t("customReport.timezoneAmericaLosAngeles")
      }, {
        value: "America/Sao_Paulo",
        label: this.$t("customReport.timezoneAmericaSaoPaulo")
      }, {
        value: "Australia/Sydney",
        label: this.$t("customReport.timezoneAustraliaSydney")
      }];
    }
  },
  methods: {
    open: function (dataValue, optionValue) {
      var componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              if (dataValue) {
                prevValue.next = 2;
                break;
              }
              return prevValue.abrupt("return");
            case 2:
              return componentInstance3.requestGeneration += 1, componentInstance3.templateUuid = dataValue, componentInstance3.templateName = optionValue || "", componentInstance3.events = [], componentInstance3.runs = [], componentInstance3.runsPagination = extendsHelper(extendsHelper({}, componentInstance3.runsPagination), {}, {
                current: 1,
                total: 0
              }), componentInstance3.runParametersText = "", componentInstance3.runParameterVisible = false, componentInstance3.runParameterDefinitions = [], componentInstance3.runParameterValues = {}, componentInstance3.eventVisible = false, componentInstance3.visible = true, prevValue.next = 16, Promise.all([componentInstance3.loadEvents(), componentInstance3.loadRuns(), componentInstance3.loadRetention(), componentInstance3.loadRunParameters()]);
            case 16:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue);
      }))();
    },
    loadRunParameters: function () {
      var componentInstance4 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue, localValue2, localValue3, localValue4, localValue5, localValue6;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              return localValue = componentInstance4.requestGeneration, prevValue2.prev = 1, prevValue2.next = 4, customReportApi.customReportTemplate7(componentInstance4.templateUuid);
            case 4:
              if (localValue2 = prevValue2.sent, localValue === componentInstance4.requestGeneration) {
                prevValue2.next = 7;
                break;
              }
              return prevValue2.abrupt("return");
            case 7:
              if ((localValue3 = localValue2 && localValue2.data) && Number(localValue3.code) === 0 && localValue3.data) {
                prevValue2.next = 10;
                break;
              }
              return prevValue2.abrupt("return");
            case 10:
              localValue4 = "string" == typeof localValue3.data.schema ? JSON.parse(localValue3.data.schema) : localValue3.data.schema;
              localValue5 = Array.isArray(localValue4 && localValue4.parameters) ? localValue4.parameters.filter(function (item2) {
                return item2 && item2.name;
              }) : [];
              localValue6 = {};
              localValue5.forEach(function (item3) {
                var selectedValue = void 0 !== item3.defaultValue ? item3.defaultValue : void 0 !== item3.default ? item3.default : item3.value,
                  normalizedText = String(item3.type || "").toLowerCase();
                localValue6[item3.name] = "multiselect" === normalizedText ? Array.isArray(selectedValue) ? selectedValue : selectedValue ? String(selectedValue).split(",").map(function (item4) {
                  return item4.trim();
                }).filter(Boolean) : [] : "boolean" === normalizedText ? true === selectedValue || selectedValue === 1 || "true" === selectedValue || "1" === selectedValue : "number" === normalizedText && void 0 !== selectedValue && "" !== selectedValue ? Number(selectedValue) : void 0 !== selectedValue ? selectedValue : "";
              });
              componentInstance4.runParameterDefinitions = localValue5;
              componentInstance4.runParameterValues = localValue6;
              prevValue2.next = 21;
              break;
            case 18:
              prevValue2.prev = 18;
              prevValue2.t0 = prevValue2.catch(1);
              localValue === componentInstance4.requestGeneration && componentInstance4.$message.warning(componentInstance4.$t("customReport.runtimeParamsLoadFailed"));
            case 21:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2, null, [[1, 18]]);
      }))();
    },
    loadEvents: function () {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
        var localValue7, localValue8, localValue9;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              return localValue7 = componentInstance5.requestGeneration, componentInstance5.eventsLoading = true, prevValue3.prev = 2, prevValue3.next = 5, customReportApi.customReportEvents(componentInstance5.templateUuid);
            case 5:
              if (localValue8 = prevValue3.sent, localValue7 === componentInstance5.requestGeneration) {
                prevValue3.next = 8;
                break;
              }
              return prevValue3.abrupt("return");
            case 8:
              if ((localValue9 = localValue8 && localValue8.data) && Number(localValue9.code) === 0) {
                prevValue3.next = 11;
                break;
              }
              throw new Error(localValue9 && localValue9.error || componentInstance5.$t("customReport.runtimeEventsLoadFailed"));
            case 11:
              componentInstance5.events = Array.isArray(localValue9.list) ? localValue9.list : [];
              prevValue3.next = 17;
              break;
            case 14:
              prevValue3.prev = 14;
              prevValue3.t0 = prevValue3.catch(2);
              localValue7 === componentInstance5.requestGeneration && componentInstance5.$message.error(prevValue3.t0.message || componentInstance5.$t("customReport.runtimeEventsLoadFailed"));
            case 17:
              return prevValue3.prev = 17, localValue7 === componentInstance5.requestGeneration && (componentInstance5.eventsLoading = false), prevValue3.finish(17);
            case 20:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue3, null, [[2, 14, 17, 20]]);
      }))();
    },
    loadRuns: function () {
      var componentInstance6 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
        var localValue10, localValue11, localValue12;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              return localValue10 = componentInstance6.requestGeneration, componentInstance6.runsLoading = true, prevValue4.prev = 2, prevValue4.next = 5, customReportApi.customReportRuns(componentInstance6.templateUuid, componentInstance6.runsPagination.current, componentInstance6.runsPagination.pageSize);
            case 5:
              if (localValue11 = prevValue4.sent, localValue10 === componentInstance6.requestGeneration) {
                prevValue4.next = 8;
                break;
              }
              return prevValue4.abrupt("return");
            case 8:
              if ((localValue12 = localValue11 && localValue11.data) && Number(localValue12.code) === 0) {
                prevValue4.next = 11;
                break;
              }
              throw new Error(localValue12 && localValue12.error || componentInstance6.$t("customReport.runtimeRunsLoadFailed"));
            case 11:
              componentInstance6.runs = Array.isArray(localValue12.list) ? localValue12.list : [];
              componentInstance6.runsPagination = extendsHelper(extendsHelper({}, componentInstance6.runsPagination), {}, {
                current: Number(localValue12.page) || componentInstance6.runsPagination.current,
                pageSize: Number(localValue12.pageSize) || componentInstance6.runsPagination.pageSize,
                total: Number(localValue12.total) || 0
              });
              prevValue4.next = 18;
              break;
            case 15:
              prevValue4.prev = 15;
              prevValue4.t0 = prevValue4.catch(2);
              localValue10 === componentInstance6.requestGeneration && componentInstance6.$message.error(prevValue4.t0.message || componentInstance6.$t("customReport.runtimeRunsLoadFailed"));
            case 18:
              return prevValue4.prev = 18, localValue10 === componentInstance6.requestGeneration && (componentInstance6.runsLoading = false), prevValue4.finish(18);
            case 21:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue4, null, [[2, 15, 18, 21]]);
      }))();
    },
    loadRetention: function () {
      var componentInstance7 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5() {
        var localValue13, localValue14;
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              return prevValue5.prev = 0, prevValue5.next = 3, customReportApi.customReportRetention();
            case 3:
              localValue13 = prevValue5.sent;
              (localValue14 = localValue13 && localValue13.data) && Number(localValue14.code) === 0 && localValue14.data && (componentInstance7.retention = extendsHelper(extendsHelper({}, componentInstance7.retention), localValue14.data));
              prevValue5.next = 11;
              break;
            case 8:
              prevValue5.prev = 8;
              prevValue5.t0 = prevValue5.catch(0);
              componentInstance7.$message.error(prevValue5.t0.message || componentInstance7.$t("customReport.runtimeRetentionLoadFailed"));
            case 11:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue5, null, [[0, 8]]);
      }))();
    },
    loadArchiveDirs: function (inputValue) {
      var componentInstance8 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6() {
        var localValue15, localValue16, localValue17;
        return regeneratorRuntime.a().wrap(function (prevValue6) {
          for (;;) switch (prevValue6.prev = prevValue6.next) {
            case 0:
              return componentInstance8.archiveDirsLoading = true, prevValue6.prev = 1, prevValue6.next = 4, customReportApi.customReportArchiveDirs(inputValue || "");
            case 4:
              if (localValue15 = prevValue6.sent, (localValue16 = localValue15 && localValue15.data) && Number(localValue16.code) === 0) {
                prevValue6.next = 8;
                break;
              }
              throw new Error(localValue16 && localValue16.error ? localValue16.error : componentInstance8.$t("customReport.runtimeDirLoadFailed"));
            case 8:
              localValue17 = localValue16.data || {};
              componentInstance8.archiveDirs = Array.isArray(localValue17.dirs) ? localValue17.dirs : [];
              componentInstance8.archiveParent = localValue17.parent || "";
              prevValue6.next = 17;
              break;
            case 13:
              prevValue6.prev = 13;
              prevValue6.t0 = prevValue6.catch(1);
              componentInstance8.archiveDirs = [];
              componentInstance8.archiveParent = "";
            case 17:
              return prevValue6.prev = 17, componentInstance8.archiveDirsLoading = false, prevValue6.finish(17);
            case 20:
            case "end":
              return prevValue6.stop();
          }
        }, resolveValue6, null, [[1, 13, 17, 20]]);
      }))();
    },
    changeArchivePath: function (resultValue) {
      var componentInstance9 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7() {
        var localValue18;
        return regeneratorRuntime.a().wrap(function (prevValue7) {
          for (;;) switch (prevValue7.prev = prevValue7.next) {
            case 0:
              if (void 0 !== resultValue && "" !== resultValue) {
                prevValue7.next = 5;
                break;
              }
              return componentInstance9.retention.archivePath = "", prevValue7.next = 4, componentInstance9.loadArchiveDirs("");
            case 4:
            case 10:
              return prevValue7.abrupt("return");
            case 5:
              if ("__parent__" !== resultValue) {
                prevValue7.next = 11;
                break;
              }
              return localValue18 = componentInstance9.archiveParent, componentInstance9.retention.archivePath = "static/customReport" === localValue18 ? "" : localValue18, prevValue7.next = 10, componentInstance9.loadArchiveDirs(localValue18);
            case 11:
              return componentInstance9.retention.archivePath = resultValue, prevValue7.next = 14, componentInstance9.loadArchiveDirs(resultValue);
            case 14:
            case "end":
              return prevValue7.stop();
          }
        }, resolveValue7);
      }))();
    },
    changeRunsPage: function (pagination) {
      this.runsPagination = extendsHelper(extendsHelper({}, this.runsPagination), {}, {
        current: pagination.current,
        pageSize: pagination.pageSize
      });
      this.loadRuns();
    },
    openEvent: function () {
      this.editingEvent = false;
      this.eventFormats = ["xlsx"];
      this.fillTargetPath = "";
      this.eventPeriodOffset = 0;
      this.eventDraft = {
        uuid: "",
        templateUuid: this.templateUuid,
        name: "",
        eventType: "output",
        cronExpression: "0 0 8 * * *",
        intervalSeconds: 0,
        timeZone: "Asia/Shanghai",
        enabled: true,
        outputFormats: "[]",
        recipients: "",
        config: ""
      };
      this.scheduleMode = "daily";
      this.scheduleTime = "08:00";
      this.scheduleWeekdays = [1];
      this.scheduleMonthDay = 1;
      this.eventVisible = true;
    },
    editEvent: function (timeZoneValue) {
      var componentInstance10 = this;
      this.editingEvent = true;
      this.eventDraft = extendsHelper(extendsHelper({}, timeZoneValue), {}, {
        timeZone: timeZoneValue.timeZone || "Asia/Shanghai",
        templateUuid: this.templateUuid
      });
      try {
        var parsedData = JSON.parse(timeZoneValue.outputFormats || "[]");
        this.eventFormats = Array.isArray(parsedData) ? parsedData.filter(function (item5) {
          return componentInstance10.supportedFormats.includes(item5);
        }) : ["xlsx"];
      } catch (localValue19) {
        this.eventFormats = ["xlsx"];
      }
      try {
        var selectedValue2 = JSON.parse(timeZoneValue.config || "{}") || {};
        this.fillTargetPath = selectedValue2.fill && selectedValue2.fill.targetPath || selectedValue2.target && selectedValue2.target.path || selectedValue2.fillTargetPath || selectedValue2.targetPath || "";
        this.eventPeriodOffset = Number((selectedValue2.parameters || selectedValue2).periodOffset) || 0;
      } catch (localValue20) {
        this.fillTargetPath = "";
        this.eventPeriodOffset = 0;
      }
      this.parseSchedule(timeZoneValue);
      this.eventVisible = true;
    },
    parseSchedule: function () {
      var selectedValue3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        selectedValue4 = Number(selectedValue3.intervalSeconds) || 0,
        derivedList2 = String(selectedValue3.cronExpression || "").trim().split(/\s+/);
      if (!selectedValue3.cronExpression && selectedValue4 > 0) this.scheduleMode = "interval";else {
        if (derivedList2.length === 6 && "0" === derivedList2[0] && "*" === derivedList2[3] && "*" === derivedList2[4]) {
          var derivedList3 = "".concat(String(derivedList2[1]).padStart(2, "0"), ":").concat(String(derivedList2[2]).padStart(2, "0")),
            sUNRecord = {
              SUN: 7,
              MON: 1,
              TUE: 2,
              WED: 3,
              THU: 4,
              FRI: 5,
              SAT: 6
            };
          if ("*" === derivedList2[5] && /^\d+$/.test(derivedList2[1]) && /^\d+$/.test(derivedList2[2])) return this.scheduleMode = "daily", void (this.scheduleTime = derivedList3);
          if ("*" !== derivedList2[5]) {
            var derivedList4 = derivedList2[5].split(",").map(function (item6) {
              return /^\d+$/.test(item6) ? Number(item6) === 0 ? 7 : Number(item6) : sUNRecord[String(item6).toUpperCase()];
            }).filter(function (item7) {
              return item7 >= 1 && item7 <= 7;
            });
            if (derivedList4.length) return this.scheduleMode = "weekly", this.scheduleWeekdays = toConsumableArray(new Set(derivedList4)).sort(function (leftItem, leftItem2) {
              return leftItem - leftItem2;
            }), void (this.scheduleTime = derivedList3);
          }
        }
        if (derivedList2.length === 6 && "0" === derivedList2[0] && "*" === derivedList2[5] && "*" === derivedList2[4] && /^\d+$/.test(derivedList2[3]) && /^\d+$/.test(derivedList2[1]) && /^\d+$/.test(derivedList2[2])) return this.scheduleMode = "monthly", this.scheduleMonthDay = Math.min(Math.max(Number(derivedList2[3]), 1), 31), void (this.scheduleTime = "".concat(String(derivedList2[1]).padStart(2, "0"), ":").concat(String(derivedList2[2]).padStart(2, "0")));
        this.scheduleMode = "advanced";
      }
    },
    scheduleLabel: function () {
      var selectedValue5 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (!selectedValue5.cronExpression && Number(selectedValue5.intervalSeconds) > 0) return this.$t("customReport.runtimeScheduleLabelInterval", {
        seconds: selectedValue5.intervalSeconds
      });
      var derivedList5 = String(selectedValue5.cronExpression || "").trim().split(/\s+/);
      if (derivedList5.length === 6 && "0" === derivedList5[0] && "*" === derivedList5[3] && "*" === derivedList5[4] && /^\d+$/.test(derivedList5[1]) && /^\d+$/.test(derivedList5[2])) {
        var derivedList6 = "".concat(String(derivedList5[1]).padStart(2, "0"), ":").concat(String(derivedList5[2]).padStart(2, "0"));
        if ("*" === derivedList5[5]) return this.$t("customReport.runtimeScheduleLabelDaily", {
          time: derivedList6
        });
        var resultRecord = {
            1: this.$t("customReport.monday"),
            2: this.$t("customReport.tuesday"),
            3: this.$t("customReport.wednesday"),
            4: this.$t("customReport.thursday"),
            5: this.$t("customReport.friday"),
            6: this.$t("customReport.saturday"),
            0: this.$t("customReport.sunday")
          },
          derivedList7 = derivedList5[5].split(",").map(function (item8) {
            return /^\d+$/.test(item8) ? resultRecord[Number(item8) === 0 ? 0 : Number(item8)] : void 0;
          }).filter(Boolean);
        if (derivedList7.length) return this.$t("customReport.runtimeScheduleLabelWeekly", {
          days: derivedList7.join("、"),
          time: derivedList6
        });
      }
      return derivedList5.length === 6 && "0" === derivedList5[0] && "*" === derivedList5[5] && "*" === derivedList5[4] && /^\d+$/.test(derivedList5[3]) && /^\d+$/.test(derivedList5[1]) && /^\d+$/.test(derivedList5[2]) ? this.$t("customReport.runtimeScheduleLabelMonthly", {
        day: Number(derivedList5[3]),
        time: "".concat(String(derivedList5[1]).padStart(2, "0"), ":").concat(String(derivedList5[2]).padStart(2, "0"))
      }) : selectedValue5.cronExpression || this.$t("customReport.runtimeScheduleLabelNone");
    },
    buildSchedule: function () {
      if ("interval" === this.scheduleMode) return Number(this.eventDraft.intervalSeconds) >= 1 ? (this.eventDraft.cronExpression = "", this.eventDraft.intervalSeconds = Math.floor(Number(this.eventDraft.intervalSeconds)), true) : (this.$message.warning(this.$t("customReport.runtimeIntervalInvalid")), false);
      if (this.eventDraft.intervalSeconds = 0, "advanced" === this.scheduleMode) return !!this.eventDraft.cronExpression || (this.$message.warning(this.$t("customReport.runtimeCronInvalid")), false);
      var execValue = /^(\d{1,2}):(\d{1,2})$/.exec(String(this.scheduleTime || ""));
      if (!execValue || Number(execValue[1]) > 23 || Number(execValue[2]) > 59) return this.$message.warning(this.$t("customReport.runtimeTimeInvalid")), false;
      var padStartValue = String(Number(execValue[2])).padStart(2, "0"),
        padStartValue2 = String(Number(execValue[1])).padStart(2, "0");
      if ("daily" === this.scheduleMode) return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValue2, " * * *"), true;
      if ("weekly" === this.scheduleMode) {
        if (!this.scheduleWeekdays.length) return this.$message.warning(this.$t("customReport.runtimeWeekdayRequired")), false;
        var joinedText = toConsumableArray(new Set(this.scheduleWeekdays)).sort(function (leftItem3, leftItem4) {
          return leftItem3 - leftItem4;
        }).map(function (item9) {
          return item9 === 7 ? 0 : item9;
        }).join(",");
        return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValue2, " * * ").concat(joinedText), true;
      }
      if ("monthly" === this.scheduleMode) {
        var minValue = Math.min(Math.max(Number(this.scheduleMonthDay) || 1, 1), 31);
        return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValue2, " ").concat(minValue, " * *"), true;
      }
      return true;
    },
    saveEvent: function () {
      var componentInstance11 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8() {
        var localValue21, localValue22, localValue23, localValue24;
        return regeneratorRuntime.a().wrap(function (prevValue8) {
          for (;;) switch (prevValue8.prev = prevValue8.next) {
            case 0:
              if (!componentInstance11.eventSaving) {
                prevValue8.next = 2;
                break;
              }
              return prevValue8.abrupt("return");
            case 2:
              if (componentInstance11.eventDraft.name) {
                prevValue8.next = 5;
                break;
              }
              return componentInstance11.$message.warning(componentInstance11.$t("customReport.runtimeEventNameRequired")), prevValue8.abrupt("return");
            case 5:
              if (componentInstance11.buildSchedule()) {
                prevValue8.next = 7;
                break;
              }
              return prevValue8.abrupt("return");
            case 7:
              if (componentInstance11.eventFormats.length) {
                prevValue8.next = 10;
                break;
              }
              return componentInstance11.$message.warning(componentInstance11.$t("customReport.runtimeOutputFormatRequired")), prevValue8.abrupt("return");
            case 10:
              if ("fill" !== componentInstance11.eventDraft.eventType || componentInstance11.fillTargetPath && !/^(?:[a-z]:|[\\/])|(?:^|[\\/])\.\.(?:[\\/]|$)/i.test(componentInstance11.fillTargetPath)) {
                prevValue8.next = 13;
                break;
              }
              return componentInstance11.$message.warning(componentInstance11.$t("customReport.runtimeFillPathInvalid")), prevValue8.abrupt("return");
            case 13:
              if (!("fill" === componentInstance11.eventDraft.eventType && componentInstance11.eventFormats.length > 1)) {
                prevValue8.next = 16;
                break;
              }
              return componentInstance11.$message.warning(componentInstance11.$t("customReport.runtimeFillMultiFormat")), prevValue8.abrupt("return");
            case 16:
              if (prevValue8.prev = 16, (localValue21 = componentInstance11.eventDraft.config ? JSON.parse(componentInstance11.eventDraft.config) : {}) && "object" === typeofValue(localValue21) && !Array.isArray(localValue21)) {
                prevValue8.next = 20;
                break;
              }
              throw new Error();
            case 20:
              if (void 0 === localValue21.parameters || localValue21.parameters && "object" === typeofValue(localValue21.parameters) && !Array.isArray(localValue21.parameters)) {
                prevValue8.next = 22;
                break;
              }
              throw new Error();
            case 22:
              prevValue8.next = 28;
              break;
            case 24:
              return prevValue8.prev = 24, prevValue8.t0 = prevValue8.catch(16), componentInstance11.$message.warning(componentInstance11.$t("customReport.runtimeParamInvalid")), prevValue8.abrupt("return");
            case 28:
              if (localValue21.parameters ? localValue21.parameters = extendsHelper(extendsHelper({}, localValue21.parameters), {}, {
                periodOffset: componentInstance11.eventPeriodOffset
              }) : localValue21.periodOffset = componentInstance11.eventPeriodOffset, "fill" === componentInstance11.eventDraft.eventType && (localValue21.fill = extendsHelper(extendsHelper({}, localValue21.fill || {}), {}, {
                targetPath: componentInstance11.fillTargetPath
              })), componentInstance11.eventSaving = true, prevValue8.prev = 31, localValue22 = extendsHelper(extendsHelper({}, componentInstance11.eventDraft), {}, {
                config: JSON.stringify(localValue21),
                templateUuid: componentInstance11.templateUuid,
                intervalSeconds: Number(componentInstance11.eventDraft.intervalSeconds) || 0,
                outputFormats: JSON.stringify(componentInstance11.eventFormats)
              }), !componentInstance11.editingEvent) {
                prevValue8.next = 39;
                break;
              }
              return prevValue8.next = 36, customReportApi.customReportEvent2(componentInstance11.eventDraft.uuid, localValue22);
            case 36:
              prevValue8.t1 = prevValue8.sent;
              prevValue8.next = 42;
              break;
            case 39:
              return prevValue8.next = 41, customReportApi.customReportEvent(localValue22);
            case 41:
              prevValue8.t1 = prevValue8.sent;
            case 42:
              if (localValue23 = prevValue8.t1, (localValue24 = localValue23 && localValue23.data) && Number(localValue24.code) === 0) {
                prevValue8.next = 46;
                break;
              }
              throw new Error(localValue24 && localValue24.error || componentInstance11.$t("customReport.runtimeEventSaveFailed"));
            case 46:
              return componentInstance11.eventVisible = false, prevValue8.next = 49, componentInstance11.loadEvents();
            case 49:
              componentInstance11.$emit("changed");
              prevValue8.next = 55;
              break;
            case 52:
              prevValue8.prev = 52;
              prevValue8.t2 = prevValue8.catch(31);
              componentInstance11.$message.error(prevValue8.t2.message || componentInstance11.$t("customReport.runtimeEventSaveFailed"));
            case 55:
              return prevValue8.prev = 55, componentInstance11.eventSaving = false, prevValue8.finish(55);
            case 58:
            case "end":
              return prevValue8.stop();
          }
        }, resolveValue8, null, [[16, 24], [31, 52, 55, 58]]);
      }))();
    },
    toggleEvent: function (record) {
      var componentInstance12 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9() {
        var localValue25, localValue26, localValue27;
        return regeneratorRuntime.a().wrap(function (prevValue9) {
          for (;;) switch (prevValue9.prev = prevValue9.next) {
            case 0:
              if (record && !componentInstance12.eventTogglingUuid) {
                prevValue9.next = 2;
                break;
              }
              return prevValue9.abrupt("return");
            case 2:
              return componentInstance12.eventTogglingUuid = record.uuid, prevValue9.prev = 3, localValue25 = extendsHelper(extendsHelper({}, record), {}, {
                enabled: !record.enabled,
                templateUuid: componentInstance12.templateUuid
              }), prevValue9.next = 7, customReportApi.customReportEvent2(record.uuid, localValue25);
            case 7:
              if (localValue26 = prevValue9.sent, (localValue27 = localValue26 && localValue26.data) && Number(localValue27.code) === 0) {
                prevValue9.next = 11;
                break;
              }
              throw new Error(localValue27 && localValue27.error || componentInstance12.$t("customReport.runtimeToggleFailed"));
            case 11:
              return prevValue9.next = 13, componentInstance12.loadEvents();
            case 13:
              componentInstance12.$emit("changed");
              componentInstance12.$message.success(localValue25.enabled ? componentInstance12.$t("customReport.runtimeEventEnabled") : componentInstance12.$t("customReport.runtimeEventDisabled"));
              prevValue9.next = 20;
              break;
            case 17:
              prevValue9.prev = 17;
              prevValue9.t0 = prevValue9.catch(3);
              componentInstance12.$message.error(prevValue9.t0.message || componentInstance12.$t("customReport.runtimeToggleFailed"));
            case 20:
              return prevValue9.prev = 20, componentInstance12.eventTogglingUuid = "", prevValue9.finish(20);
            case 23:
            case "end":
              return prevValue9.stop();
          }
        }, resolveValue9, null, [[3, 17, 20, 23]]);
      }))();
    },
    removeEvent: function (recordData) {
      var componentInstance13 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10() {
        var localValue28, localValue29;
        return regeneratorRuntime.a().wrap(function (prevValue10) {
          for (;;) switch (prevValue10.prev = prevValue10.next) {
            case 0:
              return prevValue10.prev = 0, prevValue10.next = 3, customReportApi.customReportEventDelete(recordData.uuid);
            case 3:
              if (localValue28 = prevValue10.sent, (localValue29 = localValue28 && localValue28.data) && Number(localValue29.code) === 0) {
                prevValue10.next = 7;
                break;
              }
              throw new Error(localValue29 && localValue29.error ? localValue29.error : componentInstance13.$t("customReport.runtimeEventDeleteFailed"));
            case 7:
              return prevValue10.next = 9, componentInstance13.loadEvents();
            case 9:
              componentInstance13.$emit("changed");
              prevValue10.next = 15;
              break;
            case 12:
              prevValue10.prev = 12;
              prevValue10.t0 = prevValue10.catch(0);
              componentInstance13.$message.error(prevValue10.t0.message || componentInstance13.$t("customReport.runtimeEventDeleteFailed"));
            case 15:
            case "end":
              return prevValue10.stop();
          }
        }, resolveValue10, null, [[0, 12]]);
      }))();
    },
    retry: function (recordItem) {
      var componentInstance14 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11() {
        var localValue30, localValue31;
        return regeneratorRuntime.a().wrap(function (prevValue11) {
          for (;;) switch (prevValue11.prev = prevValue11.next) {
            case 0:
              return prevValue11.prev = 0, prevValue11.next = 3, customReportApi.customReportRuns2(recordItem.uuid);
            case 3:
              if (localValue30 = prevValue11.sent, (localValue31 = localValue30 && localValue30.data) && Number(localValue31.code) === 0) {
                prevValue11.next = 7;
                break;
              }
              throw new Error(localValue31 && localValue31.error ? localValue31.error : componentInstance14.$t("customReport.runtimeRunRetryFailed"));
            case 7:
              return prevValue11.next = 9, componentInstance14.loadRuns();
            case 9:
              prevValue11.next = 14;
              break;
            case 11:
              prevValue11.prev = 11;
              prevValue11.t0 = prevValue11.catch(0);
              componentInstance14.$message.error(prevValue11.t0.message || componentInstance14.$t("customReport.runtimeRunRetryFailed"));
            case 14:
            case "end":
              return prevValue11.stop();
          }
        }, resolveValue11, null, [[0, 11]]);
      }))();
    },
    download: function (recordInfo) {
      var componentInstance15 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue12() {
        var localValue32, localValue33, localValue34, localValue35, localValue36, localValue37;
        return regeneratorRuntime.a().wrap(function (prevValue12) {
          for (;;) switch (prevValue12.prev = prevValue12.next) {
            case 0:
              return prevValue12.prev = 0, prevValue12.next = 3, customReportApi.customReportRun(recordInfo.uuid);
            case 3:
              localValue32 = prevValue12.sent;
              localValue33 = localValue32.data instanceof Blob ? localValue32.data : new Blob([localValue32.data]);
              localValue34 = window.URL.createObjectURL(localValue33);
              (localValue35 = document.createElement("a")).href = localValue34;
              localValue36 = componentInstance15.templateName || componentInstance15.templateUuid;
              localValue37 = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
              localValue35.download = "".concat(localValue36, "_").concat(localValue37, ".").concat(recordInfo.outputFormat || "xlsx");
              document.body.appendChild(localValue35);
              localValue35.click();
              document.body.removeChild(localValue35);
              window.setTimeout(function () {
                return window.URL.revokeObjectURL(localValue34);
              }, 0);
              prevValue12.next = 20;
              break;
            case 17:
              prevValue12.prev = 17;
              prevValue12.t0 = prevValue12.catch(0);
              componentInstance15.$message.error(componentInstance15.$t("customReport.runtimeRunDownloadFailed"));
            case 20:
            case "end":
              return prevValue12.stop();
          }
        }, resolveValue12, null, [[0, 17]]);
      }))();
    },
    execute: function () {
      var componentInstance16 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue13() {
        var localValue38, localValue39, localValue40, localValue41;
        return regeneratorRuntime.a().wrap(function (prevValue13) {
          for (;;) switch (prevValue13.prev = prevValue13.next) {
            case 0:
              if (!componentInstance16.executing) {
                prevValue13.next = 2;
                break;
              }
              return prevValue13.abrupt("return");
            case 2:
              if (localValue38 = {}, !componentInstance16.runParametersText) {
                prevValue13.next = 14;
                break;
              }
              if (prevValue13.prev = 4, (localValue38 = JSON.parse(componentInstance16.runParametersText)) && "object" === typeofValue(localValue38) && !Array.isArray(localValue38)) {
                prevValue13.next = 8;
                break;
              }
              throw new Error();
            case 8:
              prevValue13.next = 14;
              break;
            case 10:
              return prevValue13.prev = 10, prevValue13.t0 = prevValue13.catch(4), componentInstance16.$message.warning(componentInstance16.$t("customReport.runtimeParamInvalid")), prevValue13.abrupt("return");
            case 14:
              prevValue13.prev = 14;
              localValue39 = chartRangeOptions.createChartRangeSelection({}, componentInstance16.runParameterDefinitions, extendsHelper(extendsHelper({}, componentInstance16.runParameterValues), localValue38));
              prevValue13.next = 23;
              break;
            case 18:
              return prevValue13.prev = 18, prevValue13.t1 = prevValue13.catch(14), componentInstance16.$message.warning(prevValue13.t1.message || componentInstance16.$t("customReport.runtimeParamLoading")), componentInstance16.runParameterVisible = true, prevValue13.abrupt("return");
            case 23:
              return componentInstance16.executing = true, prevValue13.prev = 24, prevValue13.next = 27, customReportApi.customReportTemplate8(componentInstance16.templateUuid, {
                format: componentInstance16.runFormat,
                parameters: localValue39
              });
            case 27:
              if (localValue40 = prevValue13.sent, (localValue41 = localValue40 && localValue40.data) && Number(localValue41.code) === 0) {
                prevValue13.next = 31;
                break;
              }
              throw new Error(componentInstance16.friendlyError(localValue41 && localValue41.error, componentInstance16.$t("customReport.runtimeRunFailed")));
            case 31:
              componentInstance16.$message.success(componentInstance16.$t("customReport.runtimeRunGenerateSuccess"));
              prevValue13.next = 37;
              break;
            case 34:
              prevValue13.prev = 34;
              prevValue13.t2 = prevValue13.catch(24);
              componentInstance16.$message.error(componentInstance16.friendlyError(prevValue13.t2, componentInstance16.$t("customReport.runtimeRunGenerateFailed")));
            case 37:
              return prevValue13.prev = 37, componentInstance16.executing = false, componentInstance16.runsPagination.current = 1, prevValue13.next = 42, componentInstance16.loadRuns();
            case 42:
              return prevValue13.finish(37);
            case 43:
            case "end":
              return prevValue13.stop();
          }
        }, resolveValue13, null, [[4, 10], [14, 18], [24, 34, 37, 43]]);
      }))();
    },
    saveRetention: function () {
      var componentInstance17 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue14() {
        var localValue42, localValue43, localValue44;
        return regeneratorRuntime.a().wrap(function (prevValue14) {
          for (;;) switch (prevValue14.prev = prevValue14.next) {
            case 0:
              return componentInstance17.retentionSaving = true, prevValue14.prev = 1, localValue42 = extendsHelper(extendsHelper({}, componentInstance17.retention), {}, {
                archivePath: ""
              }), prevValue14.next = 5, customReportApi.customReportRetention2(localValue42);
            case 5:
              if (localValue43 = prevValue14.sent, (localValue44 = localValue43 && localValue43.data) && Number(localValue44.code) === 0) {
                prevValue14.next = 9;
                break;
              }
              throw new Error(localValue44 && localValue44.error ? localValue44.error : componentInstance17.$t("customReport.runtimeRetentionSaveFailed"));
            case 9:
              componentInstance17.$message.success(componentInstance17.$t("customReport.runtimeRetentionSaveSuccess"));
              prevValue14.next = 15;
              break;
            case 12:
              prevValue14.prev = 12;
              prevValue14.t0 = prevValue14.catch(1);
              componentInstance17.$message.error(prevValue14.t0.message || componentInstance17.$t("customReport.runtimeRetentionSaveFailed"));
            case 15:
              return prevValue14.prev = 15, componentInstance17.retentionSaving = false, prevValue14.finish(15);
            case 18:
            case "end":
              return prevValue14.stop();
          }
        }, resolveValue14, null, [[1, 12, 15, 18]]);
      }))();
    },
    runColor: function (cellValue) {
      return "success" === cellValue ? "green" : "running" === cellValue ? "blue" : "red";
    },
    runText: function (rowValue) {
      return "success" === rowValue ? this.$t("customReport.runtimeRunStatusSuccess") : "running" === rowValue ? this.$t("customReport.runtimeRunStatusRunning") : this.$t("customReport.runtimeRunStatusFailed");
    },
    friendlyError: function (messageValue, payloadValue) {
      var selectedValue6 = messageValue && messageValue.message || messageValue || "";
      if (/published version/i.test(selectedValue6)) return this.$t("customReport.runtimeRunNotPublished");
      var matchValue = selectedValue6.match(/more than the configured (\d+) detail rows/i);
      return matchValue ? this.$t("customReport.runtimeRunLimitExceeded", {
        limit: matchValue[1]
      }) : selectedValue6 || payloadValue;
    },
    openJsonHelp: function (valueA) {
      this.jsonHelpTarget = valueA;
      this.jsonHelpVisible = true;
    },
    parameterTypeText: function (valueB) {
      var normalizedText2 = String(valueB || "text").toLowerCase();
      return {
        text: this.$t("customReport.parameterTypeText"),
        number: this.$t("customReport.parameterTypeNumber"),
        boolean: this.$t("customReport.parameterTypeBoolean"),
        date: this.$t("customReport.parameterTypeDate"),
        datetime: this.$t("customReport.parameterTypeDatetime"),
        select: this.$t("customReport.parameterTypeSelect"),
        multiselect: this.$t("customReport.parameterTypeMultiselect")
      }[normalizedText2] || this.$t("customReport.parameterTypeText");
    },
    parameterOptionsText: function (optionsValue) {
      return optionsValue.options.map(function (item10) {
        return item10 && "object" === typeofValue(item10) ? String(void 0 !== item10.label ? item10.label : item10.value) : String(item10);
      }).join("、");
    },
    parameterDefault: function (defaultValueValue) {
      return void 0 !== defaultValueValue.defaultValue ? defaultValueValue.defaultValue : defaultValueValue.default;
    },
    parameterExampleValue: function (recordEntry) {
      var normalizedText3 = String(recordEntry.type || "text").toLowerCase(),
        selectedValue7 = Array.isArray(recordEntry.options) && recordEntry.options.length ? recordEntry.options[0] && "object" === typeofValue(recordEntry.options[0]) ? recordEntry.options[0].value : recordEntry.options[0] : void 0,
        parameterDefaultValue = this.parameterDefault(recordEntry);
      return "number" === normalizedText3 ? "number" == typeof parameterDefaultValue ? parameterDefaultValue : 100 : "boolean" === normalizedText3 ? "boolean" != typeof parameterDefaultValue || parameterDefaultValue : "date" === normalizedText3 ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23" : "datetime" === normalizedText3 ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23 08:00:00" : "multiselect" === normalizedText3 ? [void 0 !== selectedValue7 ? selectedValue7 : this.$t("customReport.parameterValueOptionOne")] : "select" === normalizedText3 ? void 0 !== selectedValue7 ? selectedValue7 : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : this.$t("customReport.parameterValueOptionOne") : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : this.$t("customReport.parameterValueExample");
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-195292e5.css */
.source-manager-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-height: 32px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
  color: #68737d;
  font-size: 12px;
}
.source-form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 16px;
}
.source-form-grid-3 {
  grid-template-columns: 1fr 0.65fr 1fr;
}
.source-form .ant-form-item {
  margin-bottom: 12px;
}
.source-form .ant-checkbox-wrapper {
  margin-top: 2px;
  color: #5b6a73;
  font-size: 12px;
}
.source-form-footer {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-height: 40px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid #e9eef1;
}
.source-form-footer > span {
  font-size: 12px;
}
.test-success {
  color: #2f855a;
}
.test-error {
  color: #c53030;
}
@media (max-width: 640px) {
  .source-manager-toolbar {
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }
  .source-form-grid-3,
  .source-form-grid {
    grid-template-columns: 1fr;
    gap: 0;
  }
}
.panel-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-height: 32px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
  color: #748089;
  font-size: 12px;
}
.runtime-mail-hint {
  margin-bottom: 10px;
}
.runtime-mail-hint .ant-alert-message {
  font-size: 12px;
}
.panel-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
}
.panel-actions .ant-input {
  max-width: 100%;
}
.run-parameter-form {
  max-height: min(60vh, 540px);
  overflow-y: auto;
}
.run-parameter-form .ant-form-item {
  margin-bottom: 12px;
}
.retention-form {
  padding-top: 6px;
}
.retention-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}
.retention-row:last-child {
  margin-bottom: 0;
}
.retention-row .ant-checkbox-wrapper {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  margin: 0;
  color: #5b6a73;
  font-size: 12px;
}
.retention-row .ant-btn {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
}
.retention-field {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  -webkit-box-flex: 1;
  -ms-flex: 1 1 0px;
  flex: 1 1 0;
  min-width: 0;
}
.retention-label {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 6em;
  flex: 0 0 6em;
  color: rgba(0, 0, 0, 0.85);
  font-size: 14px;
  white-space: nowrap;
}
.retention-day-input {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  min-width: 0;
}
.retention-unit {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  color: #5b6a73;
  font-size: 12px;
}
.retention-archive-input {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  min-width: 0;
}
.run-error {
  display: block;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #cf1322;
  vertical-align: middle;
}
@media (max-width: 640px) {
  .retention-row {
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    gap: 8px;
  }
  .retention-field {
    width: 100%;
  }
}
</style>
