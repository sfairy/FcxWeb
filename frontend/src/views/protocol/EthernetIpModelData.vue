<template>
<a-card :title="$t('ethernetip.pointList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="openNew">
      {{ $t('ethernetip.addPoint') }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('ethernetip.refresh') }}</a-button>
        <a-button icon="arrow-left" @click="back">
          {{ $t('ethernetip.back') }}</a-button>
        </a-space>
        <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="pagination">
          <template #type="slotScope">
            {{ typeLabel(slotScope) }}</template>
            <template #auth="slotScope">
              {{ authName(slotScope) }}</template>
              <template #action="slotScope, slotData">
                <a v-auth:role="'edit'" @click="openEdit(slotData)">
                  {{ $t('ethernetip.edit') }}</a>
                  <a-divider type="vertical">
                  </a-divider>
                  <a-popconfirm :title="$t('ethernetip.confirmPointDelete')" v-auth:role="'delete'" @confirm="remove(slotData.uuid)">
                    <a>
                      {{ $t('ethernetip.delete') }}</a>
                    </a-popconfirm>
                  </template>
                </a-table>
                <a-drawer :visible="visible" :title="editing?$t('ethernetip.editPoint'):$t('ethernetip.addPoint')" :width="720" :body-style="{paddingBottom:'80px'}" @close="close">
                  <a-form layout="vertical">
                    <a-row :gutter="16">
                      <a-col :span="12">
                        <a-form-item :label="$t('ethernetip.name')" :validate-status="errors.name?'error':''" :help="errors.name">
                          <a-input :maxlength="250" v-model="form.name">
                          </a-input>
                        </a-form-item>
                      </a-col>
                      <a-col :span="12">
                        <a-form-item :label="$t('ethernetip.tagName')" :validate-status="errors.tagName?'error':''" :help="errors.tagName">
                          <a-input :maxlength="250" :placeholder="'BIT'===form.type?'Program:Main.Status.3':'ControllerTag'" v-model="form.tagName">
                          </a-input>
                        </a-form-item>
                      </a-col>
                    </a-row>
                    <a-row :gutter="16">
                      <a-col :span="12">
                        <a-form-item :label="$t('ethernetip.dataType')" :validate-status="errors.type?'error':''" :help="errors.type">
                          <a-select v-model="form.type" @change="changeDataType">
                            <template v-for="item in types">
                              <a-select-option :value="item" :key="item">
                                {{ typeLabel(item) }}</a-select-option>
                              </template>
                            </a-select>
                          </a-form-item>
                        </a-col>
                        <a-col :span="12">
                          <a-form-item :label="$t('ethernetip.auth')" :validate-status="errors.auth?'error':''" :help="errors.auth">
                            <a-select v-model="form.auth">
                              <a-select-option value="ReadOnly">
                                {{ $t('ethernetip.readOnly') }}</a-select-option>
                                <a-select-option value="ReadWrite">
                                  {{ $t('ethernetip.readWrite') }}</a-select-option>
                                  <a-select-option value="WriteOnly">
                                    {{ $t('ethernetip.writeOnly') }}</a-select-option>
                                  </a-select>
                                </a-form-item>
                              </a-col>
                            </a-row>
                            <a-row :gutter="16">
                              <a-col :span="12">
                                <a-form-item :label="$t('ethernetip.unit')" :validate-status="errors.unit?'error':''" :help="errors.unit">
                                  <a-input :maxlength="250" v-model="form.unit">
                                  </a-input>
                                </a-form-item>
                              </a-col>
                              <template v-if="numericTypes.includes(form.type)">
                                <a-col :span="12">
                                  <a-form-item :label="$t('fins.conversion')" :validate-status="errors.conversionExpression?'error':''" :help="errors.conversionExpression">
                                    <a-input :maxlength="250" :placeholder="$t('fins.conversionPlaceholder')" v-model="form.conversionExpression">
                                    </a-input>
                                  </a-form-item>
                                </a-col>
                              </template>
                            </a-row>
                            <a-row :gutter="16">
                              <a-col :span="12">
                                <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                  <a-select v-model="alarmStatus" @change="alarmCharge">
                                    <a-select-option :value="1">
                                      {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                      <a-select-option :value="0">
                                        {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                  <a-col :span="12">
                                    <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                      <a-select v-model="recordStatus" @change="recordCharge">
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
                                        <a-col :span="12">
                                          <a-form-item :label="$t('dataModel.AlarmLevel')" :validate-status="errors.alarmLevel?'error':''" :help="errors.alarmLevel">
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
                                                  <a-col :span="12">
                                                    <a-form-item :label="$t('dataModel.editData.AlarmMessage')" :validate-status="errors.AlarmMessage?'error':''" :help="errors.AlarmMessage">
                                                      <a-input :maxlength="250" v-model="form.AlarmMessage">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="12">
                                                    <a-form-item :label="$t('dataModel.editData.AlarmClearMessage')" :validate-status="errors.AlarmClearMessage?'error':''" :help="errors.AlarmClearMessage">
                                                      <a-input :maxlength="250" v-model="form.AlarmClearMessage">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="recordStatus">
                                                <a-row :gutter="16">
                                                  <a-col :span="12">
                                                    <a-form-item :label="$t('dataModel.dataRecordType')" :validate-status="errors.RecordType?'error':''" :help="errors.RecordType">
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
                                                            <a-col :span="12">
                                                              <a-form-item :label="0===form.RecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')" :validate-status="errors.RecordDataCharge?'error':''" :help="errors.RecordDataCharge">
                                                                <a-input :maxlength="250" v-model="form.RecordDataCharge">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                          <template v-if="1===form.RecordType">
                                                            <a-col :span="12">
                                                              <a-form-item :label="$t('dataModel.editData.dataRecordTime')" :validate-status="errors.recordInterval?'error':''" :help="errors.recordInterval">
                                                                <a-input-number class="full-width" :min="1" v-model="form.recordInterval">
                                                                </a-input-number>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                        </a-row>
                                                      </template>
                                                      <a-form-item :label="$t('ethernetip.description')" :validate-status="errors.Description?'error':''" :help="errors.Description">
                                                        <a-textarea :rows="3" :maxlength="250" v-model="form.Description">
                                                        </a-textarea>
                                                      </a-form-item>
                                                    </a-form>
                                                    <div class="drawer-footer">
                                                      <a-button class="footer-action" type="primary" :loading="submitting" @click="save">
                                                        {{ $t('ethernetip.save') }}</a-button>
                                                        <a-button :disabled="submitting" @click="close">
                                                          {{ $t('ethernetip.cancel') }}</a-button>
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
import * as ethernetIpApi from "@/api/services/EthernetIpApi";
var entityRecord: Record<string, any> = {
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
export default defineLooseComponent({
  name: "EthernetIPModelData",
  authorize: {
    openNew: "add",
    openEdit: "edit",
    remove: "delete"
  },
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
    columns: function(this: any) {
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
  created: function(this: any) {
    this.load();
  },
  methods: {
    integerOrDefault: function(this: any, trimValue?: any, itemValue?: any) {
      if (null == trimValue || "string" == typeof trimValue && "" === trimValue.trim()) return itemValue;
      var numericValue = Number(trimValue);
      return Number.isInteger(numericValue) ? numericValue : itemValue;
    },
    typeLabel: function(this: any, fieldValueSecondary?: any) {
      return this.typeLabels[fieldValueSecondary] || fieldValueSecondary;
    },
    authName: function(this: any, currentValue?: any) {
      return this.$t(({
        ReadOnly: "ethernetip.readOnly",
        ReadWrite: "ethernetip.readWrite",
        WriteOnly: "ethernetip.writeOnly"
      } as Record<string, any>)[currentValue] || currentValue);
    },
    load: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var localValue: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, ethernetIpApi.getEthernetIPDataList({
                muid: componentInstance.$route.params.uid
              });
            case 4:
              if ((localValue = prevValue.sent).data && localValue.data.code === 0 && Array.isArray(localValue.data.list)) {
                prevValue.next = 9;
                break;
              }
              return componentInstance.tableRows = [], componentInstance.$message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstance.$t("ethernetip.loadFailed")), prevValue.abrupt("return");
            case 9:
              componentInstance.tableRows = localValue.data.list;
              prevValue.next = 16;
              break;
            case 12:
              prevValue.prev = 12;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.tableRows = [];
              componentInstance.$message.error(componentInstance.$t("ethernetip.loadFailed"));
            case 16:
              return prevValue.prev = 16, componentInstance.loading = false, prevValue.finish(16);
            case 19:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 12, 16, 19]]);
      }))();
    },
    openNew: function(this: any) {
      this.open();
    },
    openEdit: function(this: any, fieldValue?: any) {
      this.open(fieldValue);
    },
    open: function(this: any, alarmValue?: any) {
      this.editing = Boolean(alarmValue);
      this.errors = {};
      this.alarmStatus = alarmValue && Number(alarmValue.alarm) === 1 ? 1 : 0;
      this.recordStatus = alarmValue && Number(alarmValue.record) === 1 ? 1 : 0;
      var selectedValue = alarmValue || {};
      this.form = extendsHelper(extendsHelper(extendsHelper({}, entityRecord), selectedValue), {}, {
        name: String(selectedValue.name || ""),
        tagName: String(selectedValue.tagName || ""),
        type: String(selectedValue.type || entityRecord.type).toUpperCase(),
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
      this.visible = true;
    },
    changeDataType: function(this: any, entryValue?: any) {
      this.numericTypes.includes(entryValue) || (this.$set(this.form, "conversionExpression", ""), this.$delete(this.errors, "conversionExpression"));
    },
    close: function(this: any) {
      this.submitting || (this.visible = false);
    },
    requiredNumber: function(this: any, trimValueSecondary?: any) {
      return null == trimValueSecondary || "string" == typeof trimValueSecondary && "" === trimValueSecondary.trim() ? NaN : Number(trimValueSecondary);
    },
    validatePoint: function(this: any, recordData?: any) {
      var componentInstanceSecondary = this,
        resultRecord: Record<string, any> = {};
      if (recordData.name || (resultRecord.name = this.$t("ethernetip.required")), recordData.tagName || (resultRecord.tagName = this.$t("ethernetip.required")), ["name", "tagName", "unit", "conversionExpression", "AlarmMessage", "AlarmClearMessage", "RecordDataCharge", "Description"].forEach(function(this: any, entryItem?: any) {
        toConsumableArray(String(recordData[entryItem] || "")).length > 250 && (resultRecord[entryItem] = componentInstanceSecondary.$t("fins.invalidPoint"));
      }), this.types.includes(recordData.type) || (resultRecord.type = this.$t("fins.invalidPoint")), ["ReadOnly", "ReadWrite", "WriteOnly"].includes(recordData.auth) || (resultRecord.auth = this.$t("fins.invalidPoint")), "BIT" === recordData.type) {
        var matchValue = String(recordData.tagName || "").match(/\.(\d+)$/);
        (!matchValue || Number(matchValue[1]) > 31) && (resultRecord.tagName = this.$t("fins.invalidPoint"));
      }
      var normalizedText = String(recordData.conversionExpression || "").trim();
      if (normalizedText) {
        var matchValueSecondary = normalizedText.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
          selectedValueSecondary = matchValueSecondary ? Number(matchValueSecondary[2]) : NaN;
        (!this.numericTypes.includes(recordData.type) || !matchValueSecondary || !Number.isFinite(selectedValueSecondary) || "/" === matchValueSecondary[1] && selectedValueSecondary === 0 || "*" === matchValueSecondary[1] && selectedValueSecondary === 0 && "ReadOnly" !== recordData.auth) && (resultRecord.conversionExpression = this.$t("fins.invalidConversion"));
      }
      if (this.alarmStatus && ((!Number.isInteger(recordData.alarmLevel) || recordData.alarmLevel < 0 || recordData.alarmLevel > 4) && (resultRecord.alarmLevel = this.$t("fins.invalidPoint")), String(recordData.AlarmMessage || "").trim() || (resultRecord.AlarmMessage = this.$t("ethernetip.required"))), this.recordStatus && ((!Number.isInteger(recordData.RecordType) || recordData.RecordType < 0 || recordData.RecordType > 3) && (resultRecord.RecordType = this.$t("fins.invalidPoint")), (!Number.isInteger(recordData.recordInterval) || recordData.recordInterval < 0 || recordData.RecordType === 1 && recordData.recordInterval < 1) && (resultRecord.recordInterval = this.$t("fins.invalidPoint")), [0, 3].includes(recordData.RecordType))) {
        var numericValueSecondary = Number(recordData.RecordDataCharge);
        ("" === String(recordData.RecordDataCharge).trim() || !Number.isFinite(numericValueSecondary) || numericValueSecondary < 0) && (resultRecord.RecordDataCharge = this.$t("fins.invalidPoint"));
      }
      return this.errors = resultRecord, Object.keys(resultRecord).length === 0;
    },
    buildPayload: function(this: any) {
      var selectedValueTertiary = this.recordStatus ? this.requiredNumber(this.form.RecordType) : 0;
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
        RecordType: selectedValueTertiary,
        recordInterval: this.recordStatus && selectedValueTertiary === 1 ? this.requiredNumber(this.form.recordInterval) : 0,
        RecordDataCharge: this.recordStatus && [0, 3].includes(selectedValueTertiary) ? String(this.form.RecordDataCharge || "") : "",
        Description: String(this.form.Description || "")
      };
    },
    save: function(this: any) {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValueSecondary: any, currentValueTertiary: any, currentValueQuaternary: any, currentValueQuinary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              if (!componentInstanceTertiary.submitting) {
                iteratorState.next = 2;
                break;
              }
              return iteratorState.abrupt("return");
            case 2:
              if (currentValueSecondary = componentInstanceTertiary.buildPayload(), componentInstanceTertiary.validatePoint(currentValueSecondary)) {
                iteratorState.next = 6;
                break;
              }
              return componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("fins.invalidPoint")), iteratorState.abrupt("return");
            case 6:
              return componentInstanceTertiary.submitting = true, iteratorState.prev = 7, currentValueTertiary = componentInstanceTertiary.editing ? ethernetIpApi.editEthernetIPData({
                muid: componentInstanceTertiary.$route.params.uid,
                uuid: componentInstanceTertiary.form.uuid,
                data: currentValueSecondary
              }) : ethernetIpApi.addEthernetIPData(currentValueSecondary), iteratorState.next = 11, currentValueTertiary;
            case 11:
              if (currentValueQuaternary = iteratorState.sent, currentValueQuinary = componentInstanceTertiary.editing ? 200 : 2002, currentValueQuaternary.data && currentValueQuaternary.data.code === currentValueQuinary) {
                iteratorState.next = 16;
                break;
              }
              return componentInstanceTertiary.$message.error(currentValueQuaternary.data && currentValueQuaternary.data.msg ? currentValueQuaternary.data.msg : componentInstanceTertiary.$t("ethernetip.saveFailed")), iteratorState.abrupt("return");
            case 16:
              return componentInstanceTertiary.visible = false, componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("ethernetip.saveSuccess")), iteratorState.next = 20, componentInstanceTertiary.load();
            case 20:
              iteratorState.next = 25;
              break;
            case 22:
              iteratorState.prev = 22;
              iteratorState.t0 = iteratorState.catch(7);
              componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("ethernetip.saveFailed"));
            case 25:
              return iteratorState.prev = 25, componentInstanceTertiary.submitting = false, iteratorState.finish(25);
            case 28:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[7, 22, 25, 28]]);
      }))();
    },
    remove: function(this: any, dataValue?: any) {
      var componentInstanceQuaternary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
        var currentValueSenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              return iteratorStateSecondary.prev = 0, iteratorStateSecondary.next = 3, ethernetIpApi.delEthernetIPData({
                uuid: dataValue
              });
            case 3:
              if ((currentValueSenary = iteratorStateSecondary.sent).data && currentValueSenary.data.code === 200) {
                iteratorStateSecondary.next = 7;
                break;
              }
              return componentInstanceQuaternary.$message.error(currentValueSenary.data && currentValueSenary.data.msg ? currentValueSenary.data.msg : componentInstanceQuaternary.$t("ethernetip.deleteFailed")), iteratorStateSecondary.abrupt("return");
            case 7:
              return componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("ethernetip.deleteSuccess")), iteratorStateSecondary.next = 10, componentInstanceQuaternary.load();
            case 10:
              iteratorStateSecondary.next = 15;
              break;
            case 12:
              iteratorStateSecondary.prev = 12;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(0);
              componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("ethernetip.deleteFailed"));
            case 15:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[0, 12]]);
      }))();
    },
    back: function(this: any) {
      this.$router.push("/DeviceModel/EthernetIPModel");
    },
    alarmCharge: function(this: any, optionValue?: any) {
      this.alarmStatus = Number(optionValue) === 1 ? 1 : 0;
      this.$delete(this.errors, "alarmLevel");
      this.$delete(this.errors, "AlarmMessage");
    },
    recordCharge: function(this: any, inputValue?: any) {
      this.recordStatus = Number(inputValue) === 1 ? 1 : 0;
      this.$delete(this.errors, "RecordType");
      this.$delete(this.errors, "recordInterval");
      this.$delete(this.errors, "RecordDataCharge");
    }
  }
});
</script>
<style src="@/styles/views/protocol/EthernetIpModelData.css"></style>
