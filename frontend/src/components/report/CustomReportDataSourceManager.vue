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

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as customReportApi from "@/api/services/customReportApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "CustomReportDataSourceManager",
  data: function () {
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
    columns: function () {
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
    open: function () {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        return regeneratorRuntime.a().wrap(function (prevValue) {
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
    close: function () {
      this.visible = false;
      this.formVisible = false;
    },
    load: function () {
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue, localValue2;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              return componentInstance2.loading = true, prevValue2.prev = 1, prevValue2.next = 4, customReportApi.customReportDataSources();
            case 4:
              if (localValue = prevValue2.sent, (localValue2 = localValue && localValue.data) && Number(localValue2.code) === 0) {
                prevValue2.next = 8;
                break;
              }
              throw new Error(localValue2 && localValue2.error ? localValue2.error : componentInstance2.$t("customReport.operationFailed"));
            case 8:
              componentInstance2.sources = Array.isArray(localValue2.sources) ? localValue2.sources : [];
              componentInstance2.drivers = Array.isArray(localValue2.drivers) ? localValue2.drivers : [];
              prevValue2.next = 15;
              break;
            case 12:
              prevValue2.prev = 12;
              prevValue2.t0 = prevValue2.catch(1);
              componentInstance2.$message.error(prevValue2.t0.message || componentInstance2.$t("customReport.operationFailed"));
            case 15:
              return prevValue2.prev = 15, componentInstance2.loading = false, prevValue2.finish(15);
            case 18:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2, null, [[1, 12, 15, 18]]);
      }))();
    },
    openCreate: function () {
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
    openEdit: function (record) {
      this.editingUuid = record.uuid;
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
      }), record), {}, {
        password: ""
      });
      this.resetTest();
      this.formVisible = true;
    },
    changeDriver: function () {
      this.resetTest();
    },
    resetTest: function () {
      this.testState = "";
      this.testMessage = "";
    },
    resetDraft: function () {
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
    payload: function () {
      return extendsHelper(extendsHelper({}, this.draft), {}, {
        uuid: this.editingUuid
      });
    },
    defaultPort: function (itemValue, currentValue) {
      return "influxdb" === itemValue ? "3" === currentValue ? "8181" : "8086" : {
        mysql: "3306",
        postgres: "5432",
        sqlserver: "1433",
        clickhouse: "9000",
        taos: "6041"
      }[itemValue] || "";
    },
    validate: function () {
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
    testConnection: function () {
      var componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
        var localValue3, localValue4, localValue5;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              if (!(localValue3 = componentInstance3.validate())) {
                prevValue3.next = 4;
                break;
              }
              return componentInstance3.$message.warning(localValue3), prevValue3.abrupt("return");
            case 4:
              return componentInstance3.testing = true, componentInstance3.resetTest(), prevValue3.prev = 6, prevValue3.next = 9, customReportApi.customReportDataSourceTest(componentInstance3.payload());
            case 9:
              if (localValue4 = prevValue3.sent, (localValue5 = localValue4 && localValue4.data) && Number(localValue5.code) === 0) {
                prevValue3.next = 13;
                break;
              }
              throw new Error(localValue5 && localValue5.error ? localValue5.error : componentInstance3.$t("customReport.dataSourceTestFailed"));
            case 13:
              componentInstance3.testState = "success";
              componentInstance3.testMessage = componentInstance3.$t("customReport.dataSourceTestSuccess");
              prevValue3.next = 21;
              break;
            case 17:
              prevValue3.prev = 17;
              prevValue3.t0 = prevValue3.catch(6);
              componentInstance3.testState = "error";
              componentInstance3.testMessage = prevValue3.t0.message || componentInstance3.$t("customReport.dataSourceTestFailed");
            case 21:
              return prevValue3.prev = 21, componentInstance3.testing = false, prevValue3.finish(21);
            case 24:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue3, null, [[6, 17, 21, 24]]);
      }))();
    },
    save: function () {
      var componentInstance4 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
        var localValue6, localValue7, localValue8, localValue9;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              if (!(localValue6 = componentInstance4.validate())) {
                prevValue4.next = 4;
                break;
              }
              return componentInstance4.$message.warning(localValue6), prevValue4.abrupt("return");
            case 4:
              if (componentInstance4.saving = true, prevValue4.prev = 5, localValue7 = componentInstance4.payload(), !componentInstance4.editingUuid) {
                prevValue4.next = 13;
                break;
              }
              return prevValue4.next = 10, customReportApi.customReportDataSource2(componentInstance4.editingUuid, localValue7);
            case 10:
              prevValue4.t0 = prevValue4.sent;
              prevValue4.next = 16;
              break;
            case 13:
              return prevValue4.next = 15, customReportApi.customReportDataSource(localValue7);
            case 15:
              prevValue4.t0 = prevValue4.sent;
            case 16:
              if (localValue8 = prevValue4.t0, (localValue9 = localValue8 && localValue8.data) && Number(localValue9.code) === 0) {
                prevValue4.next = 20;
                break;
              }
              throw new Error(localValue9 && localValue9.error ? localValue9.error : componentInstance4.$t("customReport.operationFailed"));
            case 20:
              return componentInstance4.$message.success(componentInstance4.$t("customReport.dataSourceSaved")), componentInstance4.resetDraft(), prevValue4.next = 24, componentInstance4.load();
            case 24:
              componentInstance4.$emit("changed");
              prevValue4.next = 30;
              break;
            case 27:
              prevValue4.prev = 27;
              prevValue4.t1 = prevValue4.catch(5);
              componentInstance4.$message.error(prevValue4.t1.message || componentInstance4.$t("customReport.operationFailed"));
            case 30:
              return prevValue4.prev = 30, componentInstance4.saving = false, prevValue4.finish(30);
            case 33:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue4, null, [[5, 27, 30, 33]]);
      }))();
    },
    remove: function (recordData) {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5() {
        var localValue10, localValue11;
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              return prevValue5.prev = 0, prevValue5.next = 3, customReportApi.customReportDataSourceDelete(recordData.uuid);
            case 3:
              if (localValue10 = prevValue5.sent, (localValue11 = localValue10 && localValue10.data) && Number(localValue11.code) === 0) {
                prevValue5.next = 7;
                break;
              }
              throw new Error(localValue11 && localValue11.error ? localValue11.error : componentInstance5.$t("customReport.operationFailed"));
            case 7:
              return componentInstance5.$message.success(componentInstance5.$t("customReport.dataSourceDeleted")), prevValue5.next = 10, componentInstance5.load();
            case 10:
              componentInstance5.$emit("changed");
              prevValue5.next = 16;
              break;
            case 13:
              prevValue5.prev = 13;
              prevValue5.t0 = prevValue5.catch(0);
              componentInstance5.$message.error(prevValue5.t0.message || componentInstance5.$t("customReport.operationFailed"));
            case 16:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue5, null, [[0, 13]]);
      }))();
    },
    driverLabel: function (fieldValue) {
      var findValue = this.drivers.find(function (item) {
        return item.value === fieldValue;
      });
      return findValue ? findValue.label : fieldValue;
    },
    endpoint: function (driverValue) {
      if ("sqlite" === driverValue.driver) return driverValue.filePath || "-";
      var derivedList = "".concat(driverValue.host || "-").concat(driverValue.port ? ":".concat(driverValue.port) : "");
      return "influxdb" === driverValue.driver ? "".concat(derivedList, " / ").concat(driverValue.schema || "-", " / ").concat(driverValue.database || "-") : "".concat(derivedList, " / ").concat(driverValue.database || "-");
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
