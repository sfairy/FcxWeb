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
                      {{ slotScope | TaskPlanFilters(componentContext) }}</div>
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import moment from "moment";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as reportTemplateApi from "@/api/services/ReportTemplateApi";
import * as scriptApi from "@/api/services/ScriptApi";
import * as sqlReportApi from "@/api/services/SqlReportApi";
const computedValue: any = moment;
function resolveValue(this: any, itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResult.apply(this, arguments as any);
}
var aResult: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any, currentValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.TASKPLANAADD, request.httpMethods.POST, currentValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueQuinary);
  }));
function resolveValueSecondary(this: any, fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSecondary.apply(this, arguments as any);
}
var aResultSecondary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(this: any, entryValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.TASKPLANDEL, request.httpMethods.POST, entryValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSenary);
  }));
function resolveValueTertiary(this: any, dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultTertiary.apply(this, arguments as any);
}
var aResultTertiary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(this: any, optionValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.TASKPLANEDIT, request.httpMethods.POST, optionValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueSeptenary);
  }));
function resolveValueQuaternary(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultQuaternary.apply(this, arguments as any);
}
var aResultQuaternary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(this: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.TASKPLANLIST, request.httpMethods.POST));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueOctonary);
  }));
export default defineLooseComponent({
  name: "TaskPlan",
  data: function(this: any) {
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
      componentContext: this,
      fieldValue: 1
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
    formatDate: function(this: any, inputValue?: any) {
      return dateFormat.formatDateTimeValue(inputValue, "yyyy-MM-dd hh:mm:ss");
    },
    TaskPlanFilters: function(this: any, resultValue?: any, taskExecPlanListValue?: any) {
      var localValue = resultValue,
        textValue = "";
      try {
        for (var derivedList = (localValue = localValue.split(" "))[5].split(","), numericValue = 0; numericValue < derivedList.length; numericValue++) for (var numericValueSecondary = 0; numericValueSecondary < taskExecPlanListValue.TaskExecPlanList.length; numericValueSecondary++) parseInt(derivedList[numericValue]) == taskExecPlanListValue.TaskExecPlanList[numericValueSecondary].value && (textValue = textValue + taskExecPlanListValue.$t(taskExecPlanListValue.TaskExecPlanList[numericValueSecondary].name) + ",");
        textValue = textValue + localValue[2] + ":" + localValue[1] + ":" + localValue[0];
      } catch (currentValueSecondary: any) {
        textValue = resultValue;
      }
      return textValue;
    }
  },
  mounted: function(this: any) {
    this.GetReportTempletes();
    this.GetSQLReportTemplates();
    this.dataSource = [];
    this.getTaskList();
    this.GetScriptList();
  },
  activated: function(this: any) {
    this._hasBeenActivated && (this.dataSource = [], this.getTaskList(), this.GetScriptList());
    this._hasBeenActivated = true;
  },
  created: function(this: any) {},
  methods: {
    GetScriptList: function(this: any) {
      var componentInstance = this;
      this.scriptList = [];
      scriptApi.getScriptList().then(function(this: any, response?: any) {
        componentInstance.refIconLoading = false;
        response.data.code == 200 ? (componentInstance.scriptList = response.data.list, componentInstance.addVisible = false) : response.data.code == 2001 ? componentInstance.$message.error(componentInstance.$t("displayModel.ModelExist"), 3) : response.data.code == 2003 && componentInstance.$message.error(componentInstance.$t("displayModel.AddModelFailed"), 3);
      });
    },
    GetReportTempletes: function(this: any) {
      var componentInstanceSecondary = this;
      componentInstanceSecondary.loading = true;
      this.reportTempleteList = [];
      reportTemplateApi.getReportTemplete().then(function(this: any, responseSecondary?: any) {
        componentInstanceSecondary.loading = false;
        responseSecondary.data.code == 0 && (null == responseSecondary.data.list ? componentInstanceSecondary.reportTempleteList = [] : componentInstanceSecondary.reportTempleteList = responseSecondary.data.list);
      }).finally(function(this: any) {
        componentInstanceSecondary.loading = false;
      });
    },
    onClose: function(this: any) {
      this.addVisible = false;
    },
    DelDeviceList: function(this: any, cellValue?: any) {
      this.SetDeviceList.splice(cellValue, 1);
    },
    AddDeviceList: function(this: any) {
      this.SetDeviceList.push({
        deviceSN: "",
        dataName: "",
        DataSN: "",
        Value: ""
      });
    },
    refresh: function(this: any) {
      this.refIconLoading = true;
      this.getTaskList();
    },
    ChargeTaskContent: function(this: any, rowValue?: any) {
      this.TaskContent = rowValue;
    },
    onChangeStatus: function(this: any, payloadValue?: any, statusValue?: any) {
      var componentInstanceTertiary = this;
      statusValue.Status = payloadValue ? 1 : 0;
      resolveValueTertiary({
        uuid: statusValue.TaskUuid,
        data: statusValue
      }).then(function(this: any, responseTertiary?: any) {
        responseTertiary.data.code == 200 ? (componentInstanceTertiary.getTaskList(), componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("dataModel.static.EditSuccess"), 3)) : componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("dataModel.static.EditFailed"), 3);
      });
    },
    GoToEdit: function(this: any, statusValueSecondary?: any) {
      var componentInstanceQuaternary = this;
      if (this.isEdit = true, this.addVisible = true, this.taskStatus = statusValueSecondary.Status, componentInstanceQuaternary.EditUUid = statusValueSecondary.TaskUuid, componentInstanceQuaternary.TaskExecPlan = [], componentInstanceQuaternary.SetDeviceList = [], "" == statusValueSecondary.SetDeviceList) componentInstanceQuaternary.SetDeviceList = [];else try {
        componentInstanceQuaternary.SetDeviceList = JSON.parse(statusValueSecondary.SetDeviceList);
      } catch (currentValueTertiary: any) {
        componentInstanceQuaternary.SetDeviceList = [];
      }
      var textValueSecondary = "";
      if (statusValueSecondary.TaskType == 1) {
        componentInstanceQuaternary.TaskExecPlan.push(7);
        textValueSecondary = statusValueSecondary.CronExpression;
      } else {
        var derivedListSecondary = (statusValueSecondary.CronExpression || "").trim().split(/\s+/);
        if (derivedListSecondary.length >= 6) {
          for (var derivedListTertiary = derivedListSecondary[5].split(","), numericValueTertiary = 0; numericValueTertiary < derivedListTertiary.length; numericValueTertiary++) {
            var numericValueQuaternary = parseInt(derivedListTertiary[numericValueTertiary]);
            !isNaN(numericValueQuaternary) && numericValueQuaternary >= 0 && numericValueQuaternary <= 6 && componentInstanceQuaternary.TaskExecPlan.push(numericValueQuaternary);
          }
          textValueSecondary = computedValue.a(derivedListSecondary[2] + ":" + derivedListSecondary[1] + ":" + derivedListSecondary[0], "HH:mm:ss");
        }
      }
      if (componentInstanceQuaternary.TaskContent = statusValueSecondary.TaskContent, componentInstanceQuaternary.TaskContent == 5) try {
        componentInstanceQuaternary.reportTemplete = JSON.parse(statusValueSecondary.ReportTempleteList);
      } catch (currentValueQuaternary: any) {
        componentInstanceQuaternary.reportTemplete = [];
      } else {
        if (componentInstanceQuaternary.TaskContent == 6) try {
          componentInstanceQuaternary.scriptListSave = JSON.parse(statusValueSecondary.ScriptList);
        } catch (currentValueQuinary: any) {
          componentInstanceQuaternary.scriptListSave = [];
        } else {
          if (componentInstanceQuaternary.TaskContent == 9) try {
            componentInstanceQuaternary.SQLReportTemplate = JSON.parse(statusValueSecondary.SQLReportTempleteList);
          } catch (currentValueSenary: any) {
            componentInstanceQuaternary.SQLReportTemplate = [];
          }
        }
      }
      setTimeout(function(this: any) {
        componentInstanceQuaternary.PlanForm.setFieldsValue({
          TaskName: statusValueSecondary.TaskName,
          TaskTime: textValueSecondary,
          TaskContent: statusValueSecondary.TaskContent,
          Description: statusValueSecondary.Description
        });
        componentInstanceQuaternary.TaskContent != 3 && componentInstanceQuaternary.TaskContent != 4 || componentInstanceQuaternary.PlanForm.setFieldsValue({
          HistoryKeepDay: statusValueSecondary.KeepHistoryDay.toString()
        });
        componentInstanceQuaternary.TaskContent == 7 && componentInstanceQuaternary.PlanForm.setFieldsValue({
          CheckVideoSize: statusValueSecondary.MaxDirSize.toString(),
          KeepVideoDays: statusValueSecondary.MinFileAge.toString()
        });
      }, 200);
    },
    EditTaskPlan: function(this: any) {
      var componentInstanceQuinary = this;
      this.PlanForm.validateFields(function(this: any, fieldValueSecondary?: any) {
        if (!fieldValueSecondary) {
          var uuidRecord: Record<string, any> = {
            uuid: componentInstanceQuinary.EditUUid,
            data: {
              TaskName: componentInstanceQuinary.PlanForm.getFieldValue("TaskName"),
              TaskContent: componentInstanceQuinary.PlanForm.getFieldValue("TaskContent"),
              Description: componentInstanceQuinary.PlanForm.getFieldValue("Description"),
              Status: componentInstanceQuinary.taskStatus
            }
          };
          if (componentInstanceQuinary.TaskExecPlan.includes(7)) {
            uuidRecord.data.CronExpression = componentInstanceQuinary.PlanForm.getFieldValue("TaskTime");
            uuidRecord.data.TaskType = 1;
          } else {
            var formattedText = computedValue.a(componentInstanceQuinary.PlanForm.getFieldValue("TaskTime")).format("HH:mm:ss");
            if ((formattedText = formattedText.split(":")).length != 3) return;
            var combinedText = formattedText[2] + " " + formattedText[1] + " " + formattedText[0] + " * *";
            componentInstanceQuinary.TaskExecPlan.length == 0 ? combinedText += " ?" : combinedText = combinedText + " " + componentInstanceQuinary.TaskExecPlan.join(",");
            uuidRecord.data.CronExpression = combinedText;
            uuidRecord.data.TaskType = 2;
          }
          if (componentInstanceQuinary.TaskContent == 2 && componentInstanceQuinary.SetDeviceList.length == 0) return void componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("TaskPlan.SetValueEmpty"), 3);
          if (uuidRecord.data.SetDeviceList = JSON.stringify(componentInstanceQuinary.SetDeviceList), (componentInstanceQuinary.TaskContent == 3 || componentInstanceQuinary.TaskContent == 4) && (uuidRecord.data.KeepHistoryDay = parseInt(componentInstanceQuinary.PlanForm.getFieldValue("HistoryKeepDay")), uuidRecord.data.KeepHistoryDay <= 0)) return void componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("TaskPlan.KeepDayError"), 3);
          if (componentInstanceQuinary.TaskContent == 5) {
            if (componentInstanceQuinary.reportTemplete.length <= 0) return void componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("TaskPlan.ReportTempleteEmpty"), 3);
            uuidRecord.data.ReportTempleteList = JSON.stringify(componentInstanceQuinary.reportTemplete);
          }
          if (componentInstanceQuinary.TaskContent == 6) {
            if (componentInstanceQuinary.scriptListSave.length <= 0) return void componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("TaskPlan.ReportTempleteEmpty"), 3);
            uuidRecord.data.ScriptList = JSON.stringify(componentInstanceQuinary.scriptListSave);
          }
          if (componentInstanceQuinary.TaskContent == 7 && (uuidRecord.data.MaxDirSize = parseInt(componentInstanceQuinary.PlanForm.getFieldValue("CheckVideoSize")), uuidRecord.data.MinFileAge = parseInt(componentInstanceQuinary.PlanForm.getFieldValue("KeepVideoDays"))), componentInstanceQuinary.TaskContent == 9) {
            if (componentInstanceQuinary.SQLReportTemplate.length <= 0) return void componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("TaskPlan.ReportTempleteEmpty"), 3);
            uuidRecord.data.SQLReportTempleteList = JSON.stringify(componentInstanceQuinary.SQLReportTemplate);
          }
          resolveValueTertiary(uuidRecord).then(function(this: any, responseQuaternary?: any) {
            responseQuaternary.data.code == 200 ? (componentInstanceQuinary.getTaskList(), componentInstanceQuinary.addVisible = false, componentInstanceQuinary.isEdit = false, componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("dataModel.static.EditSuccess"), 3)) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("dataModel.static.EditFailed"), 3);
          });
        }
      });
    },
    getTaskList: function(this: any) {
      var componentInstanceSenary = this;
      resolveValueQuaternary().then(function(this: any, responseQuinary?: any) {
        componentInstanceSenary.refIconLoading = false;
        responseQuinary.data.code == 200 ? componentInstanceSenary.dataSource = responseQuinary.data.list : responseQuinary.data.code == 2004 ? componentInstanceSenary.$message.error(componentInstanceSenary.$t("displayModel.modelHavedBind"), 3) : componentInstanceSenary.$message.error(componentInstanceSenary.$t("displayModel.DelModelFailed"), 3);
      });
    },
    AddTaskPlan: function(this: any) {
      var componentInstanceSeptenary = this;
      this.isEdit = false;
      this.PlanForm.validateFields(function(this: any, fieldValueTertiary?: any) {
        if (!fieldValueTertiary) {
          var taskNameRecord: Record<string, any> = {
            TaskName: componentInstanceSeptenary.PlanForm.getFieldValue("TaskName"),
            TaskContent: componentInstanceSeptenary.PlanForm.getFieldValue("TaskContent"),
            Description: componentInstanceSeptenary.PlanForm.getFieldValue("Description")
          };
          if (componentInstanceSeptenary.TaskExecPlan.includes(7)) {
            taskNameRecord.CronExpression = componentInstanceSeptenary.PlanForm.getFieldValue("TaskTime");
            taskNameRecord.TaskType = 1;
          } else {
            var formattedTextSecondary = computedValue.a(componentInstanceSeptenary.PlanForm.getFieldValue("TaskTime")).format("HH:mm:ss");
            if ((formattedTextSecondary = formattedTextSecondary.split(":")).length != 3) return;
            var combinedTextSecondary = formattedTextSecondary[2] + " " + formattedTextSecondary[1] + " " + formattedTextSecondary[0] + " * *";
            componentInstanceSeptenary.TaskExecPlan.length == 0 ? combinedTextSecondary += " ?" : combinedTextSecondary = combinedTextSecondary + " " + componentInstanceSeptenary.TaskExecPlan.join(",");
            taskNameRecord.CronExpression = combinedTextSecondary;
            taskNameRecord.TaskType = 2;
          }
          if (componentInstanceSeptenary.TaskContent == 2 && componentInstanceSeptenary.SetDeviceList.length == 0) return void componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("TaskPlan.SetValueEmpty"), 3);
          if (taskNameRecord.SetDeviceList = JSON.stringify(componentInstanceSeptenary.SetDeviceList), componentInstanceSeptenary.TaskContent == 3 || componentInstanceSeptenary.TaskContent == 4) {
            if (taskNameRecord.KeepHistoryDay = parseInt(componentInstanceSeptenary.PlanForm.getFieldValue("HistoryKeepDay")), taskNameRecord.KeepHistoryDay <= 0) return void componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("TaskPlan.KeepDayError"), 3);
          } else {
            if (componentInstanceSeptenary.TaskContent == 5) {
              if (componentInstanceSeptenary.reportTemplete.length <= 0) return void componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("TaskPlan.ReportTempleteEmpty"), 3);
              taskNameRecord.ReportTempleteList = JSON.stringify(componentInstanceSeptenary.reportTemplete);
            } else {
              if (componentInstanceSeptenary.TaskContent == 6) {
                if (componentInstanceSeptenary.scriptListSave.length <= 0) return void componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("TaskPlan.ScriptEmpty"), 3);
                taskNameRecord.ScriptList = JSON.stringify(componentInstanceSeptenary.scriptListSave);
              } else {
                if (componentInstanceSeptenary.TaskContent == 7) {
                  taskNameRecord.MaxDirSize = parseInt(componentInstanceSeptenary.PlanForm.getFieldValue("CheckVideoSize"));
                  taskNameRecord.MinFileAge = parseInt(componentInstanceSeptenary.PlanForm.getFieldValue("KeepVideoDays"));
                } else {
                  if (componentInstanceSeptenary.TaskContent == 9) {
                    if (componentInstanceSeptenary.SQLReportTemplate.length <= 0) return void componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("TaskPlan.ReportTempleteEmpty"), 3);
                    taskNameRecord.SQLReportTempleteList = JSON.stringify(componentInstanceSeptenary.SQLReportTemplate);
                  }
                }
              }
            }
          }
          resolveValue(taskNameRecord).then(function(this: any, responseSenary?: any) {
            responseSenary.data.code == 2002 ? (componentInstanceSeptenary.getTaskList(), componentInstanceSeptenary.addVisible = false, componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("displayModel.AddModelSuccess"), 3)) : responseSenary.data.code == 2001 ? componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("TaskPlan.AddExist"), 3) : -3 == responseSenary.data.code ? componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("TaskPlan.AddExFailed"), 3) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("TaskPlan.AddFailed"), 3);
          });
        }
      });
    },
    ShowDeviceDataModel: function(this: any, fieldValueQuaternary?: any, fieldValueQuinary?: any) {
      this.$refs.deviceDataModel.showDataModal();
    },
    deleteRecord: function(this: any, fieldValueSenary?: any) {
      var componentInstanceOctonary = this;
      resolveValueSecondary({
        TaskUuid: fieldValueSenary
      }).then(function(this: any, responseSeptenary?: any) {
        componentInstanceOctonary.refIconLoading = false;
        responseSeptenary.data.code == 200 ? (componentInstanceOctonary.getTaskList(), componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("displayModel.DelModelSuccess"), 3)) : componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("displayModel.DelModelFailed"), 3);
      });
    },
    onSelectData: function(this: any, recordItem?: any) {
      -1 == recordItem.DeviceType ? (this.SetDeviceList[this.SelectDeviceIndex].Value = "", this.SetDeviceList[this.SelectDeviceIndex].deviceSN = recordItem.DeviceSN, this.SetDeviceList[this.SelectDeviceIndex].dataName = recordItem.DeviceName + "\\" + recordItem.name, this.SetDeviceList[this.SelectDeviceIndex].DataSN = recordItem.uuid) : this.$message.error(this.$t("TaskPlan.SelectError"), 3);
    },
    GetSQLReportTemplates: function(this: any) {
      var componentInstanceNonary = this;
      componentInstanceNonary.loading = true;
      this.SqlTemplateSource = [];
      sqlReportApi.getSQLReportTemplete().then(function(this: any, responseOctonary?: any) {
        componentInstanceNonary.loading = false;
        responseOctonary.data.code == 0 && (null == responseOctonary.data.list ? componentInstanceNonary.SqlTemplateSource = [] : componentInstanceNonary.SqlTemplateSource = responseOctonary.data.list);
      }).finally(function(this: any) {
        componentInstanceNonary.loading = false;
      });
    }
  }
});
</script>
<style src="@/styles/views/ops/TaskPlan.css"></style>

