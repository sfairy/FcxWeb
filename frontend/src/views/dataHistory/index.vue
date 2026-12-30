<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:&quot;fold&quot;">
        <a-row>
          <a-col md="8" sm="24">
            <a-form-item :label="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select show-search="" tree-node-filter-prop="title" tree-checkable="" maxTagCount="1" maxTagTextLength="12" allow-clear="" :dropdown-style="{maxHeight:&quot;400px&quot;,overflow:&quot;auto&quot;}" :tree-data="deviceTreeData" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;}" :placeholder="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)" tree-default-expand-all="" v-model="SelectDevice" style="width: 100%" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col md="8" sm="24">
            <a-form-item :label="$t(&quot;reporting.AlarmHistory.DataList&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[&quot;,&quot;]" v-model="SelectAlarmData" style="width: 100%" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
                <template #dropdownRender="slotProps">
                  <div>
                    <div class="data-query-scheme-bar" @mousedown="(event467) => { event467.stopPropagation(); }" @click="(event469) => { event469.stopPropagation(); }">
                      <span class="data-query-scheme-label">
                        {{ $t("dataHistoryReport.queryScheme") }}</span>
                        <a-button size="small" type="default" icon="save" class="data-query-scheme-action" @click="(event471) => (event471.stopPropagation(),openSaveQuerySchemeModal(false))">
                        </a-button>
                        <a-dropdown>
                          <a-button size="small" type="default" icon="more" class="data-query-scheme-more" @click="(event473) => { event473.stopPropagation(); }">
                          </a-button>
                          <a-menu slot="overlay">
                            <a-menu-item @click="(event475) => (openSaveQuerySchemeModal(true))">
                              {{ $t("dataHistoryReport.saveAs") }}</a-menu-item>
                              <a-menu-item :disabled="!selectedQuerySchemeUuid" @click="deleteQueryScheme">
                                {{ $t("dataHistoryReport.deleteScheme") }}</a-menu-item>
                              </a-menu>
                            </a-dropdown>
                          </div>
                          <template v-if="querySchemes.length>0">
                            <div class="data-query-scheme-list" @mousedown="(event477) => { event477.stopPropagation(); }" @click="(event479) => { event479.stopPropagation(); }">
                            </div>
                          </template>
                          <template v-else>
                            <div class="data-query-scheme-empty" @mousedown="(event487) => { event487.preventDefault(),event487.stopPropagation(); }">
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
                                <a-range-picker dropdownClassName="data-history-date-picker-dropdown" :showTime="{defaultValue:[moment(&quot;00:00:00&quot;,&quot;HH:mm:ss&quot;),moment(&quot;23:59:59&quot;,&quot;HH:mm:ss&quot;)]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model="DiyDateValue" @change="onCustomDateChange">
                                </a-range-picker>
                              </template>
                              <template v-else>
                              </template>
                            </a-form-item>
                          </a-col>
                          <template v-if="&quot;Diy&quot;==SelectDateType">
                            <a-col md="3" sm="24">
                              <span style="float: right; margin-top: 3px">
                                <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">
                                  {{ $t("reporting.AlarmHistory.Query") }}</a-button>
                                </span>
                              </a-col>
                            </template>
                            <template v-else>
                              <a-col md="2" sm="24">
                                <span style="float: right; margin-top: 3px">
                                  <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">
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
                            <template v-for="(event501, event502) in columns">
                              <template>
                                <span :key="event502">
                                  {{ $t(event501.slotName) }}</span>
                                </template>
                              </template>
                              <template #RecordTime="slotProps">
                                <span>
                                  {{ " "+formatDate(slotProps)+" " }}</span>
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
import * as module_286 from "@/utils/runtime/c7eb.js";
import * as module_287 from "@/utils/runtime/1da1.js";
import * as module_288 from "@/utils/modules/ade3.js";
import * as module_289 from "@/constants/modules/600d.js";
import * as module_290 from "@/api/services/c2ec.js";
import * as module_291 from "@/constants/modules/c1df.js";
import * as module_293 from "@/utils/modules/cadb.js";
import * as module_294 from "@/utils/modules/7278.js";
import * as module_295 from "@/utils/modules/cf45.js";
import * as module_296 from "@/utils/modules/e39e.js";
import * as module_297 from "@/constants/modules/89fe.js";
import * as module_298 from "@/utils/modules/2877.js";
import * as __inline_c2ec from "@/api/services/c2ec.js";
import * as __inline_7278 from "@/utils/modules/7278.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_edcd from "@/constants/modules/edcd.js";
const local292 = __interopDefault(module_291);
export default {
  name: "DataHistory",
  components: {
    VNodes: {
      functional: true,
      render: function (param317, param318) {
        return param318.props.vnodes;
      }
    }
  },
  data: function () {
    return {
      moment: local292.a,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      dataZ: [],
      valueData: "",
      treePageSize: 100,
      scrollPage: 1,
      frontDataZ: [],
      loadExecl: null,
      isLoadExecl: false,
      exportName: "",
      json_fields_cn: {},
      json_fields_en: {
        DataName: "DataName",
        DeviceName: "DeviceName",
        DataValue: "DataValue",
        DataUnit: "DataUnit",
        RecordTime: {
          field: "RecordTime",
          callback: function (param321) {
            return module_295.a(param321, "yyyy-MM-dd hh:mm:ss");
          }
        }
      },
      json_fields: {},
      json_meta: [[{
        " key ": " charset ",
        " value ": " utf- 8 "
      }]],
      SelectDateType: "Day",
      SelectDevice: [],
      SelectDateRange: module_293.a(Date.now(), "YYYY-MM-DD"),
      DiyDateValue: module_294.b(),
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
        slotName: "reporting.DataHistory.DeviceName",
        width: "10%",
        scopedSlots: {
          customRender: "serial",
          title: "reporting.DataHistory.DeviceName"
        },
        dataIndex: "DeviceName"
      }, {
        width: "10%",
        slotName: "reporting.DataHistory.DataName",
        scopedSlots: {
          customRender: "serial",
          title: "reporting.DataHistory.DataName"
        },
        dataIndex: "DataName"
      }, {
        width: "10%",
        slotName: "reporting.DataHistory.DataValue",
        scopedSlots: {
          customRender: "DataValue",
          title: "reporting.DataHistory.DataValue"
        },
        dataIndex: "DataValue"
      }, {
        width: "10%",
        slotName: "reporting.DataHistory.DataUnit",
        scopedSlots: {
          customRender: "DataUnit",
          title: "reporting.DataHistory.DataUnit"
        },
        dataIndex: "DataUnit"
      }, {
        width: "10%",
        slotName: "reporting.DataHistory.RecordTime",
        scopedSlots: {
          customRender: "RecordTime",
          title: "reporting.DataHistory.RecordTime"
        },
        dataIndex: "RecordTime"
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
    "CN" == this.$i18n.locale ? (this.json_fields_cn = module_288.a(module_288.a(module_288.a(module_288.a(module_288.a({}, this.$t("status.exportDataName"), "DataName"), this.$t("status.exportDevice"), "DeviceName"), this.$t("status.exportDataValue"), "DataValue"), this.$t("status.exportDataUnit"), "DataUnit"), this.$t("status.exportRecordTime"), {
      field: "RecordTime",
      callback: function (param323) {
        return module_295.a(param323, "yyyy-MM-dd hh:mm:ss");
      }
    }), this.json_fields = this.json_fields_cn) : this.json_fields = this.json_fields_en;
    this.exportName = this.$t("reporting.DataHistory.exportName") + "." + module_295.a(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
  },
  activated: function () {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function (param325) {
      return module_295.a(param325, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {
    this.getMonitorTree();
    this.getQuerySchemeList();
  },
  methods: {
    formatChartTime: module_293.a,
    chargeDateType: function (param327) {
      var local328 = param327.target.value;
      "Day" == local328 ? this.SelectDateRange = module_293.a(Date.now(), "YYYY-MM-DD") : "Weekly" == local328 ? this.SelectDateRange = module_294.c() : "Month" == local328 ? this.SelectDateRange = module_293.a(Date.now(), "YYYY-MM") : (this.DiyDateValue = module_294.b(), this.SelectDateRange = module_294.a(this.DiyDateValue));
    },
    SelectTreeDevice: function (param331, param332, param333) {
      this.GetDeviceModelDataList();
    },
    handleSearch: function (param337) {
      var vm338 = this;
      this.valueData = param337;
      param337 ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (param341) {
        param341.name.indexOf(param337) >= 0 && vm338.frontDataZ.push(param341);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (param343) {
      var local344 = param343.target,
        local345 = local344.scrollHeight - local344.scrollTop,
        local346 = local344.clientHeight;
      if (local345 === 0 && local346 === 0) this.scrollPage = 1;else {
        if (local345 < local346 + 5) {
          this.scrollPage = this.scrollPage + 1;
          var local347 = this.scrollPage,
            local348 = this.treePageSize * (local347 || 1),
            list349 = [],
            local350 = "";
          local350 = this.dataZ.length > local348 ? local348 : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function (param359, param360) {
            param360 < local350 && list349.push(param359);
          }) : this.dataZ.forEach(function (param363, param364) {
            param364 < local350 && list349.push(param363);
          });
          this.frontDataZ = list349;
        }
      }
    },
    handleExport: function () {
      var vm367 = this;
      return module_287.a(module_286.a().mark(function fn369() {
        return module_286.a().wrap(function (param371) {
          for (;;) switch (param371.prev = param371.next) {
            case 0:
              return vm367.isLoadExecl = true, vm367.loadExecl = vm367.$message.loading(vm367.$t("reporting.DataHistory.LoadingExecl"), 0), param371.prev = 2, param371.next = 5, module_296.a(vm367.dataSource, vm367.json_fields, vm367.exportName.replace(".xls", ""));
            case 5:
              return param371.prev = 5, vm367.$message.destroy(vm367.loadExecl), vm367.isLoadExecl = false, param371.finish(5);
            case 9:
            case "end":
              return param371.stop();
          }
        }, fn369, null, [[2,, 5, 9]]);
      }))();
    },
    filterOption: function (param373, param374) {
      return param374.componentOptions.children[0].text.toLowerCase().indexOf(param373.toLowerCase()) >= 0;
    },
    parseSchemeList: function (param377) {
      if (Array.isArray(param377)) return param377;
      if ("string" != typeof param377 || "" === param377) return [];
      try {
        var local378 = JSON.parse(param377);
        return Array.isArray(local378) ? local378 : [];
      } catch (local381) {
        return [];
      }
    },
    getQuerySchemeList: function () {
      var vm383 = this;
      module_290.o({
        reportType: "data_history"
      }).then(function (param385) {
        param385.data.code === 0 && (vm383.querySchemes = param385.data.list || []);
      });
    },
    getSelectedQueryScheme: function () {
      var vm387 = this;
      return this.querySchemes.find(function (param389) {
        return param389.uuid === vm387.selectedQuerySchemeUuid;
      });
    },
    applyQueryScheme: function (param391) {
      this.selectedQuerySchemeUuid = param391;
      this.handleQuerySchemeChange(param391);
    },
    handleQuerySchemeChange: function (param393) {
      var vm394 = this;
      return module_287.a(module_286.a().mark(function fn397() {
        var local398;
        return module_286.a().wrap(function (param401) {
          for (;;) switch (param401.prev = param401.next) {
            case 0:
              if (param393) {
                param401.next = 2;
                break;
              }
              return param401.abrupt("return");
            case 2:
              if (local398 = vm394.getSelectedQueryScheme()) {
                param401.next = 5;
                break;
              }
              return param401.abrupt("return");
            case 5:
              return vm394.SelectDevice = vm394.parseSchemeList(local398.deviceList), vm394.SelectDateType = local398.dateType || vm394.SelectDateType, param401.next = 9, vm394.GetDeviceModelDataList(true);
            case 9:
              vm394.SelectAlarmData = vm394.parseSchemeList(local398.dataList);
            case 10:
            case "end":
              return param401.stop();
          }
        }, fn397);
      }))();
    },
    cleanSelectedAlarmData: function () {
      if (Array.isArray(this.SelectAlarmData) && this.SelectAlarmData.length !== 0) {
        var instance403 = new Set(this.dataZ.map(function (param405) {
          return param405.uuid;
        }));
        this.SelectAlarmData = this.SelectAlarmData.filter(function (param407) {
          return instance403.has(param407);
        });
      }
    },
    openSaveQuerySchemeModal: function (param409) {
      if (this.SelectAlarmData && this.SelectAlarmData.length !== 0) {
        var local410 = param409 ? null : this.getSelectedQueryScheme();
        this.querySchemeSaveAs = param409;
        this.querySchemeName = local410 ? local410.name : "";
        this.querySchemeModalVisible = true;
      } else this.$message.error(this.$t("status.msgPleaseSelectData"));
    },
    saveQueryScheme: function () {
      if (this.querySchemeName && "" !== this.querySchemeName.trim()) {
        var local413 = this.querySchemeSaveAs ? null : this.getSelectedQueryScheme(),
          record414 = {
            uuid: local413 ? local413.uuid : "",
            name: this.querySchemeName.trim(),
            reportType: "data_history",
            deviceList: this.SelectDevice,
            dataList: this.SelectAlarmData,
            dateType: this.SelectDateType
          },
          vm415 = this;
        this.querySchemeSaving = true;
        module_290.r(record414).then(function (param419) {
          param419.data.code === 0 ? (vm415.$message.success(vm415.$t("status.msgSaveSuccess")), vm415.querySchemeModalVisible = false, vm415.selectedQuerySchemeUuid = param419.data.data.uuid, vm415.getQuerySchemeList()) : vm415.$message.error(vm415.$t("status.msgSaveFailed"));
        }).finally(function () {
          vm415.querySchemeSaving = false;
        });
      } else this.$message.error(this.$t("status.msgPleaseInputSchemeName"));
    },
    deleteQueryScheme: function () {
      var local421 = this.getSelectedQueryScheme();
      if (local421) {
        var vm422 = this;
        this.$confirm({
          title: vm422.$t("dataHistoryReport.confirmDeleteScheme"),
          onOk: function () {
            return module_290.a({
              uuid: local421.uuid
            }).then(function (param425) {
              param425.data.code === 0 ? (vm422.$message.success(vm422.$t("dataModel.deleteSuccess")), vm422.selectedQuerySchemeUuid = void 0, vm422.getQuerySchemeList()) : vm422.$message.error(vm422.$t("status.msgDeleteFailed"));
            });
          }
        });
      }
    },
    GetDeviceModelDataList: function (param427) {
      var vm428 = this;
      this.AlarmDataTree = [];
      vm428.dataZ = [];
      vm428.frontDataZ = [];
      var record429 = {
        SelectDevice: this.SelectDevice,
        getType: 2
      };
      return module_289.b(record429).then(function (param433) {
        if (param433.data.code == 0) {
          for (var local434 = 0; local434 < param433.data.list.length; local434++) if (void 0 !== param433.data.list[local434].DataList && null != param433.data.list[local434].DataList) {
            for (var local435 = 0; local435 < param433.data.list[local434].DataList.length; local435++) {
              vm428.dataZ.push(param433.data.list[local434].DataList[local435]);
              vm428.AlarmDataTree.push(param433.data.list[local434].DataList[local435]);
            }
          }
          vm428.frontDataZ = vm428.dataZ.slice(0, 100);
          param427 || vm428.cleanSelectedAlarmData();
        }
      });
    },
    onDateChange: function (param439, param440) {
      this.SelectDateRange = param440;
    },
    onCustomDateChange: function (param443) {
      this.DiyDateValue = Array.isArray(param443) ? param443 : [];
      this.SelectDateRange = module_294.a(this.DiyDateValue);
    },
    onWeeklyDateChange: function (param445, param446) {
      this.SelectDateRange = param445 ? module_294.c(param445) : [];
    },
    getMonitorTree: function () {
      var vm449 = this;
      this.deviceTreeData = [];
      module_289.j().then(function (param451) {
        param451.data.code == 0 && (vm449.deviceTreeData = param451.data.list);
      });
    },
    QueryHistoryDataList: function () {
      var vm453 = this;
      vm453.dataSource = [];
      var record454 = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData,
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? module_294.a(this.DiyDateValue) : this.SelectDateRange
      };
      "" != record454.dateRange && "" != record454.dateRange[0] ? (this.messageShowLoad = true, module_290.f(record454).then(function (param457) {
        param457.data.code == 0 && (vm453.dataSource = param457.data.list);
        vm453.messageShowLoad = false;
      })) : this.$message.error(this.$t("reporting.DataHistory.SelectDateError"));
    }
  }
};</script>
<style src="@/styles/chunks/chunk-15063817.css"></style>
<style src="@/styles/chunks/chunk-46e92a8e.css"></style>
