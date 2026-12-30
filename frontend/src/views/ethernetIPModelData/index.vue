<template>
<a-card :title="$t(&quot;ethernetip.pointList&quot;)">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth="`add`" @click="openNew">
      {{ $t("ethernetip.addPoint") }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t("ethernetip.refresh") }}</a-button>
        <a-button icon="arrow-left" @click="back">
          {{ $t("ethernetip.back") }}</a-button>
        </a-space>
        <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="pagination">
          <template #type="slotProps">
            {{ typeLabel(slotProps) }}</template>
            <template #auth="slotProps">
              {{ authName(slotProps) }}</template>
              <template #action="slotProps">
                <a v-auth="`edit`" @click="(event161) => (openEdit(slotIndex))">
                  {{ $t("ethernetip.edit") }}</a>
                  <a-divider type="vertical">
                  </a-divider>
                  <a-popconfirm :title="$t(&quot;ethernetip.confirmPointDelete&quot;)" v-auth="`delete`" @confirm="(event163) => (remove(slotIndex.uuid))">
                    <a>
                      {{ $t("ethernetip.delete") }}</a>
                    </a-popconfirm>
                  </template>
                </a-table>
                <a-drawer :visible="visible" :title="editing?$t(&quot;ethernetip.editPoint&quot;):$t(&quot;ethernetip.addPoint&quot;)" width="720" :body-style="{paddingBottom:&quot;80px&quot;}" @close="close">
                  <a-form layout="vertical">
                    <a-row gutter="16">
                      <a-col span="12">
                        <a-form-item :label="$t(&quot;ethernetip.name&quot;)" :validate-status="errors.name?&quot;error&quot;:&quot;&quot;" :help="errors.name">
                          <a-input maxlength="250" v-model="form.name">
                          </a-input>
                        </a-form-item>
                      </a-col>
                      <a-col span="12">
                        <a-form-item :label="$t(&quot;ethernetip.tagName&quot;)" :validate-status="errors.tagName?&quot;error&quot;:&quot;&quot;" :help="errors.tagName">
                          <a-input maxlength="250" :placeholder="&quot;BIT&quot;===form.type?&quot;Program:Main.Status.3&quot;:&quot;ControllerTag&quot;" v-model="form.tagName">
                          </a-input>
                        </a-form-item>
                      </a-col>
                    </a-row>
                    <a-row gutter="16">
                      <a-col span="12">
                        <a-form-item :label="$t(&quot;ethernetip.dataType&quot;)" :validate-status="errors.type?&quot;error&quot;:&quot;&quot;" :help="errors.type">
                          <a-select v-model="form.type" @change="changeDataType">
                          </a-select>
                        </a-form-item>
                      </a-col>
                      <a-col span="12">
                        <a-form-item :label="$t(&quot;ethernetip.auth&quot;)" :validate-status="errors.auth?&quot;error&quot;:&quot;&quot;" :help="errors.auth">
                          <a-select v-model="form.auth">
                            <a-select-option value="ReadOnly">
                              {{ $t("ethernetip.readOnly") }}</a-select-option>
                              <a-select-option value="ReadWrite">
                                {{ $t("ethernetip.readWrite") }}</a-select-option>
                                <a-select-option value="WriteOnly">
                                  {{ $t("ethernetip.writeOnly") }}</a-select-option>
                                </a-select>
                              </a-form-item>
                            </a-col>
                          </a-row>
                          <a-row gutter="16">
                            <a-col span="12">
                              <a-form-item :label="$t(&quot;ethernetip.unit&quot;)" :validate-status="errors.unit?&quot;error&quot;:&quot;&quot;" :help="errors.unit">
                                <a-input maxlength="250" v-model="form.unit">
                                </a-input>
                              </a-form-item>
                            </a-col>
                            <template v-if="numericTypes.includes(form.type)">
                              <a-col span="12">
                                <a-form-item :label="$t(&quot;fins.conversion&quot;)" :validate-status="errors.conversionExpression?&quot;error&quot;:&quot;&quot;" :help="errors.conversionExpression">
                                  <a-input maxlength="250" :placeholder="$t(&quot;fins.conversionPlaceholder&quot;)" v-model="form.conversionExpression">
                                  </a-input>
                                </a-form-item>
                              </a-col>
                            </template>
                            <template v-else>
                            </template>
                          </a-row>
                          <a-row gutter="16">
                            <a-col span="12">
                              <a-form-item :label="$t(&quot;dataModel.editData.dataAlarm&quot;)">
                                <a-select v-model="alarmStatus" @change="alarmCharge">
                                  <a-select-option value="1">
                                    {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                    <a-select-option value="0">
                                      {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <a-col span="12">
                                  <a-form-item :label="$t(&quot;dataModel.editData.dataRecord&quot;)">
                                    <a-select v-model="recordStatus" @change="recordCharge">
                                      <a-select-option value="1">
                                        {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                        <a-select-option value="0">
                                          {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                        </a-select>
                                      </a-form-item>
                                    </a-col>
                                  </a-row>
                                  <template v-if="alarmStatus">
                                    <a-row gutter="16">
                                      <a-col span="12">
                                        <a-form-item :label="$t(&quot;dataModel.AlarmLevel&quot;)" :validate-status="errors.alarmLevel?&quot;error&quot;:&quot;&quot;" :help="errors.alarmLevel">
                                          <a-select v-model="form.alarmLevel">
                                            <a-select-option value="0">
                                              {{ $t("dataModel.alarm.Tips") }}</a-select-option>
                                              <a-select-option value="1">
                                                {{ $t("dataModel.alarm.Minor") }}</a-select-option>
                                                <a-select-option value="2">
                                                  {{ $t("dataModel.alarm.Importance") }}</a-select-option>
                                                  <a-select-option value="3">
                                                    {{ $t("dataModel.alarm.Urgency") }}</a-select-option>
                                                    <a-select-option value="4">
                                                      {{ $t("dataModel.alarm.Deadly") }}</a-select-option>
                                                    </a-select>
                                                  </a-form-item>
                                                </a-col>
                                                <a-col span="12">
                                                  <a-form-item :label="$t(&quot;dataModel.editData.AlarmMessage&quot;)" :validate-status="errors.AlarmMessage?&quot;error&quot;:&quot;&quot;" :help="errors.AlarmMessage">
                                                    <a-input maxlength="250" v-model="form.AlarmMessage">
                                                    </a-input>
                                                  </a-form-item>
                                                </a-col>
                                                <a-col span="12">
                                                  <a-form-item :label="$t(&quot;dataModel.editData.AlarmClearMessage&quot;)" :validate-status="errors.AlarmClearMessage?&quot;error&quot;:&quot;&quot;" :help="errors.AlarmClearMessage">
                                                    <a-input maxlength="250" v-model="form.AlarmClearMessage">
                                                    </a-input>
                                                  </a-form-item>
                                                </a-col>
                                              </a-row>
                                            </template>
                                            <template v-else>
                                            </template>
                                            <template v-if="recordStatus">
                                              <a-row gutter="16">
                                                <a-col span="12">
                                                  <a-form-item :label="$t(&quot;dataModel.dataRecordType&quot;)" :validate-status="errors.RecordType?&quot;error&quot;:&quot;&quot;" :help="errors.RecordType">
                                                    <a-select v-model="form.RecordType">
                                                      <a-select-option value="1">
                                                        {{ $t("dataModel.dataRecordTimely") }}</a-select-option>
                                                        <a-select-option value="0">
                                                          {{ $t("dataModel.dataRecordCharge") }}</a-select-option>
                                                          <a-select-option value="2">
                                                            {{ $t("dataModel.dataRecordNow") }}</a-select-option>
                                                            <a-select-option value="3">
                                                              {{ $t("dataModel.dataRecordChangeRate") }}</a-select-option>
                                                            </a-select>
                                                          </a-form-item>
                                                        </a-col>
                                                        <template v-if="0===form.RecordType||3===form.RecordType">
                                                          <a-col span="12">
                                                            <a-form-item :label="0===form.RecordType?$t(&quot;dataModel.dataRecordChargeValue&quot;):$t(&quot;dataModel.dataRecordChangeRateValue&quot;)" :validate-status="errors.RecordDataCharge?&quot;error&quot;:&quot;&quot;" :help="errors.RecordDataCharge">
                                                              <a-input maxlength="250" v-model="form.RecordDataCharge">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                        </template>
                                                        <template v-else>
                                                        </template>
                                                        <template v-if="1===form.RecordType">
                                                          <a-col span="12">
                                                            <a-form-item :label="$t(&quot;dataModel.editData.dataRecordTime&quot;)" :validate-status="errors.recordInterval?&quot;error&quot;:&quot;&quot;" :help="errors.recordInterval">
                                                              <a-input-number min="1" v-model="form.recordInterval" class="full-width">
                                                              </a-input-number>
                                                            </a-form-item>
                                                          </a-col>
                                                        </template>
                                                        <template v-else>
                                                        </template>
                                                      </a-row>
                                                    </template>
                                                    <template v-else>
                                                    </template>
                                                    <a-form-item :label="$t(&quot;ethernetip.description&quot;)" :validate-status="errors.Description?&quot;error&quot;:&quot;&quot;" :help="errors.Description">
                                                      <a-textarea rows="3" maxlength="250" v-model="form.Description">
                                                      </a-textarea>
                                                    </a-form-item>
                                                  </a-form>
                                                  <div class="drawer-footer">
                                                    <a-button type="primary" :loading="submitting" class="footer-action" @click="save">
                                                      {{ $t("ethernetip.save") }}</a-button>
                                                      <a-button :disabled="submitting" @click="close">
                                                        {{ $t("ethernetip.cancel") }}</a-button>
                                                      </div>
                                                    </a-drawer>
                                                  </a-card>
</template>

<script>import * as module_52 from "@/utils/modules/2909.js";
import * as module_53 from "@/utils/runtime/c7eb.js";
import * as module_54 from "@/utils/runtime/1da1.js";
import * as module_55 from "@/constants/modules/5530.js";
import * as module_56 from "@/api/services/2751.js";
import * as module_59 from "@/utils/modules/2877.js";
import * as __inline_2751 from "@/api/services/2751.js";
import * as __inline_27af from "@/constants/modules/27af.js";
var record57 = {
  name: "",
  tagName: "",
  type: "DINT",
  auth: "ReadOnly",
  unit: "",
  conversionExpression: "",
  alarmLevel: 0,
  AlarmMessage: "",
  AlarmClearMessage: "",
  RecordType: 0,
  recordInterval: 0,
  RecordDataCharge: "",
  Description: ""
};
export default {
  name: "EthernetIPModelData",
  authorize: {
    openNew: "add",
    openEdit: "edit",
    remove: "delete"
  },
  data: function () {
    return {
      rows: [],
      loading: false,
      submitting: false,
      visible: false,
      editing: false,
      alarmStatus: 0,
      recordStatus: 0,
      form: module_55.a({}, record57),
      errors: {},
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      types: ["BOOL", "BIT", "INT8", "UINT8", "INT16", "UINT16", "INT32", "UINT32", "INT64", "UINT64", "FLOAT", "DOUBLE", "STRING", "WORD", "DWORD", "LWORD", "SINT", "INT", "DINT", "LINT", "USINT", "UINT", "UDINT", "ULINT", "REAL", "LREAL", "BYTE"],
      numericTypes: ["INT8", "UINT8", "INT16", "UINT16", "INT32", "UINT32", "INT64", "UINT64", "FLOAT", "DOUBLE", "SINT", "INT", "DINT", "LINT", "USINT", "UINT", "UDINT", "ULINT", "REAL", "LREAL", "BYTE", "WORD", "DWORD", "LWORD"],
      typeLabels: {
        INT8: "INT8 (SINT)",
        UINT8: "UINT8 (USINT)",
        INT16: "INT16 (INT)",
        UINT16: "UINT16 (UINT)",
        INT32: "INT32 (DINT)",
        UINT32: "UINT32 (UDINT)",
        INT64: "INT64 (LINT)",
        UINT64: "UINT64 (ULINT)",
        FLOAT: "FLOAT (REAL)",
        DOUBLE: "DOUBLE (LREAL)",
        BIT: "BIT (Tag.Bit)"
      }
    };
  },
  computed: {
    columns: function () {
      return [{
        title: this.$t("ethernetip.name"),
        dataIndex: "name"
      }, {
        title: this.$t("ethernetip.tagName"),
        dataIndex: "tagName"
      }, {
        title: this.$t("ethernetip.dataType"),
        dataIndex: "type",
        scopedSlots: {
          customRender: "type"
        }
      }, {
        title: this.$t("ethernetip.auth"),
        dataIndex: "auth",
        scopedSlots: {
          customRender: "auth"
        }
      }, {
        title: this.$t("ethernetip.action"),
        key: "action",
        width: 130,
        scopedSlots: {
          customRender: "action"
        }
      }];
    }
  },
  created: function () {
    this.load();
  },
  methods: {
    integerOrDefault: function (param73, param74) {
      if (null == param73 || "string" == typeof param73 && "" === param73.trim()) return param74;
      var local75 = Number(param73);
      return Number.isInteger(local75) ? local75 : param74;
    },
    typeLabel: function (param79) {
      return this.typeLabels[param79] || param79;
    },
    authName: function (param81) {
      return this.$t({
        ReadOnly: "ethernetip.readOnly",
        ReadWrite: "ethernetip.readWrite",
        WriteOnly: "ethernetip.writeOnly"
      }[param81] || param81);
    },
    load: function () {
      var vm83 = this;
      return module_54.a(module_53.a().mark(function fn85() {
        var local86;
        return module_53.a().wrap(function (param89) {
          for (;;) switch (param89.prev = param89.next) {
            case 0:
              return vm83.loading = true, param89.prev = 1, param89.next = 4, module_56.d({
                muid: vm83.$route.params.uid
              });
            case 4:
              if ((local86 = param89.sent).data && local86.data.code === 0 && Array.isArray(local86.data.list)) {
                param89.next = 9;
                break;
              }
              return vm83.rows = [], vm83.$message.error(local86.data && local86.data.msg ? local86.data.msg : vm83.$t("ethernetip.loadFailed")), param89.abrupt("return");
            case 9:
              vm83.rows = local86.data.list;
              param89.next = 16;
              break;
            case 12:
              param89.prev = 12;
              param89.t0 = param89.catch(1);
              vm83.rows = [];
              vm83.$message.error(vm83.$t("ethernetip.loadFailed"));
            case 16:
              return param89.prev = 16, vm83.loading = false, param89.finish(16);
            case 19:
            case "end":
              return param89.stop();
          }
        }, fn85, null, [[1, 12, 16, 19]]);
      }))();
    },
    openNew: function () {
      this.open();
    },
    openEdit: function (param91) {
      this.open(param91);
    },
    open: function (param93) {
      this.editing = Boolean(param93);
      this.errors = {};
      this.alarmStatus = param93 && Number(param93.alarm) === 1 ? 1 : 0;
      this.recordStatus = param93 && Number(param93.record) === 1 ? 1 : 0;
      var local94 = param93 || {};
      this.form = module_55.a(module_55.a(module_55.a({}, record57), local94), {}, {
        name: String(local94.name || ""),
        tagName: String(local94.tagName || ""),
        type: String(local94.type || record57.type).toUpperCase(),
        auth: String(local94.auth || record57.auth),
        unit: String(local94.unit || ""),
        conversionExpression: String(local94.conversionExpression || ""),
        alarmLevel: this.integerOrDefault(local94.alarmLevel, 0),
        AlarmMessage: String(local94.AlarmMessage || ""),
        AlarmClearMessage: String(local94.AlarmClearMessage || ""),
        RecordType: this.integerOrDefault(local94.RecordType, 0),
        recordInterval: this.integerOrDefault(local94.recordInterval, 0),
        RecordDataCharge: String(local94.RecordDataCharge || ""),
        Description: String(local94.Description || "")
      });
      this.visible = true;
    },
    changeDataType: function (param97) {
      this.numericTypes.includes(param97) || (this.$set(this.form, "conversionExpression", ""), this.$delete(this.errors, "conversionExpression"));
    },
    close: function () {
      this.submitting || (this.visible = false);
    },
    requiredNumber: function (param99) {
      return null == param99 || "string" == typeof param99 && "" === param99.trim() ? NaN : Number(param99);
    },
    validatePoint: function (param101) {
      var vm102 = this,
        record103 = {};
      if (param101.name || (record103.name = this.$t("ethernetip.required")), param101.tagName || (record103.tagName = this.$t("ethernetip.required")), ["name", "tagName", "unit", "conversionExpression", "AlarmMessage", "AlarmClearMessage", "RecordDataCharge", "Description"].forEach(function (param117) {
        module_52.a(String(param101[param117] || "")).length > 250 && (record103[param117] = vm102.$t("fins.invalidPoint"));
      }), this.types.includes(param101.type) || (record103.type = this.$t("fins.invalidPoint")), ["ReadOnly", "ReadWrite", "WriteOnly"].includes(param101.auth) || (record103.auth = this.$t("fins.invalidPoint")), "BIT" === param101.type) {
        var local104 = String(param101.tagName || "").match(/\.(\d+)$/);
        (!local104 || Number(local104[1]) > 31) && (record103.tagName = this.$t("fins.invalidPoint"));
      }
      var local105 = String(param101.conversionExpression || "").trim();
      if (local105) {
        var local106 = local105.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
          local107 = local106 ? Number(local106[2]) : NaN;
        (!this.numericTypes.includes(param101.type) || !local106 || !Number.isFinite(local107) || "/" === local106[1] && local107 === 0 || "*" === local106[1] && local107 === 0 && "ReadOnly" !== param101.auth) && (record103.conversionExpression = this.$t("fins.invalidConversion"));
      }
      if (this.alarmStatus && ((!Number.isInteger(param101.alarmLevel) || param101.alarmLevel < 0 || param101.alarmLevel > 4) && (record103.alarmLevel = this.$t("fins.invalidPoint")), String(param101.AlarmMessage || "").trim() || (record103.AlarmMessage = this.$t("ethernetip.required"))), this.recordStatus && ((!Number.isInteger(param101.RecordType) || param101.RecordType < 0 || param101.RecordType > 3) && (record103.RecordType = this.$t("fins.invalidPoint")), (!Number.isInteger(param101.recordInterval) || param101.recordInterval < 0 || param101.RecordType === 1 && param101.recordInterval < 1) && (record103.recordInterval = this.$t("fins.invalidPoint")), [0, 3].includes(param101.RecordType))) {
        var local108 = Number(param101.RecordDataCharge);
        ("" === String(param101.RecordDataCharge).trim() || !Number.isFinite(local108) || local108 < 0) && (record103.RecordDataCharge = this.$t("fins.invalidPoint"));
      }
      return this.errors = record103, Object.keys(record103).length === 0;
    },
    buildPayload: function () {
      var local119 = this.recordStatus ? this.requiredNumber(this.form.RecordType) : 0;
      return {
        name: String(this.form.name || "").trim(),
        tagName: String(this.form.tagName || "").trim(),
        muid: this.$route.params.uid,
        type: String(this.form.type || "").toUpperCase(),
        auth: this.form.auth,
        unit: String(this.form.unit || "").trim(),
        conversionExpression: this.numericTypes.includes(this.form.type) ? String(this.form.conversionExpression || "").trim() : "",
        alarm: this.alarmStatus ? 1 : 0,
        alarmLevel: this.alarmStatus ? this.requiredNumber(this.form.alarmLevel) : 0,
        AlarmMessage: this.alarmStatus ? String(this.form.AlarmMessage || "") : "",
        AlarmClearMessage: this.alarmStatus ? String(this.form.AlarmClearMessage || "") : "",
        record: this.recordStatus ? 1 : 0,
        RecordType: local119,
        recordInterval: this.recordStatus && local119 === 1 ? this.requiredNumber(this.form.recordInterval) : 0,
        RecordDataCharge: this.recordStatus && [0, 3].includes(local119) ? String(this.form.RecordDataCharge || "") : "",
        Description: String(this.form.Description || "")
      };
    },
    save: function () {
      var vm121 = this;
      return module_54.a(module_53.a().mark(function fn123() {
        var local124, local125, local126, local127;
        return module_53.a().wrap(function (param133) {
          for (;;) switch (param133.prev = param133.next) {
            case 0:
              if (!vm121.submitting) {
                param133.next = 2;
                break;
              }
              return param133.abrupt("return");
            case 2:
              if (local124 = vm121.buildPayload(), vm121.validatePoint(local124)) {
                param133.next = 6;
                break;
              }
              return vm121.$message.error(vm121.$t("fins.invalidPoint")), param133.abrupt("return");
            case 6:
              return vm121.submitting = true, param133.prev = 7, local125 = vm121.editing ? module_56.c({
                muid: vm121.$route.params.uid,
                uuid: vm121.form.uuid,
                data: local124
              }) : module_56.a(local124), param133.next = 11, local125;
            case 11:
              if (local126 = param133.sent, local127 = vm121.editing ? 200 : 2002, local126.data && local126.data.code === local127) {
                param133.next = 16;
                break;
              }
              return vm121.$message.error(local126.data && local126.data.msg ? local126.data.msg : vm121.$t("ethernetip.saveFailed")), param133.abrupt("return");
            case 16:
              return vm121.visible = false, vm121.$message.success(vm121.$t("ethernetip.saveSuccess")), param133.next = 20, vm121.load();
            case 20:
              param133.next = 25;
              break;
            case 22:
              param133.prev = 22;
              param133.t0 = param133.catch(7);
              vm121.$message.error(vm121.$t("ethernetip.saveFailed"));
            case 25:
              return param133.prev = 25, vm121.submitting = false, param133.finish(25);
            case 28:
            case "end":
              return param133.stop();
          }
        }, fn123, null, [[7, 22, 25, 28]]);
      }))();
    },
    remove: function (param135) {
      var vm136 = this;
      return module_54.a(module_53.a().mark(function fn139() {
        var local140;
        return module_53.a().wrap(function (param143) {
          for (;;) switch (param143.prev = param143.next) {
            case 0:
              return param143.prev = 0, param143.next = 3, module_56.b({
                uuid: param135
              });
            case 3:
              if ((local140 = param143.sent).data && local140.data.code === 200) {
                param143.next = 7;
                break;
              }
              return vm136.$message.error(local140.data && local140.data.msg ? local140.data.msg : vm136.$t("ethernetip.deleteFailed")), param143.abrupt("return");
            case 7:
              return vm136.$message.success(vm136.$t("ethernetip.deleteSuccess")), param143.next = 10, vm136.load();
            case 10:
              param143.next = 15;
              break;
            case 12:
              param143.prev = 12;
              param143.t0 = param143.catch(0);
              vm136.$message.error(vm136.$t("ethernetip.deleteFailed"));
            case 15:
            case "end":
              return param143.stop();
          }
        }, fn139, null, [[0, 12]]);
      }))();
    },
    back: function () {
      this.$router.push("/DeviceModel/EthernetIPModel");
    },
    alarmCharge: function (param145) {
      this.alarmStatus = Number(param145) === 1 ? 1 : 0;
      this.$delete(this.errors, "alarmLevel");
      this.$delete(this.errors, "AlarmMessage");
    },
    recordCharge: function (param147) {
      this.recordStatus = Number(param147) === 1 ? 1 : 0;
      this.$delete(this.errors, "RecordType");
      this.$delete(this.errors, "recordInterval");
      this.$delete(this.errors, "RecordDataCharge");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4b40e5c7.css"></style>
