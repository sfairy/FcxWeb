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
            <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="pagination">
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as finsApi from "@/api/services/FinsApi";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
var entityRecord: Record<string, any> = {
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
  nameRecord: Record<string, any> = {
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
export default defineLooseComponent({
  name: "FinsModelData",
  authorize: {
    openNew: "add",
    openEdit: "edit",
    remove: "delete",
    importPoints: "add"
  },
  data: function(this: any) {
    return {
      tableRows: [],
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
      }, function(this: any, itemValue?: any, itemIndex?: any) {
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
    columns: function(this: any) {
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
  created: function(this: any) {
    this.load();
  },
  methods: {
    exportPoints: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var localValue: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              if (componentInstance.tableRows.length) {
                prevValue.next = 3;
                break;
              }
              return componentInstance.$message.warning(componentInstance.$t("fins.exportEmpty")), prevValue.abrupt("return");
            case 3:
              return localValue = componentInstance.tableRows.map(function(this: any, entryItem?: any) {
                var resultRecord: any = {};
                return Object.keys(nameRecord).forEach(function(this: any, entryItemSecondary?: any) {
                  var item2Value = nameRecord[entryItemSecondary];
                  resultRecord[entryItemSecondary] = "type" === item2Value ? componentInstance.types[entryItem.type] || entryItem.type : entryItem[item2Value];
                }), resultRecord["Model Type (Do Not Modify)"] = 25, resultRecord;
              }), prevValue.next = 6, excelExportUtils.cloneExportDescriptor(localValue, nameRecord, "Omron-FINS-Points", "", false);
            case 6:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue);
      }))();
    },
    importPoints: function(this: any, fileValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var componentInstanceSecondary = this,
        fileValueSecondary = fileValue.file,
        onProgressValue = fileValue.onProgress,
        onSuccessValue = fileValue.onSuccess,
        onErrorValue = fileValue.onError;
      if (!fileValueSecondary || !/\.xlsx$/i.test(fileValueSecondary.name || "") || fileValueSecondary.size <= 0 || fileValueSecondary.size > 10485760) {
        var errorInstance = new Error(this.$t("fins.invalidImportFile"));
        return this.$message.error(errorInstance.message), void (onErrorValue && onErrorValue(errorInstance));
      }
      var formData = new FormData();
      formData.append("file", fileValueSecondary);
      this.importing = true;
      finsApi.importFinsData(this.$route.params.uid, formData, {
        onUploadProgress: function(this: any, pagination?: any) {
          onProgressValue && pagination.total && onProgressValue({
            percent: Math.round(100 * pagination.loaded / pagination.total)
          }, fileValueSecondary);
        }
      }).then(function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
        var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any, response?: any) {
          return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
            for (;;) switch (iteratorState.prev = iteratorState.next) {
              case 0:
                if (response.data && response.data.code === 0) {
                  iteratorState.next = 2;
                  break;
                }
                throw new Error(response.data && response.data.msg ? response.data.msg : componentInstanceSecondary.$t("fins.importFailed"));
              case 2:
                return onSuccessValue && onSuccessValue(response.data, fileValueSecondary), componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("fins.importSuccess", {
                  count: response.data.count || 0
                })), iteratorState.next = 6, componentInstanceSecondary.load();
              case 6:
              case "end":
                return iteratorState.stop();
            }
          }, resolveValueSecondary);
        }));
        return function(this: any, currentValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
          return resolvedValue.apply(this, arguments as any);
        };
      }()).catch(function(this: any, messageValue?: any) {
        componentInstanceSecondary.$message.error(messageValue.message || componentInstanceSecondary.$t("fins.importFailed"));
        onErrorValue && onErrorValue(messageValue);
      }).finally(function(this: any) {
        componentInstanceSecondary.importing = false;
      });
    },
    openNew: function(this: any) {
      this.open();
    },
    openEdit: function(this: any, fieldValue?: any) {
      this.open(fieldValue);
    },
    integerOrDefault: function(this: any, trimValue?: any, entryValue?: any) {
      if (null == trimValue || "string" == typeof trimValue && "" === trimValue.trim()) return entryValue;
      var numericValue = Number(trimValue);
      return Number.isInteger(numericValue) ? numericValue : entryValue;
    },
    authName: function(this: any, dataValue?: any) {
      return this.$t(({
        ReadOnly: "fins.readOnly",
        ReadWrite: "fins.readWrite",
        WriteOnly: "fins.writeOnly"
      } as Record<string, any>)[dataValue] || dataValue);
    },
    formatAddress: function(this: any, recordData?: any) {
      var selectedValue = Number(recordData.emBank) || 0,
        selectedValueSecondary = "EM" === recordData.area ? "E".concat(selectedValue.toString(16).toUpperCase()) : recordData.area,
        selectedValueTertiary = "0" === recordData.type ? ".".concat(recordData.bit || 0) : "";
      return "".concat(selectedValueSecondary, ":").concat(recordData.address).concat(selectedValueTertiary);
    },
    load: function(this: any) {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
        var currentValueSecondary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              return componentInstanceTertiary.loading = true, iteratorStateSecondary.prev = 1, iteratorStateSecondary.next = 4, finsApi.getFinsDataList({
                muid: componentInstanceTertiary.$route.params.uid
              });
            case 4:
              if ((currentValueSecondary = iteratorStateSecondary.sent).data && currentValueSecondary.data.code === 0 && Array.isArray(currentValueSecondary.data.list)) {
                iteratorStateSecondary.next = 9;
                break;
              }
              return componentInstanceTertiary.tableRows = [], componentInstanceTertiary.$message.error(currentValueSecondary.data && currentValueSecondary.data.msg ? currentValueSecondary.data.msg : componentInstanceTertiary.$t("fins.loadFailed")), iteratorStateSecondary.abrupt("return");
            case 9:
              componentInstanceTertiary.tableRows = currentValueSecondary.data.list;
              iteratorStateSecondary.next = 16;
              break;
            case 12:
              iteratorStateSecondary.prev = 12;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(1);
              componentInstanceTertiary.tableRows = [];
              componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("fins.loadFailed"));
            case 16:
              return iteratorStateSecondary.prev = 16, componentInstanceTertiary.loading = false, iteratorStateSecondary.finish(16);
            case 19:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[1, 12, 16, 19]]);
      }))();
    },
    open: function(this: any, recordValue?: any) {
      this.editing = Boolean(recordValue);
      this.errors = {};
      this.recordStatus = recordValue && Number(recordValue.record) === 1 ? 1 : 0;
      this.alarmStatus = recordValue && Number(recordValue.alarm) === 1 ? 1 : 0;
      var selectedValueQuaternary = recordValue || {};
      this.form = extendsHelper(extendsHelper(extendsHelper({}, entityRecord), selectedValueQuaternary), {}, {
        name: String(selectedValueQuaternary.name || ""),
        area: String(selectedValueQuaternary.area || entityRecord.area),
        emBank: this.integerOrDefault(selectedValueQuaternary.emBank, entityRecord.emBank),
        address: this.integerOrDefault(selectedValueQuaternary.address, entityRecord.address),
        bit: this.integerOrDefault(selectedValueQuaternary.bit, entityRecord.bit),
        wordCount: this.integerOrDefault(selectedValueQuaternary.wordCount, entityRecord.wordCount),
        wordOrder: String(selectedValueQuaternary.wordOrder || entityRecord.wordOrder),
        bytePosition: String(selectedValueQuaternary.bytePosition || entityRecord.bytePosition),
        type: String(selectedValueQuaternary.type || entityRecord.type),
        auth: String(selectedValueQuaternary.auth || entityRecord.auth),
        stringMaxLength: this.integerOrDefault(selectedValueQuaternary.stringMaxLength, entityRecord.stringMaxLength),
        isHaveUnsigned: this.integerOrDefault(selectedValueQuaternary.isHaveUnsigned, entityRecord.isHaveUnsigned),
        unit: String(selectedValueQuaternary.unit || ""),
        conversionExpression: String(selectedValueQuaternary.conversionExpression || ""),
        alarmLevel: this.integerOrDefault(selectedValueQuaternary.alarmLevel, entityRecord.alarmLevel),
        AlarmMessage: String(selectedValueQuaternary.AlarmMessage || ""),
        AlarmClearMessage: String(selectedValueQuaternary.AlarmClearMessage || ""),
        RecordType: this.integerOrDefault(selectedValueQuaternary.RecordType, entityRecord.RecordType),
        recordInterval: this.integerOrDefault(selectedValueQuaternary.recordInterval, entityRecord.recordInterval),
        RecordDataCharge: String(selectedValueQuaternary.RecordDataCharge || ""),
        Description: String(selectedValueQuaternary.Description || "")
      });
      this.visible = true;
    },
    changeDataType: function(this: any, optionValue?: any) {
      if (this.numericTypes.includes(optionValue) || (this.$set(this.form, "conversionExpression", ""), this.$delete(this.errors, "conversionExpression")), this.stringTypes.includes(optionValue)) {
        var numericValueSecondary = Number(this.form.stringMaxLength);
        (!Number.isInteger(numericValueSecondary) || numericValueSecondary < 1 || numericValueSecondary > 250) && (numericValueSecondary = 16);
        var selectedValueQuinary = "16" === optionValue ? numericValueSecondary : Math.ceil(numericValueSecondary / 2),
          numericValueTertiary = Number(this.form.wordCount);
        (!Number.isInteger(numericValueTertiary) || numericValueTertiary < selectedValueQuinary || numericValueTertiary > 65535) && (numericValueTertiary = selectedValueQuinary);
        this.$set(this.form, "stringMaxLength", numericValueSecondary);
        this.$set(this.form, "wordCount", numericValueTertiary);
        this.$delete(this.errors, "stringMaxLength");
        this.$delete(this.errors, "wordCount");
      }
    },
    close: function(this: any) {
      this.submitting || (this.visible = false);
    },
    pointWordCount: function(this: any, recordItem?: any) {
      var resultRecordSecondary: Record<string, any> = {
        4: 2,
        7: 2,
        9: 2,
        20: 2,
        8: 4,
        10: 4,
        18: 4,
        21: 4
      };
      return resultRecordSecondary[recordItem.type] ? resultRecordSecondary[recordItem.type] : "16" === recordItem.type ? Math.max(recordItem.wordCount, recordItem.stringMaxLength) : "17" === recordItem.type ? Math.max(recordItem.wordCount, Math.ceil(recordItem.stringMaxLength / 2)) : 1;
    },
    requiredNumber: function(this: any, trimValueSecondary?: any) {
      return null == trimValueSecondary || "string" == typeof trimValueSecondary && "" === trimValueSecondary.trim() ? NaN : Number(trimValueSecondary);
    },
    validatePoint: function(this: any, recordInfo?: any) {
      var resultRecordTertiary: any = {};
      (recordInfo.name ? toConsumableArray(recordInfo.name).length > 250 && (resultRecordTertiary.name = this.$t("fins.invalidPoint")) : resultRecordTertiary.name = this.$t("fins.required"), toConsumableArray(String(recordInfo.unit || "")).length > 250 && (resultRecordTertiary.unit = this.$t("fins.invalidPoint")), toConsumableArray(String(recordInfo.conversionExpression || "")).length > 250 && (resultRecordTertiary.conversionExpression = this.$t("fins.invalidPoint")), toConsumableArray(String(recordInfo.AlarmMessage || "")).length > 250 && (resultRecordTertiary.AlarmMessage = this.$t("fins.invalidPoint")), toConsumableArray(String(recordInfo.AlarmClearMessage || "")).length > 250 && (resultRecordTertiary.AlarmClearMessage = this.$t("fins.invalidPoint")), toConsumableArray(String(recordInfo.RecordDataCharge || "")).length > 250 && (resultRecordTertiary.RecordDataCharge = this.$t("fins.invalidPoint")), toConsumableArray(String(recordInfo.Description || "")).length > 250 && (resultRecordTertiary.Description = this.$t("fins.invalidPoint")), this.areas.includes(recordInfo.area) || (resultRecordTertiary.area = this.$t("fins.invalidPoint")), (!Number.isInteger(recordInfo.address) || recordInfo.address < 0 || recordInfo.address > 65535) && (resultRecordTertiary.address = this.$t("fins.invalidPoint")), "EM" === recordInfo.area && (!Number.isInteger(recordInfo.emBank) || recordInfo.emBank < 0 || recordInfo.emBank > 24) && (resultRecordTertiary.emBank = this.$t("fins.invalidPoint")), "0" === recordInfo.type && (!Number.isInteger(recordInfo.bit) || recordInfo.bit < 0 || recordInfo.bit > 15) && (resultRecordTertiary.bit = this.$t("fins.invalidPoint")), Object.prototype.hasOwnProperty.call(this.types, recordInfo.type) || (resultRecordTertiary.type = this.$t("fins.invalidPoint")), ["ReadOnly", "ReadWrite", "WriteOnly"].includes(recordInfo.auth) || (resultRecordTertiary.auth = this.$t("fins.invalidPoint")), this.multiWordTypes.includes(recordInfo.type) && !["low", "high"].includes(recordInfo.wordOrder) && (resultRecordTertiary.wordOrder = this.$t("fins.invalidPoint")), this.byteTypes.includes(recordInfo.type) && !["low", "high"].includes(recordInfo.bytePosition) && (resultRecordTertiary.bytePosition = this.$t("fins.invalidPoint")), "1" !== recordInfo.type || [0, 1].includes(recordInfo.isHaveUnsigned) || (resultRecordTertiary.isHaveUnsigned = this.$t("fins.invalidPoint")), this.stringTypes.includes(recordInfo.type)) && ((!Number.isInteger(recordInfo.wordCount) || recordInfo.wordCount < 1 || recordInfo.wordCount > 65535) && (resultRecordTertiary.wordCount = this.$t("fins.invalidPoint")), (!Number.isInteger(recordInfo.stringMaxLength) || recordInfo.stringMaxLength < 1 || recordInfo.stringMaxLength > 250) && (resultRecordTertiary.stringMaxLength = this.$t("fins.invalidPoint")));
      var conversionExpressionValue = recordInfo.conversionExpression;
      if (conversionExpressionValue) {
        var matchValue = conversionExpressionValue.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
          selectedValueSenary = matchValue ? Number(matchValue[2]) : NaN;
        (!this.numericTypes.includes(recordInfo.type) || !matchValue || !Number.isFinite(selectedValueSenary) || "/" === matchValue[1] && selectedValueSenary === 0 || "*" === matchValue[1] && selectedValueSenary === 0 && "ReadOnly" !== recordInfo.auth) && (resultRecordTertiary.conversionExpression = this.$t("fins.invalidConversion"));
      }
      if (this.alarmStatus && (!Number.isInteger(recordInfo.alarmLevel) || recordInfo.alarmLevel < 0 || recordInfo.alarmLevel > 4) && (resultRecordTertiary.alarmLevel = this.$t("fins.invalidPoint")), this.alarmStatus && !String(recordInfo.AlarmMessage || "").trim() && (resultRecordTertiary.AlarmMessage = this.$t("fins.required")), this.recordStatus && ((!Number.isInteger(recordInfo.RecordType) || recordInfo.RecordType < 0 || recordInfo.RecordType > 3) && (resultRecordTertiary.RecordType = this.$t("fins.invalidPoint")), (!Number.isInteger(recordInfo.recordInterval) || recordInfo.recordInterval < 0 || recordInfo.RecordType === 1 && recordInfo.recordInterval < 1) && (resultRecordTertiary.recordInterval = this.$t("fins.invalidPoint")), [0, 3].includes(recordInfo.RecordType))) {
        var numericValueQuaternary = Number(recordInfo.RecordDataCharge);
        ("" === String(recordInfo.RecordDataCharge).trim() || !Number.isFinite(numericValueQuaternary) || numericValueQuaternary < 0) && (resultRecordTertiary.RecordDataCharge = this.$t("fins.invalidPoint"));
      }
      var pointWordCountValue = this.pointWordCount(recordInfo);
      return Number.isInteger(recordInfo.address) && (pointWordCountValue < 1 || pointWordCountValue > 65535 || recordInfo.address + pointWordCountValue > 65536) && (resultRecordTertiary.address = this.$t("fins.invalidPoint")), this.errors = resultRecordTertiary, Object.keys(resultRecordTertiary).length === 0;
    },
    buildPayload: function(this: any) {
      var selectedValueSeptenary = this.recordStatus ? this.requiredNumber(this.form.RecordType) : 0;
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
        RecordType: selectedValueSeptenary,
        recordInterval: this.recordStatus && selectedValueSeptenary === 1 ? this.requiredNumber(this.form.recordInterval) : 0,
        RecordDataCharge: this.recordStatus && [0, 3].includes(selectedValueSeptenary) ? String(this.form.RecordDataCharge || "") : "",
        Description: String(this.form.Description || "")
      };
    },
    save: function(this: any) {
      var componentInstanceQuaternary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any) {
        var currentValueTertiary: any, currentValueQuaternary: any, currentValueQuinary: any, currentValueSenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              if (!componentInstanceQuaternary.submitting) {
                iteratorStateTertiary.next = 2;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 2:
              if (currentValueTertiary = componentInstanceQuaternary.buildPayload(), componentInstanceQuaternary.validatePoint(currentValueTertiary)) {
                iteratorStateTertiary.next = 6;
                break;
              }
              return componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("fins.invalidPoint")), iteratorStateTertiary.abrupt("return");
            case 6:
              return componentInstanceQuaternary.submitting = true, iteratorStateTertiary.prev = 7, currentValueQuaternary = componentInstanceQuaternary.editing ? finsApi.editFinsData({
                muid: componentInstanceQuaternary.$route.params.uid,
                uuid: componentInstanceQuaternary.form.uuid,
                data: currentValueTertiary
              }) : finsApi.addFinsData(currentValueTertiary), iteratorStateTertiary.next = 11, currentValueQuaternary;
            case 11:
              if (currentValueQuinary = iteratorStateTertiary.sent, currentValueSenary = componentInstanceQuaternary.editing ? 200 : 2002, currentValueQuinary.data && currentValueQuinary.data.code === currentValueSenary) {
                iteratorStateTertiary.next = 16;
                break;
              }
              return componentInstanceQuaternary.$message.error(currentValueQuinary.data && currentValueQuinary.data.msg ? currentValueQuinary.data.msg : componentInstanceQuaternary.$t("fins.saveFailed")), iteratorStateTertiary.abrupt("return");
            case 16:
              return componentInstanceQuaternary.visible = false, componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("fins.saveSuccess")), iteratorStateTertiary.next = 20, componentInstanceQuaternary.load();
            case 20:
              iteratorStateTertiary.next = 25;
              break;
            case 22:
              iteratorStateTertiary.prev = 22;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(7);
              componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("fins.saveFailed"));
            case 25:
              return iteratorStateTertiary.prev = 25, componentInstanceQuaternary.submitting = false, iteratorStateTertiary.finish(25);
            case 28:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuaternary, null, [[7, 22, 25, 28]]);
      }))();
    },
    remove: function(this: any, inputValue?: any) {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any) {
        var currentValueSeptenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              return iteratorStateQuaternary.prev = 0, iteratorStateQuaternary.next = 3, finsApi.delFinsData({
                uuid: inputValue
              });
            case 3:
              if ((currentValueSeptenary = iteratorStateQuaternary.sent).data && currentValueSeptenary.data.code === 200) {
                iteratorStateQuaternary.next = 7;
                break;
              }
              return componentInstanceQuinary.$message.error(currentValueSeptenary.data && currentValueSeptenary.data.msg ? currentValueSeptenary.data.msg : componentInstanceQuinary.$t("fins.deleteFailed")), iteratorStateQuaternary.abrupt("return");
            case 7:
              return componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("fins.deleteSuccess")), iteratorStateQuaternary.next = 10, componentInstanceQuinary.load();
            case 10:
              iteratorStateQuaternary.next = 15;
              break;
            case 12:
              iteratorStateQuaternary.prev = 12;
              iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(0);
              componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("fins.deleteFailed"));
            case 15:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueQuinary, null, [[0, 12]]);
      }))();
    },
    back: function(this: any) {
      this.$router.push("/DeviceModel/FinsModel");
    },
    alarmCharge: function(this: any, resultValue?: any) {
      this.alarmStatus = Number(resultValue) === 1 ? 1 : 0;
      this.alarmStatus && (this.form.alarmLevel = 0);
      this.$delete(this.errors, "alarmLevel");
      this.$delete(this.errors, "AlarmMessage");
    },
    recordCharge: function(this: any, cellValue?: any) {
      this.recordStatus = Number(cellValue) === 1 ? 1 : 0;
      this.$delete(this.errors, "RecordType");
      this.$delete(this.errors, "recordInterval");
      this.$delete(this.errors, "RecordDataCharge");
    }
  }
});
</script>
<style src="@/styles/views/protocol/FinsModelData.css"></style>
