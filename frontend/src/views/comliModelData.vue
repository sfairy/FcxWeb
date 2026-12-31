<template>
<a-card :title="$t('comli.pointList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="open()">
      {{ $t('comli.addPoint') }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('comli.refresh') }}</a-button>
        <a-button icon="arrow-left" @click="back">
          {{ $t('comli.back') }}</a-button>
        </a-space>
        <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
          <template #address="slotScope, slotData">
            {{ addressText(slotData) }}</template>
            <template #auth="slotScope">
              {{ authText(slotScope) }}</template>
              <template #action="slotScope, slotData">
                <a v-auth:role="'edit'" @click="open(slotData)">
                  {{ $t('comli.edit') }}</a>
                  <a-divider type="vertical">
                  </a-divider>
                  <a-popconfirm :title="$t('comli.confirmPointDelete')" v-auth:role="'delete'" @confirm="remove(slotData.uuid)">
                    <a>
                      {{ $t('comli.delete') }}</a>
                    </a-popconfirm>
                  </template>
                </a-table>
                <a-drawer :visible="visible" :title="editing?$t('comli.editPoint'):$t('comli.addPoint')" :width="drawerWidth" :body-style="{paddingBottom:'72px'}" @close="close">
                  <a-form layout="vertical">
                    <a-row :gutter="16">
                      <a-col :xs="24" :sm="12">
                        <a-form-item :label="$t('comli.name')">
                          <a-input :maxlength="250" v-model="form.name">
                          </a-input>
                        </a-form-item>
                      </a-col>
                      <a-col :xs="24" :sm="12">
                        <a-form-item :label="$t('comli.station')">
                          <a-input-number class="full" :min="1" :max="247" v-model="form.station">
                          </a-input-number>
                        </a-form-item>
                      </a-col>
                    </a-row>
                    <a-row :gutter="16">
                      <a-col :xs="24" :sm="12">
                        <a-form-item :label="$t('comli.area')">
                          <a-select v-model="form.area" @change="areaChanged">
                            <a-select-option :value="0">
                              {{ $t('comli.area0') }}</a-select-option>
                              <a-select-option :value="1">
                                {{ $t('comli.area1') }}</a-select-option>
                              </a-select>
                            </a-form-item>
                          </a-col>
                          <a-col :xs="24" :sm="12">
                            <a-form-item :label="$t('comli.address')">
                              <a-input-number class="full" :min="0" :max="0===form.area?16383:3071" v-model="form.address">
                              </a-input-number>
                            </a-form-item>
                          </a-col>
                        </a-row>
                        <a-row :gutter="16">
                          <a-col :xs="24" :sm="12">
                            <a-form-item :label="$t('comli.dataType')">
                              <a-select v-model="form.type" @change="typeChanged">
                                <template v-for="item in availableTypes">
                                  <a-select-option :value="item" :key="item">
                                    {{ item }}</a-select-option>
                                  </template>
                                </a-select>
                              </a-form-item>
                            </a-col>
                            <template v-if="1===form.area&amp;&amp;'BIT'===form.type">
                              <a-col :xs="24" :sm="12">
                                <a-form-item :label="$t('comli.bit')">
                                  <a-input-number class="full" :min="0" :max="15" v-model="form.bit">
                                  </a-input-number>
                                </a-form-item>
                              </a-col>
                            </template>
                            <template v-else>
                              <template v-if="numericType">
                                <a-col :xs="24" :sm="12">
                                  <a-form-item :label="$t('comli.endian')">
                                    <a-select v-model="form.endian">
                                      <template v-for="item in endianOptions">
                                        <a-select-option :value="item" :key="item">
                                          #{{ item }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </template>
                              </template>
                            </a-row>
                            <template v-if="'STRING'===form.type">
                              <a-row :gutter="16">
                                <a-col :xs="24" :sm="12">
                                  <a-form-item :label="$t('comli.stringLength')">
                                    <a-input-number class="full" :min="1" :max="250" v-model="form.stringLength">
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                                <a-col :xs="24" :sm="12">
                                  <a-form-item :label="$t('comli.stringMode')">
                                    <a-select v-model="form.stringMode">
                                      <template v-for="item in ['H','L','D','E']">
                                        <a-select-option :value="item" :key="item">
                                          {{ item }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </template>
                              <a-row :gutter="16">
                                <a-col :xs="24" :sm="12">
                                  <a-form-item :label="$t('comli.auth')">
                                    <a-select :disabled="1===form.area&amp;&amp;'BIT'===form.type" v-model="form.auth">
                                      <a-select-option value="ReadOnly">
                                        {{ $t('comli.readOnly') }}</a-select-option>
                                        <a-select-option value="ReadWrite">
                                          {{ $t('comli.readWrite') }}</a-select-option>
                                          <a-select-option value="WriteOnly">
                                            {{ $t('comli.writeOnly') }}</a-select-option>
                                          </a-select>
                                        </a-form-item>
                                      </a-col>
                                      <a-col :xs="24" :sm="12">
                                        <a-form-item :label="$t('comli.unit')">
                                          <a-input :maxlength="250" v-model="form.unit">
                                          </a-input>
                                        </a-form-item>
                                      </a-col>
                                    </a-row>
                                    <template v-if="numericType">
                                      <a-row :gutter="16">
                                        <a-col :span="24">
                                          <a-form-item :label="$t('fins.conversion')">
                                            <a-input :maxlength="250" :placeholder="$t('fins.conversionPlaceholder')" v-model="form.conversionExpression">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                      </a-row>
                                    </template>
                                    <a-row :gutter="16">
                                      <a-col :xs="24" :sm="12">
                                        <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                          <a-select v-model="alarmStatus">
                                            <a-select-option :value="1">
                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                              <a-select-option :value="0">
                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                              </a-select>
                                            </a-form-item>
                                          </a-col>
                                          <a-col :xs="24" :sm="12">
                                            <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                              <a-select v-model="recordStatus">
                                                <a-select-option :value="1">
                                                  {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                  <a-select-option :value="0">
                                                    {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                  </a-select>
                                                </a-form-item>
                                              </a-col>
                                            </a-row>
                                            <template v-if="alarmStatus">
                                              <a-row :gutter="16">
                                                <a-col :xs="24" :sm="12">
                                                  <a-form-item :label="$t('dataModel.AlarmLevel')">
                                                    <a-select v-model="form.alarmLevel">
                                                      <a-select-option :value="0">
                                                        {{ $t('dataModel.alarm.Tips') }}</a-select-option>
                                                        <a-select-option :value="1">
                                                          {{ $t('dataModel.alarm.Minor') }}</a-select-option>
                                                          <a-select-option :value="2">
                                                            {{ $t('dataModel.alarm.Importance') }}</a-select-option>
                                                            <a-select-option :value="3">
                                                              {{ $t('dataModel.alarm.Urgency') }}</a-select-option>
                                                              <a-select-option :value="4">
                                                                {{ $t('dataModel.alarm.Deadly') }}</a-select-option>
                                                              </a-select>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :xs="24" :sm="12">
                                                            <a-form-item :label="$t('dataModel.editData.AlarmMessage')">
                                                              <a-input :maxlength="250" v-model="form.AlarmMessage">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="24">
                                                            <a-form-item :label="$t('dataModel.editData.AlarmClearMessage')">
                                                              <a-input :maxlength="250" v-model="form.AlarmClearMessage">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                        </a-row>
                                                      </template>
                                                      <template v-if="recordStatus">
                                                        <a-row :gutter="16">
                                                          <a-col :xs="24" :sm="12">
                                                            <a-form-item :label="$t('dataModel.dataRecordType')">
                                                              <a-select v-model="form.RecordType">
                                                                <a-select-option :value="1">
                                                                  {{ $t('dataModel.dataRecordTimely') }}</a-select-option>
                                                                  <a-select-option :value="0">
                                                                    {{ $t('dataModel.dataRecordCharge') }}</a-select-option>
                                                                    <a-select-option :value="2">
                                                                      {{ $t('dataModel.dataRecordNow') }}</a-select-option>
                                                                      <a-select-option :value="3">
                                                                        {{ $t('dataModel.dataRecordChangeRate') }}</a-select-option>
                                                                      </a-select>
                                                                    </a-form-item>
                                                                  </a-col>
                                                                  <template v-if="0===form.RecordType||3===form.RecordType">
                                                                    <a-col :xs="24" :sm="12">
                                                                      <a-form-item :label="0===form.RecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                        <a-input :maxlength="250" v-model="form.RecordDataCharge">
                                                                        </a-input>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                  </template>
                                                                  <template v-if="1===form.RecordType">
                                                                    <a-col :xs="24" :sm="12">
                                                                      <a-form-item :label="$t('dataModel.editData.dataRecordTime')">
                                                                        <a-input-number class="full" :min="1" v-model="form.recordInterval">
                                                                        </a-input-number>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                  </template>
                                                                </a-row>
                                                              </template>
                                                              <a-form-item :label="$t('comli.description')">
                                                                <a-textarea :rows="3" :maxlength="250" v-model="form.Description">
                                                                </a-textarea>
                                                              </a-form-item>
                                                            </a-form>
                                                            <div class="footer">
                                                              <a-button class="save" type="primary" icon="save" :loading="submitting" @click="save">
                                                                {{ $t('comli.save') }}</a-button>
                                                                <a-button @click="close">
                                                                  {{ $t('comli.cancel') }}</a-button>
                                                                </div>
                                                              </a-drawer>
                                                            </a-card>
</template>

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as comliApi from "@/api/services/comliApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
var entityRecord = {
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
      form: extendsHelper({}, entityRecord),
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
    integerOrDefault: function (trimValue, itemValue) {
      if (null == trimValue || "string" == typeof trimValue && "" === trimValue.trim()) return itemValue;
      var numericValue = Number(trimValue);
      return Number.isInteger(numericValue) ? numericValue : itemValue;
    },
    requiredNumber: function (trimValue2) {
      return null == trimValue2 || "string" == typeof trimValue2 && "" === trimValue2.trim() ? NaN : Number(trimValue2);
    },
    resize: function () {
      this.drawerWidth = Math.min(720, Math.max(320, window.innerWidth));
    },
    load: function () {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, comliApi.getCOMLIDataList({
                muid: componentInstance.$route.params.uid
              });
            case 4:
              localValue = prevValue.sent;
              componentInstance.rows = localValue.data && localValue.data.code === 0 && Array.isArray(localValue.data.list) ? localValue.data.list : [];
              localValue.data && localValue.data.code === 0 || componentInstance.$message.error(localValue.data && localValue.data.msg || componentInstance.$t("comli.loadFailed"));
              prevValue.next = 13;
              break;
            case 9:
              prevValue.prev = 9;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.rows = [];
              componentInstance.$message.error(componentInstance.$t("comli.loadFailed"));
            case 13:
              return prevValue.prev = 13, componentInstance.loading = false, prevValue.finish(13);
            case 16:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 9, 13, 16]]);
      }))();
    },
    open: function (alarmValue) {
      var selectedValue = alarmValue || {};
      this.editing = Boolean(alarmValue);
      this.alarmStatus = alarmValue && Number(alarmValue.alarm) === 1 ? 1 : 0;
      this.recordStatus = alarmValue && Number(alarmValue.record) === 1 ? 1 : 0;
      this.form = extendsHelper(extendsHelper(extendsHelper({}, entityRecord), selectedValue), {}, {
        station: this.integerOrDefault(selectedValue.station, entityRecord.station),
        area: this.integerOrDefault(selectedValue.area, entityRecord.area),
        address: this.integerOrDefault(selectedValue.address, entityRecord.address),
        bit: this.integerOrDefault(selectedValue.bit, entityRecord.bit),
        type: String(selectedValue.type || entityRecord.type).toUpperCase(),
        endian: String(selectedValue.endian || ""),
        stringLength: this.integerOrDefault(selectedValue.stringLength, entityRecord.stringLength),
        stringMode: String(selectedValue.stringMode || entityRecord.stringMode).toUpperCase(),
        auth: String(selectedValue.auth || entityRecord.auth),
        unit: String(selectedValue.unit || ""),
        conversionExpression: String(selectedValue.conversionExpression || ""),
        alarmLevel: this.integerOrDefault(selectedValue.alarmLevel, 0),
        AlarmMessage: String(selectedValue.AlarmMessage || ""),
        AlarmClearMessage: String(selectedValue.AlarmClearMessage || ""),
        RecordType: this.integerOrDefault(selectedValue.RecordType, 0),
        recordInterval: this.integerOrDefault(selectedValue.recordInterval, 0),
        RecordDataCharge: String(selectedValue.RecordDataCharge || ""),
        Description: String(selectedValue.Description || "")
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
    areaChanged: function (value) {
      value === 0 ? (this.form.type = "BIT", this.form.bit = 0, this.form.endian = "", this.form.conversionExpression = "") : this.availableTypes.includes(this.form.type) ? "BIT" === this.form.type && (this.form.auth = "ReadOnly") : (this.form.type = "INT16", this.form.endian = "L");
    },
    typeChanged: function (currentValue) {
      "BIT" === currentValue ? (this.form.endian = "", this.form.conversionExpression = "", this.form.area === 1 && (this.form.auth = "ReadOnly")) : "STRING" === currentValue ? (this.form.endian = "", this.form.conversionExpression = "", this.form.stringMode = this.form.stringMode || "L") : this.form.endian = ["INT32", "UINT32", "FLOAT"].includes(currentValue) ? "LL" : "L";
    },
    authText: function (fieldValue) {
      return this.$t({
        ReadOnly: "comli.readOnly",
        ReadWrite: "comli.readWrite",
        WriteOnly: "comli.writeOnly"
      }[fieldValue] || fieldValue);
    },
    addressText: function (recordData) {
      var derivedList = "".concat(recordData.station, "!").concat(recordData.area, ".").concat(recordData.address);
      return recordData.area === 1 && "BIT" === recordData.type && (derivedList += ".".concat(recordData.bit)), recordData.endian && (derivedList += "#".concat(recordData.endian)), "STRING" === recordData.type && (derivedList += ".".concat(recordData.stringLength).concat(recordData.stringMode)), derivedList;
    },
    payload: function () {
      var selectedValue2 = this.recordStatus ? this.requiredNumber(this.form.RecordType) : 0;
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
        RecordType: selectedValue2,
        recordInterval: this.recordStatus && selectedValue2 === 1 ? this.requiredNumber(this.form.recordInterval) : 0,
        RecordDataCharge: this.recordStatus && [0, 3].includes(selectedValue2) ? String(this.form.RecordDataCharge || "").trim() : "",
        Description: String(this.form.Description || "").trim()
      };
    },
    valid: function (recordItem) {
      if (["name", "unit", "conversionExpression", "AlarmMessage", "AlarmClearMessage", "RecordDataCharge", "Description"].some(function (item) {
        return toConsumableArray(String(recordItem[item] || "")).length > 250;
      })) return false;
      if (!recordItem.name || !Number.isInteger(recordItem.station) || recordItem.station < 1 || recordItem.station > 247) return false;
      if (![0, 1].includes(recordItem.area) || !Number.isInteger(recordItem.address) || recordItem.address < 0 || recordItem.address > (recordItem.area === 0 ? 16383 : 3071)) return false;
      if (!this.availableTypes.includes(recordItem.type) || !["ReadOnly", "ReadWrite", "WriteOnly"].includes(recordItem.auth)) return false;
      if (recordItem.area === 1 && "BIT" === recordItem.type && (!Number.isInteger(recordItem.bit) || recordItem.bit < 0 || recordItem.bit > 15 || "ReadOnly" !== recordItem.auth)) return false;
      if (this.numericType && !this.endianOptions.includes(recordItem.endian)) return false;
      if ("STRING" === recordItem.type && (!Number.isInteger(recordItem.stringLength) || recordItem.stringLength < 1 || recordItem.stringLength > 250 || !["H", "L", "D", "E"].includes(recordItem.stringMode))) return false;
      var normalizedText = String(recordItem.conversionExpression || "").trim();
      if (normalizedText) {
        var matchValue = normalizedText.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
          selectedValue3 = matchValue ? Number(matchValue[2]) : NaN;
        if (!this.numericType || !matchValue || !Number.isFinite(selectedValue3) || "/" === matchValue[1] && selectedValue3 === 0 || "*" === matchValue[1] && selectedValue3 === 0 && "ReadOnly" !== recordItem.auth) return false;
      }
      if (recordItem.alarm === 1 && (!Number.isInteger(recordItem.alarmLevel) || recordItem.alarmLevel < 0 || recordItem.alarmLevel > 4 || !recordItem.AlarmMessage)) return false;
      if (recordItem.record === 1) {
        if (!Number.isInteger(recordItem.RecordType) || recordItem.RecordType < 0 || recordItem.RecordType > 3) return false;
        if (recordItem.RecordType === 1 && (!Number.isInteger(recordItem.recordInterval) || recordItem.recordInterval < 1)) return false;
        if ([0, 3].includes(recordItem.RecordType) && ("" === recordItem.RecordDataCharge || !Number.isFinite(Number(recordItem.RecordDataCharge)) || Number(recordItem.RecordDataCharge) < 0)) return false;
      }
      return true;
    },
    save: function () {
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue2, localValue3, localValue4, localValue5;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              if (localValue2 = componentInstance2.payload(), componentInstance2.valid(localValue2)) {
                prevValue2.next = 4;
                break;
              }
              return componentInstance2.$message.error(componentInstance2.$t("comli.invalidPoint")), prevValue2.abrupt("return");
            case 4:
              return componentInstance2.submitting = true, prevValue2.prev = 5, localValue3 = componentInstance2.editing ? comliApi.editCOMLIData({
                muid: componentInstance2.$route.params.uid,
                uuid: componentInstance2.form.uuid,
                data: localValue2
              }) : comliApi.addCOMLIData(localValue2), prevValue2.next = 9, localValue3;
            case 9:
              if (localValue4 = prevValue2.sent, localValue5 = componentInstance2.editing ? 200 : 2002, localValue4.data && localValue4.data.code === localValue5) {
                prevValue2.next = 14;
                break;
              }
              return componentInstance2.$message.error(localValue4.data && localValue4.data.msg || componentInstance2.$t("comli.saveFailed")), prevValue2.abrupt("return");
            case 14:
              return componentInstance2.visible = false, componentInstance2.$message.success(componentInstance2.$t("comli.saveSuccess")), prevValue2.next = 18, componentInstance2.load();
            case 18:
              prevValue2.next = 23;
              break;
            case 20:
              prevValue2.prev = 20;
              prevValue2.t0 = prevValue2.catch(5);
              componentInstance2.$message.error(componentInstance2.$t("comli.saveFailed"));
            case 23:
              return prevValue2.prev = 23, componentInstance2.submitting = false, prevValue2.finish(23);
            case 26:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2, null, [[5, 20, 23, 26]]);
      }))();
    },
    remove: function (entryValue) {
      var componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
        var localValue6;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              return prevValue3.prev = 0, prevValue3.next = 3, comliApi.delCOMLIData({
                uuid: entryValue
              });
            case 3:
              if ((localValue6 = prevValue3.sent).data && localValue6.data.code === 200) {
                prevValue3.next = 7;
                break;
              }
              return componentInstance3.$message.error(localValue6.data && localValue6.data.msg || componentInstance3.$t("comli.deleteFailed")), prevValue3.abrupt("return");
            case 7:
              return componentInstance3.$message.success(componentInstance3.$t("comli.deleteSuccess")), prevValue3.next = 10, componentInstance3.load();
            case 10:
              prevValue3.next = 15;
              break;
            case 12:
              prevValue3.prev = 12;
              prevValue3.t0 = prevValue3.catch(0);
              componentInstance3.$message.error(componentInstance3.$t("comli.deleteFailed"));
            case 15:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue3, null, [[0, 12]]);
      }))();
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-21af628d.css */
.operator {
  margin-bottom: 16px;
}
.full {
  width: 100%;
}
.footer {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 100%;
  padding: 10px 16px;
  text-align: right;
  background: #fff;
  border-top: 1px solid #e8e8e8;
}
.save {
  margin-right: 8px;
}
</style>
