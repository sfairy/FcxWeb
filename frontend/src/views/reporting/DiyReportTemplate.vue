<template>

<a-card>
  <a-button type="primary" @click="(event) => { addVisible=true,textAreValue='',SelectDevice=[],SelectAlarmData=7,SelectPeriod=3; }">
    {{ $t('configComponent.video.AddVideo') }}</a-button>
    <a-divider type="vertical">
    </a-divider>
    <a-button :disabled="messageShowLoad" type="default" @click="GetReportTempletes()">
      {{ $t('configComponent.video.VideoRefresh') }}</a-button>
      <div style="margin-top: 5px">
        <a-table rowKey="Name" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #Status="slotScope">
              <span>
                <template v-if="1==slotScope">
                  <div style="color: #74f808">
                    {{ $t('configComponent.video.VideoOnline') }}</div>
                  </template>
                  <template v-else>
                    <template v-if="0==slotScope">
                      <div style="color: #ea1111">
                        {{ $t('configComponent.video.VideoOffline') }}</div>
                      </template>
                    </template>
                  </span>
                </template>
                <template #Opt="slotScope, slotData">
                  <div>
                    <a-button style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" type="link" :disabled="IsExport" @click="goToEdit(slotData)">
                      <AppIcon name="edit">
                      </AppIcon>
                      <span style="margin-left: 2px">
                        {{ $t('monitor.nodeEdit') }}</span>
                      </a-button>
                      |
                      <a-button style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" type="link" :disabled="IsExport" @click="HandExport(slotData)">
                        <AppIcon name="export">
                        </AppIcon>
                        <span style="margin-left: 2px">
                          {{ $t('diyReportTemplete.HandExport') }}</span>
                        </a-button>
                        |
                        <router-link style="color: darkorange" :disabled="IsExport" :to="'/Reporting/ReportTempleteContent/'.concat(slotData.Uuid)">
                          <AppIcon name="file-excel">
                          </AppIcon>
                          {{ $t('diyReportTemplete.TempleteContent') }}</router-link>
                          |
                          <a-popconfirm :disabled="IsExport" :title="$t('configComponent.video.DelVideoConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="DelTemplateAction(slotData.Uuid)">
                            <template #icon><AppIcon style="color: red" name="question-circle-o" >
                            </AppIcon></template>
                            <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                            </AppIcon>
                            <a style="color: #eb2f96">
                              {{ $t('configComponent.video.DelVideo') }}</a>
                            </a-popconfirm>
                          </div>
                        </template>
                      </a-table>
                    </div>
                    <a-modal :title="$t('configComponent.video.AddVideo')" v-model:open="addVisible" @ok="AddTemplateAction">
                      <a-form ref="__form_ref_AddForm" :model="AddForm.model"  :label-col="{span:4}" :wrapper-col="{span:19}">
                        <a-form-item :name="'Name'" :rules="[{required:true}]" :label="$t('diyReportTemplete.Name')">
                          <a-input v-model:value="AddForm.model['Name']" >
                          </a-input>
                        </a-form-item>
                        <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')">
                          <a-tree-select style="width: 100%" show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model:value="SelectDevice">
                          </a-tree-select>
                        </a-form-item>
                        <a-form-item :label="$t('diyReport.TimeGe')">
                          <a-select style="width: 100%" v-model:value="SelectAlarmData">
                            <template :key="index" v-for="(item, index) in TimeGeList">
                              <a-select-option :value="item.value" >
                                {{ $t(item.name) }}</a-select-option>
                              </template>
                            </a-select>
                          </a-form-item>
                          <a-form-item :label="$t('diyReportTemplete.Period')">
                            <a-select style="width: 100%" v-model:value="SelectPeriod">
                              <template :key="index" v-for="(item, index) in Period">
                                <a-select-option :value="item.value" >
                                  {{ $t(item.name) }}</a-select-option>
                                </template>
                              </a-select>
                            </a-form-item>
                            <a-form-item :name="'Describe'" :rules="[{required:true,message:$t('diyReportTemplete.Describe')}]" :label="$t('diyReportTemplete.Describe')">
                              <Mtextarea v-model="AddForm.model['Describe']" rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false"  >
                              </Mtextarea>
                            </a-form-item>
                          </a-form>
                        </a-modal>
                        <a-modal :title="$t('configComponent.video.AddVideo')" v-model:open="editVisible" @ok="EditTempleteAction">
                          <a-form ref="__form_ref_EditForm" :model="EditForm.model"  :label-col="{span:4}" :wrapper-col="{span:19}">
                            <a-form-item :name="'Name'" :rules="[{required:true}]" :label="$t('diyReportTemplete.Name')">
                              <a-input v-model:value="EditForm.model['Name']" >
                              </a-input>
                            </a-form-item>
                            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')">
                              <a-tree-select style="width: 100%" show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model:value="SelectDevice">
                              </a-tree-select>
                            </a-form-item>
                            <a-form-item :label="$t('diyReport.TimeGe')">
                              <a-select style="width: 100%" v-model:value="SelectAlarmData">
                                <template :key="index" v-for="(item, index) in TimeGeList">
                                  <a-select-option :value="item.value" >
                                    {{ $t(item.name) }}</a-select-option>
                                  </template>
                                </a-select>
                              </a-form-item>
                              <a-form-item :label="$t('diyReportTemplete.Period')">
                                <a-select style="width: 100%" v-model:value="SelectPeriod">
                                  <template :key="index" v-for="(item, index) in Period">
                                    <a-select-option :value="item.value" >
                                      {{ $t(item.name) }}</a-select-option>
                                    </template>
                                  </a-select>
                                </a-form-item>
                                <a-form-item :name="'Describe'" :rules="[{required:true,message:$t('diyReportTemplete.Describe')}]" :label="$t('diyReportTemplete.Describe')">
                                  <Mtextarea v-model="EditForm.model['Describe']" rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false"  >
                                  </Mtextarea>
                                </a-form-item>
                              </a-form>
                            </a-modal>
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
import * as dateFormat from "@/utils/modules/DateFormat";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as reportTemplateApi from "@/api/services/ReportTemplateApi";
import * as monitorApi from "@/api/services/MonitorApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "diyDataHistoryTemplete" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const Mtextarea = TextareaWithCountComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_AddForm = __ref(null);
const __form_ref_EditForm = __ref(null);
const AddForm = __createLegacyForm({ formRef: __form_ref_AddForm }) as unknown as Record<string, DynamicValue>;
const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const messageShowLoad = __ref(undefined);
const pagination = __ref(undefined);
const textAreValue = __ref(undefined);
const editVisible = __ref(undefined);
const addVisible = __ref(undefined);
const SelectAlarmData = __ref(undefined);
const SelectPeriod = __ref(undefined);
const IsExport = __ref(undefined);
const TimeGeList = __ref(undefined);
const Period = __ref(undefined);
const columns = __ref(undefined);
const dataSource = __ref(undefined);
const SelectDevice = __ref(undefined);
const deviceTreeData = __ref(undefined);
function getMonitorTree() {
  var componentInstance = sfcVm;
  sfcVm.deviceTreeData = [];
  monitorApi.monitorTree().then(function (response?: DynamicValue) {
    response.data.code == 0 && (componentInstance.deviceTreeData = response.data.list);
  });
}
function HandExport(uuidValue) {
  var componentInstanceSecondary = sfcVm,
    uuidRecord: Record<string, DynamicValue> = {
      uuid: uuidValue.Uuid
    };
  __message.loading({
    content: componentInstanceSecondary.$t("diyReportTemplete.ExportLoading"),
    duration: 0
  });
  componentInstanceSecondary.IsExport = true;
  reportTemplateApi.handExport(uuidRecord).then(function (responseSecondary?: DynamicValue) {
    if (responseSecondary.data.code == 0) {
      __message.destroy();
      var createElementValue = document.createElement("a");
      createElementValue.href = responseSecondary.data.path;
      createElementValue.setAttribute("download", uuidValue.Name + ".zip");
      createElementValue.style.display = "none";
      document.body.appendChild(createElementValue);
      setTimeout(function () {
        createElementValue.click();
        document.body.removeChild(createElementValue);
      }, 66);
    } else {
      componentInstanceSecondary.IsExport = false;
      __message.destroy();
      __message.error(componentInstanceSecondary.$t("diyReportTemplete.HandExportFailed"));
    }
  }).finally(function () {
    componentInstanceSecondary.IsExport = false;
  });
}
function AddTemplateAction() {
  var componentInstanceTertiary = sfcVm,
    componentInstanceQuaternary = sfcVm;
  sfcVm.AddForm.validateFields(function (fieldValue?: DynamicValue) {
    if (!fieldValue) {
      var nameRecord: Record<string, DynamicValue> = {
        Name: componentInstanceTertiary.AddForm.getFieldValue("Name"),
        DeviceUuids: JSON.stringify(componentInstanceTertiary.SelectDevice),
        TimeGe: componentInstanceTertiary.SelectAlarmData,
        Period: componentInstanceTertiary.SelectPeriod,
        Describe: componentInstanceTertiary.textAreValue
      };
      reportTemplateApi.addReportTemplete(nameRecord).then(function (responseTertiary?: DynamicValue) {
        responseTertiary.data.code == 0 ? (componentInstanceQuaternary.GetReportTempletes(), componentInstanceQuaternary.addVisible = false) : __message.success(componentInstanceQuaternary.$t("alarm.trigger.AddFailed"));
      });
    }
  });
}
function EditTempleteAction() {
  var componentInstanceQuinary = sfcVm,
    componentInstanceSenary = sfcVm;
  sfcVm.EditForm.validateFields(function (entryValue?: DynamicValue) {
    if (!entryValue) {
      var uuidRecordSecondary: Record<string, DynamicValue> = {
        uuid: componentInstanceSenary.editUuid,
        data: {
          Name: componentInstanceQuinary.EditForm.getFieldValue("Name"),
          DeviceUuids: JSON.stringify(componentInstanceQuinary.SelectDevice),
          TimeGe: componentInstanceQuinary.SelectAlarmData,
          Period: componentInstanceQuinary.SelectPeriod,
          Describe: componentInstanceQuinary.textAreValue
        }
      };
      reportTemplateApi.editReportTemplete(uuidRecordSecondary).then(function (responseQuaternary?: DynamicValue) {
        responseQuaternary.data.code == 0 ? (componentInstanceSenary.GetReportTempletes(), __message.success(componentInstanceSenary.$t("alarm.trigger.EditSuccess")), componentInstanceSenary.editVisible = false) : __message.success(componentInstanceSenary.$t("VideoManager.EditFailed"));
      });
    }
  });
}
function goToEdit(uuidValueSecondary) {
  sfcVm.editUuid = uuidValueSecondary.Uuid;
  sfcVm.textAreValue = uuidValueSecondary.Describe;
  uuidValueSecondary.TimeGe == 0 ? sfcVm.SelectAlarmData = 7 : sfcVm.SelectAlarmData = uuidValueSecondary.TimeGe;
  uuidValueSecondary.Period == 0 ? sfcVm.SelectPeriod = 3 : sfcVm.SelectPeriod = uuidValueSecondary.Period;
  try {
    sfcVm.SelectDevice = JSON.parse(uuidValueSecondary.DeviceUuids);
  } catch (localValue: DynamicValue) {
    sfcVm.SelectDevice = [];
  }
  var componentInstanceSeptenary = sfcVm;
  sfcVm.editVisible = true;
  __message.loading(sfcVm.$t("monitor.loading"), 0.5);
  setTimeout(function () {
    componentInstanceSeptenary.EditForm.setFieldsValue({
      Name: uuidValueSecondary.Name,
      Describe: uuidValueSecondary.Describe
    });
  }, 200);
}
function DelTemplateAction(dataValue) {
  var componentInstanceOctonary = sfcVm,
    uuidRecordTertiary: Record<string, DynamicValue> = {
      Uuid: dataValue
    };
  reportTemplateApi.delReportTemplete(uuidRecordTertiary).then(function (responseQuinary?: DynamicValue) {
    responseQuinary.data.code == 0 ? (componentInstanceOctonary.GetReportTempletes(), __message.success(componentInstanceOctonary.$t("component.systemImageModel.delImageSuccess")), componentInstanceOctonary.addVisible = false) : __message.error(componentInstanceOctonary.$t("component.systemImageModel.delImageFailed"));
  });
}
function GetReportTempletes() {
  var componentInstanceNonary = sfcVm;
  componentInstanceNonary.loading = true;
  sfcVm.dataSource = [];
  reportTemplateApi.getReportTemplete().then(function (responseSenary?: DynamicValue) {
    componentInstanceNonary.loading = false;
    responseSenary.data.code == 0 && (null == responseSenary.data.list ? componentInstanceNonary.dataSource = [] : componentInstanceNonary.dataSource = responseSenary.data.list);
  }).finally(function () {
    componentInstanceNonary.loading = false;
  });
}
function formatDate(itemValue) {
  return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
}
const __state: Record<string, DynamicValue> = {
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get textAreValue() {return textAreValue.value;},
  set textAreValue(v: DynamicValue) {textAreValue.value = v;},
  get editVisible() {return editVisible.value;},
  set editVisible(v: DynamicValue) {editVisible.value = v;},
  get addVisible() {return addVisible.value;},
  set addVisible(v: DynamicValue) {addVisible.value = v;},
  get SelectAlarmData() {return SelectAlarmData.value;},
  set SelectAlarmData(v: DynamicValue) {SelectAlarmData.value = v;},
  get SelectPeriod() {return SelectPeriod.value;},
  set SelectPeriod(v: DynamicValue) {SelectPeriod.value = v;},
  get IsExport() {return IsExport.value;},
  set IsExport(v: DynamicValue) {IsExport.value = v;},
  get TimeGeList() {return TimeGeList.value;},
  set TimeGeList(v: DynamicValue) {TimeGeList.value = v;},
  get Period() {return Period.value;},
  set Period(v: DynamicValue) {Period.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get SelectDevice() {return SelectDevice.value;},
  set SelectDevice(v: DynamicValue) {SelectDevice.value = v;},
  get deviceTreeData() {return deviceTreeData.value;},
  set deviceTreeData(v: DynamicValue) {deviceTreeData.value = v;},
  get AddForm() {return AddForm;},
  get EditForm() {return EditForm;},
  getMonitorTree: getMonitorTree,
  HandExport: HandExport,
  AddTemplateAction: AddTemplateAction,
  EditTempleteAction: EditTempleteAction,
  goToEdit: goToEdit,
  DelTemplateAction: DelTemplateAction,
  GetReportTempletes: GetReportTempletes,
  formatDate: formatDate
};
const __refsList: Record<string, DynamicValue> = {};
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
messageShowLoad.value = false;
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
textAreValue.value = "";
editVisible.value = false;
addVisible.value = false;
SelectAlarmData.value = 7;
SelectPeriod.value = 3;
IsExport.value = false;
TimeGeList.value = [{
  value: 1,
  name: "diyReport.TimeGeOneMin"
}, {
  value: 2,
  name: "diyReport.TimeGeFiveMin"
}, {
  value: 3,
  name: "diyReport.TimeGeTenMin"
}, {
  value: 4,
  name: "diyReport.TimeGeTenFiveMin"
}, {
  value: 5,
  name: "diyReport.TimeGeTenThreeMin"
}, {
  value: 6,
  name: "diyReport.TimeGeTenOneHour"
}, {
  value: 7,
  name: "diyReport.TimeGeTenOneDay"
}];
Period.value = [{
  value: 1,
  name: "diyReportTemplete.PeriodList.oneDay"
}, {
  value: 2,
  name: "diyReportTemplete.PeriodList.threeDay"
}, {
  value: 3,
  name: "diyReportTemplete.PeriodList.sevenDay"
}, {
  value: 4,
  name: "diyReportTemplete.PeriodList.fivethDay"
}, {
  value: 5,
  name: "diyReportTemplete.PeriodList.onemonth"
}];
columns.value = [{
  slotName: "diyReportTemplete.Name",
  width: "15%",
  scopedSlots: {
    customRender: "Name",
    title: "diyReportTemplete.Name"
  },
  dataIndex: "Name"
}, {
  width: "20%",
  slotName: "diyReportTemplete.Describe",
  scopedSlots: {
    customRender: "Describe",
    title: "diyReportTemplete.Describe"
  },
  dataIndex: "Describe"
}, {
  slotName: "configComponent.video.TableVideoOpt",
  width: "20%",
  scopedSlots: {
    customRender: "Opt",
    title: "configComponent.video.TableVideoOpt"
  }
}];
dataSource.value = [];
SelectDevice.value = [];
deviceTreeData.value = [];
__onMounted(function () {
  sfcVm.getMonitorTree();
  sfcVm.GetReportTempletes();
});
__onActivated(function () {

});
(() => {

})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/reporting/DiyReportTemplate.css"></style>
