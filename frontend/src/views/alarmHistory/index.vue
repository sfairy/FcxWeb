<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:&quot;fold&quot;">
        <a-row>
          <a-col md="8" sm="24">
            <a-form-item :label="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select tree-node-filter-prop="title" show-search="" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:&quot;400px&quot;,overflow:&quot;auto&quot;}" :tree-data="deviceTreeData" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;}" :placeholder="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)" tree-default-expand-all="" v-model="SelectDevice" style="width: 100%" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col md="8" sm="24">
            <a-form-item :label="$t(&quot;reporting.AlarmHistory.DataList&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[&quot;,&quot;]" v-model="SelectAlarmData" style="width: 100%" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
                <template #dropdownRender="slotProps">
                  <div>
                    <div class="data-query-scheme-bar" @mousedown="(event209) => { event209.stopPropagation(); }" @click="(event211) => { event211.stopPropagation(); }">
                      <span class="data-query-scheme-label">
                        {{ $t("dataHistoryReport.queryScheme") }}</span>
                        <a-button size="small" type="default" icon="save" class="data-query-scheme-action" @click="(event213) => { event213.stopPropagation(); }">
                        </a-button>
                        <a-dropdown>
                          <a-button size="small" type="default" icon="more" class="data-query-scheme-more" @click="(event215) => { event215.stopPropagation(); }">
                          </a-button>
                          <a-menu slot="overlay">
                            <a-menu-item @click="(event217) => (openSaveQuerySchemeModal(true))">
                              {{ $t("dataHistoryReport.saveAs") }}</a-menu-item>
                              <a-menu-item :disabled="!selectedQuerySchemeUuid" @click="deleteQueryScheme">
                                {{ $t("dataHistoryReport.deleteScheme") }}</a-menu-item>
                              </a-menu>
                            </a-dropdown>
                          </div>
                          <template v-if="querySchemes.length>0">
                            <div class="data-query-scheme-list" @mousedown="(event219) => { event219.stopPropagation(); }" @click="(event221) => { event221.stopPropagation(); }">
                            </div>
                          </template>
                          <template v-else>
                            <div class="data-query-scheme-empty" @mousedown="(event229) => { event229.preventDefault(),event229.stopPropagation(); }">
                              {{ $t("dataHistoryReport.noQueryScheme") }}</div>
                            </template>
                            <a-divider class="data-query-scheme-divider">
                            </a-divider>
                            <v-nodes :vnodes="slotProps">
                            </v-nodes>
                          </div>
                        </template>
                      </a-select>
                    </a-form-item>
                  </a-col>
                  <a-col md="8" sm="24">
                    <a-form-item :label="$t(&quot;reporting.AlarmHistory.DateType&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                      <a-radio-group v-model="SelectDateType" @change="chargeDateType">
                        <a-radio-button value="Day">
                          {{ " "+$t("reporting.AlarmHistory.DateDayType")+" " }}</a-radio-button>
                          <a-radio-button value="Weekly">
                            {{ " "+$t("reporting.AlarmHistory.DateWeeklyType")+" " }}</a-radio-button>
                            <a-radio-button value="Month">
                              {{ " "+$t("reporting.AlarmHistory.DateMonthType")+" " }}</a-radio-button>
                              <a-radio-button value="Diy">
                                {{ " "+$t("reporting.AlarmHistory.DateDiyType")+" " }}</a-radio-button>
                              </a-radio-group>
                            </a-form-item>
                          </a-col>
                        </a-row>
                        <a-row>
                          <a-col md="8" sm="24">
                            <a-form-item :label="$t(&quot;reporting.AlarmHistory.SelectDate&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                              <template v-if="&quot;Day&quot;==SelectDateType">
                                <a-date-picker :defaultValue="moment(formatChartTime(Date.now(),&quot;YYYY-MM-DD&quot;),&quot;YYYY-MM-DD&quot;)" size="default" :placeholder="$t(&quot;reporting.AlarmHistory.DateDayType&quot;)" style="width: 100%" @change="onDateChange">
                                </a-date-picker>
                              </template>
                              <template v-else>
                              </template>
                              <template v-if="&quot;Month&quot;==SelectDateType">
                                <a-month-picker :defaultValue="moment(formatChartTime(Date.now(),&quot;YYYY-MM-DD&quot;),&quot;YYYY-MM-DD&quot;)" size="default" :placeholder="$t(&quot;reporting.AlarmHistory.DateMonthType&quot;)" style="width: 100%" @change="onDateChange">
                                </a-month-picker>
                              </template>
                              <template v-else>
                              </template>
                              <template v-if="&quot;Weekly&quot;==SelectDateType">
                                <a-week-picker :defaultValue="moment(formatChartTime(Date.now(),&quot;YYYY-MM-DD&quot;),&quot;YYYY-MM-DD&quot;)" size="default" :placeholder="$t(&quot;reporting.AlarmHistory.DateWeeklyType&quot;)" style="width: 100%" @change="onWeeklyDateChange">
                                </a-week-picker>
                              </template>
                              <template v-else>
                              </template>
                              <template v-if="&quot;Diy&quot;==SelectDateType">
                                <a-range-picker dropdownClassName="report-date-picker-dropdown" :showTime="{defaultValue:[moment(&quot;00:00:00&quot;,&quot;HH:mm:ss&quot;),moment(&quot;23:59:59&quot;,&quot;HH:mm:ss&quot;)]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model="DiyDateValue" @change="onCustomDateChange">
                                </a-range-picker>
                              </template>
                              <template v-else>
                              </template>
                            </a-form-item>
                          </a-col>
                          <template v-if="&quot;Diy&quot;==SelectDateType">
                            <a-col md="3" sm="24">
                              <span style="float: right; margin-top: 3px">
                                <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
                                  {{ $t("reporting.AlarmHistory.Query") }}</a-button>
                                </span>
                              </a-col>
                            </template>
                            <template v-else>
                              <a-col md="2" sm="24">
                                <span style="float: right; margin-top: 3px">
                                  <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
                                    {{ $t("reporting.AlarmHistory.Query") }}</a-button>
                                  </span>
                                </a-col>
                              </template>
                              <a-col md="2" sm="24">
                                <span style="float: left; margin-top: 3px">
                                  <a-button :disabled="isLoadExecl" type="default" style="margin-left: 5px" @click="handleExport">
                                    {{ $t("reporting.AlarmHistory.Export") }}</a-button>
                                  </span>
                                </a-col>
                              </a-row>
                            </div>
                          </a-form>
                        </div>
                        <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
                          <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="ID">
                            <template v-for="(event255, event256) in columns">
                              <template>
                                <span :key="event256">
                                  {{ $t(event255.slotName) }}</span>
                                </template>
                              </template>
                              <template #AlarmName="slotProps">
                                <span>
                                  {{ " "+$t(slotProps)+" " }}</span>
                                </template>
                                <template #HappenTime="slotProps">
                                  <span>
                                    {{ " "+formatDate(slotProps)+" " }}</span>
                                  </template>
                                  <template #ClearTime="slotProps">
                                    <span>
                                      {{ " "+formatDate(slotProps)+" " }}</span>
                                    </template>
                                    <template #AlarmMessage="slotProps">
                                      <span>
                                        {{ " "+$t(slotProps)+" " }}</span>
                                      </template>
                                      <template #AlarmLevel="slotProps">
                                        <span>
                                          <template v-if="0==slotProps">
                                            <a-tag style="background-color: #0099FF">
                                              {{ " "+$t("dataModel.alarm.Tips")+" " }}</a-tag>
                                            </template>
                                            <template v-else>
                                            </template>
                                            <template v-if="1==slotProps">
                                              <a-tag style="background-color: #0099FF">
                                                {{ " "+$t("dataModel.alarm.Minor")+" " }}</a-tag>
                                              </template>
                                              <template v-else>
                                              </template>
                                              <template v-if="2==slotProps">
                                                <a-tag style="background-color: yellow">
                                                  {{ " "+$t("dataModel.alarm.Importance")+" " }}</a-tag>
                                                </template>
                                                <template v-else>
                                                </template>
                                                <template v-if="3==slotProps">
                                                  <a-tag style="background-color: orange">
                                                    {{ " "+$t("dataModel.alarm.Urgency")+" " }}</a-tag>
                                                  </template>
                                                  <template v-else>
                                                    <template v-if="4==slotProps">
                                                      <a-tag style="background-color: red">
                                                        {{ " "+$t("dataModel.alarm.Deadly")+" " }}</a-tag>
                                                      </template>
                                                      <template v-else>
                                                      </template>
                                                    </template>
                                                  </span>
                                                </template>
                                                <template #WorkOrder="slotProps">
                                                  <span>
                                                    {{ " "+(slotIndex.work_order_title||slotProps||"-")+" " }}</span>
                                                  </template>
                                                </a-table>
                                              </a-spin>
                                              <a-modal :title="$t(&quot;dataHistoryReport.saveQueryScheme&quot;)" :confirmLoading="querySchemeSaving" v-model="querySchemeModalVisible" @ok="saveQueryScheme">
                                                <a-input :placeholder="$t(&quot;dataHistoryReport.inputSchemeName&quot;)" v-model="querySchemeName">
                                                </a-input>
                                              </a-modal>
                                            </a-card>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_10 from "@/utils/runtime/c7eb.js";
import * as module_11 from "@/utils/runtime/1da1.js";
import * as module_12 from "@/constants/modules/600d.js";
import * as module_13 from "@/api/services/c2ec.js";
import * as module_14 from "@/constants/modules/c1df.js";
import * as module_16 from "@/utils/modules/cadb.js";
import * as module_17 from "@/utils/modules/7278.js";
import * as module_18 from "@/utils/modules/cf45.js";
import * as module_19 from "@/utils/modules/e39e.js";
import * as module_20 from "@/constants/modules/89fe.js";
import * as module_21 from "@/utils/modules/2877.js";
import * as __inline_c2ec from "@/api/services/c2ec.js";
import * as __inline_7278 from "@/utils/modules/7278.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_2d1f from "@/constants/modules/2d1f.js";
const local15 = __interopDefault(module_14);
export default {
  name: "AlarmHistory",
  components: {
    VNodes: {
      functional: true,
      render: function (param39, param40) {
        return param40.props.vnodes;
      }
    }
  },
  data: function () {
    var vm43 = this;
    return {
      moment: local15.a,
      dataZ: [],
      valueData: "",
      treePageSize: 100,
      scrollPage: 1,
      frontDataZ: [],
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      loadExecl: null,
      isLoadExecl: false,
      exportName: "",
      json_fields_cn: {
        "名称": {
          field: "AlarmName",
          callback: function (param45) {
            return vm43.$t(param45);
          }
        },
        "设备": "DeviceName",
        "告警时间": {
          field: "HappenTime",
          callback: function (param47) {
            return module_18.a(param47, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "告警信息": {
          field: "AlarmMessage",
          callback: function (param49) {
            return vm43.$t(param49);
          }
        },
        "清除时间": {
          field: "ClearTime",
          callback: function (param51) {
            return module_18.a(param51, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "告警等级": {
          field: "alarmLevel",
          callback: function (param53) {
            switch (param53) {
              case 0:
                return vm43.$t("dataModel.alarm.Tips");
              case 1:
                return vm43.$t("dataModel.alarm.Minor");
              case 2:
                return vm43.$t("dataModel.alarm.Importance");
              case 3:
                return vm43.$t("dataModel.alarm.Urgency");
              case 4:
                return vm43.$t("dataModel.alarm.Deadly");
            }
          }
        },
        "保持时间": "KeepTime"
      },
      json_fields_en: {
        AlarmName: {
          field: "AlarmName",
          callback: function (param55) {
            return vm43.$t(param55);
          }
        },
        DeviceName: "DeviceName",
        AlarmMessage: {
          field: "AlarmMessage",
          callback: function (param57) {
            return vm43.$t(param57);
          }
        },
        HappenTime: {
          field: "HappenTime",
          callback: function (param59) {
            return module_18.a(param59, "yyyy-MM-dd hh:mm:ss");
          }
        },
        ClearTime: {
          field: "ClearTime",
          callback: function (param61) {
            return module_18.a(param61, "yyyy-MM-dd hh:mm:ss");
          }
        },
        AlarmLevel: {
          field: "alarmLevel",
          callback: function (param63) {
            switch (param63) {
              case 0:
                return vm43.$t("dataModel.alarm.Tips");
              case 1:
                return vm43.$t("dataModel.alarm.Minor");
              case 2:
                return vm43.$t("dataModel.alarm.Importance");
              case 3:
                return vm43.$t("dataModel.alarm.Urgency");
              case 4:
                return vm43.$t("dataModel.alarm.Deadly");
            }
          }
        },
        KeepTime: "KeepTime"
      },
      json_fields: {},
      json_meta: [[{
        " key ": " charset ",
        " value ": " utf- 8 "
      }]],
      SelectDateType: "Day",
      SelectDevice: [],
      SelectDateRange: module_16.a(Date.now(), "YYYY-MM-DD"),
      DiyDateValue: module_17.b(),
      SelectAlarmData: [],
      selectedQuerySchemeUuid: void 0,
      querySchemes: [],
      querySchemeModalVisible: false,
      querySchemeSaving: false,
      querySchemeName: "",
      querySchemeSaveAs: false,
      deviceTreeData: [],
      AlarmDataTree: [],
      form: this.$form.createForm(this),
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      columns: [{
        slotName: "reporting.AlarmHistory.DeviceName",
        width: "10%",
        scopedSlots: {
          customRender: "DeviceName",
          title: "reporting.AlarmHistory.DeviceName"
        },
        dataIndex: "DeviceName"
      }, {
        width: "10%",
        slotName: "reporting.AlarmHistory.AlarmName",
        scopedSlots: {
          customRender: "AlarmName",
          title: "reporting.AlarmHistory.AlarmName"
        },
        dataIndex: "AlarmName"
      }, {
        width: "10%",
        slotName: "dataModel.editData.AlarmMessage",
        scopedSlots: {
          customRender: "AlarmMessage",
          title: "dataModel.editData.AlarmMessage"
        },
        dataIndex: "AlarmMessage"
      }, {
        width: "10%",
        slotName: "reporting.AlarmHistory.HappenTime",
        scopedSlots: {
          customRender: "HappenTime",
          title: "reporting.AlarmHistory.HappenTime"
        },
        dataIndex: "HappenTime"
      }, {
        width: "10%",
        slotName: "reporting.AlarmHistory.ClearTime",
        scopedSlots: {
          customRender: "ClearTime",
          title: "reporting.AlarmHistory.ClearTime"
        },
        dataIndex: "ClearTime"
      }, {
        width: "7%",
        slotName: "reporting.AlarmHistory.AlarmLevel",
        scopedSlots: {
          customRender: "AlarmLevel",
          title: "reporting.AlarmHistory.AlarmLevel"
        },
        dataIndex: "AlarmLevel"
      }, {
        width: "7%",
        slotName: "reporting.AlarmHistory.KeepTime",
        scopedSlots: {
          customRender: "KeepTime",
          title: "reporting.AlarmHistory.KeepTime"
        },
        dataIndex: "KeepTime"
      }, {
        width: "12%",
        slotName: "maintenance.fields.workOrder",
        scopedSlots: {
          customRender: "WorkOrder",
          title: "maintenance.fields.workOrder"
        },
        dataIndex: "work_order_uuid"
      }],
      dataSource: [],
      conditionExpress: "",
      selectedRows: []
    };
  },
  authorize: {
    deleteQueryScheme: "delete"
  },
  mounted: function () {
    "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en;
    this.exportName = this.$t("reporting.AlarmHistory.exportName") + "." + module_18.a(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
  },
  activated: function () {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function (param65) {
      return module_18.a(param65, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {
    this.getMonitorTree();
    this.GetDeviceModelDataList();
    this.getQuerySchemeList();
  },
  methods: {
    formatChartTime: module_16.a,
    chargeDateType: function (param67) {
      var local68 = param67.target.value;
      if ("Day" == local68) this.SelectDateRange = module_16.a(Date.now(), "YYYY-MM-DD");else {
        if ("Weekly" == local68) this.SelectDateRange = module_17.c();else {
          if ("Month" == local68) this.SelectDateRange = module_16.a(Date.now(), "YYYY-MM");else {
            var local69 = module_17.d();
            this.SelectDateRange = [local69.clone().subtract(1, "day"), local69];
          }
        }
      }
    },
    handleSearch: function (param73) {
      var vm74 = this;
      this.valueData = param73;
      param73 ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (param77) {
        param77.name.indexOf(param73) >= 0 && vm74.frontDataZ.push(param77);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (param79) {
      var local80 = param79.target,
        local81 = local80.scrollHeight - local80.scrollTop,
        local82 = local80.clientHeight;
      if (local81 === 0 && local82 === 0) this.scrollPage = 1;else {
        if (local81 < local82 + 5) {
          this.scrollPage = this.scrollPage + 1;
          var local83 = this.scrollPage,
            local84 = this.treePageSize * (local83 || 1),
            list85 = [],
            local86 = "";
          local86 = this.dataZ.length > local84 ? local84 : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function (param95, param96) {
            param96 < local86 && list85.push(param95);
          }) : this.dataZ.forEach(function (param99, param100) {
            param100 < local86 && list85.push(param99);
          });
          this.frontDataZ = list85;
        }
      }
    },
    handleExport: function () {
      var vm103 = this;
      return module_11.a(module_10.a().mark(function fn105() {
        return module_10.a().wrap(function (param107) {
          for (;;) switch (param107.prev = param107.next) {
            case 0:
              return vm103.isLoadExecl = true, vm103.loadExecl = vm103.$message.loading(vm103.$t("reporting.DataHistory.LoadingExecl"), 0), param107.prev = 2, param107.next = 5, module_19.a(vm103.dataSource, vm103.json_fields, vm103.exportName.replace(".xls", ""));
            case 5:
              return param107.prev = 5, vm103.$message.destroy(vm103.loadExecl), vm103.isLoadExecl = false, param107.finish(5);
            case 9:
            case "end":
              return param107.stop();
          }
        }, fn105, null, [[2,, 5, 9]]);
      }))();
    },
    filterOption: function (param109, param110) {
      return param110.componentOptions.children[0].text.toLowerCase().indexOf(param109.toLowerCase()) >= 0;
    },
    parseSchemeList: function (param113) {
      if (Array.isArray(param113)) return param113;
      if ("string" != typeof param113 || "" === param113) return [];
      try {
        var local114 = JSON.parse(param113);
        return Array.isArray(local114) ? local114 : [];
      } catch (local117) {
        return [];
      }
    },
    getQuerySchemeList: function () {
      var vm119 = this;
      module_13.o({
        reportType: "alarm_history"
      }).then(function (param121) {
        param121.data.code === 0 && (vm119.querySchemes = param121.data.list || []);
      });
    },
    getSelectedQueryScheme: function () {
      var vm123 = this;
      return this.querySchemes.find(function (param125) {
        return param125.uuid === vm123.selectedQuerySchemeUuid;
      });
    },
    applyQueryScheme: function (param127) {
      this.selectedQuerySchemeUuid = param127;
      this.handleQuerySchemeChange(param127);
    },
    handleQuerySchemeChange: function (param129) {
      var vm130 = this;
      return module_11.a(module_10.a().mark(function fn133() {
        var local134;
        return module_10.a().wrap(function (param137) {
          for (;;) switch (param137.prev = param137.next) {
            case 0:
              if (param129) {
                param137.next = 2;
                break;
              }
              return param137.abrupt("return");
            case 2:
              if (local134 = vm130.getSelectedQueryScheme()) {
                param137.next = 5;
                break;
              }
              return param137.abrupt("return");
            case 5:
              return vm130.SelectDevice = vm130.parseSchemeList(local134.deviceList), vm130.SelectDateType = local134.dateType || vm130.SelectDateType, param137.next = 9, vm130.GetDeviceModelDataList(true);
            case 9:
              vm130.SelectAlarmData = vm130.parseSchemeList(local134.dataList);
            case 10:
            case "end":
              return param137.stop();
          }
        }, fn133);
      }))();
    },
    cleanSelectedAlarmData: function () {
      if (Array.isArray(this.SelectAlarmData) && this.SelectAlarmData.length !== 0) {
        var instance139 = new Set(this.dataZ.map(function (param141) {
          return param141.uuid;
        }));
        this.SelectAlarmData = this.SelectAlarmData.filter(function (param143) {
          return instance139.has(param143);
        });
      }
    },
    openSaveQuerySchemeModal: function (param145) {
      if (this.SelectAlarmData && this.SelectAlarmData.length !== 0) {
        var local146 = param145 ? null : this.getSelectedQueryScheme();
        this.querySchemeSaveAs = param145;
        this.querySchemeName = local146 ? local146.name : "";
        this.querySchemeModalVisible = true;
      } else this.$message.error(this.$t("status.msgPleaseSelectData"));
    },
    saveQueryScheme: function () {
      if (this.querySchemeName && "" !== this.querySchemeName.trim()) {
        var local149 = this.querySchemeSaveAs ? null : this.getSelectedQueryScheme(),
          record150 = {
            uuid: local149 ? local149.uuid : "",
            name: this.querySchemeName.trim(),
            reportType: "alarm_history",
            deviceList: this.SelectDevice,
            dataList: this.SelectAlarmData,
            dateType: this.SelectDateType
          },
          vm151 = this;
        this.querySchemeSaving = true;
        module_13.r(record150).then(function (param155) {
          param155.data.code === 0 ? (vm151.$message.success(vm151.$t("status.msgSaveSuccess")), vm151.querySchemeModalVisible = false, vm151.selectedQuerySchemeUuid = param155.data.data.uuid, vm151.getQuerySchemeList()) : vm151.$message.error(vm151.$t("status.msgSaveFailed"));
        }).finally(function () {
          vm151.querySchemeSaving = false;
        });
      } else this.$message.error(this.$t("status.msgPleaseInputSchemeName"));
    },
    deleteQueryScheme: function () {
      var local157 = this.getSelectedQueryScheme();
      if (local157) {
        var vm158 = this;
        this.$confirm({
          title: vm158.$t("dataHistoryReport.confirmDeleteScheme"),
          onOk: function () {
            return module_13.a({
              uuid: local157.uuid
            }).then(function (param161) {
              param161.data.code === 0 ? (vm158.$message.success(vm158.$t("dataModel.deleteSuccess")), vm158.selectedQuerySchemeUuid = void 0, vm158.getQuerySchemeList()) : vm158.$message.error(vm158.$t("status.msgDeleteFailed"));
            });
          }
        });
      }
    },
    SelectTreeDevice: function (param163, param164, param165) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function (param169) {
      var vm170 = this;
      this.AlarmDataTree = [];
      vm170.dataZ = [];
      vm170.frontDataZ = [];
      var record171 = {
        SelectDevice: this.SelectDevice,
        getType: 1
      };
      return module_12.b(record171).then(function (param175) {
        if (param175.data.code == 0) {
          for (var local176 = 0; local176 < param175.data.list.length; local176++) if (void 0 !== param175.data.list[local176].DataList && null != param175.data.list[local176].DataList) {
            for (var local177 = 0; local177 < param175.data.list[local176].DataList.length; local177++) {
              vm170.dataZ.push(param175.data.list[local176].DataList[local177]);
              vm170.AlarmDataTree.push(param175.data.list[local176].DataList[local177]);
            }
          }
          vm170.frontDataZ = vm170.dataZ.slice(0, 100);
          param169 || vm170.cleanSelectedAlarmData();
        }
      });
    },
    onDateChange: function (param181, param182) {
      this.SelectDateRange = param182;
    },
    onCustomDateChange: function (param185) {
      this.DiyDateValue = Array.isArray(param185) ? param185 : [];
      this.SelectDateRange = module_17.a(this.DiyDateValue);
    },
    onWeeklyDateChange: function (param187, param188) {
      this.SelectDateRange = param187 ? module_17.c(param187) : [];
    },
    getMonitorTree: function () {
      var vm191 = this;
      this.deviceTreeData = [];
      module_12.j().then(function (param193) {
        param193.data.code == 0 && (vm191.deviceTreeData = param193.data.list);
      });
    },
    QueryAlarmList: function () {
      var vm195 = this;
      vm195.dataSource = [];
      var record196 = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData,
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? module_17.a(this.DiyDateValue) : this.SelectDateRange
      };
      "" != record196.dateRange && "" != record196.dateRange[0] ? (this.messageShowLoad = true, module_13.b(record196).then(function (param199) {
        param199.data.code == 0 && (vm195.dataSource = param199.data.list);
        vm195.messageShowLoad = false;
      })) : this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError"));
    }
  }
};</script>
<style src="@/styles/chunks/chunk-21c45e5a.css"></style>
<style src="@/styles/chunks/chunk-4a0d9eb2.css"></style>
