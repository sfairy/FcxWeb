<template>
<div>
  <a-modal :title="$t(&quot;customReport.dataSourceManager&quot;)" footer="" width="min(820px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="visible" @cancel="close">
    <div class="source-manager-toolbar">
      <span>
        {{ $t("customReport.dataSourceDesc") }}</span>
        <a-button type="primary" icon="plus" @click="openCreate">
          {{ $t("customReport.dataSourceNew") }}</a-button>
        </div>
        <a-table size="small" row-key="uuid" :columns="columns" :data-source="sources" :loading="loading" :pagination="{pageSize:6}">
          <template>
            <a-empty :description="$t(&quot;customReport.dataSourceEmpty&quot;)">
            </a-empty>
          </template>
          <template #driver="slotProps">
            {{ driverLabel(slotProps) }}</template>
            <template #endpoint="slotProps">
              <span>
                {{ endpoint(slotIndex) }}</span>
              </template>
              <template #enabled="slotProps">
                <a-tag :color="slotProps?&quot;green&quot;:&quot;default&quot;">
                  {{ slotProps?$t("customReport.dataSourceEnabled"):$t("customReport.dataSourceDisabled") }}
                </a-tag>
              </template>
              <template #actions="slotProps">
                <a-button type="link" icon="edit" @click="(event719) => (openEdit(slotIndex))">
                  {{ $t("customReport.edit") }}</a-button>
                  <a-popconfirm :title="$t(&quot;customReport.dataSourceDeleteConfirm&quot;,{name:slotIndex.name})" @confirm="(event721) => (remove(slotIndex))">
                    <a-button type="link" danger="" icon="delete">
                      {{ $t("customReport.delete") }}</a-button>
                    </a-popconfirm>
                  </template>
                </a-table>
              </a-modal>
              <a-modal :title="editingUuid?$t(&quot;customReport.dataSourceEdit&quot;):$t(&quot;customReport.dataSourceNew&quot;)" :confirm-loading="saving" width="min(680px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="formVisible" @ok="save" @cancel="resetDraft">
                <a-form layout="vertical" class="source-form">
                  <div class="source-form-grid">
                    <a-form-item :label="$t(&quot;customReport.dataSourceName&quot;)" required="">
                      <a-input :placeholder="$t(&quot;customReport.dataSourceNamePlaceholder&quot;)" v-model="draft.name">
                      </a-input>
                    </a-form-item>
                    <a-form-item :label="$t(&quot;customReport.dataSourceType&quot;)" required="">
                      <a-select v-model="draft.driver" @change="changeDriver">
                      </a-select>
                    </a-form-item>
                  </div>
                  <template v-if="&quot;sqlite&quot;===draft.driver">
                    <a-form-item :label="$t(&quot;customReport.dataSourceFilePath&quot;)" required="">
                      <a-input :placeholder="$t(&quot;customReport.dataSourceFilePathPlaceholder&quot;)" v-model="draft.filePath">
                      </a-input>
                    </a-form-item>
                  </template>
                  <template v-else>
                    <template v-if="&quot;influxdb&quot;===draft.driver">
                      <a-form-item label="InfluxDB version">
                        <a-select v-model="draft.version">
                          <a-select-option value="2">
                            InfluxDB 2.x (Flux)</a-select-option>
                            <a-select-option value="3">
                              InfluxDB 3.x (InfluxQL)</a-select-option>
                            </a-select>
                          </a-form-item>
                          <div class="source-form-grid">
                            <a-form-item :label="$t(&quot;customReport.dataSourceHost&quot;)" required="">
                              <a-input :placeholder="$t(&quot;customReport.dataSourceHostPlaceholder&quot;)" v-model="draft.host">
                              </a-input>
                            </a-form-item>
                            <a-form-item :label="$t(&quot;customReport.dataSourcePort&quot;)">
                              <a-input :placeholder="defaultPort(draft.driver,draft.version)" v-model="draft.port">
                              </a-input>
                            </a-form-item>
                          </div>
                          <div class="source-form-grid">
                            <a-form-item :label="&quot;3&quot;===draft.version?&quot;Database&quot;:$t(&quot;customReport.dataSourceBucket&quot;)" required="">
                              <a-input v-model="draft.database">
                              </a-input>
                            </a-form-item>
                            <template v-if="&quot;3&quot;!==draft.version">
                              <a-form-item :label="$t(&quot;customReport.dataSourceOrg&quot;)" required="">
                                <a-input v-model="draft.schema">
                                </a-input>
                              </a-form-item>
                            </template>
                            <template v-else>
                            </template>
                          </div>
                          <a-form-item :label="$t(&quot;customReport.dataSourceToken&quot;)" required="">
                            <a-input-password :placeholder="editingUuid?$t(&quot;customReport.dataSourcePasswordKeep&quot;):$t(&quot;customReport.dataSourceTokenPlaceholder&quot;)" v-model="draft.password">
                            </a-input-password>
                          </a-form-item>
                        </template>
                        <template v-else>
                          <div class="source-form-grid source-form-grid-3">
                            <a-form-item :label="$t(&quot;customReport.dataSourceHost&quot;)" required="">
                              <a-input :placeholder="$t(&quot;customReport.dataSourceHostPlaceholderDB&quot;)" v-model="draft.host">
                              </a-input>
                            </a-form-item>
                            <a-form-item :label="&quot;taos&quot;===draft.driver?$t(&quot;customReport.dataSourceWsPort&quot;):$t(&quot;customReport.dataSourcePort&quot;)">
                              <a-input :placeholder="defaultPort(draft.driver)" v-model="draft.port">
                              </a-input>
                            </a-form-item>
                            <a-form-item :label="$t(&quot;customReport.dataSourceDatabase&quot;)" required="">
                              <a-input v-model="draft.database">
                              </a-input>
                            </a-form-item>
                          </div>
                          <div :class="{&quot;source-form-grid-3&quot;:&quot;clickhouse&quot;!==draft.driver}" class="source-form-grid">
                            <template v-if="&quot;clickhouse&quot;!==draft.driver">
                              <a-form-item :label="$t(&quot;customReport.dataSourceSchema&quot;)">
                                <a-input v-model="draft.schema">
                                </a-input>
                              </a-form-item>
                            </template>
                            <template v-else>
                            </template>
                            <a-form-item :label="$t(&quot;customReport.dataSourceUsername&quot;)">
                              <a-input v-model="draft.username">
                              </a-input>
                            </a-form-item>
                            <a-form-item :label="$t(&quot;customReport.dataSourcePassword&quot;)">
                              <a-input-password :placeholder="editingUuid?$t(&quot;customReport.dataSourcePasswordKeep&quot;):&quot;&quot;" v-model="draft.password">
                              </a-input-password>
                            </a-form-item>
                          </div>
                        </template>
                      </template>
                      <a-checkbox v-model="draft.enabled">
                        {{ $t("customReport.dataSourceEnable") }}</a-checkbox>
                      </a-form>
                      <div class="source-form-footer">
                        <span :class="&quot;success&quot;===testState?&quot;test-success&quot;:&quot;test-error&quot;">
                          {{ testMessage }}</span>
                          <a-button icon="api" :loading="testing" @click="testConnection">
                            {{ $t("customReport.dataSourceTestConnection") }}</a-button>
                          </div>
                        </a-modal>
                      </div>
</template>

<script>import * as module_614 from "@/constants/modules/5530.js";
import * as module_615 from "@/utils/runtime/c7eb.js";
import * as module_616 from "@/utils/runtime/1da1.js";
import * as module_617 from "@/api/services/41b1.js";
import * as module_618 from "@/constants/modules/8ea8.js";
import * as module_619 from "@/utils/modules/2877.js";
import * as __inline_41b1 from "@/api/services/41b1.js";
import * as __inline_8ea8 from "@/constants/modules/8ea8.js";
import * as __inline_2578 from "@/constants/modules/2578.js";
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
      var vm631 = this;
      return module_616.a(module_615.a().mark(function fn633() {
        return module_615.a().wrap(function (param635) {
          for (;;) switch (param635.prev = param635.next) {
            case 0:
              return vm631.visible = true, param635.next = 3, vm631.load();
            case 3:
            case "end":
              return param635.stop();
          }
        }, fn633);
      }))();
    },
    close: function () {
      this.visible = false;
      this.formVisible = false;
    },
    load: function () {
      var vm637 = this;
      return module_616.a(module_615.a().mark(function fn639() {
        var local640, local641;
        return module_615.a().wrap(function (param645) {
          for (;;) switch (param645.prev = param645.next) {
            case 0:
              return vm637.loading = true, param645.prev = 1, param645.next = 4, module_617.u();
            case 4:
              if (local640 = param645.sent, (local641 = local640 && local640.data) && Number(local641.code) === 0) {
                param645.next = 8;
                break;
              }
              throw new Error(local641 && local641.error ? local641.error : vm637.$t("customReport.operationFailed"));
            case 8:
              vm637.sources = Array.isArray(local641.sources) ? local641.sources : [];
              vm637.drivers = Array.isArray(local641.drivers) ? local641.drivers : [];
              param645.next = 15;
              break;
            case 12:
              param645.prev = 12;
              param645.t0 = param645.catch(1);
              vm637.$message.error(param645.t0.message || vm637.$t("customReport.operationFailed"));
            case 15:
              return param645.prev = 15, vm637.loading = false, param645.finish(15);
            case 18:
            case "end":
              return param645.stop();
          }
        }, fn639, null, [[1, 12, 15, 18]]);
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
    openEdit: function (param647) {
      this.editingUuid = param647.uuid;
      this.draft = module_614.a(module_614.a(module_614.a({}, {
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
      }), param647), {}, {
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
      return module_614.a(module_614.a({}, this.draft), {}, {
        uuid: this.editingUuid
      });
    },
    defaultPort: function (param649, param650) {
      return "influxdb" === param649 ? "3" === param650 ? "8181" : "8086" : {
        mysql: "3306",
        postgres: "5432",
        sqlserver: "1433",
        clickhouse: "9000",
        taos: "6041"
      }[param649] || "";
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
      var vm653 = this;
      return module_616.a(module_615.a().mark(function fn655() {
        var local656, local657, local658;
        return module_615.a().wrap(function (param663) {
          for (;;) switch (param663.prev = param663.next) {
            case 0:
              if (!(local656 = vm653.validate())) {
                param663.next = 4;
                break;
              }
              return vm653.$message.warning(local656), param663.abrupt("return");
            case 4:
              return vm653.testing = true, vm653.resetTest(), param663.prev = 6, param663.next = 9, module_617.H(vm653.payload());
            case 9:
              if (local657 = param663.sent, (local658 = local657 && local657.data) && Number(local658.code) === 0) {
                param663.next = 13;
                break;
              }
              throw new Error(local658 && local658.error ? local658.error : vm653.$t("customReport.dataSourceTestFailed"));
            case 13:
              vm653.testState = "success";
              vm653.testMessage = vm653.$t("customReport.dataSourceTestSuccess");
              param663.next = 21;
              break;
            case 17:
              param663.prev = 17;
              param663.t0 = param663.catch(6);
              vm653.testState = "error";
              vm653.testMessage = param663.t0.message || vm653.$t("customReport.dataSourceTestFailed");
            case 21:
              return param663.prev = 21, vm653.testing = false, param663.finish(21);
            case 24:
            case "end":
              return param663.stop();
          }
        }, fn655, null, [[6, 17, 21, 24]]);
      }))();
    },
    save: function () {
      var vm665 = this;
      return module_616.a(module_615.a().mark(function fn667() {
        var local668, local669, local670, local671;
        return module_615.a().wrap(function (param677) {
          for (;;) switch (param677.prev = param677.next) {
            case 0:
              if (!(local668 = vm665.validate())) {
                param677.next = 4;
                break;
              }
              return vm665.$message.warning(local668), param677.abrupt("return");
            case 4:
              if (vm665.saving = true, param677.prev = 5, local669 = vm665.payload(), !vm665.editingUuid) {
                param677.next = 13;
                break;
              }
              return param677.next = 10, module_617.J(vm665.editingUuid, local669);
            case 10:
              param677.t0 = param677.sent;
              param677.next = 16;
              break;
            case 13:
              return param677.next = 15, module_617.b(local669);
            case 15:
              param677.t0 = param677.sent;
            case 16:
              if (local670 = param677.t0, (local671 = local670 && local670.data) && Number(local671.code) === 0) {
                param677.next = 20;
                break;
              }
              throw new Error(local671 && local671.error ? local671.error : vm665.$t("customReport.operationFailed"));
            case 20:
              return vm665.$message.success(vm665.$t("customReport.dataSourceSaved")), vm665.resetDraft(), param677.next = 24, vm665.load();
            case 24:
              vm665.$emit("changed");
              param677.next = 30;
              break;
            case 27:
              param677.prev = 27;
              param677.t1 = param677.catch(5);
              vm665.$message.error(param677.t1.message || vm665.$t("customReport.operationFailed"));
            case 30:
              return param677.prev = 30, vm665.saving = false, param677.finish(30);
            case 33:
            case "end":
              return param677.stop();
          }
        }, fn667, null, [[5, 27, 30, 33]]);
      }))();
    },
    remove: function (param679) {
      var vm680 = this;
      return module_616.a(module_615.a().mark(function fn683() {
        var local684, local685;
        return module_615.a().wrap(function (param689) {
          for (;;) switch (param689.prev = param689.next) {
            case 0:
              return param689.prev = 0, param689.next = 3, module_617.f(param679.uuid);
            case 3:
              if (local684 = param689.sent, (local685 = local684 && local684.data) && Number(local685.code) === 0) {
                param689.next = 7;
                break;
              }
              throw new Error(local685 && local685.error ? local685.error : vm680.$t("customReport.operationFailed"));
            case 7:
              return vm680.$message.success(vm680.$t("customReport.dataSourceDeleted")), param689.next = 10, vm680.load();
            case 10:
              vm680.$emit("changed");
              param689.next = 16;
              break;
            case 13:
              param689.prev = 13;
              param689.t0 = param689.catch(0);
              vm680.$message.error(param689.t0.message || vm680.$t("customReport.operationFailed"));
            case 16:
            case "end":
              return param689.stop();
          }
        }, fn683, null, [[0, 13]]);
      }))();
    },
    driverLabel: function (param691) {
      var local692 = this.drivers.find(function (param695) {
        return param695.value === param691;
      });
      return local692 ? local692.label : param691;
    },
    endpoint: function (param697) {
      if ("sqlite" === param697.driver) return param697.filePath || "-";
      var local698 = "".concat(param697.host || "-").concat(param697.port ? ":".concat(param697.port) : "");
      return "influxdb" === param697.driver ? "".concat(local698, " / ").concat(param697.schema || "-", " / ").concat(param697.database || "-") : "".concat(local698, " / ").concat(param697.database || "-");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-195292e5.css"></style>
