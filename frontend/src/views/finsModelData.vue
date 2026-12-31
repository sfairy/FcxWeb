<template>
<a-card :title="$t('fins.pointList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="openNew">
      {{ $t('fins.addPoint') }}</a-button>
      <a-button icon="export" @click="exportPoints">
        {{ $t('fins.export') }}</a-button>
        <a-upload accept=".xlsx" :multiple="false" :show-upload-list="false" :custom-request="importPoints" v-auth:role="'add'">
          <a-button icon="import" :loading="importing">
            {{ $t('fins.import') }}</a-button>
          </a-upload>
          <a-button icon="sync" :loading="loading" @click="load">
            {{ $t('fins.refresh') }}</a-button>
            <a-button icon="arrow-left" @click="back">
              {{ $t('fins.back') }}</a-button>
            </a-space>
            <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="pagination">
              <template #address="slotScope, slotData">
                {{ formatAddress(slotData) }}</template>
                <template #type="slotScope">
                  {{ types[slotScope]||slotScope }}</template>
                  <template #auth="slotScope">
                    {{ authName(slotScope) }}</template>
                    <template #action="slotScope, slotData">
                      <a v-auth:role="'edit'" @click="openEdit(slotData)">
                        {{ $t('fins.edit') }}</a>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-popconfirm :title="$t('fins.confirmPointDelete')" v-auth:role="'delete'" @confirm="remove(slotData.uuid)">
                          <a>
                            {{ $t('fins.delete') }}</a>
                          </a-popconfirm>
                        </template>
                      </a-table>
                      <a-drawer :visible="visible" :title="editing?$t('fins.editPoint'):$t('fins.addPoint')" :width="720" :body-style="{paddingBottom:'80px'}" @close="close">
                        <a-form layout="vertical">
                          <a-row :gutter="16">
                            <a-col :span="12">
                              <a-form-item :label="$t('fins.name')" :validate-status="errors.name?'error':''" :help="errors.name">
                                <a-input :maxlength="250" v-model="form.name">
                                </a-input>
                              </a-form-item>
                            </a-col>
                            <a-col :span="12">
                              <a-form-item :label="$t('fins.area')" :validate-status="errors.area?'error':''" :help="errors.area">
                                <a-select v-model="form.area">
                                  <template v-for="item in areas">
                                    <a-select-option :value="item" :key="item">
                                      {{ item }}</a-select-option>
                                    </template>
                                  </a-select>
                                </a-form-item>
                              </a-col>
                            </a-row>
                            <a-row :gutter="16">
                              <template v-if="'EM'===form.area">
                                <a-col :span="'0'===form.type?6:8">
                                  <a-form-item :label="$t('fins.emBank')" :validate-status="errors.emBank?'error':''" :help="errors.emBank">
                                    <a-select v-model="form.emBank">
                                      <template v-for="item in emBanks">
                                        <a-select-option :value="item.value" :key="item.value">
                                          {{ item.label }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </template>
                                <a-col :span="'EM'===form.area?'0'===form.type?6:8:'0'===form.type?8:12">
                                  <a-form-item :label="$t('fins.address')" :validate-status="errors.address?'error':''" :help="errors.address">
                                    <a-input-number class="full-width" :min="0" :max="65535" v-model="form.address">
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                                <template v-if="'0'===form.type">
                                  <a-col :span="'EM'===form.area?6:8">
                                    <a-form-item :label="$t('fins.bit')" :validate-status="errors.bit?'error':''" :help="errors.bit">
                                      <a-input-number class="full-width" :min="0" :max="15" v-model="form.bit">
                                      </a-input-number>
                                    </a-form-item>
                                  </a-col>
                                </template>
                                <a-col :span="'EM'===form.area?'0'===form.type?6:8:'0'===form.type?8:12">
                                  <a-form-item :label="$t('fins.dataType')" :validate-status="errors.type?'error':''" :help="errors.type">
                                    <a-select v-model="form.type" @change="changeDataType">
                                      <template v-for="(item, index) in types">
                                        <a-select-option :value="index" :key="index">
                                          {{ item }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                                <a-row :gutter="16">
                                  <a-col :span="12">
                                    <a-form-item :label="$t('fins.auth')" :validate-status="errors.auth?'error':''" :help="errors.auth">
                                      <a-select v-model="form.auth">
                                        <a-select-option value="ReadOnly">
                                          {{ $t('fins.readOnly') }}</a-select-option>
                                          <a-select-option value="ReadWrite">
                                            {{ $t('fins.readWrite') }}</a-select-option>
                                            <a-select-option value="WriteOnly">
                                              {{ $t('fins.writeOnly') }}</a-select-option>
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                        <a-col :span="12">
                                          <a-form-item :label="$t('fins.unit')" :validate-status="errors.unit?'error':''" :help="errors.unit">
                                            <a-input :maxlength="250" v-model="form.unit">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                      </a-row>
                                      <template v-if="stringTypes.includes(form.type)">
                                        <a-row :gutter="16">
                                          <a-col :span="12">
                                            <a-form-item :label="$t('fins.wordCount')" :validate-status="errors.wordCount?'error':''" :help="errors.wordCount">
                                              <a-input-number class="full-width" :min="1" :max="65535" v-model="form.wordCount">
                                              </a-input-number>
                                            </a-form-item>
                                          </a-col>
                                          <a-col :span="12">
                                            <a-form-item :label="$t('fins.stringLength')" :validate-status="errors.stringMaxLength?'error':''" :help="errors.stringMaxLength">
                                              <a-input-number class="full-width" :min="1" :max="maxStoredStringLength" v-model="form.stringMaxLength">
                                              </a-input-number>
                                            </a-form-item>
                                          </a-col>
                                        </a-row>
                                      </template>
                                      <template v-if="multiWordTypes.includes(form.type)||'1'===form.type||byteTypes.includes(form.type)">
                                        <a-row :gutter="16">
                                          <template v-if="multiWordTypes.includes(form.type)">
                                            <a-col :span="12">
                                              <a-form-item :label="$t('fins.wordOrder')" :validate-status="errors.wordOrder?'error':''" :help="errors.wordOrder">
                                                <a-select v-model="form.wordOrder">
                                                  <a-select-option value="low">
                                                    {{ $t('fins.lowWordFirst') }}</a-select-option>
                                                    <a-select-option value="high">
                                                      {{ $t('fins.highWordFirst') }}</a-select-option>
                                                    </a-select>
                                                  </a-form-item>
                                                </a-col>
                                              </template>
                                              <template v-if="'1'===form.type">
                                                <a-col :span="12">
                                                  <a-form-item :label="$t('fins.byteMode')" :validate-status="errors.isHaveUnsigned?'error':''" :help="errors.isHaveUnsigned">
                                                    <a-select v-model="form.isHaveUnsigned">
                                                      <a-select-option :value="0">
                                                        {{ $t('fins.signed') }}</a-select-option>
                                                        <a-select-option :value="1">
                                                          {{ $t('fins.unsigned') }}</a-select-option>
                                                        </a-select>
                                                      </a-form-item>
                                                    </a-col>
                                                  </template>
                                                  <template v-if="byteTypes.includes(form.type)">
                                                    <a-col :span="12">
                                                      <a-form-item :label="$t('fins.bytePosition')" :validate-status="errors.bytePosition?'error':''" :help="errors.bytePosition">
                                                        <a-select v-model="form.bytePosition">
                                                          <a-select-option value="low">
                                                            {{ $t('fins.lowByte') }}</a-select-option>
                                                            <a-select-option value="high">
                                                              {{ $t('fins.highByte') }}</a-select-option>
                                                            </a-select>
                                                          </a-form-item>
                                                        </a-col>
                                                      </template>
                                                    </a-row>
                                                  </template>
                                                  <template v-if="numericTypes.includes(form.type)">
                                                    <a-row :gutter="16">
                                                      <a-col :span="12">
                                                        <a-form-item :label="$t('fins.conversion')" :validate-status="errors.conversionExpression?'error':''" :help="errors.conversionExpression">
                                                          <a-input :maxlength="250" :placeholder="$t('fins.conversionPlaceholder')" v-model="form.conversionExpression">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                    </a-row>
                                                  </template>
                                                  <a-row :gutter="16">
                                                    <a-col :span="12">
                                                      <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                                        <a-tooltip placement="top">
                                                          <template slot="title">
                                                            <span>
                                                              {{ $t('dataModel.editData.dataAlarmTips') }}</span>
                                                            </template>
                                                            <a-select v-model="alarmStatus" @change="alarmCharge">
                                                              <a-select-option :value="1">
                                                                {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                <a-select-option :value="0">
                                                                  {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                </a-select>
                                                              </a-tooltip>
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
                                                                          <template v-if="recordStatus">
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
                                                                                  </template>
                                                                                  <template v-if="!(!recordStatus||0!==form.RecordType&amp;&amp;3!==form.RecordType)">
                                                                                    <a-col :span="12">
                                                                                      <a-form-item :label="0===form.RecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')" :validate-status="errors.RecordDataCharge?'error':''" :help="errors.RecordDataCharge">
                                                                                        <a-input :maxlength="250" v-model="form.RecordDataCharge">
                                                                                        </a-input>
                                                                                      </a-form-item>
                                                                                    </a-col>
                                                                                  </template>
                                                                                  <template v-if="recordStatus&amp;&amp;1===form.RecordType">
                                                                                    <a-col :span="12">
                                                                                      <a-form-item :label="$t('dataModel.editData.dataRecordTime')" :validate-status="errors.recordInterval?'error':''" :help="errors.recordInterval">
                                                                                        <a-input-number class="full-width" :min="1" v-model="form.recordInterval">
                                                                                        </a-input-number>
                                                                                      </a-form-item>
                                                                                    </a-col>
                                                                                  </template>
                                                                                </a-row>
                                                                              </template>
                                                                              <a-row :gutter="16">
                                                                                <a-col :span="24">
                                                                                  <a-form-item :label="$t('fins.description')" :validate-status="errors.Description?'error':''" :help="errors.Description">
                                                                                    <a-textarea :rows="3" :maxlength="250" v-model="form.Description">
                                                                                    </a-textarea>
                                                                                  </a-form-item>
                                                                                </a-col>
                                                                              </a-row>
                                                                            </a-form>
                                                                            <div class="drawer-footer">
                                                                              <a-button class="footer-action" type="primary" :loading="submitting" @click="save">
                                                                                {{ $t('fins.save') }}</a-button>
                                                                                <a-button :disabled="submitting" @click="close">
                                                                                  {{ $t('fins.cancel') }}</a-button>
                                                                                </div>
                                                                              </a-drawer>
                                                                            </a-card>
</template>

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as finsApi from "@/api/services/finsApi.js";
import * as excelExportUtils from "@/utils/modules/excelExportUtils.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
var entityRecord = {
    name: "",
    area: "DM",
    emBank: 0,
    address: 0,
    bit: 0,
    wordCount: 1,
    wordOrder: "low",
    bytePosition: "low",
    type: "3",
    auth: "ReadOnly",
    stringMaxLength: 0,
    isHaveUnsigned: 0,
    unit: "",
    conversionExpression: "",
    alarmLevel: 0,
    AlarmMessage: "",
    AlarmClearMessage: "",
    RecordType: 0,
    recordInterval: 0,
    RecordDataCharge: "",
    Description: ""
  },
  nameRecord = {
    Name: "name",
    "Memory Area": "area",
    "EM Bank": "emBank",
    Address: "address",
    Bit: "bit",
    "Buffer Words": "wordCount",
    "Word Order": "wordOrder",
    "Byte Position": "bytePosition",
    "Data Type": "type",
    Access: "auth",
    "Maximum Characters": "stringMaxLength",
    "BYTE Unsigned (0/1)": "isHaveUnsigned",
    Unit: "unit",
    Conversion: "conversionExpression",
    "Alarm (0/1)": "alarm",
    "Alarm Level (0-4)": "alarmLevel",
    "Alarm Message": "AlarmMessage",
    "Alarm Clear Message": "AlarmClearMessage",
    "History (0/1)": "record",
    "Record Mode (0-3)": "RecordType",
    "Record Interval (seconds)": "recordInterval",
    "Trigger Value": "RecordDataCharge",
    Description: "Description",
    "Model Type (Do Not Modify)": "modeltype",
    "Data ID (Do Not Modify, Leave Empty to Add)": "uuid"
  };
export default {
  name: "FinsModelData",
  authorize: {
    openNew: "add",
    openEdit: "edit",
    remove: "delete",
    importPoints: "add"
  },
  data: function () {
    return {
      rows: [],
      loading: false,
      importing: false,
      submitting: false,
      visible: false,
      editing: false,
      recordStatus: 0,
      alarmStatus: 0,
      form: extendsHelper({}, entityRecord),
      errors: {},
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      areas: ["CIO", "DM", "WR", "HR", "AR", "EM"],
      emBanks: Array.from({
        length: 25
      }, function (itemValue, itemIndex) {
        return {
          value: itemIndex,
          label: "E".concat(itemIndex.toString(16).toUpperCase())
        };
      }),
      stringTypes: ["16", "17"],
      maxStoredStringLength: 250,
      byteTypes: ["1", "2", "5", "22"],
      multiWordTypes: ["4", "7", "8", "9", "10", "18", "20", "21"],
      numericTypes: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "18", "19", "20", "21"],
      types: {
        0: "BOOL",
        1: "BYTE",
        2: "SINT",
        3: "INT",
        4: "DINT",
        5: "USINT",
        6: "UINT",
        7: "UDINT",
        8: "LINT",
        9: "REAL",
        10: "LREAL",
        16: "WSTRING",
        17: "STRING",
        18: "ULINT",
        19: "WORD",
        20: "DWORD",
        21: "LWORD",
        22: "CHAR",
        23: "WCHAR"
      }
    };
  },
  computed: {
    columns: function () {
      return [{
        title: this.$t("fins.name"),
        dataIndex: "name"
      }, {
        title: this.$t("fins.address"),
        key: "address",
        scopedSlots: {
          customRender: "address"
        }
      }, {
        title: this.$t("fins.dataType"),
        dataIndex: "type",
        scopedSlots: {
          customRender: "type"
        }
      }, {
        title: this.$t("fins.auth"),
        dataIndex: "auth",
        scopedSlots: {
          customRender: "auth"
        }
      }, {
        title: this.$t("fins.action"),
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
    exportPoints: function () {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              if (componentInstance.rows.length) {
                prevValue.next = 3;
                break;
              }
              return componentInstance.$message.warning(componentInstance.$t("fins.exportEmpty")), prevValue.abrupt("return");
            case 3:
              return localValue = componentInstance.rows.map(function (item) {
                var resultRecord = {};
                return Object.keys(nameRecord).forEach(function (item2) {
                  var item2Value = nameRecord[item2];
                  resultRecord[item2] = "type" === item2Value ? componentInstance.types[item.type] || item.type : item[item2Value];
                }), resultRecord["Model Type (Do Not Modify)"] = 25, resultRecord;
              }), prevValue.next = 6, excelExportUtils.cloneExportDescriptor(localValue, nameRecord, "Omron-FINS-Points", "", false);
            case 6:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue);
      }))();
    },
    importPoints: function (fileValue) {
      var componentInstance2 = this,
        fileValue2 = fileValue.file,
        onProgressValue = fileValue.onProgress,
        onSuccessValue = fileValue.onSuccess,
        onErrorValue = fileValue.onError;
      if (!fileValue2 || !/\.xlsx$/i.test(fileValue2.name || "") || fileValue2.size <= 0 || fileValue2.size > 10485760) {
        var errorInstance = new Error(this.$t("fins.invalidImportFile"));
        return this.$message.error(errorInstance.message), void (onErrorValue && onErrorValue(errorInstance));
      }
      var formData = new FormData();
      formData.append("file", fileValue2);
      this.importing = true;
      finsApi.importFinsData(this.$route.params.uid, formData, {
        onUploadProgress: function (pagination2) {
          onProgressValue && pagination2.total && onProgressValue({
            percent: Math.round(100 * pagination2.loaded / pagination2.total)
          }, fileValue2);
        }
      }).then(function () {
        var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2(response) {
          return regeneratorRuntime.a().wrap(function (prevValue2) {
            for (;;) switch (prevValue2.prev = prevValue2.next) {
              case 0:
                if (response.data && response.data.code === 0) {
                  prevValue2.next = 2;
                  break;
                }
                throw new Error(response.data && response.data.msg ? response.data.msg : componentInstance2.$t("fins.importFailed"));
              case 2:
                return onSuccessValue && onSuccessValue(response.data, fileValue2), componentInstance2.$message.success(componentInstance2.$t("fins.importSuccess", {
                  count: response.data.count || 0
                })), prevValue2.next = 6, componentInstance2.load();
              case 6:
              case "end":
                return prevValue2.stop();
            }
          }, resolveValue2);
        }));
        return function (currentValue) {
          return resolvedValue.apply(this, arguments);
        };
      }()).catch(function (messageValue) {
        componentInstance2.$message.error(messageValue.message || componentInstance2.$t("fins.importFailed"));
        onErrorValue && onErrorValue(messageValue);
      }).finally(function () {
        componentInstance2.importing = false;
      });
    },
    openNew: function () {
      this.open();
    },
    openEdit: function (fieldValue) {
      this.open(fieldValue);
    },
    integerOrDefault: function (trimValue, entryValue) {
      if (null == trimValue || "string" == typeof trimValue && "" === trimValue.trim()) return entryValue;
      var numericValue = Number(trimValue);
      return Number.isInteger(numericValue) ? numericValue : entryValue;
    },
    authName: function (dataValue) {
      return this.$t({
        ReadOnly: "fins.readOnly",
        ReadWrite: "fins.readWrite",
        WriteOnly: "fins.writeOnly"
      }[dataValue] || dataValue);
    },
    formatAddress: function (recordData) {
      var selectedValue = Number(recordData.emBank) || 0,
        selectedValue2 = "EM" === recordData.area ? "E".concat(selectedValue.toString(16).toUpperCase()) : recordData.area,
        selectedValue3 = "0" === recordData.type ? ".".concat(recordData.bit || 0) : "";
      return "".concat(selectedValue2, ":").concat(recordData.address).concat(selectedValue3);
    },
    load: function () {
      var componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
        var localValue2;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              return componentInstance3.loading = true, prevValue3.prev = 1, prevValue3.next = 4, finsApi.getFinsDataList({
                muid: componentInstance3.$route.params.uid
              });
            case 4:
              if ((localValue2 = prevValue3.sent).data && localValue2.data.code === 0 && Array.isArray(localValue2.data.list)) {
                prevValue3.next = 9;
                break;
              }
              return componentInstance3.rows = [], componentInstance3.$message.error(localValue2.data && localValue2.data.msg ? localValue2.data.msg : componentInstance3.$t("fins.loadFailed")), prevValue3.abrupt("return");
            case 9:
              componentInstance3.rows = localValue2.data.list;
              prevValue3.next = 16;
              break;
            case 12:
              prevValue3.prev = 12;
              prevValue3.t0 = prevValue3.catch(1);
              componentInstance3.rows = [];
              componentInstance3.$message.error(componentInstance3.$t("fins.loadFailed"));
            case 16:
              return prevValue3.prev = 16, componentInstance3.loading = false, prevValue3.finish(16);
            case 19:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue3, null, [[1, 12, 16, 19]]);
      }))();
    },
    open: function (recordValue) {
      this.editing = Boolean(recordValue);
      this.errors = {};
      this.recordStatus = recordValue && Number(recordValue.record) === 1 ? 1 : 0;
      this.alarmStatus = recordValue && Number(recordValue.alarm) === 1 ? 1 : 0;
      var selectedValue4 = recordValue || {};
      this.form = extendsHelper(extendsHelper(extendsHelper({}, entityRecord), selectedValue4), {}, {
        name: String(selectedValue4.name || ""),
        area: String(selectedValue4.area || entityRecord.area),
        emBank: this.integerOrDefault(selectedValue4.emBank, entityRecord.emBank),
        address: this.integerOrDefault(selectedValue4.address, entityRecord.address),
        bit: this.integerOrDefault(selectedValue4.bit, entityRecord.bit),
        wordCount: this.integerOrDefault(selectedValue4.wordCount, entityRecord.wordCount),
        wordOrder: String(selectedValue4.wordOrder || entityRecord.wordOrder),
        bytePosition: String(selectedValue4.bytePosition || entityRecord.bytePosition),
        type: String(selectedValue4.type || entityRecord.type),
        auth: String(selectedValue4.auth || entityRecord.auth),
        stringMaxLength: this.integerOrDefault(selectedValue4.stringMaxLength, entityRecord.stringMaxLength),
        isHaveUnsigned: this.integerOrDefault(selectedValue4.isHaveUnsigned, entityRecord.isHaveUnsigned),
        unit: String(selectedValue4.unit || ""),
        conversionExpression: String(selectedValue4.conversionExpression || ""),
        alarmLevel: this.integerOrDefault(selectedValue4.alarmLevel, entityRecord.alarmLevel),
        AlarmMessage: String(selectedValue4.AlarmMessage || ""),
        AlarmClearMessage: String(selectedValue4.AlarmClearMessage || ""),
        RecordType: this.integerOrDefault(selectedValue4.RecordType, entityRecord.RecordType),
        recordInterval: this.integerOrDefault(selectedValue4.recordInterval, entityRecord.recordInterval),
        RecordDataCharge: String(selectedValue4.RecordDataCharge || ""),
        Description: String(selectedValue4.Description || "")
      });
      this.visible = true;
    },
    changeDataType: function (optionValue) {
      if (this.numericTypes.includes(optionValue) || (this.$set(this.form, "conversionExpression", ""), this.$delete(this.errors, "conversionExpression")), this.stringTypes.includes(optionValue)) {
        var numericValue2 = Number(this.form.stringMaxLength);
        (!Number.isInteger(numericValue2) || numericValue2 < 1 || numericValue2 > 250) && (numericValue2 = 16);
        var selectedValue5 = "16" === optionValue ? numericValue2 : Math.ceil(numericValue2 / 2),
          numericValue3 = Number(this.form.wordCount);
        (!Number.isInteger(numericValue3) || numericValue3 < selectedValue5 || numericValue3 > 65535) && (numericValue3 = selectedValue5);
        this.$set(this.form, "stringMaxLength", numericValue2);
        this.$set(this.form, "wordCount", numericValue3);
        this.$delete(this.errors, "stringMaxLength");
        this.$delete(this.errors, "wordCount");
      }
    },
    close: function () {
      this.submitting || (this.visible = false);
    },
    pointWordCount: function (recordItem) {
      var resultRecord2 = {
        4: 2,
        7: 2,
        9: 2,
        20: 2,
        8: 4,
        10: 4,
        18: 4,
        21: 4
      };
      return resultRecord2[recordItem.type] ? resultRecord2[recordItem.type] : "16" === recordItem.type ? Math.max(recordItem.wordCount, recordItem.stringMaxLength) : "17" === recordItem.type ? Math.max(recordItem.wordCount, Math.ceil(recordItem.stringMaxLength / 2)) : 1;
    },
    requiredNumber: function (trimValue2) {
      return null == trimValue2 || "string" == typeof trimValue2 && "" === trimValue2.trim() ? NaN : Number(trimValue2);
    },
    validatePoint: function (recordInfo) {
      var resultRecord3 = {};
      (recordInfo.name ? toConsumableArray(recordInfo.name).length > 250 && (resultRecord3.name = this.$t("fins.invalidPoint")) : resultRecord3.name = this.$t("fins.required"), toConsumableArray(String(recordInfo.unit || "")).length > 250 && (resultRecord3.unit = this.$t("fins.invalidPoint")), toConsumableArray(String(recordInfo.conversionExpression || "")).length > 250 && (resultRecord3.conversionExpression = this.$t("fins.invalidPoint")), toConsumableArray(String(recordInfo.AlarmMessage || "")).length > 250 && (resultRecord3.AlarmMessage = this.$t("fins.invalidPoint")), toConsumableArray(String(recordInfo.AlarmClearMessage || "")).length > 250 && (resultRecord3.AlarmClearMessage = this.$t("fins.invalidPoint")), toConsumableArray(String(recordInfo.RecordDataCharge || "")).length > 250 && (resultRecord3.RecordDataCharge = this.$t("fins.invalidPoint")), toConsumableArray(String(recordInfo.Description || "")).length > 250 && (resultRecord3.Description = this.$t("fins.invalidPoint")), this.areas.includes(recordInfo.area) || (resultRecord3.area = this.$t("fins.invalidPoint")), (!Number.isInteger(recordInfo.address) || recordInfo.address < 0 || recordInfo.address > 65535) && (resultRecord3.address = this.$t("fins.invalidPoint")), "EM" === recordInfo.area && (!Number.isInteger(recordInfo.emBank) || recordInfo.emBank < 0 || recordInfo.emBank > 24) && (resultRecord3.emBank = this.$t("fins.invalidPoint")), "0" === recordInfo.type && (!Number.isInteger(recordInfo.bit) || recordInfo.bit < 0 || recordInfo.bit > 15) && (resultRecord3.bit = this.$t("fins.invalidPoint")), Object.prototype.hasOwnProperty.call(this.types, recordInfo.type) || (resultRecord3.type = this.$t("fins.invalidPoint")), ["ReadOnly", "ReadWrite", "WriteOnly"].includes(recordInfo.auth) || (resultRecord3.auth = this.$t("fins.invalidPoint")), this.multiWordTypes.includes(recordInfo.type) && !["low", "high"].includes(recordInfo.wordOrder) && (resultRecord3.wordOrder = this.$t("fins.invalidPoint")), this.byteTypes.includes(recordInfo.type) && !["low", "high"].includes(recordInfo.bytePosition) && (resultRecord3.bytePosition = this.$t("fins.invalidPoint")), "1" !== recordInfo.type || [0, 1].includes(recordInfo.isHaveUnsigned) || (resultRecord3.isHaveUnsigned = this.$t("fins.invalidPoint")), this.stringTypes.includes(recordInfo.type)) && ((!Number.isInteger(recordInfo.wordCount) || recordInfo.wordCount < 1 || recordInfo.wordCount > 65535) && (resultRecord3.wordCount = this.$t("fins.invalidPoint")), (!Number.isInteger(recordInfo.stringMaxLength) || recordInfo.stringMaxLength < 1 || recordInfo.stringMaxLength > 250) && (resultRecord3.stringMaxLength = this.$t("fins.invalidPoint")));
      var conversionExpressionValue = recordInfo.conversionExpression;
      if (conversionExpressionValue) {
        var matchValue = conversionExpressionValue.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
          selectedValue6 = matchValue ? Number(matchValue[2]) : NaN;
        (!this.numericTypes.includes(recordInfo.type) || !matchValue || !Number.isFinite(selectedValue6) || "/" === matchValue[1] && selectedValue6 === 0 || "*" === matchValue[1] && selectedValue6 === 0 && "ReadOnly" !== recordInfo.auth) && (resultRecord3.conversionExpression = this.$t("fins.invalidConversion"));
      }
      if (this.alarmStatus && (!Number.isInteger(recordInfo.alarmLevel) || recordInfo.alarmLevel < 0 || recordInfo.alarmLevel > 4) && (resultRecord3.alarmLevel = this.$t("fins.invalidPoint")), this.alarmStatus && !String(recordInfo.AlarmMessage || "").trim() && (resultRecord3.AlarmMessage = this.$t("fins.required")), this.recordStatus && ((!Number.isInteger(recordInfo.RecordType) || recordInfo.RecordType < 0 || recordInfo.RecordType > 3) && (resultRecord3.RecordType = this.$t("fins.invalidPoint")), (!Number.isInteger(recordInfo.recordInterval) || recordInfo.recordInterval < 0 || recordInfo.RecordType === 1 && recordInfo.recordInterval < 1) && (resultRecord3.recordInterval = this.$t("fins.invalidPoint")), [0, 3].includes(recordInfo.RecordType))) {
        var numericValue4 = Number(recordInfo.RecordDataCharge);
        ("" === String(recordInfo.RecordDataCharge).trim() || !Number.isFinite(numericValue4) || numericValue4 < 0) && (resultRecord3.RecordDataCharge = this.$t("fins.invalidPoint"));
      }
      var pointWordCountValue = this.pointWordCount(recordInfo);
      return Number.isInteger(recordInfo.address) && (pointWordCountValue < 1 || pointWordCountValue > 65535 || recordInfo.address + pointWordCountValue > 65536) && (resultRecord3.address = this.$t("fins.invalidPoint")), this.errors = resultRecord3, Object.keys(resultRecord3).length === 0;
    },
    buildPayload: function () {
      var selectedValue7 = this.recordStatus ? this.requiredNumber(this.form.RecordType) : 0;
      return {
        name: String(this.form.name || "").trim(),
        muid: this.$route.params.uid,
        area: this.form.area,
        emBank: "EM" === this.form.area ? this.requiredNumber(this.form.emBank) : 0,
        address: this.requiredNumber(this.form.address),
        bit: "0" === this.form.type ? this.requiredNumber(this.form.bit) : 0,
        wordCount: this.stringTypes.includes(this.form.type) ? this.requiredNumber(this.form.wordCount) : 1,
        wordOrder: this.multiWordTypes.includes(this.form.type) ? this.form.wordOrder : "low",
        bytePosition: this.byteTypes.includes(this.form.type) ? this.form.bytePosition : "low",
        type: this.form.type,
        auth: this.form.auth,
        stringMaxLength: this.stringTypes.includes(this.form.type) ? this.requiredNumber(this.form.stringMaxLength) : 0,
        isHaveUnsigned: "1" === this.form.type ? this.requiredNumber(this.form.isHaveUnsigned) : 0,
        unit: String(this.form.unit || "").trim(),
        conversionExpression: this.numericTypes.includes(this.form.type) ? String(this.form.conversionExpression || "").trim() : "",
        alarm: this.alarmStatus ? 1 : 0,
        alarmLevel: this.alarmStatus ? this.requiredNumber(this.form.alarmLevel) : 0,
        AlarmMessage: this.alarmStatus ? String(this.form.AlarmMessage || "") : "",
        AlarmClearMessage: this.alarmStatus ? String(this.form.AlarmClearMessage || "") : "",
        record: this.recordStatus ? 1 : 0,
        RecordType: selectedValue7,
        recordInterval: this.recordStatus && selectedValue7 === 1 ? this.requiredNumber(this.form.recordInterval) : 0,
        RecordDataCharge: this.recordStatus && [0, 3].includes(selectedValue7) ? String(this.form.RecordDataCharge || "") : "",
        Description: String(this.form.Description || "")
      };
    },
    save: function () {
      var componentInstance4 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
        var localValue3, localValue4, localValue5, localValue6;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              if (!componentInstance4.submitting) {
                prevValue4.next = 2;
                break;
              }
              return prevValue4.abrupt("return");
            case 2:
              if (localValue3 = componentInstance4.buildPayload(), componentInstance4.validatePoint(localValue3)) {
                prevValue4.next = 6;
                break;
              }
              return componentInstance4.$message.error(componentInstance4.$t("fins.invalidPoint")), prevValue4.abrupt("return");
            case 6:
              return componentInstance4.submitting = true, prevValue4.prev = 7, localValue4 = componentInstance4.editing ? finsApi.editFinsData({
                muid: componentInstance4.$route.params.uid,
                uuid: componentInstance4.form.uuid,
                data: localValue3
              }) : finsApi.addFinsData(localValue3), prevValue4.next = 11, localValue4;
            case 11:
              if (localValue5 = prevValue4.sent, localValue6 = componentInstance4.editing ? 200 : 2002, localValue5.data && localValue5.data.code === localValue6) {
                prevValue4.next = 16;
                break;
              }
              return componentInstance4.$message.error(localValue5.data && localValue5.data.msg ? localValue5.data.msg : componentInstance4.$t("fins.saveFailed")), prevValue4.abrupt("return");
            case 16:
              return componentInstance4.visible = false, componentInstance4.$message.success(componentInstance4.$t("fins.saveSuccess")), prevValue4.next = 20, componentInstance4.load();
            case 20:
              prevValue4.next = 25;
              break;
            case 22:
              prevValue4.prev = 22;
              prevValue4.t0 = prevValue4.catch(7);
              componentInstance4.$message.error(componentInstance4.$t("fins.saveFailed"));
            case 25:
              return prevValue4.prev = 25, componentInstance4.submitting = false, prevValue4.finish(25);
            case 28:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue4, null, [[7, 22, 25, 28]]);
      }))();
    },
    remove: function (inputValue) {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5() {
        var localValue7;
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              return prevValue5.prev = 0, prevValue5.next = 3, finsApi.delFinsData({
                uuid: inputValue
              });
            case 3:
              if ((localValue7 = prevValue5.sent).data && localValue7.data.code === 200) {
                prevValue5.next = 7;
                break;
              }
              return componentInstance5.$message.error(localValue7.data && localValue7.data.msg ? localValue7.data.msg : componentInstance5.$t("fins.deleteFailed")), prevValue5.abrupt("return");
            case 7:
              return componentInstance5.$message.success(componentInstance5.$t("fins.deleteSuccess")), prevValue5.next = 10, componentInstance5.load();
            case 10:
              prevValue5.next = 15;
              break;
            case 12:
              prevValue5.prev = 12;
              prevValue5.t0 = prevValue5.catch(0);
              componentInstance5.$message.error(componentInstance5.$t("fins.deleteFailed"));
            case 15:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue5, null, [[0, 12]]);
      }))();
    },
    back: function () {
      this.$router.push("/DeviceModel/FinsModel");
    },
    alarmCharge: function (resultValue) {
      this.alarmStatus = Number(resultValue) === 1 ? 1 : 0;
      this.alarmStatus && (this.form.alarmLevel = 0);
      this.$delete(this.errors, "alarmLevel");
      this.$delete(this.errors, "AlarmMessage");
    },
    recordCharge: function (cellValue) {
      this.recordStatus = Number(cellValue) === 1 ? 1 : 0;
      this.$delete(this.errors, "RecordType");
      this.$delete(this.errors, "recordInterval");
      this.$delete(this.errors, "RecordDataCharge");
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-aee62f38.css */
.operator {
  margin-bottom: 16px;
}
.full-width {
  width: 100%;
}
.drawer-footer {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 100%;
  padding: 10px 16px;
  text-align: right;
  background: #fff;
  border-top: 1px solid #e9e9e9;
  z-index: 1;
}
.footer-action {
  margin-right: 8px;
}
</style>
