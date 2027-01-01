<template>
<a-card>
  <div class="hist-query-form">
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select style="width: 100%" show-search="" tree-node-filter-prop="title" :getPopupContainer="getPopupContainer" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select style="width: 100%" :getPopupContainer="getPopupContainer" allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" v-model="SelectAlarmData" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
                <template v-for="(item, index) in frontDataZ">
                  <a-select-option :value="item.uuid" :key="index">
                    {{ $t(item.name) }}</a-select-option>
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
                          <a-date-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getCalendarContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" @change="onDateChange">
                          </a-date-picker>
                        </template>
                        <template v-if="'Month'==SelectDateType">
                          <a-month-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getCalendarContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" @change="onDateChange">
                          </a-month-picker>
                        </template>
                        <template v-if="'Weekly'==SelectDateType">
                          <a-week-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getCalendarContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" @change="onWeeklyDateChange">
                          </a-week-picker>
                        </template>
                        <template v-if="'Diy'==SelectDateType">
                          <a-range-picker dropdownClassName="data-history-date-picker-dropdown" :getCalendarContainer="getPopupContainer" :showTime="{defaultValue:[moment('00:00:00','HH:mm:ss'),moment('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model="DiyDateValue" @change="onCustomDateChange">
                          </a-range-picker>
                        </template>
                      </a-form-item>
                    </a-col>
                    <a-col style="margin-left: 10px" :md="getWindowColMd" :sm="24">
                      <a-form-item :label="$t('reporting.AlarmHistory.TimeWindows')" :labelCol="{span:6}" :wrapperCol="{span:10,offset:1}">
                        <a-input v-model="dataWindows">
                        </a-input>
                      </a-form-item>
                    </a-col>
                    <template v-if="'Diy'==SelectDateType">
                      <a-col :md="3" :sm="24">
                        <span style="float: right; margin-top: 3px">
                          <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">
                            {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                          </span>
                        </a-col>
                      </template>
                      <template v-else>
                        <a-col :md="2" :sm="24">
                          <span style="float: right; margin-top: 3px">
                            <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">
                              {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                            </span>
                          </a-col>
                        </template>
                        <a-col :md="2" :sm="24">
                          <span style="float: left; margin-top: 3px">
                            <a-button style="margin-left: 5px" :disabled="isLoadExecl||!dataSource.length" type="default" @click="handleExport">
                              {{ $t('reporting.AlarmHistory.Export') }}</a-button>
                            </span>
                          </a-col>
                        </a-row>
                      </div>
                    </a-form>
                  </div>
                  <a-spin style="padding: 1px" :spinning="messageShowLoad" :tip="$t('diyReport.QueryLoading')">
                    <template v-if="dataSource.length||messageShowLoad">
                      <a-table :pagination="tablePagination" :columns="columns" :data-source="dataSource" :rowKey="function(value){return value.key;}" :scroll="tableScroll" bo="">
                        <template v-for="(item, index) in columns">
                          <template :slot="item.slotName">
                            <span :key="index">
                              {{ $t(item.slotName) }}</span>
                            </template>
                          </template>
                          <template #MainTime="slotScope">
                            <span>
                              {{ slotScope | formatDate }}</span>
                            </template>
                          </a-table>
                        </template>
                        <template v-else>
                          <div style="text-align: center; padding: 40px; color: #999">
                            {{ $t('reporting.AlarmHistory.NoData') }}</div>
                          </template>
                        </a-spin>
                      </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as monitorApi from "@/api/services/MonitorApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import moment from "moment";
import * as dateTime from "@/utils/modules/DateTime";
import * as dateRangeUtils from "@/utils/modules/DateRangeUtils";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import * as popupContainerModule from "@/mixins/PopupContainer";
const computedValue: any = moment;
export default defineLooseComponent({
  mixins: [popupContainerModule.popupContainerMixin],
  name: "DataHistoryQueryReport",
  components: {},
  props: {
    tablePagination: {
      type: Object,
      default: function(this: any) {
        return {
          pageSize: 15,
          showSizeChanger: true,
          showTotal: function(this: any, itemValue?: any) {
            return "".concat(itemValue);
          }
        };
      },
      required: true
    },
    fitHeight: {
      type: Number,
      default: 0
    }
  },
  computed: {
    tableScroll: function(this: any) {
      var selectedValue = this.fitHeight > 0 ? this.fitScrollY : 0;
      return extendsHelper(extendsHelper({
        x: "max-content"
      }, selectedValue > 0 ? {
        y: selectedValue
      } : {}), {}, {
        scrollToFirstRowOnChange: true
      });
    },
    getWindowColMd: function(this: any) {
      return "Diy" === this.SelectDateType ? 10 : 8;
    },
    getWindowInputWidth: function(this: any) {
      return window.innerWidth < 992 ? "100%" : "Diy" === this.SelectDateType ? "180px" : "100%";
    }
  },
  data: function(this: any) {
    return {
      moment: computedValue.a,
      dataWindows: 30,
      pagination: {
        pageSize: 15,
        showSizeChanger: true,
        showTotal: null
      },
      dataZ: [],
      valueData: "",
      treePageSize: 100,
      scrollPage: 1,
      frontDataZ: [],
      fitScrollY: 0,
      loadExecl: null,
      isLoadExecl: false,
      exportName: "",
      json_fields_cn: {
        "记录时间": {
          field: "MainTime",
          callback: function(this: any, currentValue?: any) {
            return dateFormat.formatDateTimeValue(currentValue, "yyyy-MM-dd hh:mm:ss");
          }
        }
      },
      json_fields_en: {
        "Record Time": {
          field: "MainTime",
          callback: function(this: any, entryValue?: any) {
            return dateFormat.formatDateTimeValue(entryValue, "yyyy-MM-dd hh:mm:ss");
          }
        }
      },
      json_fields: {},
      json_meta: [[{
        key: "charset",
        value: "utf-8"
      }]],
      SelectDateType: "Day",
      SelectDevice: [],
      SelectDateRange: dateTime.formatDateTime(Date.now(), "YYYY-MM-DD"),
      DiyDateValue: dateRangeUtils.getDayDateRange(),
      SelectAlarmData: [],
      deviceTreeData: [],
      AlarmDataTree: [],
      form: this.$form.createForm(this),
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      baseColumns: [{
        width: "180px",
        slotName: "reporting.DataHistory.RecordTime",
        scopedSlots: {
          customRender: "MainTime",
          title: "reporting.DataHistory.RecordTime"
        },
        dataIndex: "MainTime",
        fixed: "left",
        align: "center",
        customCell: function(this: any) {
          return {
            style: {
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }
          };
        }
      }],
      columns: [],
      dataSource: [],
      conditionExpress: "",
      selectedRows: [],
      rawApiData: [],
      cacheDeviceNames: [],
      cacheDataNames: []
    };
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function(this: any) {
    var componentInstance = this;
    this.pagination.showTotal = function(this: any, dataValue?: any) {
      return "".concat(componentInstance.$t("reporting.AlarmHistory.Total"), " ").concat(dataValue, " ").concat(componentInstance.$t("reporting.AlarmHistory.Records"));
    };
    this.json_fields = "CN" === this.$i18n.locale ? extendsHelper({}, this.json_fields_cn) : extendsHelper({}, this.json_fields_en);
    this.exportName = "".concat(this.$t("reporting.AlarmHistory.exportName"), "_").concat(dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
    this.fitHeight > 0 && (this.$nextTick(function(this: any) {
      return componentInstance.updateFitScrollY();
    }), "undefined" != typeof ResizeObserver && (this._fitResizeObserver = new ResizeObserver(function(this: any) {
      return componentInstance.updateFitScrollY();
    }), this.$el && this._fitResizeObserver.observe(this.$el)), window.addEventListener("resize", this.updateFitScrollY));
  },
  activated: function(this: any) {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function(this: any, optionValue?: any) {
      return dateFormat.formatDateTimeValue(optionValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function(this: any) {
    this.getMonitorTree();
    this.columns = toConsumableArray(this.baseColumns);
  },
  updated: function(this: any) {
    this.fitHeight > 0 && this.updateFitScrollY();
  },
  beforeDestroy: function(this: any) {
    this._fitResizeObserver && (this._fitResizeObserver.disconnect(), this._fitResizeObserver = null);
    window.removeEventListener("resize", this.updateFitScrollY);
  },
  watch: {
    fitHeight: function(this: any) {
      var componentInstanceSecondary = this;
      this.$nextTick(function(this: any) {
        return componentInstanceSecondary.updateFitScrollY();
      });
    },
    "$i18n.locale": function(this: any, inputValue?: any) {
      this.json_fields = "CN" === inputValue ? extendsHelper({}, this.json_fields_cn) : extendsHelper({}, this.json_fields_en);
      this.syncExportFields();
    }
  },
  methods: {
    formatChartTime: dateTime.formatDateTime,
    updateFitScrollY: function(this: any) {
      var componentInstanceTertiary = this;
      if (this.fitHeight > 0 && this.$el && !this._fitUpdating) {
        this._fitUpdating = true;
        this.$nextTick(function(this: any) {
          componentInstanceTertiary._fitUpdating = false;
        });
        var $elValue = this.$el,
          querySelectorValue = $elValue.querySelector(".hist-query-form"),
          querySelectorValueSecondary = $elValue.querySelector(".ant-pagination"),
          querySelectorValueTertiary = $elValue.querySelector(".ant-card-body"),
          numericValue = 0;
        if (querySelectorValueTertiary) {
          var getComputedStyleValue = window.getComputedStyle(querySelectorValueTertiary);
          numericValue = (parseFloat(getComputedStyleValue.paddingTop) || 0) + (parseFloat(getComputedStyleValue.paddingBottom) || 0);
        }
        var selectedValueSecondary = querySelectorValue ? querySelectorValue.offsetHeight : 0,
          selectedValueTertiary = querySelectorValueSecondary ? querySelectorValueSecondary.offsetHeight : 0,
          querySelectorValueQuaternary = $elValue.querySelector(".ant-table-thead"),
          selectedValueQuaternary = querySelectorValueQuaternary ? querySelectorValueQuaternary.offsetHeight : 39,
          floorValue = Math.floor(this.fitHeight - numericValue - selectedValueSecondary - selectedValueQuaternary - selectedValueTertiary - 14),
          selectedValueQuinary = floorValue > 40 ? floorValue : 0;
        selectedValueQuinary !== this.fitScrollY && (this.fitScrollY = selectedValueQuinary);
      }
    },
    getPopupContainer: function(this: any, resultValue?: any) {
      return this.getUnscaledPopupContainer(resultValue);
    },
    chargeDateType: function(this: any, event?: any) {
      var fieldValue = event.target.value;
      "Day" === fieldValue ? this.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD") : "Weekly" === fieldValue ? this.SelectDateRange = dateRangeUtils.getWeekDateRange() : "Month" === fieldValue ? this.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM") : (this.DiyDateValue = dateRangeUtils.getDayDateRange(), this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue));
    },
    SelectTreeDevice: function(this: any, cellValue?: any, rowValue?: any, payloadValue?: any) {
      this.GetDeviceModelDataList();
    },
    handleSearch: function(this: any, fieldValueSecondary?: any) {
      var componentInstanceQuaternary = this;
      this.valueData = fieldValueSecondary;
      fieldValueSecondary ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function(this: any, entryItem?: any) {
        entryItem.name.indexOf(fieldValueSecondary) >= 0 && componentInstanceQuaternary.frontDataZ.push(entryItem);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function(this: any, eventInfo?: any) {
      var targetValue = eventInfo.target,
        computedValueSecondary = targetValue.scrollHeight - targetValue.scrollTop,
        clientHeightValue = targetValue.clientHeight;
      if (computedValueSecondary === 0 && clientHeightValue === 0) this.scrollPage = 1;else {
        if (computedValueSecondary < clientHeightValue + 5) {
          this.scrollPage += 1;
          var minValue = Math.min(this.treePageSize * this.scrollPage, this.dataZ.length),
            selectedValueSenary = this.valueData ? this.allDataZ.slice(0, minValue) : this.dataZ.slice(0, minValue);
          this.frontDataZ = selectedValueSenary;
        }
      }
    },
    handleExport: function(this: any) {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstanceQuinary.isLoadExecl = true, componentInstanceQuinary.loadExecl = componentInstanceQuinary.$message.loading(componentInstanceQuinary.$t("reporting.AlarmHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstanceQuinary.dataSource, componentInstanceQuinary.json_fields, componentInstanceQuinary.exportName.replace(".xls", ""));
            case 5:
              return prevValue.prev = 5, componentInstanceQuinary.$message.destroy(componentInstanceQuinary.loadExecl), componentInstanceQuinary.isLoadExecl = false, prevValue.finish(5);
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
    GetDeviceModelDataList: function(this: any, fieldValueTertiary?: any) {
      var componentInstanceSenary = this;
      this.AlarmDataTree = [];
      componentInstanceSenary.dataZ = [];
      componentInstanceSenary.frontDataZ = [];
      var selectDeviceRecord: Record<string, any> = {
        SelectDevice: this.SelectDevice,
        getType: 2
      };
      monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function(this: any, response?: any) {
        response.data.code === 0 && (response.data.list.forEach(function(this: any, entryItemSecondary?: any) {
          entryItemSecondary.DataList && entryItemSecondary.DataList.length && entryItemSecondary.DataList.forEach(function(this: any, entryItemTertiary?: any) {
            componentInstanceSenary.dataZ.push(entryItemTertiary);
            componentInstanceSenary.AlarmDataTree.push(entryItemTertiary);
          });
        }), componentInstanceSenary.frontDataZ = componentInstanceSenary.dataZ.slice(0, 100));
      });
    },
    onDateChange: function(this: any, fieldValueQuaternary?: any, fieldValueQuinary?: any) {
      this.SelectDateRange = fieldValueQuinary;
    },
    onCustomDateChange: function(this: any, fieldValueSenary?: any) {
      this.DiyDateValue = Array.isArray(fieldValueSenary) ? fieldValueSenary : [];
      this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue);
    },
    onWeeklyDateChange: function(this: any, fieldValueSeptenary?: any, fieldValueOctonary?: any) {
      this.SelectDateRange = fieldValueSeptenary ? dateRangeUtils.getWeekDateRange(fieldValueSeptenary) : [];
    },
    getMonitorTree: function(this: any) {
      var componentInstanceSeptenary = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function(this: any, responseSecondary?: any) {
        responseSecondary.data.code === 0 && (componentInstanceSeptenary.deviceTreeData = responseSecondary.data.list);
      });
    },
    handleApiData: function(this: any, lengthValue?: any) {
      if (!lengthValue || !lengthValue.length) return {
        tableData: [],
        deviceNames: [],
        dataNames: []
      };
      var normalizedList = Array.from(new Set(lengthValue.flatMap(function(this: any, itemsValue?: any) {
          return itemsValue.Items.map(function(this: any, entryItemQuaternary?: any) {
            return entryItemQuaternary.DeviceName;
          });
        }))),
        sortValue = Array.from(new Set(lengthValue.flatMap(function(this: any, itemsValueSecondary?: any) {
          return itemsValueSecondary.Items.map(function(this: any, entryItemQuinary?: any) {
            return entryItemQuinary.DataName;
          });
        }))).sort(),
        derivedList = lengthValue.map(function(this: any, entryItemSenary?: any, itemIndex?: any) {
          var entityRecord: Record<string, any> = {
            key: "row_".concat(itemIndex, "_").concat(entryItemSenary.MainTime),
            MainTime: entryItemSenary.MainTime
          };
          return normalizedList.forEach(function(this: any, entryItemSeptenary?: any) {
            sortValue.forEach(function(this: any, entryItemOctonary?: any) {
              var findValue = entryItemSenary.Items.find(function(this: any, entryItemNonary?: any) {
                return entryItemNonary.DeviceName === entryItemSeptenary && entryItemNonary.DataName === entryItemOctonary;
              });
              entityRecord["".concat(entryItemSeptenary, "_").concat(entryItemOctonary)] = findValue ? findValue.DataValue : "-";
            });
          }), entityRecord;
        });
      return {
        tableData: derivedList,
        deviceNames: normalizedList,
        dataNames: sortValue
      };
    },
    generateDynamicColumns: function(this: any, lengthValueSecondary?: any, lengthValueTertiary?: any) {
      return lengthValueSecondary.length && lengthValueTertiary.length ? lengthValueSecondary.flatMap(function(this: any, fieldValueNonary?: any) {
        return lengthValueTertiary.map(function(this: any, entryItemDenary?: any) {
          return {
            width: "".concat(88 / (lengthValueSecondary.length * lengthValueTertiary.length), "%"),
            dataIndex: "".concat(fieldValueNonary, "_").concat(entryItemDenary),
            key: "".concat(fieldValueNonary, "_").concat(entryItemDenary),
            title: "".concat(fieldValueNonary, "(").concat(entryItemDenary, ")"),
            ellipsis: true,
            tooltip: true,
            sortable: true,
            align: "center",
            sortMethod: function(this: any, fieldValueDenary?: any, fieldValueAuxiliary?: any) {
              return ("-" === fieldValueDenary ? 0 : Number(fieldValueDenary)) - ("-" === fieldValueAuxiliary ? 0 : Number(fieldValueAuxiliary));
            }
          };
        });
      }) : [];
    },
    syncExportFields: function(this: any) {
      var componentInstanceOctonary = this;
      if (this.cacheDeviceNames.length && this.cacheDataNames.length) {
        var computedValueTertiary = "CN" === this.$i18n.locale;
        this.json_fields = computedValueTertiary ? extendsHelper({}, this.json_fields_cn) : extendsHelper({}, this.json_fields_en);
        this.cacheDeviceNames.forEach(function(this: any, entryItemAuxiliary?: any) {
          componentInstanceOctonary.cacheDataNames.forEach(function(this: any, entryItemAlternate?: any) {
            var derivedListSecondary = "".concat(entryItemAuxiliary, "_").concat(entryItemAlternate),
              derivedListTertiary = "".concat(entryItemAuxiliary, "(").concat(entryItemAlternate, ")");
            componentInstanceOctonary.json_fields[derivedListTertiary] = derivedListSecondary;
          });
        });
      }
    },
    QueryHistoryDataList: function(this: any) {
      var componentInstanceNonary = this;
      componentInstanceNonary.dataSource = [];
      componentInstanceNonary.columns = toConsumableArray(componentInstanceNonary.baseColumns);
      var deviceListRecord: Record<string, any> = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData,
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue) : this.SelectDateRange,
        dataWindows: parseInt(this.dataWindows)
      };
      "" === deviceListRecord.dateRange || Array.isArray(deviceListRecord.dateRange) && !deviceListRecord.dateRange[0] ? this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError")) : (this.messageShowLoad = true, dataHistoryApi.getDataHistoryReport(deviceListRecord).then(function(this: any, responseTertiary?: any) {
        if (responseTertiary.data.code === 0) {
          componentInstanceNonary.rawApiData = responseTertiary.data.list;
          var handleApiDataValue = componentInstanceNonary.handleApiData(componentInstanceNonary.rawApiData),
            tableDataValue = handleApiDataValue.tableData,
            deviceNamesValue = handleApiDataValue.deviceNames,
            dataNamesValue = handleApiDataValue.dataNames;
          componentInstanceNonary.cacheDeviceNames = deviceNamesValue;
          componentInstanceNonary.cacheDataNames = dataNamesValue;
          componentInstanceNonary.dataSource = tableDataValue;
          var generateDynamicColumnsValue = componentInstanceNonary.generateDynamicColumns(deviceNamesValue, dataNamesValue);
          componentInstanceNonary.columns = ([] as any[]).concat(toConsumableArray(componentInstanceNonary.baseColumns), toConsumableArray(generateDynamicColumnsValue));
          componentInstanceNonary.syncExportFields();
          componentInstanceNonary.pagination.total = componentInstanceNonary.dataSource.length;
          componentInstanceNonary.exportName = "".concat(componentInstanceNonary.$t("reporting.DataHistory.exportName"), "_").concat(dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
        } else componentInstanceNonary.$message.error(responseTertiary.data.msg || componentInstanceNonary.$t("reporting.AlarmHistory.QueryFail"));
        componentInstanceNonary.messageShowLoad = false;
      }).catch(function(this: any, fieldValueAlternate?: any) {
        componentInstanceNonary.messageShowLoad = false;
        componentInstanceNonary.$message.error(componentInstanceNonary.$t("reporting.AlarmHistory.QueryFail"));
      }));
    }
  }
});
</script>
<style src="@/styles/views/reporting/DataHistoryReport.css"></style>

