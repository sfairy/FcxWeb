<template>
<div>
  <a-modal :title="$t('customReport.dataSourceManager')" :footer="null" width="min(820px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="visible" @cancel="close">
    <div class="source-manager-toolbar">
      <span>
        {{ $t('customReport.dataSourceDesc') }}</span>
        <a-button type="primary" icon="plus" @click="openCreate">
          {{ $t('customReport.dataSourceNew') }}</a-button>
        </div>
        <a-table size="small" row-key="uuid" :columns="columns" :data-source="sources" :loading="loading" :pagination="{pageSize:6}">
          <template slot="emptyText">
            <a-empty :description="$t('customReport.dataSourceEmpty')">
            </a-empty>
          </template>
          <template #driver="slotScope">
            {{ driverLabel(slotScope) }}</template>
            <template #endpoint="slotScope, slotData">
              <span>
                {{ endpoint(slotData) }}</span>
              </template>
              <template #enabled="slotScope">
                <a-tag :color="slotScope?'green':'default'">
                  {{ slotScope?$t('customReport.dataSourceEnabled'):$t('customReport.dataSourceDisabled') }}
                </a-tag>
              </template>
              <template #actions="slotScope, slotData">
                <a-button type="link" icon="edit" @click="openEdit(slotData)">
                  {{ $t('customReport.edit') }}</a-button>
                  <a-popconfirm :title="$t('customReport.dataSourceDeleteConfirm',{name:slotData.name})" @confirm="remove(slotData)">
                    <a-button type="link" danger="" icon="delete">
                      {{ $t('customReport.delete') }}</a-button>
                    </a-popconfirm>
                  </template>
                </a-table>
              </a-modal>
              <a-modal :title="editingUuid?$t('customReport.dataSourceEdit'):$t('customReport.dataSourceNew')" :confirm-loading="saving" width="min(680px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="formVisible" @ok="save" @cancel="resetDraft">
                <a-form class="source-form" layout="vertical">
                  <div class="source-form-grid">
                    <a-form-item :label="$t('customReport.dataSourceName')" required="">
                      <a-input :placeholder="$t('customReport.dataSourceNamePlaceholder')" v-model.trim="draft.name">
                      </a-input>
                    </a-form-item>
                    <a-form-item :label="$t('customReport.dataSourceType')" required="">
                      <a-select v-model="draft.driver" @change="changeDriver">
                        <template v-for="item in drivers">
                          <a-select-option :value="item.value" :key="item.value">
                            {{ item.label }}</a-select-option>
                          </template>
                        </a-select>
                      </a-form-item>
                    </div>
                    <template v-if="'sqlite'===draft.driver">
                      <a-form-item :label="$t('customReport.dataSourceFilePath')" required="">
                        <a-input :placeholder="$t('customReport.dataSourceFilePathPlaceholder')" v-model.trim="draft.filePath">
                        </a-input>
                      </a-form-item>
                    </template>
                    <template v-else>
                      <template v-if="'influxdb'===draft.driver">
                        <a-form-item label="InfluxDB version">
                          <a-select v-model="draft.version">
                            <a-select-option value="2">
                              InfluxDB 2.x (Flux)</a-select-option>
                              <a-select-option value="3">
                                InfluxDB 3.x (InfluxQL)</a-select-option>
                              </a-select>
                            </a-form-item>
                            <div class="source-form-grid">
                              <a-form-item :label="$t('customReport.dataSourceHost')" required="">
                                <a-input :placeholder="$t('customReport.dataSourceHostPlaceholder')" v-model.trim="draft.host">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('customReport.dataSourcePort')">
                                <a-input :placeholder="defaultPort(draft.driver,draft.version)" v-model.trim="draft.port">
                                </a-input>
                              </a-form-item>
                            </div>
                            <div class="source-form-grid">
                              <a-form-item :label="'3'===draft.version?'Database':$t('customReport.dataSourceBucket')" required="">
                                <a-input v-model.trim="draft.database">
                                </a-input>
                              </a-form-item>
                              <template v-if="'3'!==draft.version">
                                <a-form-item :label="$t('customReport.dataSourceOrg')" required="">
                                  <a-input v-model.trim="draft.schema">
                                  </a-input>
                                </a-form-item>
                              </template>
                            </div>
                            <a-form-item :label="$t('customReport.dataSourceToken')" required="">
                              <a-input-password :placeholder="editingUuid?$t('customReport.dataSourcePasswordKeep'):$t('customReport.dataSourceTokenPlaceholder')" v-model="draft.password">
                              </a-input-password>
                            </a-form-item>
                          </template>
                          <template v-else>
                            <div class="source-form-grid source-form-grid-3">
                              <a-form-item :label="$t('customReport.dataSourceHost')" required="">
                                <a-input :placeholder="$t('customReport.dataSourceHostPlaceholderDB')" v-model.trim="draft.host">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="'taos'===draft.driver?$t('customReport.dataSourceWsPort'):$t('customReport.dataSourcePort')">
                                <a-input :placeholder="defaultPort(draft.driver)" v-model.trim="draft.port">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('customReport.dataSourceDatabase')" required="">
                                <a-input v-model.trim="draft.database">
                                </a-input>
                              </a-form-item>
                            </div>
                            <div class="source-form-grid" :class="{'source-form-grid-3':'clickhouse'!==draft.driver}">
                              <template v-if="'clickhouse'!==draft.driver">
                                <a-form-item :label="$t('customReport.dataSourceSchema')">
                                  <a-input v-model.trim="draft.schema">
                                  </a-input>
                                </a-form-item>
                              </template>
                              <a-form-item :label="$t('customReport.dataSourceUsername')">
                                <a-input v-model.trim="draft.username">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('customReport.dataSourcePassword')">
                                <a-input-password :placeholder="editingUuid?$t('customReport.dataSourcePasswordKeep'):''" v-model="draft.password">
                                </a-input-password>
                              </a-form-item>
                            </div>
                          </template>
                        </template>
                        <a-checkbox v-model="draft.enabled">
                          {{ $t('customReport.dataSourceEnable') }}</a-checkbox>
                        </a-form>
                        <div class="source-form-footer">
                          <span :class="'success'===testState?'test-success':'test-error'">
                            {{ testMessage }}</span>
                            <a-button icon="api" :loading="testing" @click="testConnection">
                              {{ $t('customReport.dataSourceTestConnection') }}</a-button>
                            </div>
                          </a-modal>
                        </div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as customReportApi from "@/api/services/CustomReportApi";
export default defineLooseComponent({
  name: "CustomReportDataSourceManager",
  data: function(this: any) {
    return {
      visible: false,
      formVisible: false,
      loading: false,
      saving: false,
      testing: false,
      sources: [],
      drivers: [],
      draft: {
        name: "",
        driver: "mysql",
        version: "2",
        host: "",
        port: "",
        database: "",
        schema: "",
        username: "",
        password: "",
        filePath: "",
        enabled: true
      },
      editingUuid: "",
      testState: "",
      testMessage: ""
    };
  },
  computed: {
    columns: function(this: any) {
      return [{
        title: this.$t("customReport.dataSourceName"),
        dataIndex: "name",
        key: "name"
      }, {
        title: this.$t("customReport.dataSourceType"),
        dataIndex: "driver",
        key: "driver",
        scopedSlots: {
          customRender: "driver"
        },
        width: 120
      }, {
        title: this.$t("customReport.dataSourceEndpoint"),
        key: "endpoint",
        scopedSlots: {
          customRender: "endpoint"
        }
      }, {
        title: this.$t("customReport.dataSourceStatus"),
        dataIndex: "enabled",
        key: "enabled",
        scopedSlots: {
          customRender: "enabled"
        },
        width: 90
      }, {
        title: this.$t("customReport.operation"),
        key: "actions",
        scopedSlots: {
          customRender: "actions"
        },
        width: 145
      }];
    }
  },
  methods: {
    open: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.visible = true, prevValue.next = 3, componentInstance.load();
            case 3:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue);
      }))();
    },
    close: function(this: any) {
      this.visible = false;
      this.formVisible = false;
    },
    load: function(this: any) {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var localValue: any, currentValueSecondary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              return componentInstanceSecondary.loading = true, iteratorState.prev = 1, iteratorState.next = 4, customReportApi.customReportDataSources();
            case 4:
              if (localValue = iteratorState.sent, (currentValueSecondary = localValue && localValue.data) && Number(currentValueSecondary.code) === 0) {
                iteratorState.next = 8;
                break;
              }
              throw new Error(currentValueSecondary && currentValueSecondary.error ? currentValueSecondary.error : componentInstanceSecondary.$t("customReport.operationFailed"));
            case 8:
              componentInstanceSecondary.sources = Array.isArray(currentValueSecondary.sources) ? currentValueSecondary.sources : [];
              componentInstanceSecondary.drivers = Array.isArray(currentValueSecondary.drivers) ? currentValueSecondary.drivers : [];
              iteratorState.next = 15;
              break;
            case 12:
              iteratorState.prev = 12;
              iteratorState.t0 = iteratorState.catch(1);
              componentInstanceSecondary.$message.error(iteratorState.t0.message || componentInstanceSecondary.$t("customReport.operationFailed"));
            case 15:
              return iteratorState.prev = 15, componentInstanceSecondary.loading = false, iteratorState.finish(15);
            case 18:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[1, 12, 15, 18]]);
      }))();
    },
    openCreate: function(this: any) {
      this.editingUuid = "";
      this.draft = {
        name: "",
        driver: "mysql",
        version: "2",
        host: "",
        port: "",
        database: "",
        schema: "",
        username: "",
        password: "",
        filePath: "",
        enabled: true
      };
      this.resetTest();
      this.formVisible = true;
    },
    openEdit: function(this: any, recordItem?: any) {
      this.editingUuid = recordItem.uuid;
      this.draft = extendsHelper(extendsHelper(extendsHelper({}, {
        name: "",
        driver: "mysql",
        version: "2",
        host: "",
        port: "",
        database: "",
        schema: "",
        username: "",
        password: "",
        filePath: "",
        enabled: true
      }), recordItem), {}, {
        password: ""
      });
      this.resetTest();
      this.formVisible = true;
    },
    changeDriver: function(this: any) {
      this.resetTest();
    },
    resetTest: function(this: any) {
      this.testState = "";
      this.testMessage = "";
    },
    resetDraft: function(this: any) {
      this.formVisible = false;
      this.draft = {
        name: "",
        driver: "mysql",
        version: "2",
        host: "",
        port: "",
        database: "",
        schema: "",
        username: "",
        password: "",
        filePath: "",
        enabled: true
      };
      this.editingUuid = "";
      this.resetTest();
    },
    payload: function(this: any) {
      return extendsHelper(extendsHelper({}, this.draft), {}, {
        uuid: this.editingUuid
      });
    },
    defaultPort: function(this: any, itemValue?: any, currentValue?: any) {
      return "influxdb" === itemValue ? "3" === currentValue ? "8181" : "8086" : ({
        mysql: "3306",
        postgres: "5432",
        sqlserver: "1433",
        clickhouse: "9000",
        taos: "6041"
      } as Record<string, any>)[itemValue] || "";
    },
    validate: function(this: any) {
      if (!this.draft.name) return this.$t("customReport.dataSourceNameRequired");
      if ("sqlite" === this.draft.driver) {
        if (!this.draft.filePath) return this.$t("customReport.dataSourceFilePathRequired");
      } else {
        if ("influxdb" === this.draft.driver) {
          if (!this.draft.host || !this.draft.database || "3" !== this.draft.version && !this.draft.schema || !this.draft.password && !this.editingUuid) return this.$t("customReport.dataSourceInfluxRequired");
        } else {
          if (!this.draft.host || !this.draft.database) return this.$t("customReport.dataSourceHostDbRequired");
        }
      }
      return "";
    },
    testConnection: function(this: any) {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
        var currentValueTertiary: any, currentValueQuaternary: any, currentValueQuinary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              if (!(currentValueTertiary = componentInstanceTertiary.validate())) {
                iteratorStateSecondary.next = 4;
                break;
              }
              return componentInstanceTertiary.$message.warning(currentValueTertiary), iteratorStateSecondary.abrupt("return");
            case 4:
              return componentInstanceTertiary.testing = true, componentInstanceTertiary.resetTest(), iteratorStateSecondary.prev = 6, iteratorStateSecondary.next = 9, customReportApi.customReportDataSourceTest(componentInstanceTertiary.payload());
            case 9:
              if (currentValueQuaternary = iteratorStateSecondary.sent, (currentValueQuinary = currentValueQuaternary && currentValueQuaternary.data) && Number(currentValueQuinary.code) === 0) {
                iteratorStateSecondary.next = 13;
                break;
              }
              throw new Error(currentValueQuinary && currentValueQuinary.error ? currentValueQuinary.error : componentInstanceTertiary.$t("customReport.dataSourceTestFailed"));
            case 13:
              componentInstanceTertiary.testState = "success";
              componentInstanceTertiary.testMessage = componentInstanceTertiary.$t("customReport.dataSourceTestSuccess");
              iteratorStateSecondary.next = 21;
              break;
            case 17:
              iteratorStateSecondary.prev = 17;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(6);
              componentInstanceTertiary.testState = "error";
              componentInstanceTertiary.testMessage = iteratorStateSecondary.t0.message || componentInstanceTertiary.$t("customReport.dataSourceTestFailed");
            case 21:
              return iteratorStateSecondary.prev = 21, componentInstanceTertiary.testing = false, iteratorStateSecondary.finish(21);
            case 24:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[6, 17, 21, 24]]);
      }))();
    },
    save: function(this: any) {
      var componentInstanceQuaternary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any) {
        var currentValueSenary: any, currentValueSeptenary: any, currentValueOctonary: any, currentValueNonary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              if (!(currentValueSenary = componentInstanceQuaternary.validate())) {
                iteratorStateTertiary.next = 4;
                break;
              }
              return componentInstanceQuaternary.$message.warning(currentValueSenary), iteratorStateTertiary.abrupt("return");
            case 4:
              if (componentInstanceQuaternary.saving = true, iteratorStateTertiary.prev = 5, currentValueSeptenary = componentInstanceQuaternary.payload(), !componentInstanceQuaternary.editingUuid) {
                iteratorStateTertiary.next = 13;
                break;
              }
              return iteratorStateTertiary.next = 10, customReportApi.customReportDataSourceSecondary(componentInstanceQuaternary.editingUuid, currentValueSeptenary);
            case 10:
              iteratorStateTertiary.t0 = iteratorStateTertiary.sent;
              iteratorStateTertiary.next = 16;
              break;
            case 13:
              return iteratorStateTertiary.next = 15, customReportApi.customReportDataSource(currentValueSeptenary);
            case 15:
              iteratorStateTertiary.t0 = iteratorStateTertiary.sent;
            case 16:
              if (currentValueOctonary = iteratorStateTertiary.t0, (currentValueNonary = currentValueOctonary && currentValueOctonary.data) && Number(currentValueNonary.code) === 0) {
                iteratorStateTertiary.next = 20;
                break;
              }
              throw new Error(currentValueNonary && currentValueNonary.error ? currentValueNonary.error : componentInstanceQuaternary.$t("customReport.operationFailed"));
            case 20:
              return componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("customReport.dataSourceSaved")), componentInstanceQuaternary.resetDraft(), iteratorStateTertiary.next = 24, componentInstanceQuaternary.load();
            case 24:
              componentInstanceQuaternary.$emit("changed");
              iteratorStateTertiary.next = 30;
              break;
            case 27:
              iteratorStateTertiary.prev = 27;
              iteratorStateTertiary.t1 = iteratorStateTertiary.catch(5);
              componentInstanceQuaternary.$message.error(iteratorStateTertiary.t1.message || componentInstanceQuaternary.$t("customReport.operationFailed"));
            case 30:
              return iteratorStateTertiary.prev = 30, componentInstanceQuaternary.saving = false, iteratorStateTertiary.finish(30);
            case 33:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuaternary, null, [[5, 27, 30, 33]]);
      }))();
    },
    remove: function(this: any, recordData?: any) {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any) {
        var currentValueDenary: any, currentValueAuxiliary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              return iteratorStateQuaternary.prev = 0, iteratorStateQuaternary.next = 3, customReportApi.customReportDataSourceDelete(recordData.uuid);
            case 3:
              if (currentValueDenary = iteratorStateQuaternary.sent, (currentValueAuxiliary = currentValueDenary && currentValueDenary.data) && Number(currentValueAuxiliary.code) === 0) {
                iteratorStateQuaternary.next = 7;
                break;
              }
              throw new Error(currentValueAuxiliary && currentValueAuxiliary.error ? currentValueAuxiliary.error : componentInstanceQuinary.$t("customReport.operationFailed"));
            case 7:
              return componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("customReport.dataSourceDeleted")), iteratorStateQuaternary.next = 10, componentInstanceQuinary.load();
            case 10:
              componentInstanceQuinary.$emit("changed");
              iteratorStateQuaternary.next = 16;
              break;
            case 13:
              iteratorStateQuaternary.prev = 13;
              iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(0);
              componentInstanceQuinary.$message.error(iteratorStateQuaternary.t0.message || componentInstanceQuinary.$t("customReport.operationFailed"));
            case 16:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueQuinary, null, [[0, 13]]);
      }))();
    },
    driverLabel: function(this: any, fieldValue?: any) {
      var findValue = this.drivers.find(function(this: any, entryItem?: any) {
        return entryItem.value === fieldValue;
      });
      return findValue ? findValue.label : fieldValue;
    },
    endpoint: function(this: any, driverValue?: any) {
      if ("sqlite" === driverValue.driver) return driverValue.filePath || "-";
      var derivedList = "".concat(driverValue.host || "-").concat(driverValue.port ? ":".concat(driverValue.port) : "");
      return "influxdb" === driverValue.driver ? "".concat(derivedList, " / ").concat(driverValue.schema || "-", " / ").concat(driverValue.database || "-") : "".concat(derivedList, " / ").concat(driverValue.database || "-");
    }
  }
});
</script>
<style>
.source-manager-toolbar[data-v-4edf2fca]{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:32px;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:12px;margin-bottom:14px;color:#68737d;font-size:12px}.source-form-grid[data-v-4edf2fca]{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}.source-form-grid-3[data-v-4edf2fca]{grid-template-columns:1fr .65fr 1fr}.source-form[data-v-4edf2fca] .ant-form-item{margin-bottom:12px}.source-form[data-v-4edf2fca] .ant-checkbox-wrapper{margin-top:2px;color:#5b6a73;font-size:12px}.source-form-footer[data-v-4edf2fca]{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:40px;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:12px;margin-top:14px;padding-top:12px;border-top:1px solid #e9eef1}.source-form-footer>span[data-v-4edf2fca]{font-size:12px}.test-success[data-v-4edf2fca]{color:#2f855a}.test-error[data-v-4edf2fca]{color:#c53030}@media (max-width:640px){.source-manager-toolbar[data-v-4edf2fca]{-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.source-form-grid-3[data-v-4edf2fca],.source-form-grid[data-v-4edf2fca]{grid-template-columns:1fr;gap:0}}.panel-toolbar[data-v-616412b6]{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:32px;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:8px;margin-bottom:12px;color:#748089;font-size:12px}.runtime-mail-hint[data-v-616412b6]{margin-bottom:10px}.runtime-mail-hint[data-v-616412b6] .ant-alert-message{font-size:12px}.panel-actions[data-v-616412b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px}.panel-actions[data-v-616412b6] .ant-input{max-width:100%}.run-parameter-form[data-v-616412b6]{max-height:min(60vh,540px);overflow-y:auto}.run-parameter-form[data-v-616412b6] .ant-form-item{margin-bottom:12px}.retention-form[data-v-616412b6]{padding-top:6px}.retention-row[data-v-616412b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:16px;margin-bottom:16px}.retention-row[data-v-616412b6]:last-child{margin-bottom:0}.retention-row .ant-checkbox-wrapper[data-v-616412b6]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;margin:0;color:#5b6a73;font-size:12px}.retention-row .ant-btn[data-v-616412b6]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto}.retention-field[data-v-616412b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;-webkit-box-flex:1;-ms-flex:1 1 0px;flex:1 1 0;min-width:0}.retention-label[data-v-616412b6]{-webkit-box-flex:0;-ms-flex:0 0 6em;flex:0 0 6em;color:rgba(0,0,0,.85);font-size:14px;white-space:nowrap}.retention-day-input[data-v-616412b6]{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;min-width:0}.retention-unit[data-v-616412b6]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;color:#5b6a73;font-size:12px}.retention-archive-input[data-v-616412b6]{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;min-width:0}.run-error[data-v-616412b6]{display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#cf1322;vertical-align:middle}@media (max-width:640px){.retention-row[data-v-616412b6]{-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:8px}.retention-field[data-v-616412b6]{width:100%}}
</style>
