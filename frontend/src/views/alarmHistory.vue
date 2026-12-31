<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select style="width: 100%" tree-node-filter-prop="title" show-search="" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select style="width: 100%" allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" v-model="SelectAlarmData" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
                <template v-for="(item, index) in frontDataZ">
                  <a-select-option :value="item.uuid" :key="index">
                    {{ $t(item.name) }}</a-select-option>
                  </template>
                  <template #dropdownRender="slotScope">
                    <div>
                      <div class="data-query-scheme-bar" @mousedown="(event) => { event.stopPropagation(); }" @click="(event) => { event.stopPropagation(); }">
                        <span class="data-query-scheme-label">
                          {{ $t('dataHistoryReport.queryScheme') }}</span>
                          <a-button class="data-query-scheme-action" size="small" type="default" icon="save" @click="(event) => { event.stopPropagation(); }">
                          </a-button>
                          <a-dropdown>
                            <a-button class="data-query-scheme-more" size="small" type="default" icon="more" @click="(event) => { event.stopPropagation(); }">
                            </a-button>
                            <a-menu slot="overlay">
                              <a-menu-item @click="openSaveQuerySchemeModal(true)">
                                {{ $t('dataHistoryReport.saveAs') }}</a-menu-item>
                                <a-menu-item :disabled="!selectedQuerySchemeUuid" @click="deleteQueryScheme">
                                  {{ $t('dataHistoryReport.deleteScheme') }}</a-menu-item>
                                </a-menu>
                              </a-dropdown>
                            </div>
                            <template v-if="querySchemes.length>0">
                              <div class="data-query-scheme-list" @mousedown="(event) => { event.stopPropagation(); }" @click="(event) => { event.stopPropagation(); }">
                                <template v-for="item in querySchemes">
                                  <div :class="['data-query-scheme-option',selectedQuerySchemeUuid===item.uuid?'active':'']" :key="item.uuid" @mousedown="(event) => { event.preventDefault(),event.stopPropagation(); }" @click.stop="applyQueryScheme(item.uuid)">
                                    <a-icon type="profile">
                                    </a-icon>
                                    <span>
                                      {{ item.name }}</span>
                                    </div>
                                  </template>
                                </div>
                              </template>
                              <template v-else>
                                <div class="data-query-scheme-empty" @mousedown="(event) => { event.preventDefault(),event.stopPropagation(); }">
                                  {{ $t('dataHistoryReport.noQueryScheme') }}</div>
                                </template>
                                <a-divider class="data-query-scheme-divider">
                                </a-divider>
                                <v-nodes :vnodes="slotScope">
                                </v-nodes>
                              </div>
                            </template>
                          </a-select>
                        </a-form-item>
                      </a-col>
                      <a-col :md="8" :sm="24">
                        <a-form-item :label="$t('reporting.AlarmHistory.DateType')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                          <a-radio-group v-model="SelectDateType" @change="chargeDateType">
                            <a-radio-button value="Day">
                              {{ $t('reporting.AlarmHistory.DateDayType') }}</a-radio-button>
                              <a-radio-button value="Weekly">
                                {{ $t('reporting.AlarmHistory.DateWeeklyType') }}</a-radio-button>
                                <a-radio-button value="Month">
                                  {{ $t('reporting.AlarmHistory.DateMonthType') }}</a-radio-button>
                                  <a-radio-button value="Diy">
                                    {{ $t('reporting.AlarmHistory.DateDiyType') }}</a-radio-button>
                                  </a-radio-group>
                                </a-form-item>
                              </a-col>
                            </a-row>
                            <a-row>
                              <a-col :md="8" :sm="24">
                                <a-form-item :label="$t('reporting.AlarmHistory.SelectDate')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                                  <template v-if="'Day'==SelectDateType">
                                    <a-date-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" @change="onDateChange">
                                    </a-date-picker>
                                  </template>
                                  <template v-if="'Month'==SelectDateType">
                                    <a-month-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" @change="onDateChange">
                                    </a-month-picker>
                                  </template>
                                  <template v-if="'Weekly'==SelectDateType">
                                    <a-week-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" @change="onWeeklyDateChange">
                                    </a-week-picker>
                                  </template>
                                  <template v-if="'Diy'==SelectDateType">
                                    <a-range-picker dropdownClassName="report-date-picker-dropdown" :showTime="{defaultValue:[moment('00:00:00','HH:mm:ss'),moment('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model="DiyDateValue" @change="onCustomDateChange">
                                    </a-range-picker>
                                  </template>
                                </a-form-item>
                              </a-col>
                              <template v-if="'Diy'==SelectDateType">
                                <a-col :md="3" :sm="24">
                                  <span style="float: right; margin-top: 3px">
                                    <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
                                      {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                                    </span>
                                  </a-col>
                                </template>
                                <template v-else>
                                  <a-col :md="2" :sm="24">
                                    <span style="float: right; margin-top: 3px">
                                      <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
                                        {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                                      </span>
                                    </a-col>
                                  </template>
                                  <a-col :md="2" :sm="24">
                                    <span style="float: left; margin-top: 3px">
                                      <a-button style="margin-left: 5px" :disabled="isLoadExecl" type="default" @click="handleExport">
                                        {{ $t('reporting.AlarmHistory.Export') }}</a-button>
                                      </span>
                                    </a-col>
                                  </a-row>
                                </div>
                              </a-form>
                            </div>
                            <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                              <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="ID">
                                <template v-for="(item, index) in columns">
                                  <template :slot="item.slotName">
                                    <span :key="index">
                                      {{ $t(item.slotName) }}</span>
                                    </template>
                                  </template>
                                  <template #AlarmName="slotScope">
                                    <span>
                                      {{ $t(slotScope) }}</span>
                                    </template>
                                    <template #HappenTime="slotScope">
                                      <span>
                                        {{ slotScope | formatDate }}</span>
                                      </template>
                                      <template #ClearTime="slotScope">
                                        <span>
                                          {{ slotScope | formatDate }}</span>
                                        </template>
                                        <template #AlarmMessage="slotScope">
                                          <span>
                                            {{ $t(slotScope) }}</span>
                                          </template>
                                          <template #AlarmLevel="slotScope">
                                            <span>
                                              <template v-if="0==slotScope">
                                                <a-tag style="background-color: #0099FF">
                                                  {{ $t('dataModel.alarm.Tips') }}</a-tag>
                                                </template>
                                                <template v-if="1==slotScope">
                                                  <a-tag style="background-color: #0099FF">
                                                    {{ $t('dataModel.alarm.Minor') }}</a-tag>
                                                  </template>
                                                  <template v-if="2==slotScope">
                                                    <a-tag style="background-color: yellow">
                                                      {{ $t('dataModel.alarm.Importance') }}</a-tag>
                                                    </template>
                                                    <template v-if="3==slotScope">
                                                      <a-tag style="background-color: orange">
                                                        {{ $t('dataModel.alarm.Urgency') }}</a-tag>
                                                      </template>
                                                      <template v-else>
                                                        <template v-if="4==slotScope">
                                                          <a-tag style="background-color: red">
                                                            {{ $t('dataModel.alarm.Deadly') }}</a-tag>
                                                          </template>
                                                        </template>
                                                      </span>
                                                    </template>
                                                    <template #WorkOrder="slotScope, slotData">
                                                      <span>
                                                        {{ slotData.work_order_title||slotScope||'-' }}</span>
                                                      </template>
                                                    </a-table>
                                                  </a-spin>
                                                  <a-modal :title="$t('dataHistoryReport.saveQueryScheme')" :confirmLoading="querySchemeSaving" v-model="querySchemeModalVisible" @ok="saveQueryScheme">
                                                    <a-input :placeholder="$t('dataHistoryReport.inputSchemeName')" v-model="querySchemeName">
                                                    </a-input>
                                                  </a-modal>
                                                </a-card>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as monitorApi from "@/api/services/monitorApi.js";
import * as dataHistoryApi from "@/api/services/dataHistoryApi.js";
import moment2 from "moment";
import * as dateTime from "@/utils/modules/dateTime.js";
import * as dateRangeUtils from "@/utils/modules/dateRangeUtils.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as excelExportUtils from "@/utils/modules/excelExportUtils.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = moment2;
export default {
  name: "AlarmHistory",
  components: {
    VNodes: {
      functional: true,
      render: function (itemValue, propsValue) {
        return propsValue.props.vnodes;
      }
    }
  },
  data: function () {
    var componentInstance = this;
    return {
      moment: computedValue.a,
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
          callback: function (currentValue) {
            return componentInstance.$t(currentValue);
          }
        },
        "设备": "DeviceName",
        "告警时间": {
          field: "HappenTime",
          callback: function (entryValue) {
            return dateFormat.formatDateTimeValue(entryValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "告警信息": {
          field: "AlarmMessage",
          callback: function (dataValue) {
            return componentInstance.$t(dataValue);
          }
        },
        "清除时间": {
          field: "ClearTime",
          callback: function (optionValue) {
            return dateFormat.formatDateTimeValue(optionValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "告警等级": {
          field: "alarmLevel",
          callback: function (inputValue) {
            switch (inputValue) {
              case 0:
                return componentInstance.$t("dataModel.alarm.Tips");
              case 1:
                return componentInstance.$t("dataModel.alarm.Minor");
              case 2:
                return componentInstance.$t("dataModel.alarm.Importance");
              case 3:
                return componentInstance.$t("dataModel.alarm.Urgency");
              case 4:
                return componentInstance.$t("dataModel.alarm.Deadly");
            }
          }
        },
        "保持时间": "KeepTime"
      },
      json_fields_en: {
        AlarmName: {
          field: "AlarmName",
          callback: function (resultValue) {
            return componentInstance.$t(resultValue);
          }
        },
        DeviceName: "DeviceName",
        AlarmMessage: {
          field: "AlarmMessage",
          callback: function (cellValue) {
            return componentInstance.$t(cellValue);
          }
        },
        HappenTime: {
          field: "HappenTime",
          callback: function (rowValue) {
            return dateFormat.formatDateTimeValue(rowValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        ClearTime: {
          field: "ClearTime",
          callback: function (payloadValue) {
            return dateFormat.formatDateTimeValue(payloadValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        AlarmLevel: {
          field: "alarmLevel",
          callback: function (valueA) {
            switch (valueA) {
              case 0:
                return componentInstance.$t("dataModel.alarm.Tips");
              case 1:
                return componentInstance.$t("dataModel.alarm.Minor");
              case 2:
                return componentInstance.$t("dataModel.alarm.Importance");
              case 3:
                return componentInstance.$t("dataModel.alarm.Urgency");
              case 4:
                return componentInstance.$t("dataModel.alarm.Deadly");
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
      SelectDateRange: dateTime.formatDateTime(Date.now(), "YYYY-MM-DD"),
      DiyDateValue: dateRangeUtils.getDayDateRange(),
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
    this.exportName = this.$t("reporting.AlarmHistory.exportName") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
  },
  activated: function () {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function (valueB) {
      return dateFormat.formatDateTimeValue(valueB, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {
    this.getMonitorTree();
    this.GetDeviceModelDataList();
    this.getQuerySchemeList();
  },
  methods: {
    formatChartTime: dateTime.formatDateTime,
    chargeDateType: function (event) {
      var fieldValue = event.target.value;
      if ("Day" == fieldValue) this.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD");else {
        if ("Weekly" == fieldValue) this.SelectDateRange = dateRangeUtils.getWeekDateRange();else {
          if ("Month" == fieldValue) this.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM");else {
            var getCurrentTimezoneMomentValue = dateRangeUtils.getCurrentTimezoneMoment();
            this.SelectDateRange = [getCurrentTimezoneMomentValue.clone().subtract(1, "day"), getCurrentTimezoneMomentValue];
          }
        }
      }
    },
    handleSearch: function (valueC) {
      var componentInstance2 = this;
      this.valueData = valueC;
      valueC ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (item) {
        item.name.indexOf(valueC) >= 0 && componentInstance2.frontDataZ.push(item);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (eventInfo) {
      var targetValue = eventInfo.target,
        computedValue2 = targetValue.scrollHeight - targetValue.scrollTop,
        clientHeightValue = targetValue.clientHeight;
      if (computedValue2 === 0 && clientHeightValue === 0) this.scrollPage = 1;else {
        if (computedValue2 < clientHeightValue + 5) {
          this.scrollPage = this.scrollPage + 1;
          var scrollPageValue = this.scrollPage,
            computedValue3 = this.treePageSize * (scrollPageValue || 1),
            itemList = [],
            textValue = "";
          textValue = this.dataZ.length > computedValue3 ? computedValue3 : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function (item2, itemIndex) {
            itemIndex < textValue && itemList.push(item2);
          }) : this.dataZ.forEach(function (item3, itemIndex2) {
            itemIndex2 < textValue && itemList.push(item3);
          });
          this.frontDataZ = itemList;
        }
      }
    },
    handleExport: function () {
      var componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance3.isLoadExecl = true, componentInstance3.loadExecl = componentInstance3.$message.loading(componentInstance3.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstance3.dataSource, componentInstance3.json_fields, componentInstance3.exportName.replace(".xls", ""));
            case 5:
              return prevValue.prev = 5, componentInstance3.$message.destroy(componentInstance3.loadExecl), componentInstance3.isLoadExecl = false, prevValue.finish(5);
            case 9:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[2,, 5, 9]]);
      }))();
    },
    filterOption: function (toLowerCaseValue, componentOptionsValue) {
      return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
    },
    parseSchemeList: function (valueD) {
      if (Array.isArray(valueD)) return valueD;
      if ("string" != typeof valueD || "" === valueD) return [];
      try {
        var parsedData = JSON.parse(valueD);
        return Array.isArray(parsedData) ? parsedData : [];
      } catch (localValue) {
        return [];
      }
    },
    getQuerySchemeList: function () {
      var componentInstance4 = this;
      dataHistoryApi.getReportQuerySchemeList({
        reportType: "alarm_history"
      }).then(function (response) {
        response.data.code === 0 && (componentInstance4.querySchemes = response.data.list || []);
      });
    },
    getSelectedQueryScheme: function () {
      var componentInstance5 = this;
      return this.querySchemes.find(function (item4) {
        return item4.uuid === componentInstance5.selectedQuerySchemeUuid;
      });
    },
    applyQueryScheme: function (valueE) {
      this.selectedQuerySchemeUuid = valueE;
      this.handleQuerySchemeChange(valueE);
    },
    handleQuerySchemeChange: function (valueF) {
      var componentInstance6 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue2;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              if (valueF) {
                prevValue2.next = 2;
                break;
              }
              return prevValue2.abrupt("return");
            case 2:
              if (localValue2 = componentInstance6.getSelectedQueryScheme()) {
                prevValue2.next = 5;
                break;
              }
              return prevValue2.abrupt("return");
            case 5:
              return componentInstance6.SelectDevice = componentInstance6.parseSchemeList(localValue2.deviceList), componentInstance6.SelectDateType = localValue2.dateType || componentInstance6.SelectDateType, prevValue2.next = 9, componentInstance6.GetDeviceModelDataList(true);
            case 9:
              componentInstance6.SelectAlarmData = componentInstance6.parseSchemeList(localValue2.dataList);
            case 10:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2);
      }))();
    },
    cleanSelectedAlarmData: function () {
      if (Array.isArray(this.SelectAlarmData) && this.SelectAlarmData.length !== 0) {
        var valueSet = new Set(this.dataZ.map(function (item5) {
          return item5.uuid;
        }));
        this.SelectAlarmData = this.SelectAlarmData.filter(function (item6) {
          return valueSet.has(item6);
        });
      }
    },
    openSaveQuerySchemeModal: function (valueG) {
      if (this.SelectAlarmData && this.SelectAlarmData.length !== 0) {
        var selectedValue = valueG ? null : this.getSelectedQueryScheme();
        this.querySchemeSaveAs = valueG;
        this.querySchemeName = selectedValue ? selectedValue.name : "";
        this.querySchemeModalVisible = true;
      } else this.$message.error(this.$t("status.msgPleaseSelectData"));
    },
    saveQueryScheme: function () {
      if (this.querySchemeName && "" !== this.querySchemeName.trim()) {
        var selectedValue2 = this.querySchemeSaveAs ? null : this.getSelectedQueryScheme(),
          entityRecord = {
            uuid: selectedValue2 ? selectedValue2.uuid : "",
            name: this.querySchemeName.trim(),
            reportType: "alarm_history",
            deviceList: this.SelectDevice,
            dataList: this.SelectAlarmData,
            dateType: this.SelectDateType
          },
          componentInstance7 = this;
        this.querySchemeSaving = true;
        dataHistoryApi.saveReportQueryScheme(entityRecord).then(function (response2) {
          response2.data.code === 0 ? (componentInstance7.$message.success(componentInstance7.$t("status.msgSaveSuccess")), componentInstance7.querySchemeModalVisible = false, componentInstance7.selectedQuerySchemeUuid = response2.data.data.uuid, componentInstance7.getQuerySchemeList()) : componentInstance7.$message.error(componentInstance7.$t("status.msgSaveFailed"));
        }).finally(function () {
          componentInstance7.querySchemeSaving = false;
        });
      } else this.$message.error(this.$t("status.msgPleaseInputSchemeName"));
    },
    deleteQueryScheme: function () {
      var getSelectedQuerySchemeValue = this.getSelectedQueryScheme();
      if (getSelectedQuerySchemeValue) {
        var componentInstance8 = this;
        this.$confirm({
          title: componentInstance8.$t("dataHistoryReport.confirmDeleteScheme"),
          onOk: function () {
            return dataHistoryApi.deleteReportQueryScheme({
              uuid: getSelectedQuerySchemeValue.uuid
            }).then(function (response3) {
              response3.data.code === 0 ? (componentInstance8.$message.success(componentInstance8.$t("dataModel.deleteSuccess")), componentInstance8.selectedQuerySchemeUuid = void 0, componentInstance8.getQuerySchemeList()) : componentInstance8.$message.error(componentInstance8.$t("status.msgDeleteFailed"));
            });
          }
        });
      }
    },
    SelectTreeDevice: function (valueH, valueJ, valueK) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function (valueL) {
      var componentInstance9 = this;
      this.AlarmDataTree = [];
      componentInstance9.dataZ = [];
      componentInstance9.frontDataZ = [];
      var selectDeviceRecord = {
        SelectDevice: this.SelectDevice,
        getType: 1
      };
      return monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response4) {
        if (response4.data.code == 0) {
          for (var numericValue = 0; numericValue < response4.data.list.length; numericValue++) if (void 0 !== response4.data.list[numericValue].DataList && null != response4.data.list[numericValue].DataList) {
            for (var numericValue2 = 0; numericValue2 < response4.data.list[numericValue].DataList.length; numericValue2++) {
              componentInstance9.dataZ.push(response4.data.list[numericValue].DataList[numericValue2]);
              componentInstance9.AlarmDataTree.push(response4.data.list[numericValue].DataList[numericValue2]);
            }
          }
          componentInstance9.frontDataZ = componentInstance9.dataZ.slice(0, 100);
          valueL || componentInstance9.cleanSelectedAlarmData();
        }
      });
    },
    onDateChange: function (valueM, valueN) {
      this.SelectDateRange = valueN;
    },
    onCustomDateChange: function (valueP) {
      this.DiyDateValue = Array.isArray(valueP) ? valueP : [];
      this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue);
    },
    onWeeklyDateChange: function (valueQ, valueR) {
      this.SelectDateRange = valueQ ? dateRangeUtils.getWeekDateRange(valueQ) : [];
    },
    getMonitorTree: function () {
      var componentInstance10 = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (response5) {
        response5.data.code == 0 && (componentInstance10.deviceTreeData = response5.data.list);
      });
    },
    QueryAlarmList: function () {
      var componentInstance11 = this;
      componentInstance11.dataSource = [];
      var deviceListRecord = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData,
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue) : this.SelectDateRange
      };
      "" != deviceListRecord.dateRange && "" != deviceListRecord.dateRange[0] ? (this.messageShowLoad = true, dataHistoryApi.getAlarmHistoryList(deviceListRecord).then(function (response6) {
        response6.data.code == 0 && (componentInstance11.dataSource = response6.data.list);
        componentInstance11.messageShowLoad = false;
      })) : this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError"));
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-21c45e5a.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-b9c09c60 0.4s linear infinite;
  animation: nprogress-spinner-b9c09c60 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-b9c09c60 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-b9c09c60 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.textarea-wrapper {
  position: relative;
  display: block;
}
.textarea-wrapper .m-textarea {
  padding: 8px 12px;
  height: 100%;
}
.textarea-wrapper .m-count {
  color: #808080;
  background: #fff;
  position: absolute;
  font-size: 12px;
  bottom: 8px;
  right: 12px;
}
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
}
.disabled,
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner 0.4s linear infinite;
  animation: nprogress-spinner 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.plus-icon-enter-active {
  -webkit-transition: opacity 0.5s;
  transition: opacity 0.5s;
}
.plus-icon-enter {
  opacity: 0;
}
.plus-icon-leave-active {
  -webkit-transition: opacity 0.5s;
  transition: opacity 0.5s;
}
.plus-icon-leave-to {
  opacity: 0;
}
.plus-icon-enter-to {
  opacity: 1;
}
.code-box-actions {
  padding-top: 12px;
  text-align: center;
  opacity: 0.7;
  -webkit-transition: opacity 0.3s;
  transition: opacity 0.3s;
}
.code-box-meta .demo-description > h4,
.code-box-meta > h4 {
  position: absolute;
  top: -14px;
  padding: 1px 8px;
  margin-left: 16px;
  color: #777;
  border-radius: 2px 2px 0 0;
  background: #fff;
  font-size: 14px;
  width: auto;
}
.code-box {
  border: 1px solid #ebedf0;
  border-radius: 2px;
  display: inline-block;
  width: 100%;
  position: relative;
  margin: 0 0 16px;
  -webkit-transition: all 0.2s;
  transition: all 0.2s;
}
.search {
  margin-bottom: 54px;
}
.fold {
  width: calc(100% - 216px);
  display: inline-block;
}
.operator {
  margin-bottom: 18px;
}
@media screen and (max-width: 900px) {
  .fold {
    width: 100%;
  }
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-4a0d9eb2.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
}
.disabled,
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner 0.4s linear infinite;
  animation: nprogress-spinner 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.ant-select-dropdown-menu-item-group-title {
  height: 32px;
  padding: 0 12px;
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
  background-color: #f8f8f8;
  line-height: 32px;
}
.plus-icon-enter-active {
  -webkit-transition: opacity 0.5s;
  transition: opacity 0.5s;
}
.plus-icon-enter {
  opacity: 0;
}
.plus-icon-leave-active {
  -webkit-transition: opacity 0.5s;
  transition: opacity 0.5s;
}
.plus-icon-leave-to {
  opacity: 0;
}
.plus-icon-enter-to {
  opacity: 1;
}
.code-box-actions {
  padding-top: 12px;
  text-align: center;
  opacity: 0.7;
  -webkit-transition: opacity 0.3s;
  transition: opacity 0.3s;
}
.code-box-meta .demo-description > h4,
.code-box-meta > h4 {
  position: absolute;
  top: -14px;
  padding: 1px 8px;
  margin-left: 16px;
  color: #777;
  border-radius: 2px 2px 0 0;
  background: #fff;
  font-size: 14px;
  width: auto;
}
.code-box {
  border: 1px solid #ebedf0;
  border-radius: 2px;
  display: inline-block;
  width: 100%;
  position: relative;
  margin: 0 0 16px;
  -webkit-transition: all 0.2s;
  transition: all 0.2s;
}
.search {
  margin-bottom: 54px;
}
.fold {
  width: calc(100% - 216px);
  display: inline-block;
}
.operator {
  margin-bottom: 18px;
}
.data-query-scheme-bar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 4px;
  padding: 6px 8px;
  height: 36px;
  white-space: nowrap;
  background: #fff;
}
.data-query-scheme-label {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  color: rgba(0, 0, 0, 0.85);
  font-size: 13px;
}
.data-query-scheme-action,
.data-query-scheme-more {
  width: 24px;
  height: 24px;
  min-width: 24px;
  padding: 0;
  line-height: 22px;
  vertical-align: top;
}
.data-query-scheme-action ::v-deep .anticon,
.data-query-scheme-more ::v-deep .anticon {
  line-height: 1;
}
.data-query-scheme-list {
  max-height: 96px;
  overflow-y: auto;
  padding: 2px 0;
}
.data-query-scheme-empty,
.data-query-scheme-option {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 12px;
  color: rgba(0, 0, 0, 0.65);
  cursor: pointer;
}
.data-query-scheme-option.active,
.data-query-scheme-option:hover {
  background: #e6fffb;
  color: #13c2c2;
}
.data-query-scheme-option span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.data-query-scheme-empty {
  color: rgba(0, 0, 0, 0.35);
  cursor: default;
}
.data-query-scheme-divider {
  margin: 0;
}
@media screen and (max-width: 900px) {
  .fold {
    width: 100%;
  }
  .data-query-scheme-bar {
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
</style>
