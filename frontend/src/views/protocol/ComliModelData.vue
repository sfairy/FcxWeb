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
        <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as comliApi from "@/api/services/ComliApi";
var entityRecord: Record<string, any> = {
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
export default defineLooseComponent({
  name: "COMLIModelData",
  data: function(this: any) {
    return {
      tableRows: [],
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
    availableTypes: function(this: any) {
      return this.form.area === 0 ? ["BIT"] : ["INT16", "UINT16", "INT32", "UINT32", "INT64", "UINT64", "FLOAT", "DOUBLE", "BIT", "STRING"];
    },
    numericType: function(this: any) {
      return !["BIT", "STRING"].includes(this.form.type);
    },
    endianOptions: function(this: any) {
      return ["INT32", "UINT32", "FLOAT"].includes(this.form.type) ? ["LL", "LB", "BB", "BL"] : ["L", "B"];
    },
    columns: function(this: any) {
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
  created: function(this: any) {
    this.resize();
    window.addEventListener("resize", this.resize);
    this.load();
  },
  beforeDestroy: function(this: any) {
    window.removeEventListener("resize", this.resize);
  },
  methods: {
    integerOrDefault: function(this: any, trimValue?: any, itemValue?: any) {
      if (null == trimValue || "string" == typeof trimValue && "" === trimValue.trim()) return itemValue;
      var numericValue = Number(trimValue);
      return Number.isInteger(numericValue) ? numericValue : itemValue;
    },
    requiredNumber: function(this: any, trimValueSecondary?: any) {
      return null == trimValueSecondary || "string" == typeof trimValueSecondary && "" === trimValueSecondary.trim() ? NaN : Number(trimValueSecondary);
    },
    resize: function(this: any) {
      this.drawerWidth = Math.min(720, Math.max(320, window.innerWidth));
    },
    load: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var localValue: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, comliApi.getCOMLIDataList({
                muid: componentInstance.$route.params.uid
              });
            case 4:
              localValue = prevValue.sent;
              componentInstance.tableRows = localValue.data && localValue.data.code === 0 && Array.isArray(localValue.data.list) ? localValue.data.list : [];
              localValue.data && localValue.data.code === 0 || componentInstance.$message.error(localValue.data && localValue.data.msg || componentInstance.$t("comli.loadFailed"));
              prevValue.next = 13;
              break;
            case 9:
              prevValue.prev = 9;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.tableRows = [];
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
    open: function(this: any, alarmValue?: any) {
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
    close: function(this: any) {
      this.submitting || (this.visible = false);
    },
    back: function(this: any) {
      this.$router.push("/DeviceModel/COMLIModel");
    },
    areaChanged: function(this: any, fieldValueSecondary?: any) {
      fieldValueSecondary === 0 ? (this.form.type = "BIT", this.form.bit = 0, this.form.endian = "", this.form.conversionExpression = "") : this.availableTypes.includes(this.form.type) ? "BIT" === this.form.type && (this.form.auth = "ReadOnly") : (this.form.type = "INT16", this.form.endian = "L");
    },
    typeChanged: function(this: any, currentValue?: any) {
      "BIT" === currentValue ? (this.form.endian = "", this.form.conversionExpression = "", this.form.area === 1 && (this.form.auth = "ReadOnly")) : "STRING" === currentValue ? (this.form.endian = "", this.form.conversionExpression = "", this.form.stringMode = this.form.stringMode || "L") : this.form.endian = ["INT32", "UINT32", "FLOAT"].includes(currentValue) ? "LL" : "L";
    },
    authText: function(this: any, fieldValue?: any) {
      return this.$t(({
        ReadOnly: "comli.readOnly",
        ReadWrite: "comli.readWrite",
        WriteOnly: "comli.writeOnly"
      } as Record<string, any>)[fieldValue] || fieldValue);
    },
    addressText: function(this: any, recordData?: any) {
      var derivedList = "".concat(recordData.station, "!").concat(recordData.area, ".").concat(recordData.address);
      return recordData.area === 1 && "BIT" === recordData.type && (derivedList += ".".concat(recordData.bit)), recordData.endian && (derivedList += "#".concat(recordData.endian)), "STRING" === recordData.type && (derivedList += ".".concat(recordData.stringLength).concat(recordData.stringMode)), derivedList;
    },
    payload: function(this: any) {
      var selectedValueSecondary = this.recordStatus ? this.requiredNumber(this.form.RecordType) : 0;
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
        RecordType: selectedValueSecondary,
        recordInterval: this.recordStatus && selectedValueSecondary === 1 ? this.requiredNumber(this.form.recordInterval) : 0,
        RecordDataCharge: this.recordStatus && [0, 3].includes(selectedValueSecondary) ? String(this.form.RecordDataCharge || "").trim() : "",
        Description: String(this.form.Description || "").trim()
      };
    },
    valid: function(this: any, recordItem?: any) {
      if (["name", "unit", "conversionExpression", "AlarmMessage", "AlarmClearMessage", "RecordDataCharge", "Description"].some(function(this: any, entryItem?: any) {
        return toConsumableArray(String(recordItem[entryItem] || "")).length > 250;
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
          selectedValueTertiary = matchValue ? Number(matchValue[2]) : NaN;
        if (!this.numericType || !matchValue || !Number.isFinite(selectedValueTertiary) || "/" === matchValue[1] && selectedValueTertiary === 0 || "*" === matchValue[1] && selectedValueTertiary === 0 && "ReadOnly" !== recordItem.auth) return false;
      }
      if (recordItem.alarm === 1 && (!Number.isInteger(recordItem.alarmLevel) || recordItem.alarmLevel < 0 || recordItem.alarmLevel > 4 || !recordItem.AlarmMessage)) return false;
      if (recordItem.record === 1) {
        if (!Number.isInteger(recordItem.RecordType) || recordItem.RecordType < 0 || recordItem.RecordType > 3) return false;
        if (recordItem.RecordType === 1 && (!Number.isInteger(recordItem.recordInterval) || recordItem.recordInterval < 1)) return false;
        if ([0, 3].includes(recordItem.RecordType) && ("" === recordItem.RecordDataCharge || !Number.isFinite(Number(recordItem.RecordDataCharge)) || Number(recordItem.RecordDataCharge) < 0)) return false;
      }
      return true;
    },
    save: function(this: any) {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValueSecondary: any, currentValueTertiary: any, currentValueQuaternary: any, currentValueQuinary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              if (currentValueSecondary = componentInstanceSecondary.payload(), componentInstanceSecondary.valid(currentValueSecondary)) {
                iteratorState.next = 4;
                break;
              }
              return componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("comli.invalidPoint")), iteratorState.abrupt("return");
            case 4:
              return componentInstanceSecondary.submitting = true, iteratorState.prev = 5, currentValueTertiary = componentInstanceSecondary.editing ? comliApi.editCOMLIData({
                muid: componentInstanceSecondary.$route.params.uid,
                uuid: componentInstanceSecondary.form.uuid,
                data: currentValueSecondary
              }) : comliApi.addCOMLIData(currentValueSecondary), iteratorState.next = 9, currentValueTertiary;
            case 9:
              if (currentValueQuaternary = iteratorState.sent, currentValueQuinary = componentInstanceSecondary.editing ? 200 : 2002, currentValueQuaternary.data && currentValueQuaternary.data.code === currentValueQuinary) {
                iteratorState.next = 14;
                break;
              }
              return componentInstanceSecondary.$message.error(currentValueQuaternary.data && currentValueQuaternary.data.msg || componentInstanceSecondary.$t("comli.saveFailed")), iteratorState.abrupt("return");
            case 14:
              return componentInstanceSecondary.visible = false, componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("comli.saveSuccess")), iteratorState.next = 18, componentInstanceSecondary.load();
            case 18:
              iteratorState.next = 23;
              break;
            case 20:
              iteratorState.prev = 20;
              iteratorState.t0 = iteratorState.catch(5);
              componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("comli.saveFailed"));
            case 23:
              return iteratorState.prev = 23, componentInstanceSecondary.submitting = false, iteratorState.finish(23);
            case 26:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[5, 20, 23, 26]]);
      }))();
    },
    remove: function(this: any, entryValue?: any) {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
        var currentValueSenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              return iteratorStateSecondary.prev = 0, iteratorStateSecondary.next = 3, comliApi.delCOMLIData({
                uuid: entryValue
              });
            case 3:
              if ((currentValueSenary = iteratorStateSecondary.sent).data && currentValueSenary.data.code === 200) {
                iteratorStateSecondary.next = 7;
                break;
              }
              return componentInstanceTertiary.$message.error(currentValueSenary.data && currentValueSenary.data.msg || componentInstanceTertiary.$t("comli.deleteFailed")), iteratorStateSecondary.abrupt("return");
            case 7:
              return componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("comli.deleteSuccess")), iteratorStateSecondary.next = 10, componentInstanceTertiary.load();
            case 10:
              iteratorStateSecondary.next = 15;
              break;
            case 12:
              iteratorStateSecondary.prev = 12;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(0);
              componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("comli.deleteFailed"));
            case 15:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[0, 12]]);
      }))();
    }
  }
});
</script>
<style src="@/styles/views/protocol/ComliModelData.css"></style>
