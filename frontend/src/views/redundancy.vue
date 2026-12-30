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
              <a-form-model-item :label="$t('redundancy.mode')" prop="mode">
                <a-select v-model="form.mode">
                  <a-select-option value="primary">
                    {{ $t("redundancy.primaryServer") }}</a-select-option>
                    <a-select-option value="backup">
                      {{ $t("redundancy.backupServer") }}</a-select-option>
                    </a-select>
                  </a-form-model-item>
                  <a-form-model-item :label="$t('redundancy.failoverTimeout')" prop="failover_timeout_ms">
                    <a-input-number min="1000" step="1000" v-model="form.failover_timeout_ms">
                    </a-input-number>
                  </a-form-model-item>
                  <a-form-model-item :label="$t('redundancy.connectionWait')" prop="connection_wait_ms">
                    <a-input-number min="1000" step="1000" v-model="form.connection_wait_ms">
                    </a-input-number>
                  </a-form-model-item>
                </div>
              </div>
              <template v-if="'primary'===form.mode">
                <div class="settings-section">
                  <h2>
                    {{ $t("redundancy.primaryConfig") }}</h2>
                    <div class="section-content inline-action">
                      <a-form-model-item :label="$t('redundancy.recoveryMode')" prop="recovery_mode">
                        <a-select v-model="form.recovery_mode">
                          <a-select-option value="auto">
                            {{ $t("redundancy.automatic") }}</a-select-option>
                            <a-select-option value="manual">
                              {{ $t("redundancy.manual") }}</a-select-option>
                            </a-select>
                          </a-form-model-item>
                          <a-button :disabled="'manual'!==form.recovery_mode" :loading="switching" class="switch-button" @click="switchRole">
                            {{ " "+$t("redundancy.switchover")+" " }}</a-button>
                          </div>
                        </div>
                      </template>
                      <template v-else>
                        <div class="settings-section">
                          <h2>
                            {{ $t("redundancy.backupConfig") }}</h2>
                            <div class="section-content">
                              <a-form-model-item :label="$t('redundancy.primaryAddress')" prop="primary_address">
                                <a-input :placeholder="$t('redundancy.addressPlaceholder')" v-model="form.primary_address">
                                </a-input>
                              </a-form-model-item>
                              <a-form-model-item :label="$t('redundancy.primaryPort')" prop="primary_port">
                                <a-input-number min="1" max="65535" v-model="form.primary_port">
                                </a-input-number>
                              </a-form-model-item>
                              <a-form-model-item :label="$t('redundancy.heartbeatInterval')" prop="heartbeat_interval_ms">
                                <a-input-number min="100" step="100" v-model="form.heartbeat_interval_ms">
                                </a-input-number>
                              </a-form-model-item>
                              <a-form-model-item :label="$t('redundancy.heartbeatTimeout')" prop="heartbeat_timeout_ms">
                                <a-input-number min="100" step="100" v-model="form.heartbeat_timeout_ms">
                                </a-input-number>
                              </a-form-model-item>
                              <a-form-model-item :label="$t('redundancy.failureLimit')" prop="heartbeat_failure_limit">
                                <a-input-number min="1" v-model="form.heartbeat_failure_limit">
                                </a-input-number>
                              </a-form-model-item>
                              <a-form-model-item :label="$t('redundancy.httpTimeout')" prop="http_connection_timeout_ms">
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

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as routes from "@/constants/routes.js";
import * as request2 from "@/api/services/request.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
function resolveValue() {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.REDUNDANCYSTATUS, request2.httpMethods.GET, {}));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue4);
  }))).apply(this, arguments);
}
function resolveValue2() {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5() {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.REDUNDANCYSWITCHOVER, request2.httpMethods.POST, {}));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
function resolveValue3(value) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.REDUNDANCYCONFIG, request2.httpMethods.POST, itemValue, {
            headers: {
              "Content-Type": "application/json"
            }
          }));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue6);
  }))).apply(this, arguments);
}
export default {
  name: "RedundancySettings",
  data: function () {
    var componentInstance = this,
      handleAction = function (currentValue, fieldValue, entryValue) {
        Number(fieldValue) > 0 ? entryValue() : entryValue(new Error(componentInstance.$t("redundancy.positiveRequired")));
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
          validator: handleAction,
          trigger: "change"
        }],
        failover_timeout_ms: [{
          validator: handleAction,
          trigger: "change"
        }],
        connection_wait_ms: [{
          validator: handleAction,
          trigger: "change"
        }],
        heartbeat_interval_ms: [{
          validator: handleAction,
          trigger: "change"
        }],
        heartbeat_timeout_ms: [{
          validator: handleAction,
          trigger: "change"
        }],
        heartbeat_failure_limit: [{
          validator: handleAction,
          trigger: "change"
        }],
        http_connection_timeout_ms: [{
          validator: handleAction,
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
  beforeRouteLeave: function (dataValue, optionValue, inputValue) {
    this.stopRefresh();
    inputValue();
  },
  methods: {
    startRefresh: function () {
      var componentInstance2 = this;
      null === this.refreshTimer && (this.loadStatus(), this.refreshTimer = window.setInterval(function () {
        return componentInstance2.loadStatus(false);
      }, 3000));
    },
    stopRefresh: function () {
      null !== this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    loadStatus: function () {
      var localValue = arguments,
        componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7() {
        var localValue2, localValue3;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              if (localValue2 = !(localValue.length > 0 && void 0 !== localValue[0]) || localValue[0], !componentInstance3.loading) {
                prevValue4.next = 3;
                break;
              }
              return prevValue4.abrupt("return");
            case 3:
              return componentInstance3.loading = localValue2, prevValue4.prev = 4, prevValue4.next = 7, resolveValue();
            case 7:
              localValue3 = prevValue4.sent;
              componentInstance3.status = localValue3.data || {};
              componentInstance3.status.config && localValue2 && (componentInstance3.form = Object.assign({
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
              }, componentInstance3.status.config, {
                enabled: true
              }));
              prevValue4.next = 15;
              break;
            case 12:
              prevValue4.prev = 12;
              prevValue4.t0 = prevValue4.catch(4);
              localValue2 && componentInstance3.$message.error(componentInstance3.$t("redundancy.loadFailed"));
            case 15:
              return prevValue4.prev = 15, componentInstance3.loading = false, prevValue4.finish(15);
            case 18:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue7, null, [[4, 12, 15, 18]]);
      }))();
    },
    saveConfig: function () {
      var componentInstance4 = this;
      this.$refs.form.validate(function () {
        var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8(resultValue) {
          var localValue4;
          return regeneratorRuntime.a().wrap(function (prevValue5) {
            for (;;) switch (prevValue5.prev = prevValue5.next) {
              case 0:
                if (resultValue) {
                  prevValue5.next = 2;
                  break;
                }
                return prevValue5.abrupt("return");
              case 2:
                return componentInstance4.saving = true, prevValue5.prev = 3, prevValue5.next = 6, resolveValue3(componentInstance4.form);
              case 6:
                if ((localValue4 = prevValue5.sent).data && localValue4.data.code === 0) {
                  prevValue5.next = 9;
                  break;
                }
                throw new Error("save failed");
              case 9:
                componentInstance4.$message.success(componentInstance4.$t("redundancy.saveSuccess"));
                prevValue5.next = 15;
                break;
              case 12:
                prevValue5.prev = 12;
                prevValue5.t0 = prevValue5.catch(3);
                componentInstance4.$message.error(componentInstance4.$t("redundancy.saveFailed"));
              case 15:
                return prevValue5.prev = 15, componentInstance4.saving = false, prevValue5.finish(15);
              case 18:
              case "end":
                return prevValue5.stop();
            }
          }, resolveValue8, null, [[3, 12, 15, 18]]);
        }));
        return function (selectedValue) {
          return resolvedValue.apply(this, arguments);
        };
      }());
    },
    switchRole: function () {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9() {
        var localValue5;
        return regeneratorRuntime.a().wrap(function (prevValue6) {
          for (;;) switch (prevValue6.prev = prevValue6.next) {
            case 0:
              return componentInstance5.switching = true, prevValue6.prev = 1, prevValue6.next = 4, resolveValue2();
            case 4:
              if ((localValue5 = prevValue6.sent).data && localValue5.data.code === 0) {
                prevValue6.next = 7;
                break;
              }
              throw new Error("switch failed");
            case 7:
              return prevValue6.next = 9, componentInstance5.loadStatus(false);
            case 9:
              prevValue6.next = 14;
              break;
            case 11:
              prevValue6.prev = 11;
              prevValue6.t0 = prevValue6.catch(1);
              componentInstance5.$message.error(componentInstance5.$t("redundancy.switchoverFailed"));
            case 14:
              return prevValue6.prev = 14, componentInstance5.switching = false, prevValue6.finish(14);
            case 17:
            case "end":
              return prevValue6.stop();
          }
        }, resolveValue9, null, [[1, 11, 14, 17]]);
      }))();
    },
    statusClass: function (cellValue) {
      return "Running" === cellValue || "Connected" === cellValue ? "status-ok" : "status-muted";
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-5a871558.css"></style>
