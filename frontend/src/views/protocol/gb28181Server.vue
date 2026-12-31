<template>
<a-card>
  <a-spin :spinning="messageShowLoad">
    <a-tabs default-active-key="basic" size="large">
      <a-tab-pane key="basic">
        <span slot="tab">
          {{ $t('SystemParams.GB28181Server.TabBasic') }}</span>
          <a-form class="gb28181-form" layout="vertical">
            <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.Enable')">
              <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="gb28181Server.enable">
              </a-switch>
            </a-form-item>
            <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.EnableTip')">
              <span style="color: #999">
                {{ $t('SystemParams.GB28181Server.EnableTipDesc') }}</span>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.SIPIP')">
                <a-input v-model="gb28181Server.sipIp">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.SIPPort')">
                <a-input-number style="width: 100%" :min="1" :max="65535" v-model="gb28181Server.sipPort">
                </a-input-number>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.ServerID')">
                <a-input :placeholder="$t('SystemParams.GB28181Server.ServerIDTip')" v-model="gb28181Server.serverId">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.Realm')">
                <a-input :placeholder="$t('SystemParams.GB28181Server.RealmTip')" v-model="gb28181Server.realm">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.UserName')">
                <a-input v-model="gb28181Server.username">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.Password')">
                <a-input type="password" v-model="gb28181Server.password">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.RegisterExpire')">
                <a-input-number style="width: 100%" :min="60" v-model="gb28181Server.registerExpire">
                </a-input-number>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.KeepaliveFactor')">
                <a-input-number style="width: 100%" :min="1" :max="10" v-model="gb28181Server.keepaliveFactor">
                </a-input-number>
              </a-form-item>
            </a-form>
          </a-tab-pane>
          <a-tab-pane key="media">
            <span slot="tab">
              {{ $t('SystemParams.GB28181Server.TabMedia') }}</span>
              <a-form class="gb28181-form" layout="vertical">
                <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.MediaIP')">
                  <a-input :placeholder="$t('SystemParams.GB28181Server.MediaIPTip')" v-model="gb28181Server.mediaIp">
                  </a-input>
                </a-form-item>
                <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.MediaPortRange')">
                  <a-row :gutter="8">
                    <a-col :span="11">
                      <a-input-number style="width: 100%" :min="1" :max="65535" v-model="gb28181Server.mediaPortStart">
                      </a-input-number>
                    </a-col>
                    <a-col style="text-align: center" :span="2">
                      ~</a-col>
                      <a-col :span="11">
                        <a-input-number style="width: 100%" :min="1" :max="65535" v-model="gb28181Server.mediaPortEnd">
                        </a-input-number>
                      </a-col>
                    </a-row>
                  </a-form-item>
                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.InviteMode')">
                    <a-select v-model="gb28181Server.inviteMode">
                      <a-select-option value="ondemand">
                        {{ $t('SystemParams.GB28181Server.InviteOnDemand') }}</a-select-option>
                        <a-select-option value="auto">
                          {{ $t('SystemParams.GB28181Server.InviteAuto') }}</a-select-option>
                        </a-select>
                      </a-form-item>
                      <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.HTTPFLVPrefix')">
                        <a-input v-model="gb28181Server.httpFlvPrefix">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.RecordEnable')">
                        <a-switch v-model="gb28181Server.recordEnable">
                        </a-switch>
                      </a-form-item>
                    </a-form>
                  </a-tab-pane>
                  <a-tab-pane key="compat">
                    <span slot="tab">
                      {{ $t('SystemParams.GB28181Server.TabCompat') }}</span>
                      <a-form class="gb28181-form" layout="vertical">
                        <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.SIPTransport')">
                          <a-select v-model="gb28181Server.sipTransport">
                            <a-select-option value="both">
                              UDP + TCP</a-select-option>
                              <a-select-option value="udp">
                                UDP</a-select-option>
                                <a-select-option value="tcp">
                                  TCP</a-select-option>
                                </a-select>
                              </a-form-item>
                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.SIPVersion')">
                                <a-select v-model="gb28181Server.sipVersion">
                                  <a-select-option value="auto">
                                    Auto</a-select-option>
                                    <a-select-option value="2016">
                                      GB/T 28181-2016</a-select-option>
                                      <a-select-option value="2022">
                                        GB/T 28181-2022</a-select-option>
                                      </a-select>
                                    </a-form-item>
                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.ReplayGuard')">
                                      <a-switch v-model="gb28181Server.replayGuard">
                                      </a-switch>
                                    </a-form-item>
                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.AllowIPs')">
                                      <a-input :placeholder="$t('SystemParams.GB28181Server.AllowIPsTip')" v-model="allowIpsText">
                                      </a-input>
                                    </a-form-item>
                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.MediaTransport')">
                                      <a-select v-model="gb28181Server.mediaTransport">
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
                                              <a-switch v-model="gb28181Server.audioEnable">
                                              </a-switch>
                                            </a-form-item>
                                            <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.GOPCache')">
                                              <a-switch v-model="gb28181Server.gopCache">
                                              </a-switch>
                                            </a-form-item>
                                          </a-form>
                                        </a-tab-pane>
                                        <a-tab-pane key="outputs">
                                          <span slot="tab">
                                            {{ $t('SystemParams.GB28181Server.TabOutputs') }}</span>
                                            <a-form class="gb28181-form" layout="vertical">
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.WSEnable')">
                                                <a-switch v-model="gb28181Server.wsEnable">
                                                </a-switch>
                                              </a-form-item>
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.HLOSEnable')">
                                                <a-switch v-model="gb28181Server.hlosEnable">
                                                </a-switch>
                                              </a-form-item>
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.RTMPEnable')">
                                                <a-switch v-model="gb28181Server.rtmpEnable">
                                                </a-switch>
                                              </a-form-item>
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.WebRTCEnable')">
                                                <a-switch v-model="gb28181Server.webrtcEnable">
                                                </a-switch>
                                              </a-form-item>
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.RTMPListenAddr')">
                                                <a-input placeholder=":1935" v-model="gb28181Server.rtmpListenAddr">
                                                </a-input>
                                              </a-form-item>
                                              <a-divider orientation="left">
                                                {{ $t('SystemParams.GB28181Server.GroupToken') }}</a-divider>
                                                <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.PlayTokenTTL')">
                                                  <a-input-number style="width: 100%" :min="0" v-model="gb28181Server.playTokenTTL">
                                                  </a-input-number>
                                                </a-form-item>
                                                <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.PlayTokenSecret')">
                                                  <a-input type="password" v-model="gb28181Server.playTokenSecret">
                                                  </a-input>
                                                </a-form-item>
                                              </a-form>
                                            </a-tab-pane>
                                            <a-tab-pane key="ops">
                                              <span slot="tab">
                                                {{ $t('SystemParams.GB28181Server.TabOps') }}</span>
                                                <a-form class="gb28181-form" layout="vertical">
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.PersistPath')">
                                                    <a-input v-model="gb28181Server.persistPath">
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.TraceEnable')">
                                                    <a-switch v-model="gb28181Server.traceEnable">
                                                    </a-switch>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.LogEnable')">
                                                    <a-switch v-model="gb28181Server.logEnable">
                                                    </a-switch>
                                                    <span style="margin-left: 8px; color: #999">
                                                      {{ $t('SystemParams.GB28181Server.LogEnableTip') }}</span>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.RecordPlan')">
                                                    <a-switch v-model="gb28181Server.recordPlan">
                                                    </a-switch>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.RecordRetainDay')">
                                                    <a-input-number style="width: 100%" :min="1" v-model="gb28181Server.recordRetainDay">
                                                    </a-input-number>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.ControlAckWait')">
                                                    <a-input-number style="width: 100%" :min="1" v-model="gb28181Server.controlAckWait">
                                                    </a-input-number>
                                                  </a-form-item>
                                                </a-form>
                                              </a-tab-pane>
                                              <a-tab-pane key="cascade">
                                                <span slot="tab">
                                                  {{ $t('SystemParams.GB28181Server.TabCascade') }}</span>
                                                  <a-form class="gb28181-form" layout="vertical">
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadeEnable')">
                                                      <a-switch v-model="gb28181Server.cascade.enable">
                                                      </a-switch>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadeName')">
                                                      <a-input :placeholder="$t('SystemParams.GB28181Server.CascadeNameTip')" v-model="gb28181Server.cascade.name">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadeManufacturer')">
                                                      <a-input :placeholder="$t('SystemParams.GB28181Server.CascadeManufacturerTip')" v-model="gb28181Server.cascade.manufacturer">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.ParentID')">
                                                      <a-input :placeholder="$t('SystemParams.GB28181Server.TwentyDigits')" v-model="gb28181Server.cascade.parentId">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.ParentAddr')">
                                                      <a-row :gutter="8">
                                                        <a-col :span="16">
                                                          <a-input :placeholder="$t('SystemParams.GB28181Server.ParentIPTip')" v-model="gb28181Server.cascade.parentIp">
                                                          </a-input>
                                                        </a-col>
                                                        <a-col :span="8">
                                                          <a-input-number style="width: 100%" :min="1" :max="65535" v-model="gb28181Server.cascade.parentPort">
                                                          </a-input-number>
                                                        </a-col>
                                                      </a-row>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadeServerID')">
                                                      <a-input :placeholder="$t('SystemParams.GB28181Server.TwentyDigits')" v-model="gb28181Server.cascade.serverId">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadeRealm')">
                                                      <a-input :placeholder="$t('SystemParams.GB28181Server.TenDigits')" v-model="gb28181Server.cascade.realm">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadeUserName')">
                                                      <a-input v-model="gb28181Server.cascade.username">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CascadePassword')">
                                                      <a-input type="password" v-model="gb28181Server.cascade.password">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181Server.CatalogCycle')">
                                                      <a-input-number style="width: 100%" :min="10" v-model="gb28181Server.cascade.catalogCycle">
                                                      </a-input-number>
                                                    </a-form-item>
                                                  </a-form>
                                                </a-tab-pane>
                                                <a-tab-pane key="status">
                                                  <span slot="tab">
                                                    {{ $t('SystemParams.GB28181Server.TabStatus') }}</span>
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

<script>import * as systemApi from "@/api/services/systemApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "GB28181ServerConfig",
  data: function () {
    return {
      messageShowLoad: false,
      labelCol: {
        span: 4
      },
      wrapperCol: {
        span: 14
      },
      allowIpsText: "",
      gb28181Server: {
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
      },
      gbServerStatus: {
        running: false,
        lastError: "",
        onlineDevices: 0,
        health: {}
      },
      gbServerStatusTimer: null,
      gbHealthLoading: false,
      gbVisibilityHandler: null
    };
  },
  computed: {
    health: function () {
      return this.gbServerStatus && this.gbServerStatus.health || {};
    },
    cascadeState: function () {
      var cascadeValue = this.health.cascade;
      if (!cascadeValue) return "-";
      var selectedValue = void 0 !== cascadeValue.enabled ? cascadeValue.enabled : cascadeValue.Enabled,
        selectedValue2 = void 0 !== cascadeValue.registered ? cascadeValue.registered : cascadeValue.Registered;
      return selectedValue ? selectedValue2 ? "OK" : "Registering" : "Disabled";
    }
  },
  created: function () {
    var componentInstance = this;
    this.GetSystemGB28181Server();
    this.loadGB28181ServerStatus(true);
    this.gbServerStatusTimer = setInterval(function () {
      return componentInstance.loadGB28181ServerStatus();
    }, 15000);
    this.gbVisibilityHandler = function () {
      "undefined" == typeof document || document.hidden || componentInstance.loadGB28181ServerStatus(true);
    };
    "undefined" != typeof document && document.addEventListener("visibilitychange", this.gbVisibilityHandler);
  },
  beforeDestroy: function () {
    this.gbServerStatusTimer && (clearInterval(this.gbServerStatusTimer), this.gbServerStatusTimer = null);
    this.gbVisibilityHandler && "undefined" != typeof document && (document.removeEventListener("visibilitychange", this.gbVisibilityHandler), this.gbVisibilityHandler = null);
  },
  methods: {
    loadGB28181ServerStatus: function (value) {
      var componentInstance2 = this;
      this.gbHealthLoading || !value && "undefined" != typeof document && document.hidden || (this.gbHealthLoading = true, systemApi.getGb28181ServerHealth().then(function (response) {
        var selectedValue3 = response && void 0 !== response.data ? response.data : response;
        if (selectedValue3 && selectedValue3.code === 0 && selectedValue3.result) {
          var resultValue = selectedValue3.result;
          componentInstance2.gbServerStatus = {
            running: !!resultValue.running,
            lastError: componentInstance2.gbServerStatus.lastError,
            onlineDevices: resultValue.onlineDevices || 0,
            health: resultValue
          };
          resultValue.running ? componentInstance2.gbServerStatus.lastError = "" : componentInstance2.loadGB28181LastError();
        }
      }).catch(function () {}).then(function () {
        componentInstance2.gbHealthLoading = false;
      }));
    },
    loadGB28181LastError: function () {
      var componentInstance3 = this;
      systemApi.getGb28181ServerStatus({
        channelLimit: 1
      }).then(function (response2) {
        var selectedValue4 = response2 && void 0 !== response2.data ? response2.data : response2;
        selectedValue4 && selectedValue4.code === 0 && selectedValue4.result && (componentInstance3.gbServerStatus.lastError = selectedValue4.result.lastError || "");
      }).catch(function () {});
    },
    GetSystemGB28181Server: function () {
      var componentInstance4 = this;
      this.messageShowLoad = true;
      systemApi.getGb28181ServerData().then(function (response3) {
        if (componentInstance4.messageShowLoad = false, response3 && response3.data && response3.data.code === 0 && response3.data.result) {
          var resultValue2 = response3.data.result,
            gb28181ServerValue = componentInstance4.gb28181Server;
          gb28181ServerValue.enable = true === resultValue2.enable;
          gb28181ServerValue.sipIp = resultValue2.sipIp || "0.0.0.0";
          gb28181ServerValue.sipPort = resultValue2.sipPort || 5060;
          gb28181ServerValue.serverId = resultValue2.serverId || "";
          gb28181ServerValue.realm = resultValue2.realm || "";
          gb28181ServerValue.username = resultValue2.username || "";
          gb28181ServerValue.password = resultValue2.password || "";
          gb28181ServerValue.mediaIp = resultValue2.mediaIp || "";
          gb28181ServerValue.mediaPortStart = resultValue2.mediaPortStart || 58200;
          gb28181ServerValue.mediaPortEnd = resultValue2.mediaPortEnd || 59200;
          gb28181ServerValue.inviteMode = resultValue2.inviteMode || "ondemand";
          gb28181ServerValue.registerExpire = resultValue2.registerExpire || 3600;
          gb28181ServerValue.keepaliveFactor = resultValue2.keepaliveFactor || 3;
          gb28181ServerValue.recordEnable = true === resultValue2.recordEnable;
          gb28181ServerValue.recordPath = resultValue2.recordPath || "./record";
          gb28181ServerValue.httpFlvPrefix = resultValue2.httpFlvPrefix || "/gb28181/hdl/";
          gb28181ServerValue.sipTransport = resultValue2.sipTransport || "both";
          gb28181ServerValue.sipVersion = resultValue2.sipVersion || "auto";
          gb28181ServerValue.replayGuard = false !== resultValue2.replayGuard;
          componentInstance4.allowIpsText = Array.isArray(resultValue2.allowIps) ? resultValue2.allowIps.join(", ") : "";
          gb28181ServerValue.mediaTransport = resultValue2.mediaTransport || "AUTO";
          gb28181ServerValue.audioEnable = false !== resultValue2.audioEnable;
          gb28181ServerValue.gopCache = false !== resultValue2.gopCache;
          gb28181ServerValue.wsEnable = true === resultValue2.wsEnable;
          gb28181ServerValue.hlosEnable = true === resultValue2.hlosEnable;
          gb28181ServerValue.rtmpEnable = true === resultValue2.rtmpEnable;
          gb28181ServerValue.webrtcEnable = true === resultValue2.webrtcEnable;
          gb28181ServerValue.rtmpListenAddr = resultValue2.rtmpListenAddr || "";
          gb28181ServerValue.playTokenTTL = resultValue2.playTokenTTL || 0;
          gb28181ServerValue.playTokenSecret = resultValue2.playTokenSecret || "";
          gb28181ServerValue.persistPath = resultValue2.persistPath || "./conf/gb28181Server.persist.json";
          gb28181ServerValue.traceEnable = true === resultValue2.traceEnable;
          gb28181ServerValue.logEnable = true === resultValue2.logEnable;
          gb28181ServerValue.recordPlan = true === resultValue2.recordPlan;
          gb28181ServerValue.recordRetainDay = resultValue2.recordRetainDay || 7;
          gb28181ServerValue.controlAckWait = resultValue2.controlAckWait || 5;
          var selectedValue5 = resultValue2.cascade || {};
          gb28181ServerValue.cascade = {
            enable: true === selectedValue5.enable,
            name: selectedValue5.name || "",
            manufacturer: selectedValue5.manufacturer || "",
            parentId: selectedValue5.parentId || "",
            parentIp: selectedValue5.parentIp || "",
            parentPort: selectedValue5.parentPort || 5060,
            serverId: selectedValue5.serverId || "",
            realm: selectedValue5.realm || "",
            username: selectedValue5.username || "",
            password: selectedValue5.password || "",
            catalogCycle: selectedValue5.catalogCycle || 60
          };
        } else response3 && response3.data && response3.data.result && componentInstance4.$message.error(String(response3.data.result), 5);
      }).catch(function (itemValue) {
        componentInstance4.messageShowLoad = false;
        componentInstance4.$message.error(componentInstance4.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemGB28181Server: function () {
      var componentInstance5 = this,
        gb28181ServerValue2 = componentInstance5.gb28181Server,
        cascadeValue2 = gb28181ServerValue2.cascade;
      if (cascadeValue2.enable) {
        var handleAction = function (currentValue, fieldValue) {
          return new RegExp("^\\d{" + fieldValue + "}$").test(currentValue || "");
        };
        if (!(handleAction(cascadeValue2.parentId, 20) && handleAction(cascadeValue2.serverId, 20) && handleAction(cascadeValue2.realm, 10) && cascadeValue2.parentIp)) return void componentInstance5.$message.error(componentInstance5.$t("SystemParams.GB28181Server.CascadeInvalid"), 5);
      }
      var enableRecord = {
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
        allowIps: (componentInstance5.allowIpsText || "").split(/[,，\s]+/).filter(Boolean),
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
          enable: cascadeValue2.enable,
          name: cascadeValue2.name || "",
          manufacturer: cascadeValue2.manufacturer || "",
          parentId: cascadeValue2.parentId,
          parentIp: cascadeValue2.parentIp,
          parentPort: parseInt(cascadeValue2.parentPort),
          serverId: cascadeValue2.serverId,
          realm: cascadeValue2.realm,
          username: cascadeValue2.username,
          password: cascadeValue2.password,
          catalogCycle: parseInt(cascadeValue2.catalogCycle)
        }
      };
      this.messageShowLoad = true;
      systemApi.saveGb28181ServerData(enableRecord).then(function (response4) {
        if (componentInstance5.messageShowLoad = false, response4 && response4.data && response4.data.code === 0) {
          componentInstance5.$message.success(componentInstance5.$t("NetWork.SystemNetwork.SaveSuccess"), 3);
          componentInstance5.loadGB28181ServerStatus();
        } else {
          var selectedValue6 = response4 && response4.data && response4.data.result ? response4.data.result : "";
          componentInstance5.$message.error(selectedValue6 || componentInstance5.$t("NetWork.SystemNetwork.SaveFailed"), 5);
        }
      }).catch(function (entryValue) {
        componentInstance5.messageShowLoad = false;
        componentInstance5.$message.error(componentInstance5.$t("loginPage.serverError"), 3);
      });
    }
  }
};</script>
<style>
.gb28181-form[data-v-88d6c7ca]{padding:20px 24px 8px;max-width:920px}.gb28181-form .ant-form-item[data-v-88d6c7ca]{margin-bottom:18px}
</style>
