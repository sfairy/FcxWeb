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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as monitorApi from "@/api/services/MonitorApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import moment from "moment";
import * as dateTime from "@/utils/modules/DateTime";
import * as dateRangeUtils from "@/utils/modules/DateRangeUtils";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
const computedValue: any = moment;
export default defineLooseComponent({
  name: "AlarmHistory",
  components: {
    VNodes: {
      functional: true,
      render: function(this: any, itemValue?: any, propsValue?: any) {
        return propsValue.props.vnodes;
      }
    }
  },
  data: function(this: any) {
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
          callback: function(this: any, currentValue?: any) {
            return componentInstance.$t(currentValue);
          }
        },
        "设备": "DeviceName",
        "告警时间": {
          field: "HappenTime",
          callback: function(this: any, entryValue?: any) {
            return dateFormat.formatDateTimeValue(entryValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "告警信息": {
          field: "AlarmMessage",
          callback: function(this: any, dataValue?: any) {
            return componentInstance.$t(dataValue);
          }
        },
        "清除时间": {
          field: "ClearTime",
          callback: function(this: any, optionValue?: any) {
            return dateFormat.formatDateTimeValue(optionValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "告警等级": {
          field: "alarmLevel",
          callback: function(this: any, inputValue?: any) {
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
          callback: function(this: any, resultValue?: any) {
            return componentInstance.$t(resultValue);
          }
        },
        DeviceName: "DeviceName",
        AlarmMessage: {
          field: "AlarmMessage",
          callback: function(this: any, cellValue?: any) {
            return componentInstance.$t(cellValue);
          }
        },
        HappenTime: {
          field: "HappenTime",
          callback: function(this: any, rowValue?: any) {
            return dateFormat.formatDateTimeValue(rowValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        ClearTime: {
          field: "ClearTime",
          callback: function(this: any, payloadValue?: any) {
            return dateFormat.formatDateTimeValue(payloadValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        AlarmLevel: {
          field: "alarmLevel",
          callback: function(this: any, fieldValueSecondary?: any) {
            switch (fieldValueSecondary) {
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
  mounted: function(this: any) {
    "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en;
    this.exportName = this.$t("reporting.AlarmHistory.exportName") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
  },
  activated: function(this: any) {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function(this: any, fieldValueTertiary?: any) {
      return dateFormat.formatDateTimeValue(fieldValueTertiary, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function(this: any) {
    this.getMonitorTree();
    this.GetDeviceModelDataList();
    this.getQuerySchemeList();
  },
  methods: {
    formatChartTime: dateTime.formatDateTime,
    chargeDateType: function(this: any, event?: any) {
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
    handleSearch: function(this: any, fieldValueQuaternary?: any) {
      var componentInstanceSecondary = this;
      this.valueData = fieldValueQuaternary;
      fieldValueQuaternary ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function(this: any, entryItem?: any) {
        entryItem.name.indexOf(fieldValueQuaternary) >= 0 && componentInstanceSecondary.frontDataZ.push(entryItem);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function(this: any, eventInfo?: any) {
      var targetValue = eventInfo.target,
        computedValueSecondary = targetValue.scrollHeight - targetValue.scrollTop,
        clientHeightValue = targetValue.clientHeight;
      if (computedValueSecondary === 0 && clientHeightValue === 0) this.scrollPage = 1;else {
        if (computedValueSecondary < clientHeightValue + 5) {
          this.scrollPage = this.scrollPage + 1;
          var scrollPageValue = this.scrollPage,
            computedValueTertiary = this.treePageSize * (scrollPageValue || 1),
            itemList: any[] = [],
            textValue = "";
          textValue = this.dataZ.length > computedValueTertiary ? computedValueTertiary : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function(this: any, entryItemSecondary?: any, itemIndex?: any) {
            itemIndex < textValue && itemList.push(entryItemSecondary);
          }) : this.dataZ.forEach(function(this: any, entryItemTertiary?: any, itemIndexSecondary?: any) {
            itemIndexSecondary < textValue && itemList.push(entryItemTertiary);
          });
          this.frontDataZ = itemList;
        }
      }
    },
    handleExport: function(this: any) {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstanceTertiary.isLoadExecl = true, componentInstanceTertiary.loadExecl = componentInstanceTertiary.$message.loading(componentInstanceTertiary.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstanceTertiary.dataSource, componentInstanceTertiary.json_fields, componentInstanceTertiary.exportName.replace(".xls", ""));
            case 5:
              return prevValue.prev = 5, componentInstanceTertiary.$message.destroy(componentInstanceTertiary.loadExecl), componentInstanceTertiary.isLoadExecl = false, prevValue.finish(5);
            case 9:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[2,, 5, 9]]);
      }))();
    },
    filterOption: function(this: any, toLowerCaseValue?: any, componentOptionsValue?: any) {
      return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
    },
    parseSchemeList: function(this: any, fieldValueQuinary?: any) {
      if (Array.isArray(fieldValueQuinary)) return fieldValueQuinary;
      if ("string" != typeof fieldValueQuinary || "" === fieldValueQuinary) return [];
      try {
        var parsedData = JSON.parse(fieldValueQuinary);
        return Array.isArray(parsedData) ? parsedData : [];
      } catch (localValue: any) {
        return [];
      }
    },
    getQuerySchemeList: function(this: any) {
      var componentInstanceQuaternary = this;
      dataHistoryApi.getReportQuerySchemeList({
        reportType: "alarm_history"
      }).then(function(this: any, response?: any) {
        response.data.code === 0 && (componentInstanceQuaternary.querySchemes = response.data.list || []);
      });
    },
    getSelectedQueryScheme: function(this: any) {
      var componentInstanceQuinary = this;
      return this.querySchemes.find(function(this: any, entryItemQuaternary?: any) {
        return entryItemQuaternary.uuid === componentInstanceQuinary.selectedQuerySchemeUuid;
      });
    },
    applyQueryScheme: function(this: any, fieldValueSenary?: any) {
      this.selectedQuerySchemeUuid = fieldValueSenary;
      this.handleQuerySchemeChange(fieldValueSenary);
    },
    handleQuerySchemeChange: function(this: any, fieldValueSeptenary?: any) {
      var componentInstanceSenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValueSecondary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              if (fieldValueSeptenary) {
                iteratorState.next = 2;
                break;
              }
              return iteratorState.abrupt("return");
            case 2:
              if (currentValueSecondary = componentInstanceSenary.getSelectedQueryScheme()) {
                iteratorState.next = 5;
                break;
              }
              return iteratorState.abrupt("return");
            case 5:
              return componentInstanceSenary.SelectDevice = componentInstanceSenary.parseSchemeList(currentValueSecondary.deviceList), componentInstanceSenary.SelectDateType = currentValueSecondary.dateType || componentInstanceSenary.SelectDateType, iteratorState.next = 9, componentInstanceSenary.GetDeviceModelDataList(true);
            case 9:
              componentInstanceSenary.SelectAlarmData = componentInstanceSenary.parseSchemeList(currentValueSecondary.dataList);
            case 10:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary);
      }))();
    },
    cleanSelectedAlarmData: function(this: any) {
      if (Array.isArray(this.SelectAlarmData) && this.SelectAlarmData.length !== 0) {
        var valueSet = new Set(this.dataZ.map(function(this: any, entryItemQuinary?: any) {
          return entryItemQuinary.uuid;
        }));
        this.SelectAlarmData = this.SelectAlarmData.filter(function(this: any, entryItemSenary?: any) {
          return valueSet.has(entryItemSenary);
        });
      }
    },
    openSaveQuerySchemeModal: function(this: any, fieldValueOctonary?: any) {
      if (this.SelectAlarmData && this.SelectAlarmData.length !== 0) {
        var selectedValue = fieldValueOctonary ? null : this.getSelectedQueryScheme();
        this.querySchemeSaveAs = fieldValueOctonary;
        this.querySchemeName = selectedValue ? selectedValue.name : "";
        this.querySchemeModalVisible = true;
      } else this.$message.error(this.$t("status.msgPleaseSelectData"));
    },
    saveQueryScheme: function(this: any) {
      if (this.querySchemeName && "" !== this.querySchemeName.trim()) {
        var selectedValueSecondary = this.querySchemeSaveAs ? null : this.getSelectedQueryScheme(),
          entityRecord: Record<string, any> = {
            uuid: selectedValueSecondary ? selectedValueSecondary.uuid : "",
            name: this.querySchemeName.trim(),
            reportType: "alarm_history",
            deviceList: this.SelectDevice,
            dataList: this.SelectAlarmData,
            dateType: this.SelectDateType
          },
          componentInstanceSeptenary = this;
        this.querySchemeSaving = true;
        dataHistoryApi.saveReportQueryScheme(entityRecord).then(function(this: any, responseSecondary?: any) {
          responseSecondary.data.code === 0 ? (componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("status.msgSaveSuccess")), componentInstanceSeptenary.querySchemeModalVisible = false, componentInstanceSeptenary.selectedQuerySchemeUuid = responseSecondary.data.data.uuid, componentInstanceSeptenary.getQuerySchemeList()) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("status.msgSaveFailed"));
        }).finally(function(this: any) {
          componentInstanceSeptenary.querySchemeSaving = false;
        });
      } else this.$message.error(this.$t("status.msgPleaseInputSchemeName"));
    },
    deleteQueryScheme: function(this: any) {
      var getSelectedQuerySchemeValue = this.getSelectedQueryScheme();
      if (getSelectedQuerySchemeValue) {
        var componentInstanceOctonary = this;
        this.$confirm({
          title: componentInstanceOctonary.$t("dataHistoryReport.confirmDeleteScheme"),
          onOk: function(this: any) {
            return dataHistoryApi.deleteReportQueryScheme({
              uuid: getSelectedQuerySchemeValue.uuid
            }).then(function(this: any, responseTertiary?: any) {
              responseTertiary.data.code === 0 ? (componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("dataModel.deleteSuccess")), componentInstanceOctonary.selectedQuerySchemeUuid = void 0, componentInstanceOctonary.getQuerySchemeList()) : componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("status.msgDeleteFailed"));
            });
          }
        });
      }
    },
    SelectTreeDevice: function(this: any, fieldValueNonary?: any, fieldValueDenary?: any, fieldValueAuxiliary?: any) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function(this: any, fieldValueAlternate?: any) {
      var componentInstanceNonary = this;
      this.AlarmDataTree = [];
      componentInstanceNonary.dataZ = [];
      componentInstanceNonary.frontDataZ = [];
      var selectDeviceRecord: Record<string, any> = {
        SelectDevice: this.SelectDevice,
        getType: 1
      };
      return monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function(this: any, responseQuaternary?: any) {
        if (responseQuaternary.data.code == 0) {
          for (var numericValue = 0; numericValue < responseQuaternary.data.list.length; numericValue++) if (void 0 !== responseQuaternary.data.list[numericValue].DataList && null != responseQuaternary.data.list[numericValue].DataList) {
            for (var numericValueSecondary = 0; numericValueSecondary < responseQuaternary.data.list[numericValue].DataList.length; numericValueSecondary++) {
              componentInstanceNonary.dataZ.push(responseQuaternary.data.list[numericValue].DataList[numericValueSecondary]);
              componentInstanceNonary.AlarmDataTree.push(responseQuaternary.data.list[numericValue].DataList[numericValueSecondary]);
            }
          }
          componentInstanceNonary.frontDataZ = componentInstanceNonary.dataZ.slice(0, 100);
          fieldValueAlternate || componentInstanceNonary.cleanSelectedAlarmData();
        }
      });
    },
    onDateChange: function(this: any, fieldValueBackup?: any, fieldValueCached?: any) {
      this.SelectDateRange = fieldValueCached;
    },
    onCustomDateChange: function(this: any, fieldValueCandidate?: any) {
      this.DiyDateValue = Array.isArray(fieldValueCandidate) ? fieldValueCandidate : [];
      this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue);
    },
    onWeeklyDateChange: function(this: any, fieldValueCaptured?: any, fieldValueCombined?: any) {
      this.SelectDateRange = fieldValueCaptured ? dateRangeUtils.getWeekDateRange(fieldValueCaptured) : [];
    },
    getMonitorTree: function(this: any) {
      var componentInstanceDenary = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function(this: any, responseQuinary?: any) {
        responseQuinary.data.code == 0 && (componentInstanceDenary.deviceTreeData = responseQuinary.data.list);
      });
    },
    QueryAlarmList: function(this: any) {
      var componentInstanceAuxiliary = this;
      componentInstanceAuxiliary.dataSource = [];
      var deviceListRecord: Record<string, any> = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData,
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue) : this.SelectDateRange
      };
      "" != deviceListRecord.dateRange && "" != deviceListRecord.dateRange[0] ? (this.messageShowLoad = true, dataHistoryApi.getAlarmHistoryList(deviceListRecord).then(function(this: any, responseSenary?: any) {
        responseSenary.data.code == 0 && (componentInstanceAuxiliary.dataSource = responseSenary.data.list);
        componentInstanceAuxiliary.messageShowLoad = false;
      })) : this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError"));
    }
  }
});
</script>
<style src="@/styles/views/ops/AlarmHistory.css"></style>

