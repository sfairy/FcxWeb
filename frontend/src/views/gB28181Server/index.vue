<template>
<a-card>
  <a-spin :spinning="messageShowLoad">
    <a-tabs default-active-key="basic" size="large">
      <a-tab-pane key="basic">
        <span slot="tab">
          {{ $t("SystemParams.GB28181Server.TabBasic") }}</span>
          <a-form layout="vertical" class="gb28181-form">
            <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.Enable&quot;)">
              <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="gb28181Server.enable">
              </a-switch>
            </a-form-item>
            <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.EnableTip&quot;)">
              <span style="color: #999">
                {{ $t("SystemParams.GB28181Server.EnableTipDesc") }}</span>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.SIPIP&quot;)">
                <a-input v-model="gb28181Server.sipIp">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.SIPPort&quot;)">
                <a-input-number min="1" max="65535" v-model="gb28181Server.sipPort" style="width: 100%">
                </a-input-number>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.ServerID&quot;)">
                <a-input :placeholder="$t(&quot;SystemParams.GB28181Server.ServerIDTip&quot;)" v-model="gb28181Server.serverId">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.Realm&quot;)">
                <a-input :placeholder="$t(&quot;SystemParams.GB28181Server.RealmTip&quot;)" v-model="gb28181Server.realm">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.UserName&quot;)">
                <a-input v-model="gb28181Server.username">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.Password&quot;)">
                <a-input type="password" v-model="gb28181Server.password">
                </a-input>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.RegisterExpire&quot;)">
                <a-input-number min="60" v-model="gb28181Server.registerExpire" style="width: 100%">
                </a-input-number>
              </a-form-item>
              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.KeepaliveFactor&quot;)">
                <a-input-number min="1" max="10" v-model="gb28181Server.keepaliveFactor" style="width: 100%">
                </a-input-number>
              </a-form-item>
            </a-form>
          </a-tab-pane>
          <a-tab-pane key="media">
            <span slot="tab">
              {{ $t("SystemParams.GB28181Server.TabMedia") }}</span>
              <a-form layout="vertical" class="gb28181-form">
                <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.MediaIP&quot;)">
                  <a-input :placeholder="$t(&quot;SystemParams.GB28181Server.MediaIPTip&quot;)" v-model="gb28181Server.mediaIp">
                  </a-input>
                </a-form-item>
                <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.MediaPortRange&quot;)">
                  <a-row gutter="8">
                    <a-col span="11">
                      <a-input-number min="1" max="65535" v-model="gb28181Server.mediaPortStart" style="width: 100%">
                      </a-input-number>
                    </a-col>
                    <a-col span="2" style="text-align: center">
                      ~</a-col>
                      <a-col span="11">
                        <a-input-number min="1" max="65535" v-model="gb28181Server.mediaPortEnd" style="width: 100%">
                        </a-input-number>
                      </a-col>
                    </a-row>
                  </a-form-item>
                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.InviteMode&quot;)">
                    <a-select v-model="gb28181Server.inviteMode">
                      <a-select-option value="ondemand">
                        {{ $t("SystemParams.GB28181Server.InviteOnDemand") }}</a-select-option>
                        <a-select-option value="auto">
                          {{ $t("SystemParams.GB28181Server.InviteAuto") }}</a-select-option>
                        </a-select>
                      </a-form-item>
                      <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.HTTPFLVPrefix&quot;)">
                        <a-input v-model="gb28181Server.httpFlvPrefix">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.RecordEnable&quot;)">
                        <a-switch v-model="gb28181Server.recordEnable">
                        </a-switch>
                      </a-form-item>
                      <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.RecordPath&quot;)">
                        <a-input v-model="gb28181Server.recordPath">
                        </a-input>
                      </a-form-item>
                    </a-form>
                  </a-tab-pane>
                  <a-tab-pane key="compat">
                    <span slot="tab">
                      {{ $t("SystemParams.GB28181Server.TabCompat") }}</span>
                      <a-form layout="vertical" class="gb28181-form">
                        <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.SIPTransport&quot;)">
                          <a-select v-model="gb28181Server.sipTransport">
                            <a-select-option value="both">
                              UDP + TCP</a-select-option>
                              <a-select-option value="udp">
                                UDP</a-select-option>
                                <a-select-option value="tcp">
                                  TCP</a-select-option>
                                </a-select>
                              </a-form-item>
                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.SIPVersion&quot;)">
                                <a-select v-model="gb28181Server.sipVersion">
                                  <a-select-option value="auto">
                                    Auto</a-select-option>
                                    <a-select-option value="2016">
                                      GB/T 28181-2016</a-select-option>
                                      <a-select-option value="2022">
                                        GB/T 28181-2022</a-select-option>
                                      </a-select>
                                    </a-form-item>
                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.ReplayGuard&quot;)">
                                      <a-switch v-model="gb28181Server.replayGuard">
                                      </a-switch>
                                    </a-form-item>
                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.AllowIPs&quot;)">
                                      <a-input :placeholder="$t(&quot;SystemParams.GB28181Server.AllowIPsTip&quot;)" v-model="allowIpsText">
                                      </a-input>
                                    </a-form-item>
                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.MediaTransport&quot;)">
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
                                            <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.AudioEnable&quot;)">
                                              <a-switch v-model="gb28181Server.audioEnable">
                                              </a-switch>
                                            </a-form-item>
                                            <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.GOPCache&quot;)">
                                              <a-switch v-model="gb28181Server.gopCache">
                                              </a-switch>
                                            </a-form-item>
                                          </a-form>
                                        </a-tab-pane>
                                        <a-tab-pane key="outputs">
                                          <span slot="tab">
                                            {{ $t("SystemParams.GB28181Server.TabOutputs") }}</span>
                                            <a-form layout="vertical" class="gb28181-form">
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.WSEnable&quot;)">
                                                <a-switch v-model="gb28181Server.wsEnable">
                                                </a-switch>
                                              </a-form-item>
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.HLOSEnable&quot;)">
                                                <a-switch v-model="gb28181Server.hlosEnable">
                                                </a-switch>
                                              </a-form-item>
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.RTMPEnable&quot;)">
                                                <a-switch v-model="gb28181Server.rtmpEnable">
                                                </a-switch>
                                              </a-form-item>
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.WebRTCEnable&quot;)">
                                                <a-switch v-model="gb28181Server.webrtcEnable">
                                                </a-switch>
                                              </a-form-item>
                                              <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.RTMPListenAddr&quot;)">
                                                <a-input placeholder=":1935" v-model="gb28181Server.rtmpListenAddr">
                                                </a-input>
                                              </a-form-item>
                                              <a-divider orientation="left">
                                                {{ $t("SystemParams.GB28181Server.GroupToken") }}</a-divider>
                                                <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.PlayTokenTTL&quot;)">
                                                  <a-input-number min="0" v-model="gb28181Server.playTokenTTL" style="width: 100%">
                                                  </a-input-number>
                                                </a-form-item>
                                                <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.PlayTokenSecret&quot;)">
                                                  <a-input type="password" v-model="gb28181Server.playTokenSecret">
                                                  </a-input>
                                                </a-form-item>
                                              </a-form>
                                            </a-tab-pane>
                                            <a-tab-pane key="ops">
                                              <span slot="tab">
                                                {{ $t("SystemParams.GB28181Server.TabOps") }}</span>
                                                <a-form layout="vertical" class="gb28181-form">
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.PersistPath&quot;)">
                                                    <a-input v-model="gb28181Server.persistPath">
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.TraceEnable&quot;)">
                                                    <a-switch v-model="gb28181Server.traceEnable">
                                                    </a-switch>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.RecordPlan&quot;)">
                                                    <a-switch v-model="gb28181Server.recordPlan">
                                                    </a-switch>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.RecordRetainDay&quot;)">
                                                    <a-input-number min="1" v-model="gb28181Server.recordRetainDay" style="width: 100%">
                                                    </a-input-number>
                                                  </a-form-item>
                                                  <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.ControlAckWait&quot;)">
                                                    <a-input-number min="1" v-model="gb28181Server.controlAckWait" style="width: 100%">
                                                    </a-input-number>
                                                  </a-form-item>
                                                </a-form>
                                              </a-tab-pane>
                                              <a-tab-pane key="cascade">
                                                <span slot="tab">
                                                  {{ $t("SystemParams.GB28181Server.TabCascade") }}</span>
                                                  <a-form layout="vertical" class="gb28181-form">
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.CascadeEnable&quot;)">
                                                      <a-switch v-model="gb28181Server.cascade.enable">
                                                      </a-switch>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.CascadeName&quot;)">
                                                      <a-input :placeholder="$t(&quot;SystemParams.GB28181Server.CascadeNameTip&quot;)" v-model="gb28181Server.cascade.name">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.CascadeManufacturer&quot;)">
                                                      <a-input :placeholder="$t(&quot;SystemParams.GB28181Server.CascadeManufacturerTip&quot;)" v-model="gb28181Server.cascade.manufacturer">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.ParentID&quot;)">
                                                      <a-input :placeholder="$t(&quot;SystemParams.GB28181Server.TwentyDigits&quot;)" v-model="gb28181Server.cascade.parentId">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.ParentAddr&quot;)">
                                                      <a-row gutter="8">
                                                        <a-col span="16">
                                                          <a-input :placeholder="$t(&quot;SystemParams.GB28181Server.ParentIPTip&quot;)" v-model="gb28181Server.cascade.parentIp">
                                                          </a-input>
                                                        </a-col>
                                                        <a-col span="8">
                                                          <a-input-number min="1" max="65535" v-model="gb28181Server.cascade.parentPort" style="width: 100%">
                                                          </a-input-number>
                                                        </a-col>
                                                      </a-row>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.CascadeServerID&quot;)">
                                                      <a-input :placeholder="$t(&quot;SystemParams.GB28181Server.TwentyDigits&quot;)" v-model="gb28181Server.cascade.serverId">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.CascadeRealm&quot;)">
                                                      <a-input :placeholder="$t(&quot;SystemParams.GB28181Server.TenDigits&quot;)" v-model="gb28181Server.cascade.realm">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.CascadeUserName&quot;)">
                                                      <a-input v-model="gb28181Server.cascade.username">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.CascadePassword&quot;)">
                                                      <a-input type="password" v-model="gb28181Server.cascade.password">
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label-col="labelCol" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181Server.CatalogCycle&quot;)">
                                                      <a-input-number min="10" v-model="gb28181Server.cascade.catalogCycle" style="width: 100%">
                                                      </a-input-number>
                                                    </a-form-item>
                                                  </a-form>
                                                </a-tab-pane>
                                                <a-tab-pane key="status">
                                                  <span slot="tab">
                                                    {{ $t("SystemParams.GB28181Server.TabStatus") }}</span>
                                                    <div class="gb28181-form">
                                                      <a-form layout="vertical">
                                                        <a-form-item :label-col="labelCol" :wrapper-col="{span:20}" :label="$t(&quot;SystemParams.GB28181Server.Status&quot;)">
                                                          <a-tag :color="gbServerStatus.running?&quot;green&quot;:&quot;red&quot;">
                                                            {{ " "+(gbServerStatus.running?$t("SystemParams.GB28181Server.Running"):$t("SystemParams.GB28181Server.Stopped"))+" " }}
                                                          </a-tag>
                                                          <span style="margin-left: 12px">
                                                            {{ $t("SystemParams.GB28181Server.OnlineDevices")+": "+(health.onlineDevices||0)+" / "+(health.totalDevices||0) }}
                                                          </span>
                                                          <template v-if="!gbServerStatus.running&&gbServerStatus.lastError">
                                                            <div style="color: #f5222d; margin-top: 4px">
                                                              {{ " "+$t("SystemParams.GB28181Server.StartError")+": "+gbServerStatus.lastError+" " }}
                                                            </div>
                                                          </template>
                                                          <template v-else>
                                                          </template>
                                                          <div style="color: #999; margin-top: 4px">
                                                            {{ " "+$t("SystemParams.GB28181Server.HealthSummary")+": "+(health.sipAddr||"-")+" ("+(health.sipProtocol||"-")+") · "+$t("SystemParams.GB28181Server.ActiveSessions")+": "+(health.activeSessions||0)+" · "+$t("SystemParams.GB28181Server.Streams")+": "+(health.streams||[]).length+" · "+$t("SystemParams.GB28181Server.CascadeStatus")+": "+cascadeState+" " }}
                                                          </div>
                                                          <template v-if="health.cascade&&health.cascade.lastError">
                                                            <div style="color: #f5222d; margin-top: 4px">
                                                              {{ " "+$t("SystemParams.GB28181Server.CascadeError")+": "+health.cascade.lastError+" " }}
                                                            </div>
                                                          </template>
                                                          <template v-else>
                                                          </template>
                                                        </a-form-item>
                                                      </a-form>
                                                      <div style="color: #999; margin-top: 8px">
                                                        {{ $t("SystemParams.GB28181Server.StatusTip") }}</div>
                                                      </div>
                                                    </a-tab-pane>
                                                  </a-tabs>
                                                  <a-divider style="margin: 12px 0">
                                                  </a-divider>
                                                  <div class="gb28181-form" style="padding-top: 0">
                                                    <a-button type="primary" @click="SaveSystemGB28181Server">
                                                      {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                    </div>
                                                  </a-spin>
                                                </a-card>
</template>

<script>import * as module_4 from "@/constants/modules/1d40.js";
import * as module_6 from "@/utils/modules/2877.js";
import * as __inline_5eb7 from "@/constants/modules/5eb7.js";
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
      var local15 = this.health.cascade;
      if (!local15) return "-";
      var local16 = void 0 !== local15.enabled ? local15.enabled : local15.Enabled,
        local17 = void 0 !== local15.registered ? local15.registered : local15.Registered;
      return local16 ? local17 ? "OK" : "Registering" : "Disabled";
    }
  },
  created: function () {
    var vm21 = this;
    this.GetSystemGB28181Server();
    this.loadGB28181ServerStatus(true);
    this.gbServerStatusTimer = setInterval(function () {
      return vm21.loadGB28181ServerStatus();
    }, 15000);
    this.gbVisibilityHandler = function () {
      "undefined" == typeof document || document.hidden || vm21.loadGB28181ServerStatus(true);
    };
    "undefined" != typeof document && document.addEventListener("visibilitychange", this.gbVisibilityHandler);
  },
  beforeDestroy: function () {
    this.gbServerStatusTimer && (clearInterval(this.gbServerStatusTimer), this.gbServerStatusTimer = null);
    this.gbVisibilityHandler && "undefined" != typeof document && (document.removeEventListener("visibilitychange", this.gbVisibilityHandler), this.gbVisibilityHandler = null);
  },
  methods: {
    loadGB28181ServerStatus: function (param23) {
      var vm24 = this;
      this.gbHealthLoading || !param23 && "undefined" != typeof document && document.hidden || (this.gbHealthLoading = true, module_4.r().then(function (param27) {
        var local28 = param27 && void 0 !== param27.data ? param27.data : param27;
        if (local28 && local28.code === 0 && local28.result) {
          var local29 = local28.result;
          vm24.gbServerStatus = {
            running: !!local29.running,
            lastError: vm24.gbServerStatus.lastError,
            onlineDevices: local29.onlineDevices || 0,
            health: local29
          };
          local29.running ? vm24.gbServerStatus.lastError = "" : vm24.loadGB28181LastError();
        }
      }).catch(function () {}).then(function () {
        vm24.gbHealthLoading = false;
      }));
    },
    loadGB28181LastError: function () {
      var vm33 = this;
      module_4.s({
        channelLimit: 1
      }).then(function (param35) {
        var local36 = param35 && void 0 !== param35.data ? param35.data : param35;
        local36 && local36.code === 0 && local36.result && (vm33.gbServerStatus.lastError = local36.result.lastError || "");
      }).catch(function () {});
    },
    GetSystemGB28181Server: function () {
      var vm39 = this;
      this.messageShowLoad = true;
      module_4.q().then(function (param41) {
        if (vm39.messageShowLoad = false, param41 && param41.data && param41.data.code === 0 && param41.data.result) {
          var local42 = param41.data.result,
            local43 = vm39.gb28181Server;
          local43.enable = true === local42.enable;
          local43.sipIp = local42.sipIp || "0.0.0.0";
          local43.sipPort = local42.sipPort || 5060;
          local43.serverId = local42.serverId || "";
          local43.realm = local42.realm || "";
          local43.username = local42.username || "";
          local43.password = local42.password || "";
          local43.mediaIp = local42.mediaIp || "";
          local43.mediaPortStart = local42.mediaPortStart || 58200;
          local43.mediaPortEnd = local42.mediaPortEnd || 59200;
          local43.inviteMode = local42.inviteMode || "ondemand";
          local43.registerExpire = local42.registerExpire || 3600;
          local43.keepaliveFactor = local42.keepaliveFactor || 3;
          local43.recordEnable = true === local42.recordEnable;
          local43.recordPath = local42.recordPath || "./record";
          local43.httpFlvPrefix = local42.httpFlvPrefix || "/gb28181/hdl/";
          local43.sipTransport = local42.sipTransport || "both";
          local43.sipVersion = local42.sipVersion || "auto";
          local43.replayGuard = false !== local42.replayGuard;
          vm39.allowIpsText = Array.isArray(local42.allowIps) ? local42.allowIps.join(", ") : "";
          local43.mediaTransport = local42.mediaTransport || "AUTO";
          local43.audioEnable = false !== local42.audioEnable;
          local43.gopCache = false !== local42.gopCache;
          local43.wsEnable = true === local42.wsEnable;
          local43.hlosEnable = true === local42.hlosEnable;
          local43.rtmpEnable = true === local42.rtmpEnable;
          local43.webrtcEnable = true === local42.webrtcEnable;
          local43.rtmpListenAddr = local42.rtmpListenAddr || "";
          local43.playTokenTTL = local42.playTokenTTL || 0;
          local43.playTokenSecret = local42.playTokenSecret || "";
          local43.persistPath = local42.persistPath || "./conf/gb28181Server.persist.json";
          local43.traceEnable = true === local42.traceEnable;
          local43.recordPlan = true === local42.recordPlan;
          local43.recordRetainDay = local42.recordRetainDay || 7;
          local43.controlAckWait = local42.controlAckWait || 5;
          var local44 = local42.cascade || {};
          local43.cascade = {
            enable: true === local44.enable,
            name: local44.name || "",
            manufacturer: local44.manufacturer || "",
            parentId: local44.parentId || "",
            parentIp: local44.parentIp || "",
            parentPort: local44.parentPort || 5060,
            serverId: local44.serverId || "",
            realm: local44.realm || "",
            username: local44.username || "",
            password: local44.password || "",
            catalogCycle: local44.catalogCycle || 60
          };
        } else param41 && param41.data && param41.data.result && vm39.$message.error(String(param41.data.result), 5);
      }).catch(function (param49) {
        vm39.messageShowLoad = false;
        vm39.$message.error(vm39.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemGB28181Server: function () {
      var vm51 = this,
        local52 = vm51.gb28181Server,
        local53 = local52.cascade;
      if (local53.enable) {
        var handler54 = function (param61, param62) {
          return new RegExp("^\\d{" + param62 + "}$").test(param61 || "");
        };
        if (!(handler54(local53.parentId, 20) && handler54(local53.serverId, 20) && handler54(local53.realm, 10) && local53.parentIp)) return void vm51.$message.error(vm51.$t("SystemParams.GB28181Server.CascadeInvalid"), 5);
      }
      var record55 = {
        enable: local52.enable,
        sipIp: local52.sipIp,
        sipPort: parseInt(local52.sipPort),
        serverId: local52.serverId,
        realm: local52.realm,
        username: local52.username,
        password: local52.password,
        mediaIp: local52.mediaIp,
        mediaPortStart: parseInt(local52.mediaPortStart),
        mediaPortEnd: parseInt(local52.mediaPortEnd),
        inviteMode: local52.inviteMode,
        registerExpire: parseInt(local52.registerExpire),
        keepaliveFactor: parseInt(local52.keepaliveFactor),
        recordEnable: local52.recordEnable,
        recordPath: local52.recordPath,
        httpFlvPrefix: local52.httpFlvPrefix,
        sipTransport: local52.sipTransport,
        sipVersion: local52.sipVersion,
        replayGuard: local52.replayGuard,
        allowIps: (vm51.allowIpsText || "").split(/[,，\s]+/).filter(Boolean),
        mediaTransport: local52.mediaTransport,
        audioEnable: local52.audioEnable,
        gopCache: local52.gopCache,
        wsEnable: local52.wsEnable,
        hlosEnable: local52.hlosEnable,
        rtmpEnable: local52.rtmpEnable,
        webrtcEnable: local52.webrtcEnable,
        rtmpListenAddr: local52.rtmpListenAddr,
        playTokenTTL: parseInt(local52.playTokenTTL) || 0,
        playTokenSecret: local52.playTokenSecret,
        persistPath: local52.persistPath,
        traceEnable: local52.traceEnable,
        recordPlan: local52.recordPlan,
        recordRetainDay: parseInt(local52.recordRetainDay) || 7,
        controlAckWait: parseInt(local52.controlAckWait) || 5,
        cascade: {
          enable: local53.enable,
          name: local53.name || "",
          manufacturer: local53.manufacturer || "",
          parentId: local53.parentId,
          parentIp: local53.parentIp,
          parentPort: parseInt(local53.parentPort),
          serverId: local53.serverId,
          realm: local53.realm,
          username: local53.username,
          password: local53.password,
          catalogCycle: parseInt(local53.catalogCycle)
        }
      };
      this.messageShowLoad = true;
      module_4.N(record55).then(function (param65) {
        if (vm51.messageShowLoad = false, param65 && param65.data && param65.data.code === 0) {
          vm51.$message.success(vm51.$t("NetWork.SystemNetwork.SaveSuccess"), 3);
          vm51.loadGB28181ServerStatus();
        } else {
          var local66 = param65 && param65.data && param65.data.result ? param65.data.result : "";
          vm51.$message.error(local66 || vm51.$t("NetWork.SystemNetwork.SaveFailed"), 5);
        }
      }).catch(function (param69) {
        vm51.messageShowLoad = false;
        vm51.$message.error(vm51.$t("loginPage.serverError"), 3);
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-61158677.css"></style>
