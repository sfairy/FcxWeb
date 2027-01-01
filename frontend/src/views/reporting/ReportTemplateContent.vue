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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as reportscheduleMod from "@/features/reporting/runtime/ReportSchedule";
import * as reportruntimeserviceMod from "@/features/reporting/runtime/ReportRuntimeService";
export default defineLooseComponent({
  name: "CustomReportRuntimePanel",
  data: function(this: any) {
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
  beforeDestroy: function(this: any) {
    this.requestGeneration += 1;
  },
  computed: {
    weekdayOptions: function(this: any) {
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
    eventColumns: function(this: any) {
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
        customRender: function(this: any, itemValue?: any, currentValue?: any) {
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
    runColumns: function(this: any) {
      return [{
        title: this.$t("customReport.runtimeStartTime"),
        dataIndex: "startedAt",
        key: "startedAt",
        width: 170,
        customRender: function(this: any, fieldValue?: any) {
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
        customRender: function(this: any, entryValue?: any) {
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
    jsonHelpExampleText: function(this: any) {
      var componentInstanceSecondary = this;
      if (!this.runParameterDefinitions.length) return null;
      var derivedList = this.runParameterDefinitions.map(function(this: any, entryItem?: any) {
        return "    ".concat(JSON.stringify(entryItem.name), ": ").concat(JSON.stringify(componentInstanceSecondary.parameterExampleValue(entryItem)));
      });
      return "event" === this.jsonHelpTarget ? "{\n  \"parameters\": {\n".concat(derivedList.join(",\n"), "\n  }\n}") : "{\n".concat(derivedList.join(",\n"), ",\n  \"periodOffset\": -1\n}");
    },
    timeZoneOptions: function(this: any) {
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
    open: function(this: any, dataValue?: any, optionValue?: any) {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              if (dataValue) {
                prevValue.next = 2;
                break;
              }
              return prevValue.abrupt("return");
            case 2:
              return componentInstanceTertiary.requestGeneration += 1, componentInstanceTertiary.templateUuid = dataValue, componentInstanceTertiary.templateName = optionValue || "", componentInstanceTertiary.events = [], componentInstanceTertiary.runs = [], componentInstanceTertiary.runsPagination = extendsHelper(extendsHelper({}, componentInstanceTertiary.runsPagination), {}, {
                current: 1,
                total: 0
              }), componentInstanceTertiary.runParametersText = "", componentInstanceTertiary.runParameterVisible = false, componentInstanceTertiary.runParameterDefinitions = [], componentInstanceTertiary.runParameterValues = {}, componentInstanceTertiary.eventVisible = false, componentInstanceTertiary.visible = true, prevValue.next = 16, Promise.all([componentInstanceTertiary.loadEvents(), componentInstanceTertiary.loadRuns(), componentInstanceTertiary.loadRetention(), componentInstanceTertiary.loadRunParameters()]);
            case 16:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue);
      }))();
    },
    loadRunParameters: function(this: any) {
      var componentInstanceQuaternary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var localValue: any, currentValueSecondary: any, currentValueTertiary: any, currentValueQuaternary: any, currentValueQuinary: any, currentValueSenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              return localValue = componentInstanceQuaternary.requestGeneration, iteratorState.prev = 1, iteratorState.next = 4, customReportApi.customReportTemplateSeptenary(componentInstanceQuaternary.templateUuid);
            case 4:
              if (currentValueSecondary = iteratorState.sent, localValue === componentInstanceQuaternary.requestGeneration) {
                iteratorState.next = 7;
                break;
              }
              return iteratorState.abrupt("return");
            case 7:
              if ((currentValueTertiary = currentValueSecondary && currentValueSecondary.data) && Number(currentValueTertiary.code) === 0 && currentValueTertiary.data) {
                iteratorState.next = 10;
                break;
              }
              return iteratorState.abrupt("return");
            case 10:
              currentValueQuaternary = "string" == typeof currentValueTertiary.data.schema ? JSON.parse(currentValueTertiary.data.schema) : currentValueTertiary.data.schema;
              currentValueQuinary = Array.isArray(currentValueQuaternary && currentValueQuaternary.parameters) ? currentValueQuaternary.parameters.filter(function(this: any, entryItemSecondary?: any) {
                return entryItemSecondary && entryItemSecondary.name;
              }) : [];
              currentValueSenary = {};
              currentValueQuinary.forEach(function(this: any, entryItemTertiary?: any) {
                var selectedValue = void 0 !== entryItemTertiary.defaultValue ? entryItemTertiary.defaultValue : void 0 !== entryItemTertiary.default ? entryItemTertiary.default : entryItemTertiary.value,
                  normalizedText = String(entryItemTertiary.type || "").toLowerCase();
                currentValueSenary[entryItemTertiary.name] = "multiselect" === normalizedText ? Array.isArray(selectedValue) ? selectedValue : selectedValue ? String(selectedValue).split(",").map(function(this: any, entryItemQuaternary?: any) {
                  return entryItemQuaternary.trim();
                }).filter(Boolean) : [] : "boolean" === normalizedText ? true === selectedValue || selectedValue === 1 || "true" === selectedValue || "1" === selectedValue : "number" === normalizedText && void 0 !== selectedValue && "" !== selectedValue ? Number(selectedValue) : void 0 !== selectedValue ? selectedValue : "";
              });
              componentInstanceQuaternary.runParameterDefinitions = currentValueQuinary;
              componentInstanceQuaternary.runParameterValues = currentValueSenary;
              iteratorState.next = 21;
              break;
            case 18:
              iteratorState.prev = 18;
              iteratorState.t0 = iteratorState.catch(1);
              localValue === componentInstanceQuaternary.requestGeneration && componentInstanceQuaternary.$message.warning(componentInstanceQuaternary.$t("customReport.runtimeParamsLoadFailed"));
            case 21:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[1, 18]]);
      }))();
    },
    loadEvents: function(this: any) {
      return reportscheduleMod.loadEvents.apply(this, arguments as any);
    },
    loadRuns: function(this: any) {
      var componentInstanceSenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any) {
        var currentValueDenary: any, currentValueAuxiliary: any, currentValueAlternate: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              return currentValueDenary = componentInstanceSenary.requestGeneration, componentInstanceSenary.runsLoading = true, iteratorStateTertiary.prev = 2, iteratorStateTertiary.next = 5, customReportApi.customReportRuns(componentInstanceSenary.templateUuid, componentInstanceSenary.runsPagination.current, componentInstanceSenary.runsPagination.pageSize);
            case 5:
              if (currentValueAuxiliary = iteratorStateTertiary.sent, currentValueDenary === componentInstanceSenary.requestGeneration) {
                iteratorStateTertiary.next = 8;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 8:
              if ((currentValueAlternate = currentValueAuxiliary && currentValueAuxiliary.data) && Number(currentValueAlternate.code) === 0) {
                iteratorStateTertiary.next = 11;
                break;
              }
              throw new Error(currentValueAlternate && currentValueAlternate.error || componentInstanceSenary.$t("customReport.runtimeRunsLoadFailed"));
            case 11:
              componentInstanceSenary.runs = Array.isArray(currentValueAlternate.list) ? currentValueAlternate.list : [];
              componentInstanceSenary.runsPagination = extendsHelper(extendsHelper({}, componentInstanceSenary.runsPagination), {}, {
                current: Number(currentValueAlternate.page) || componentInstanceSenary.runsPagination.current,
                pageSize: Number(currentValueAlternate.pageSize) || componentInstanceSenary.runsPagination.pageSize,
                total: Number(currentValueAlternate.total) || 0
              });
              iteratorStateTertiary.next = 18;
              break;
            case 15:
              iteratorStateTertiary.prev = 15;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(2);
              currentValueDenary === componentInstanceSenary.requestGeneration && componentInstanceSenary.$message.error(iteratorStateTertiary.t0.message || componentInstanceSenary.$t("customReport.runtimeRunsLoadFailed"));
            case 18:
              return iteratorStateTertiary.prev = 18, currentValueDenary === componentInstanceSenary.requestGeneration && (componentInstanceSenary.runsLoading = false), iteratorStateTertiary.finish(18);
            case 21:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuaternary, null, [[2, 15, 18, 21]]);
      }))();
    },
    loadRetention: function(this: any) {
      var componentInstanceSeptenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any) {
        var currentValueBackup: any, currentValueCached: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              return iteratorStateQuaternary.prev = 0, iteratorStateQuaternary.next = 3, customReportApi.customReportRetention();
            case 3:
              currentValueBackup = iteratorStateQuaternary.sent;
              (currentValueCached = currentValueBackup && currentValueBackup.data) && Number(currentValueCached.code) === 0 && currentValueCached.data && (componentInstanceSeptenary.retention = extendsHelper(extendsHelper({}, componentInstanceSeptenary.retention), currentValueCached.data));
              iteratorStateQuaternary.next = 11;
              break;
            case 8:
              iteratorStateQuaternary.prev = 8;
              iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(0);
              componentInstanceSeptenary.$message.error(iteratorStateQuaternary.t0.message || componentInstanceSeptenary.$t("customReport.runtimeRetentionLoadFailed"));
            case 11:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueQuinary, null, [[0, 8]]);
      }))();
    },
    loadArchiveDirs: function(this: any, inputValue?: any) {
      var componentInstanceOctonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(this: any) {
        var currentValueCandidate: any, currentValueCaptured: any, currentValueCombined: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuinary?: any) {
          for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
            case 0:
              return componentInstanceOctonary.archiveDirsLoading = true, iteratorStateQuinary.prev = 1, iteratorStateQuinary.next = 4, customReportApi.customReportArchiveDirs(inputValue || "");
            case 4:
              if (currentValueCandidate = iteratorStateQuinary.sent, (currentValueCaptured = currentValueCandidate && currentValueCandidate.data) && Number(currentValueCaptured.code) === 0) {
                iteratorStateQuinary.next = 8;
                break;
              }
              throw new Error(currentValueCaptured && currentValueCaptured.error ? currentValueCaptured.error : componentInstanceOctonary.$t("customReport.runtimeDirLoadFailed"));
            case 8:
              currentValueCombined = currentValueCaptured.data || {};
              componentInstanceOctonary.archiveDirs = Array.isArray(currentValueCombined.dirs) ? currentValueCombined.dirs : [];
              componentInstanceOctonary.archiveParent = currentValueCombined.parent || "";
              iteratorStateQuinary.next = 17;
              break;
            case 13:
              iteratorStateQuinary.prev = 13;
              iteratorStateQuinary.t0 = iteratorStateQuinary.catch(1);
              componentInstanceOctonary.archiveDirs = [];
              componentInstanceOctonary.archiveParent = "";
            case 17:
              return iteratorStateQuinary.prev = 17, componentInstanceOctonary.archiveDirsLoading = false, iteratorStateQuinary.finish(17);
            case 20:
            case "end":
              return iteratorStateQuinary.stop();
          }
        }, resolveValueSenary, null, [[1, 13, 17, 20]]);
      }))();
    },
    changeArchivePath: function(this: any, resultValue?: any) {
      var componentInstanceNonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(this: any) {
        var currentValueCompact: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSenary?: any) {
          for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
            case 0:
              if (void 0 !== resultValue && "" !== resultValue) {
                iteratorStateSenary.next = 5;
                break;
              }
              return componentInstanceNonary.retention.archivePath = "", iteratorStateSenary.next = 4, componentInstanceNonary.loadArchiveDirs("");
            case 4:
            case 10:
              return iteratorStateSenary.abrupt("return");
            case 5:
              if ("__parent__" !== resultValue) {
                iteratorStateSenary.next = 11;
                break;
              }
              return currentValueCompact = componentInstanceNonary.archiveParent, componentInstanceNonary.retention.archivePath = "static/customReport" === currentValueCompact ? "" : currentValueCompact, iteratorStateSenary.next = 10, componentInstanceNonary.loadArchiveDirs(currentValueCompact);
            case 11:
              return componentInstanceNonary.retention.archivePath = resultValue, iteratorStateSenary.next = 14, componentInstanceNonary.loadArchiveDirs(resultValue);
            case 14:
            case "end":
              return iteratorStateSenary.stop();
          }
        }, resolveValueSeptenary);
      }))();
    },
    changeRunsPage: function(this: any, pagination?: any) {
      this.runsPagination = extendsHelper(extendsHelper({}, this.runsPagination), {}, {
        current: pagination.current,
        pageSize: pagination.pageSize
      });
      this.loadRuns();
    },
    openEvent: function(this: any) {
      return reportscheduleMod.openEvent.apply(this, arguments as any);
    },
    editEvent: function(this: any, timeZoneValue?: any) {
      return reportscheduleMod.editEvent.apply(this, arguments as any);
    },
    parseSchedule: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      return reportscheduleMod.parseSchedule.apply(this, arguments as any);
    },
    scheduleLabel: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      return reportscheduleMod.scheduleLabel.apply(this, arguments as any);
    },
    buildSchedule: function(this: any) {
      return reportscheduleMod.buildSchedule.apply(this, arguments as any);
    },
    saveEvent: function(this: any) {
      return reportscheduleMod.saveEvent.apply(this, arguments as any);
    },
    toggleEvent: function(this: any, recordItemSecondary?: any) {
      return reportscheduleMod.toggleEvent.apply(this, arguments as any);
    },
    removeEvent: function(this: any, recordData?: any) {
      return reportscheduleMod.removeEvent.apply(this, arguments as any);
    },
    retry: function(this: any, recordItem?: any) {
      return reportruntimeserviceMod.retry.apply(this, arguments as any);
    },
    download: function(this: any, recordInfo?: any) {
      return reportruntimeserviceMod.download.apply(this, arguments as any);
    },
    execute: function(this: any) {
      return reportruntimeserviceMod.execute.apply(this, arguments as any);
    },
    saveRetention: function(this: any) {
      return reportruntimeserviceMod.saveRetention.apply(this, arguments as any);
    },
    runColor: function(this: any, cellValue?: any) {
      return "success" === cellValue ? "green" : "running" === cellValue ? "blue" : "red";
    },
    runText: function(this: any, rowValue?: any) {
      return "success" === rowValue ? this.$t("customReport.runtimeRunStatusSuccess") : "running" === rowValue ? this.$t("customReport.runtimeRunStatusRunning") : this.$t("customReport.runtimeRunStatusFailed");
    },
    friendlyError: function(this: any, messageValue?: any, payloadValue?: any) {
      var selectedValueSenary = messageValue && messageValue.message || messageValue || "";
      if (/published version/i.test(selectedValueSenary)) return this.$t("customReport.runtimeRunNotPublished");
      var matchValue = selectedValueSenary.match(/more than the configured (\d+) detail rows/i);
      return matchValue ? this.$t("customReport.runtimeRunLimitExceeded", {
        limit: matchValue[1]
      }) : selectedValueSenary || payloadValue;
    },
    openJsonHelp: function(this: any, fieldValueSecondary?: any) {
      this.jsonHelpTarget = fieldValueSecondary;
      this.jsonHelpVisible = true;
    },
    parameterTypeText: function(this: any, fieldValueTertiary?: any) {
      var normalizedTextSecondary = String(fieldValueTertiary || "text").toLowerCase();
      return ({
        text: this.$t("customReport.parameterTypeText"),
        number: this.$t("customReport.parameterTypeNumber"),
        boolean: this.$t("customReport.parameterTypeBoolean"),
        date: this.$t("customReport.parameterTypeDate"),
        datetime: this.$t("customReport.parameterTypeDatetime"),
        select: this.$t("customReport.parameterTypeSelect"),
        multiselect: this.$t("customReport.parameterTypeMultiselect")
      } as Record<string, any>)[normalizedTextSecondary] || this.$t("customReport.parameterTypeText");
    },
    parameterOptionsText: function(this: any, optionsValue?: any) {
      return optionsValue.options.map(function(this: any, entryItemDenary?: any) {
        return entryItemDenary && "object" === typeofValue(entryItemDenary) ? String(void 0 !== entryItemDenary.label ? entryItemDenary.label : entryItemDenary.value) : String(entryItemDenary);
      }).join("、");
    },
    parameterDefault: function(this: any, defaultValueValue?: any) {
      return void 0 !== defaultValueValue.defaultValue ? defaultValueValue.defaultValue : defaultValueValue.default;
    },
    parameterExampleValue: function(this: any, recordEntry?: any) {
      var normalizedTextTertiary = String(recordEntry.type || "text").toLowerCase(),
        selectedValueSeptenary = Array.isArray(recordEntry.options) && recordEntry.options.length ? recordEntry.options[0] && "object" === typeofValue(recordEntry.options[0]) ? recordEntry.options[0].value : recordEntry.options[0] : void 0,
        parameterDefaultValue = this.parameterDefault(recordEntry);
      return "number" === normalizedTextTertiary ? "number" == typeof parameterDefaultValue ? parameterDefaultValue : 100 : "boolean" === normalizedTextTertiary ? "boolean" != typeof parameterDefaultValue || parameterDefaultValue : "date" === normalizedTextTertiary ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23" : "datetime" === normalizedTextTertiary ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23 08:00:00" : "multiselect" === normalizedTextTertiary ? [void 0 !== selectedValueSeptenary ? selectedValueSeptenary : this.$t("customReport.parameterValueOptionOne")] : "select" === normalizedTextTertiary ? void 0 !== selectedValueSeptenary ? selectedValueSeptenary : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : this.$t("customReport.parameterValueOptionOne") : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : this.$t("customReport.parameterValueExample");
    }
  }
});
</script>
<style src="@/styles/views/reporting/ReportTemplateContent.css"></style>
