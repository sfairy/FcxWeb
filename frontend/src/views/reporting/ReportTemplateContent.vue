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
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as chartRangeOptions from "@/utils/modules/ChartRangeOptions";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
      var componentInstanceSecondary = this;
      if (!this.runParameterDefinitions.length) return null;
      var derivedList = this.runParameterDefinitions.map(function (entryItem) {
        return "    ".concat(JSON.stringify(entryItem.name), ": ").concat(JSON.stringify(componentInstanceSecondary.parameterExampleValue(entryItem)));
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
      var componentInstanceTertiary = this;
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
    loadRunParameters: function () {
      var componentInstanceQuaternary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
        var localValue, currentValueSecondary, currentValueTertiary, currentValueQuaternary, currentValueQuinary, currentValueSenary;
        return regeneratorRuntime.a().wrap(function (iteratorState) {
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
              currentValueQuinary = Array.isArray(currentValueQuaternary && currentValueQuaternary.parameters) ? currentValueQuaternary.parameters.filter(function (entryItemSecondary) {
                return entryItemSecondary && entryItemSecondary.name;
              }) : [];
              currentValueSenary = {};
              currentValueQuinary.forEach(function (entryItemTertiary) {
                var selectedValue = void 0 !== entryItemTertiary.defaultValue ? entryItemTertiary.defaultValue : void 0 !== entryItemTertiary.default ? entryItemTertiary.default : entryItemTertiary.value,
                  normalizedText = String(entryItemTertiary.type || "").toLowerCase();
                currentValueSenary[entryItemTertiary.name] = "multiselect" === normalizedText ? Array.isArray(selectedValue) ? selectedValue : selectedValue ? String(selectedValue).split(",").map(function (entryItemQuaternary) {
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
    loadEvents: function () {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary() {
        var currentValueSeptenary, currentValueOctonary, currentValueNonary;
        return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              return currentValueSeptenary = componentInstanceQuinary.requestGeneration, componentInstanceQuinary.eventsLoading = true, iteratorStateSecondary.prev = 2, iteratorStateSecondary.next = 5, customReportApi.customReportEvents(componentInstanceQuinary.templateUuid);
            case 5:
              if (currentValueOctonary = iteratorStateSecondary.sent, currentValueSeptenary === componentInstanceQuinary.requestGeneration) {
                iteratorStateSecondary.next = 8;
                break;
              }
              return iteratorStateSecondary.abrupt("return");
            case 8:
              if ((currentValueNonary = currentValueOctonary && currentValueOctonary.data) && Number(currentValueNonary.code) === 0) {
                iteratorStateSecondary.next = 11;
                break;
              }
              throw new Error(currentValueNonary && currentValueNonary.error || componentInstanceQuinary.$t("customReport.runtimeEventsLoadFailed"));
            case 11:
              componentInstanceQuinary.events = Array.isArray(currentValueNonary.list) ? currentValueNonary.list : [];
              iteratorStateSecondary.next = 17;
              break;
            case 14:
              iteratorStateSecondary.prev = 14;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(2);
              currentValueSeptenary === componentInstanceQuinary.requestGeneration && componentInstanceQuinary.$message.error(iteratorStateSecondary.t0.message || componentInstanceQuinary.$t("customReport.runtimeEventsLoadFailed"));
            case 17:
              return iteratorStateSecondary.prev = 17, currentValueSeptenary === componentInstanceQuinary.requestGeneration && (componentInstanceQuinary.eventsLoading = false), iteratorStateSecondary.finish(17);
            case 20:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[2, 14, 17, 20]]);
      }))();
    },
    loadRuns: function () {
      var componentInstanceSenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary() {
        var currentValueDenary, currentValueAuxiliary, currentValueAlternate;
        return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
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
    loadRetention: function () {
      var componentInstanceSeptenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary() {
        var currentValueBackup, currentValueCached;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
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
    loadArchiveDirs: function (inputValue) {
      var componentInstanceOctonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary() {
        var currentValueCandidate, currentValueCaptured, currentValueCombined;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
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
    changeArchivePath: function (resultValue) {
      var componentInstanceNonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary() {
        var currentValueCompact;
        return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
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
      var componentInstanceDenary = this;
      this.editingEvent = true;
      this.eventDraft = extendsHelper(extendsHelper({}, timeZoneValue), {}, {
        timeZone: timeZoneValue.timeZone || "Asia/Shanghai",
        templateUuid: this.templateUuid
      });
      try {
        var parsedData = JSON.parse(timeZoneValue.outputFormats || "[]");
        this.eventFormats = Array.isArray(parsedData) ? parsedData.filter(function (entryItemQuinary) {
          return componentInstanceDenary.supportedFormats.includes(entryItemQuinary);
        }) : ["xlsx"];
      } catch (currentValueComputed) {
        this.eventFormats = ["xlsx"];
      }
      try {
        var selectedValueSecondary = JSON.parse(timeZoneValue.config || "{}") || {};
        this.fillTargetPath = selectedValueSecondary.fill && selectedValueSecondary.fill.targetPath || selectedValueSecondary.target && selectedValueSecondary.target.path || selectedValueSecondary.fillTargetPath || selectedValueSecondary.targetPath || "";
        this.eventPeriodOffset = Number((selectedValueSecondary.parameters || selectedValueSecondary).periodOffset) || 0;
      } catch (currentValueContextual) {
        this.fillTargetPath = "";
        this.eventPeriodOffset = 0;
      }
      this.parseSchedule(timeZoneValue);
      this.eventVisible = true;
    },
    parseSchedule: function () {
      var selectedValueTertiary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        selectedValueQuaternary = Number(selectedValueTertiary.intervalSeconds) || 0,
        derivedListSecondary = String(selectedValueTertiary.cronExpression || "").trim().split(/\s+/);
      if (!selectedValueTertiary.cronExpression && selectedValueQuaternary > 0) this.scheduleMode = "interval";else {
        if (derivedListSecondary.length === 6 && "0" === derivedListSecondary[0] && "*" === derivedListSecondary[3] && "*" === derivedListSecondary[4]) {
          var derivedListTertiary = "".concat(String(derivedListSecondary[1]).padStart(2, "0"), ":").concat(String(derivedListSecondary[2]).padStart(2, "0")),
            sUNRecord = {
              SUN: 7,
              MON: 1,
              TUE: 2,
              WED: 3,
              THU: 4,
              FRI: 5,
              SAT: 6
            };
          if ("*" === derivedListSecondary[5] && /^\d+$/.test(derivedListSecondary[1]) && /^\d+$/.test(derivedListSecondary[2])) return this.scheduleMode = "daily", void (this.scheduleTime = derivedListTertiary);
          if ("*" !== derivedListSecondary[5]) {
            var derivedListQuaternary = derivedListSecondary[5].split(",").map(function (entryItemSenary) {
              return /^\d+$/.test(entryItemSenary) ? Number(entryItemSenary) === 0 ? 7 : Number(entryItemSenary) : sUNRecord[String(entryItemSenary).toUpperCase()];
            }).filter(function (entryItemSeptenary) {
              return entryItemSeptenary >= 1 && entryItemSeptenary <= 7;
            });
            if (derivedListQuaternary.length) return this.scheduleMode = "weekly", this.scheduleWeekdays = toConsumableArray(new Set(derivedListQuaternary)).sort(function (leftItem, leftItemSecondary) {
              return leftItem - leftItemSecondary;
            }), void (this.scheduleTime = derivedListTertiary);
          }
        }
        if (derivedListSecondary.length === 6 && "0" === derivedListSecondary[0] && "*" === derivedListSecondary[5] && "*" === derivedListSecondary[4] && /^\d+$/.test(derivedListSecondary[3]) && /^\d+$/.test(derivedListSecondary[1]) && /^\d+$/.test(derivedListSecondary[2])) return this.scheduleMode = "monthly", this.scheduleMonthDay = Math.min(Math.max(Number(derivedListSecondary[3]), 1), 31), void (this.scheduleTime = "".concat(String(derivedListSecondary[1]).padStart(2, "0"), ":").concat(String(derivedListSecondary[2]).padStart(2, "0")));
        this.scheduleMode = "advanced";
      }
    },
    scheduleLabel: function () {
      var selectedValueQuinary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (!selectedValueQuinary.cronExpression && Number(selectedValueQuinary.intervalSeconds) > 0) return this.$t("customReport.runtimeScheduleLabelInterval", {
        seconds: selectedValueQuinary.intervalSeconds
      });
      var derivedListQuinary = String(selectedValueQuinary.cronExpression || "").trim().split(/\s+/);
      if (derivedListQuinary.length === 6 && "0" === derivedListQuinary[0] && "*" === derivedListQuinary[3] && "*" === derivedListQuinary[4] && /^\d+$/.test(derivedListQuinary[1]) && /^\d+$/.test(derivedListQuinary[2])) {
        var derivedListSenary = "".concat(String(derivedListQuinary[1]).padStart(2, "0"), ":").concat(String(derivedListQuinary[2]).padStart(2, "0"));
        if ("*" === derivedListQuinary[5]) return this.$t("customReport.runtimeScheduleLabelDaily", {
          time: derivedListSenary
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
          derivedListSeptenary = derivedListQuinary[5].split(",").map(function (entryItemOctonary) {
            return /^\d+$/.test(entryItemOctonary) ? resultRecord[Number(entryItemOctonary) === 0 ? 0 : Number(entryItemOctonary)] : void 0;
          }).filter(Boolean);
        if (derivedListSeptenary.length) return this.$t("customReport.runtimeScheduleLabelWeekly", {
          days: derivedListSeptenary.join("、"),
          time: derivedListSenary
        });
      }
      return derivedListQuinary.length === 6 && "0" === derivedListQuinary[0] && "*" === derivedListQuinary[5] && "*" === derivedListQuinary[4] && /^\d+$/.test(derivedListQuinary[3]) && /^\d+$/.test(derivedListQuinary[1]) && /^\d+$/.test(derivedListQuinary[2]) ? this.$t("customReport.runtimeScheduleLabelMonthly", {
        day: Number(derivedListQuinary[3]),
        time: "".concat(String(derivedListQuinary[1]).padStart(2, "0"), ":").concat(String(derivedListQuinary[2]).padStart(2, "0"))
      }) : selectedValueQuinary.cronExpression || this.$t("customReport.runtimeScheduleLabelNone");
    },
    buildSchedule: function () {
      if ("interval" === this.scheduleMode) return Number(this.eventDraft.intervalSeconds) >= 1 ? (this.eventDraft.cronExpression = "", this.eventDraft.intervalSeconds = Math.floor(Number(this.eventDraft.intervalSeconds)), true) : (this.$message.warning(this.$t("customReport.runtimeIntervalInvalid")), false);
      if (this.eventDraft.intervalSeconds = 0, "advanced" === this.scheduleMode) return !!this.eventDraft.cronExpression || (this.$message.warning(this.$t("customReport.runtimeCronInvalid")), false);
      var execValue = /^(\d{1,2}):(\d{1,2})$/.exec(String(this.scheduleTime || ""));
      if (!execValue || Number(execValue[1]) > 23 || Number(execValue[2]) > 59) return this.$message.warning(this.$t("customReport.runtimeTimeInvalid")), false;
      var padStartValue = String(Number(execValue[2])).padStart(2, "0"),
        padStartValueSecondary = String(Number(execValue[1])).padStart(2, "0");
      if ("daily" === this.scheduleMode) return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValueSecondary, " * * *"), true;
      if ("weekly" === this.scheduleMode) {
        if (!this.scheduleWeekdays.length) return this.$message.warning(this.$t("customReport.runtimeWeekdayRequired")), false;
        var joinedText = toConsumableArray(new Set(this.scheduleWeekdays)).sort(function (leftItemTertiary, leftItemQuaternary) {
          return leftItemTertiary - leftItemQuaternary;
        }).map(function (entryItemNonary) {
          return entryItemNonary === 7 ? 0 : entryItemNonary;
        }).join(",");
        return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValueSecondary, " * * ").concat(joinedText), true;
      }
      if ("monthly" === this.scheduleMode) {
        var minValue = Math.min(Math.max(Number(this.scheduleMonthDay) || 1, 1), 31);
        return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValueSecondary, " ").concat(minValue, " * *"), true;
      }
      return true;
    },
    saveEvent: function () {
      var componentInstanceAuxiliary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary() {
        var currentValueCurrent, currentValueDerived, currentValueDetailed, currentValueEffective;
        return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
          for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
            case 0:
              if (!componentInstanceAuxiliary.eventSaving) {
                iteratorStateSeptenary.next = 2;
                break;
              }
              return iteratorStateSeptenary.abrupt("return");
            case 2:
              if (componentInstanceAuxiliary.eventDraft.name) {
                iteratorStateSeptenary.next = 5;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.runtimeEventNameRequired")), iteratorStateSeptenary.abrupt("return");
            case 5:
              if (componentInstanceAuxiliary.buildSchedule()) {
                iteratorStateSeptenary.next = 7;
                break;
              }
              return iteratorStateSeptenary.abrupt("return");
            case 7:
              if (componentInstanceAuxiliary.eventFormats.length) {
                iteratorStateSeptenary.next = 10;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.runtimeOutputFormatRequired")), iteratorStateSeptenary.abrupt("return");
            case 10:
              if ("fill" !== componentInstanceAuxiliary.eventDraft.eventType || componentInstanceAuxiliary.fillTargetPath && !/^(?:[a-z]:|[\\/])|(?:^|[\\/])\.\.(?:[\\/]|$)/i.test(componentInstanceAuxiliary.fillTargetPath)) {
                iteratorStateSeptenary.next = 13;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.runtimeFillPathInvalid")), iteratorStateSeptenary.abrupt("return");
            case 13:
              if (!("fill" === componentInstanceAuxiliary.eventDraft.eventType && componentInstanceAuxiliary.eventFormats.length > 1)) {
                iteratorStateSeptenary.next = 16;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.runtimeFillMultiFormat")), iteratorStateSeptenary.abrupt("return");
            case 16:
              if (iteratorStateSeptenary.prev = 16, (currentValueCurrent = componentInstanceAuxiliary.eventDraft.config ? JSON.parse(componentInstanceAuxiliary.eventDraft.config) : {}) && "object" === typeofValue(currentValueCurrent) && !Array.isArray(currentValueCurrent)) {
                iteratorStateSeptenary.next = 20;
                break;
              }
              throw new Error();
            case 20:
              if (void 0 === currentValueCurrent.parameters || currentValueCurrent.parameters && "object" === typeofValue(currentValueCurrent.parameters) && !Array.isArray(currentValueCurrent.parameters)) {
                iteratorStateSeptenary.next = 22;
                break;
              }
              throw new Error();
            case 22:
              iteratorStateSeptenary.next = 28;
              break;
            case 24:
              return iteratorStateSeptenary.prev = 24, iteratorStateSeptenary.t0 = iteratorStateSeptenary.catch(16), componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.runtimeParamInvalid")), iteratorStateSeptenary.abrupt("return");
            case 28:
              if (currentValueCurrent.parameters ? currentValueCurrent.parameters = extendsHelper(extendsHelper({}, currentValueCurrent.parameters), {}, {
                periodOffset: componentInstanceAuxiliary.eventPeriodOffset
              }) : currentValueCurrent.periodOffset = componentInstanceAuxiliary.eventPeriodOffset, "fill" === componentInstanceAuxiliary.eventDraft.eventType && (currentValueCurrent.fill = extendsHelper(extendsHelper({}, currentValueCurrent.fill || {}), {}, {
                targetPath: componentInstanceAuxiliary.fillTargetPath
              })), componentInstanceAuxiliary.eventSaving = true, iteratorStateSeptenary.prev = 31, currentValueDerived = extendsHelper(extendsHelper({}, componentInstanceAuxiliary.eventDraft), {}, {
                config: JSON.stringify(currentValueCurrent),
                templateUuid: componentInstanceAuxiliary.templateUuid,
                intervalSeconds: Number(componentInstanceAuxiliary.eventDraft.intervalSeconds) || 0,
                outputFormats: JSON.stringify(componentInstanceAuxiliary.eventFormats)
              }), !componentInstanceAuxiliary.editingEvent) {
                iteratorStateSeptenary.next = 39;
                break;
              }
              return iteratorStateSeptenary.next = 36, customReportApi.customReportEventSecondary(componentInstanceAuxiliary.eventDraft.uuid, currentValueDerived);
            case 36:
              iteratorStateSeptenary.t1 = iteratorStateSeptenary.sent;
              iteratorStateSeptenary.next = 42;
              break;
            case 39:
              return iteratorStateSeptenary.next = 41, customReportApi.customReportEvent(currentValueDerived);
            case 41:
              iteratorStateSeptenary.t1 = iteratorStateSeptenary.sent;
            case 42:
              if (currentValueDetailed = iteratorStateSeptenary.t1, (currentValueEffective = currentValueDetailed && currentValueDetailed.data) && Number(currentValueEffective.code) === 0) {
                iteratorStateSeptenary.next = 46;
                break;
              }
              throw new Error(currentValueEffective && currentValueEffective.error || componentInstanceAuxiliary.$t("customReport.runtimeEventSaveFailed"));
            case 46:
              return componentInstanceAuxiliary.eventVisible = false, iteratorStateSeptenary.next = 49, componentInstanceAuxiliary.loadEvents();
            case 49:
              componentInstanceAuxiliary.$emit("changed");
              iteratorStateSeptenary.next = 55;
              break;
            case 52:
              iteratorStateSeptenary.prev = 52;
              iteratorStateSeptenary.t2 = iteratorStateSeptenary.catch(31);
              componentInstanceAuxiliary.$message.error(iteratorStateSeptenary.t2.message || componentInstanceAuxiliary.$t("customReport.runtimeEventSaveFailed"));
            case 55:
              return iteratorStateSeptenary.prev = 55, componentInstanceAuxiliary.eventSaving = false, iteratorStateSeptenary.finish(55);
            case 58:
            case "end":
              return iteratorStateSeptenary.stop();
          }
        }, resolveValueOctonary, null, [[16, 24], [31, 52, 55, 58]]);
      }))();
    },
    toggleEvent: function (recordItemSecondary) {
      var componentInstanceAlternate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary() {
        var currentValueExpanded, currentValueExtended, currentValueFallback;
        return regeneratorRuntime.a().wrap(function (iteratorStateOctonary) {
          for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
            case 0:
              if (recordItemSecondary && !componentInstanceAlternate.eventTogglingUuid) {
                iteratorStateOctonary.next = 2;
                break;
              }
              return iteratorStateOctonary.abrupt("return");
            case 2:
              return componentInstanceAlternate.eventTogglingUuid = recordItemSecondary.uuid, iteratorStateOctonary.prev = 3, currentValueExpanded = extendsHelper(extendsHelper({}, recordItemSecondary), {}, {
                enabled: !recordItemSecondary.enabled,
                templateUuid: componentInstanceAlternate.templateUuid
              }), iteratorStateOctonary.next = 7, customReportApi.customReportEventSecondary(recordItemSecondary.uuid, currentValueExpanded);
            case 7:
              if (currentValueExtended = iteratorStateOctonary.sent, (currentValueFallback = currentValueExtended && currentValueExtended.data) && Number(currentValueFallback.code) === 0) {
                iteratorStateOctonary.next = 11;
                break;
              }
              throw new Error(currentValueFallback && currentValueFallback.error || componentInstanceAlternate.$t("customReport.runtimeToggleFailed"));
            case 11:
              return iteratorStateOctonary.next = 13, componentInstanceAlternate.loadEvents();
            case 13:
              componentInstanceAlternate.$emit("changed");
              componentInstanceAlternate.$message.success(currentValueExpanded.enabled ? componentInstanceAlternate.$t("customReport.runtimeEventEnabled") : componentInstanceAlternate.$t("customReport.runtimeEventDisabled"));
              iteratorStateOctonary.next = 20;
              break;
            case 17:
              iteratorStateOctonary.prev = 17;
              iteratorStateOctonary.t0 = iteratorStateOctonary.catch(3);
              componentInstanceAlternate.$message.error(iteratorStateOctonary.t0.message || componentInstanceAlternate.$t("customReport.runtimeToggleFailed"));
            case 20:
              return iteratorStateOctonary.prev = 20, componentInstanceAlternate.eventTogglingUuid = "", iteratorStateOctonary.finish(20);
            case 23:
            case "end":
              return iteratorStateOctonary.stop();
          }
        }, resolveValueNonary, null, [[3, 17, 20, 23]]);
      }))();
    },
    removeEvent: function (recordData) {
      var componentInstanceBackup = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary() {
        var currentValueFiltered, currentValueGrouped;
        return regeneratorRuntime.a().wrap(function (iteratorStateNonary) {
          for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
            case 0:
              return iteratorStateNonary.prev = 0, iteratorStateNonary.next = 3, customReportApi.customReportEventDelete(recordData.uuid);
            case 3:
              if (currentValueFiltered = iteratorStateNonary.sent, (currentValueGrouped = currentValueFiltered && currentValueFiltered.data) && Number(currentValueGrouped.code) === 0) {
                iteratorStateNonary.next = 7;
                break;
              }
              throw new Error(currentValueGrouped && currentValueGrouped.error ? currentValueGrouped.error : componentInstanceBackup.$t("customReport.runtimeEventDeleteFailed"));
            case 7:
              return iteratorStateNonary.next = 9, componentInstanceBackup.loadEvents();
            case 9:
              componentInstanceBackup.$emit("changed");
              iteratorStateNonary.next = 15;
              break;
            case 12:
              iteratorStateNonary.prev = 12;
              iteratorStateNonary.t0 = iteratorStateNonary.catch(0);
              componentInstanceBackup.$message.error(iteratorStateNonary.t0.message || componentInstanceBackup.$t("customReport.runtimeEventDeleteFailed"));
            case 15:
            case "end":
              return iteratorStateNonary.stop();
          }
        }, resolveValueDenary, null, [[0, 12]]);
      }))();
    },
    retry: function (recordItem) {
      var componentInstanceCached = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary() {
        var currentValueHandled, currentValueIncoming;
        return regeneratorRuntime.a().wrap(function (iteratorStateDenary) {
          for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
            case 0:
              return iteratorStateDenary.prev = 0, iteratorStateDenary.next = 3, customReportApi.customReportRunsSecondary(recordItem.uuid);
            case 3:
              if (currentValueHandled = iteratorStateDenary.sent, (currentValueIncoming = currentValueHandled && currentValueHandled.data) && Number(currentValueIncoming.code) === 0) {
                iteratorStateDenary.next = 7;
                break;
              }
              throw new Error(currentValueIncoming && currentValueIncoming.error ? currentValueIncoming.error : componentInstanceCached.$t("customReport.runtimeRunRetryFailed"));
            case 7:
              return iteratorStateDenary.next = 9, componentInstanceCached.loadRuns();
            case 9:
              iteratorStateDenary.next = 14;
              break;
            case 11:
              iteratorStateDenary.prev = 11;
              iteratorStateDenary.t0 = iteratorStateDenary.catch(0);
              componentInstanceCached.$message.error(iteratorStateDenary.t0.message || componentInstanceCached.$t("customReport.runtimeRunRetryFailed"));
            case 14:
            case "end":
              return iteratorStateDenary.stop();
          }
        }, resolveValueAuxiliary, null, [[0, 11]]);
      }))();
    },
    download: function (recordInfo) {
      var componentInstanceCandidate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate() {
        var currentValueIndexed, currentValueJoined, currentValueKeyed, currentValueLinked, currentValueLocal, currentValueMapped;
        return regeneratorRuntime.a().wrap(function (iteratorStateAuxiliary) {
          for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
            case 0:
              return iteratorStateAuxiliary.prev = 0, iteratorStateAuxiliary.next = 3, customReportApi.customReportRun(recordInfo.uuid);
            case 3:
              currentValueIndexed = iteratorStateAuxiliary.sent;
              currentValueJoined = currentValueIndexed.data instanceof Blob ? currentValueIndexed.data : new Blob([currentValueIndexed.data]);
              currentValueKeyed = window.URL.createObjectURL(currentValueJoined);
              (currentValueLinked = document.createElement("a")).href = currentValueKeyed;
              currentValueLocal = componentInstanceCandidate.templateName || componentInstanceCandidate.templateUuid;
              currentValueMapped = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
              currentValueLinked.download = "".concat(currentValueLocal, "_").concat(currentValueMapped, ".").concat(recordInfo.outputFormat || "xlsx");
              document.body.appendChild(currentValueLinked);
              currentValueLinked.click();
              document.body.removeChild(currentValueLinked);
              window.setTimeout(function () {
                return window.URL.revokeObjectURL(currentValueKeyed);
              }, 0);
              iteratorStateAuxiliary.next = 20;
              break;
            case 17:
              iteratorStateAuxiliary.prev = 17;
              iteratorStateAuxiliary.t0 = iteratorStateAuxiliary.catch(0);
              componentInstanceCandidate.$message.error(componentInstanceCandidate.$t("customReport.runtimeRunDownloadFailed"));
            case 20:
            case "end":
              return iteratorStateAuxiliary.stop();
          }
        }, resolveValueAlternate, null, [[0, 17]]);
      }))();
    },
    execute: function () {
      var componentInstanceCaptured = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup() {
        var currentValueMerged, currentValueNested, currentValueNormalized, currentValueOrdered;
        return regeneratorRuntime.a().wrap(function (iteratorStateAlternate) {
          for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
            case 0:
              if (!componentInstanceCaptured.executing) {
                iteratorStateAlternate.next = 2;
                break;
              }
              return iteratorStateAlternate.abrupt("return");
            case 2:
              if (currentValueMerged = {}, !componentInstanceCaptured.runParametersText) {
                iteratorStateAlternate.next = 14;
                break;
              }
              if (iteratorStateAlternate.prev = 4, (currentValueMerged = JSON.parse(componentInstanceCaptured.runParametersText)) && "object" === typeofValue(currentValueMerged) && !Array.isArray(currentValueMerged)) {
                iteratorStateAlternate.next = 8;
                break;
              }
              throw new Error();
            case 8:
              iteratorStateAlternate.next = 14;
              break;
            case 10:
              return iteratorStateAlternate.prev = 10, iteratorStateAlternate.t0 = iteratorStateAlternate.catch(4), componentInstanceCaptured.$message.warning(componentInstanceCaptured.$t("customReport.runtimeParamInvalid")), iteratorStateAlternate.abrupt("return");
            case 14:
              iteratorStateAlternate.prev = 14;
              currentValueNested = chartRangeOptions.createChartRangeSelection({}, componentInstanceCaptured.runParameterDefinitions, extendsHelper(extendsHelper({}, componentInstanceCaptured.runParameterValues), currentValueMerged));
              iteratorStateAlternate.next = 23;
              break;
            case 18:
              return iteratorStateAlternate.prev = 18, iteratorStateAlternate.t1 = iteratorStateAlternate.catch(14), componentInstanceCaptured.$message.warning(iteratorStateAlternate.t1.message || componentInstanceCaptured.$t("customReport.runtimeParamLoading")), componentInstanceCaptured.runParameterVisible = true, iteratorStateAlternate.abrupt("return");
            case 23:
              return componentInstanceCaptured.executing = true, iteratorStateAlternate.prev = 24, iteratorStateAlternate.next = 27, customReportApi.customReportTemplateOctonary(componentInstanceCaptured.templateUuid, {
                format: componentInstanceCaptured.runFormat,
                parameters: currentValueNested
              });
            case 27:
              if (currentValueNormalized = iteratorStateAlternate.sent, (currentValueOrdered = currentValueNormalized && currentValueNormalized.data) && Number(currentValueOrdered.code) === 0) {
                iteratorStateAlternate.next = 31;
                break;
              }
              throw new Error(componentInstanceCaptured.friendlyError(currentValueOrdered && currentValueOrdered.error, componentInstanceCaptured.$t("customReport.runtimeRunFailed")));
            case 31:
              componentInstanceCaptured.$message.success(componentInstanceCaptured.$t("customReport.runtimeRunGenerateSuccess"));
              iteratorStateAlternate.next = 37;
              break;
            case 34:
              iteratorStateAlternate.prev = 34;
              iteratorStateAlternate.t2 = iteratorStateAlternate.catch(24);
              componentInstanceCaptured.$message.error(componentInstanceCaptured.friendlyError(iteratorStateAlternate.t2, componentInstanceCaptured.$t("customReport.runtimeRunGenerateFailed")));
            case 37:
              return iteratorStateAlternate.prev = 37, componentInstanceCaptured.executing = false, componentInstanceCaptured.runsPagination.current = 1, iteratorStateAlternate.next = 42, componentInstanceCaptured.loadRuns();
            case 42:
              return iteratorStateAlternate.finish(37);
            case 43:
            case "end":
              return iteratorStateAlternate.stop();
          }
        }, resolveValueBackup, null, [[4, 10], [14, 18], [24, 34, 37, 43]]);
      }))();
    },
    saveRetention: function () {
      var componentInstanceCombined = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached() {
        var currentValueOutgoing, currentValuePending, currentValuePreferred;
        return regeneratorRuntime.a().wrap(function (iteratorStateBackup) {
          for (;;) switch (iteratorStateBackup.prev = iteratorStateBackup.next) {
            case 0:
              return componentInstanceCombined.retentionSaving = true, iteratorStateBackup.prev = 1, currentValueOutgoing = extendsHelper(extendsHelper({}, componentInstanceCombined.retention), {}, {
                archivePath: ""
              }), iteratorStateBackup.next = 5, customReportApi.customReportRetentionSecondary(currentValueOutgoing);
            case 5:
              if (currentValuePending = iteratorStateBackup.sent, (currentValuePreferred = currentValuePending && currentValuePending.data) && Number(currentValuePreferred.code) === 0) {
                iteratorStateBackup.next = 9;
                break;
              }
              throw new Error(currentValuePreferred && currentValuePreferred.error ? currentValuePreferred.error : componentInstanceCombined.$t("customReport.runtimeRetentionSaveFailed"));
            case 9:
              componentInstanceCombined.$message.success(componentInstanceCombined.$t("customReport.runtimeRetentionSaveSuccess"));
              iteratorStateBackup.next = 15;
              break;
            case 12:
              iteratorStateBackup.prev = 12;
              iteratorStateBackup.t0 = iteratorStateBackup.catch(1);
              componentInstanceCombined.$message.error(iteratorStateBackup.t0.message || componentInstanceCombined.$t("customReport.runtimeRetentionSaveFailed"));
            case 15:
              return iteratorStateBackup.prev = 15, componentInstanceCombined.retentionSaving = false, iteratorStateBackup.finish(15);
            case 18:
            case "end":
              return iteratorStateBackup.stop();
          }
        }, resolveValueCached, null, [[1, 12, 15, 18]]);
      }))();
    },
    runColor: function (cellValue) {
      return "success" === cellValue ? "green" : "running" === cellValue ? "blue" : "red";
    },
    runText: function (rowValue) {
      return "success" === rowValue ? this.$t("customReport.runtimeRunStatusSuccess") : "running" === rowValue ? this.$t("customReport.runtimeRunStatusRunning") : this.$t("customReport.runtimeRunStatusFailed");
    },
    friendlyError: function (messageValue, payloadValue) {
      var selectedValueSenary = messageValue && messageValue.message || messageValue || "";
      if (/published version/i.test(selectedValueSenary)) return this.$t("customReport.runtimeRunNotPublished");
      var matchValue = selectedValueSenary.match(/more than the configured (\d+) detail rows/i);
      return matchValue ? this.$t("customReport.runtimeRunLimitExceeded", {
        limit: matchValue[1]
      }) : selectedValueSenary || payloadValue;
    },
    openJsonHelp: function (fieldValueSecondary) {
      this.jsonHelpTarget = fieldValueSecondary;
      this.jsonHelpVisible = true;
    },
    parameterTypeText: function (fieldValueTertiary) {
      var normalizedTextSecondary = String(fieldValueTertiary || "text").toLowerCase();
      return {
        text: this.$t("customReport.parameterTypeText"),
        number: this.$t("customReport.parameterTypeNumber"),
        boolean: this.$t("customReport.parameterTypeBoolean"),
        date: this.$t("customReport.parameterTypeDate"),
        datetime: this.$t("customReport.parameterTypeDatetime"),
        select: this.$t("customReport.parameterTypeSelect"),
        multiselect: this.$t("customReport.parameterTypeMultiselect")
      }[normalizedTextSecondary] || this.$t("customReport.parameterTypeText");
    },
    parameterOptionsText: function (optionsValue) {
      return optionsValue.options.map(function (entryItemDenary) {
        return entryItemDenary && "object" === typeofValue(entryItemDenary) ? String(void 0 !== entryItemDenary.label ? entryItemDenary.label : entryItemDenary.value) : String(entryItemDenary);
      }).join("、");
    },
    parameterDefault: function (defaultValueValue) {
      return void 0 !== defaultValueValue.defaultValue ? defaultValueValue.defaultValue : defaultValueValue.default;
    },
    parameterExampleValue: function (recordEntry) {
      var normalizedTextTertiary = String(recordEntry.type || "text").toLowerCase(),
        selectedValueSeptenary = Array.isArray(recordEntry.options) && recordEntry.options.length ? recordEntry.options[0] && "object" === typeofValue(recordEntry.options[0]) ? recordEntry.options[0].value : recordEntry.options[0] : void 0,
        parameterDefaultValue = this.parameterDefault(recordEntry);
      return "number" === normalizedTextTertiary ? "number" == typeof parameterDefaultValue ? parameterDefaultValue : 100 : "boolean" === normalizedTextTertiary ? "boolean" != typeof parameterDefaultValue || parameterDefaultValue : "date" === normalizedTextTertiary ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23" : "datetime" === normalizedTextTertiary ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23 08:00:00" : "multiselect" === normalizedTextTertiary ? [void 0 !== selectedValueSeptenary ? selectedValueSeptenary : this.$t("customReport.parameterValueOptionOne")] : "select" === normalizedTextTertiary ? void 0 !== selectedValueSeptenary ? selectedValueSeptenary : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : this.$t("customReport.parameterValueOptionOne") : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : this.$t("customReport.parameterValueExample");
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
