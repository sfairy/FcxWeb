<template>
<a-card :title="$t(&quot;comli.pointList&quot;)">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth="`add`" @click="(event149) => (open())">
      {{ $t("comli.addPoint") }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t("comli.refresh") }}</a-button>
        <a-button icon="arrow-left" @click="back">
          {{ $t("comli.back") }}</a-button>
        </a-space>
        <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
          <template #address="slotProps">
            {{ addressText(slotIndex) }}</template>
            <template #auth="slotProps">
              {{ authText(slotProps) }}</template>
              <template #action="slotProps">
                <a v-auth="`edit`" @click="(event161) => (open(slotIndex))">
                  {{ $t("comli.edit") }}</a>
                  <a-divider type="vertical">
                  </a-divider>
                  <a-popconfirm :title="$t(&quot;comli.confirmPointDelete&quot;)" v-auth="`delete`" @confirm="(event163) => (remove(slotIndex.uuid))">
                    <a>
                      {{ $t("comli.delete") }}</a>
                    </a-popconfirm>
                  </template>
                </a-table>
                <a-drawer :visible="visible" :title="editing?$t(&quot;comli.editPoint&quot;):$t(&quot;comli.addPoint&quot;)" :width="drawerWidth" :body-style="{paddingBottom:&quot;72px&quot;}" @close="close">
                  <a-form layout="vertical">
                    <a-row gutter="16">
                      <a-col xs="24" sm="12">
                        <a-form-item :label="$t(&quot;comli.name&quot;)">
                          <a-input maxlength="250" v-model="form.name">
                          </a-input>
                        </a-form-item>
                      </a-col>
                      <a-col xs="24" sm="12">
                        <a-form-item :label="$t(&quot;comli.station&quot;)">
                          <a-input-number min="1" max="247" v-model="form.station" class="full">
                          </a-input-number>
                        </a-form-item>
                      </a-col>
                    </a-row>
                    <a-row gutter="16">
                      <a-col xs="24" sm="12">
                        <a-form-item :label="$t(&quot;comli.area&quot;)">
                          <a-select v-model="form.area" @change="areaChanged">
                            <a-select-option value="0">
                              {{ $t("comli.area0") }}</a-select-option>
                              <a-select-option value="1">
                                {{ $t("comli.area1") }}</a-select-option>
                              </a-select>
                            </a-form-item>
                          </a-col>
                          <a-col xs="24" sm="12">
                            <a-form-item :label="$t(&quot;comli.address&quot;)">
                              <a-input-number min="0" :max="0===form.area?16383:3071" v-model="form.address" class="full">
                              </a-input-number>
                            </a-form-item>
                          </a-col>
                        </a-row>
                        <a-row gutter="16">
                          <a-col xs="24" sm="12">
                            <a-form-item :label="$t(&quot;comli.dataType&quot;)">
                              <a-select v-model="form.type" @change="typeChanged">
                              </a-select>
                            </a-form-item>
                          </a-col>
                          <template v-if="1===form.area&&&quot;BIT&quot;===form.type">
                            <a-col xs="24" sm="12">
                              <a-form-item :label="$t(&quot;comli.bit&quot;)">
                                <a-input-number min="0" max="15" v-model="form.bit" class="full">
                                </a-input-number>
                              </a-form-item>
                            </a-col>
                          </template>
                          <template v-else>
                            <template v-if="numericType">
                              <a-col xs="24" sm="12">
                                <a-form-item :label="$t(&quot;comli.endian&quot;)">
                                  <a-select v-model="form.endian">
                                  </a-select>
                                </a-form-item>
                              </a-col>
                            </template>
                            <template v-else>
                            </template>
                          </template>
                        </a-row>
                        <template v-if="&quot;STRING&quot;===form.type">
                          <a-row gutter="16">
                            <a-col xs="24" sm="12">
                              <a-form-item :label="$t(&quot;comli.stringLength&quot;)">
                                <a-input-number min="1" max="250" v-model="form.stringLength" class="full">
                                </a-input-number>
                              </a-form-item>
                            </a-col>
                            <a-col xs="24" sm="12">
                              <a-form-item :label="$t(&quot;comli.stringMode&quot;)">
                                <a-select v-model="form.stringMode">
                                </a-select>
                              </a-form-item>
                            </a-col>
                          </a-row>
                        </template>
                        <template v-else>
                        </template>
                        <a-row gutter="16">
                          <a-col xs="24" sm="12">
                            <a-form-item :label="$t(&quot;comli.auth&quot;)">
                              <a-select :disabled="1===form.area&&&quot;BIT&quot;===form.type" v-model="form.auth">
                                <a-select-option value="ReadOnly">
                                  {{ $t("comli.readOnly") }}</a-select-option>
                                  <a-select-option value="ReadWrite">
                                    {{ $t("comli.readWrite") }}</a-select-option>
                                    <a-select-option value="WriteOnly">
                                      {{ $t("comli.writeOnly") }}</a-select-option>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <a-col xs="24" sm="12">
                                  <a-form-item :label="$t(&quot;comli.unit&quot;)">
                                    <a-input maxlength="250" v-model="form.unit">
                                    </a-input>
                                  </a-form-item>
                                </a-col>
                              </a-row>
                              <template v-if="numericType">
                                <a-row gutter="16">
                                  <a-col span="24">
                                    <a-form-item :label="$t(&quot;fins.conversion&quot;)">
                                      <a-input maxlength="250" :placeholder="$t(&quot;fins.conversionPlaceholder&quot;)" v-model="form.conversionExpression">
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </template>
                              <template v-else>
                              </template>
                              <a-row gutter="16">
                                <a-col xs="24" sm="12">
                                  <a-form-item :label="$t(&quot;dataModel.editData.dataAlarm&quot;)">
                                    <a-select v-model="alarmStatus">
                                      <a-select-option value="1">
                                        {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                        <a-select-option value="0">
                                          {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                        </a-select>
                                      </a-form-item>
                                    </a-col>
                                    <a-col xs="24" sm="12">
                                      <a-form-item :label="$t(&quot;dataModel.editData.dataRecord&quot;)">
                                        <a-select v-model="recordStatus">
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
                                          <a-col xs="24" sm="12">
                                            <a-form-item :label="$t(&quot;dataModel.AlarmLevel&quot;)">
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
                                                    <a-col xs="24" sm="12">
                                                      <a-form-item :label="$t(&quot;dataModel.editData.AlarmMessage&quot;)">
                                                        <a-input maxlength="250" v-model="form.AlarmMessage">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col span="24">
                                                      <a-form-item :label="$t(&quot;dataModel.editData.AlarmClearMessage&quot;)">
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
                                                    <a-col xs="24" sm="12">
                                                      <a-form-item :label="$t(&quot;dataModel.dataRecordType&quot;)">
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
                                                              <a-col xs="24" sm="12">
                                                                <a-form-item :label="0===form.RecordType?$t(&quot;dataModel.dataRecordChargeValue&quot;):$t(&quot;dataModel.dataRecordChangeRateValue&quot;)">
                                                                  <a-input maxlength="250" v-model="form.RecordDataCharge">
                                                                  </a-input>
                                                                </a-form-item>
                                                              </a-col>
                                                            </template>
                                                            <template v-else>
                                                            </template>
                                                            <template v-if="1===form.RecordType">
                                                              <a-col xs="24" sm="12">
                                                                <a-form-item :label="$t(&quot;dataModel.editData.dataRecordTime&quot;)">
                                                                  <a-input-number min="1" v-model="form.recordInterval" class="full">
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
                                                        <a-form-item :label="$t(&quot;comli.description&quot;)">
                                                          <a-textarea rows="3" maxlength="250" v-model="form.Description">
                                                          </a-textarea>
                                                        </a-form-item>
                                                      </a-form>
                                                      <div class="footer">
                                                        <a-button type="primary" icon="save" :loading="submitting" class="save" @click="save">
                                                          {{ $t("comli.save") }}</a-button>
                                                          <a-button @click="close">
                                                            {{ $t("comli.cancel") }}</a-button>
                                                          </div>
                                                        </a-drawer>
                                                      </a-card>
</template>

<script>import * as module_58 from "@/utils/modules/2909.js";
import * as module_59 from "@/utils/runtime/c7eb.js";
import * as module_60 from "@/utils/runtime/1da1.js";
import * as module_61 from "@/constants/modules/5530.js";
import * as module_62 from "@/api/services/1f0c.js";
import * as module_65 from "@/utils/modules/2877.js";
import * as __inline_1f0c from "@/api/services/1f0c.js";
import * as __inline_1762 from "@/constants/modules/1762.js";
var record63 = {
  name: "",
  station: 1,
  area: 0,
  address: 0,
  bit: 0,
  type: "BIT",
  endian: "",
  stringLength: 16,
  stringMode: "L",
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
  name: "COMLIModelData",
  data: function () {
    return {
      rows: [],
      loading: false,
      submitting: false,
      visible: false,
      editing: false,
      alarmStatus: 0,
      recordStatus: 0,
      form: module_61.a({}, record63),
      drawerWidth: 720
    };
  },
  computed: {
    availableTypes: function () {
      return this.form.area === 0 ? ["BIT"] : ["INT16", "UINT16", "INT32", "UINT32", "INT64", "UINT64", "FLOAT", "DOUBLE", "BIT", "STRING"];
    },
    numericType: function () {
      return !["BIT", "STRING"].includes(this.form.type);
    },
    endianOptions: function () {
      return ["INT32", "UINT32", "FLOAT"].includes(this.form.type) ? ["LL", "LB", "BB", "BL"] : ["L", "B"];
    },
    columns: function () {
      return [{
        title: this.$t("comli.name"),
        dataIndex: "name"
      }, {
        title: this.$t("comli.address"),
        key: "address",
        scopedSlots: {
          customRender: "address"
        }
      }, {
        title: this.$t("comli.dataType"),
        dataIndex: "type"
      }, {
        title: this.$t("comli.auth"),
        dataIndex: "auth",
        scopedSlots: {
          customRender: "auth"
        }
      }, {
        title: this.$t("comli.action"),
        key: "action",
        width: 130,
        scopedSlots: {
          customRender: "action"
        }
      }];
    }
  },
  created: function () {
    this.resize();
    window.addEventListener("resize", this.resize);
    this.load();
  },
  beforeDestroy: function () {
    window.removeEventListener("resize", this.resize);
  },
  methods: {
    integerOrDefault: function (param79, param80) {
      if (null == param79 || "string" == typeof param79 && "" === param79.trim()) return param80;
      var local81 = Number(param79);
      return Number.isInteger(local81) ? local81 : param80;
    },
    requiredNumber: function (param85) {
      return null == param85 || "string" == typeof param85 && "" === param85.trim() ? NaN : Number(param85);
    },
    resize: function () {
      this.drawerWidth = Math.min(720, Math.max(320, window.innerWidth));
    },
    load: function () {
      var vm87 = this;
      return module_60.a(module_59.a().mark(function fn89() {
        var local90;
        return module_59.a().wrap(function (param93) {
          for (;;) switch (param93.prev = param93.next) {
            case 0:
              return vm87.loading = true, param93.prev = 1, param93.next = 4, module_62.d({
                muid: vm87.$route.params.uid
              });
            case 4:
              local90 = param93.sent;
              vm87.rows = local90.data && local90.data.code === 0 && Array.isArray(local90.data.list) ? local90.data.list : [];
              local90.data && local90.data.code === 0 || vm87.$message.error(local90.data && local90.data.msg || vm87.$t("comli.loadFailed"));
              param93.next = 13;
              break;
            case 9:
              param93.prev = 9;
              param93.t0 = param93.catch(1);
              vm87.rows = [];
              vm87.$message.error(vm87.$t("comli.loadFailed"));
            case 13:
              return param93.prev = 13, vm87.loading = false, param93.finish(13);
            case 16:
            case "end":
              return param93.stop();
          }
        }, fn89, null, [[1, 9, 13, 16]]);
      }))();
    },
    open: function (param95) {
      var local96 = param95 || {};
      this.editing = Boolean(param95);
      this.alarmStatus = param95 && Number(param95.alarm) === 1 ? 1 : 0;
      this.recordStatus = param95 && Number(param95.record) === 1 ? 1 : 0;
      this.form = module_61.a(module_61.a(module_61.a({}, record63), local96), {}, {
        station: this.integerOrDefault(local96.station, record63.station),
        area: this.integerOrDefault(local96.area, record63.area),
        address: this.integerOrDefault(local96.address, record63.address),
        bit: this.integerOrDefault(local96.bit, record63.bit),
        type: String(local96.type || record63.type).toUpperCase(),
        endian: String(local96.endian || ""),
        stringLength: this.integerOrDefault(local96.stringLength, record63.stringLength),
        stringMode: String(local96.stringMode || record63.stringMode).toUpperCase(),
        auth: String(local96.auth || record63.auth),
        unit: String(local96.unit || ""),
        conversionExpression: String(local96.conversionExpression || ""),
        alarmLevel: this.integerOrDefault(local96.alarmLevel, 0),
        AlarmMessage: String(local96.AlarmMessage || ""),
        AlarmClearMessage: String(local96.AlarmClearMessage || ""),
        RecordType: this.integerOrDefault(local96.RecordType, 0),
        recordInterval: this.integerOrDefault(local96.recordInterval, 0),
        RecordDataCharge: String(local96.RecordDataCharge || ""),
        Description: String(local96.Description || "")
      });
      this.form.area === 0 && (this.form.type = "BIT");
      this.form.area === 1 && "BIT" === this.form.type && (this.form.auth = "ReadOnly");
      this.visible = true;
    },
    close: function () {
      this.submitting || (this.visible = false);
    },
    back: function () {
      this.$router.push("/DeviceModel/COMLIModel");
    },
    areaChanged: function (param99) {
      param99 === 0 ? (this.form.type = "BIT", this.form.bit = 0, this.form.endian = "", this.form.conversionExpression = "") : this.availableTypes.includes(this.form.type) ? "BIT" === this.form.type && (this.form.auth = "ReadOnly") : (this.form.type = "INT16", this.form.endian = "L");
    },
    typeChanged: function (param101) {
      "BIT" === param101 ? (this.form.endian = "", this.form.conversionExpression = "", this.form.area === 1 && (this.form.auth = "ReadOnly")) : "STRING" === param101 ? (this.form.endian = "", this.form.conversionExpression = "", this.form.stringMode = this.form.stringMode || "L") : this.form.endian = ["INT32", "UINT32", "FLOAT"].includes(param101) ? "LL" : "L";
    },
    authText: function (param103) {
      return this.$t({
        ReadOnly: "comli.readOnly",
        ReadWrite: "comli.readWrite",
        WriteOnly: "comli.writeOnly"
      }[param103] || param103);
    },
    addressText: function (param105) {
      var local106 = "".concat(param105.station, "!").concat(param105.area, ".").concat(param105.address);
      return param105.area === 1 && "BIT" === param105.type && (local106 += ".".concat(param105.bit)), param105.endian && (local106 += "#".concat(param105.endian)), "STRING" === param105.type && (local106 += ".".concat(param105.stringLength).concat(param105.stringMode)), local106;
    },
    payload: function () {
      var local109 = this.recordStatus ? this.requiredNumber(this.form.RecordType) : 0;
      return {
        name: String(this.form.name || "").trim(),
        station: Number(this.form.station),
        area: Number(this.form.area),
        address: Number(this.form.address),
        bit: Number(this.form.bit || 0),
        type: this.form.type,
        endian: this.numericType ? this.form.endian : "",
        stringLength: "STRING" === this.form.type ? Number(this.form.stringLength) : 0,
        stringMode: "STRING" === this.form.type ? this.form.stringMode : "",
        auth: this.form.area === 1 && "BIT" === this.form.type ? "ReadOnly" : this.form.auth,
        muid: this.$route.params.uid,
        unit: String(this.form.unit || "").trim(),
        conversionExpression: this.numericType ? String(this.form.conversionExpression || "").trim() : "",
        alarm: this.alarmStatus ? 1 : 0,
        alarmLevel: this.alarmStatus ? this.requiredNumber(this.form.alarmLevel) : 0,
        AlarmMessage: this.alarmStatus ? String(this.form.AlarmMessage || "").trim() : "",
        AlarmClearMessage: this.alarmStatus ? String(this.form.AlarmClearMessage || "").trim() : "",
        record: this.recordStatus ? 1 : 0,
        RecordType: local109,
        recordInterval: this.recordStatus && local109 === 1 ? this.requiredNumber(this.form.recordInterval) : 0,
        RecordDataCharge: this.recordStatus && [0, 3].includes(local109) ? String(this.form.RecordDataCharge || "").trim() : "",
        Description: String(this.form.Description || "").trim()
      };
    },
    valid: function (param111) {
      if (["name", "unit", "conversionExpression", "AlarmMessage", "AlarmClearMessage", "RecordDataCharge", "Description"].some(function (param119) {
        return module_58.a(String(param111[param119] || "")).length > 250;
      })) return false;
      if (!param111.name || !Number.isInteger(param111.station) || param111.station < 1 || param111.station > 247) return false;
      if (![0, 1].includes(param111.area) || !Number.isInteger(param111.address) || param111.address < 0 || param111.address > (param111.area === 0 ? 16383 : 3071)) return false;
      if (!this.availableTypes.includes(param111.type) || !["ReadOnly", "ReadWrite", "WriteOnly"].includes(param111.auth)) return false;
      if (param111.area === 1 && "BIT" === param111.type && (!Number.isInteger(param111.bit) || param111.bit < 0 || param111.bit > 15 || "ReadOnly" !== param111.auth)) return false;
      if (this.numericType && !this.endianOptions.includes(param111.endian)) return false;
      if ("STRING" === param111.type && (!Number.isInteger(param111.stringLength) || param111.stringLength < 1 || param111.stringLength > 250 || !["H", "L", "D", "E"].includes(param111.stringMode))) return false;
      var local112 = String(param111.conversionExpression || "").trim();
      if (local112) {
        var local113 = local112.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
          local114 = local113 ? Number(local113[2]) : NaN;
        if (!this.numericType || !local113 || !Number.isFinite(local114) || "/" === local113[1] && local114 === 0 || "*" === local113[1] && local114 === 0 && "ReadOnly" !== param111.auth) return false;
      }
      if (param111.alarm === 1 && (!Number.isInteger(param111.alarmLevel) || param111.alarmLevel < 0 || param111.alarmLevel > 4 || !param111.AlarmMessage)) return false;
      if (param111.record === 1) {
        if (!Number.isInteger(param111.RecordType) || param111.RecordType < 0 || param111.RecordType > 3) return false;
        if (param111.RecordType === 1 && (!Number.isInteger(param111.recordInterval) || param111.recordInterval < 1)) return false;
        if ([0, 3].includes(param111.RecordType) && ("" === param111.RecordDataCharge || !Number.isFinite(Number(param111.RecordDataCharge)) || Number(param111.RecordDataCharge) < 0)) return false;
      }
      return true;
    },
    save: function () {
      var vm121 = this;
      return module_60.a(module_59.a().mark(function fn123() {
        var local124, local125, local126, local127;
        return module_59.a().wrap(function (param133) {
          for (;;) switch (param133.prev = param133.next) {
            case 0:
              if (local124 = vm121.payload(), vm121.valid(local124)) {
                param133.next = 4;
                break;
              }
              return vm121.$message.error(vm121.$t("comli.invalidPoint")), param133.abrupt("return");
            case 4:
              return vm121.submitting = true, param133.prev = 5, local125 = vm121.editing ? module_62.c({
                muid: vm121.$route.params.uid,
                uuid: vm121.form.uuid,
                data: local124
              }) : module_62.a(local124), param133.next = 9, local125;
            case 9:
              if (local126 = param133.sent, local127 = vm121.editing ? 200 : 2002, local126.data && local126.data.code === local127) {
                param133.next = 14;
                break;
              }
              return vm121.$message.error(local126.data && local126.data.msg || vm121.$t("comli.saveFailed")), param133.abrupt("return");
            case 14:
              return vm121.visible = false, vm121.$message.success(vm121.$t("comli.saveSuccess")), param133.next = 18, vm121.load();
            case 18:
              param133.next = 23;
              break;
            case 20:
              param133.prev = 20;
              param133.t0 = param133.catch(5);
              vm121.$message.error(vm121.$t("comli.saveFailed"));
            case 23:
              return param133.prev = 23, vm121.submitting = false, param133.finish(23);
            case 26:
            case "end":
              return param133.stop();
          }
        }, fn123, null, [[5, 20, 23, 26]]);
      }))();
    },
    remove: function (param135) {
      var vm136 = this;
      return module_60.a(module_59.a().mark(function fn139() {
        var local140;
        return module_59.a().wrap(function (param143) {
          for (;;) switch (param143.prev = param143.next) {
            case 0:
              return param143.prev = 0, param143.next = 3, module_62.b({
                uuid: param135
              });
            case 3:
              if ((local140 = param143.sent).data && local140.data.code === 200) {
                param143.next = 7;
                break;
              }
              return vm136.$message.error(local140.data && local140.data.msg || vm136.$t("comli.deleteFailed")), param143.abrupt("return");
            case 7:
              return vm136.$message.success(vm136.$t("comli.deleteSuccess")), param143.next = 10, vm136.load();
            case 10:
              param143.next = 15;
              break;
            case 12:
              param143.prev = 12;
              param143.t0 = param143.catch(0);
              vm136.$message.error(vm136.$t("comli.deleteFailed"));
            case 15:
            case "end":
              return param143.stop();
          }
        }, fn139, null, [[0, 12]]);
      }))();
    }
  }
};</script>
<style src="@/styles/chunks/chunk-21af628d.css"></style>
