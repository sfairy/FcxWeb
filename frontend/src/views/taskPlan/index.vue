<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event191) => { addVisible=true,isEdit=false; }">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event193) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="TaskName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event221, event222) in columns">
            <template>
              <span :key="event222">
                {{ $t(event221.slotName) }}</span>
              </template>
            </template>
            <template #CronExpression="slotProps">
              <div>
                <template v-if="1==slotIndex.TaskType">
                  <div>
                    {{ " "+slotProps+" " }}</div>
                  </template>
                  <template v-else>
                    <div>
                      {{ " "+TaskPlanFilters(slotProps,that)+" " }}</div>
                    </template>
                  </div>
                </template>
                <template #ExecPrvTime="slotProps">
                  <div>
                    {{ " "+formatDate(slotProps)+" " }}</div>
                  </template>
                  <template #TaskStatus="slotProps">
                    <div>
                      <a-switch :checked="0!=slotProps" @change="(event205) => (onChangeStatus(event205,slotIndex))">
                        <a-icon slot="checkedChildren" type="check">
                        </a-icon>
                        <a-icon slot="unCheckedChildren" type="close">
                        </a-icon>
                      </a-switch>
                    </div>
                  </template>
                  <template #TaskContent="slotProps">
                    <div>
                      <template v-for="(event209, event210) in supportTaskList">
                        <template v-if="event209.value==slotProps">
                          <span :key="event210" class="highlight">
                            {{ " "+$t(event209.name)+" " }}</span>
                          </template>
                          <template v-else>
                          </template>
                        </template>
                      </div>
                    </template>
                    <template #action="slotProps">
                      <div>
                        <a style="color: #13C2C2" @click="(event217) => (GoToEdit(slotIndex))">
                          <a-icon type="edit">
                          </a-icon>
                          {{ $t("dataModel.modelDetail") }}</a>
                          |
                          <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event219) => (deleteRecord(slotIndex.TaskUuid))">
                            <a-icon slot="icon" type="question-circle-o" style="color: red">
                            </a-icon>
                            <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                            </a-icon>
                            <a style="color: #eb2f96">
                              {{ $t("dataModel.delete") }}</a>
                            </a-popconfirm>
                          </div>
                        </template>
                      </a-table>
                    </a-spin>
                    <a-drawer :title="isEdit?$t(&quot;TaskPlan.TaskEdit&quot;):$t(&quot;TaskPlan.AddTaskTitle&quot;)" width="720" zIndex="900" :visible="addVisible" :body-style="{paddingBottom:&quot;80px&quot;}" @close="onClose">
                      <a-form :form="PlanForm" layout="vertical">
                        <a-row gutter="16">
                          <a-col span="12">
                            <a-form-item :label="$t(&quot;TaskPlan.TaskName&quot;)">
                              <a-input autocomplete="autocomplete" v-decorator="[&quot;TaskName&quot;,{rules:[{required:true,message:$t(&quot;TaskPlan.TaskName&quot;),whitespace:true}]}]">
                              </a-input>
                            </a-form-item>
                          </a-col>
                          <a-col span="12">
                            <a-form-item :label="$t(&quot;TaskPlan.TaskContent&quot;)">
                              <a-select autocomplete="autocomplete" v-decorator="[&quot;TaskContent&quot;,{rules:[{required:true,type:&quot;number&quot;,message:$t(&quot;TaskPlan.TaskContent&quot;),whitespace:true}]}]" @change="ChargeTaskContent">
                              </a-select>
                            </a-form-item>
                          </a-col>
                        </a-row>
                        <a-form-item :label="$t(&quot;TaskPlan.TaskExecPlan&quot;)">
                          <a-row gutter="16">
                            <a-col span="12">
                              <a-select mode="multiple" :allowClear="true" v-model="TaskExecPlan" class="task-exec-plan-select">
                              </a-select>
                            </a-col>
                            <template v-if="TaskExecPlan.includes(7)">
                              <a-col span="12">
                                <a-tooltip>
                                  <template>
                                    {{ " "+$t("TaskPlan.CronExplain")+" " }}</template>
                                    <a-input v-decorator="[&quot;TaskTime&quot;,{rules:[{required:true,message:$t(&quot;TaskPlan.TaskExecPlan&quot;)}]}]" style="width: 100%">
                                    </a-input>
                                  </a-tooltip>
                                </a-col>
                              </template>
                              <template v-else>
                                <a-col span="12">
                                  <a-time-picker v-decorator="[&quot;TaskTime&quot;,{rules:[{required:true,message:$t(&quot;TaskPlan.TaskExecPlan&quot;)}]}]" style="width: 100%">
                                  </a-time-picker>
                                </a-col>
                              </template>
                            </a-row>
                          </a-form-item>
                          <template v-if="3==TaskContent||4==TaskContent">
                            <a-row gutter="16">
                              <a-col span="12">
                                <a-form-item :label="$t(&quot;TaskPlan.HistoryKeepDay&quot;)">
                                  <a-input autocomplete="autocomplete" v-decorator="[&quot;HistoryKeepDay&quot;,{rules:[{required:true,message:$t(&quot;TaskPlan.HistoryKeepDay&quot;),whitespace:true}]}]">
                                  </a-input>
                                </a-form-item>
                              </a-col>
                            </a-row>
                          </template>
                          <template v-else>
                          </template>
                          <template v-if="2==TaskContent">
                            <a-row gutter="16">
                              <a-button type="link" icon="plus" @click="AddDeviceList">
                                {{ $t("TaskPlan.TaskAddSetData") }}</a-button>
                                <template v-for="(event235, event236) in SetDeviceList">
                                  <a-col :key="event236" span="24">
                                    <a-col span="12">
                                      <a-form-item :label="$t(&quot;dataModel.CustomData.DataFrom&quot;)">
                                        <a-input v-model="item.dataName">
                                          <a-tooltip slot="addonAfter" placement="top">
                                            <template>
                                              <span>
                                                {{ $t("displayConfig.Properties.SelectValue") }}</span>
                                              </template>
                                              <icon-font type="icon-xuanzeshuju" @click="(event241) => { ShowDeviceDataModel(),SelectDeviceIndex=event236; }">
                                              </icon-font>
                                            </a-tooltip>
                                          </a-input>
                                        </a-form-item>
                                      </a-col>
                                      <a-col span="10">
                                        <a-form-item :label="$t(&quot;TaskPlan.SetValue&quot;)">
                                          <a-input autocomplete="autocomplete" v-model="item.Value">
                                          </a-input>
                                        </a-form-item>
                                      </a-col>
                                      <a-col span="2">
                                        <a-form-item :label="$t(&quot;tableCommon.operation&quot;)">
                                          <icon-font type="icon-shanchu" style="margin-top: 5px; font-size: 20px" @click="(event245) => (DelDeviceList(event236))">
                                          </icon-font>
                                        </a-form-item>
                                      </a-col>
                                    </a-col>
                                  </template>
                                </a-row>
                              </template>
                              <template v-else>
                              </template>
                              <template v-if="5==TaskContent">
                                <a-row gutter="16">
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;TaskPlan.ReportTemplete&quot;)">
                                      <a-select mode="multiple" :allowClear="true" v-model="reportTemplete">
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </template>
                              <template v-else>
                              </template>
                              <template v-if="6==TaskContent">
                                <a-row gutter="16">
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;TaskPlan.scriptList&quot;)">
                                      <a-select mode="multiple" :allowClear="true" v-model="scriptListSave">
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </template>
                              <template v-else>
                              </template>
                              <template v-if="7==TaskContent">
                                <a-row gutter="16">
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;TaskPlan.CheckVideoSize&quot;)">
                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;CheckVideoSize&quot;,{rules:[{required:true,message:$t(&quot;TaskPlan.CheckVideoSize&quot;),whitespace:true}]}]">
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;TaskPlan.KeepVideoDays&quot;)">
                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;KeepVideoDays&quot;,{rules:[{required:true,message:$t(&quot;TaskPlan.KeepVideoDays&quot;),whitespace:true}]}]">
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </template>
                              <template v-else>
                              </template>
                              <template v-if="9==TaskContent">
                                <a-row gutter="16">
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;TaskPlan.SQLReportTemplate&quot;)">
                                      <a-select mode="multiple" :allowClear="true" v-model="SQLReportTemplate">
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </template>
                              <template v-else>
                              </template>
                              <a-row gutter="16">
                                <a-col span="24">
                                  <a-form-item :label="$t(&quot;dataModel.modelDec&quot;)">
                                    <a-textarea autocomplete="autocomplete" v-decorator="[&quot;Description&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modelDec&quot;),whitespace:true}]}]">
                                    </a-textarea>
                                  </a-form-item>
                                </a-col>
                              </a-row>
                            </a-form>
                            <div :style="{position:&quot;absolute&quot;,right:0,bottom:0,width:&quot;100%&quot;,borderTop:&quot;1px solid #e9e9e9&quot;,padding:&quot;10px 16px&quot;,background:&quot;#fff&quot;,textAlign:&quot;right&quot;,zIndex:1}">
                              <template v-if="isEdit">
                              </template>
                              <template v-else>
                                <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event265) => (AddTaskPlan())">
                                  {{ " "+$t("TaskPlan.TaskAdd")+" " }}</a-button>
                                </template>
                                <template v-if="isEdit">
                                  <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event267) => (EditTaskPlan())">
                                    {{ " "+$t("TaskPlan.TaskEdit")+" " }}</a-button>
                                  </template>
                                  <template v-else>
                                  </template>
                                  <a-button @click="onClose">
                                    {{ " "+$t("device.CancelButton")+" " }}</a-button>
                                  </div>
                                </a-drawer>
                                <device-data-model ref="&quot;deviceDataModel&quot;" @onSelectDataModel="onSelectData">
                                </device-data-model>
                              </a-card>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_4 from "@/constants/modules/comp_a2db0.js";
import * as module_5 from "@/constants/modules/c1df.js";
import * as module_7 from "@/utils/runtime/c7eb.js";
import * as module_8 from "@/utils/runtime/1da1.js";
import * as module_9 from "@/constants/routes.js";
import * as module_10 from "@/api/services/b775.js";
import * as module_19 from "@/utils/modules/cf45.js";
import * as module_20 from "@/api/services/f64d.js";
import * as module_21 from "@/api/services/d21d.js";
import * as module_22 from "@/api/services/6878.js";
import * as module_24 from "@/utils/modules/2877.js";
import * as __inline_a2db0 from "@/utils/modules/a2db0.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_f64d from "@/api/services/f64d.js";
import * as __inline_d21d from "@/api/services/d21d.js";
import * as __inline_6878 from "@/api/services/6878.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_8868 from "@/constants/modules/8868.js";
const local6 = __interopDefault(module_5);
function fn11(param51) {
  return fn12.apply(this, arguments);
}
function fn12() {
  return (fn12 = module_8.a(module_7.a().mark(function fn54(param53) {
    return module_7.a().wrap(function (param57) {
      for (;;) switch (param57.prev = param57.next) {
        case 0:
          return param57.abrupt("return", module_10.g(module_9.TASKPLANAADD, module_10.b.POST, param53));
        case 1:
        case "end":
          return param57.stop();
      }
    }, fn54);
  }))).apply(this, arguments);
}
function fn13(param59) {
  return fn14.apply(this, arguments);
}
function fn14() {
  return (fn14 = module_8.a(module_7.a().mark(function fn62(param61) {
    return module_7.a().wrap(function (param65) {
      for (;;) switch (param65.prev = param65.next) {
        case 0:
          return param65.abrupt("return", module_10.g(module_9.TASKPLANDEL, module_10.b.POST, param61));
        case 1:
        case "end":
          return param65.stop();
      }
    }, fn62);
  }))).apply(this, arguments);
}
function fn15(param67) {
  return fn16.apply(this, arguments);
}
function fn16() {
  return (fn16 = module_8.a(module_7.a().mark(function fn70(param69) {
    return module_7.a().wrap(function (param73) {
      for (;;) switch (param73.prev = param73.next) {
        case 0:
          return param73.abrupt("return", module_10.g(module_9.TASKPLANEDIT, module_10.b.POST, param69));
        case 1:
        case "end":
          return param73.stop();
      }
    }, fn70);
  }))).apply(this, arguments);
}
function fn17() {
  return fn18.apply(this, arguments);
}
function fn18() {
  return (fn18 = module_8.a(module_7.a().mark(function fn75() {
    return module_7.a().wrap(function (param77) {
      for (;;) switch (param77.prev = param77.next) {
        case 0:
          return param77.abrupt("return", module_10.g(module_9.TASKPLANLIST, module_10.b.POST));
        case 1:
        case "end":
          return param77.stop();
      }
    }, fn75);
  }))).apply(this, arguments);
}
export default {
  name: "TaskPlan",
  data: function () {
    return {
      SqlTemplateSource: [],
      scriptListSave: [],
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      SelectDeviceIndex: 0,
      TaskContent: 0,
      isEdit: false,
      TaskExecPlan: [],
      TaskTime: "",
      reportTemplete: [],
      SQLReportTemplate: [],
      TaskExecPlanList: [{
        value: 1,
        name: "TaskPlan.TaskPlanMonday"
      }, {
        value: 2,
        name: "TaskPlan.TaskPlanTuesday"
      }, {
        value: 3,
        name: "TaskPlan.TaskPlanWednesday"
      }, {
        value: 4,
        name: "TaskPlan.TaskPlanThursday"
      }, {
        value: 5,
        name: "TaskPlan.TaskPlanFriday"
      }, {
        value: 6,
        name: "TaskPlan.TaskPlanSaturday"
      }, {
        value: 0,
        name: "TaskPlan.TaskPlanSunday"
      }, {
        value: 7,
        name: "TaskPlan.TaskPlanDiy"
      }],
      DataRecordType: 0,
      SetDeviceList: [{
        deviceSN: "",
        dataName: "",
        DataSN: "",
        Value: ""
      }],
      supportTaskList: [{
        value: 1,
        name: "TaskPlan.TaskBackDb"
      }, {
        value: 2,
        name: "TaskPlan.TaskSetData"
      }, {
        value: 3,
        name: "TaskPlan.TaskDelHistoryData"
      }, {
        value: 4,
        name: "TaskPlan.TaskDelHistoryAlarm"
      }, {
        value: 5,
        name: "TaskPlan.TimelyExport"
      }, {
        value: 6,
        name: "TaskPlan.TimelyScripts"
      }, {
        value: 7,
        name: "TaskPlan.TimelyCheckVideo"
      }, {
        value: 8,
        name: "TaskPlan.TimelySyncNTP"
      }, {
        value: 9,
        name: "TaskPlan.TimelyExportSQLReport"
      }],
      alarmStatus: 2,
      recordStatus: 0,
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      columns: [{
        width: "10%",
        slotName: "TaskPlan.TaskName",
        scopedSlots: {
          customRender: "TaskName",
          title: "TaskPlan.TaskName"
        },
        dataIndex: "TaskName"
      }, {
        width: "10%",
        slotName: "TaskPlan.ExecTime",
        scopedSlots: {
          customRender: "CronExpression",
          title: "TaskPlan.ExecTime"
        },
        dataIndex: "CronExpression"
      }, {
        slotName: "TaskPlan.TaskContent",
        width: "10%",
        scopedSlots: {
          customRender: "TaskContent",
          title: "TaskPlan.TaskContent"
        },
        dataIndex: "TaskContent"
      }, {
        width: "5%",
        slotName: "TaskPlan.TaskStatus",
        scopedSlots: {
          customRender: "TaskStatus",
          title: "TaskPlan.TaskStatus"
        },
        dataIndex: "Status"
      }, {
        width: "10%",
        slotName: "TaskPlan.ExecPrvTime",
        scopedSlots: {
          customRender: "ExecPrvTime",
          title: "TaskPlan.ExecPrvTime"
        },
        dataIndex: "PrevTime"
      }, {
        width: "5%",
        slotName: "TaskPlan.ExecTimes",
        scopedSlots: {
          customRender: "ExecTimes",
          title: "TaskPlan.ExecTimes"
        },
        dataIndex: "ExecuteTimes"
      }, {
        width: "10%",
        slotName: "dataModel.modelTableOpt",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }],
      DataTypeList: [{
        name: this.$t("dataModel.static.DataTypeBool"),
        value: 2
      }, {
        name: this.$t("dataModel.static.DataTypeBit"),
        value: 3
      }, {
        name: this.$t("dataModel.static.DataTypeInt"),
        value: 1
      }, {
        name: this.$t("dataModel.static.DataTypeDouble"),
        value: 4
      }],
      supportDeviceList: [],
      dataSource: [],
      reportTempleteList: [],
      scriptList: [],
      selectedRows: [],
      addVisible: false,
      error: "",
      editUuid: "",
      editVisible: false,
      PlanForm: this.$form.createForm(this),
      editForm: this.$form.createForm(this),
      textAreValue: "",
      that: this,
      value: 1
    };
  },
  components: {
    deviceDataModel: module_4.a
  },
  authorize: {
    AddTaskPlan: "add",
    EditTaskPlan: "edit",
    DelDeviceList: "edit",
    deleteRecord: "delete"
  },
  filters: {
    formatDate: function (param79) {
      return module_19.a(param79, "yyyy-MM-dd hh:mm:ss");
    },
    TaskPlanFilters: function (param81, param82) {
      var local83 = param81,
        local84 = "";
      try {
        for (var local85 = (local83 = local83.split(" "))[5].split(","), local86 = 0; local86 < local85.length; local86++) for (var local87 = 0; local87 < param82.TaskExecPlanList.length; local87++) parseInt(local85[local86]) == param82.TaskExecPlanList[local87].value && (local84 = local84 + param82.$t(param82.TaskExecPlanList[local87].name) + ",");
        local84 = local84 + local83[2] + ":" + local83[1] + ":" + local83[0];
      } catch (local95) {
        local84 = param81;
      }
      return local84;
    }
  },
  mounted: function () {
    this.GetReportTempletes();
    this.GetSQLReportTemplates();
    this.dataSource = [];
    this.getTaskList();
    this.GetScriptList();
  },
  activated: function () {
    this._hasBeenActivated && (this.dataSource = [], this.getTaskList(), this.GetScriptList());
    this._hasBeenActivated = true;
  },
  created: function () {},
  methods: {
    GetScriptList: function () {
      var vm97 = this;
      this.scriptList = [];
      module_21.e().then(function (param99) {
        vm97.refIconLoading = false;
        param99.data.code == 200 ? (vm97.scriptList = param99.data.list, vm97.addVisible = false) : param99.data.code == 2001 ? vm97.$message.error(vm97.$t("displayModel.ModelExist"), 3) : param99.data.code == 2003 && vm97.$message.error(vm97.$t("displayModel.AddModelFailed"), 3);
      });
    },
    GetReportTempletes: function () {
      var vm101 = this;
      vm101.loading = true;
      this.reportTempleteList = [];
      module_20.d().then(function (param103) {
        vm101.loading = false;
        param103.data.code == 0 && (null == param103.data.list ? vm101.reportTempleteList = [] : vm101.reportTempleteList = param103.data.list);
      }).finally(function (param105) {
        vm101.loading = false;
      });
    },
    onClose: function () {
      this.addVisible = false;
    },
    DelDeviceList: function (param107) {
      this.SetDeviceList.splice(param107, 1);
    },
    AddDeviceList: function () {
      this.SetDeviceList.push({
        deviceSN: "",
        dataName: "",
        DataSN: "",
        Value: ""
      });
    },
    refresh: function () {
      this.refIconLoading = true;
      this.getTaskList();
    },
    ChargeTaskContent: function (param109) {
      this.TaskContent = param109;
    },
    onChangeStatus: function (param111, param112) {
      var vm113 = this;
      param112.Status = param111 ? 1 : 0;
      fn15({
        uuid: param112.TaskUuid,
        data: param112
      }).then(function (param117) {
        param117.data.code == 200 ? (vm113.getTaskList(), vm113.$message.success(vm113.$t("dataModel.static.EditSuccess"), 3)) : vm113.$message.error(vm113.$t("dataModel.static.EditFailed"), 3);
      });
    },
    GoToEdit: function (param119) {
      var vm120 = this;
      if (this.isEdit = true, this.addVisible = true, this.taskStatus = param119.Status, vm120.EditUUid = param119.TaskUuid, vm120.TaskExecPlan = [], vm120.SetDeviceList = [], "" == param119.SetDeviceList) vm120.SetDeviceList = [];else try {
        vm120.SetDeviceList = JSON.parse(param119.SetDeviceList);
      } catch (local133) {
        vm120.SetDeviceList = [];
      }
      var local121 = "";
      if (param119.TaskType == 1) {
        vm120.TaskExecPlan.push(7);
        local121 = param119.CronExpression;
      } else {
        var local122 = (param119.CronExpression || "").trim().split(/\s+/);
        if (local122.length >= 6) {
          for (var local123 = local122[5].split(","), local124 = 0; local124 < local123.length; local124++) {
            var local125 = parseInt(local123[local124]);
            !isNaN(local125) && local125 >= 0 && local125 <= 6 && vm120.TaskExecPlan.push(local125);
          }
          local121 = local6()(local122[2] + ":" + local122[1] + ":" + local122[0], "HH:mm:ss");
        }
      }
      if (vm120.TaskContent = param119.TaskContent, vm120.TaskContent == 5) try {
        vm120.reportTemplete = JSON.parse(param119.ReportTempleteList);
      } catch (local135) {
        vm120.reportTemplete = [];
      } else {
        if (vm120.TaskContent == 6) try {
          vm120.scriptListSave = JSON.parse(param119.ScriptList);
        } catch (local137) {
          vm120.scriptListSave = [];
        } else {
          if (vm120.TaskContent == 9) try {
            vm120.SQLReportTemplate = JSON.parse(param119.SQLReportTempleteList);
          } catch (local139) {
            vm120.SQLReportTemplate = [];
          }
        }
      }
      setTimeout(function () {
        vm120.PlanForm.setFieldsValue({
          TaskName: param119.TaskName,
          TaskTime: local121,
          TaskContent: param119.TaskContent,
          Description: param119.Description
        });
        vm120.TaskContent != 3 && vm120.TaskContent != 4 || vm120.PlanForm.setFieldsValue({
          HistoryKeepDay: param119.KeepHistoryDay.toString()
        });
        vm120.TaskContent == 7 && vm120.PlanForm.setFieldsValue({
          CheckVideoSize: param119.MaxDirSize.toString(),
          KeepVideoDays: param119.MinFileAge.toString()
        });
      }, 200);
    },
    EditTaskPlan: function () {
      var vm141 = this;
      this.PlanForm.validateFields(function (param143) {
        if (!param143) {
          var record144 = {
            uuid: vm141.EditUUid,
            data: {
              TaskName: vm141.PlanForm.getFieldValue("TaskName"),
              TaskContent: vm141.PlanForm.getFieldValue("TaskContent"),
              Description: vm141.PlanForm.getFieldValue("Description"),
              Status: vm141.taskStatus
            }
          };
          if (vm141.TaskExecPlan.includes(7)) {
            record144.data.CronExpression = vm141.PlanForm.getFieldValue("TaskTime");
            record144.data.TaskType = 1;
          } else {
            var local145 = local6()(vm141.PlanForm.getFieldValue("TaskTime")).format("HH:mm:ss");
            if ((local145 = local145.split(":")).length != 3) return;
            var local146 = local145[2] + " " + local145[1] + " " + local145[0] + " * *";
            vm141.TaskExecPlan.length == 0 ? local146 += " ?" : local146 = local146 + " " + vm141.TaskExecPlan.join(",");
            record144.data.CronExpression = local146;
            record144.data.TaskType = 2;
          }
          if (vm141.TaskContent == 2 && vm141.SetDeviceList.length == 0) return void vm141.$message.error(vm141.$t("TaskPlan.SetValueEmpty"), 3);
          if (record144.data.SetDeviceList = JSON.stringify(vm141.SetDeviceList), (vm141.TaskContent == 3 || vm141.TaskContent == 4) && (record144.data.KeepHistoryDay = parseInt(vm141.PlanForm.getFieldValue("HistoryKeepDay")), record144.data.KeepHistoryDay <= 0)) return void vm141.$message.error(vm141.$t("TaskPlan.KeepDayError"), 3);
          if (vm141.TaskContent == 5) {
            if (vm141.reportTemplete.length <= 0) return void vm141.$message.error(vm141.$t("TaskPlan.ReportTempleteEmpty"), 3);
            record144.data.ReportTempleteList = JSON.stringify(vm141.reportTemplete);
          }
          if (vm141.TaskContent == 6) {
            if (vm141.scriptListSave.length <= 0) return void vm141.$message.error(vm141.$t("TaskPlan.ReportTempleteEmpty"), 3);
            record144.data.ScriptList = JSON.stringify(vm141.scriptListSave);
          }
          if (vm141.TaskContent == 7 && (record144.data.MaxDirSize = parseInt(vm141.PlanForm.getFieldValue("CheckVideoSize")), record144.data.MinFileAge = parseInt(vm141.PlanForm.getFieldValue("KeepVideoDays"))), vm141.TaskContent == 9) {
            if (vm141.SQLReportTemplate.length <= 0) return void vm141.$message.error(vm141.$t("TaskPlan.ReportTempleteEmpty"), 3);
            record144.data.SQLReportTempleteList = JSON.stringify(vm141.SQLReportTemplate);
          }
          fn15(record144).then(function (param151) {
            param151.data.code == 200 ? (vm141.getTaskList(), vm141.addVisible = false, vm141.isEdit = false, vm141.$message.success(vm141.$t("dataModel.static.EditSuccess"), 3)) : vm141.$message.error(vm141.$t("dataModel.static.EditFailed"), 3);
          });
        }
      });
    },
    getTaskList: function () {
      var vm153 = this;
      fn17().then(function (param155) {
        vm153.refIconLoading = false;
        param155.data.code == 200 ? vm153.dataSource = param155.data.list : param155.data.code == 2004 ? vm153.$message.error(vm153.$t("displayModel.modelHavedBind"), 3) : vm153.$message.error(vm153.$t("displayModel.DelModelFailed"), 3);
      });
    },
    AddTaskPlan: function () {
      var vm157 = this;
      this.isEdit = false;
      this.PlanForm.validateFields(function (param159) {
        if (!param159) {
          var record160 = {
            TaskName: vm157.PlanForm.getFieldValue("TaskName"),
            TaskContent: vm157.PlanForm.getFieldValue("TaskContent"),
            Description: vm157.PlanForm.getFieldValue("Description")
          };
          if (vm157.TaskExecPlan.includes(7)) {
            record160.CronExpression = vm157.PlanForm.getFieldValue("TaskTime");
            record160.TaskType = 1;
          } else {
            var local161 = local6()(vm157.PlanForm.getFieldValue("TaskTime")).format("HH:mm:ss");
            if ((local161 = local161.split(":")).length != 3) return;
            var local162 = local161[2] + " " + local161[1] + " " + local161[0] + " * *";
            vm157.TaskExecPlan.length == 0 ? local162 += " ?" : local162 = local162 + " " + vm157.TaskExecPlan.join(",");
            record160.CronExpression = local162;
            record160.TaskType = 2;
          }
          if (vm157.TaskContent == 2 && vm157.SetDeviceList.length == 0) return void vm157.$message.error(vm157.$t("TaskPlan.SetValueEmpty"), 3);
          if (record160.SetDeviceList = JSON.stringify(vm157.SetDeviceList), vm157.TaskContent == 3 || vm157.TaskContent == 4) {
            if (record160.KeepHistoryDay = parseInt(vm157.PlanForm.getFieldValue("HistoryKeepDay")), record160.KeepHistoryDay <= 0) return void vm157.$message.error(vm157.$t("TaskPlan.KeepDayError"), 3);
          } else {
            if (vm157.TaskContent == 5) {
              if (vm157.reportTemplete.length <= 0) return void vm157.$message.error(vm157.$t("TaskPlan.ReportTempleteEmpty"), 3);
              record160.ReportTempleteList = JSON.stringify(vm157.reportTemplete);
            } else {
              if (vm157.TaskContent == 6) {
                if (vm157.scriptListSave.length <= 0) return void vm157.$message.error(vm157.$t("TaskPlan.ScriptEmpty"), 3);
                record160.ScriptList = JSON.stringify(vm157.scriptListSave);
              } else {
                if (vm157.TaskContent == 7) {
                  record160.MaxDirSize = parseInt(vm157.PlanForm.getFieldValue("CheckVideoSize"));
                  record160.MinFileAge = parseInt(vm157.PlanForm.getFieldValue("KeepVideoDays"));
                } else {
                  if (vm157.TaskContent == 9) {
                    if (vm157.SQLReportTemplate.length <= 0) return void vm157.$message.error(vm157.$t("TaskPlan.ReportTempleteEmpty"), 3);
                    record160.SQLReportTempleteList = JSON.stringify(vm157.SQLReportTemplate);
                  }
                }
              }
            }
          }
          fn11(record160).then(function (param167) {
            param167.data.code == 2002 ? (vm157.getTaskList(), vm157.addVisible = false, vm157.$message.success(vm157.$t("displayModel.AddModelSuccess"), 3)) : param167.data.code == 2001 ? vm157.$message.error(vm157.$t("TaskPlan.AddExist"), 3) : -3 == param167.data.code ? vm157.$message.error(vm157.$t("TaskPlan.AddExFailed"), 3) : vm157.$message.error(vm157.$t("TaskPlan.AddFailed"), 3);
          });
        }
      });
    },
    ShowDeviceDataModel: function (param169, param170) {
      this.$refs.deviceDataModel.showDataModal();
    },
    deleteRecord: function (param173) {
      var vm174 = this;
      fn13({
        TaskUuid: param173
      }).then(function (param177) {
        vm174.refIconLoading = false;
        param177.data.code == 200 ? (vm174.getTaskList(), vm174.$message.success(vm174.$t("displayModel.DelModelSuccess"), 3)) : vm174.$message.error(vm174.$t("displayModel.DelModelFailed"), 3);
      });
    },
    onSelectData: function (param179) {
      -1 == param179.DeviceType ? (this.SetDeviceList[this.SelectDeviceIndex].Value = "", this.SetDeviceList[this.SelectDeviceIndex].deviceSN = param179.DeviceSN, this.SetDeviceList[this.SelectDeviceIndex].dataName = param179.DeviceName + "\\" + param179.name, this.SetDeviceList[this.SelectDeviceIndex].DataSN = param179.uuid) : this.$message.error(this.$t("TaskPlan.SelectError"), 3);
    },
    GetSQLReportTemplates: function () {
      var vm181 = this;
      vm181.loading = true;
      this.SqlTemplateSource = [];
      module_22.e().then(function (param183) {
        vm181.loading = false;
        param183.data.code == 0 && (null == param183.data.list ? vm181.SqlTemplateSource = [] : vm181.SqlTemplateSource = param183.data.list);
      }).finally(function (param185) {
        vm181.loading = false;
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-ecf3f2d0.css"></style>
