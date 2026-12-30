<template>
<a-modal :title="$t(&quot;customReport.runtimeTitle&quot;)" footer="" width="min(920px, calc(100vw - 24px))" wrap-class-name="custom-report-dialog" v-model="visible">
  <a-tabs size="small" v-model="activeTab">
    <a-tab-pane key="events" :tab="$t(&quot;customReport.runtimeTabEvents&quot;)">
      <div class="panel-toolbar">
        <span>
          {{ $t("customReport.runtimeEventsHint") }}</span>
          <a-button type="primary" icon="plus" @click="openEvent">
            {{ $t("customReport.runtimeNewEvent") }}</a-button>
          </div>
          <a-alert type="info" show-icon="" :message="$t(&quot;customReport.runtimeMailHint&quot;)" class="runtime-mail-hint">
          </a-alert>
          <a-table size="small" row-key="uuid" :columns="eventColumns" :data-source="events" :loading="eventsLoading" :pagination="{pageSize:6}">
            <template #enabled="slotProps">
              <a-switch :checked="slotProps" size="small" :disabled="eventTogglingUuid===slotIndex.uuid" @change="(event495) => (toggleEvent(slotIndex))">
              </a-switch>
            </template>
            <template #actions="slotProps">
              <span style="display: inline-flex; gap: 8px; align-items: center">
                <a-button type="link" icon="edit" @click="(event501) => (editEvent(slotIndex))">
                  {{ $t("customReport.edit") }}</a-button>
                  <a-popconfirm :title="$t(&quot;customReport.runtimeDeleteConfirm&quot;)" @confirm="(event503) => (removeEvent(slotIndex))">
                    <a-button type="link" danger="" icon="delete">
                      {{ $t("customReport.delete") }}</a-button>
                    </a-popconfirm>
                  </span>
                </template>
              </a-table>
            </a-tab-pane>
            <a-tab-pane key="runs" :tab="$t(&quot;customReport.runtimeTabRuns&quot;)">
              <div class="panel-toolbar">
                <span>
                  {{ $t("customReport.runtimeRunsCount",{total:runsPagination.total}) }}
                </span>
                <div class="panel-actions">
                  <a-select v-model="runFormat" style="width: 95px">
                  </a-select>
                  <a-button icon="setting" @click="(event509) => { runParameterVisible=true; }">
                    {{ $t("customReport.runtimeRunParams") }}</a-button>
                    <a-button type="primary" icon="play-circle" :loading="executing" @click="execute">
                      {{ $t("customReport.runtimeExecute") }}</a-button>
                      <a-button icon="reload" :loading="runsLoading" @click="loadRuns">
                        {{ $t("customReport.runtimeRefresh") }}</a-button>
                      </div>
                    </div>
                    <a-table size="small" row-key="uuid" :columns="runColumns" :data-source="runs" :loading="runsLoading" :pagination="runsPagination" @change="changeRunsPage">
                      <template #status="slotProps">
                        <a-tag :color="runColor(slotProps)">
                          {{ runText(slotProps) }}</a-tag>
                        </template>
                        <template #output="slotProps">
                          <template v-if="slotIndex.outputPath">
                            <a @click="(event517) => (download(slotIndex))">
                              {{ $t("customReport.runtimeDownload") }}</a>
                            </template>
                            <template v-else>
                              <span>
                                -</span>
                              </template>
                            </template>
                            <template #error="slotProps">
                              <a-tooltip :title="slotProps?String(slotProps):&quot;&quot;">
                                <span class="run-error">
                                  {{ slotProps?friendlyError(slotProps,"-"):"-" }}</span>
                                </a-tooltip>
                              </template>
                              <template #actions="slotProps">
                                <template v-if="&quot;failed&quot;===slotIndex.status">
                                  <a-button type="link" icon="reload" @click="(event525) => (retry(slotIndex))">
                                    {{ $t("customReport.runtimeRetry") }}</a-button>
                                  </template>
                                  <template v-else>
                                  </template>
                                </template>
                              </a-table>
                            </a-tab-pane>
                            <a-tab-pane key="retention" :tab="$t(&quot;customReport.runtimeTabRetention&quot;)">
                              <div class="retention-form">
                                <div class="retention-row">
                                  <div class="retention-field">
                                    <span class="retention-label">
                                      {{ $t("customReport.runtimeRetentionOutputDays") }}</span>
                                      <a-input-number min="1" max="3650" v-model="retention.outputDays" class="retention-day-input">
                                      </a-input-number>
                                      <span class="retention-unit">
                                        {{ $t("customReport.runtimeDays") }}</span>
                                      </div>
                                      <div class="retention-field">
                                        <span class="retention-label">
                                          {{ $t("customReport.runtimeRetentionRunDays") }}</span>
                                          <a-input-number min="1" max="3650" v-model="retention.runDays" class="retention-day-input">
                                          </a-input-number>
                                          <span class="retention-unit">
                                            {{ $t("customReport.runtimeDays") }}</span>
                                          </div>
                                          <div class="retention-field">
                                            <span class="retention-label">
                                              {{ $t("customReport.runtimeRetentionFillDays") }}</span>
                                              <a-input-number min="1" max="3650" v-model="retention.fillDays" class="retention-day-input">
                                              </a-input-number>
                                              <span class="retention-unit">
                                                {{ $t("customReport.runtimeDays") }}</span>
                                              </div>
                                            </div>
                                            <div class="retention-row">
                                              <a-checkbox v-model="retention.archiveEnabled">
                                                {{ $t("customReport.runtimeArchiveEnabled") }}</a-checkbox>
                                                <a-button type="primary" :loading="retentionSaving" @click="saveRetention">
                                                  {{ $t("customReport.runtimeSavePolicy") }}</a-button>
                                                </div>
                                              </div>
                                            </a-tab-pane>
                                          </a-tabs>
                                          <a-modal :title="$t(&quot;customReport.runtimeRunParams&quot;)" width="min(520px, calc(100vw - 24px))" wrap-class-name="custom-report-dialog" v-model="runParameterVisible" @ok="(event535) => { runParameterVisible=false; }">
                                            <a-form layout="vertical" class="run-parameter-form">
                                              <template v-for="event539 in runParameterDefinitions">
                                                <a-form-item :key="event539.name" :label="event539.label||event539.name" :required="event539.required">
                                                  <template v-if="Array.isArray(event539.options)&&event539.options.length">
                                                    <a-select :mode="&quot;multiselect&quot;===String(event539.type||&quot;&quot;).toLowerCase()?&quot;multiple&quot;:void 0" allow-clear="" v-model="runParameterValues[parameter.name]">
                                                    </a-select>
                                                  </template>
                                                  <template v-else>
                                                    <template v-if="&quot;boolean&quot;===String(event539.type||&quot;&quot;).toLowerCase()">
                                                      <a-switch v-model="runParameterValues[parameter.name]">
                                                      </a-switch>
                                                    </template>
                                                    <template v-else>
                                                      <template v-if="&quot;number&quot;===String(event539.type||&quot;&quot;).toLowerCase()">
                                                        <a-input-number v-model="runParameterValues[parameter.name]" style="width: 100%">
                                                        </a-input-number>
                                                      </template>
                                                      <template v-else>
                                                        <template v-if="[&quot;date&quot;,&quot;datetime&quot;].includes(String(event539.type||&quot;&quot;).toLowerCase())">
                                                          <a-date-picker :show-time="&quot;datetime&quot;===event539.type" :value-format="&quot;datetime&quot;===event539.type?&quot;YYYY-MM-DD HH:mm:ss&quot;:&quot;YYYY-MM-DD&quot;" v-model="runParameterValues[parameter.name]" style="width: 100%">
                                                          </a-date-picker>
                                                        </template>
                                                        <template v-else>
                                                          <a-input v-model="runParameterValues[parameter.name]">
                                                          </a-input>
                                                        </template>
                                                      </template>
                                                    </template>
                                                  </template>
                                                </a-form-item>
                                              </template>
                                              <a-form-item>
                                                <template>
                                                  {{ $t("customReport.runtimeAdvJson")+" " }}
                                                  <a-icon type="question-circle" :title="$t(&quot;customReport.runtimeViewDetail&quot;)" class="json-help-trigger" @click="(event553) => (openJsonHelp(&quot;run&quot;))">
                                                  </a-icon>
                                                </template>
                                                <a-textarea rows="3" :placeholder="$t(&quot;customReport.runtimeAdvJsonPlaceholder&quot;)" v-model="runParametersText">
                                                </a-textarea>
                                              </a-form-item>
                                            </a-form>
                                          </a-modal>
                                          <a-modal :title="editingEvent?$t(&quot;customReport.runtimeEditEvent&quot;):$t(&quot;customReport.runtimeNewEvent&quot;)" :confirm-loading="eventSaving" width="min(640px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="eventVisible" @ok="saveEvent">
                                            <a-form layout="vertical" class="event-form">
                                              <a-row gutter="12">
                                                <a-col span="14">
                                                  <a-form-item :label="$t(&quot;customReport.runtimeEventName&quot;)" required="">
                                                    <a-input v-model="eventDraft.name">
                                                    </a-input>
                                                  </a-form-item>
                                                </a-col>
                                                <a-col span="10">
                                                  <a-form-item :label="$t(&quot;customReport.runtimeEventType&quot;)">
                                                    <a-radio-group v-model="eventDraft.eventType" class="event-type-group">
                                                      <a-radio-button value="output">
                                                        {{ $t("customReport.runtimeEventTypeOutput") }}</a-radio-button>
                                                        <a-radio-button value="fill">
                                                          {{ $t("customReport.runtimeEventTypeFill") }}</a-radio-button>
                                                        </a-radio-group>
                                                      </a-form-item>
                                                    </a-col>
                                                  </a-row>
                                                  <a-row gutter="12">
                                                    <a-col span="8">
                                                      <a-form-item :label="$t(&quot;customReport.runtimeScheduleMode&quot;)">
                                                        <a-select v-model="scheduleMode">
                                                          <a-select-option value="daily">
                                                            {{ $t("customReport.runtimeScheduleDaily") }}</a-select-option>
                                                            <a-select-option value="weekly">
                                                              {{ $t("customReport.runtimeScheduleWeekly") }}</a-select-option>
                                                              <a-select-option value="monthly">
                                                                {{ $t("customReport.runtimeScheduleMonthly") }}</a-select-option>
                                                                <a-select-option value="interval">
                                                                  {{ $t("customReport.runtimeScheduleInterval") }}</a-select-option>
                                                                  <a-select-option value="advanced">
                                                                    {{ $t("customReport.runtimeScheduleAdvanced") }}</a-select-option>
                                                                  </a-select>
                                                                </a-form-item>
                                                              </a-col>
                                                              <a-col span="16">
                                                                <template v-if="&quot;daily&quot;===scheduleMode">
                                                                  <a-form-item :label="$t(&quot;customReport.runtimeScheduleTime&quot;)">
                                                                    <a-input placeholder="08:00" v-model="scheduleTime">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                </template>
                                                                <template v-else>
                                                                  <template v-if="&quot;weekly&quot;===scheduleMode">
                                                                    <a-form-item :label="$t(&quot;customReport.runtimeScheduleTime&quot;)">
                                                                      <a-row gutter="8">
                                                                        <a-col span="13">
                                                                          <a-select mode="multiple" :placeholder="$t(&quot;customReport.runtimeScheduleWeekdays&quot;)" v-model="scheduleWeekdays">
                                                                          </a-select>
                                                                        </a-col>
                                                                        <a-col span="11">
                                                                          <a-input placeholder="08:00" v-model="scheduleTime">
                                                                          </a-input>
                                                                        </a-col>
                                                                      </a-row>
                                                                    </a-form-item>
                                                                  </template>
                                                                  <template v-else>
                                                                    <template v-if="&quot;monthly&quot;===scheduleMode">
                                                                      <a-form-item :label="$t(&quot;customReport.runtimeScheduleTime&quot;)">
                                                                        <a-row gutter="8">
                                                                          <a-col span="11">
                                                                            <a-select show-search="" option-filter-prop="children" v-model="scheduleMonthDay">
                                                                            </a-select>
                                                                          </a-col>
                                                                          <a-col span="13">
                                                                            <a-input placeholder="08:00" v-model="scheduleTime">
                                                                            </a-input>
                                                                          </a-col>
                                                                        </a-row>
                                                                      </a-form-item>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="&quot;interval&quot;===scheduleMode">
                                                                        <a-form-item :label="$t(&quot;customReport.runtimeIntervalSeconds&quot;)">
                                                                          <a-input-number min="1" max="31536000" v-model="eventDraft.intervalSeconds" style="width: 100%">
                                                                          </a-input-number>
                                                                        </a-form-item>
                                                                      </template>
                                                                      <template v-else>
                                                                        <a-form-item :label="$t(&quot;customReport.runtimeCronExpression&quot;)">
                                                                          <a-input :placeholder="$t(&quot;customReport.runtimeCronPlaceholder&quot;)" v-model="eventDraft.cronExpression">
                                                                          </a-input>
                                                                        </a-form-item>
                                                                      </template>
                                                                    </template>
                                                                  </template>
                                                                </template>
                                                              </a-col>
                                                            </a-row>
                                                            <div class="event-form-hint">
                                                              {{ $t("customReport.runtimeScheduleHint") }}</div>
                                                              <a-row gutter="12">
                                                                <a-col span="14">
                                                                  <a-form-item :label="$t(&quot;customReport.runtimeTimeZone&quot;)">
                                                                    <a-select show-search="" allow-clear="" option-filter-prop="children" :dropdown-match-select-width="false" :placeholder="$t(&quot;customReport.runtimeTimeZonePlaceholder&quot;)" v-model="eventDraft.timeZone">
                                                                    </a-select>
                                                                  </a-form-item>
                                                                </a-col>
                                                                <a-col span="10">
                                                                  <a-form-item :label="$t(&quot;customReport.runtimePeriod&quot;)">
                                                                    <a-select :dropdown-match-select-width="false" v-model="eventPeriodOffset">
                                                                      <a-select-option value="0">
                                                                        {{ $t("customReport.runtimePeriodCurrent") }}</a-select-option>
                                                                        <a-select-option :value="-1">
                                                                          {{ $t("customReport.runtimePeriodPrevious") }}</a-select-option>
                                                                          <template v-if="[0,-1].includes(eventPeriodOffset)">
                                                                          </template>
                                                                          <template v-else>
                                                                            <a-select-option :value="eventPeriodOffset">
                                                                              {{ $t("customReport.runtimePeriodOffsetBy",{n:eventPeriodOffset}) }}
                                                                            </a-select-option>
                                                                          </template>
                                                                        </a-select>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                  </a-row>
                                                                  <div class="event-form-hint">
                                                                    {{ $t("customReport.runtimePeriodHint") }}</div>
                                                                    <a-form-item :label="$t(&quot;customReport.runtimeOutputFormat&quot;)">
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
                                                                              <template v-if="&quot;output&quot;===eventDraft.eventType">
                                                                                <a-form-item :label="$t(&quot;customReport.runtimeRecipients&quot;)">
                                                                                  <a-input :placeholder="$t(&quot;customReport.runtimeRecipientsPlaceholder&quot;)" v-model="eventDraft.recipients">
                                                                                  </a-input>
                                                                                </a-form-item>
                                                                              </template>
                                                                              <template v-else>
                                                                              </template>
                                                                              <template v-if="&quot;fill&quot;===eventDraft.eventType">
                                                                                <a-form-item :label="$t(&quot;customReport.runtimeFillOutputFile&quot;)" required="">
                                                                                  <a-input :placeholder="$t(&quot;customReport.runtimeFillOutputFileHint&quot;)" v-model="fillTargetPath">
                                                                                  </a-input>
                                                                                </a-form-item>
                                                                              </template>
                                                                              <template v-else>
                                                                              </template>
                                                                              <a-form-item>
                                                                                <template>
                                                                                  {{ $t("customReport.runtimeEventConfigJson")+" " }}
                                                                                  <a-icon type="question-circle" :title="$t(&quot;customReport.runtimeViewDetail&quot;)" class="json-help-trigger" @click="(event595) => (openJsonHelp(&quot;event&quot;))">
                                                                                  </a-icon>
                                                                                </template>
                                                                                <a-textarea rows="3" :placeholder="$t(&quot;customReport.runtimeEventConfigPlaceholder&quot;)" v-model="eventDraft.config">
                                                                                </a-textarea>
                                                                              </a-form-item>
                                                                              <a-checkbox v-model="eventDraft.enabled">
                                                                                {{ $t("customReport.runtimeEnable") }}</a-checkbox>
                                                                              </a-form>
                                                                            </a-modal>
                                                                            <a-modal :title="$t(&quot;event&quot;===jsonHelpTarget?&quot;customReport.runtimeJsonHelpTitleEvent&quot;:&quot;customReport.runtimeJsonHelpTitleRun&quot;)" footer="" width="min(640px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="jsonHelpVisible">
                                                                              <div class="json-help-body">
                                                                                <template v-if="&quot;event&quot;===jsonHelpTarget">
                                                                                  <h4>
                                                                                    {{ $t("customReport.runtimeJsonPurpose") }}</h4>
                                                                                    <p>
                                                                                      {{ $t("customReport.runtimeJsonPurposeEvent") }}</p>
                                                                                      <h4>
                                                                                        {{ $t("customReport.runtimeJsonFieldDesc") }}</h4>
                                                                                        <ul>
                                                                                          <li>
                                                                                            {{ $t("customReport.runtimeJsonFieldDescEvent1") }}</li>
                                                                                            <li>
                                                                                              {{ $t("customReport.runtimeJsonFieldDescEvent2") }}</li>
                                                                                              <li>
                                                                                                {{ $t("customReport.runtimeJsonFieldDescEvent3") }}</li>
                                                                                              </ul>
                                                                                              <h4>
                                                                                                {{ $t("customReport.runtimeJsonExample") }}</h4>
                                                                                                <template v-if="jsonHelpExampleText">
                                                                                                  <p>
                                                                                                    {{ $t("customReport.runtimeJsonExampleEvent") }}</p>
                                                                                                    <pre>
                                                                                                      {{ jsonHelpExampleText }}</pre>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                      <p>
                                                                                                        {{ $t("customReport.runtimeJsonNoParamsEvent") }}</p>
                                                                                                      </template>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                      <h4>
                                                                                                        {{ $t("customReport.runtimeJsonPurpose") }}</h4>
                                                                                                        <p>
                                                                                                          {{ $t("customReport.runtimeJsonPurposeRun") }}</p>
                                                                                                          <h4>
                                                                                                            {{ $t("customReport.runtimeJsonPriority") }}</h4>
                                                                                                            <p>
                                                                                                              {{ $t("customReport.runtimeJsonPriorityDesc") }}</p>
                                                                                                              <h4>
                                                                                                                {{ $t("customReport.runtimeJsonFieldDesc") }}</h4>
                                                                                                                <ul>
                                                                                                                  <li>
                                                                                                                    {{ $t("customReport.runtimeJsonFieldDescRun1") }}</li>
                                                                                                                    <li>
                                                                                                                      {{ $t("customReport.runtimeJsonFieldDescRun2") }}</li>
                                                                                                                    </ul>
                                                                                                                    <h4>
                                                                                                                      {{ $t("customReport.runtimeJsonExample") }}</h4>
                                                                                                                      <template v-if="jsonHelpExampleText">
                                                                                                                        <p>
                                                                                                                          {{ $t("customReport.runtimeJsonExampleRun") }}</p>
                                                                                                                          <pre>
                                                                                                                            {{ jsonHelpExampleText }}</pre>
                                                                                                                          </template>
                                                                                                                          <template v-else>
                                                                                                                            <p>
                                                                                                                              {{ $t("customReport.runtimeJsonNoParamsRun") }}</p>
                                                                                                                              <pre>
                                                                                                                                { "periodOffset": -1 }</pre>
                                                                                                                              </template>
                                                                                                                            </template>
                                                                                                                            <h4>
                                                                                                                              {{ $t("customReport.runtimeJsonParamDetail") }}</h4>
                                                                                                                              <div class="json-help-params">
                                                                                                                                <div class="json-help-param">
                                                                                                                                  <div class="json-help-param-head">
                                                                                                                                    <b>
                                                                                                                                      {{ $t("customReport.runtimeJsonPeriodOffset") }}</b>
                                                                                                                                      <span class="json-help-param-name">
                                                                                                                                        periodOffset</span>
                                                                                                                                        <a-tag color="cyan" class="json-help-param-tag">
                                                                                                                                          {{ $t("customReport.runtimeJsonBuiltin") }}</a-tag>
                                                                                                                                        </div>
                                                                                                                                        <div class="json-help-param-desc">
                                                                                                                                          {{ $t("customReport.runtimeJsonPeriodOffsetDesc") }}</div>
                                                                                                                                        </div>
                                                                                                                                        <template v-for="event603 in runParameterDefinitions">
                                                                                                                                          <div :key="event603.name" class="json-help-param">
                                                                                                                                            <div class="json-help-param-head">
                                                                                                                                              <b>
                                                                                                                                                {{ event603.label||event603.name }}</b>
                                                                                                                                                <span class="json-help-param-name">
                                                                                                                                                  {{ event603.name }}</span>
                                                                                                                                                  <template v-if="event603.required">
                                                                                                                                                    <a-tag color="red" class="json-help-param-tag">
                                                                                                                                                      {{ $t("customReport.runtimeRequired") }}</a-tag>
                                                                                                                                                    </template>
                                                                                                                                                    <template v-else>
                                                                                                                                                    </template>
                                                                                                                                                  </div>
                                                                                                                                                  <div class="json-help-param-desc">
                                                                                                                                                    {{ $t("customReport.runtimeJsonType")+parameterTypeText(event603.type) }}
                                                                                                                                                    <template v-if="Array.isArray(event603.options)&&event603.options.length">
                                                                                                                                                      {{ "；"+$t("customReport.runtimeJsonOptions")+parameterOptionsText(event603) }}
                                                                                                                                                    </template>
                                                                                                                                                    <template v-else>
                                                                                                                                                    </template>
                                                                                                                                                    <template v-if="void 0!==parameterDefault(event603)&&&quot;&quot;!==parameterDefault(event603)">
                                                                                                                                                      {{ "；"+$t("customReport.runtimeJsonDefault")+parameterDefault(event603) }}
                                                                                                                                                    </template>
                                                                                                                                                    <template v-else>
                                                                                                                                                    </template>
                                                                                                                                                  </div>
                                                                                                                                                </div>
                                                                                                                                              </template>
                                                                                                                                            </div>
                                                                                                                                            <template v-if="runParameterDefinitions.length">
                                                                                                                                            </template>
                                                                                                                                            <template v-else>
                                                                                                                                              <p>
                                                                                                                                                {{ $t("customReport.runtimeJsonNoCustomParams") }}</p>
                                                                                                                                              </template>
                                                                                                                                            </div>
                                                                                                                                          </a-modal>
                                                                                                                                        </a-modal>
</template>

<script>import * as module_152 from "@/utils/modules/53ca.js";
import * as module_153 from "@/utils/modules/2909.js";
import * as module_154 from "@/utils/runtime/c7eb.js";
import * as module_155 from "@/constants/modules/5530.js";
import * as module_156 from "@/utils/runtime/1da1.js";
import * as module_157 from "@/api/services/41b1.js";
import * as module_158 from "@/utils/modules/45d4.js";
import * as module_161 from "@/utils/modules/2877.js";
import * as __inline_41b1 from "@/api/services/41b1.js";
import * as __inline_8ea8 from "@/constants/modules/8ea8.js";
import * as __inline_45d4 from "@/utils/modules/45d4.js";
import * as __inline_2675 from "@/constants/modules/2675.js";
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
      var vm177 = this;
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
        customRender: function (param179, param180) {
          return vm177.scheduleLabel(param180);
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
        customRender: function (param183) {
          return param183 ? new Date(param183).toLocaleString() : "-";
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
        customRender: function (param185) {
          return "".concat(param185 || 0, " ms");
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
      var vm187 = this;
      if (!this.runParameterDefinitions.length) return null;
      var local188 = this.runParameterDefinitions.map(function (param191) {
        return "    ".concat(JSON.stringify(param191.name), ": ").concat(JSON.stringify(vm187.parameterExampleValue(param191)));
      });
      return "event" === this.jsonHelpTarget ? "{\n  \"parameters\": {\n".concat(local188.join(",\n"), "\n  }\n}") : "{\n".concat(local188.join(",\n"), ",\n  \"periodOffset\": -1\n}");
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
    open: function (param193, param194) {
      var vm195 = this;
      return module_156.a(module_154.a().mark(function fn199() {
        return module_154.a().wrap(function (param201) {
          for (;;) switch (param201.prev = param201.next) {
            case 0:
              if (param193) {
                param201.next = 2;
                break;
              }
              return param201.abrupt("return");
            case 2:
              return vm195.requestGeneration += 1, vm195.templateUuid = param193, vm195.templateName = param194 || "", vm195.events = [], vm195.runs = [], vm195.runsPagination = module_155.a(module_155.a({}, vm195.runsPagination), {}, {
                current: 1,
                total: 0
              }), vm195.runParametersText = "", vm195.runParameterVisible = false, vm195.runParameterDefinitions = [], vm195.runParameterValues = {}, vm195.eventVisible = false, vm195.visible = true, param201.next = 16, Promise.all([vm195.loadEvents(), vm195.loadRuns(), vm195.loadRetention(), vm195.loadRunParameters()]);
            case 16:
            case "end":
              return param201.stop();
          }
        }, fn199);
      }))();
    },
    loadRunParameters: function () {
      var vm203 = this;
      return module_156.a(module_154.a().mark(function fn205() {
        var local206, local207, local208, local209, local210, local211;
        return module_154.a().wrap(function (param219) {
          for (;;) switch (param219.prev = param219.next) {
            case 0:
              return local206 = vm203.requestGeneration, param219.prev = 1, param219.next = 4, module_157.p(vm203.templateUuid);
            case 4:
              if (local207 = param219.sent, local206 === vm203.requestGeneration) {
                param219.next = 7;
                break;
              }
              return param219.abrupt("return");
            case 7:
              if ((local208 = local207 && local207.data) && Number(local208.code) === 0 && local208.data) {
                param219.next = 10;
                break;
              }
              return param219.abrupt("return");
            case 10:
              local209 = "string" == typeof local208.data.schema ? JSON.parse(local208.data.schema) : local208.data.schema;
              local210 = Array.isArray(local209 && local209.parameters) ? local209.parameters.filter(function (param221) {
                return param221 && param221.name;
              }) : [];
              local211 = {};
              local210.forEach(function (param223) {
                var local224 = void 0 !== param223.defaultValue ? param223.defaultValue : void 0 !== param223.default ? param223.default : param223.value,
                  local225 = String(param223.type || "").toLowerCase();
                local211[param223.name] = "multiselect" === local225 ? Array.isArray(local224) ? local224 : local224 ? String(local224).split(",").map(function (param229) {
                  return param229.trim();
                }).filter(Boolean) : [] : "boolean" === local225 ? true === local224 || local224 === 1 || "true" === local224 || "1" === local224 : "number" === local225 && void 0 !== local224 && "" !== local224 ? Number(local224) : void 0 !== local224 ? local224 : "";
              });
              vm203.runParameterDefinitions = local210;
              vm203.runParameterValues = local211;
              param219.next = 21;
              break;
            case 18:
              param219.prev = 18;
              param219.t0 = param219.catch(1);
              local206 === vm203.requestGeneration && vm203.$message.warning(vm203.$t("customReport.runtimeParamsLoadFailed"));
            case 21:
            case "end":
              return param219.stop();
          }
        }, fn205, null, [[1, 18]]);
      }))();
    },
    loadEvents: function () {
      var vm231 = this;
      return module_156.a(module_154.a().mark(function fn233() {
        var local234, local235, local236;
        return module_154.a().wrap(function (param241) {
          for (;;) switch (param241.prev = param241.next) {
            case 0:
              return local234 = vm231.requestGeneration, vm231.eventsLoading = true, param241.prev = 2, param241.next = 5, module_157.w(vm231.templateUuid);
            case 5:
              if (local235 = param241.sent, local234 === vm231.requestGeneration) {
                param241.next = 8;
                break;
              }
              return param241.abrupt("return");
            case 8:
              if ((local236 = local235 && local235.data) && Number(local236.code) === 0) {
                param241.next = 11;
                break;
              }
              throw new Error(local236 && local236.error || vm231.$t("customReport.runtimeEventsLoadFailed"));
            case 11:
              vm231.events = Array.isArray(local236.list) ? local236.list : [];
              param241.next = 17;
              break;
            case 14:
              param241.prev = 14;
              param241.t0 = param241.catch(2);
              local234 === vm231.requestGeneration && vm231.$message.error(param241.t0.message || vm231.$t("customReport.runtimeEventsLoadFailed"));
            case 17:
              return param241.prev = 17, local234 === vm231.requestGeneration && (vm231.eventsLoading = false), param241.finish(17);
            case 20:
            case "end":
              return param241.stop();
          }
        }, fn233, null, [[2, 14, 17, 20]]);
      }))();
    },
    loadRuns: function () {
      var vm243 = this;
      return module_156.a(module_154.a().mark(function fn245() {
        var local246, local247, local248;
        return module_154.a().wrap(function (param253) {
          for (;;) switch (param253.prev = param253.next) {
            case 0:
              return local246 = vm243.requestGeneration, vm243.runsLoading = true, param253.prev = 2, param253.next = 5, module_157.y(vm243.templateUuid, vm243.runsPagination.current, vm243.runsPagination.pageSize);
            case 5:
              if (local247 = param253.sent, local246 === vm243.requestGeneration) {
                param253.next = 8;
                break;
              }
              return param253.abrupt("return");
            case 8:
              if ((local248 = local247 && local247.data) && Number(local248.code) === 0) {
                param253.next = 11;
                break;
              }
              throw new Error(local248 && local248.error || vm243.$t("customReport.runtimeRunsLoadFailed"));
            case 11:
              vm243.runs = Array.isArray(local248.list) ? local248.list : [];
              vm243.runsPagination = module_155.a(module_155.a({}, vm243.runsPagination), {}, {
                current: Number(local248.page) || vm243.runsPagination.current,
                pageSize: Number(local248.pageSize) || vm243.runsPagination.pageSize,
                total: Number(local248.total) || 0
              });
              param253.next = 18;
              break;
            case 15:
              param253.prev = 15;
              param253.t0 = param253.catch(2);
              local246 === vm243.requestGeneration && vm243.$message.error(param253.t0.message || vm243.$t("customReport.runtimeRunsLoadFailed"));
            case 18:
              return param253.prev = 18, local246 === vm243.requestGeneration && (vm243.runsLoading = false), param253.finish(18);
            case 21:
            case "end":
              return param253.stop();
          }
        }, fn245, null, [[2, 15, 18, 21]]);
      }))();
    },
    loadRetention: function () {
      var vm255 = this;
      return module_156.a(module_154.a().mark(function fn257() {
        var local258, local259;
        return module_154.a().wrap(function (param263) {
          for (;;) switch (param263.prev = param263.next) {
            case 0:
              return param263.prev = 0, param263.next = 3, module_157.n();
            case 3:
              local258 = param263.sent;
              (local259 = local258 && local258.data) && Number(local259.code) === 0 && local259.data && (vm255.retention = module_155.a(module_155.a({}, vm255.retention), local259.data));
              param263.next = 11;
              break;
            case 8:
              param263.prev = 8;
              param263.t0 = param263.catch(0);
              vm255.$message.error(param263.t0.message || vm255.$t("customReport.runtimeRetentionLoadFailed"));
            case 11:
            case "end":
              return param263.stop();
          }
        }, fn257, null, [[0, 8]]);
      }))();
    },
    loadArchiveDirs: function (param265) {
      var vm266 = this;
      return module_156.a(module_154.a().mark(function fn269() {
        var local270, local271, local272;
        return module_154.a().wrap(function (param277) {
          for (;;) switch (param277.prev = param277.next) {
            case 0:
              return vm266.archiveDirsLoading = true, param277.prev = 1, param277.next = 4, module_157.q(param265 || "");
            case 4:
              if (local270 = param277.sent, (local271 = local270 && local270.data) && Number(local271.code) === 0) {
                param277.next = 8;
                break;
              }
              throw new Error(local271 && local271.error ? local271.error : vm266.$t("customReport.runtimeDirLoadFailed"));
            case 8:
              local272 = local271.data || {};
              vm266.archiveDirs = Array.isArray(local272.dirs) ? local272.dirs : [];
              vm266.archiveParent = local272.parent || "";
              param277.next = 17;
              break;
            case 13:
              param277.prev = 13;
              param277.t0 = param277.catch(1);
              vm266.archiveDirs = [];
              vm266.archiveParent = "";
            case 17:
              return param277.prev = 17, vm266.archiveDirsLoading = false, param277.finish(17);
            case 20:
            case "end":
              return param277.stop();
          }
        }, fn269, null, [[1, 13, 17, 20]]);
      }))();
    },
    changeArchivePath: function (param279) {
      var vm280 = this;
      return module_156.a(module_154.a().mark(function fn283() {
        var local284;
        return module_154.a().wrap(function (param287) {
          for (;;) switch (param287.prev = param287.next) {
            case 0:
              if (void 0 !== param279 && "" !== param279) {
                param287.next = 5;
                break;
              }
              return vm280.retention.archivePath = "", param287.next = 4, vm280.loadArchiveDirs("");
            case 4:
            case 10:
              return param287.abrupt("return");
            case 5:
              if ("__parent__" !== param279) {
                param287.next = 11;
                break;
              }
              return local284 = vm280.archiveParent, vm280.retention.archivePath = "static/customReport" === local284 ? "" : local284, param287.next = 10, vm280.loadArchiveDirs(local284);
            case 11:
              return vm280.retention.archivePath = param279, param287.next = 14, vm280.loadArchiveDirs(param279);
            case 14:
            case "end":
              return param287.stop();
          }
        }, fn283);
      }))();
    },
    changeRunsPage: function (param289) {
      this.runsPagination = module_155.a(module_155.a({}, this.runsPagination), {}, {
        current: param289.current,
        pageSize: param289.pageSize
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
    editEvent: function (param291) {
      var vm292 = this;
      this.editingEvent = true;
      this.eventDraft = module_155.a(module_155.a({}, param291), {}, {
        timeZone: param291.timeZone || "Asia/Shanghai",
        templateUuid: this.templateUuid
      });
      try {
        var local293 = JSON.parse(param291.outputFormats || "[]");
        this.eventFormats = Array.isArray(local293) ? local293.filter(function (param299) {
          return vm292.supportedFormats.includes(param299);
        }) : ["xlsx"];
      } catch (local301) {
        this.eventFormats = ["xlsx"];
      }
      try {
        var local294 = JSON.parse(param291.config || "{}") || {};
        this.fillTargetPath = local294.fill && local294.fill.targetPath || local294.target && local294.target.path || local294.fillTargetPath || local294.targetPath || "";
        this.eventPeriodOffset = Number((local294.parameters || local294).periodOffset) || 0;
      } catch (local303) {
        this.fillTargetPath = "";
        this.eventPeriodOffset = 0;
      }
      this.parseSchedule(param291);
      this.eventVisible = true;
    },
    parseSchedule: function () {
      var local305 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        local306 = Number(local305.intervalSeconds) || 0,
        local307 = String(local305.cronExpression || "").trim().split(/\s+/);
      if (!local305.cronExpression && local306 > 0) this.scheduleMode = "interval";else {
        if (local307.length === 6 && "0" === local307[0] && "*" === local307[3] && "*" === local307[4]) {
          var local308 = "".concat(String(local307[1]).padStart(2, "0"), ":").concat(String(local307[2]).padStart(2, "0")),
            record309 = {
              SUN: 7,
              MON: 1,
              TUE: 2,
              WED: 3,
              THU: 4,
              FRI: 5,
              SAT: 6
            };
          if ("*" === local307[5] && /^\d+$/.test(local307[1]) && /^\d+$/.test(local307[2])) return this.scheduleMode = "daily", void (this.scheduleTime = local308);
          if ("*" !== local307[5]) {
            var local310 = local307[5].split(",").map(function (param317) {
              return /^\d+$/.test(param317) ? Number(param317) === 0 ? 7 : Number(param317) : record309[String(param317).toUpperCase()];
            }).filter(function (param319) {
              return param319 >= 1 && param319 <= 7;
            });
            if (local310.length) return this.scheduleMode = "weekly", this.scheduleWeekdays = module_153.a(new Set(local310)).sort(function (param321, param322) {
              return param321 - param322;
            }), void (this.scheduleTime = local308);
          }
        }
        if (local307.length === 6 && "0" === local307[0] && "*" === local307[5] && "*" === local307[4] && /^\d+$/.test(local307[3]) && /^\d+$/.test(local307[1]) && /^\d+$/.test(local307[2])) return this.scheduleMode = "monthly", this.scheduleMonthDay = Math.min(Math.max(Number(local307[3]), 1), 31), void (this.scheduleTime = "".concat(String(local307[1]).padStart(2, "0"), ":").concat(String(local307[2]).padStart(2, "0")));
        this.scheduleMode = "advanced";
      }
    },
    scheduleLabel: function () {
      var local325 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (!local325.cronExpression && Number(local325.intervalSeconds) > 0) return this.$t("customReport.runtimeScheduleLabelInterval", {
        seconds: local325.intervalSeconds
      });
      var local326 = String(local325.cronExpression || "").trim().split(/\s+/);
      if (local326.length === 6 && "0" === local326[0] && "*" === local326[3] && "*" === local326[4] && /^\d+$/.test(local326[1]) && /^\d+$/.test(local326[2])) {
        var local327 = "".concat(String(local326[1]).padStart(2, "0"), ":").concat(String(local326[2]).padStart(2, "0"));
        if ("*" === local326[5]) return this.$t("customReport.runtimeScheduleLabelDaily", {
          time: local327
        });
        var record328 = {
            1: this.$t("customReport.monday"),
            2: this.$t("customReport.tuesday"),
            3: this.$t("customReport.wednesday"),
            4: this.$t("customReport.thursday"),
            5: this.$t("customReport.friday"),
            6: this.$t("customReport.saturday"),
            0: this.$t("customReport.sunday")
          },
          local329 = local326[5].split(",").map(function (param335) {
            return /^\d+$/.test(param335) ? record328[Number(param335) === 0 ? 0 : Number(param335)] : void 0;
          }).filter(Boolean);
        if (local329.length) return this.$t("customReport.runtimeScheduleLabelWeekly", {
          days: local329.join("、"),
          time: local327
        });
      }
      return local326.length === 6 && "0" === local326[0] && "*" === local326[5] && "*" === local326[4] && /^\d+$/.test(local326[3]) && /^\d+$/.test(local326[1]) && /^\d+$/.test(local326[2]) ? this.$t("customReport.runtimeScheduleLabelMonthly", {
        day: Number(local326[3]),
        time: "".concat(String(local326[1]).padStart(2, "0"), ":").concat(String(local326[2]).padStart(2, "0"))
      }) : local325.cronExpression || this.$t("customReport.runtimeScheduleLabelNone");
    },
    buildSchedule: function () {
      if ("interval" === this.scheduleMode) return Number(this.eventDraft.intervalSeconds) >= 1 ? (this.eventDraft.cronExpression = "", this.eventDraft.intervalSeconds = Math.floor(Number(this.eventDraft.intervalSeconds)), true) : (this.$message.warning(this.$t("customReport.runtimeIntervalInvalid")), false);
      if (this.eventDraft.intervalSeconds = 0, "advanced" === this.scheduleMode) return !!this.eventDraft.cronExpression || (this.$message.warning(this.$t("customReport.runtimeCronInvalid")), false);
      var local337 = /^(\d{1,2}):(\d{1,2})$/.exec(String(this.scheduleTime || ""));
      if (!local337 || Number(local337[1]) > 23 || Number(local337[2]) > 59) return this.$message.warning(this.$t("customReport.runtimeTimeInvalid")), false;
      var local338 = String(Number(local337[2])).padStart(2, "0"),
        local339 = String(Number(local337[1])).padStart(2, "0");
      if ("daily" === this.scheduleMode) return this.eventDraft.cronExpression = "0 ".concat(local338, " ").concat(local339, " * * *"), true;
      if ("weekly" === this.scheduleMode) {
        if (!this.scheduleWeekdays.length) return this.$message.warning(this.$t("customReport.runtimeWeekdayRequired")), false;
        var local340 = module_153.a(new Set(this.scheduleWeekdays)).sort(function (param347, param348) {
          return param347 - param348;
        }).map(function (param351) {
          return param351 === 7 ? 0 : param351;
        }).join(",");
        return this.eventDraft.cronExpression = "0 ".concat(local338, " ").concat(local339, " * * ").concat(local340), true;
      }
      if ("monthly" === this.scheduleMode) {
        var local341 = Math.min(Math.max(Number(this.scheduleMonthDay) || 1, 1), 31);
        return this.eventDraft.cronExpression = "0 ".concat(local338, " ").concat(local339, " ").concat(local341, " * *"), true;
      }
      return true;
    },
    saveEvent: function () {
      var vm353 = this;
      return module_156.a(module_154.a().mark(function fn355() {
        var local356, local357, local358, local359;
        return module_154.a().wrap(function (param365) {
          for (;;) switch (param365.prev = param365.next) {
            case 0:
              if (!vm353.eventSaving) {
                param365.next = 2;
                break;
              }
              return param365.abrupt("return");
            case 2:
              if (vm353.eventDraft.name) {
                param365.next = 5;
                break;
              }
              return vm353.$message.warning(vm353.$t("customReport.runtimeEventNameRequired")), param365.abrupt("return");
            case 5:
              if (vm353.buildSchedule()) {
                param365.next = 7;
                break;
              }
              return param365.abrupt("return");
            case 7:
              if (vm353.eventFormats.length) {
                param365.next = 10;
                break;
              }
              return vm353.$message.warning(vm353.$t("customReport.runtimeOutputFormatRequired")), param365.abrupt("return");
            case 10:
              if ("fill" !== vm353.eventDraft.eventType || vm353.fillTargetPath && !/^(?:[a-z]:|[\\/])|(?:^|[\\/])\.\.(?:[\\/]|$)/i.test(vm353.fillTargetPath)) {
                param365.next = 13;
                break;
              }
              return vm353.$message.warning(vm353.$t("customReport.runtimeFillPathInvalid")), param365.abrupt("return");
            case 13:
              if (!("fill" === vm353.eventDraft.eventType && vm353.eventFormats.length > 1)) {
                param365.next = 16;
                break;
              }
              return vm353.$message.warning(vm353.$t("customReport.runtimeFillMultiFormat")), param365.abrupt("return");
            case 16:
              if (param365.prev = 16, (local356 = vm353.eventDraft.config ? JSON.parse(vm353.eventDraft.config) : {}) && "object" === module_152.a(local356) && !Array.isArray(local356)) {
                param365.next = 20;
                break;
              }
              throw new Error();
            case 20:
              if (void 0 === local356.parameters || local356.parameters && "object" === module_152.a(local356.parameters) && !Array.isArray(local356.parameters)) {
                param365.next = 22;
                break;
              }
              throw new Error();
            case 22:
              param365.next = 28;
              break;
            case 24:
              return param365.prev = 24, param365.t0 = param365.catch(16), vm353.$message.warning(vm353.$t("customReport.runtimeParamInvalid")), param365.abrupt("return");
            case 28:
              if (local356.parameters ? local356.parameters = module_155.a(module_155.a({}, local356.parameters), {}, {
                periodOffset: vm353.eventPeriodOffset
              }) : local356.periodOffset = vm353.eventPeriodOffset, "fill" === vm353.eventDraft.eventType && (local356.fill = module_155.a(module_155.a({}, local356.fill || {}), {}, {
                targetPath: vm353.fillTargetPath
              })), vm353.eventSaving = true, param365.prev = 31, local357 = module_155.a(module_155.a({}, vm353.eventDraft), {}, {
                config: JSON.stringify(local356),
                templateUuid: vm353.templateUuid,
                intervalSeconds: Number(vm353.eventDraft.intervalSeconds) || 0,
                outputFormats: JSON.stringify(vm353.eventFormats)
              }), !vm353.editingEvent) {
                param365.next = 39;
                break;
              }
              return param365.next = 36, module_157.K(vm353.eventDraft.uuid, local357);
            case 36:
              param365.t1 = param365.sent;
              param365.next = 42;
              break;
            case 39:
              return param365.next = 41, module_157.c(local357);
            case 41:
              param365.t1 = param365.sent;
            case 42:
              if (local358 = param365.t1, (local359 = local358 && local358.data) && Number(local359.code) === 0) {
                param365.next = 46;
                break;
              }
              throw new Error(local359 && local359.error || vm353.$t("customReport.runtimeEventSaveFailed"));
            case 46:
              return vm353.eventVisible = false, param365.next = 49, vm353.loadEvents();
            case 49:
              vm353.$emit("changed");
              param365.next = 55;
              break;
            case 52:
              param365.prev = 52;
              param365.t2 = param365.catch(31);
              vm353.$message.error(param365.t2.message || vm353.$t("customReport.runtimeEventSaveFailed"));
            case 55:
              return param365.prev = 55, vm353.eventSaving = false, param365.finish(55);
            case 58:
            case "end":
              return param365.stop();
          }
        }, fn355, null, [[16, 24], [31, 52, 55, 58]]);
      }))();
    },
    toggleEvent: function (param367) {
      var vm368 = this;
      return module_156.a(module_154.a().mark(function fn371() {
        var local372, local373, local374;
        return module_154.a().wrap(function (param379) {
          for (;;) switch (param379.prev = param379.next) {
            case 0:
              if (param367 && !vm368.eventTogglingUuid) {
                param379.next = 2;
                break;
              }
              return param379.abrupt("return");
            case 2:
              return vm368.eventTogglingUuid = param367.uuid, param379.prev = 3, local372 = module_155.a(module_155.a({}, param367), {}, {
                enabled: !param367.enabled,
                templateUuid: vm368.templateUuid
              }), param379.next = 7, module_157.K(param367.uuid, local372);
            case 7:
              if (local373 = param379.sent, (local374 = local373 && local373.data) && Number(local374.code) === 0) {
                param379.next = 11;
                break;
              }
              throw new Error(local374 && local374.error || vm368.$t("customReport.runtimeToggleFailed"));
            case 11:
              return param379.next = 13, vm368.loadEvents();
            case 13:
              vm368.$emit("changed");
              vm368.$message.success(local372.enabled ? vm368.$t("customReport.runtimeEventEnabled") : vm368.$t("customReport.runtimeEventDisabled"));
              param379.next = 20;
              break;
            case 17:
              param379.prev = 17;
              param379.t0 = param379.catch(3);
              vm368.$message.error(param379.t0.message || vm368.$t("customReport.runtimeToggleFailed"));
            case 20:
              return param379.prev = 20, vm368.eventTogglingUuid = "", param379.finish(20);
            case 23:
            case "end":
              return param379.stop();
          }
        }, fn371, null, [[3, 17, 20, 23]]);
      }))();
    },
    removeEvent: function (param381) {
      var vm382 = this;
      return module_156.a(module_154.a().mark(function fn385() {
        var local386, local387;
        return module_154.a().wrap(function (param391) {
          for (;;) switch (param391.prev = param391.next) {
            case 0:
              return param391.prev = 0, param391.next = 3, module_157.g(param381.uuid);
            case 3:
              if (local386 = param391.sent, (local387 = local386 && local386.data) && Number(local387.code) === 0) {
                param391.next = 7;
                break;
              }
              throw new Error(local387 && local387.error ? local387.error : vm382.$t("customReport.runtimeEventDeleteFailed"));
            case 7:
              return param391.next = 9, vm382.loadEvents();
            case 9:
              vm382.$emit("changed");
              param391.next = 15;
              break;
            case 12:
              param391.prev = 12;
              param391.t0 = param391.catch(0);
              vm382.$message.error(param391.t0.message || vm382.$t("customReport.runtimeEventDeleteFailed"));
            case 15:
            case "end":
              return param391.stop();
          }
        }, fn385, null, [[0, 12]]);
      }))();
    },
    retry: function (param393) {
      var vm394 = this;
      return module_156.a(module_154.a().mark(function fn397() {
        var local398, local399;
        return module_154.a().wrap(function (param403) {
          for (;;) switch (param403.prev = param403.next) {
            case 0:
              return param403.prev = 0, param403.next = 3, module_157.F(param393.uuid);
            case 3:
              if (local398 = param403.sent, (local399 = local398 && local398.data) && Number(local399.code) === 0) {
                param403.next = 7;
                break;
              }
              throw new Error(local399 && local399.error ? local399.error : vm394.$t("customReport.runtimeRunRetryFailed"));
            case 7:
              return param403.next = 9, vm394.loadRuns();
            case 9:
              param403.next = 14;
              break;
            case 11:
              param403.prev = 11;
              param403.t0 = param403.catch(0);
              vm394.$message.error(param403.t0.message || vm394.$t("customReport.runtimeRunRetryFailed"));
            case 14:
            case "end":
              return param403.stop();
          }
        }, fn397, null, [[0, 11]]);
      }))();
    },
    download: function (param405) {
      var vm406 = this;
      return module_156.a(module_154.a().mark(function fn409() {
        var local410, local411, local412, local413, local414, local415;
        return module_154.a().wrap(function (param423) {
          for (;;) switch (param423.prev = param423.next) {
            case 0:
              return param423.prev = 0, param423.next = 3, module_157.j(param405.uuid);
            case 3:
              local410 = param423.sent;
              local411 = local410.data instanceof Blob ? local410.data : new Blob([local410.data]);
              local412 = window.URL.createObjectURL(local411);
              (local413 = document.createElement("a")).href = local412;
              local414 = vm406.templateName || vm406.templateUuid;
              local415 = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
              local413.download = "".concat(local414, "_").concat(local415, ".").concat(param405.outputFormat || "xlsx");
              document.body.appendChild(local413);
              local413.click();
              document.body.removeChild(local413);
              window.setTimeout(function () {
                return window.URL.revokeObjectURL(local412);
              }, 0);
              param423.next = 20;
              break;
            case 17:
              param423.prev = 17;
              param423.t0 = param423.catch(0);
              vm406.$message.error(vm406.$t("customReport.runtimeRunDownloadFailed"));
            case 20:
            case "end":
              return param423.stop();
          }
        }, fn409, null, [[0, 17]]);
      }))();
    },
    execute: function () {
      var vm425 = this;
      return module_156.a(module_154.a().mark(function fn427() {
        var local428, local429, local430, local431;
        return module_154.a().wrap(function (param437) {
          for (;;) switch (param437.prev = param437.next) {
            case 0:
              if (!vm425.executing) {
                param437.next = 2;
                break;
              }
              return param437.abrupt("return");
            case 2:
              if (local428 = {}, !vm425.runParametersText) {
                param437.next = 14;
                break;
              }
              if (param437.prev = 4, (local428 = JSON.parse(vm425.runParametersText)) && "object" === module_152.a(local428) && !Array.isArray(local428)) {
                param437.next = 8;
                break;
              }
              throw new Error();
            case 8:
              param437.next = 14;
              break;
            case 10:
              return param437.prev = 10, param437.t0 = param437.catch(4), vm425.$message.warning(vm425.$t("customReport.runtimeParamInvalid")), param437.abrupt("return");
            case 14:
              param437.prev = 14;
              local429 = module_158.b({}, vm425.runParameterDefinitions, module_155.a(module_155.a({}, vm425.runParameterValues), local428));
              param437.next = 23;
              break;
            case 18:
              return param437.prev = 18, param437.t1 = param437.catch(14), vm425.$message.warning(param437.t1.message || vm425.$t("customReport.runtimeParamLoading")), vm425.runParameterVisible = true, param437.abrupt("return");
            case 23:
              return vm425.executing = true, param437.prev = 24, param437.next = 27, module_157.k(vm425.templateUuid, {
                format: vm425.runFormat,
                parameters: local429
              });
            case 27:
              if (local430 = param437.sent, (local431 = local430 && local430.data) && Number(local431.code) === 0) {
                param437.next = 31;
                break;
              }
              throw new Error(vm425.friendlyError(local431 && local431.error, vm425.$t("customReport.runtimeRunFailed")));
            case 31:
              vm425.$message.success(vm425.$t("customReport.runtimeRunGenerateSuccess"));
              param437.next = 37;
              break;
            case 34:
              param437.prev = 34;
              param437.t2 = param437.catch(24);
              vm425.$message.error(vm425.friendlyError(param437.t2, vm425.$t("customReport.runtimeRunGenerateFailed")));
            case 37:
              return param437.prev = 37, vm425.executing = false, vm425.runsPagination.current = 1, param437.next = 42, vm425.loadRuns();
            case 42:
              return param437.finish(37);
            case 43:
            case "end":
              return param437.stop();
          }
        }, fn427, null, [[4, 10], [14, 18], [24, 34, 37, 43]]);
      }))();
    },
    saveRetention: function () {
      var vm439 = this;
      return module_156.a(module_154.a().mark(function fn441() {
        var local442, local443, local444;
        return module_154.a().wrap(function (param449) {
          for (;;) switch (param449.prev = param449.next) {
            case 0:
              return vm439.retentionSaving = true, param449.prev = 1, local442 = module_155.a(module_155.a({}, vm439.retention), {}, {
                archivePath: ""
              }), param449.next = 5, module_157.M(local442);
            case 5:
              if (local443 = param449.sent, (local444 = local443 && local443.data) && Number(local444.code) === 0) {
                param449.next = 9;
                break;
              }
              throw new Error(local444 && local444.error ? local444.error : vm439.$t("customReport.runtimeRetentionSaveFailed"));
            case 9:
              vm439.$message.success(vm439.$t("customReport.runtimeRetentionSaveSuccess"));
              param449.next = 15;
              break;
            case 12:
              param449.prev = 12;
              param449.t0 = param449.catch(1);
              vm439.$message.error(param449.t0.message || vm439.$t("customReport.runtimeRetentionSaveFailed"));
            case 15:
              return param449.prev = 15, vm439.retentionSaving = false, param449.finish(15);
            case 18:
            case "end":
              return param449.stop();
          }
        }, fn441, null, [[1, 12, 15, 18]]);
      }))();
    },
    runColor: function (param451) {
      return "success" === param451 ? "green" : "running" === param451 ? "blue" : "red";
    },
    runText: function (param453) {
      return "success" === param453 ? this.$t("customReport.runtimeRunStatusSuccess") : "running" === param453 ? this.$t("customReport.runtimeRunStatusRunning") : this.$t("customReport.runtimeRunStatusFailed");
    },
    friendlyError: function (param455, param456) {
      var local457 = param455 && param455.message || param455 || "";
      if (/published version/i.test(local457)) return this.$t("customReport.runtimeRunNotPublished");
      var local458 = local457.match(/more than the configured (\d+) detail rows/i);
      return local458 ? this.$t("customReport.runtimeRunLimitExceeded", {
        limit: local458[1]
      }) : local457 || param456;
    },
    openJsonHelp: function (param463) {
      this.jsonHelpTarget = param463;
      this.jsonHelpVisible = true;
    },
    parameterTypeText: function (param465) {
      var local466 = String(param465 || "text").toLowerCase();
      return {
        text: this.$t("customReport.parameterTypeText"),
        number: this.$t("customReport.parameterTypeNumber"),
        boolean: this.$t("customReport.parameterTypeBoolean"),
        date: this.$t("customReport.parameterTypeDate"),
        datetime: this.$t("customReport.parameterTypeDatetime"),
        select: this.$t("customReport.parameterTypeSelect"),
        multiselect: this.$t("customReport.parameterTypeMultiselect")
      }[local466] || this.$t("customReport.parameterTypeText");
    },
    parameterOptionsText: function (param469) {
      return param469.options.map(function (param471) {
        return param471 && "object" === module_152.a(param471) ? String(void 0 !== param471.label ? param471.label : param471.value) : String(param471);
      }).join("、");
    },
    parameterDefault: function (param473) {
      return void 0 !== param473.defaultValue ? param473.defaultValue : param473.default;
    },
    parameterExampleValue: function (param475) {
      var local476 = String(param475.type || "text").toLowerCase(),
        local477 = Array.isArray(param475.options) && param475.options.length ? param475.options[0] && "object" === module_152.a(param475.options[0]) ? param475.options[0].value : param475.options[0] : void 0,
        local478 = this.parameterDefault(param475);
      return "number" === local476 ? "number" == typeof local478 ? local478 : 100 : "boolean" === local476 ? "boolean" != typeof local478 || local478 : "date" === local476 ? "string" == typeof local478 && local478 ? local478 : "2026-10-23" : "datetime" === local476 ? "string" == typeof local478 && local478 ? local478 : "2026-10-23 08:00:00" : "multiselect" === local476 ? [void 0 !== local477 ? local477 : this.$t("customReport.parameterValueOptionOne")] : "select" === local476 ? void 0 !== local477 ? local477 : "string" == typeof local478 && local478 ? local478 : this.$t("customReport.parameterValueOptionOne") : "string" == typeof local478 && local478 ? local478 : this.$t("customReport.parameterValueExample");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-6b2ec940.css"></style>
<style src="@/styles/chunks/chunk-195292e5.css"></style>
