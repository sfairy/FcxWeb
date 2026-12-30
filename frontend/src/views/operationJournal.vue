<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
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
                  <a-col md="8" sm="24">
                    <a-form-item :label="$t('reporting.AlarmHistory.SelectDate')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                      <template v-if="'Day'==SelectDateType">
                        <a-date-picker :defaultValue="moment()" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" dropdownClassName="operation-log-date-picker" :getCalendarContainer="getCalendarContainer" style="width: 100%" @change="onDateChange">
                        </a-date-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="'Month'==SelectDateType">
                        <a-month-picker :defaultValue="moment()" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" dropdownClassName="operation-log-date-picker" :getCalendarContainer="getCalendarContainer" style="width: 100%" @change="onDateChange">
                        </a-month-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="'Weekly'==SelectDateType">
                        <a-week-picker :defaultValue="moment()" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" dropdownClassName="operation-log-date-picker" :getCalendarContainer="getCalendarContainer" style="width: 100%" @change="onWeeklyDateChange">
                        </a-week-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="'Diy'==SelectDateType">
                        <a-range-picker :showTime="{defaultValue:[moment('00:00:00','HH:mm:ss'),moment('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" dropdownClassName="operation-log-date-picker" :getCalendarContainer="getCalendarContainer" v-model="DiyDateValue" @change="onCustomDateChange">
                        </a-range-picker>
                      </template>
                      <template v-else>
                      </template>
                    </a-form-item>
                  </a-col>
                  <template v-if="'Diy'==SelectDateType">
                    <a-col md="4" sm="24">
                      <span style="float: right; margin-top: 3px">
                        <a-button :disabled="messageShowLoad" type="primary" @click="QueryJournal">
                          {{ $t("reporting.AlarmHistory.Query") }}</a-button>
                        </span>
                      </a-col>
                    </template>
                    <template v-else>
                      <a-col md="2" sm="24">
                        <span style="float: right; margin-top: 3px">
                          <a-button :disabled="messageShowLoad" type="primary" @click="QueryJournal">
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
                  <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="Time">
                    <template v-for="(vforEvent, vforEvent2) in columns">
                      <template>
                        <span :key="vforEvent2">
                          {{ $t(vforEvent.slotName) }}</span>
                        </template>
                      </template>
                      <template #Content="slotScope">
                        <span>
                          {{ " "+ContentSplit(slotScope,that)+" " }}</span>
                        </template>
                        <template #Time="slotScope">
                          <span>
                            {{ " "+formatDate(slotScope)+" " }}</span>
                          </template>
                          <template #JournalLevel="slotScope">
                            <span>
                              <template v-if="1001==slotScope.text">
                                <span style="color: #44aaff">
                                  {{ " "+$t("journal.JournalLevelInfo")+" " }}</span>
                                </template>
                                <template v-else>
                                  <template v-if="1003==slotScope.text">
                                    <span style="color: #ed1329">
                                      {{ " "+$t("journal.JournalLevelError")+" " }}</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="1002==slotScope.text">
                                        <span style="color: yellow">
                                          {{ " "+$t("journal.JournalLevelWarning")+" " }}</span>
                                        </template>
                                        <template v-else>
                                        </template>
                                      </template>
                                    </template>
                                  </span>
                                </template>
                              </a-table>
                            </a-spin>
                          </a-card>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as runtimeLogApi from "@/api/services/runtimeLogApi.js";
import moment2 from "moment";
import * as dateRangeUtils from "@/utils/modules/dateRangeUtils.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as excelExportUtils from "@/utils/modules/excelExportUtils.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = moment2;
export default {
  name: "OperationLogger",
  components: {},
  props: {
    ShowPageCount: {
      type: Number,
      default: 5
    },
    themeName: {
      type: String,
      default: "light"
    }
  },
  data: function () {
    var componentInstance = this;
    return {
      moment: computedValue.a,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      loadExecl: null,
      isLoadExecl: false,
      exportName: "",
      json_fields_cn: {
        "内容": {
          field: "Content",
          callback: function (splitValue) {
            for (var derivedList = splitValue.split("&"), textValue = "", numericValue = 0; numericValue < derivedList.length; numericValue++) textValue += numericValue % 2 == 0 ? componentInstance.$t(derivedList[numericValue]) : derivedList[numericValue];
            return textValue;
          }
        },
        "时间": {
          field: "Time",
          callback: function (itemValue) {
            return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "等级": {
          field: "JournalLevel",
          callback: function (currentValue) {
            switch (currentValue) {
              case "1001":
                return componentInstance.$t("journal.JournalLevelInfo");
              case "1002":
                return componentInstance.$t("journal.JournalLevelError");
              case "1003":
                return componentInstance.$t("journal.JournalLevelWarning");
            }
          }
        },
        "操作者": {
          field: "Operator",
          callback: function (entryValue) {
            return componentInstance.$t(entryValue);
          }
        },
        "请求信息": {
          field: "ClientInfo",
          callback: function (dataValue) {
            return componentInstance.$t(dataValue);
          }
        }
      },
      json_fields_en: {
        Content: {
          field: "Content",
          callback: function (splitValue2) {
            for (var derivedList2 = splitValue2.split("&"), textValue2 = "", numericValue2 = 0; numericValue2 < derivedList2.length; numericValue2++) textValue2 += numericValue2 % 2 == 0 ? componentInstance.$t(derivedList2[numericValue2]) : derivedList2[numericValue2];
            return textValue2;
          }
        },
        Time: {
          field: "Time",
          callback: function (optionValue) {
            return dateFormat.formatDateTimeValue(optionValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        Level: {
          field: "JournalLevel",
          callback: function (inputValue) {
            switch (inputValue) {
              case "1001":
                return componentInstance.$t("journal.JournalLevelInfo");
              case "1002":
                return componentInstance.$t("journal.JournalLevelError");
              case "1003":
                return componentInstance.$t("journal.JournalLevelWarning");
            }
          }
        },
        Operator: {
          field: "Operator",
          callback: function (resultValue) {
            return componentInstance.$t(resultValue);
          }
        },
        RequestInfo: {
          field: "ClientInfo",
          callback: function (selectedValue) {
            return componentInstance.$t(selectedValue);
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
      SelectDateRange: computedValue.a().format("YYYY-MM-DD"),
      DiyDateValue: dateRangeUtils.getDayDateRange(),
      SelectAlarmData: [],
      messageShowLoad: false,
      advanced: true,
      that: this,
      refIconLoading: false,
      columns: [{
        slotName: "journal.OperationLog.content",
        width: "20%",
        scopedSlots: {
          customRender: "Content",
          title: "journal.OperationLog.content"
        },
        dataIndex: "Content"
      }, {
        width: "10%",
        slotName: "journal.OperationLog.time",
        scopedSlots: {
          customRender: "Time",
          title: "journal.OperationLog.time"
        },
        dataIndex: "Time"
      }, {
        width: "10%",
        slotName: "journal.OperationLog.JournalLevel",
        scopedSlots: {
          customRender: "JournalLevel",
          title: "journal.OperationLog.JournalLevel"
        },
        dataIndex: "JournalLevel"
      }, {
        width: "10%",
        slotName: "journal.OperationLog.operator",
        scopedSlots: {
          customRender: "operator",
          title: "journal.OperationLog.operator"
        },
        dataIndex: "Operator"
      }, {
        width: "15%",
        slotName: "journal.OperationLog.ClientInfo",
        scopedSlots: {
          customRender: "ClientInfo",
          title: "journal.OperationLog.ClientInfo"
        },
        dataIndex: "ClientInfo"
      }],
      dataSource: [],
      conditionExpress: "",
      selectedRows: []
    };
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function () {
    "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en;
    this.pagination.pageSize = this.ShowPageCount;
    this.exportName = this.$t("journal.title") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
  },
  activated: function () {},
  filters: {
    formatDate: function (cellValue) {
      return dateFormat.formatDateTimeValue(cellValue, "yyyy-MM-dd hh:mm:ss");
    },
    ContentSplit: function (splitValue3, $tValue) {
      for (var derivedList3 = splitValue3.split("&"), textValue3 = "", numericValue3 = 0; numericValue3 < derivedList3.length; numericValue3++) textValue3 += numericValue3 % 2 == 0 ? $tValue.$t(derivedList3[numericValue3]) : derivedList3[numericValue3];
      return textValue3;
    }
  },
  created: function () {},
  watch: {},
  methods: {
    getCalendarContainer: function (closestValue) {
      return closestValue.closest(".operation-log-component") || document.body;
    },
    chargeDateType: function (event) {
      var fieldValue = event.target.value;
      this.SelectDateRange = "Day" == fieldValue ? computedValue.a().format("YYYY-MM-DD") : "Weekly" == fieldValue ? dateRangeUtils.getWeekDateRange() : "Month" == fieldValue ? computedValue.a().format("YYYY-MM") : [computedValue.a().add(-1, "day"), computedValue.a()];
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
    onDateChange: function (rowValue, payloadValue) {
      this.SelectDateRange = payloadValue;
    },
    onCustomDateChange: function (valueA) {
      this.DiyDateValue = Array.isArray(valueA) ? valueA : [];
      this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue);
    },
    onWeeklyDateChange: function (valueB, valueC) {
      this.SelectDateRange = valueB ? dateRangeUtils.getWeekDateRange(valueB) : [];
    },
    QueryJournal: function () {
      var componentInstance3 = this;
      componentInstance3.dataSource = [];
      var dateTypeRecord = {
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue) : this.SelectDateRange
      };
      "" != dateTypeRecord.dateRange && "" != dateTypeRecord.dateRange[0] ? (this.messageShowLoad = true, runtimeLogApi.getJournal(dateTypeRecord).then(function (response) {
        response.data.code == 0 && (componentInstance3.dataSource = response.data.list);
        componentInstance3.messageShowLoad = false;
      })) : this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError"));
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-df2dd9fc.css */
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
