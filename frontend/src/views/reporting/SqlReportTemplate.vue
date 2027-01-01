<template>

<a-card>
  <a-button type="primary" @click="(event) => { addVisible=true,textAreValue='',SelectDevice=[],SelectAlarmData=7,SelectPeriod=3; }">
    {{ $t('configComponent.video.AddVideo') }}</a-button>
    <a-divider type="vertical">
    </a-divider>
    <a-button :disabled="messageShowLoad" type="default" @click="GetSQLReportTemplates()">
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
                      <a-divider type="vertical">
                      </a-divider>
                      <a-upload name="file" :multiple="false" :action="upFileUrl+'/'+slotData.Uuid" :showUploadList="false" @change="localUpgradeCharge">
                        <a-button type="link">
                          <icon-font type="icon-SQLjiaoben">
                          </icon-font>
                          {{ $t('diyReportTemplete.SQLImportTemplate') }}</a-button>
                        </a-upload>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-button style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" type="link" @click="goToEditSql(slotData)">
                          <AppIcon name="export">
                          </AppIcon>
                          <span style="margin-left: 2px">
                            {{ $t('diyReportTemplete.SQLQuery') }}</span>
                          </a-button>
                          <a-divider type="vertical">
                          </a-divider>
                          <a-button style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" type="link" @click="ExportReport(slotData)">
                            <AppIcon name="export">
                            </AppIcon>
                            <span style="margin-left: 2px">
                              {{ $t('diyReportTemplete.ExportReport') }}</span>
                            </a-button>
                            <a-divider type="vertical">
                            </a-divider>
                            <a-popconfirm :disabled="IsExport" :title="$t('configComponent.video.DelVideoConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="DelSQLTemplateAction(slotData.Uuid)">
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
                      <a-modal :title="$t('configComponent.video.AddVideo')" v-model:open="addVisible" @ok="SQLAddTemplateAction">
                        <a-form ref="__form_ref_AddForm" :model="AddForm.model"  :label-col="{span:4}" :wrapper-col="{span:19}">
                          <a-form-item :name="'Name'" :rules="[{required:true}]" :label="$t('diyReportTemplete.Name')">
                            <a-input v-model:value="AddForm.model['Name']" >
                            </a-input>
                          </a-form-item>
                          <a-form-item :name="'Describe'" :rules="[{required:true,message:$t('diyReportTemplete.Describe')}]" :label="$t('diyReportTemplete.Describe')">
                            <Mtextarea v-model="AddForm.model['Describe']" rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false"  >
                            </Mtextarea>
                          </a-form-item>
                        </a-form>
                      </a-modal>
                      <a-modal :title="$t('configComponent.video.AddVideo')" v-model:open="editVisible" @ok="EditSQLTemplateAction">
                        <a-form ref="__form_ref_EditForm" :model="EditForm.model"  :label-col="{span:4}" :wrapper-col="{span:19}">
                          <a-form-item :name="'Name'" :rules="[{required:true}]" :label="$t('diyReportTemplete.Name')">
                            <a-input v-model:value="EditForm.model['Name']" >
                            </a-input>
                          </a-form-item>
                          <a-form-item :name="'Describe'" :rules="[{required:true,message:$t('diyReportTemplete.Describe')}]" :label="$t('diyReportTemplete.Describe')">
                            <Mtextarea v-model="EditForm.model['Describe']" rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false"  >
                            </Mtextarea>
                          </a-form-item>
                        </a-form>
                      </a-modal>
                      <a-modal :open="sqlVisible" :title="$t('displayConfig.Properties.CodeEditDig')" :width="600" :height="800" :destroyOnClose="true" :maskClosable="false" :maskStyle="{}" :mask="false" @cancel="(event) => { sqlVisible=false; }" @ok="EditSQLTemplateQuery">
                        <div>
                          <template v-if="sqlVisible">
                            <code-editor :editorValue="codePopUpValue" language="javascript" @input="(event) => { return changeCodeTextarea(event); }">
                            </code-editor>
                          </template>
                        </div>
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
import * as sqlReportApi from "@/api/services/SqlReportApi";
import * as routes from "@/constants/Routes";
import CommonEditorComponent from "@/components/common/CommonEditor.vue";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "SQLDataHistoryTemplete" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const Mtextarea = TextareaWithCountComponent;
const codeEditor = CommonEditorComponent;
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
const isFullscreen = __ref(undefined);
const codePopUpValue = __ref(undefined);
const sqlVisible = __ref(undefined);
const textAreValue = __ref(undefined);
const editVisible = __ref(undefined);
const addVisible = __ref(undefined);
const SelectAlarmData = __ref(undefined);
const SelectPeriod = __ref(undefined);
const IsExport = __ref(undefined);
const upFileUrl = __ref(undefined);
const columns = __ref(undefined);
const dataSource = __ref(undefined);
const SelectDevice = __ref(undefined);
const deviceTreeData = __ref(undefined);
function changeCodeTextarea(itemValue) {
  sfcVm.codePopUpValue = itemValue;
}
function localUpgradeCharge(fileValue) {
  if (sfcVm.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    responseValue.Code == 0 ? __message.success("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.importSuccess")) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.FormatError")) : __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else fileValue.file.status;
  sfcVm.messageShowLoad = false;
}
function ExportReport(uuidValue) {
  var componentInstance = sfcVm,
    uuidRecord: Record<string, DynamicValue> = {
      uuid: uuidValue.Uuid
    };
  __message.loading({
    content: componentInstance.$t("diyReportTemplete.ExportLoading"),
    duration: 0
  });
  componentInstance.IsExport = true;
  sqlReportApi.exportSQLTemplate(uuidRecord).then(function (response?: DynamicValue) {
    if (response.data.code == 0) {
      __message.destroy();
      var createElementValue = document.createElement("a");
      createElementValue.href = response.data.path;
      createElementValue.setAttribute("download", uuidValue.Name + ".zip");
      createElementValue.style.display = "none";
      document.body.appendChild(createElementValue);
      setTimeout(function () {
        createElementValue.click();
        document.body.removeChild(createElementValue);
      }, 66);
    } else {
      componentInstance.IsExport = false;
      __message.destroy();
      __message.error(componentInstance.$t("diyReportTemplete.HandExportFailed"));
    }
  }).finally(function () {
    componentInstance.IsExport = false;
  });
}
function SQLAddTemplateAction() {
  var componentInstanceSecondary = sfcVm,
    componentInstanceTertiary = sfcVm;
  sfcVm.AddForm.validateFields(function (fieldValue?: DynamicValue) {
    if (!fieldValue) {
      var nameRecord: Record<string, DynamicValue> = {
        Name: componentInstanceSecondary.AddForm.getFieldValue("Name"),
        Describe: componentInstanceSecondary.textAreValue
      };
      sqlReportApi.addSQLReportTemplete(nameRecord).then(function (responseSecondary?: DynamicValue) {
        responseSecondary.data.code == 0 ? (componentInstanceTertiary.GetSQLReportTemplates(), componentInstanceTertiary.addVisible = false) : __message.success(componentInstanceTertiary.$t("alarm.trigger.AddFailed"));
      });
    }
  });
}
function EditSQLTemplateAction() {
  var componentInstanceQuaternary = sfcVm,
    componentInstanceQuinary = sfcVm;
  sfcVm.EditForm.validateFields(function (entryValue?: DynamicValue) {
    if (!entryValue) {
      var uuidRecordSecondary: Record<string, DynamicValue> = {
        uuid: componentInstanceQuinary.editUuid,
        data: {
          Name: componentInstanceQuaternary.EditForm.getFieldValue("Name"),
          Describe: componentInstanceQuaternary.textAreValue
        }
      };
      sqlReportApi.editSQLReportTemplete(uuidRecordSecondary).then(function (responseTertiary?: DynamicValue) {
        responseTertiary.data.code == 0 ? (componentInstanceQuinary.GetSQLReportTemplates(), __message.success(componentInstanceQuinary.$t("alarm.trigger.EditSuccess")), componentInstanceQuinary.editVisible = false) : __message.success(componentInstanceQuinary.$t("VideoManager.EditFailed"));
      });
    }
  });
}
function goToEdit(uuidValueSecondary) {
  sfcVm.editUuid = uuidValueSecondary.Uuid;
  sfcVm.textAreValue = uuidValueSecondary.Describe;
  var componentInstanceSenary = sfcVm;
  sfcVm.editVisible = true;
  __message.loading(sfcVm.$t("monitor.loading"), 0.5);
  setTimeout(function () {
    componentInstanceSenary.EditForm.setFieldsValue({
      Name: uuidValueSecondary.Name,
      Describe: uuidValueSecondary.Describe
    });
  }, 200);
}
function goToEditSql(uuidValueTertiary) {
  sfcVm.editUuid = uuidValueTertiary.Uuid;
  sfcVm.codePopUpValue = uuidValueTertiary.SqlScript;
  sfcVm.sqlVisible = true;
}
function DelSQLTemplateAction(dataValue) {
  var componentInstanceSeptenary = sfcVm,
    uuidRecordTertiary: Record<string, DynamicValue> = {
      Uuid: dataValue
    };
  sqlReportApi.delSQLReportTemplete(uuidRecordTertiary).then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 0 ? (componentInstanceSeptenary.GetSQLReportTemplates(), __message.success(componentInstanceSeptenary.$t("component.systemImageModel.delImageSuccess")), componentInstanceSeptenary.addVisible = false) : __message.error(componentInstanceSeptenary.$t("component.systemImageModel.delImageFailed"));
  });
}
function GetSQLReportTemplates() {
  var componentInstanceOctonary = sfcVm;
  componentInstanceOctonary.loading = true;
  sfcVm.dataSource = [];
  sqlReportApi.getSQLReportTemplete().then(function (responseQuinary?: DynamicValue) {
    componentInstanceOctonary.loading = false;
    responseQuinary.data.code == 0 && (null == responseQuinary.data.list ? componentInstanceOctonary.dataSource = [] : componentInstanceOctonary.dataSource = responseQuinary.data.list);
  }).finally(function () {
    componentInstanceOctonary.loading = false;
  });
}
function EditSQLTemplateQuery() {
  var componentInstanceNonary = sfcVm,
    uuidRecordQuaternary: Record<string, DynamicValue> = {
      uuid: componentInstanceNonary.editUuid,
      data: {
        SqlScript: sfcVm.codePopUpValue
      }
    };
  sqlReportApi.editSQLReportTemplete(uuidRecordQuaternary).then(function (responseSenary?: DynamicValue) {
    responseSenary.data.code == 0 ? (componentInstanceNonary.GetSQLReportTemplates(), __message.success(componentInstanceNonary.$t("alarm.trigger.EditSuccess")), componentInstanceNonary.sqlVisible = false) : __message.success(componentInstanceNonary.$t("VideoManager.EditFailed"));
  });
}
function formatDate(fieldValueSecondary) {
  return dateFormat.formatDateTimeValue(fieldValueSecondary, "yyyy-MM-dd hh:mm:ss");
}
const __state: Record<string, DynamicValue> = {
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get isFullscreen() {return isFullscreen.value;},
  set isFullscreen(v: DynamicValue) {isFullscreen.value = v;},
  get codePopUpValue() {return codePopUpValue.value;},
  set codePopUpValue(v: DynamicValue) {codePopUpValue.value = v;},
  get sqlVisible() {return sqlVisible.value;},
  set sqlVisible(v: DynamicValue) {sqlVisible.value = v;},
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
  get upFileUrl() {return upFileUrl.value;},
  set upFileUrl(v: DynamicValue) {upFileUrl.value = v;},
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
  changeCodeTextarea: changeCodeTextarea,
  localUpgradeCharge: localUpgradeCharge,
  ExportReport: ExportReport,
  SQLAddTemplateAction: SQLAddTemplateAction,
  EditSQLTemplateAction: EditSQLTemplateAction,
  goToEdit: goToEdit,
  goToEditSql: goToEditSql,
  DelSQLTemplateAction: DelSQLTemplateAction,
  GetSQLReportTemplates: GetSQLReportTemplates,
  EditSQLTemplateQuery: EditSQLTemplateQuery,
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
isFullscreen.value = false;
codePopUpValue.value = "";
sqlVisible.value = false;
textAreValue.value = "";
editVisible.value = false;
addVisible.value = false;
SelectAlarmData.value = 7;
SelectPeriod.value = 3;
IsExport.value = false;
upFileUrl.value = routes.UPDATESQLREPORTTEMPLETE;
columns.value = [{
  slotName: "diyReportTemplete.SQLReportName",
  width: "30%",
  scopedSlots: {
    customRender: "Name",
    title: "diyReportTemplete.SQLReportName"
  },
  dataIndex: "Name"
}, {
  width: "30%",
  slotName: "diyReportTemplete.SQLReportDes",
  scopedSlots: {
    customRender: "Describe",
    title: "diyReportTemplete.SQLReportDes"
  },
  dataIndex: "Describe"
}, {
  slotName: "configComponent.video.TableVideoOpt",
  width: "40%",
  scopedSlots: {
    customRender: "Opt",
    title: "configComponent.video.TableVideoOpt"
  }
}];
dataSource.value = [];
SelectDevice.value = [];
deviceTreeData.value = [];
__onMounted(function () {
  sfcVm.GetSQLReportTemplates();
});
__onActivated(function () {

});
(() => {

})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/reporting/SqlReportTemplate.css"></style>
