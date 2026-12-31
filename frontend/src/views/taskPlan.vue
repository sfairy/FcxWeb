<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true,isEdit=false; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="TaskName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
            <template #CronExpression="slotScope, slotData">
              <div>
                <template v-if="1==slotData.TaskType">
                  <div>
                    {{ slotScope }}</div>
                  </template>
                  <template v-else>
                    <div>
                      {{ slotScope | TaskPlanFilters(that) }}</div>
                    </template>
                  </div>
                </template>
                <template #ExecPrvTime="slotScope">
                  <div>
                    {{ slotScope | formatDate }}</div>
                  </template>
                  <template #TaskStatus="slotScope, slotData">
                    <div>
                      <a-switch :checked="0!=slotScope" @change="(event) => { return onChangeStatus(event,slotData); }">
                        <a-icon type="check" slot="checkedChildren">
                        </a-icon>
                        <a-icon type="close" slot="unCheckedChildren">
                        </a-icon>
                      </a-switch>
                    </div>
                  </template>
                  <template #TaskContent="slotScope">
                    <div>
                      <template v-for="(item, index) in supportTaskList">
                        <template v-if="item.value==slotScope">
                          <span class="highlight" :key="index">
                            {{ $t(item.name) }}</span>
                          </template>
                        </template>
                      </div>
                    </template>
                    <template #action="slotScope, slotData">
                      <div>
                        <a style="color: #13C2C2" @click="GoToEdit(slotData)">
                          <a-icon type="edit">
                          </a-icon>
                          {{ $t('dataModel.modelDetail') }}</a>
                          |
                          <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.TaskUuid)">
                            <a-icon style="color: red" type="question-circle-o" slot="icon">
                            </a-icon>
                            <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                            </a-icon>
                            <a style="color: #eb2f96">
                              {{ $t('dataModel.delete') }}</a>
                            </a-popconfirm>
                          </div>
                        </template>
                      </a-table>
                    </a-spin>
                    <a-drawer :title="isEdit?$t('TaskPlan.TaskEdit'):$t('TaskPlan.AddTaskTitle')" :width="720" :zIndex="900" :visible="addVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                      <a-form :form="PlanForm" layout="vertical">
                        <a-row :gutter="16">
                          <a-col :span="12">
                            <a-form-item :label="$t('TaskPlan.TaskName')">
                              <a-input autocomplete="autocomplete" v-decorator="['TaskName',{rules:[{required:true,message:$t('TaskPlan.TaskName'),whitespace:true}]}]">
                              </a-input>
                            </a-form-item>
                          </a-col>
                          <a-col :span="12">
                            <a-form-item :label="$t('TaskPlan.TaskContent')">
                              <a-select autocomplete="autocomplete" v-decorator="['TaskContent',{rules:[{required:true,type:'number',message:$t('TaskPlan.TaskContent'),whitespace:true}]}]" @change="ChargeTaskContent">
                                <template v-for="(item, index) in supportTaskList">
                                  <a-select-option :value="item.value" :key="index">
                                    {{ $t(item.name) }}</a-select-option>
                                  </template>
                                </a-select>
                              </a-form-item>
                            </a-col>
                          </a-row>
                          <a-form-item :label="$t('TaskPlan.TaskExecPlan')">
                            <a-row :gutter="16">
                              <a-col :span="12">
                                <a-select class="task-exec-plan-select" mode="multiple" :allowClear="true" v-model="TaskExecPlan">
                                  <template v-for="(item, index) in TaskExecPlanList">
                                    <a-select-option :value="item.value" :key="index">
                                      {{ $t(item.name) }}</a-select-option>
                                    </template>
                                  </a-select>
                                </a-col>
                                <template v-if="TaskExecPlan.includes(7)">
                                  <a-col :span="12">
                                    <a-tooltip>
                                      <template slot="title">
                                        {{ $t('TaskPlan.CronExplain') }}</template>
                                        <a-input style="width: 100%" v-decorator="['TaskTime',{rules:[{required:true,message:$t('TaskPlan.TaskExecPlan')}]}]">
                                        </a-input>
                                      </a-tooltip>
                                    </a-col>
                                  </template>
                                  <template v-else>
                                    <a-col :span="12">
                                      <a-time-picker style="width: 100%" v-decorator="['TaskTime',{rules:[{required:true,message:$t('TaskPlan.TaskExecPlan')}]}]">
                                      </a-time-picker>
                                    </a-col>
                                  </template>
                                </a-row>
                              </a-form-item>
                              <template v-if="3==TaskContent||4==TaskContent">
                                <a-row :gutter="16">
                                  <a-col :span="12">
                                    <a-form-item :label="$t('TaskPlan.HistoryKeepDay')">
                                      <a-input autocomplete="autocomplete" v-decorator="['HistoryKeepDay',{rules:[{required:true,message:$t('TaskPlan.HistoryKeepDay'),whitespace:true}]}]">
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </template>
                              <template v-if="2==TaskContent">
                                <a-row :gutter="16">
                                  <a-button type="link" icon="plus" @click="AddDeviceList">
                                    {{ $t('TaskPlan.TaskAddSetData') }}</a-button>
                                    <template v-for="(item, index) in SetDeviceList">
                                      <a-col :span="24" :key="index">
                                        <a-col :span="12">
                                          <a-form-item :label="$t('dataModel.CustomData.DataFrom')">
                                            <a-input v-model="item.dataName">
                                              <a-tooltip placement="top" slot="addonAfter">
                                                <template slot="title">
                                                  <span>
                                                    {{ $t('displayConfig.Properties.SelectValue') }}</span>
                                                  </template>
                                                  <icon-font type="icon-xuanzeshuju" @click="(event) => { ShowDeviceDataModel(),SelectDeviceIndex=index; }">
                                                  </icon-font>
                                                </a-tooltip>
                                              </a-input>
                                            </a-form-item>
                                          </a-col>
                                          <a-col :span="10">
                                            <a-form-item :label="$t('TaskPlan.SetValue')">
                                              <a-input autocomplete="autocomplete" v-model="item.Value">
                                              </a-input>
                                            </a-form-item>
                                          </a-col>
                                          <a-col :span="2">
                                            <a-form-item :label="$t('tableCommon.operation')">
                                              <icon-font style="margin-top: 5px; font-size: 20px" type="icon-shanchu" @click="DelDeviceList(index)">
                                              </icon-font>
                                            </a-form-item>
                                          </a-col>
                                        </a-col>
                                      </template>
                                    </a-row>
                                  </template>
                                  <template v-if="5==TaskContent">
                                    <a-row :gutter="16">
                                      <a-col :span="12">
                                        <a-form-item :label="$t('TaskPlan.ReportTemplete')">
                                          <a-select mode="multiple" :allowClear="true" v-model="reportTemplete">
                                            <template v-for="(item, index) in reportTempleteList">
                                              <a-select-option :value="item.Uuid" :key="index">
                                                {{ $t(item.Name) }}</a-select-option>
                                              </template>
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                      </a-row>
                                    </template>
                                    <template v-if="6==TaskContent">
                                      <a-row :gutter="16">
                                        <a-col :span="12">
                                          <a-form-item :label="$t('TaskPlan.scriptList')">
                                            <a-select mode="multiple" :allowClear="true" v-model="scriptListSave">
                                              <template v-for="(item, index) in scriptList">
                                                <a-select-option :value="item.ScriptUuid" :key="index">
                                                  {{ $t(item.ScriptName) }}</a-select-option>
                                                </template>
                                              </a-select>
                                            </a-form-item>
                                          </a-col>
                                        </a-row>
                                      </template>
                                      <template v-if="7==TaskContent">
                                        <a-row :gutter="16">
                                          <a-col :span="12">
                                            <a-form-item :label="$t('TaskPlan.CheckVideoSize')">
                                              <a-input autocomplete="autocomplete" v-decorator="['CheckVideoSize',{rules:[{required:true,message:$t('TaskPlan.CheckVideoSize'),whitespace:true}]}]">
                                              </a-input>
                                            </a-form-item>
                                          </a-col>
                                          <a-col :span="12">
                                            <a-form-item :label="$t('TaskPlan.KeepVideoDays')">
                                              <a-input autocomplete="autocomplete" v-decorator="['KeepVideoDays',{rules:[{required:true,message:$t('TaskPlan.KeepVideoDays'),whitespace:true}]}]">
                                              </a-input>
                                            </a-form-item>
                                          </a-col>
                                        </a-row>
                                      </template>
                                      <template v-if="9==TaskContent">
                                        <a-row :gutter="16">
                                          <a-col :span="12">
                                            <a-form-item :label="$t('TaskPlan.SQLReportTemplate')">
                                              <a-select mode="multiple" :allowClear="true" v-model="SQLReportTemplate">
                                                <template v-for="(item, index) in SqlTemplateSource">
                                                  <a-select-option :value="item.Uuid" :key="index">
                                                    {{ $t(item.Name) }}</a-select-option>
                                                  </template>
                                                </a-select>
                                              </a-form-item>
                                            </a-col>
                                          </a-row>
                                        </template>
                                        <a-row :gutter="16">
                                          <a-col :span="24">
                                            <a-form-item :label="$t('dataModel.modelDec')">
                                              <a-textarea autocomplete="autocomplete" v-decorator="['Description',{rules:[{required:true,message:$t('dataModel.modelDec'),whitespace:true}]}]">
                                              </a-textarea>
                                            </a-form-item>
                                          </a-col>
                                        </a-row>
                                      </a-form>
                                      <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                        <template v-if="!(isEdit)">
                                          <a-button :style="{marginRight:'8px'}" type="primary" @click="AddTaskPlan()">
                                            {{ $t('TaskPlan.TaskAdd') }}</a-button>
                                          </template>
                                          <template v-if="isEdit">
                                            <a-button :style="{marginRight:'8px'}" type="primary" @click="EditTaskPlan()">
                                              {{ $t('TaskPlan.TaskEdit') }}</a-button>
                                            </template>
                                            <a-button @click="onClose">
                                              {{ $t('device.CancelButton') }}</a-button>
                                            </div>
                                          </a-drawer>
                                          <device-data-model ref="deviceDataModel" @onSelectDataModel="onSelectData">
                                          </device-data-model>
                                        </a-card>
</template>

<script>import DeviceDataModelComponent from "@/components/device/deviceDataModel.vue";
import moment from "moment";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as routes from "@/constants/routes.js";
import * as request2 from "@/api/services/request.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as reportTemplateApi from "@/api/services/reportTemplateApi.js";
import * as scriptApi from "@/api/services/scriptApi.js";
import * as sqlReportApi from "@/api/services/sqlReportApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = moment;
function resolveValue(itemValue) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5(currentValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.TASKPLANAADD, request2.httpMethods.POST, currentValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
function resolveValue2(fieldValue) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6(entryValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.TASKPLANDEL, request2.httpMethods.POST, entryValue));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue6);
  }))).apply(this, arguments);
}
function resolveValue3(dataValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7(optionValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.TASKPLANEDIT, request2.httpMethods.POST, optionValue));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue7);
  }))).apply(this, arguments);
}
function resolveValue4() {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8() {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.TASKPLANLIST, request2.httpMethods.POST));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue8);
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
    deviceDataModel: DeviceDataModelComponent
  },
  authorize: {
    AddTaskPlan: "add",
    EditTaskPlan: "edit",
    DelDeviceList: "edit",
    deleteRecord: "delete"
  },
  filters: {
    formatDate: function (inputValue) {
      return dateFormat.formatDateTimeValue(inputValue, "yyyy-MM-dd hh:mm:ss");
    },
    TaskPlanFilters: function (resultValue, taskExecPlanListValue) {
      var localValue = resultValue,
        textValue = "";
      try {
        for (var derivedList = (localValue = localValue.split(" "))[5].split(","), numericValue = 0; numericValue < derivedList.length; numericValue++) for (var numericValue2 = 0; numericValue2 < taskExecPlanListValue.TaskExecPlanList.length; numericValue2++) parseInt(derivedList[numericValue]) == taskExecPlanListValue.TaskExecPlanList[numericValue2].value && (textValue = textValue + taskExecPlanListValue.$t(taskExecPlanListValue.TaskExecPlanList[numericValue2].name) + ",");
        textValue = textValue + localValue[2] + ":" + localValue[1] + ":" + localValue[0];
      } catch (localValue2) {
        textValue = resultValue;
      }
      return textValue;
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
      var componentInstance = this;
      this.scriptList = [];
      scriptApi.getScriptList().then(function (response) {
        componentInstance.refIconLoading = false;
        response.data.code == 200 ? (componentInstance.scriptList = response.data.list, componentInstance.addVisible = false) : response.data.code == 2001 ? componentInstance.$message.error(componentInstance.$t("displayModel.ModelExist"), 3) : response.data.code == 2003 && componentInstance.$message.error(componentInstance.$t("displayModel.AddModelFailed"), 3);
      });
    },
    GetReportTempletes: function () {
      var componentInstance2 = this;
      componentInstance2.loading = true;
      this.reportTempleteList = [];
      reportTemplateApi.getReportTemplete().then(function (response2) {
        componentInstance2.loading = false;
        response2.data.code == 0 && (null == response2.data.list ? componentInstance2.reportTempleteList = [] : componentInstance2.reportTempleteList = response2.data.list);
      }).finally(function (selectedValue) {
        componentInstance2.loading = false;
      });
    },
    onClose: function () {
      this.addVisible = false;
    },
    DelDeviceList: function (cellValue) {
      this.SetDeviceList.splice(cellValue, 1);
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
    ChargeTaskContent: function (rowValue) {
      this.TaskContent = rowValue;
    },
    onChangeStatus: function (payloadValue, statusValue) {
      var componentInstance3 = this;
      statusValue.Status = payloadValue ? 1 : 0;
      resolveValue3({
        uuid: statusValue.TaskUuid,
        data: statusValue
      }).then(function (response3) {
        response3.data.code == 200 ? (componentInstance3.getTaskList(), componentInstance3.$message.success(componentInstance3.$t("dataModel.static.EditSuccess"), 3)) : componentInstance3.$message.error(componentInstance3.$t("dataModel.static.EditFailed"), 3);
      });
    },
    GoToEdit: function (statusValue2) {
      var componentInstance4 = this;
      if (this.isEdit = true, this.addVisible = true, this.taskStatus = statusValue2.Status, componentInstance4.EditUUid = statusValue2.TaskUuid, componentInstance4.TaskExecPlan = [], componentInstance4.SetDeviceList = [], "" == statusValue2.SetDeviceList) componentInstance4.SetDeviceList = [];else try {
        componentInstance4.SetDeviceList = JSON.parse(statusValue2.SetDeviceList);
      } catch (localValue3) {
        componentInstance4.SetDeviceList = [];
      }
      var textValue2 = "";
      if (statusValue2.TaskType == 1) {
        componentInstance4.TaskExecPlan.push(7);
        textValue2 = statusValue2.CronExpression;
      } else {
        var derivedList2 = (statusValue2.CronExpression || "").trim().split(/\s+/);
        if (derivedList2.length >= 6) {
          for (var derivedList3 = derivedList2[5].split(","), numericValue3 = 0; numericValue3 < derivedList3.length; numericValue3++) {
            var numericValue4 = parseInt(derivedList3[numericValue3]);
            !isNaN(numericValue4) && numericValue4 >= 0 && numericValue4 <= 6 && componentInstance4.TaskExecPlan.push(numericValue4);
          }
          textValue2 = computedValue.a(derivedList2[2] + ":" + derivedList2[1] + ":" + derivedList2[0], "HH:mm:ss");
        }
      }
      if (componentInstance4.TaskContent = statusValue2.TaskContent, componentInstance4.TaskContent == 5) try {
        componentInstance4.reportTemplete = JSON.parse(statusValue2.ReportTempleteList);
      } catch (localValue4) {
        componentInstance4.reportTemplete = [];
      } else {
        if (componentInstance4.TaskContent == 6) try {
          componentInstance4.scriptListSave = JSON.parse(statusValue2.ScriptList);
        } catch (localValue5) {
          componentInstance4.scriptListSave = [];
        } else {
          if (componentInstance4.TaskContent == 9) try {
            componentInstance4.SQLReportTemplate = JSON.parse(statusValue2.SQLReportTempleteList);
          } catch (localValue6) {
            componentInstance4.SQLReportTemplate = [];
          }
        }
      }
      setTimeout(function () {
        componentInstance4.PlanForm.setFieldsValue({
          TaskName: statusValue2.TaskName,
          TaskTime: textValue2,
          TaskContent: statusValue2.TaskContent,
          Description: statusValue2.Description
        });
        componentInstance4.TaskContent != 3 && componentInstance4.TaskContent != 4 || componentInstance4.PlanForm.setFieldsValue({
          HistoryKeepDay: statusValue2.KeepHistoryDay.toString()
        });
        componentInstance4.TaskContent == 7 && componentInstance4.PlanForm.setFieldsValue({
          CheckVideoSize: statusValue2.MaxDirSize.toString(),
          KeepVideoDays: statusValue2.MinFileAge.toString()
        });
      }, 200);
    },
    EditTaskPlan: function () {
      var componentInstance5 = this;
      this.PlanForm.validateFields(function (valueA) {
        if (!valueA) {
          var uuidRecord = {
            uuid: componentInstance5.EditUUid,
            data: {
              TaskName: componentInstance5.PlanForm.getFieldValue("TaskName"),
              TaskContent: componentInstance5.PlanForm.getFieldValue("TaskContent"),
              Description: componentInstance5.PlanForm.getFieldValue("Description"),
              Status: componentInstance5.taskStatus
            }
          };
          if (componentInstance5.TaskExecPlan.includes(7)) {
            uuidRecord.data.CronExpression = componentInstance5.PlanForm.getFieldValue("TaskTime");
            uuidRecord.data.TaskType = 1;
          } else {
            var formattedText = computedValue.a(componentInstance5.PlanForm.getFieldValue("TaskTime")).format("HH:mm:ss");
            if ((formattedText = formattedText.split(":")).length != 3) return;
            var combinedText = formattedText[2] + " " + formattedText[1] + " " + formattedText[0] + " * *";
            componentInstance5.TaskExecPlan.length == 0 ? combinedText += " ?" : combinedText = combinedText + " " + componentInstance5.TaskExecPlan.join(",");
            uuidRecord.data.CronExpression = combinedText;
            uuidRecord.data.TaskType = 2;
          }
          if (componentInstance5.TaskContent == 2 && componentInstance5.SetDeviceList.length == 0) return void componentInstance5.$message.error(componentInstance5.$t("TaskPlan.SetValueEmpty"), 3);
          if (uuidRecord.data.SetDeviceList = JSON.stringify(componentInstance5.SetDeviceList), (componentInstance5.TaskContent == 3 || componentInstance5.TaskContent == 4) && (uuidRecord.data.KeepHistoryDay = parseInt(componentInstance5.PlanForm.getFieldValue("HistoryKeepDay")), uuidRecord.data.KeepHistoryDay <= 0)) return void componentInstance5.$message.error(componentInstance5.$t("TaskPlan.KeepDayError"), 3);
          if (componentInstance5.TaskContent == 5) {
            if (componentInstance5.reportTemplete.length <= 0) return void componentInstance5.$message.error(componentInstance5.$t("TaskPlan.ReportTempleteEmpty"), 3);
            uuidRecord.data.ReportTempleteList = JSON.stringify(componentInstance5.reportTemplete);
          }
          if (componentInstance5.TaskContent == 6) {
            if (componentInstance5.scriptListSave.length <= 0) return void componentInstance5.$message.error(componentInstance5.$t("TaskPlan.ReportTempleteEmpty"), 3);
            uuidRecord.data.ScriptList = JSON.stringify(componentInstance5.scriptListSave);
          }
          if (componentInstance5.TaskContent == 7 && (uuidRecord.data.MaxDirSize = parseInt(componentInstance5.PlanForm.getFieldValue("CheckVideoSize")), uuidRecord.data.MinFileAge = parseInt(componentInstance5.PlanForm.getFieldValue("KeepVideoDays"))), componentInstance5.TaskContent == 9) {
            if (componentInstance5.SQLReportTemplate.length <= 0) return void componentInstance5.$message.error(componentInstance5.$t("TaskPlan.ReportTempleteEmpty"), 3);
            uuidRecord.data.SQLReportTempleteList = JSON.stringify(componentInstance5.SQLReportTemplate);
          }
          resolveValue3(uuidRecord).then(function (response4) {
            response4.data.code == 200 ? (componentInstance5.getTaskList(), componentInstance5.addVisible = false, componentInstance5.isEdit = false, componentInstance5.$message.success(componentInstance5.$t("dataModel.static.EditSuccess"), 3)) : componentInstance5.$message.error(componentInstance5.$t("dataModel.static.EditFailed"), 3);
          });
        }
      });
    },
    getTaskList: function () {
      var componentInstance6 = this;
      resolveValue4().then(function (response5) {
        componentInstance6.refIconLoading = false;
        response5.data.code == 200 ? componentInstance6.dataSource = response5.data.list : response5.data.code == 2004 ? componentInstance6.$message.error(componentInstance6.$t("displayModel.modelHavedBind"), 3) : componentInstance6.$message.error(componentInstance6.$t("displayModel.DelModelFailed"), 3);
      });
    },
    AddTaskPlan: function () {
      var componentInstance7 = this;
      this.isEdit = false;
      this.PlanForm.validateFields(function (valueB) {
        if (!valueB) {
          var taskNameRecord = {
            TaskName: componentInstance7.PlanForm.getFieldValue("TaskName"),
            TaskContent: componentInstance7.PlanForm.getFieldValue("TaskContent"),
            Description: componentInstance7.PlanForm.getFieldValue("Description")
          };
          if (componentInstance7.TaskExecPlan.includes(7)) {
            taskNameRecord.CronExpression = componentInstance7.PlanForm.getFieldValue("TaskTime");
            taskNameRecord.TaskType = 1;
          } else {
            var formattedText2 = computedValue.a(componentInstance7.PlanForm.getFieldValue("TaskTime")).format("HH:mm:ss");
            if ((formattedText2 = formattedText2.split(":")).length != 3) return;
            var combinedText2 = formattedText2[2] + " " + formattedText2[1] + " " + formattedText2[0] + " * *";
            componentInstance7.TaskExecPlan.length == 0 ? combinedText2 += " ?" : combinedText2 = combinedText2 + " " + componentInstance7.TaskExecPlan.join(",");
            taskNameRecord.CronExpression = combinedText2;
            taskNameRecord.TaskType = 2;
          }
          if (componentInstance7.TaskContent == 2 && componentInstance7.SetDeviceList.length == 0) return void componentInstance7.$message.error(componentInstance7.$t("TaskPlan.SetValueEmpty"), 3);
          if (taskNameRecord.SetDeviceList = JSON.stringify(componentInstance7.SetDeviceList), componentInstance7.TaskContent == 3 || componentInstance7.TaskContent == 4) {
            if (taskNameRecord.KeepHistoryDay = parseInt(componentInstance7.PlanForm.getFieldValue("HistoryKeepDay")), taskNameRecord.KeepHistoryDay <= 0) return void componentInstance7.$message.error(componentInstance7.$t("TaskPlan.KeepDayError"), 3);
          } else {
            if (componentInstance7.TaskContent == 5) {
              if (componentInstance7.reportTemplete.length <= 0) return void componentInstance7.$message.error(componentInstance7.$t("TaskPlan.ReportTempleteEmpty"), 3);
              taskNameRecord.ReportTempleteList = JSON.stringify(componentInstance7.reportTemplete);
            } else {
              if (componentInstance7.TaskContent == 6) {
                if (componentInstance7.scriptListSave.length <= 0) return void componentInstance7.$message.error(componentInstance7.$t("TaskPlan.ScriptEmpty"), 3);
                taskNameRecord.ScriptList = JSON.stringify(componentInstance7.scriptListSave);
              } else {
                if (componentInstance7.TaskContent == 7) {
                  taskNameRecord.MaxDirSize = parseInt(componentInstance7.PlanForm.getFieldValue("CheckVideoSize"));
                  taskNameRecord.MinFileAge = parseInt(componentInstance7.PlanForm.getFieldValue("KeepVideoDays"));
                } else {
                  if (componentInstance7.TaskContent == 9) {
                    if (componentInstance7.SQLReportTemplate.length <= 0) return void componentInstance7.$message.error(componentInstance7.$t("TaskPlan.ReportTempleteEmpty"), 3);
                    taskNameRecord.SQLReportTempleteList = JSON.stringify(componentInstance7.SQLReportTemplate);
                  }
                }
              }
            }
          }
          resolveValue(taskNameRecord).then(function (response6) {
            response6.data.code == 2002 ? (componentInstance7.getTaskList(), componentInstance7.addVisible = false, componentInstance7.$message.success(componentInstance7.$t("displayModel.AddModelSuccess"), 3)) : response6.data.code == 2001 ? componentInstance7.$message.error(componentInstance7.$t("TaskPlan.AddExist"), 3) : -3 == response6.data.code ? componentInstance7.$message.error(componentInstance7.$t("TaskPlan.AddExFailed"), 3) : componentInstance7.$message.error(componentInstance7.$t("TaskPlan.AddFailed"), 3);
          });
        }
      });
    },
    ShowDeviceDataModel: function (valueC, valueD) {
      this.$refs.deviceDataModel.showDataModal();
    },
    deleteRecord: function (valueE) {
      var componentInstance8 = this;
      resolveValue2({
        TaskUuid: valueE
      }).then(function (response7) {
        componentInstance8.refIconLoading = false;
        response7.data.code == 200 ? (componentInstance8.getTaskList(), componentInstance8.$message.success(componentInstance8.$t("displayModel.DelModelSuccess"), 3)) : componentInstance8.$message.error(componentInstance8.$t("displayModel.DelModelFailed"), 3);
      });
    },
    onSelectData: function (record) {
      -1 == record.DeviceType ? (this.SetDeviceList[this.SelectDeviceIndex].Value = "", this.SetDeviceList[this.SelectDeviceIndex].deviceSN = record.DeviceSN, this.SetDeviceList[this.SelectDeviceIndex].dataName = record.DeviceName + "\\" + record.name, this.SetDeviceList[this.SelectDeviceIndex].DataSN = record.uuid) : this.$message.error(this.$t("TaskPlan.SelectError"), 3);
    },
    GetSQLReportTemplates: function () {
      var componentInstance9 = this;
      componentInstance9.loading = true;
      this.SqlTemplateSource = [];
      sqlReportApi.getSQLReportTemplete().then(function (response8) {
        componentInstance9.loading = false;
        response8.data.code == 0 && (null == response8.data.list ? componentInstance9.SqlTemplateSource = [] : componentInstance9.SqlTemplateSource = response8.data.list);
      }).finally(function (valueF) {
        componentInstance9.loading = false;
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4647540c.css */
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
  -webkit-animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
  animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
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
.permission-block {
  margin-bottom: 8px;
}
.permission-title {
  margin-bottom: 10px;
  color: #606266;
  font-weight: 500;
}
.menu-permission-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
}
.menu-operation-pane,
.menu-tree-pane {
  max-height: 470px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
}
.menu-tree-pane {
  padding: 8px 8px 8px 4px;
  min-height: 310px;
}
.menu-operation-pane {
  padding: 10px 12px;
  max-height: none;
}
.menu-operation-title {
  margin-bottom: 10px;
  color: #606266;
  font-size: 13px;
  font-weight: 500;
}
.menu-operation-list {
  display: block;
}
.menu-operation-row {
  display: grid;
  grid-template-columns: minmax(120px, 160px) 1fr;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-height: 38px;
  padding: 4px 0;
}
.menu-operation-name {
  min-width: 0;
  overflow: hidden;
  color: #303133;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-operation-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  -webkit-column-gap: 22px;
  -moz-column-gap: 22px;
  column-gap: 22px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.menu-operation-group .ant-checkbox-wrapper {
  margin-left: 0;
  line-height: 24px;
  white-space: nowrap;
}
.device-permission-block {
  height: 100%;
  margin-bottom: 0;
}
.device-permission-tip {
  margin-bottom: 8px;
  color: #909399;
  font-size: 12px;
}
.device-tree-pane {
  height: 430px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 8px 8px 8px 4px;
  background: #fff;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-ecf3f2d0.css */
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
  -webkit-animation: nprogress-spinner-2f3c0900 0.4s linear infinite;
  animation: nprogress-spinner-2f3c0900 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-2f3c0900 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-2f3c0900 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.search {
  margin-bottom: 54px;
}
.ant-form-item,
.ant-row .ant-form-item {
  margin-bottom: 1px;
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
.ant-form-item {
  margin-bottom: 10px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.task-exec-plan-select .ant-select-selection--multiple {
  min-height: 32px;
  max-height: 32px;
}
.task-exec-plan-select .ant-select-selection--multiple .ant-select-selection__rendered {
  height: 30px;
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  -ms-overflow-style: auto;
  scrollbar-width: thin;
  scrollbar-color: #b8c0c8 transparent;
}
.task-exec-plan-select .ant-select-selection--multiple .ant-select-selection__rendered ul {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  width: -webkit-max-content;
  width: -moz-max-content;
  width: max-content;
  max-width: none;
}
.task-exec-plan-select .ant-select-selection--multiple .ant-select-selection__choice {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  min-width: 62px;
  margin-right: 4px;
  padding: 0;
  border: 0;
  background: transparent;
  font-size: 13px;
  white-space: nowrap;
}
.task-exec-plan-select .ant-select-selection--multiple .ant-select-selection__choice__remove {
  margin-left: 2px;
}
.task-exec-plan-select .ant-select-selection--multiple .ant-select-selection__rendered::-webkit-scrollbar {
  width: 3px;
  height: 3px;
  background: transparent;
}
.task-exec-plan-select .ant-select-selection--multiple .ant-select-selection__rendered::-webkit-scrollbar-track {
  background: transparent;
}
.task-exec-plan-select .ant-select-selection--multiple .ant-select-selection__rendered::-webkit-scrollbar-thumb {
  background: #b8c0c8;
  border-radius: 2px;
}
.task-exec-plan-select .ant-select-selection--multiple .ant-select-selection__rendered::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
</style>
