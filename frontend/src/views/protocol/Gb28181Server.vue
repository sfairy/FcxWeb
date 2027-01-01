<template>

<a-card>
  <a-spin :spinning="messageShowLoad">
    <a-tabs default-active-key="basic" size="large">
      <a-tab-pane key="basic">
        <template #tab><span >
          {{ $t('SystemParams.GB28181Server.TabBasic') }}</span></template>
          <a-form class="gb28181-form" layout="vertical">
            <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.Enable')">
              <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="gb28181Server.enable">
              </a-switch>
            </a-form-item>
            <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.EnableTip')">
              <span style="color: #999">
                {{ $t('SystemParams.GB28181Server.EnableTipDesc') }}</span>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.SIPIP')">
                <a-input v-model:value="gb28181Server.sipIp">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.SIPPort')">
                <a-input-number style="width: 100%" :min="1" :max="65535" v-model:value="gb28181Server.sipPort">
                </a-input-number>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.ServerID')">
                <a-input :placeholder="$t('SystemParams.GB28181Server.ServerIDTip')" v-model:value="gb28181Server.serverId">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.Realm')">
                <a-input :placeholder="$t('SystemParams.GB28181Server.RealmTip')" v-model:value="gb28181Server.realm">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.UserName')">
                <a-input v-model:value="gb28181Server.username">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.Password')">
                <a-input type="password" v-model:value="gb28181Server.password">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.RegisterExpire')">
                <a-input-number style="width: 100%" :min="60" v-model:value="gb28181Server.registerExpire">
                </a-input-number>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.KeepaliveFactor')">
                <a-input-number style="width: 100%" :min="1" :max="10" v-model:value="gb28181Server.keepaliveFactor">
                </a-input-number>
              </a-form-item>
            </a-form>
          </a-tab-pane>
          <a-tab-pane key="media">
            <template #tab><span >
              {{ $t('SystemParams.GB28181Server.TabMedia') }}</span></template>
              <a-form class="gb28181-form" layout="vertical">
                <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.MediaIP')">
                  <a-input :placeholder="$t('SystemParams.GB28181Server.MediaIPTip')" v-model:value="gb28181Server.mediaIp">
                  </a-input>
                </a-form-item>
                <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.MediaPortRange')">
                  <a-row :gutter="8">
                    <a-col :span="11">
                      <a-input-number style="width: 100%" :min="1" :max="65535" v-model:value="gb28181Server.mediaPortStart">
                      </a-input-number>
                    </a-col>
                    <a-col style="text-align: center" :span="2">
                      ~</a-col>
                      <a-col :span="11">
                        <a-input-number style="width: 100%" :min="1" :max="65535" v-model:value="gb28181Server.mediaPortEnd">
                        </a-input-number>
                      </a-col>
                    </a-row>
                  </a-form-item>
                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.InviteMode')">
                    <a-select v-model:value="gb28181Server.inviteMode">
                      <a-select-option value="ondemand">
                        {{ $t('SystemParams.GB28181Server.InviteOnDemand') }}</a-select-option>
                        <a-select-option value="auto">
                          {{ $t('SystemParams.GB28181Server.InviteAuto') }}</a-select-option>
                        </a-select>
                      </a-form-item>
                      <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.HTTPFLVPrefix')">
                        <a-input v-model:value="gb28181Server.httpFlvPrefix">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.RecordEnable')">
                        <a-switch v-model:checked="gb28181Server.recordEnable">
                        </a-switch>
                      </a-form-item>
                    </a-form>
                  </a-tab-pane>
                  <a-tab-pane key="compat">
                    <template #tab><span >
                      {{ $t('SystemParams.GB28181Server.TabCompat') }}</span></template>
                      <a-form class="gb28181-form" layout="vertical">
                        <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.SIPTransport')">
                          <a-select v-model:value="gb28181Server.sipTransport">
                            <a-select-option value="both">
                              UDP + TCP</a-select-option>
                              <a-select-option value="udp">
                                UDP</a-select-option>
                                <a-select-option value="tcp">
                                  TCP</a-select-option>
                                </a-select>
                              </a-form-item>
                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.SIPVersion')">
                                <a-select v-model:value="gb28181Server.sipVersion">
                                  <a-select-option value="auto">
                                    Auto</a-select-option>
                                    <a-select-option value="2016">
                                      GB/T 28181-2016</a-select-option>
                                      <a-select-option value="2022">
                                        GB/T 28181-2022</a-select-option>
                                      </a-select>
                                    </a-form-item>
                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.ReplayGuard')">
                                      <a-switch v-model:checked="gb28181Server.replayGuard">
                                      </a-switch>
                                    </a-form-item>
                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.AllowIPs')">
                                      <a-input :placeholder="$t('SystemParams.GB28181Server.AllowIPsTip')" v-model:value="allowIpsText">
                                      </a-input>
                                    </a-form-item>
                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.MediaTransport')">
                                      <a-select v-model:value="gb28181Server.mediaTransport">
                                        <a-select-option value="AUTO">
                                          AUTO</a-select-option>
                                          <a-select-option value="UDP">
                                            UDP</a-select-option>
                                            <a-select-option value="TCP-PASSIVE">
                                              TCP-PASSIVE</a-select-option>
                                              <a-select-option value="TCP-ACTIVE">
                                                TCP-ACTIVE</a-select-option>
                                              </a-select>
                                            </a-form-item>
                                            <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.AudioEnable')">
                                              <a-switch v-model:checked="gb28181Server.audioEnable">
                                              </a-switch>
                                            </a-form-item>
                                            <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.GOPCache')">
                                              <a-switch v-model:checked="gb28181Server.gopCache">
                                              </a-switch>
                                            </a-form-item>
                                          </a-form>
                                        </a-tab-pane>
                                        <a-tab-pane key="outputs">
                                          <template #tab><span >
                                            {{ $t('SystemParams.GB28181Server.TabOutputs') }}</span></template>
                                            <a-form class="gb28181-form" layout="vertical">
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.WSEnable')">
                                                <a-switch v-model:checked="gb28181Server.wsEnable">
                                                </a-switch>
                                              </a-form-item>
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.HLOSEnable')">
                                                <a-switch v-model:checked="gb28181Server.hlosEnable">
                                                </a-switch>
                                              </a-form-item>
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.RTMPEnable')">
                                                <a-switch v-model:checked="gb28181Server.rtmpEnable">
                                                </a-switch>
                                              </a-form-item>
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.WebRTCEnable')">
                                                <a-switch v-model:checked="gb28181Server.webrtcEnable">
                                                </a-switch>
                                              </a-form-item>
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.RTMPListenAddr')">
                                                <a-input placeholder=":1935" v-model:value="gb28181Server.rtmpListenAddr">
                                                </a-input>
                                              </a-form-item>
                                              <a-divider orientation="left">
                                                {{ $t('SystemParams.GB28181Server.GroupToken') }}</a-divider>
                                                <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.PlayTokenTTL')">
                                                  <a-input-number style="width: 100%" :min="0" v-model:value="gb28181Server.playTokenTTL">
                                                  </a-input-number>
                                                </a-form-item>
                                                <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.PlayTokenSecret')">
                                                  <a-input type="password" v-model:value="gb28181Server.playTokenSecret">
                                                  </a-input>
                                                </a-form-item>
                                              </a-form>
                                            </a-tab-pane>
                                            <a-tab-pane key="ops">
                                              <template #tab><span >
                                                {{ $t('SystemParams.GB28181Server.TabOps') }}</span></template>
                                                <a-form class="gb28181-form" layout="vertical">
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.PersistPath')">
                                                    <a-input v-model:value="gb28181Server.persistPath">
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.TraceEnable')">
                                                    <a-switch v-model:checked="gb28181Server.traceEnable">
                                                    </a-switch>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.LogEnable')">
                                                    <a-switch v-model:checked="gb28181Server.logEnable">
                                                    </a-switch>
                                                    <span style="margin-left: 8px; color: #999">
                                                      {{ $t('SystemParams.GB28181Server.LogEnableTip') }}</span>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.RecordPlan')">
                                                    <a-switch v-model:checked="gb28181Server.recordPlan">
                                                    </a-switch>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.RecordRetainDay')">
                                                    <a-input-number style="width: 100%" :min="1" v-model:value="gb28181Server.recordRetainDay">
                                                    </a-input-number>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.ControlAckWait')">
                                                    <a-input-number style="width: 100%" :min="1" v-model:value="gb28181Server.controlAckWait">
                                                    </a-input-number>
                                                  </a-form-item>
                                                </a-form>
                                              </a-tab-pane>
                                              <a-tab-pane key="cascade">
                                                <template #tab><span >
                                                  {{ $t('SystemParams.GB28181Server.TabCascade') }}</span></template>
                                                  <a-form class="gb28181-form" layout="vertical">
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadeEnable')">
                                                      <a-switch v-model:checked="gb28181Server.cascade.enable">
                                                      </a-switch>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadeName')">
                                                      <a-input :placeholder="$t('SystemParams.GB28181Server.CascadeNameTip')" v-model:value="gb28181Server.cascade.name">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadeManufacturer')">
                                                      <a-input :placeholder="$t('SystemParams.GB28181Server.CascadeManufacturerTip')" v-model:value="gb28181Server.cascade.manufacturer">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.ParentID')">
                                                      <a-input :placeholder="$t('SystemParams.GB28181Server.TwentyDigits')" v-model:value="gb28181Server.cascade.parentId">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.ParentAddr')">
                                                      <a-row :gutter="8">
                                                        <a-col :span="16">
                                                          <a-input :placeholder="$t('SystemParams.GB28181Server.ParentIPTip')" v-model:value="gb28181Server.cascade.parentIp">
                                                          </a-input>
                                                        </a-col>
                                                        <a-col :span="8">
                                                          <a-input-number style="width: 100%" :min="1" :max="65535" v-model:value="gb28181Server.cascade.parentPort">
                                                          </a-input-number>
                                                        </a-col>
                                                      </a-row>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadeServerID')">
                                                      <a-input :placeholder="$t('SystemParams.GB28181Server.TwentyDigits')" v-model:value="gb28181Server.cascade.serverId">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadeRealm')">
                                                      <a-input :placeholder="$t('SystemParams.GB28181Server.TenDigits')" v-model:value="gb28181Server.cascade.realm">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadeUserName')">
                                                      <a-input v-model:value="gb28181Server.cascade.username">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadePassword')">
                                                      <a-input type="password" v-model:value="gb28181Server.cascade.password">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CatalogCycle')">
                                                      <a-input-number style="width: 100%" :min="10" v-model:value="gb28181Server.cascade.catalogCycle">
                                                      </a-input-number>
                                                    </a-form-item>
                                                  </a-form>
                                                </a-tab-pane>
                                                <a-tab-pane key="status">
                                                  <template #tab><span >
                                                    {{ $t('SystemParams.GB28181Server.TabStatus') }}</span></template>
                                                    <div class="gb28181-form">
                                                      <a-form layout="vertical">
                                                        <a-form-item :label-col="labelCol" :wrapper-col="{span:20}" :label="$t('SystemParams.GB28181Server.Status')">
                                                          <a-tag :color="gbServerStatus.running?'green':'red'">
                                                            {{ gbServerStatus.running?$t('SystemParams.GB28181Server.Running'):$t('SystemParams.GB28181Server.Stopped') }}
                                                          </a-tag>
                                                          <span style="margin-left: 12px">
                                                            {{ $t('SystemParams.GB28181Server.OnlineDevices') }}: {{ health.onlineDevices||0 }} / {{ health.totalDevices||0 }}
                                                          </span>
                                                          <template v-if="!gbServerStatus.running&amp;&amp;gbServerStatus.lastError">
                                                            <div style="color: #f5222d; margin-top: 4px">
                                                              {{ $t('SystemParams.GB28181Server.StartError') }}: {{ gbServerStatus.lastError }}
                                                            </div>
                                                          </template>
                                                          <div style="color: #999; margin-top: 4px">
                                                            {{ $t('SystemParams.GB28181Server.HealthSummary') }}: {{ health.sipAddr||'-' }} ({{ health.sipProtocol||'-' }}) · {{ $t('SystemParams.GB28181Server.ActiveSessions') }}: {{ health.activeSessions||0 }} · {{ $t('SystemParams.GB28181Server.Streams') }}: {{ (health.streams||[]).length }} · {{ $t('SystemParams.GB28181Server.CascadeStatus') }}: {{ cascadeState }}
                                                          </div>
                                                          <template v-if="health.cascade&amp;&amp;health.cascade.lastError">
                                                            <div style="color: #f5222d; margin-top: 4px">
                                                              {{ $t('SystemParams.GB28181Server.CascadeError') }}: {{ health.cascade.lastError }}
                                                            </div>
                                                          </template>
                                                        </a-form-item>
                                                      </a-form>
                                                      <div style="color: #999; margin-top: 8px">
                                                        {{ $t('SystemParams.GB28181Server.StatusTip') }}</div>
                                                      </div>
                                                    </a-tab-pane>
                                                  </a-tabs>
                                                  <a-divider style="margin: 12px 0">
                                                  </a-divider>
                                                  <div class="gb28181-form" style="padding-top: 0">
                                                    <a-button type="primary" @click="SaveSystemGB28181Server">
                                                      {{ $t('AlarmTips.Save') }}</a-button>
                                                    </div>
                                                  </a-spin>
                                                </a-card>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "GB28181ServerConfig" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const messageShowLoad = __ref(undefined);
const labelCol = __ref(undefined);
const wrapperCol = __ref(undefined);
const allowIpsText = __ref(undefined);
const gb28181Server = __ref(undefined);
const gbServerStatus = __ref(undefined);
const gbServerStatusTimer = __ref(undefined);
const gbHealthLoading = __ref(undefined);
const gbVisibilityHandler = __ref(undefined);
const health = __computed(function () {
  return sfcVm.gbServerStatus && sfcVm.gbServerStatus.health || {};
});
const cascadeState = __computed(function () {
  var cascadeValue = sfcVm.health.cascade;
  if (!cascadeValue) return "-";
  var selectedValue = void 0 !== cascadeValue.enabled ? cascadeValue.enabled : cascadeValue.Enabled,
    selectedValueSecondary = void 0 !== cascadeValue.registered ? cascadeValue.registered : cascadeValue.Registered;
  return selectedValue ? selectedValueSecondary ? "OK" : "Registering" : "Disabled";
});
function loadGB28181ServerStatus(fieldValueSecondary) {
  var componentInstanceSecondary = sfcVm;
  sfcVm.gbHealthLoading || !fieldValueSecondary && "undefined" != typeof document && document.hidden || (sfcVm.gbHealthLoading = true, systemApi.getGb28181ServerHealth().then(function (response?: DynamicValue) {
    var selectedValueTertiary = response && void 0 !== response.data ? response.data : response;
    if (selectedValueTertiary && selectedValueTertiary.code === 0 && selectedValueTertiary.result) {
      var resultValue = selectedValueTertiary.result;
      componentInstanceSecondary.gbServerStatus = {
        running: !!resultValue.running,
        lastError: componentInstanceSecondary.gbServerStatus.lastError,
        onlineDevices: resultValue.onlineDevices || 0,
        health: resultValue
      };
      resultValue.running ? componentInstanceSecondary.gbServerStatus.lastError = "" : componentInstanceSecondary.loadGB28181LastError();
    }
  }).catch(function () {}).then(function () {
    componentInstanceSecondary.gbHealthLoading = false;
  }));
}
function loadGB28181LastError() {
  var componentInstanceTertiary = sfcVm;
  systemApi.getGb28181ServerStatus({
    channelLimit: 1
  }).then(function (responseSecondary?: DynamicValue) {
    var selectedValueQuaternary = responseSecondary && void 0 !== responseSecondary.data ? responseSecondary.data : responseSecondary;
    selectedValueQuaternary && selectedValueQuaternary.code === 0 && selectedValueQuaternary.result && (componentInstanceTertiary.gbServerStatus.lastError = selectedValueQuaternary.result.lastError || "");
  }).catch(function () {});
}
function GetSystemGB28181Server() {
  var componentInstanceQuaternary = sfcVm;
  sfcVm.messageShowLoad = true;
  systemApi.getGb28181ServerData().then(function (responseTertiary?: DynamicValue) {
    if (componentInstanceQuaternary.messageShowLoad = false, responseTertiary && responseTertiary.data && responseTertiary.data.code === 0 && responseTertiary.data.result) {
      var resultValueSecondary = responseTertiary.data.result,
        gb28181ServerValue = componentInstanceQuaternary.gb28181Server;
      gb28181ServerValue.enable = true === resultValueSecondary.enable;
      gb28181ServerValue.sipIp = resultValueSecondary.sipIp || "0.0.0.0";
      gb28181ServerValue.sipPort = resultValueSecondary.sipPort || 5060;
      gb28181ServerValue.serverId = resultValueSecondary.serverId || "";
      gb28181ServerValue.realm = resultValueSecondary.realm || "";
      gb28181ServerValue.username = resultValueSecondary.username || "";
      gb28181ServerValue.password = resultValueSecondary.password || "";
      gb28181ServerValue.mediaIp = resultValueSecondary.mediaIp || "";
      gb28181ServerValue.mediaPortStart = resultValueSecondary.mediaPortStart || 58200;
      gb28181ServerValue.mediaPortEnd = resultValueSecondary.mediaPortEnd || 59200;
      gb28181ServerValue.inviteMode = resultValueSecondary.inviteMode || "ondemand";
      gb28181ServerValue.registerExpire = resultValueSecondary.registerExpire || 3600;
      gb28181ServerValue.keepaliveFactor = resultValueSecondary.keepaliveFactor || 3;
      gb28181ServerValue.recordEnable = true === resultValueSecondary.recordEnable;
      gb28181ServerValue.recordPath = resultValueSecondary.recordPath || "./record";
      gb28181ServerValue.httpFlvPrefix = resultValueSecondary.httpFlvPrefix || "/gb28181/hdl/";
      gb28181ServerValue.sipTransport = resultValueSecondary.sipTransport || "both";
      gb28181ServerValue.sipVersion = resultValueSecondary.sipVersion || "auto";
      gb28181ServerValue.replayGuard = false !== resultValueSecondary.replayGuard;
      componentInstanceQuaternary.allowIpsText = Array.isArray(resultValueSecondary.allowIps) ? resultValueSecondary.allowIps.join(", ") : "";
      gb28181ServerValue.mediaTransport = resultValueSecondary.mediaTransport || "AUTO";
      gb28181ServerValue.audioEnable = false !== resultValueSecondary.audioEnable;
      gb28181ServerValue.gopCache = false !== resultValueSecondary.gopCache;
      gb28181ServerValue.wsEnable = true === resultValueSecondary.wsEnable;
      gb28181ServerValue.hlosEnable = true === resultValueSecondary.hlosEnable;
      gb28181ServerValue.rtmpEnable = true === resultValueSecondary.rtmpEnable;
      gb28181ServerValue.webrtcEnable = true === resultValueSecondary.webrtcEnable;
      gb28181ServerValue.rtmpListenAddr = resultValueSecondary.rtmpListenAddr || "";
      gb28181ServerValue.playTokenTTL = resultValueSecondary.playTokenTTL || 0;
      gb28181ServerValue.playTokenSecret = resultValueSecondary.playTokenSecret || "";
      gb28181ServerValue.persistPath = resultValueSecondary.persistPath || "./conf/gb28181Server.persist.json";
      gb28181ServerValue.traceEnable = true === resultValueSecondary.traceEnable;
      gb28181ServerValue.logEnable = true === resultValueSecondary.logEnable;
      gb28181ServerValue.recordPlan = true === resultValueSecondary.recordPlan;
      gb28181ServerValue.recordRetainDay = resultValueSecondary.recordRetainDay || 7;
      gb28181ServerValue.controlAckWait = resultValueSecondary.controlAckWait || 5;
      var selectedValueQuinary = resultValueSecondary.cascade || {};
      gb28181ServerValue.cascade = {
        enable: true === selectedValueQuinary.enable,
        name: selectedValueQuinary.name || "",
        manufacturer: selectedValueQuinary.manufacturer || "",
        parentId: selectedValueQuinary.parentId || "",
        parentIp: selectedValueQuinary.parentIp || "",
        parentPort: selectedValueQuinary.parentPort || 5060,
        serverId: selectedValueQuinary.serverId || "",
        realm: selectedValueQuinary.realm || "",
        username: selectedValueQuinary.username || "",
        password: selectedValueQuinary.password || "",
        catalogCycle: selectedValueQuinary.catalogCycle || 60
      };
    } else responseTertiary && responseTertiary.data && responseTertiary.data.result && __message.error(String(responseTertiary.data.result), 5);
  }).catch(function (itemValue?: DynamicValue) {
    componentInstanceQuaternary.messageShowLoad = false;
    __message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
  });
}
function SaveSystemGB28181Server() {
  var componentInstanceQuinary = sfcVm,
    gb28181ServerValue2 = componentInstanceQuinary.gb28181Server,
    cascadeValueSecondary = gb28181ServerValue2.cascade;
  if (cascadeValueSecondary.enable) {
    var handleAction = function (currentValue?: DynamicValue, fieldValue?: DynamicValue) {
      return new RegExp("^\\d{" + fieldValue + "}$").test(currentValue || "");
    };
    if (!(handleAction(cascadeValueSecondary.parentId, 20) && handleAction(cascadeValueSecondary.serverId, 20) && handleAction(cascadeValueSecondary.realm, 10) && cascadeValueSecondary.parentIp)) return void __message.error(componentInstanceQuinary.$t("SystemParams.GB28181Server.CascadeInvalid"), 5);
  }
  var enableRecord: Record<string, DynamicValue> = {
    enable: gb28181ServerValue2.enable,
    sipIp: gb28181ServerValue2.sipIp,
    sipPort: parseInt(gb28181ServerValue2.sipPort),
    serverId: gb28181ServerValue2.serverId,
    realm: gb28181ServerValue2.realm,
    username: gb28181ServerValue2.username,
    password: gb28181ServerValue2.password,
    mediaIp: gb28181ServerValue2.mediaIp,
    mediaPortStart: parseInt(gb28181ServerValue2.mediaPortStart),
    mediaPortEnd: parseInt(gb28181ServerValue2.mediaPortEnd),
    inviteMode: gb28181ServerValue2.inviteMode,
    registerExpire: parseInt(gb28181ServerValue2.registerExpire),
    keepaliveFactor: parseInt(gb28181ServerValue2.keepaliveFactor),
    recordEnable: gb28181ServerValue2.recordEnable,
    recordPath: gb28181ServerValue2.recordPath,
    httpFlvPrefix: gb28181ServerValue2.httpFlvPrefix,
    sipTransport: gb28181ServerValue2.sipTransport,
    sipVersion: gb28181ServerValue2.sipVersion,
    replayGuard: gb28181ServerValue2.replayGuard,
    allowIps: (componentInstanceQuinary.allowIpsText || "").split(/[,，\s]+/).filter(Boolean),
    mediaTransport: gb28181ServerValue2.mediaTransport,
    audioEnable: gb28181ServerValue2.audioEnable,
    gopCache: gb28181ServerValue2.gopCache,
    wsEnable: gb28181ServerValue2.wsEnable,
    hlosEnable: gb28181ServerValue2.hlosEnable,
    rtmpEnable: gb28181ServerValue2.rtmpEnable,
    webrtcEnable: gb28181ServerValue2.webrtcEnable,
    rtmpListenAddr: gb28181ServerValue2.rtmpListenAddr,
    playTokenTTL: parseInt(gb28181ServerValue2.playTokenTTL) || 0,
    playTokenSecret: gb28181ServerValue2.playTokenSecret,
    persistPath: gb28181ServerValue2.persistPath,
    traceEnable: gb28181ServerValue2.traceEnable,
    logEnable: gb28181ServerValue2.logEnable,
    recordPlan: gb28181ServerValue2.recordPlan,
    recordRetainDay: parseInt(gb28181ServerValue2.recordRetainDay) || 7,
    controlAckWait: parseInt(gb28181ServerValue2.controlAckWait) || 5,
    cascade: {
      enable: cascadeValueSecondary.enable,
      name: cascadeValueSecondary.name || "",
      manufacturer: cascadeValueSecondary.manufacturer || "",
      parentId: cascadeValueSecondary.parentId,
      parentIp: cascadeValueSecondary.parentIp,
      parentPort: parseInt(cascadeValueSecondary.parentPort),
      serverId: cascadeValueSecondary.serverId,
      realm: cascadeValueSecondary.realm,
      username: cascadeValueSecondary.username,
      password: cascadeValueSecondary.password,
      catalogCycle: parseInt(cascadeValueSecondary.catalogCycle)
    }
  };
  sfcVm.messageShowLoad = true;
  systemApi.saveGb28181ServerData(enableRecord).then(function (responseQuaternary?: DynamicValue) {
    if (componentInstanceQuinary.messageShowLoad = false, responseQuaternary && responseQuaternary.data && responseQuaternary.data.code === 0) {
      __message.success(componentInstanceQuinary.$t("NetWork.SystemNetwork.SaveSuccess"), 3);
      componentInstanceQuinary.loadGB28181ServerStatus();
    } else {
      var selectedValueSenary = responseQuaternary && responseQuaternary.data && responseQuaternary.data.result ? responseQuaternary.data.result : "";
      __message.error(selectedValueSenary || componentInstanceQuinary.$t("NetWork.SystemNetwork.SaveFailed"), 5);
    }
  }).catch(function (entryValue?: DynamicValue) {
    componentInstanceQuinary.messageShowLoad = false;
    __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
  });
}
const __state: Record<string, DynamicValue> = {
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get labelCol() {return labelCol.value;},
  set labelCol(v: DynamicValue) {labelCol.value = v;},
  get wrapperCol() {return wrapperCol.value;},
  set wrapperCol(v: DynamicValue) {wrapperCol.value = v;},
  get allowIpsText() {return allowIpsText.value;},
  set allowIpsText(v: DynamicValue) {allowIpsText.value = v;},
  get gb28181Server() {return gb28181Server.value;},
  set gb28181Server(v: DynamicValue) {gb28181Server.value = v;},
  get gbServerStatus() {return gbServerStatus.value;},
  set gbServerStatus(v: DynamicValue) {gbServerStatus.value = v;},
  get gbServerStatusTimer() {return gbServerStatusTimer.value;},
  set gbServerStatusTimer(v: DynamicValue) {gbServerStatusTimer.value = v;},
  get gbHealthLoading() {return gbHealthLoading.value;},
  set gbHealthLoading(v: DynamicValue) {gbHealthLoading.value = v;},
  get gbVisibilityHandler() {return gbVisibilityHandler.value;},
  set gbVisibilityHandler(v: DynamicValue) {gbVisibilityHandler.value = v;},
  get form() {return form;},
  get health() {return health.value;},
  get cascadeState() {return cascadeState.value;},
  loadGB28181ServerStatus: loadGB28181ServerStatus,
  loadGB28181LastError: loadGB28181LastError,
  GetSystemGB28181Server: GetSystemGB28181Server,
  SaveSystemGB28181Server: SaveSystemGB28181Server
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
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
messageShowLoad.value = false;
labelCol.value = {
  span: 4
};
wrapperCol.value = {
  span: 14
};
allowIpsText.value = "";
gb28181Server.value = {
  enable: true,
  sipIp: "0.0.0.0",
  sipPort: 5060,
  serverId: "34020000002000000001",
  realm: "3402000000",
  username: "",
  password: "",
  mediaIp: "",
  mediaPortStart: 58200,
  mediaPortEnd: 59200,
  inviteMode: "ondemand",
  registerExpire: 3600,
  keepaliveFactor: 3,
  recordEnable: false,
  recordPath: "./record",
  httpFlvPrefix: "/gb28181/hdl/",
  sipTransport: "both",
  sipVersion: "auto",
  replayGuard: true,
  mediaTransport: "AUTO",
  audioEnable: true,
  gopCache: true,
  wsEnable: false,
  hlosEnable: false,
  rtmpEnable: false,
  webrtcEnable: false,
  rtmpListenAddr: "",
  playTokenTTL: 0,
  playTokenSecret: "",
  persistPath: "./conf/gb28181Server.persist.json",
  traceEnable: false,
  logEnable: false,
  recordPlan: false,
  recordRetainDay: 7,
  controlAckWait: 5,
  cascade: {
    enable: false,
    name: "ISM级联平台",
    manufacturer: "ISM",
    parentId: "",
    parentIp: "",
    parentPort: 5060,
    serverId: "",
    realm: "",
    username: "",
    password: "",
    catalogCycle: 60
  }
};
gbServerStatus.value = {
  running: false,
  lastError: "",
  onlineDevices: 0,
  health: {}
};
gbServerStatusTimer.value = null;
gbHealthLoading.value = false;
gbVisibilityHandler.value = null;
__onBeforeUnmount(function () {
  sfcVm.gbServerStatusTimer && (clearInterval(sfcVm.gbServerStatusTimer), sfcVm.gbServerStatusTimer = null);
  sfcVm.gbVisibilityHandler && "undefined" != typeof document && (document.removeEventListener("visibilitychange", sfcVm.gbVisibilityHandler), sfcVm.gbVisibilityHandler = null);
});
(() => {
  var componentInstance = sfcVm;
  sfcVm.GetSystemGB28181Server();
  sfcVm.loadGB28181ServerStatus(true);
  sfcVm.gbServerStatusTimer = setInterval(function () {
    return componentInstance.loadGB28181ServerStatus();
  }, 15000);
  sfcVm.gbVisibilityHandler = function () {
    "undefined" == typeof document || document.hidden || componentInstance.loadGB28181ServerStatus(true);
  };
  "undefined" != typeof document && document.addEventListener("visibilitychange", sfcVm.gbVisibilityHandler);
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/protocol/Gb28181Server.css"></style>
