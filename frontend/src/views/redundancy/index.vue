<template>
<section class="redundancy-page">
  <div class="page-actions">
    <a-button icon="reload" :loading="loading" @click="loadStatus">
      {{ " "+$t("redundancy.refresh")+" " }}</a-button>
      <a-button type="primary" icon="save" :loading="saving" @click="saveConfig">
        {{ " "+$t("redundancy.save")+" " }}</a-button>
      </div>
      <a-form-model>
        <div class="settings-section">
          <h2>
            {{ $t("redundancy.modeSection") }}</h2>
            <div class="section-content">
              <a-form-model-item :label="$t(&quot;redundancy.mode&quot;)" prop="mode">
                <a-select v-model="form.mode">
                  <a-select-option value="primary">
                    {{ $t("redundancy.primaryServer") }}</a-select-option>
                    <a-select-option value="backup">
                      {{ $t("redundancy.backupServer") }}</a-select-option>
                    </a-select>
                  </a-form-model-item>
                  <a-form-model-item :label="$t(&quot;redundancy.failoverTimeout&quot;)" prop="failover_timeout_ms">
                    <a-input-number min="1000" step="1000" v-model="form.failover_timeout_ms">
                    </a-input-number>
                  </a-form-model-item>
                  <a-form-model-item :label="$t(&quot;redundancy.connectionWait&quot;)" prop="connection_wait_ms">
                    <a-input-number min="1000" step="1000" v-model="form.connection_wait_ms">
                    </a-input-number>
                  </a-form-model-item>
                </div>
              </div>
              <template v-if="&quot;primary&quot;===form.mode">
                <div class="settings-section">
                  <h2>
                    {{ $t("redundancy.primaryConfig") }}</h2>
                    <div class="section-content inline-action">
                      <a-form-model-item :label="$t(&quot;redundancy.recoveryMode&quot;)" prop="recovery_mode">
                        <a-select v-model="form.recovery_mode">
                          <a-select-option value="auto">
                            {{ $t("redundancy.automatic") }}</a-select-option>
                            <a-select-option value="manual">
                              {{ $t("redundancy.manual") }}</a-select-option>
                            </a-select>
                          </a-form-model-item>
                          <a-button :disabled="&quot;manual&quot;!==form.recovery_mode" :loading="switching" class="switch-button" @click="switchRole">
                            {{ " "+$t("redundancy.switchover")+" " }}</a-button>
                          </div>
                        </div>
                      </template>
                      <template v-else>
                        <div class="settings-section">
                          <h2>
                            {{ $t("redundancy.backupConfig") }}</h2>
                            <div class="section-content">
                              <a-form-model-item :label="$t(&quot;redundancy.primaryAddress&quot;)" prop="primary_address">
                                <a-input :placeholder="$t(&quot;redundancy.addressPlaceholder&quot;)" v-model="form.primary_address">
                                </a-input>
                              </a-form-model-item>
                              <a-form-model-item :label="$t(&quot;redundancy.primaryPort&quot;)" prop="primary_port">
                                <a-input-number min="1" max="65535" v-model="form.primary_port">
                                </a-input-number>
                              </a-form-model-item>
                              <a-form-model-item :label="$t(&quot;redundancy.heartbeatInterval&quot;)" prop="heartbeat_interval_ms">
                                <a-input-number min="100" step="100" v-model="form.heartbeat_interval_ms">
                                </a-input-number>
                              </a-form-model-item>
                              <a-form-model-item :label="$t(&quot;redundancy.heartbeatTimeout&quot;)" prop="heartbeat_timeout_ms">
                                <a-input-number min="100" step="100" v-model="form.heartbeat_timeout_ms">
                                </a-input-number>
                              </a-form-model-item>
                              <a-form-model-item :label="$t(&quot;redundancy.failureLimit&quot;)" prop="heartbeat_failure_limit">
                                <a-input-number min="1" v-model="form.heartbeat_failure_limit">
                                </a-input-number>
                              </a-form-model-item>
                              <a-form-model-item :label="$t(&quot;redundancy.httpTimeout&quot;)" prop="http_connection_timeout_ms">
                                <a-input-number min="100" step="100" v-model="form.http_connection_timeout_ms">
                                </a-input-number>
                              </a-form-model-item>
                            </div>
                          </div>
                        </template>
                      </a-form-model>
                      <div class="settings-section status-section">
                        <h2>
                          {{ $t("redundancy.statusSection") }}</h2>
                          <div class="status-grid">
                            <div>
                              <span>
                                {{ $t("redundancy.currentNodeStatus")+":" }}</span>
                                <strong :class="statusClass(status.current_node_status)">
                                  {{ status.current_node_status||"-" }}</strong>
                                </div>
                                <div>
                                  <span>
                                    {{ $t("redundancy.redundantNodeStatus")+":" }}</span>
                                    <strong :class="statusClass(status.redundant_node_status)">
                                      {{ status.redundant_node_status||"-" }}</strong>
                                    </div>
                                  </div>
                                </div>
                              </section>
</template>

<script>import * as module_4 from "@/utils/runtime/c7eb.js";
import * as module_5 from "@/utils/runtime/1da1.js";
import * as module_6 from "@/constants/routes.js";
import * as module_7 from "@/api/services/b775.js";
import * as module_16 from "@/utils/modules/2877.js";
import * as __inline_75e4 from "@/constants/modules/75e4.js";
function fn8() {
  return fn9.apply(this, arguments);
}
function fn9() {
  return (fn9 = module_5.a(module_4.a().mark(function fn35() {
    return module_4.a().wrap(function (param37) {
      for (;;) switch (param37.prev = param37.next) {
        case 0:
          return param37.abrupt("return", module_7.g(module_6.REDUNDANCYSTATUS, module_7.b.GET, {}));
        case 1:
        case "end":
          return param37.stop();
      }
    }, fn35);
  }))).apply(this, arguments);
}
function fn10() {
  return fn11.apply(this, arguments);
}
function fn11() {
  return (fn11 = module_5.a(module_4.a().mark(function fn39() {
    return module_4.a().wrap(function (param41) {
      for (;;) switch (param41.prev = param41.next) {
        case 0:
          return param41.abrupt("return", module_7.g(module_6.REDUNDANCYSWITCHOVER, module_7.b.POST, {}));
        case 1:
        case "end":
          return param41.stop();
      }
    }, fn39);
  }))).apply(this, arguments);
}
function fn12(param43) {
  return fn13.apply(this, arguments);
}
function fn13() {
  return (fn13 = module_5.a(module_4.a().mark(function fn46(param45) {
    return module_4.a().wrap(function (param49) {
      for (;;) switch (param49.prev = param49.next) {
        case 0:
          return param49.abrupt("return", module_7.g(module_6.REDUNDANCYCONFIG, module_7.b.POST, param45, {
            headers: {
              "Content-Type": "application/json"
            }
          }));
        case 1:
        case "end":
          return param49.stop();
      }
    }, fn46);
  }))).apply(this, arguments);
}
export default {
  name: "RedundancySettings",
  data: function () {
    var vm51 = this,
      handler52 = function (param55, param56, param57) {
        Number(param56) > 0 ? param57() : param57(new Error(vm51.$t("redundancy.positiveRequired")));
      };
    return {
      loading: false,
      saving: false,
      switching: false,
      refreshTimer: null,
      form: {
        enabled: true,
        mode: "primary",
        level: "cold",
        failover_timeout_ms: 10000,
        connection_wait_ms: 10000,
        recovery_mode: "auto",
        primary_address: "",
        primary_port: 8081,
        heartbeat_interval_ms: 1000,
        heartbeat_timeout_ms: 3000,
        heartbeat_failure_limit: 3,
        http_connection_timeout_ms: 10000
      },
      status: {},
      formLayout: {
        labelCol: {
          xs: {
            span: 24
          },
          sm: {
            span: 9
          }
        },
        wrapperCol: {
          xs: {
            span: 24
          },
          sm: {
            span: 15
          }
        }
      },
      rules: {
        mode: [{
          required: true,
          message: this.$t("redundancy.modeRequired"),
          trigger: "change"
        }],
        primary_address: [{
          required: true,
          message: this.$t("redundancy.addressRequired"),
          trigger: "blur"
        }],
        primary_port: [{
          validator: handler52,
          trigger: "change"
        }],
        failover_timeout_ms: [{
          validator: handler52,
          trigger: "change"
        }],
        connection_wait_ms: [{
          validator: handler52,
          trigger: "change"
        }],
        heartbeat_interval_ms: [{
          validator: handler52,
          trigger: "change"
        }],
        heartbeat_timeout_ms: [{
          validator: handler52,
          trigger: "change"
        }],
        heartbeat_failure_limit: [{
          validator: handler52,
          trigger: "change"
        }],
        http_connection_timeout_ms: [{
          validator: handler52,
          trigger: "change"
        }]
      }
    };
  },
  created: function () {
    this.startRefresh();
  },
  activated: function () {
    this.startRefresh();
  },
  deactivated: function () {
    this.stopRefresh();
  },
  beforeDestroy: function () {
    this.stopRefresh();
  },
  beforeRouteLeave: function (param61, param62, param63) {
    this.stopRefresh();
    param63();
  },
  methods: {
    startRefresh: function () {
      var vm67 = this;
      null === this.refreshTimer && (this.loadStatus(), this.refreshTimer = window.setInterval(function () {
        return vm67.loadStatus(false);
      }, 3000));
    },
    stopRefresh: function () {
      null !== this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    loadStatus: function () {
      var local69 = arguments,
        vm70 = this;
      return module_5.a(module_4.a().mark(function fn73() {
        var local74, local75;
        return module_4.a().wrap(function (param79) {
          for (;;) switch (param79.prev = param79.next) {
            case 0:
              if (local74 = !(local69.length > 0 && void 0 !== local69[0]) || local69[0], !vm70.loading) {
                param79.next = 3;
                break;
              }
              return param79.abrupt("return");
            case 3:
              return vm70.loading = local74, param79.prev = 4, param79.next = 7, fn8();
            case 7:
              local75 = param79.sent;
              vm70.status = local75.data || {};
              vm70.status.config && local74 && (vm70.form = Object.assign({
                enabled: true,
                mode: "primary",
                level: "cold",
                failover_timeout_ms: 10000,
                connection_wait_ms: 10000,
                recovery_mode: "auto",
                primary_address: "",
                primary_port: 8081,
                heartbeat_interval_ms: 1000,
                heartbeat_timeout_ms: 3000,
                heartbeat_failure_limit: 3,
                http_connection_timeout_ms: 10000
              }, vm70.status.config, {
                enabled: true
              }));
              param79.next = 15;
              break;
            case 12:
              param79.prev = 12;
              param79.t0 = param79.catch(4);
              local74 && vm70.$message.error(vm70.$t("redundancy.loadFailed"));
            case 15:
              return param79.prev = 15, vm70.loading = false, param79.finish(15);
            case 18:
            case "end":
              return param79.stop();
          }
        }, fn73, null, [[4, 12, 15, 18]]);
      }))();
    },
    saveConfig: function () {
      var vm81 = this;
      this.$refs.form.validate(function () {
        var local83 = module_5.a(module_4.a().mark(function fn86(param85) {
          var local87;
          return module_4.a().wrap(function (param91) {
            for (;;) switch (param91.prev = param91.next) {
              case 0:
                if (param85) {
                  param91.next = 2;
                  break;
                }
                return param91.abrupt("return");
              case 2:
                return vm81.saving = true, param91.prev = 3, param91.next = 6, fn12(vm81.form);
              case 6:
                if ((local87 = param91.sent).data && local87.data.code === 0) {
                  param91.next = 9;
                  break;
                }
                throw new Error("save failed");
              case 9:
                vm81.$message.success(vm81.$t("redundancy.saveSuccess"));
                param91.next = 15;
                break;
              case 12:
                param91.prev = 12;
                param91.t0 = param91.catch(3);
                vm81.$message.error(vm81.$t("redundancy.saveFailed"));
              case 15:
                return param91.prev = 15, vm81.saving = false, param91.finish(15);
              case 18:
              case "end":
                return param91.stop();
            }
          }, fn86, null, [[3, 12, 15, 18]]);
        }));
        return function (param93) {
          return local83.apply(this, arguments);
        };
      }());
    },
    switchRole: function () {
      var vm95 = this;
      return module_5.a(module_4.a().mark(function fn97() {
        var local98;
        return module_4.a().wrap(function (param101) {
          for (;;) switch (param101.prev = param101.next) {
            case 0:
              return vm95.switching = true, param101.prev = 1, param101.next = 4, fn10();
            case 4:
              if ((local98 = param101.sent).data && local98.data.code === 0) {
                param101.next = 7;
                break;
              }
              throw new Error("switch failed");
            case 7:
              return param101.next = 9, vm95.loadStatus(false);
            case 9:
              param101.next = 14;
              break;
            case 11:
              param101.prev = 11;
              param101.t0 = param101.catch(1);
              vm95.$message.error(vm95.$t("redundancy.switchoverFailed"));
            case 14:
              return param101.prev = 14, vm95.switching = false, param101.finish(14);
            case 17:
            case "end":
              return param101.stop();
          }
        }, fn97, null, [[1, 11, 14, 17]]);
      }))();
    },
    statusClass: function (param103) {
      return "Running" === param103 || "Connected" === param103 ? "status-ok" : "status-muted";
    }
  }
};</script>
<style src="@/styles/chunks/chunk-5a871558.css"></style>
