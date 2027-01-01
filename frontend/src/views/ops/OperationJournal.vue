<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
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
                  <a-col :md="8" :sm="24">
                    <a-form-item :label="$t('reporting.AlarmHistory.SelectDate')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                      <template v-if="'Day'==SelectDateType">
                        <a-date-picker style="width: 100%" :defaultValue="moment()" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" dropdownClassName="operation-log-date-picker" :getCalendarContainer="getCalendarContainer" @change="onDateChange">
                        </a-date-picker>
                      </template>
                      <template v-if="'Month'==SelectDateType">
                        <a-month-picker style="width: 100%" :defaultValue="moment()" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" dropdownClassName="operation-log-date-picker" :getCalendarContainer="getCalendarContainer" @change="onDateChange">
                        </a-month-picker>
                      </template>
                      <template v-if="'Weekly'==SelectDateType">
                        <a-week-picker style="width: 100%" :defaultValue="moment()" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" dropdownClassName="operation-log-date-picker" :getCalendarContainer="getCalendarContainer" @change="onWeeklyDateChange">
                        </a-week-picker>
                      </template>
                      <template v-if="'Diy'==SelectDateType">
                        <a-range-picker :showTime="{defaultValue:[moment('00:00:00','HH:mm:ss'),moment('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" dropdownClassName="operation-log-date-picker" :getCalendarContainer="getCalendarContainer" v-model="DiyDateValue" @change="onCustomDateChange">
                        </a-range-picker>
                      </template>
                    </a-form-item>
                  </a-col>
                  <template v-if="'Diy'==SelectDateType">
                    <a-col :md="4" :sm="24">
                      <span style="float: right; margin-top: 3px">
                        <a-button :disabled="messageShowLoad" type="primary" @click="QueryJournal">
                          {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                        </span>
                      </a-col>
                    </template>
                    <template v-else>
                      <a-col :md="2" :sm="24">
                        <span style="float: right; margin-top: 3px">
                          <a-button :disabled="messageShowLoad" type="primary" @click="QueryJournal">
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
                  <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="Time">
                    <template v-for="(item, index) in columns">
                      <template :slot="item.slotName">
                        <span :key="index">
                          {{ $t(item.slotName) }}</span>
                        </template>
                      </template>
                      <template #Content="slotScope">
                        <span>
                          {{ slotScope | ContentSplit(componentContext) }}</span>
                        </template>
                        <template #Time="slotScope">
                          <span>
                            {{ slotScope | formatDate }}</span>
                          </template>
                          <template #JournalLevel="slotScope">
                            <span>
                              <template v-if="1001==slotScope">
                                <span style="color: #44aaff">
                                  {{ $t('journal.JournalLevelInfo') }}</span>
                                </template>
                                <template v-else>
                                  <template v-if="1003==slotScope">
                                    <span style="color: #ed1329">
                                      {{ $t('journal.JournalLevelError') }}</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="1002==slotScope">
                                        <span style="color: yellow">
                                          {{ $t('journal.JournalLevelWarning') }}</span>
                                        </template>
                                      </template>
                                    </template>
                                  </span>
                                </template>
                              </a-table>
                            </a-spin>
                          </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as runtimeLogApi from "@/api/services/RuntimeLogApi";
import moment from "moment";
import * as dateRangeUtils from "@/utils/modules/DateRangeUtils";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
const computedValue: any = moment;
export default defineLooseComponent({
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
  data: function(this: any) {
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
          callback: function(this: any, splitValue?: any) {
            for (var derivedList = splitValue.split("&"), textValue = "", numericValue = 0; numericValue < derivedList.length; numericValue++) textValue += numericValue % 2 == 0 ? componentInstance.$t(derivedList[numericValue]) : derivedList[numericValue];
            return textValue;
          }
        },
        "时间": {
          field: "Time",
          callback: function(this: any, itemValue?: any) {
            return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "等级": {
          field: "JournalLevel",
          callback: function(this: any, currentValue?: any) {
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
          callback: function(this: any, entryValue?: any) {
            return componentInstance.$t(entryValue);
          }
        },
        "请求信息": {
          field: "ClientInfo",
          callback: function(this: any, dataValue?: any) {
            return componentInstance.$t(dataValue);
          }
        }
      },
      json_fields_en: {
        Content: {
          field: "Content",
          callback: function(this: any, splitValueSecondary?: any) {
            for (var derivedListSecondary = splitValueSecondary.split("&"), textValueSecondary = "", numericValueSecondary = 0; numericValueSecondary < derivedListSecondary.length; numericValueSecondary++) textValueSecondary += numericValueSecondary % 2 == 0 ? componentInstance.$t(derivedListSecondary[numericValueSecondary]) : derivedListSecondary[numericValueSecondary];
            return textValueSecondary;
          }
        },
        Time: {
          field: "Time",
          callback: function(this: any, optionValue?: any) {
            return dateFormat.formatDateTimeValue(optionValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        Level: {
          field: "JournalLevel",
          callback: function(this: any, inputValue?: any) {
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
          callback: function(this: any, resultValue?: any) {
            return componentInstance.$t(resultValue);
          }
        },
        RequestInfo: {
          field: "ClientInfo",
          callback: function(this: any, selectedValue?: any) {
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
      componentContext: this,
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
  mounted: function(this: any) {
    "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en;
    this.pagination.pageSize = this.ShowPageCount;
    this.exportName = this.$t("journal.title") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
  },
  activated: function(this: any) {},
  filters: {
    formatDate: function(this: any, cellValue?: any) {
      return dateFormat.formatDateTimeValue(cellValue, "yyyy-MM-dd hh:mm:ss");
    },
    ContentSplit: function(this: any, splitValueTertiary?: any, $tValue?: any) {
      for (var derivedListTertiary = splitValueTertiary.split("&"), textValueTertiary = "", numericValueTertiary = 0; numericValueTertiary < derivedListTertiary.length; numericValueTertiary++) textValueTertiary += numericValueTertiary % 2 == 0 ? $tValue.$t(derivedListTertiary[numericValueTertiary]) : derivedListTertiary[numericValueTertiary];
      return textValueTertiary;
    }
  },
  created: function(this: any) {},
  watch: {},
  methods: {
    getCalendarContainer: function(this: any, closestValue?: any) {
      return closestValue.closest(".operation-log-component") || document.body;
    },
    chargeDateType: function(this: any, event?: any) {
      var fieldValue = event.target.value;
      this.SelectDateRange = "Day" == fieldValue ? computedValue.a().format("YYYY-MM-DD") : "Weekly" == fieldValue ? dateRangeUtils.getWeekDateRange() : "Month" == fieldValue ? computedValue.a().format("YYYY-MM") : [computedValue.a().add(-1, "day"), computedValue.a()];
    },
    handleExport: function(this: any) {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstanceSecondary.isLoadExecl = true, componentInstanceSecondary.loadExecl = componentInstanceSecondary.$message.loading(componentInstanceSecondary.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstanceSecondary.dataSource, componentInstanceSecondary.json_fields, componentInstanceSecondary.exportName.replace(".xls", ""));
            case 5:
              return prevValue.prev = 5, componentInstanceSecondary.$message.destroy(componentInstanceSecondary.loadExecl), componentInstanceSecondary.isLoadExecl = false, prevValue.finish(5);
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
    onDateChange: function(this: any, rowValue?: any, payloadValue?: any) {
      this.SelectDateRange = payloadValue;
    },
    onCustomDateChange: function(this: any, fieldValueSecondary?: any) {
      this.DiyDateValue = Array.isArray(fieldValueSecondary) ? fieldValueSecondary : [];
      this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue);
    },
    onWeeklyDateChange: function(this: any, fieldValueTertiary?: any, fieldValueQuaternary?: any) {
      this.SelectDateRange = fieldValueTertiary ? dateRangeUtils.getWeekDateRange(fieldValueTertiary) : [];
    },
    QueryJournal: function(this: any) {
      var componentInstanceTertiary = this;
      componentInstanceTertiary.dataSource = [];
      var dateTypeRecord: Record<string, any> = {
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue) : this.SelectDateRange
      };
      "" != dateTypeRecord.dateRange && "" != dateTypeRecord.dateRange[0] ? (this.messageShowLoad = true, runtimeLogApi.getJournal(dateTypeRecord).then(function(this: any, response?: any) {
        response.data.code == 0 && (componentInstanceTertiary.dataSource = response.data.list);
        componentInstanceTertiary.messageShowLoad = false;
      })) : this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError"));
    }
  }
});
</script>
<style src="@/styles/views/ops/OperationJournal.css"></style>
