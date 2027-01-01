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
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #CronExpression="slotScope, slotData">
              <div>
                <template v-if="1==slotData.TaskType">
                  <div>
                    {{ slotScope }}</div>
                  </template>
                  <template v-else>
                    <div>
                      {{TaskPlanFilters(slotScope, componentContext)}}</div>
                    </template>
                  </div>
                </template>
                <template #ExecPrvTime="slotScope">
                  <div>
                    {{formatDate(slotScope)}}</div>
                  </template>
                  <template #TaskStatus="slotScope, slotData">
                    <div>
                      <a-switch :checked="0!=slotScope" @change="(event) => { return onChangeStatus(event,slotData); }">
                        <template #checkedChildren><AppIcon name="check" >
                        </AppIcon></template>
                        <template #unCheckedChildren><AppIcon name="close" >
                        </AppIcon></template>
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
                          <AppIcon name="edit">
                          </AppIcon>
                          {{ $t('dataModel.modelDetail') }}</a>
                          |
                          <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.TaskUuid)">
                            <template #icon><AppIcon style="color: red" name="question-circle-o" >
                            </AppIcon></template>
                            <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                            </AppIcon>
                            <a style="color: #eb2f96">
                              {{ $t('dataModel.delete') }}</a>
                            </a-popconfirm>
                          </div>
                        </template>
                      </a-table>
                    </a-spin>
                    <a-drawer :title="isEdit?$t('TaskPlan.TaskEdit'):$t('TaskPlan.AddTaskTitle')" :width="720" :zIndex="900" :open="addVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                      <a-form ref="__form_ref_PlanForm" :model="PlanForm.model"  layout="vertical">
                        <a-row :gutter="16">
                          <a-col :span="12">
                            <a-form-item :name="'TaskName'" :rules="[{required:true,message:$t('TaskPlan.TaskName'),whitespace:true}]" :label="$t('TaskPlan.TaskName')">
                              <a-input v-model:value="PlanForm.model['TaskName']" autocomplete="autocomplete" >
                              </a-input>
                            </a-form-item>
                          </a-col>
                          <a-col :span="12">
                            <a-form-item :name="'TaskContent'" :rules="[{required:true,type:'number',message:$t('TaskPlan.TaskContent'),whitespace:true}]" :label="$t('TaskPlan.TaskContent')">
                              <a-select v-model:value="PlanForm.model['TaskContent']" autocomplete="autocomplete"  @change="ChargeTaskContent">
                                <template :key="index" v-for="(item, index) in supportTaskList">
                                  <a-select-option :value="item.value" >
                                    {{ $t(item.name) }}</a-select-option>
                                  </template>
                                </a-select>
                              </a-form-item>
                            </a-col>
                          </a-row>
                          <a-form-item :name="'TaskTime'" :rules="[{required:true,message:$t('TaskPlan.TaskExecPlan')}]" :label="$t('TaskPlan.TaskExecPlan')">
                            <a-row :gutter="16">
                              <a-col :span="12">
                                <a-select class="task-exec-plan-select" mode="multiple" :allowClear="true" v-model:value="TaskExecPlan">
                                  <template :key="index" v-for="(item, index) in TaskExecPlanList">
                                    <a-select-option :value="item.value" >
                                      {{ $t(item.name) }}</a-select-option>
                                    </template>
                                  </a-select>
                                </a-col>
                                <template v-if="TaskExecPlan.includes(7)">
                                  <a-col :span="12">
                                    <a-tooltip>
                                      <template #title>
                                        {{ $t('TaskPlan.CronExplain') }}</template>
                                        <a-input v-model:value="PlanForm.model['TaskTime']" style="width: 100%" >
                                        </a-input>
                                      </a-tooltip>
                                    </a-col>
                                  </template>
                                  <template v-else>
                                    <a-col :span="12">
                                      <a-time-picker v-model:value="PlanForm.model['TaskTime']" style="width: 100%" >
                                      </a-time-picker>
                                    </a-col>
                                  </template>
                                </a-row>
                              </a-form-item>
                              <template v-if="3==TaskContent||4==TaskContent">
                                <a-row :gutter="16">
                                  <a-col :span="12">
                                    <a-form-item :name="'HistoryKeepDay'" :rules="[{required:true,message:$t('TaskPlan.HistoryKeepDay'),whitespace:true}]" :label="$t('TaskPlan.HistoryKeepDay')">
                                      <a-input v-model:value="PlanForm.model['HistoryKeepDay']" autocomplete="autocomplete" >
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </template>
                              <template v-if="2==TaskContent">
                                <a-row :gutter="16">
                                  <a-button type="link" icon="plus" @click="AddDeviceList">
                                    {{ $t('TaskPlan.TaskAddSetData') }}</a-button>
                                    <template :key="index" v-for="(item, index) in SetDeviceList">
                                      <a-col :span="24" >
                                        <a-col :span="12">
                                          <a-form-item :label="$t('dataModel.CustomData.DataFrom')">
                                            <a-input v-model:value="item.dataName">
                                              <template #addonAfter><a-tooltip placement="top" >
                                                <template #title>
                                                  <span>
                                                    {{ $t('displayConfig.Properties.SelectValue') }}</span>
                                                  </template>
                                                  <icon-font type="icon-xuanzeshuju" @click="(event) => { ShowDeviceDataModel(),SelectDeviceIndex=index; }">
                                                  </icon-font>
                                                </a-tooltip></template>
                                              </a-input>
                                            </a-form-item>
                                          </a-col>
                                          <a-col :span="10">
                                            <a-form-item :label="$t('TaskPlan.SetValue')">
                                              <a-input autocomplete="autocomplete" v-model:value="item.Value">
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
                                          <a-select mode="multiple" :allowClear="true" v-model:value="reportTemplete">
                                            <template :key="index" v-for="(item, index) in reportTempleteList">
                                              <a-select-option :value="item.Uuid" >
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
                                            <a-select mode="multiple" :allowClear="true" v-model:value="scriptListSave">
                                              <template :key="index" v-for="(item, index) in scriptList">
                                                <a-select-option :value="item.ScriptUuid" >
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
                                            <a-form-item :name="'CheckVideoSize'" :rules="[{required:true,message:$t('TaskPlan.CheckVideoSize'),whitespace:true}]" :label="$t('TaskPlan.CheckVideoSize')">
                                              <a-input v-model:value="PlanForm.model['CheckVideoSize']" autocomplete="autocomplete" >
                                              </a-input>
                                            </a-form-item>
                                          </a-col>
                                          <a-col :span="12">
                                            <a-form-item :name="'KeepVideoDays'" :rules="[{required:true,message:$t('TaskPlan.KeepVideoDays'),whitespace:true}]" :label="$t('TaskPlan.KeepVideoDays')">
                                              <a-input v-model:value="PlanForm.model['KeepVideoDays']" autocomplete="autocomplete" >
                                              </a-input>
                                            </a-form-item>
                                          </a-col>
                                        </a-row>
                                      </template>
                                      <template v-if="9==TaskContent">
                                        <a-row :gutter="16">
                                          <a-col :span="12">
                                            <a-form-item :label="$t('TaskPlan.SQLReportTemplate')">
                                              <a-select mode="multiple" :allowClear="true" v-model:value="SQLReportTemplate">
                                                <template :key="index" v-for="(item, index) in SqlTemplateSource">
                                                  <a-select-option :value="item.Uuid" >
                                                    {{ $t(item.Name) }}</a-select-option>
                                                  </template>
                                                </a-select>
                                              </a-form-item>
                                            </a-col>
                                          </a-row>
                                        </template>
                                        <a-row :gutter="16">
                                          <a-col :span="24">
                                            <a-form-item :name="'Description'" :rules="[{required:true,message:$t('dataModel.modelDec'),whitespace:true}]" :label="$t('dataModel.modelDec')">
                                              <a-textarea v-model:value="PlanForm.model['Description']" autocomplete="autocomplete" >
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
                                          <device-data-model ref="__ref_deviceDataModel" @onSelectDataModel="onSelectData">
                                          </device-data-model>
                                        </a-card>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import moment from "moment";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as reportTemplateApi from "@/api/services/ReportTemplateApi";
import * as scriptApi from "@/api/services/ScriptApi";
import * as sqlReportApi from "@/api/services/SqlReportApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "TaskPlan" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = moment;
function resolveValue(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult.apply(sfcVm, arguments as DynamicValue);
}
var aResult: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueQuinary(currentValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.TASKPLANAADD, request.httpMethods.POST, currentValue));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValueQuinary);
}));
function resolveValueSecondary(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSecondary.apply(sfcVm, arguments as DynamicValue);
}
var aResultSecondary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueSenary(entryValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
    for (;;) switch (iteratorState.prev = iteratorState.next) {
      case 0:
        return iteratorState.abrupt("return", request.request(routes.TASKPLANDEL, request.httpMethods.POST, entryValue));
      case 1:
      case "end":
        return iteratorState.stop();
    }
  }, resolveValueSenary);
}));
function resolveValueTertiary(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultTertiary.apply(sfcVm, arguments as DynamicValue);
}
var aResultTertiary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueSeptenary(optionValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
    for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
      case 0:
        return iteratorStateSecondary.abrupt("return", request.request(routes.TASKPLANEDIT, request.httpMethods.POST, optionValue));
      case 1:
      case "end":
        return iteratorStateSecondary.stop();
    }
  }, resolveValueSeptenary);
}));
function resolveValueQuaternary(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultQuaternary.apply(sfcVm, arguments as DynamicValue);
}
var aResultQuaternary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueOctonary() {
  return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
    for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
      case 0:
        return iteratorStateTertiary.abrupt("return", request.request(routes.TASKPLANLIST, request.httpMethods.POST));
      case 1:
      case "end":
        return iteratorStateTertiary.stop();
    }
  }, resolveValueOctonary);
}));
const deviceDataModel = DeviceDataModelComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_PlanForm = __ref(null);
const __form_ref_editForm = __ref(null);
const PlanForm = __createLegacyForm({ formRef: __form_ref_PlanForm }) as unknown as Record<string, DynamicValue>;
const editForm = __createLegacyForm({ formRef: __form_ref_editForm }) as unknown as Record<string, DynamicValue>;
const __ref_deviceDataModel = __ref(null);
const SqlTemplateSource = __ref(undefined);
const scriptListSave = __ref(undefined);
const pagination = __ref(undefined);
const SelectDeviceIndex = __ref(undefined);
const TaskContent = __ref(undefined);
const isEdit = __ref(undefined);
const TaskExecPlan = __ref(undefined);
const TaskTime = __ref(undefined);
const reportTemplete = __ref(undefined);
const SQLReportTemplate = __ref(undefined);
const TaskExecPlanList = __ref(undefined);
const DataRecordType = __ref(undefined);
const SetDeviceList = __ref(undefined);
const supportTaskList = __ref(undefined);
const alarmStatus = __ref(undefined);
const recordStatus = __ref(undefined);
const messageShowLoad = __ref(undefined);
const advanced = __ref(undefined);
const refIconLoading = __ref(undefined);
const columns = __ref(undefined);
const DataTypeList = __ref(undefined);
const supportDeviceList = __ref(undefined);
const dataSource = __ref(undefined);
const reportTempleteList = __ref(undefined);
const scriptList = __ref(undefined);
const selectedRows = __ref(undefined);
const addVisible = __ref(undefined);
const error = __ref(undefined);
const editUuid = __ref(undefined);
const editVisible = __ref(undefined);
const textAreValue = __ref(undefined);
const componentContext = __ref(undefined);
const fieldValue = __ref(undefined);
function GetScriptList() {
  var componentInstance = sfcVm;
  sfcVm.scriptList = [];
  scriptApi.getScriptList().then(function (response?: DynamicValue) {
    componentInstance.refIconLoading = false;
    response.data.code == 200 ? (componentInstance.scriptList = response.data.list, componentInstance.addVisible = false) : response.data.code == 2001 ? __message.error(componentInstance.$t("displayModel.ModelExist"), 3) : response.data.code == 2003 && __message.error(componentInstance.$t("displayModel.AddModelFailed"), 3);
  });
}
function GetReportTempletes() {
  var componentInstanceSecondary = sfcVm;
  componentInstanceSecondary.loading = true;
  sfcVm.reportTempleteList = [];
  reportTemplateApi.getReportTemplete().then(function (responseSecondary?: DynamicValue) {
    componentInstanceSecondary.loading = false;
    responseSecondary.data.code == 0 && (null == responseSecondary.data.list ? componentInstanceSecondary.reportTempleteList = [] : componentInstanceSecondary.reportTempleteList = responseSecondary.data.list);
  }).finally(function () {
    componentInstanceSecondary.loading = false;
  });
}
function onClose() {
  sfcVm.addVisible = false;
}
function DelDeviceList(cellValue) {
  sfcVm.SetDeviceList.splice(cellValue, 1);
}
function AddDeviceList() {
  sfcVm.SetDeviceList.push({
    deviceSN: "",
    dataName: "",
    DataSN: "",
    Value: ""
  });
}
function refresh() {
  sfcVm.refIconLoading = true;
  sfcVm.getTaskList();
}
function ChargeTaskContent(rowValue) {
  sfcVm.TaskContent = rowValue;
}
function onChangeStatus(payloadValue, statusValue) {
  var componentInstanceTertiary = sfcVm;
  statusValue.Status = payloadValue ? 1 : 0;
  resolveValueTertiary({
    uuid: statusValue.TaskUuid,
    data: statusValue
  }).then(function (responseTertiary?: DynamicValue) {
    responseTertiary.data.code == 200 ? (componentInstanceTertiary.getTaskList(), __message.success(componentInstanceTertiary.$t("dataModel.static.EditSuccess"), 3)) : __message.error(componentInstanceTertiary.$t("dataModel.static.EditFailed"), 3);
  });
}
function GoToEdit(statusValueSecondary) {
  var componentInstanceQuaternary = sfcVm;
  if (sfcVm.isEdit = true, sfcVm.addVisible = true, sfcVm.taskStatus = statusValueSecondary.Status, componentInstanceQuaternary.EditUUid = statusValueSecondary.TaskUuid, componentInstanceQuaternary.TaskExecPlan = [], componentInstanceQuaternary.SetDeviceList = [], "" == statusValueSecondary.SetDeviceList) componentInstanceQuaternary.SetDeviceList = [];else try {
    componentInstanceQuaternary.SetDeviceList = JSON.parse(statusValueSecondary.SetDeviceList);
  } catch (currentValueTertiary: DynamicValue) {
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
      textValueSecondary = computedValue(derivedListSecondary[2] + ":" + derivedListSecondary[1] + ":" + derivedListSecondary[0], "HH:mm:ss");
    }
  }
  if (componentInstanceQuaternary.TaskContent = statusValueSecondary.TaskContent, componentInstanceQuaternary.TaskContent == 5) try {
    componentInstanceQuaternary.reportTemplete = JSON.parse(statusValueSecondary.ReportTempleteList);
  } catch (currentValueQuaternary: DynamicValue) {
    componentInstanceQuaternary.reportTemplete = [];
  } else {
    if (componentInstanceQuaternary.TaskContent == 6) try {
      componentInstanceQuaternary.scriptListSave = JSON.parse(statusValueSecondary.ScriptList);
    } catch (currentValueQuinary: DynamicValue) {
      componentInstanceQuaternary.scriptListSave = [];
    } else {
      if (componentInstanceQuaternary.TaskContent == 9) try {
        componentInstanceQuaternary.SQLReportTemplate = JSON.parse(statusValueSecondary.SQLReportTempleteList);
      } catch (currentValueSenary: DynamicValue) {
        componentInstanceQuaternary.SQLReportTemplate = [];
      }
    }
  }
  setTimeout(function () {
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
}
function EditTaskPlan() {
  var componentInstanceQuinary = sfcVm;
  sfcVm.PlanForm.validateFields(function (fieldValueSecondary?: DynamicValue) {
    if (!fieldValueSecondary) {
      var uuidRecord: Record<string, DynamicValue> = {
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
        var formattedText = computedValue(componentInstanceQuinary.PlanForm.getFieldValue("TaskTime")).format("HH:mm:ss");
        if ((formattedText = formattedText.split(":")).length != 3) return;
        var combinedText = formattedText[2] + " " + formattedText[1] + " " + formattedText[0] + " * *";
        componentInstanceQuinary.TaskExecPlan.length == 0 ? combinedText += " ?" : combinedText = combinedText + " " + componentInstanceQuinary.TaskExecPlan.join(",");
        uuidRecord.data.CronExpression = combinedText;
        uuidRecord.data.TaskType = 2;
      }
      if (componentInstanceQuinary.TaskContent == 2 && componentInstanceQuinary.SetDeviceList.length == 0) return void __message.error(componentInstanceQuinary.$t("TaskPlan.SetValueEmpty"), 3);
      if (uuidRecord.data.SetDeviceList = JSON.stringify(componentInstanceQuinary.SetDeviceList), (componentInstanceQuinary.TaskContent == 3 || componentInstanceQuinary.TaskContent == 4) && (uuidRecord.data.KeepHistoryDay = parseInt(componentInstanceQuinary.PlanForm.getFieldValue("HistoryKeepDay")), uuidRecord.data.KeepHistoryDay <= 0)) return void __message.error(componentInstanceQuinary.$t("TaskPlan.KeepDayError"), 3);
      if (componentInstanceQuinary.TaskContent == 5) {
        if (componentInstanceQuinary.reportTemplete.length <= 0) return void __message.error(componentInstanceQuinary.$t("TaskPlan.ReportTempleteEmpty"), 3);
        uuidRecord.data.ReportTempleteList = JSON.stringify(componentInstanceQuinary.reportTemplete);
      }
      if (componentInstanceQuinary.TaskContent == 6) {
        if (componentInstanceQuinary.scriptListSave.length <= 0) return void __message.error(componentInstanceQuinary.$t("TaskPlan.ReportTempleteEmpty"), 3);
        uuidRecord.data.ScriptList = JSON.stringify(componentInstanceQuinary.scriptListSave);
      }
      if (componentInstanceQuinary.TaskContent == 7 && (uuidRecord.data.MaxDirSize = parseInt(componentInstanceQuinary.PlanForm.getFieldValue("CheckVideoSize")), uuidRecord.data.MinFileAge = parseInt(componentInstanceQuinary.PlanForm.getFieldValue("KeepVideoDays"))), componentInstanceQuinary.TaskContent == 9) {
        if (componentInstanceQuinary.SQLReportTemplate.length <= 0) return void __message.error(componentInstanceQuinary.$t("TaskPlan.ReportTempleteEmpty"), 3);
        uuidRecord.data.SQLReportTempleteList = JSON.stringify(componentInstanceQuinary.SQLReportTemplate);
      }
      resolveValueTertiary(uuidRecord).then(function (responseQuaternary?: DynamicValue) {
        responseQuaternary.data.code == 200 ? (componentInstanceQuinary.getTaskList(), componentInstanceQuinary.addVisible = false, componentInstanceQuinary.isEdit = false, __message.success(componentInstanceQuinary.$t("dataModel.static.EditSuccess"), 3)) : __message.error(componentInstanceQuinary.$t("dataModel.static.EditFailed"), 3);
      });
    }
  });
}
function getTaskList() {
  var componentInstanceSenary = sfcVm;
  resolveValueQuaternary().then(function (responseQuinary?: DynamicValue) {
    componentInstanceSenary.refIconLoading = false;
    responseQuinary.data.code == 200 ? componentInstanceSenary.dataSource = responseQuinary.data.list : responseQuinary.data.code == 2004 ? __message.error(componentInstanceSenary.$t("displayModel.modelHavedBind"), 3) : __message.error(componentInstanceSenary.$t("displayModel.DelModelFailed"), 3);
  });
}
function AddTaskPlan() {
  var componentInstanceSeptenary = sfcVm;
  sfcVm.isEdit = false;
  sfcVm.PlanForm.validateFields(function (fieldValueTertiary?: DynamicValue) {
    if (!fieldValueTertiary) {
      var taskNameRecord: Record<string, DynamicValue> = {
        TaskName: componentInstanceSeptenary.PlanForm.getFieldValue("TaskName"),
        TaskContent: componentInstanceSeptenary.PlanForm.getFieldValue("TaskContent"),
        Description: componentInstanceSeptenary.PlanForm.getFieldValue("Description")
      };
      if (componentInstanceSeptenary.TaskExecPlan.includes(7)) {
        taskNameRecord.CronExpression = componentInstanceSeptenary.PlanForm.getFieldValue("TaskTime");
        taskNameRecord.TaskType = 1;
      } else {
        var formattedTextSecondary = computedValue(componentInstanceSeptenary.PlanForm.getFieldValue("TaskTime")).format("HH:mm:ss");
        if ((formattedTextSecondary = formattedTextSecondary.split(":")).length != 3) return;
        var combinedTextSecondary = formattedTextSecondary[2] + " " + formattedTextSecondary[1] + " " + formattedTextSecondary[0] + " * *";
        componentInstanceSeptenary.TaskExecPlan.length == 0 ? combinedTextSecondary += " ?" : combinedTextSecondary = combinedTextSecondary + " " + componentInstanceSeptenary.TaskExecPlan.join(",");
        taskNameRecord.CronExpression = combinedTextSecondary;
        taskNameRecord.TaskType = 2;
      }
      if (componentInstanceSeptenary.TaskContent == 2 && componentInstanceSeptenary.SetDeviceList.length == 0) return void __message.error(componentInstanceSeptenary.$t("TaskPlan.SetValueEmpty"), 3);
      if (taskNameRecord.SetDeviceList = JSON.stringify(componentInstanceSeptenary.SetDeviceList), componentInstanceSeptenary.TaskContent == 3 || componentInstanceSeptenary.TaskContent == 4) {
        if (taskNameRecord.KeepHistoryDay = parseInt(componentInstanceSeptenary.PlanForm.getFieldValue("HistoryKeepDay")), taskNameRecord.KeepHistoryDay <= 0) return void __message.error(componentInstanceSeptenary.$t("TaskPlan.KeepDayError"), 3);
      } else {
        if (componentInstanceSeptenary.TaskContent == 5) {
          if (componentInstanceSeptenary.reportTemplete.length <= 0) return void __message.error(componentInstanceSeptenary.$t("TaskPlan.ReportTempleteEmpty"), 3);
          taskNameRecord.ReportTempleteList = JSON.stringify(componentInstanceSeptenary.reportTemplete);
        } else {
          if (componentInstanceSeptenary.TaskContent == 6) {
            if (componentInstanceSeptenary.scriptListSave.length <= 0) return void __message.error(componentInstanceSeptenary.$t("TaskPlan.ScriptEmpty"), 3);
            taskNameRecord.ScriptList = JSON.stringify(componentInstanceSeptenary.scriptListSave);
          } else {
            if (componentInstanceSeptenary.TaskContent == 7) {
              taskNameRecord.MaxDirSize = parseInt(componentInstanceSeptenary.PlanForm.getFieldValue("CheckVideoSize"));
              taskNameRecord.MinFileAge = parseInt(componentInstanceSeptenary.PlanForm.getFieldValue("KeepVideoDays"));
            } else {
              if (componentInstanceSeptenary.TaskContent == 9) {
                if (componentInstanceSeptenary.SQLReportTemplate.length <= 0) return void __message.error(componentInstanceSeptenary.$t("TaskPlan.ReportTempleteEmpty"), 3);
                taskNameRecord.SQLReportTempleteList = JSON.stringify(componentInstanceSeptenary.SQLReportTemplate);
              }
            }
          }
        }
      }
      resolveValue(taskNameRecord).then(function (responseSenary?: DynamicValue) {
        responseSenary.data.code == 2002 ? (componentInstanceSeptenary.getTaskList(), componentInstanceSeptenary.addVisible = false, __message.success(componentInstanceSeptenary.$t("displayModel.AddModelSuccess"), 3)) : responseSenary.data.code == 2001 ? __message.error(componentInstanceSeptenary.$t("TaskPlan.AddExist"), 3) : -3 == responseSenary.data.code ? __message.error(componentInstanceSeptenary.$t("TaskPlan.AddExFailed"), 3) : __message.error(componentInstanceSeptenary.$t("TaskPlan.AddFailed"), 3);
      });
    }
  });
}
function ShowDeviceDataModel(fieldValueQuaternary, fieldValueQuinary) {
  sfcVm.$refs.deviceDataModel.showDataModal();
}
function deleteRecord(fieldValueSenary) {
  var componentInstanceOctonary = sfcVm;
  resolveValueSecondary({
    TaskUuid: fieldValueSenary
  }).then(function (responseSeptenary?: DynamicValue) {
    componentInstanceOctonary.refIconLoading = false;
    responseSeptenary.data.code == 200 ? (componentInstanceOctonary.getTaskList(), __message.success(componentInstanceOctonary.$t("displayModel.DelModelSuccess"), 3)) : __message.error(componentInstanceOctonary.$t("displayModel.DelModelFailed"), 3);
  });
}
function onSelectData(recordItem) {
  -1 == recordItem.DeviceType ? (sfcVm.SetDeviceList[sfcVm.SelectDeviceIndex].Value = "", sfcVm.SetDeviceList[sfcVm.SelectDeviceIndex].deviceSN = recordItem.DeviceSN, sfcVm.SetDeviceList[sfcVm.SelectDeviceIndex].dataName = recordItem.DeviceName + "\\" + recordItem.name, sfcVm.SetDeviceList[sfcVm.SelectDeviceIndex].DataSN = recordItem.uuid) : __message.error(sfcVm.$t("TaskPlan.SelectError"), 3);
}
function GetSQLReportTemplates() {
  var componentInstanceNonary = sfcVm;
  componentInstanceNonary.loading = true;
  sfcVm.SqlTemplateSource = [];
  sqlReportApi.getSQLReportTemplete().then(function (responseOctonary?: DynamicValue) {
    componentInstanceNonary.loading = false;
    responseOctonary.data.code == 0 && (null == responseOctonary.data.list ? componentInstanceNonary.SqlTemplateSource = [] : componentInstanceNonary.SqlTemplateSource = responseOctonary.data.list);
  }).finally(function () {
    componentInstanceNonary.loading = false;
  });
}
function formatDate(inputValue) {
  return dateFormat.formatDateTimeValue(inputValue, "yyyy-MM-dd hh:mm:ss");
}
function TaskPlanFilters(resultValue, taskExecPlanListValue) {
  var localValue = resultValue,
    textValue = "";
  try {
    for (var derivedList = (localValue = localValue.split(" "))[5].split(","), numericValue = 0; numericValue < derivedList.length; numericValue++) for (var numericValueSecondary = 0; numericValueSecondary < taskExecPlanListValue.TaskExecPlanList.length; numericValueSecondary++) parseInt(derivedList[numericValue]) == taskExecPlanListValue.TaskExecPlanList[numericValueSecondary].value && (textValue = textValue + taskExecPlanListValue.$t(taskExecPlanListValue.TaskExecPlanList[numericValueSecondary].name) + ",");
    textValue = textValue + localValue[2] + ":" + localValue[1] + ":" + localValue[0];
  } catch (currentValueSecondary: DynamicValue) {
    textValue = resultValue;
  }
  return textValue;
}
const __state: Record<string, DynamicValue> = {
  get SqlTemplateSource() {return SqlTemplateSource.value;},
  set SqlTemplateSource(v: DynamicValue) {SqlTemplateSource.value = v;},
  get scriptListSave() {return scriptListSave.value;},
  set scriptListSave(v: DynamicValue) {scriptListSave.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get SelectDeviceIndex() {return SelectDeviceIndex.value;},
  set SelectDeviceIndex(v: DynamicValue) {SelectDeviceIndex.value = v;},
  get TaskContent() {return TaskContent.value;},
  set TaskContent(v: DynamicValue) {TaskContent.value = v;},
  get isEdit() {return isEdit.value;},
  set isEdit(v: DynamicValue) {isEdit.value = v;},
  get TaskExecPlan() {return TaskExecPlan.value;},
  set TaskExecPlan(v: DynamicValue) {TaskExecPlan.value = v;},
  get TaskTime() {return TaskTime.value;},
  set TaskTime(v: DynamicValue) {TaskTime.value = v;},
  get reportTemplete() {return reportTemplete.value;},
  set reportTemplete(v: DynamicValue) {reportTemplete.value = v;},
  get SQLReportTemplate() {return SQLReportTemplate.value;},
  set SQLReportTemplate(v: DynamicValue) {SQLReportTemplate.value = v;},
  get TaskExecPlanList() {return TaskExecPlanList.value;},
  set TaskExecPlanList(v: DynamicValue) {TaskExecPlanList.value = v;},
  get DataRecordType() {return DataRecordType.value;},
  set DataRecordType(v: DynamicValue) {DataRecordType.value = v;},
  get SetDeviceList() {return SetDeviceList.value;},
  set SetDeviceList(v: DynamicValue) {SetDeviceList.value = v;},
  get supportTaskList() {return supportTaskList.value;},
  set supportTaskList(v: DynamicValue) {supportTaskList.value = v;},
  get alarmStatus() {return alarmStatus.value;},
  set alarmStatus(v: DynamicValue) {alarmStatus.value = v;},
  get recordStatus() {return recordStatus.value;},
  set recordStatus(v: DynamicValue) {recordStatus.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get advanced() {return advanced.value;},
  set advanced(v: DynamicValue) {advanced.value = v;},
  get refIconLoading() {return refIconLoading.value;},
  set refIconLoading(v: DynamicValue) {refIconLoading.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get DataTypeList() {return DataTypeList.value;},
  set DataTypeList(v: DynamicValue) {DataTypeList.value = v;},
  get supportDeviceList() {return supportDeviceList.value;},
  set supportDeviceList(v: DynamicValue) {supportDeviceList.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get reportTempleteList() {return reportTempleteList.value;},
  set reportTempleteList(v: DynamicValue) {reportTempleteList.value = v;},
  get scriptList() {return scriptList.value;},
  set scriptList(v: DynamicValue) {scriptList.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  get addVisible() {return addVisible.value;},
  set addVisible(v: DynamicValue) {addVisible.value = v;},
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get editUuid() {return editUuid.value;},
  set editUuid(v: DynamicValue) {editUuid.value = v;},
  get editVisible() {return editVisible.value;},
  set editVisible(v: DynamicValue) {editVisible.value = v;},
  get textAreValue() {return textAreValue.value;},
  set textAreValue(v: DynamicValue) {textAreValue.value = v;},
  get componentContext() {return componentContext.value;},
  set componentContext(v: DynamicValue) {componentContext.value = v;},
  get fieldValue() {return fieldValue.value;},
  set fieldValue(v: DynamicValue) {fieldValue.value = v;},
  get PlanForm() {return PlanForm;},
  get editForm() {return editForm;},
  GetScriptList: GetScriptList,
  GetReportTempletes: GetReportTempletes,
  onClose: onClose,
  DelDeviceList: DelDeviceList,
  AddDeviceList: AddDeviceList,
  refresh: refresh,
  ChargeTaskContent: ChargeTaskContent,
  onChangeStatus: onChangeStatus,
  GoToEdit: GoToEdit,
  EditTaskPlan: EditTaskPlan,
  getTaskList: getTaskList,
  AddTaskPlan: AddTaskPlan,
  ShowDeviceDataModel: ShowDeviceDataModel,
  deleteRecord: deleteRecord,
  onSelectData: onSelectData,
  GetSQLReportTemplates: GetSQLReportTemplates,
  formatDate: formatDate,
  TaskPlanFilters: TaskPlanFilters
};
const __refsList: Record<string, DynamicValue> = { "deviceDataModel": __ref_deviceDataModel };
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
SqlTemplateSource.value = [];
scriptListSave.value = [];
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
SelectDeviceIndex.value = 0;
TaskContent.value = 0;
isEdit.value = false;
TaskExecPlan.value = [];
TaskTime.value = "";
reportTemplete.value = [];
SQLReportTemplate.value = [];
TaskExecPlanList.value = [{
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
}];
DataRecordType.value = 0;
SetDeviceList.value = [{
  deviceSN: "",
  dataName: "",
  DataSN: "",
  Value: ""
}];
supportTaskList.value = [{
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
}];
alarmStatus.value = 2;
recordStatus.value = 0;
messageShowLoad.value = false;
advanced.value = true;
refIconLoading.value = false;
columns.value = [{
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
}];
DataTypeList.value = [{
  name: sfcVm.$t("dataModel.static.DataTypeBool"),
  value: 2
}, {
  name: sfcVm.$t("dataModel.static.DataTypeBit"),
  value: 3
}, {
  name: sfcVm.$t("dataModel.static.DataTypeInt"),
  value: 1
}, {
  name: sfcVm.$t("dataModel.static.DataTypeDouble"),
  value: 4
}];
supportDeviceList.value = [];
dataSource.value = [];
reportTempleteList.value = [];
scriptList.value = [];
selectedRows.value = [];
addVisible.value = false;
error.value = "";
editUuid.value = "";
editVisible.value = false;
textAreValue.value = "";
componentContext.value = this;
fieldValue.value = 1;
__onMounted(function () {
  sfcVm.GetReportTempletes();
  sfcVm.GetSQLReportTemplates();
  sfcVm.dataSource = [];
  sfcVm.getTaskList();
  sfcVm.GetScriptList();
});
__onActivated(function () {
  sfcVm._hasBeenActivated && (sfcVm.dataSource = [], sfcVm.getTaskList(), sfcVm.GetScriptList());
  sfcVm._hasBeenActivated = true;
});
(() => {

})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/ops/TaskPlan.css"></style>
