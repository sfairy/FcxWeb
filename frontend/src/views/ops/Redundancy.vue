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

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
function resolveValue() {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary() {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.REDUNDANCYSTATUS, request.httpMethods.GET, {}));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueQuaternary);
  }))).apply(this, arguments);
}
function resolveValueSecondary() {
  return aResultSecondary.apply(this, arguments);
}
function aResultSecondary() {
  return (aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary() {
    return regeneratorRuntime.a().wrap(function (iteratorState) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.REDUNDANCYSWITCHOVER, request.httpMethods.POST, {}));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueQuinary);
  }))).apply(this, arguments);
}
function resolveValueTertiary(fieldValueSecondary) {
  return aResultTertiary.apply(this, arguments);
}
function aResultTertiary() {
  return (aResultTertiary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(itemValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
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
      var componentInstanceSecondary = this;
      null === this.refreshTimer && (this.loadStatus(), this.refreshTimer = window.setInterval(function () {
        return componentInstanceSecondary.loadStatus(false);
      }, 3000));
    },
    stopRefresh: function () {
      null !== this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    loadStatus: function () {
      var localValue = arguments,
        componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary() {
        var currentValueSecondary, currentValueTertiary;
        return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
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
    saveConfig: function () {
      var componentInstanceQuaternary = this;
      this.$refs.form.validate(function () {
        var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(resultValue) {
          var currentValueQuaternary;
          return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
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
        return function (selectedValue) {
          return resolvedValue.apply(this, arguments);
        };
      }());
    },
    switchRole: function () {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary() {
        var currentValueQuinary;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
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
    statusClass: function (cellValue) {
      return "Running" === cellValue || "Connected" === cellValue ? "status-ok" : "status-muted";
    }
  }
};</script>
<style>
.week-mode[data-v-86639b9e]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-86639b9e]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-86639b9e]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-86639b9e]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-86639b9e]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-86639b9e],.ant-select-dropdown-menu[data-v-86639b9e],.ant-select-tree[data-v-86639b9e]{-ms-overflow-style:none}.ant-cascader-menu[data-v-86639b9e]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-86639b9e]::-webkit-scrollbar,.ant-select-tree[data-v-86639b9e]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-86639b9e]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-86639b9e]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-86639b9e]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-86639b9e]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-86639b9e]::-webkit-scrollbar-track,.ant-select-tree[data-v-86639b9e]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-86639b9e]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-86639b9e]::-webkit-scrollbar-button,.ant-select-tree[data-v-86639b9e]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-86639b9e]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-86639b9e]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-86639b9e]{pointer-events:none}#nprogress .bar[data-v-86639b9e]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-86639b9e]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-86639b9e]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-86639b9e]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-86639b9e .4s linear infinite;animation:nprogress-spinner-86639b9e .4s linear infinite}.nprogress-custom-parent[data-v-86639b9e]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-86639b9e],.nprogress-custom-parent #nprogress .spinner[data-v-86639b9e]{position:absolute}@-webkit-keyframes nprogress-spinner-86639b9e{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-86639b9e{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.redundancy-page[data-v-86639b9e]{min-height:100%;padding:10px;background:#f5f7fa}.page-actions[data-v-86639b9e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-pack:end;-ms-flex-pack:end;justify-content:flex-end;gap:8px;margin-bottom:8px}.settings-section[data-v-86639b9e]{background:#fff;margin-bottom:8px;padding:12px 18px 8px;border:1px solid #e3e7eb}.settings-section h2[data-v-86639b9e]{margin:0 0 10px;padding-left:10px;border-left:4px solid #52c41a;color:#243044;font-size:17px;font-weight:500;line-height:24px}.section-content[data-v-86639b9e]{display:grid;grid-template-columns:repeat(2,minmax(320px,1fr));-webkit-column-gap:24px;-moz-column-gap:24px;column-gap:24px;max-width:1080px;margin:0 auto}.section-content[data-v-86639b9e] .ant-form-item{margin-bottom:10px}.section-content[data-v-86639b9e] .ant-input,.section-content[data-v-86639b9e] .ant-input-number,.section-content[data-v-86639b9e] .ant-select{width:100%}.switch-button[data-v-86639b9e]{-ms-flex-item-align:start;align-self:start;justify-self:start;margin:4px 0 10px}.status-grid[data-v-86639b9e]{display:grid;grid-template-columns:repeat(2,minmax(260px,1fr));gap:12px 32px;max-width:760px;margin:12px auto 6px;font-size:16px}.status-grid strong[data-v-86639b9e]{margin-left:12px}.status-ok[data-v-86639b9e]{color:#52c41a}.status-muted[data-v-86639b9e]{color:#8c8c8c}@media (max-width:767px){.redundancy-page[data-v-86639b9e]{padding:8px}.settings-section[data-v-86639b9e]{padding:12px 12px 6px}.section-content[data-v-86639b9e]{grid-template-columns:1fr}.switch-button[data-v-86639b9e]{width:100%}.status-grid[data-v-86639b9e]{grid-template-columns:1fr;font-size:16px}}
</style>
