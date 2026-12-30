<template>
<a-card :title="$t(&quot;fins.pointList&quot;)">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth="`add`" @click="openNew">
      {{ $t("fins.addPoint") }}</a-button>
      <a-button icon="export" @click="exportPoints">
        {{ $t("fins.export") }}</a-button>
        <a-upload accept=".xlsx" :multiple="false" :show-upload-list="false" :custom-request="importPoints" v-auth="`add`">
          <a-button icon="import" :loading="importing">
            {{ $t("fins.import") }}</a-button>
          </a-upload>
          <a-button icon="sync" :loading="loading" @click="load">
            {{ $t("fins.refresh") }}</a-button>
            <a-button icon="arrow-left" @click="back">
              {{ $t("fins.back") }}</a-button>
            </a-space>
            <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="pagination">
              <template #address="slotProps">
                {{ formatAddress(slotIndex) }}</template>
                <template #type="slotProps">
                  {{ types[slotProps]||slotProps }}</template>
                  <template #auth="slotProps">
                    {{ authName(slotProps) }}</template>
                    <template #action="slotProps">
                      <a v-auth="`edit`" @click="(event197) => (openEdit(slotIndex))">
                        {{ $t("fins.edit") }}</a>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-popconfirm :title="$t(&quot;fins.confirmPointDelete&quot;)" v-auth="`delete`" @confirm="(event199) => (remove(slotIndex.uuid))">
                          <a>
                            {{ $t("fins.delete") }}</a>
                          </a-popconfirm>
                        </template>
                      </a-table>
                      <a-drawer :visible="visible" :title="editing?$t(&quot;fins.editPoint&quot;):$t(&quot;fins.addPoint&quot;)" width="720" :body-style="{paddingBottom:&quot;80px&quot;}" @close="close">
                        <a-form layout="vertical">
                          <a-row gutter="16">
                            <a-col span="12">
                              <a-form-item :label="$t(&quot;fins.name&quot;)" :validate-status="errors.name?&quot;error&quot;:&quot;&quot;" :help="errors.name">
                                <a-input maxlength="250" v-model="form.name">
                                </a-input>
                              </a-form-item>
                            </a-col>
                            <a-col span="12">
                              <a-form-item :label="$t(&quot;fins.area&quot;)" :validate-status="errors.area?&quot;error&quot;:&quot;&quot;" :help="errors.area">
                                <a-select v-model="form.area">
                                </a-select>
                              </a-form-item>
                            </a-col>
                          </a-row>
                          <a-row gutter="16">
                            <template v-if="&quot;EM&quot;===form.area">
                              <a-col :span="&quot;0&quot;===form.type?6:8">
                                <a-form-item :label="$t(&quot;fins.emBank&quot;)" :validate-status="errors.emBank?&quot;error&quot;:&quot;&quot;" :help="errors.emBank">
                                  <a-select v-model="form.emBank">
                                  </a-select>
                                </a-form-item>
                              </a-col>
                            </template>
                            <template v-else>
                            </template>
                            <a-col :span="&quot;EM&quot;===form.area?&quot;0&quot;===form.type?6:8:&quot;0&quot;===form.type?8:12">
                              <a-form-item :label="$t(&quot;fins.address&quot;)" :validate-status="errors.address?&quot;error&quot;:&quot;&quot;" :help="errors.address">
                                <a-input-number min="0" max="65535" v-model="form.address" class="full-width">
                                </a-input-number>
                              </a-form-item>
                            </a-col>
                            <template v-if="&quot;0&quot;===form.type">
                              <a-col :span="&quot;EM&quot;===form.area?6:8">
                                <a-form-item :label="$t(&quot;fins.bit&quot;)" :validate-status="errors.bit?&quot;error&quot;:&quot;&quot;" :help="errors.bit">
                                  <a-input-number min="0" max="15" v-model="form.bit" class="full-width">
                                  </a-input-number>
                                </a-form-item>
                              </a-col>
                            </template>
                            <template v-else>
                            </template>
                            <a-col :span="&quot;EM&quot;===form.area?&quot;0&quot;===form.type?6:8:&quot;0&quot;===form.type?8:12">
                              <a-form-item :label="$t(&quot;fins.dataType&quot;)" :validate-status="errors.type?&quot;error&quot;:&quot;&quot;" :help="errors.type">
                                <a-select v-model="form.type" @change="changeDataType">
                                </a-select>
                              </a-form-item>
                            </a-col>
                          </a-row>
                          <a-row gutter="16">
                            <a-col span="12">
                              <a-form-item :label="$t(&quot;fins.auth&quot;)" :validate-status="errors.auth?&quot;error&quot;:&quot;&quot;" :help="errors.auth">
                                <a-select v-model="form.auth">
                                  <a-select-option value="ReadOnly">
                                    {{ $t("fins.readOnly") }}</a-select-option>
                                    <a-select-option value="ReadWrite">
                                      {{ $t("fins.readWrite") }}</a-select-option>
                                      <a-select-option value="WriteOnly">
                                        {{ $t("fins.writeOnly") }}</a-select-option>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;fins.unit&quot;)" :validate-status="errors.unit?&quot;error&quot;:&quot;&quot;" :help="errors.unit">
                                      <a-input maxlength="250" v-model="form.unit">
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                                <template v-if="stringTypes.includes(form.type)">
                                  <a-row gutter="16">
                                    <a-col span="12">
                                      <a-form-item :label="$t(&quot;fins.wordCount&quot;)" :validate-status="errors.wordCount?&quot;error&quot;:&quot;&quot;" :help="errors.wordCount">
                                        <a-input-number min="1" max="65535" v-model="form.wordCount" class="full-width">
                                        </a-input-number>
                                      </a-form-item>
                                    </a-col>
                                    <a-col span="12">
                                      <a-form-item :label="$t(&quot;fins.stringLength&quot;)" :validate-status="errors.stringMaxLength?&quot;error&quot;:&quot;&quot;" :help="errors.stringMaxLength">
                                        <a-input-number min="1" :max="maxStoredStringLength" v-model="form.stringMaxLength" class="full-width">
                                        </a-input-number>
                                      </a-form-item>
                                    </a-col>
                                  </a-row>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="multiWordTypes.includes(form.type)||&quot;1&quot;===form.type||byteTypes.includes(form.type)">
                                  <a-row gutter="16">
                                    <template v-if="multiWordTypes.includes(form.type)">
                                      <a-col span="12">
                                        <a-form-item :label="$t(&quot;fins.wordOrder&quot;)" :validate-status="errors.wordOrder?&quot;error&quot;:&quot;&quot;" :help="errors.wordOrder">
                                          <a-select v-model="form.wordOrder">
                                            <a-select-option value="low">
                                              {{ $t("fins.lowWordFirst") }}</a-select-option>
                                              <a-select-option value="high">
                                                {{ $t("fins.highWordFirst") }}</a-select-option>
                                              </a-select>
                                            </a-form-item>
                                          </a-col>
                                        </template>
                                        <template v-else>
                                        </template>
                                        <template v-if="&quot;1&quot;===form.type">
                                          <a-col span="12">
                                            <a-form-item :label="$t(&quot;fins.byteMode&quot;)" :validate-status="errors.isHaveUnsigned?&quot;error&quot;:&quot;&quot;" :help="errors.isHaveUnsigned">
                                              <a-select v-model="form.isHaveUnsigned">
                                                <a-select-option value="0">
                                                  {{ $t("fins.signed") }}</a-select-option>
                                                  <a-select-option value="1">
                                                    {{ $t("fins.unsigned") }}</a-select-option>
                                                  </a-select>
                                                </a-form-item>
                                              </a-col>
                                            </template>
                                            <template v-else>
                                            </template>
                                            <template v-if="byteTypes.includes(form.type)">
                                              <a-col span="12">
                                                <a-form-item :label="$t(&quot;fins.bytePosition&quot;)" :validate-status="errors.bytePosition?&quot;error&quot;:&quot;&quot;" :help="errors.bytePosition">
                                                  <a-select v-model="form.bytePosition">
                                                    <a-select-option value="low">
                                                      {{ $t("fins.lowByte") }}</a-select-option>
                                                      <a-select-option value="high">
                                                        {{ $t("fins.highByte") }}</a-select-option>
                                                      </a-select>
                                                    </a-form-item>
                                                  </a-col>
                                                </template>
                                                <template v-else>
                                                </template>
                                              </a-row>
                                            </template>
                                            <template v-else>
                                            </template>
                                            <template v-if="numericTypes.includes(form.type)">
                                              <a-row gutter="16">
                                                <a-col span="12">
                                                  <a-form-item :label="$t(&quot;fins.conversion&quot;)" :validate-status="errors.conversionExpression?&quot;error&quot;:&quot;&quot;" :help="errors.conversionExpression">
                                                    <a-input maxlength="250" :placeholder="$t(&quot;fins.conversionPlaceholder&quot;)" v-model="form.conversionExpression">
                                                    </a-input>
                                                  </a-form-item>
                                                </a-col>
                                              </a-row>
                                            </template>
                                            <template v-else>
                                            </template>
                                            <a-row gutter="16">
                                              <a-col span="12">
                                                <a-form-item :label="$t(&quot;dataModel.editData.dataAlarm&quot;)">
                                                  <a-tooltip placement="top">
                                                    <template>
                                                      <span>
                                                        {{ $t("dataModel.editData.dataAlarmTips") }}</span>
                                                      </template>
                                                      <a-select v-model="alarmStatus" @change="alarmCharge">
                                                        <a-select-option value="1">
                                                          {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                          <a-select-option value="0">
                                                            {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                          </a-select>
                                                        </a-tooltip>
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
                                                                    <template v-if="recordStatus">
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
                                                                            </template>
                                                                            <template v-else>
                                                                            </template>
                                                                            <template v-if="!recordStatus||0!==form.RecordType&&3!==form.RecordType">
                                                                            </template>
                                                                            <template v-else>
                                                                              <a-col span="12">
                                                                                <a-form-item :label="0===form.RecordType?$t(&quot;dataModel.dataRecordChargeValue&quot;):$t(&quot;dataModel.dataRecordChangeRateValue&quot;)" :validate-status="errors.RecordDataCharge?&quot;error&quot;:&quot;&quot;" :help="errors.RecordDataCharge">
                                                                                  <a-input maxlength="250" v-model="form.RecordDataCharge">
                                                                                  </a-input>
                                                                                </a-form-item>
                                                                              </a-col>
                                                                            </template>
                                                                            <template v-if="recordStatus&&1===form.RecordType">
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
                                                                        <a-row gutter="16">
                                                                          <a-col span="24">
                                                                            <a-form-item :label="$t(&quot;fins.description&quot;)" :validate-status="errors.Description?&quot;error&quot;:&quot;&quot;" :help="errors.Description">
                                                                              <a-textarea rows="3" maxlength="250" v-model="form.Description">
                                                                              </a-textarea>
                                                                            </a-form-item>
                                                                          </a-col>
                                                                        </a-row>
                                                                      </a-form>
                                                                      <div class="drawer-footer">
                                                                        <a-button type="primary" :loading="submitting" class="footer-action" @click="save">
                                                                          {{ $t("fins.save") }}</a-button>
                                                                          <a-button :disabled="submitting" @click="close">
                                                                            {{ $t("fins.cancel") }}</a-button>
                                                                          </div>
                                                                        </a-drawer>
                                                                      </a-card>
</template>

<script>import * as module_16 from "@/utils/modules/2909.js";
import * as module_17 from "@/utils/runtime/c7eb.js";
import * as module_18 from "@/utils/runtime/1da1.js";
import * as module_19 from "@/constants/modules/5530.js";
import * as module_20 from "@/api/services/ea78.js";
import * as module_21 from "@/utils/modules/e39e.js";
import * as module_26 from "@/utils/modules/2877.js";
import * as __inline_ea78 from "@/api/services/ea78.js";
import * as __inline_6fba from "@/constants/modules/6fba.js";
var record22 = {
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
  record23 = {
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
      form: module_19.a({}, record22),
      errors: {},
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      areas: ["CIO", "DM", "WR", "HR", "AR", "EM"],
      emBanks: Array.from({
        length: 25
      }, function (param43, param44) {
        return {
          value: param44,
          label: "E".concat(param44.toString(16).toUpperCase())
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
      var vm47 = this;
      return module_18.a(module_17.a().mark(function fn49() {
        var local50;
        return module_17.a().wrap(function (param53) {
          for (;;) switch (param53.prev = param53.next) {
            case 0:
              if (vm47.rows.length) {
                param53.next = 3;
                break;
              }
              return vm47.$message.warning(vm47.$t("fins.exportEmpty")), param53.abrupt("return");
            case 3:
              return local50 = vm47.rows.map(function (param55) {
                var record56 = {};
                return Object.keys(record23).forEach(function (param59) {
                  var local60 = record23[param59];
                  record56[param59] = "type" === local60 ? vm47.types[param55.type] || param55.type : param55[local60];
                }), record56["Model Type (Do Not Modify)"] = 25, record56;
              }), param53.next = 6, module_21.b(local50, record23, "Omron-FINS-Points", "", false);
            case 6:
            case "end":
              return param53.stop();
          }
        }, fn49);
      }))();
    },
    importPoints: function (param63) {
      var vm64 = this,
        local65 = param63.file,
        local66 = param63.onProgress,
        local67 = param63.onSuccess,
        local68 = param63.onError;
      if (!local65 || !/\.xlsx$/i.test(local65.name || "") || local65.size <= 0 || local65.size > 10485760) {
        var instance69 = new Error(this.$t("fins.invalidImportFile"));
        return this.$message.error(instance69.message), void (local68 && local68(instance69));
      }
      var instance70 = new FormData();
      instance70.append("file", local65);
      this.importing = true;
      module_20.d(this.$route.params.uid, instance70, {
        onUploadProgress: function (param79) {
          local66 && param79.total && local66({
            percent: Math.round(100 * param79.loaded / param79.total)
          }, local65);
        }
      }).then(function () {
        var local81 = module_18.a(module_17.a().mark(function fn84(param83) {
          return module_17.a().wrap(function (param87) {
            for (;;) switch (param87.prev = param87.next) {
              case 0:
                if (param83.data && param83.data.code === 0) {
                  param87.next = 2;
                  break;
                }
                throw new Error(param83.data && param83.data.msg ? param83.data.msg : vm64.$t("fins.importFailed"));
              case 2:
                return local67 && local67(param83.data, local65), vm64.$message.success(vm64.$t("fins.importSuccess", {
                  count: param83.data.count || 0
                })), param87.next = 6, vm64.load();
              case 6:
              case "end":
                return param87.stop();
            }
          }, fn84);
        }));
        return function (param89) {
          return local81.apply(this, arguments);
        };
      }()).catch(function (param91) {
        vm64.$message.error(param91.message || vm64.$t("fins.importFailed"));
        local68 && local68(param91);
      }).finally(function () {
        vm64.importing = false;
      });
    },
    openNew: function () {
      this.open();
    },
    openEdit: function (param93) {
      this.open(param93);
    },
    integerOrDefault: function (param95, param96) {
      if (null == param95 || "string" == typeof param95 && "" === param95.trim()) return param96;
      var local97 = Number(param95);
      return Number.isInteger(local97) ? local97 : param96;
    },
    authName: function (param101) {
      return this.$t({
        ReadOnly: "fins.readOnly",
        ReadWrite: "fins.readWrite",
        WriteOnly: "fins.writeOnly"
      }[param101] || param101);
    },
    formatAddress: function (param103) {
      var local104 = Number(param103.emBank) || 0,
        local105 = "EM" === param103.area ? "E".concat(local104.toString(16).toUpperCase()) : param103.area,
        local106 = "0" === param103.type ? ".".concat(param103.bit || 0) : "";
      return "".concat(local105, ":").concat(param103.address).concat(local106);
    },
    load: function () {
      var vm111 = this;
      return module_18.a(module_17.a().mark(function fn113() {
        var local114;
        return module_17.a().wrap(function (param117) {
          for (;;) switch (param117.prev = param117.next) {
            case 0:
              return vm111.loading = true, param117.prev = 1, param117.next = 4, module_20.e({
                muid: vm111.$route.params.uid
              });
            case 4:
              if ((local114 = param117.sent).data && local114.data.code === 0 && Array.isArray(local114.data.list)) {
                param117.next = 9;
                break;
              }
              return vm111.rows = [], vm111.$message.error(local114.data && local114.data.msg ? local114.data.msg : vm111.$t("fins.loadFailed")), param117.abrupt("return");
            case 9:
              vm111.rows = local114.data.list;
              param117.next = 16;
              break;
            case 12:
              param117.prev = 12;
              param117.t0 = param117.catch(1);
              vm111.rows = [];
              vm111.$message.error(vm111.$t("fins.loadFailed"));
            case 16:
              return param117.prev = 16, vm111.loading = false, param117.finish(16);
            case 19:
            case "end":
              return param117.stop();
          }
        }, fn113, null, [[1, 12, 16, 19]]);
      }))();
    },
    open: function (param119) {
      this.editing = Boolean(param119);
      this.errors = {};
      this.recordStatus = param119 && Number(param119.record) === 1 ? 1 : 0;
      this.alarmStatus = param119 && Number(param119.alarm) === 1 ? 1 : 0;
      var local120 = param119 || {};
      this.form = module_19.a(module_19.a(module_19.a({}, record22), local120), {}, {
        name: String(local120.name || ""),
        area: String(local120.area || record22.area),
        emBank: this.integerOrDefault(local120.emBank, record22.emBank),
        address: this.integerOrDefault(local120.address, record22.address),
        bit: this.integerOrDefault(local120.bit, record22.bit),
        wordCount: this.integerOrDefault(local120.wordCount, record22.wordCount),
        wordOrder: String(local120.wordOrder || record22.wordOrder),
        bytePosition: String(local120.bytePosition || record22.bytePosition),
        type: String(local120.type || record22.type),
        auth: String(local120.auth || record22.auth),
        stringMaxLength: this.integerOrDefault(local120.stringMaxLength, record22.stringMaxLength),
        isHaveUnsigned: this.integerOrDefault(local120.isHaveUnsigned, record22.isHaveUnsigned),
        unit: String(local120.unit || ""),
        conversionExpression: String(local120.conversionExpression || ""),
        alarmLevel: this.integerOrDefault(local120.alarmLevel, record22.alarmLevel),
        AlarmMessage: String(local120.AlarmMessage || ""),
        AlarmClearMessage: String(local120.AlarmClearMessage || ""),
        RecordType: this.integerOrDefault(local120.RecordType, record22.RecordType),
        recordInterval: this.integerOrDefault(local120.recordInterval, record22.recordInterval),
        RecordDataCharge: String(local120.RecordDataCharge || ""),
        Description: String(local120.Description || "")
      });
      this.visible = true;
    },
    changeDataType: function (param123) {
      if (this.numericTypes.includes(param123) || (this.$set(this.form, "conversionExpression", ""), this.$delete(this.errors, "conversionExpression")), this.stringTypes.includes(param123)) {
        var local124 = Number(this.form.stringMaxLength);
        (!Number.isInteger(local124) || local124 < 1 || local124 > 250) && (local124 = 16);
        var local125 = "16" === param123 ? local124 : Math.ceil(local124 / 2),
          local126 = Number(this.form.wordCount);
        (!Number.isInteger(local126) || local126 < local125 || local126 > 65535) && (local126 = local125);
        this.$set(this.form, "stringMaxLength", local124);
        this.$set(this.form, "wordCount", local126);
        this.$delete(this.errors, "stringMaxLength");
        this.$delete(this.errors, "wordCount");
      }
    },
    close: function () {
      this.submitting || (this.visible = false);
    },
    pointWordCount: function (param131) {
      var record132 = {
        4: 2,
        7: 2,
        9: 2,
        20: 2,
        8: 4,
        10: 4,
        18: 4,
        21: 4
      };
      return record132[param131.type] ? record132[param131.type] : "16" === param131.type ? Math.max(param131.wordCount, param131.stringMaxLength) : "17" === param131.type ? Math.max(param131.wordCount, Math.ceil(param131.stringMaxLength / 2)) : 1;
    },
    requiredNumber: function (param135) {
      return null == param135 || "string" == typeof param135 && "" === param135.trim() ? NaN : Number(param135);
    },
    validatePoint: function (param137) {
      var record138 = {};
      (param137.name ? module_16.a(param137.name).length > 250 && (record138.name = this.$t("fins.invalidPoint")) : record138.name = this.$t("fins.required"), module_16.a(String(param137.unit || "")).length > 250 && (record138.unit = this.$t("fins.invalidPoint")), module_16.a(String(param137.conversionExpression || "")).length > 250 && (record138.conversionExpression = this.$t("fins.invalidPoint")), module_16.a(String(param137.AlarmMessage || "")).length > 250 && (record138.AlarmMessage = this.$t("fins.invalidPoint")), module_16.a(String(param137.AlarmClearMessage || "")).length > 250 && (record138.AlarmClearMessage = this.$t("fins.invalidPoint")), module_16.a(String(param137.RecordDataCharge || "")).length > 250 && (record138.RecordDataCharge = this.$t("fins.invalidPoint")), module_16.a(String(param137.Description || "")).length > 250 && (record138.Description = this.$t("fins.invalidPoint")), this.areas.includes(param137.area) || (record138.area = this.$t("fins.invalidPoint")), (!Number.isInteger(param137.address) || param137.address < 0 || param137.address > 65535) && (record138.address = this.$t("fins.invalidPoint")), "EM" === param137.area && (!Number.isInteger(param137.emBank) || param137.emBank < 0 || param137.emBank > 24) && (record138.emBank = this.$t("fins.invalidPoint")), "0" === param137.type && (!Number.isInteger(param137.bit) || param137.bit < 0 || param137.bit > 15) && (record138.bit = this.$t("fins.invalidPoint")), Object.prototype.hasOwnProperty.call(this.types, param137.type) || (record138.type = this.$t("fins.invalidPoint")), ["ReadOnly", "ReadWrite", "WriteOnly"].includes(param137.auth) || (record138.auth = this.$t("fins.invalidPoint")), this.multiWordTypes.includes(param137.type) && !["low", "high"].includes(param137.wordOrder) && (record138.wordOrder = this.$t("fins.invalidPoint")), this.byteTypes.includes(param137.type) && !["low", "high"].includes(param137.bytePosition) && (record138.bytePosition = this.$t("fins.invalidPoint")), "1" !== param137.type || [0, 1].includes(param137.isHaveUnsigned) || (record138.isHaveUnsigned = this.$t("fins.invalidPoint")), this.stringTypes.includes(param137.type)) && ((!Number.isInteger(param137.wordCount) || param137.wordCount < 1 || param137.wordCount > 65535) && (record138.wordCount = this.$t("fins.invalidPoint")), (!Number.isInteger(param137.stringMaxLength) || param137.stringMaxLength < 1 || param137.stringMaxLength > 250) && (record138.stringMaxLength = this.$t("fins.invalidPoint")));
      var local139 = param137.conversionExpression;
      if (local139) {
        var local140 = local139.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
          local141 = local140 ? Number(local140[2]) : NaN;
        (!this.numericTypes.includes(param137.type) || !local140 || !Number.isFinite(local141) || "/" === local140[1] && local141 === 0 || "*" === local140[1] && local141 === 0 && "ReadOnly" !== param137.auth) && (record138.conversionExpression = this.$t("fins.invalidConversion"));
      }
      if (this.alarmStatus && (!Number.isInteger(param137.alarmLevel) || param137.alarmLevel < 0 || param137.alarmLevel > 4) && (record138.alarmLevel = this.$t("fins.invalidPoint")), this.alarmStatus && !String(param137.AlarmMessage || "").trim() && (record138.AlarmMessage = this.$t("fins.required")), this.recordStatus && ((!Number.isInteger(param137.RecordType) || param137.RecordType < 0 || param137.RecordType > 3) && (record138.RecordType = this.$t("fins.invalidPoint")), (!Number.isInteger(param137.recordInterval) || param137.recordInterval < 0 || param137.RecordType === 1 && param137.recordInterval < 1) && (record138.recordInterval = this.$t("fins.invalidPoint")), [0, 3].includes(param137.RecordType))) {
        var local142 = Number(param137.RecordDataCharge);
        ("" === String(param137.RecordDataCharge).trim() || !Number.isFinite(local142) || local142 < 0) && (record138.RecordDataCharge = this.$t("fins.invalidPoint"));
      }
      var local143 = this.pointWordCount(param137);
      return Number.isInteger(param137.address) && (local143 < 1 || local143 > 65535 || param137.address + local143 > 65536) && (record138.address = this.$t("fins.invalidPoint")), this.errors = record138, Object.keys(record138).length === 0;
    },
    buildPayload: function () {
      var local151 = this.recordStatus ? this.requiredNumber(this.form.RecordType) : 0;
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
        RecordType: local151,
        recordInterval: this.recordStatus && local151 === 1 ? this.requiredNumber(this.form.recordInterval) : 0,
        RecordDataCharge: this.recordStatus && [0, 3].includes(local151) ? String(this.form.RecordDataCharge || "") : "",
        Description: String(this.form.Description || "")
      };
    },
    save: function () {
      var vm153 = this;
      return module_18.a(module_17.a().mark(function fn155() {
        var local156, local157, local158, local159;
        return module_17.a().wrap(function (param165) {
          for (;;) switch (param165.prev = param165.next) {
            case 0:
              if (!vm153.submitting) {
                param165.next = 2;
                break;
              }
              return param165.abrupt("return");
            case 2:
              if (local156 = vm153.buildPayload(), vm153.validatePoint(local156)) {
                param165.next = 6;
                break;
              }
              return vm153.$message.error(vm153.$t("fins.invalidPoint")), param165.abrupt("return");
            case 6:
              return vm153.submitting = true, param165.prev = 7, local157 = vm153.editing ? module_20.c({
                muid: vm153.$route.params.uid,
                uuid: vm153.form.uuid,
                data: local156
              }) : module_20.a(local156), param165.next = 11, local157;
            case 11:
              if (local158 = param165.sent, local159 = vm153.editing ? 200 : 2002, local158.data && local158.data.code === local159) {
                param165.next = 16;
                break;
              }
              return vm153.$message.error(local158.data && local158.data.msg ? local158.data.msg : vm153.$t("fins.saveFailed")), param165.abrupt("return");
            case 16:
              return vm153.visible = false, vm153.$message.success(vm153.$t("fins.saveSuccess")), param165.next = 20, vm153.load();
            case 20:
              param165.next = 25;
              break;
            case 22:
              param165.prev = 22;
              param165.t0 = param165.catch(7);
              vm153.$message.error(vm153.$t("fins.saveFailed"));
            case 25:
              return param165.prev = 25, vm153.submitting = false, param165.finish(25);
            case 28:
            case "end":
              return param165.stop();
          }
        }, fn155, null, [[7, 22, 25, 28]]);
      }))();
    },
    remove: function (param167) {
      var vm168 = this;
      return module_18.a(module_17.a().mark(function fn171() {
        var local172;
        return module_17.a().wrap(function (param175) {
          for (;;) switch (param175.prev = param175.next) {
            case 0:
              return param175.prev = 0, param175.next = 3, module_20.b({
                uuid: param167
              });
            case 3:
              if ((local172 = param175.sent).data && local172.data.code === 200) {
                param175.next = 7;
                break;
              }
              return vm168.$message.error(local172.data && local172.data.msg ? local172.data.msg : vm168.$t("fins.deleteFailed")), param175.abrupt("return");
            case 7:
              return vm168.$message.success(vm168.$t("fins.deleteSuccess")), param175.next = 10, vm168.load();
            case 10:
              param175.next = 15;
              break;
            case 12:
              param175.prev = 12;
              param175.t0 = param175.catch(0);
              vm168.$message.error(vm168.$t("fins.deleteFailed"));
            case 15:
            case "end":
              return param175.stop();
          }
        }, fn171, null, [[0, 12]]);
      }))();
    },
    back: function () {
      this.$router.push("/DeviceModel/FinsModel");
    },
    alarmCharge: function (param177) {
      this.alarmStatus = Number(param177) === 1 ? 1 : 0;
      this.alarmStatus && (this.form.alarmLevel = 0);
      this.$delete(this.errors, "alarmLevel");
      this.$delete(this.errors, "AlarmMessage");
    },
    recordCharge: function (param179) {
      this.recordStatus = Number(param179) === 1 ? 1 : 0;
      this.$delete(this.errors, "RecordType");
      this.$delete(this.errors, "recordInterval");
      this.$delete(this.errors, "RecordDataCharge");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-aee62f38.css"></style>
