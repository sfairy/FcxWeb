<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col md="8" sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select show-search="" tree-node-filter-prop="title" tree-checkable="" maxTagCount="1" maxTagTextLength="12" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice" style="width: 100%" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col md="8" sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" v-model="SelectAlarmData" style="width: 100%" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
                <template #dropdownRender="slotScope">
                  <div>
                    <div class="data-query-scheme-bar" @mousedown="(mousedownEvent) => { mousedownEvent.stopPropagation(); }" @click="(clickEvent) => { clickEvent.stopPropagation(); }">
                      <span class="data-query-scheme-label">
                        {{ $t("dataHistoryReport.queryScheme") }}</span>
                        <a-button size="small" type="default" icon="save" class="data-query-scheme-action" @click="(clickEvent2) => (clickEvent2.stopPropagation(),openSaveQuerySchemeModal(false))">
                        </a-button>
                        <a-dropdown>
                          <a-button size="small" type="default" icon="more" class="data-query-scheme-more" @click="(clickEvent3) => { clickEvent3.stopPropagation(); }">
                          </a-button>
                          <a-menu slot="overlay">
                            <a-menu-item @click="(clickEvent4) => (openSaveQuerySchemeModal(true))">
                              {{ $t("dataHistoryReport.saveAs") }}</a-menu-item>
                              <a-menu-item :disabled="!selectedQuerySchemeUuid" @click="deleteQueryScheme">
                                {{ $t("dataHistoryReport.deleteScheme") }}</a-menu-item>
                              </a-menu>
                            </a-dropdown>
                          </div>
                          <template v-if="querySchemes.length>0">
                            <div class="data-query-scheme-list" @mousedown="(mousedownEvent2) => { mousedownEvent2.stopPropagation(); }" @click="(clickEvent5) => { clickEvent5.stopPropagation(); }">
                            </div>
                          </template>
                          <template v-else>
                            <div class="data-query-scheme-empty" @mousedown="(mousedownEvent3) => { mousedownEvent3.preventDefault(),mousedownEvent3.stopPropagation(); }">
                              {{ $t("dataHistoryReport.noQueryScheme") }}</div>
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
                  <a-col md="8" sm="24">
                    <a-form-item :label="$t('reporting.AlarmHistory.DateType')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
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
                            <a-form-item :label="$t('reporting.AlarmHistory.SelectDate')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                              <template v-if="'Day'==SelectDateType">
                                <a-date-picker :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" style="width: 100%" @change="onDateChange">
                                </a-date-picker>
                              </template>
                              <template v-else>
                              </template>
                              <template v-if="'Month'==SelectDateType">
                                <a-month-picker :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" style="width: 100%" @change="onDateChange">
                                </a-month-picker>
                              </template>
                              <template v-else>
                              </template>
                              <template v-if="'Weekly'==SelectDateType">
                                <a-week-picker :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" style="width: 100%" @change="onWeeklyDateChange">
                                </a-week-picker>
                              </template>
                              <template v-else>
                              </template>
                              <template v-if="'Diy'==SelectDateType">
                                <a-range-picker dropdownClassName="data-history-date-picker-dropdown" :showTime="{defaultValue:[moment('00:00:00','HH:mm:ss'),moment('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model="DiyDateValue" @change="onCustomDateChange">
                                </a-range-picker>
                              </template>
                              <template v-else>
                              </template>
                            </a-form-item>
                          </a-col>
                          <template v-if="'Diy'==SelectDateType">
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
                            <template v-for="(vforEvent, vforEvent2) in columns">
                              <template>
                                <span :key="vforEvent2">
                                  {{ $t(vforEvent.slotName) }}</span>
                                </template>
                              </template>
                              <template #RecordTime="slotScope">
                                <span>
                                  {{ " "+formatDate(slotScope)+" " }}</span>
                                </template>
                              </a-table>
                            </a-spin>
                            <a-modal :title="$t('dataHistoryReport.saveQueryScheme')" :confirmLoading="querySchemeSaving" v-model="querySchemeModalVisible" @ok="saveQueryScheme">
                              <a-input :placeholder="$t('dataHistoryReport.inputSchemeName')" v-model="querySchemeName">
                              </a-input>
                            </a-modal>
                          </a-card>
</template>

<script>import { interopDefault } from "@/utils/runtime.js";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import * as monitorApi from "@/api/services/monitorApi.js";
import * as dataHistoryApi from "@/api/services/dataHistoryApi.js";
import * as moment2 from "@/constants/modules/moment.js";
import * as dateTime from "@/utils/modules/dateTime.js";
import * as dateRangeUtils from "@/utils/modules/dateRangeUtils.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as excelExportUtils from "@/utils/modules/excelExportUtils.js";
import * as i18n from "@/constants/modules/i18n.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = interopDefault(moment2);
export default {
  name: "DataHistory",
  components: {
    VNodes: {
      functional: true,
      render: function (itemValue, propsValue) {
        return propsValue.props.vnodes;
      }
    }
  },
  data: function () {
    return {
      moment: computedValue.a,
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
          callback: function (currentValue) {
            return dateFormat.formatDateTimeValue(currentValue, "yyyy-MM-dd hh:mm:ss");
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
    "CN" == this.$i18n.locale ? (this.json_fields_cn = objectSpread(objectSpread(objectSpread(objectSpread(objectSpread({}, this.$t("status.exportDataName"), "DataName"), this.$t("status.exportDevice"), "DeviceName"), this.$t("status.exportDataValue"), "DataValue"), this.$t("status.exportDataUnit"), "DataUnit"), this.$t("status.exportRecordTime"), {
      field: "RecordTime",
      callback: function (entryValue) {
        return dateFormat.formatDateTimeValue(entryValue, "yyyy-MM-dd hh:mm:ss");
      }
    }), this.json_fields = this.json_fields_cn) : this.json_fields = this.json_fields_en;
    this.exportName = this.$t("reporting.DataHistory.exportName") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
  },
  activated: function () {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function (dataValue) {
      return dateFormat.formatDateTimeValue(dataValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {
    this.getMonitorTree();
    this.getQuerySchemeList();
  },
  methods: {
    formatChartTime: dateTime.formatDateTime,
    chargeDateType: function (event) {
      var fieldValue = event.target.value;
      "Day" == fieldValue ? this.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD") : "Weekly" == fieldValue ? this.SelectDateRange = dateRangeUtils.getWeekDateRange() : "Month" == fieldValue ? this.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM") : (this.DiyDateValue = dateRangeUtils.getDayDateRange(), this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue));
    },
    SelectTreeDevice: function (optionValue, inputValue, resultValue) {
      this.GetDeviceModelDataList();
    },
    handleSearch: function (cellValue) {
      var componentInstance = this;
      this.valueData = cellValue;
      cellValue ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (item) {
        item.name.indexOf(cellValue) >= 0 && componentInstance.frontDataZ.push(item);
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
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance2.isLoadExecl = true, componentInstance2.loadExecl = componentInstance2.$message.loading(componentInstance2.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstance2.dataSource, componentInstance2.json_fields, componentInstance2.exportName.replace(".xls", ""));
            case 5:
              return prevValue.prev = 5, componentInstance2.$message.destroy(componentInstance2.loadExecl), componentInstance2.isLoadExecl = false, prevValue.finish(5);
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
    parseSchemeList: function (rowValue) {
      if (Array.isArray(rowValue)) return rowValue;
      if ("string" != typeof rowValue || "" === rowValue) return [];
      try {
        var parsedData = JSON.parse(rowValue);
        return Array.isArray(parsedData) ? parsedData : [];
      } catch (localValue) {
        return [];
      }
    },
    getQuerySchemeList: function () {
      var componentInstance3 = this;
      dataHistoryApi.getReportQuerySchemeList({
        reportType: "data_history"
      }).then(function (response) {
        response.data.code === 0 && (componentInstance3.querySchemes = response.data.list || []);
      });
    },
    getSelectedQueryScheme: function () {
      var componentInstance4 = this;
      return this.querySchemes.find(function (item4) {
        return item4.uuid === componentInstance4.selectedQuerySchemeUuid;
      });
    },
    applyQueryScheme: function (payloadValue) {
      this.selectedQuerySchemeUuid = payloadValue;
      this.handleQuerySchemeChange(payloadValue);
    },
    handleQuerySchemeChange: function (valueA) {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue2;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              if (valueA) {
                prevValue2.next = 2;
                break;
              }
              return prevValue2.abrupt("return");
            case 2:
              if (localValue2 = componentInstance5.getSelectedQueryScheme()) {
                prevValue2.next = 5;
                break;
              }
              return prevValue2.abrupt("return");
            case 5:
              return componentInstance5.SelectDevice = componentInstance5.parseSchemeList(localValue2.deviceList), componentInstance5.SelectDateType = localValue2.dateType || componentInstance5.SelectDateType, prevValue2.next = 9, componentInstance5.GetDeviceModelDataList(true);
            case 9:
              componentInstance5.SelectAlarmData = componentInstance5.parseSchemeList(localValue2.dataList);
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
    openSaveQuerySchemeModal: function (valueB) {
      if (this.SelectAlarmData && this.SelectAlarmData.length !== 0) {
        var selectedValue = valueB ? null : this.getSelectedQueryScheme();
        this.querySchemeSaveAs = valueB;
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
            reportType: "data_history",
            deviceList: this.SelectDevice,
            dataList: this.SelectAlarmData,
            dateType: this.SelectDateType
          },
          componentInstance6 = this;
        this.querySchemeSaving = true;
        dataHistoryApi.saveReportQueryScheme(entityRecord).then(function (response2) {
          response2.data.code === 0 ? (componentInstance6.$message.success(componentInstance6.$t("status.msgSaveSuccess")), componentInstance6.querySchemeModalVisible = false, componentInstance6.selectedQuerySchemeUuid = response2.data.data.uuid, componentInstance6.getQuerySchemeList()) : componentInstance6.$message.error(componentInstance6.$t("status.msgSaveFailed"));
        }).finally(function () {
          componentInstance6.querySchemeSaving = false;
        });
      } else this.$message.error(this.$t("status.msgPleaseInputSchemeName"));
    },
    deleteQueryScheme: function () {
      var getSelectedQuerySchemeValue = this.getSelectedQueryScheme();
      if (getSelectedQuerySchemeValue) {
        var componentInstance7 = this;
        this.$confirm({
          title: componentInstance7.$t("dataHistoryReport.confirmDeleteScheme"),
          onOk: function () {
            return dataHistoryApi.deleteReportQueryScheme({
              uuid: getSelectedQuerySchemeValue.uuid
            }).then(function (response3) {
              response3.data.code === 0 ? (componentInstance7.$message.success(componentInstance7.$t("dataModel.deleteSuccess")), componentInstance7.selectedQuerySchemeUuid = void 0, componentInstance7.getQuerySchemeList()) : componentInstance7.$message.error(componentInstance7.$t("status.msgDeleteFailed"));
            });
          }
        });
      }
    },
    GetDeviceModelDataList: function (valueC) {
      var componentInstance8 = this;
      this.AlarmDataTree = [];
      componentInstance8.dataZ = [];
      componentInstance8.frontDataZ = [];
      var selectDeviceRecord = {
        SelectDevice: this.SelectDevice,
        getType: 2
      };
      return monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response4) {
        if (response4.data.code == 0) {
          for (var numericValue = 0; numericValue < response4.data.list.length; numericValue++) if (void 0 !== response4.data.list[numericValue].DataList && null != response4.data.list[numericValue].DataList) {
            for (var numericValue2 = 0; numericValue2 < response4.data.list[numericValue].DataList.length; numericValue2++) {
              componentInstance8.dataZ.push(response4.data.list[numericValue].DataList[numericValue2]);
              componentInstance8.AlarmDataTree.push(response4.data.list[numericValue].DataList[numericValue2]);
            }
          }
          componentInstance8.frontDataZ = componentInstance8.dataZ.slice(0, 100);
          valueC || componentInstance8.cleanSelectedAlarmData();
        }
      });
    },
    onDateChange: function (valueD, valueE) {
      this.SelectDateRange = valueE;
    },
    onCustomDateChange: function (valueF) {
      this.DiyDateValue = Array.isArray(valueF) ? valueF : [];
      this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue);
    },
    onWeeklyDateChange: function (valueG, valueH) {
      this.SelectDateRange = valueG ? dateRangeUtils.getWeekDateRange(valueG) : [];
    },
    getMonitorTree: function () {
      var componentInstance9 = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (response5) {
        response5.data.code == 0 && (componentInstance9.deviceTreeData = response5.data.list);
      });
    },
    QueryHistoryDataList: function () {
      var componentInstance10 = this;
      componentInstance10.dataSource = [];
      var deviceListRecord = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData,
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue) : this.SelectDateRange
      };
      "" != deviceListRecord.dateRange && "" != deviceListRecord.dateRange[0] ? (this.messageShowLoad = true, dataHistoryApi.getDataHistoryList(deviceListRecord).then(function (response6) {
        response6.data.code == 0 && (componentInstance10.dataSource = response6.data.list);
        componentInstance10.messageShowLoad = false;
      })) : this.$message.error(this.$t("reporting.DataHistory.SelectDateError"));
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-46e92a8e.css"></style>
