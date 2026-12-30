<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:&quot;fold&quot;">
        <a-row>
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
                  <a-col md="8" sm="24">
                    <a-form-item :label="$t(&quot;reporting.AlarmHistory.SelectDate&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                      <template v-if="&quot;Day&quot;==SelectDateType">
                        <a-date-picker :defaultValue="moment()" size="default" :placeholder="$t(&quot;reporting.AlarmHistory.DateDayType&quot;)" dropdownClassName="operation-log-date-picker" :getCalendarContainer="getCalendarContainer" style="width: 100%" @change="onDateChange">
                        </a-date-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="&quot;Month&quot;==SelectDateType">
                        <a-month-picker :defaultValue="moment()" size="default" :placeholder="$t(&quot;reporting.AlarmHistory.DateMonthType&quot;)" dropdownClassName="operation-log-date-picker" :getCalendarContainer="getCalendarContainer" style="width: 100%" @change="onDateChange">
                        </a-month-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="&quot;Weekly&quot;==SelectDateType">
                        <a-week-picker :defaultValue="moment()" size="default" :placeholder="$t(&quot;reporting.AlarmHistory.DateWeeklyType&quot;)" dropdownClassName="operation-log-date-picker" :getCalendarContainer="getCalendarContainer" style="width: 100%" @change="onWeeklyDateChange">
                        </a-week-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="&quot;Diy&quot;==SelectDateType">
                        <a-range-picker :showTime="{defaultValue:[moment(&quot;00:00:00&quot;,&quot;HH:mm:ss&quot;),moment(&quot;23:59:59&quot;,&quot;HH:mm:ss&quot;)]}" format="YYYY-MM-DD HH:mm:ss" size="default" dropdownClassName="operation-log-date-picker" :getCalendarContainer="getCalendarContainer" v-model="DiyDateValue" @change="onCustomDateChange">
                        </a-range-picker>
                      </template>
                      <template v-else>
                      </template>
                    </a-form-item>
                  </a-col>
                  <template v-if="&quot;Diy&quot;==SelectDateType">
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
                    <template v-for="(event179, event180) in columns">
                      <template>
                        <span :key="event180">
                          {{ $t(event179.slotName) }}</span>
                        </template>
                      </template>
                      <template #Content="slotProps">
                        <span>
                          {{ " "+ContentSplit(slotProps,that)+" " }}</span>
                        </template>
                        <template #Time="slotProps">
                          <span>
                            {{ " "+formatDate(slotProps)+" " }}</span>
                          </template>
                          <template #JournalLevel="slotProps">
                            <span>
                              <template v-if="1001==slotProps">
                                <span style="color: #44aaff">
                                  {{ " "+$t("journal.JournalLevelInfo")+" " }}</span>
                                </template>
                                <template v-else>
                                  <template v-if="1003==slotProps">
                                    <span style="color: #ed1329">
                                      {{ " "+$t("journal.JournalLevelError")+" " }}</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="1002==slotProps">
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

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_62 from "@/utils/runtime/c7eb.js";
import * as module_63 from "@/utils/runtime/1da1.js";
import * as module_64 from "@/api/services/ca4c.js";
import * as module_65 from "@/constants/modules/c1df.js";
import * as module_67 from "@/utils/modules/7278.js";
import * as module_68 from "@/utils/modules/cf45.js";
import * as module_69 from "@/utils/modules/e39e.js";
import * as module_70 from "@/constants/modules/89fe.js";
import * as module_71 from "@/utils/modules/2877.js";
import * as __inline_ca4c from "@/api/services/ca4c.js";
import * as __inline_7278 from "@/utils/modules/7278.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_283f from "@/constants/modules/283f.js";
const local66 = __interopDefault(module_65);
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
    var vm87 = this;
    return {
      moment: local66.a,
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
          callback: function (param89) {
            for (var local90 = param89.split("&"), local91 = "", local92 = 0; local92 < local90.length; local92++) local91 += local92 % 2 == 0 ? vm87.$t(local90[local92]) : local90[local92];
            return local91;
          }
        },
        "时间": {
          field: "Time",
          callback: function (param97) {
            return module_68.a(param97, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "等级": {
          field: "JournalLevel",
          callback: function (param99) {
            switch (param99) {
              case "1001":
                return vm87.$t("journal.JournalLevelInfo");
              case "1002":
                return vm87.$t("journal.JournalLevelError");
              case "1003":
                return vm87.$t("journal.JournalLevelWarning");
            }
          }
        },
        "操作者": {
          field: "Operator",
          callback: function (param101) {
            return vm87.$t(param101);
          }
        },
        "请求信息": {
          field: "ClientInfo",
          callback: function (param103) {
            return vm87.$t(param103);
          }
        }
      },
      json_fields_en: {
        Content: {
          field: "Content",
          callback: function (param105) {
            for (var local106 = param105.split("&"), local107 = "", local108 = 0; local108 < local106.length; local108++) local107 += local108 % 2 == 0 ? vm87.$t(local106[local108]) : local106[local108];
            return local107;
          }
        },
        Time: {
          field: "Time",
          callback: function (param113) {
            return module_68.a(param113, "yyyy-MM-dd hh:mm:ss");
          }
        },
        Level: {
          field: "JournalLevel",
          callback: function (param115) {
            switch (param115) {
              case "1001":
                return vm87.$t("journal.JournalLevelInfo");
              case "1002":
                return vm87.$t("journal.JournalLevelError");
              case "1003":
                return vm87.$t("journal.JournalLevelWarning");
            }
          }
        },
        Operator: {
          field: "Operator",
          callback: function (param117) {
            return vm87.$t(param117);
          }
        },
        RequestInfo: {
          field: "ClientInfo",
          callback: function (param119) {
            return vm87.$t(param119);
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
      SelectDateRange: local66()().format("YYYY-MM-DD"),
      DiyDateValue: module_67.b(),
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
    this.exportName = this.$t("journal.title") + "." + module_68.a(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
  },
  activated: function () {},
  filters: {
    formatDate: function (param121) {
      return module_68.a(param121, "yyyy-MM-dd hh:mm:ss");
    },
    ContentSplit: function (param123, param124) {
      for (var local125 = param123.split("&"), local126 = "", local127 = 0; local127 < local125.length; local127++) local126 += local127 % 2 == 0 ? param124.$t(local125[local127]) : local125[local127];
      return local126;
    }
  },
  created: function () {},
  watch: {},
  methods: {
    getCalendarContainer: function (param133) {
      return param133.closest(".operation-log-component") || document.body;
    },
    chargeDateType: function (param135) {
      var local136 = param135.target.value;
      this.SelectDateRange = "Day" == local136 ? local66()().format("YYYY-MM-DD") : "Weekly" == local136 ? module_67.c() : "Month" == local136 ? local66()().format("YYYY-MM") : [local66()().add(-1, "day"), local66()()];
    },
    handleExport: function () {
      var vm139 = this;
      return module_63.a(module_62.a().mark(function fn141() {
        return module_62.a().wrap(function (param143) {
          for (;;) switch (param143.prev = param143.next) {
            case 0:
              return vm139.isLoadExecl = true, vm139.loadExecl = vm139.$message.loading(vm139.$t("reporting.DataHistory.LoadingExecl"), 0), param143.prev = 2, param143.next = 5, module_69.a(vm139.dataSource, vm139.json_fields, vm139.exportName.replace(".xls", ""));
            case 5:
              return param143.prev = 5, vm139.$message.destroy(vm139.loadExecl), vm139.isLoadExecl = false, param143.finish(5);
            case 9:
            case "end":
              return param143.stop();
          }
        }, fn141, null, [[2,, 5, 9]]);
      }))();
    },
    filterOption: function (param145, param146) {
      return param146.componentOptions.children[0].text.toLowerCase().indexOf(param145.toLowerCase()) >= 0;
    },
    onDateChange: function (param149, param150) {
      this.SelectDateRange = param150;
    },
    onCustomDateChange: function (param153) {
      this.DiyDateValue = Array.isArray(param153) ? param153 : [];
      this.SelectDateRange = module_67.a(this.DiyDateValue);
    },
    onWeeklyDateChange: function (param155, param156) {
      this.SelectDateRange = param155 ? module_67.c(param155) : [];
    },
    QueryJournal: function () {
      var vm159 = this;
      vm159.dataSource = [];
      var record160 = {
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? module_67.a(this.DiyDateValue) : this.SelectDateRange
      };
      "" != record160.dateRange && "" != record160.dateRange[0] ? (this.messageShowLoad = true, module_64.a(record160).then(function (param163) {
        param163.data.code == 0 && (vm159.dataSource = param163.data.list);
        vm159.messageShowLoad = false;
      })) : this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError"));
    }
  }
};</script>
<style src="@/styles/chunks/chunk-df2dd9fc.css"></style>
