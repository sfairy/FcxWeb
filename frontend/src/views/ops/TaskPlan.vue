<template>

<a-card class="view-task-plan">
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true,isEdit=false; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin class="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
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
                        <a class="u-color-13c2c2" @click="GoToEdit(slotData)">
                          <AppIcon name="edit">
                          </AppIcon>
                          {{ $t('dataModel.modelDetail') }}</a>
                          |
                          <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.TaskUuid)">
                            <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                            </AppIcon></template>
                            <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                            </AppIcon>
                            <a class="u-color-eb2f96">
                              {{ $t('dataModel.delete') }}</a>
                            </a-popconfirm>
                          </div>
                        </template>
                      </a-table>
                    </a-spin>
                    <a-drawer :title="isEdit?$t('TaskPlan.TaskEdit'):$t('TaskPlan.AddTaskTitle')" :width="720" :zIndex="900" :open="addVisible" root-class-name="drawer-body-bottom-80" @close="onClose">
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
                                        <a-input class="u-width-100pct" v-model:value="PlanForm.model['TaskTime']" >
                                        </a-input>
                                      </a-tooltip>
                                    </a-col>
                                  </template>
                                  <template v-else>
                                    <a-col :span="12">
                                      <a-time-picker class="u-width-100pct" v-model:value="PlanForm.model['TaskTime']" >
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
                                              <icon-font class="u-margin-top-5px-font-size-20px" type="icon-shanchu" @click="DelDeviceList(index)">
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
                                      <div class="drawer-footer-bar">
                                        <template v-if="!(isEdit)">
                                          <a-button class="u-margin-right-8px" type="primary" @click="AddTaskPlan()">
                                            {{ $t('TaskPlan.TaskAdd') }}</a-button>
                                          </template>
                                          <template v-if="isEdit">
                                            <a-button class="u-margin-right-8px" type="primary" @click="EditTaskPlan()">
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
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { dayjs } from "@/utils/date";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import * as reportTemplateApi from "@/api/services/ReportTemplateApi";
import * as scriptApi from "@/api/services/ScriptApi";
import * as sqlReportApi from "@/api/services/SqlReportApi";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";
defineOptions({ name: "TaskPlan" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue = dayjs;
function resolveValue(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult.apply(__state, arguments as DynamicValue);
}
var aResult: DynamicValue = runTask(getTaskRuntime().mark(function resolveValueQuinary(currentFieldValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.TASKPLANAADD, request.httpMethods.POST, currentFieldValue));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValueQuinary);
}));
function resolveValueSecondary(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSecondary.apply(__state, arguments as DynamicValue);
}
var aResultSecondary: DynamicValue = runTask(getTaskRuntime().mark(function resolveValueSenary(entryValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.TASKPLANDEL, request.httpMethods.POST, entryValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValueSenary);
}));
function resolveValueTertiary(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultTertiary.apply(__state, arguments as DynamicValue);
}
var aResultTertiary: DynamicValue = runTask(getTaskRuntime().mark(function resolveValueSeptenary(optionValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursorSecondary?: DynamicValue) {
    for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
      case 0:
        return loopCursorSecondary.abrupt("return", request.request(routes.TASKPLANEDIT, request.httpMethods.POST, optionValue));
      case 1:
      case "end":
        return loopCursorSecondary.stop();
    }
  }, resolveValueSeptenary);
}));
function resolveValueQuaternary(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultQuaternary.apply(__state, arguments as DynamicValue);
}
var aResultQuaternary: DynamicValue = runTask(getTaskRuntime().mark(function resolveValueOctonary() {
  return getTaskRuntime().wrap(function (loopCursorTertiary?: DynamicValue) {
    for (;;) switch (loopCursorTertiary.prev = loopCursorTertiary.next) {
      case 0:
        return loopCursorTertiary.abrupt("return", request.request(routes.TASKPLANLIST, request.httpMethods.POST));
      case 1:
      case "end":
        return loopCursorTertiary.stop();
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
  var componentInstance = __state;
  __state.scriptList = [];
  scriptApi.getScriptList().then(function (response?: DynamicValue) {
    componentInstance.refIconLoading = false;
    response.data.code == 200 ? (componentInstance.scriptList = response.data.list, componentInstance.addVisible = false) : response.data.code == 2001 ? __message.error(componentInstance.$t("displayModel.ModelExist"), 3) : response.data.code == 2003 && __message.error(componentInstance.$t("displayModel.AddModelFailed"), 3);
  });
}
function GetReportTempletes() {
  var componentInstanceSecondary = __state;
  componentInstanceSecondary.loading = true;
  __state.reportTempleteList = [];
  reportTemplateApi.getReportTemplete().then(function (responseSecondary?: DynamicValue) {
    componentInstanceSecondary.loading = false;
    responseSecondary.data.code == 0 && (null == responseSecondary.data.list ? componentInstanceSecondary.reportTempleteList = [] : componentInstanceSecondary.reportTempleteList = responseSecondary.data.list);
  }).finally(function () {
    componentInstanceSecondary.loading = false;
  });
}
function onClose() {
  __state.addVisible = false;
}
function DelDeviceList(cellValue) {
  __state.SetDeviceList.splice(cellValue, 1);
}
function AddDeviceList() {
  __state.SetDeviceList.push({
    deviceSN: "",
    dataName: "",
    DataSN: "",
    Value: ""
  });
}
function refresh() {
  __state.refIconLoading = true;
  __state.getTaskList();
}
function ChargeTaskContent(rowValue) {
  __state.TaskContent = rowValue;
}
function onChangeStatus(payloadValue, statusValue) {
  var componentInstanceTertiary = __state;
  statusValue.Status = payloadValue ? 1 : 0;
  resolveValueTertiary({
    uuid: statusValue.TaskUuid,
    data: statusValue
  }).then(function (responseTertiary?: DynamicValue) {
    responseTertiary.data.code == 200 ? (componentInstanceTertiary.getTaskList(), __message.success(componentInstanceTertiary.$t("dataModel.static.EditSuccess"), 3)) : __message.error(componentInstanceTertiary.$t("dataModel.static.EditFailed"), 3);
  });
}
function GoToEdit(statusValueSecondary) {
  var componentInstanceQuaternary = __state;
  if (__state.isEdit = true, __state.addVisible = true, __state.taskStatus = statusValueSecondary.Status, componentInstanceQuaternary.EditUUid = statusValueSecondary.TaskUuid, componentInstanceQuaternary.TaskExecPlan = [], componentInstanceQuaternary.SetDeviceList = [], "" == statusValueSecondary.SetDeviceList) componentInstanceQuaternary.SetDeviceList = [];else try {
    componentInstanceQuaternary.SetDeviceList = JSON.parse(statusValueSecondary.SetDeviceList);
  } catch (currentFieldValueTertiary: DynamicValue) {
    componentInstanceQuaternary.SetDeviceList = [];
  }
  var textPayloadSecondary = "";
  if (statusValueSecondary.TaskType == 1) {
    componentInstanceQuaternary.TaskExecPlan.push(7);
    textPayloadSecondary = statusValueSecondary.CronExpression;
  } else {
    var derivedListSecondary = (statusValueSecondary.CronExpression || "").trim().split(/\s+/);
    if (derivedListSecondary.length >= 6) {
      for (var derivedListTertiary = derivedListSecondary[5].split(","), numericValueTertiary = 0; numericValueTertiary < derivedListTertiary.length; numericValueTertiary++) {
        var numericValueQuaternary = parseInt(derivedListTertiary[numericValueTertiary]);
        !isNaN(numericValueQuaternary) && numericValueQuaternary >= 0 && numericValueQuaternary <= 6 && componentInstanceQuaternary.TaskExecPlan.push(numericValueQuaternary);
      }
      textPayloadSecondary = computedValue(derivedListSecondary[2] + ":" + derivedListSecondary[1] + ":" + derivedListSecondary[0], "HH:mm:ss");
    }
  }
  if (componentInstanceQuaternary.TaskContent = statusValueSecondary.TaskContent, componentInstanceQuaternary.TaskContent == 5) try {
    componentInstanceQuaternary.reportTemplete = JSON.parse(statusValueSecondary.ReportTempleteList);
  } catch (currentFieldValueQuaternary: DynamicValue) {
    componentInstanceQuaternary.reportTemplete = [];
  } else {
    if (componentInstanceQuaternary.TaskContent == 6) try {
      componentInstanceQuaternary.scriptListSave = JSON.parse(statusValueSecondary.ScriptList);
    } catch (currentFieldValueQuinary: DynamicValue) {
      componentInstanceQuaternary.scriptListSave = [];
    } else {
      if (componentInstanceQuaternary.TaskContent == 9) try {
        componentInstanceQuaternary.SQLReportTemplate = JSON.parse(statusValueSecondary.SQLReportTempleteList);
      } catch (currentFieldValueSenary: DynamicValue) {
        componentInstanceQuaternary.SQLReportTemplate = [];
      }
    }
  }
  setTimeout(function () {
    componentInstanceQuaternary.PlanForm.setFieldsValue({
      TaskName: statusValueSecondary.TaskName,
      TaskTime: textPayloadSecondary,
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
  var componentInstanceQuinary = __state;
  __state.PlanForm.validateFields(function (fieldValueSecondary?: DynamicValue) {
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
  var componentInstanceSenary = __state;
  resolveValueQuaternary().then(function (responseQuinary?: DynamicValue) {
    componentInstanceSenary.refIconLoading = false;
    responseQuinary.data.code == 200 ? componentInstanceSenary.dataSource = responseQuinary.data.list : responseQuinary.data.code == 2004 ? __message.error(componentInstanceSenary.$t("displayModel.modelHavedBind"), 3) : __message.error(componentInstanceSenary.$t("displayModel.DelModelFailed"), 3);
  });
}
function AddTaskPlan() {
  var componentInstanceSeptenary = __state;
  __state.isEdit = false;
  __state.PlanForm.validateFields(function (fieldValueTertiary?: DynamicValue) {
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
  __state.$refs.deviceDataModel.showDataModal();
}
function deleteRecord(fieldValueSenary) {
  var componentInstanceOctonary = __state;
  resolveValueSecondary({
    TaskUuid: fieldValueSenary
  }).then(function (responseSeptenary?: DynamicValue) {
    componentInstanceOctonary.refIconLoading = false;
    responseSeptenary.data.code == 200 ? (componentInstanceOctonary.getTaskList(), __message.success(componentInstanceOctonary.$t("displayModel.DelModelSuccess"), 3)) : __message.error(componentInstanceOctonary.$t("displayModel.DelModelFailed"), 3);
  });
}
function onSelectData(recordItem) {
  -1 == recordItem.DeviceType ? (__state.SetDeviceList[__state.SelectDeviceIndex].Value = "", __state.SetDeviceList[__state.SelectDeviceIndex].deviceSN = recordItem.DeviceSN, __state.SetDeviceList[__state.SelectDeviceIndex].dataName = recordItem.DeviceName + "\\" + recordItem.name, __state.SetDeviceList[__state.SelectDeviceIndex].DataSN = recordItem.uuid) : __message.error(__state.$t("TaskPlan.SelectError"), 3);
}
function GetSQLReportTemplates() {
  var componentInstanceNonary = __state;
  componentInstanceNonary.loading = true;
  __state.SqlTemplateSource = [];
  sqlReportApi.getSQLReportTemplete().then(function (responseOctonary?: DynamicValue) {
    componentInstanceNonary.loading = false;
    responseOctonary.data.code == 0 && (null == responseOctonary.data.list ? componentInstanceNonary.SqlTemplateSource = [] : componentInstanceNonary.SqlTemplateSource = responseOctonary.data.list);
  }).finally(function () {
    componentInstanceNonary.loading = false;
  });
}
function formatDate(inputValue) {
  return dateUtils.formatDateTimeValue(inputValue, "yyyy-MM-dd hh:mm:ss");
}
function TaskPlanFilters(resultValue, taskExecPlanListValue) {
  var localValue = resultValue,
    textPayload = "";
  try {
    for (var derivedList = (localValue = localValue.split(" "))[5].split(","), numericValue = 0; numericValue < derivedList.length; numericValue++) for (var numericValueSecondary = 0; numericValueSecondary < taskExecPlanListValue.TaskExecPlanList.length; numericValueSecondary++) parseInt(derivedList[numericValue]) == taskExecPlanListValue.TaskExecPlanList[numericValueSecondary].value && (textPayload = textPayload + taskExecPlanListValue.$t(taskExecPlanListValue.TaskExecPlanList[numericValueSecondary].name) + ",");
    textPayload = textPayload + localValue[2] + ":" + localValue[1] + ":" + localValue[0];
  } catch (currentFieldValueSecondary: DynamicValue) {
    textPayload = resultValue;
  }
  return textPayload;
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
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
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
  name: __state.$t("dataModel.static.DataTypeBool"),
  value: 2
}, {
  name: __state.$t("dataModel.static.DataTypeBit"),
  value: 3
}, {
  name: __state.$t("dataModel.static.DataTypeInt"),
  value: 1
}, {
  name: __state.$t("dataModel.static.DataTypeDouble"),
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
  __state.GetReportTempletes();
  __state.GetSQLReportTemplates();
  __state.dataSource = [];
  __state.getTaskList();
  __state.GetScriptList();
});
__onActivated(function () {
  __state._hasBeenActivated && (__state.dataSource = [], __state.getTaskList(), __state.GetScriptList());
  __state._hasBeenActivated = true;
});
(() => {

})();
defineExpose(__state);</script>
<style src="@/styles/views/ops/TaskPlan.css"></style>
