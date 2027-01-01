<template>
<section class="redundancy-page">
  <div class="page-actions">
    <a-button icon="reload" :loading="loading" @click="loadStatus">
      {{ $t('redundancy.refresh') }}</a-button>
      <a-button type="primary" icon="save" :loading="saving" @click="saveConfig">
        {{ $t('redundancy.save') }}</a-button>
      </div>
      <a-form-model class="settings-form" :model="form" :rules="rules" v-bind="formLayout" ref="form">
        <div class="settings-section">
          <h2>
            {{ $t('redundancy.modeSection') }}</h2>
            <div class="section-content">
              <a-form-model-item :label="$t('redundancy.mode')" prop="mode">
                <a-select v-model="form.mode">
                  <a-select-option value="primary">
                    {{ $t('redundancy.primaryServer') }}</a-select-option>
                    <a-select-option value="backup">
                      {{ $t('redundancy.backupServer') }}</a-select-option>
                    </a-select>
                  </a-form-model-item>
                  <a-form-model-item :label="$t('redundancy.failoverTimeout')" prop="failover_timeout_ms">
                    <a-input-number :min="1000" :step="1000" v-model="form.failover_timeout_ms">
                    </a-input-number>
                  </a-form-model-item>
                  <a-form-model-item :label="$t('redundancy.connectionWait')" prop="connection_wait_ms">
                    <a-input-number :min="1000" :step="1000" v-model="form.connection_wait_ms">
                    </a-input-number>
                  </a-form-model-item>
                </div>
              </div>
              <template v-if="'primary'===form.mode">
                <div class="settings-section">
                  <h2>
                    {{ $t('redundancy.primaryConfig') }}</h2>
                    <div class="section-content inline-action">
                      <a-form-model-item :label="$t('redundancy.recoveryMode')" prop="recovery_mode">
                        <a-select v-model="form.recovery_mode">
                          <a-select-option value="auto">
                            {{ $t('redundancy.automatic') }}</a-select-option>
                            <a-select-option value="manual">
                              {{ $t('redundancy.manual') }}</a-select-option>
                            </a-select>
                          </a-form-model-item>
                          <a-button class="switch-button" :disabled="'manual'!==form.recovery_mode" :loading="switching" @click="switchRole">
                            {{ $t('redundancy.switchover') }}</a-button>
                          </div>
                        </div>
                      </template>
                      <template v-else>
                        <div class="settings-section">
                          <h2>
                            {{ $t('redundancy.backupConfig') }}</h2>
                            <div class="section-content">
                              <a-form-model-item :label="$t('redundancy.primaryAddress')" prop="primary_address">
                                <a-input :placeholder="$t('redundancy.addressPlaceholder')" v-model.trim="form.primary_address">
                                </a-input>
                              </a-form-model-item>
                              <a-form-model-item :label="$t('redundancy.primaryPort')" prop="primary_port">
                                <a-input-number :min="1" :max="65535" v-model="form.primary_port">
                                </a-input-number>
                              </a-form-model-item>
                              <a-form-model-item :label="$t('redundancy.heartbeatInterval')" prop="heartbeat_interval_ms">
                                <a-input-number :min="100" :step="100" v-model="form.heartbeat_interval_ms">
                                </a-input-number>
                              </a-form-model-item>
                              <a-form-model-item :label="$t('redundancy.heartbeatTimeout')" prop="heartbeat_timeout_ms">
                                <a-input-number :min="100" :step="100" v-model="form.heartbeat_timeout_ms">
                                </a-input-number>
                              </a-form-model-item>
                              <a-form-model-item :label="$t('redundancy.failureLimit')" prop="heartbeat_failure_limit">
                                <a-input-number :min="1" v-model="form.heartbeat_failure_limit">
                                </a-input-number>
                              </a-form-model-item>
                              <a-form-model-item :label="$t('redundancy.httpTimeout')" prop="http_connection_timeout_ms">
                                <a-input-number :min="100" :step="100" v-model="form.http_connection_timeout_ms">
                                </a-input-number>
                              </a-form-model-item>
                            </div>
                          </div>
                        </template>
                      </a-form-model>
                      <div class="settings-section status-section">
                        <h2>
                          {{ $t('redundancy.statusSection') }}</h2>
                          <div class="status-grid">
                            <div>
                              <span>
                                {{ $t('redundancy.currentNodeStatus') }}:</span>
                                <strong :class="statusClass(status.current_node_status)">
                                  {{ status.current_node_status||'-' }}</strong>
                                </div>
                                <div>
                                  <span>
                                    {{ $t('redundancy.redundantNodeStatus') }}:</span>
                                    <strong :class="statusClass(status.redundant_node_status)">
                                      {{ status.redundant_node_status||'-' }}</strong>
                                    </div>
                                  </div>
                                </div>
                              </section>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function resolveValue(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResult.apply(this, arguments as any);
}
var aResult: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any) {
    return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.REDUNDANCYSTATUS, request.httpMethods.GET, {}));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueQuaternary);
  }));
function resolveValueSecondary(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSecondary.apply(this, arguments as any);
}
var aResultSecondary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.REDUNDANCYSWITCHOVER, request.httpMethods.POST, {}));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueQuinary);
  }));
function resolveValueTertiary(this: any, fieldValueSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultTertiary.apply(this, arguments as any);
}
var aResultTertiary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(this: any, itemValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.REDUNDANCYCONFIG, request.httpMethods.POST, itemValue, {
            headers: {
              "Content-Type": "application/json"
            }
          }));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueSenary);
  }));
export default defineLooseComponent({
  name: "RedundancySettings",
  data: function(this: any) {
    var componentInstance = this,
      handleAction = function(this: any, currentValue?: any, fieldValue?: any, entryValue?: any) {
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
  created: function(this: any) {
    this.startRefresh();
  },
  activated: function(this: any) {
    this.startRefresh();
  },
  deactivated: function(this: any) {
    this.stopRefresh();
  },
  beforeDestroy: function(this: any) {
    this.stopRefresh();
  },
  beforeRouteLeave: function(this: any, dataValue?: any, optionValue?: any, inputValue?: any) {
    this.stopRefresh();
    inputValue();
  },
  methods: {
    startRefresh: function(this: any) {
      var componentInstanceSecondary = this;
      null === this.refreshTimer && (this.loadStatus(), this.refreshTimer = window.setInterval(function(this: any) {
        return componentInstanceSecondary.loadStatus(false);
      }, 3000));
    },
    stopRefresh: function(this: any) {
      null !== this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    loadStatus: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var localValue = arguments,
        componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(this: any) {
        var currentValueSecondary: any, currentValueTertiary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              if (currentValueSecondary = !(localValue.length > 0 && void 0 !== localValue[0]) || localValue[0], !componentInstanceTertiary.loading) {
                iteratorStateTertiary.next = 3;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 3:
              return componentInstanceTertiary.loading = currentValueSecondary, iteratorStateTertiary.prev = 4, iteratorStateTertiary.next = 7, resolveValue();
            case 7:
              currentValueTertiary = iteratorStateTertiary.sent;
              componentInstanceTertiary.status = currentValueTertiary.data || {};
              componentInstanceTertiary.status.config && currentValueSecondary && (componentInstanceTertiary.form = Object.assign({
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
              }, componentInstanceTertiary.status.config, {
                enabled: true
              }));
              iteratorStateTertiary.next = 15;
              break;
            case 12:
              iteratorStateTertiary.prev = 12;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(4);
              currentValueSecondary && componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("redundancy.loadFailed"));
            case 15:
              return iteratorStateTertiary.prev = 15, componentInstanceTertiary.loading = false, iteratorStateTertiary.finish(15);
            case 18:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueSeptenary, null, [[4, 12, 15, 18]]);
      }))();
    },
    saveConfig: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var componentInstanceQuaternary = this;
      this.$refs.form.validate(function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
        var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(this: any, resultValue?: any) {
          var currentValueQuaternary: any;
          return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
            for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
              case 0:
                if (resultValue) {
                  iteratorStateQuaternary.next = 2;
                  break;
                }
                return iteratorStateQuaternary.abrupt("return");
              case 2:
                return componentInstanceQuaternary.saving = true, iteratorStateQuaternary.prev = 3, iteratorStateQuaternary.next = 6, resolveValueTertiary(componentInstanceQuaternary.form);
              case 6:
                if ((currentValueQuaternary = iteratorStateQuaternary.sent).data && currentValueQuaternary.data.code === 0) {
                  iteratorStateQuaternary.next = 9;
                  break;
                }
                throw new Error("save failed");
              case 9:
                componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("redundancy.saveSuccess"));
                iteratorStateQuaternary.next = 15;
                break;
              case 12:
                iteratorStateQuaternary.prev = 12;
                iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(3);
                componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("redundancy.saveFailed"));
              case 15:
                return iteratorStateQuaternary.prev = 15, componentInstanceQuaternary.saving = false, iteratorStateQuaternary.finish(15);
              case 18:
              case "end":
                return iteratorStateQuaternary.stop();
            }
          }, resolveValueOctonary, null, [[3, 12, 15, 18]]);
        }));
        return function(this: any, selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
          return resolvedValue.apply(this, arguments as any);
        };
      }());
    },
    switchRole: function(this: any) {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(this: any) {
        var currentValueQuinary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuinary?: any) {
          for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
            case 0:
              return componentInstanceQuinary.switching = true, iteratorStateQuinary.prev = 1, iteratorStateQuinary.next = 4, resolveValueSecondary();
            case 4:
              if ((currentValueQuinary = iteratorStateQuinary.sent).data && currentValueQuinary.data.code === 0) {
                iteratorStateQuinary.next = 7;
                break;
              }
              throw new Error("switch failed");
            case 7:
              return iteratorStateQuinary.next = 9, componentInstanceQuinary.loadStatus(false);
            case 9:
              iteratorStateQuinary.next = 14;
              break;
            case 11:
              iteratorStateQuinary.prev = 11;
              iteratorStateQuinary.t0 = iteratorStateQuinary.catch(1);
              componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("redundancy.switchoverFailed"));
            case 14:
              return iteratorStateQuinary.prev = 14, componentInstanceQuinary.switching = false, iteratorStateQuinary.finish(14);
            case 17:
            case "end":
              return iteratorStateQuinary.stop();
          }
        }, resolveValueNonary, null, [[1, 11, 14, 17]]);
      }))();
    },
    statusClass: function(this: any, cellValue?: any) {
      return "Running" === cellValue || "Connected" === cellValue ? "status-ok" : "status-muted";
    }
  }
});
</script>
<style src="@/styles/views/ops/Redundancy.css"></style>
