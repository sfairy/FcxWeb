<template>

<a-card class="view-sql-report-template">
  <a-button type="primary" @click="(event) => { addVisible=true,textAreValue='',SelectDevice=[],SelectAlarmData=7,SelectPeriod=3; }">
    {{ $t('configComponent.video.AddVideo') }}</a-button>
    <a-divider type="vertical">
    </a-divider>
    <a-button :disabled="messageShowLoad" type="default" @click="GetSQLReportTemplates()">
      {{ $t('configComponent.video.VideoRefresh') }}</a-button>
      <div class="u-margin-top-5px">
        <a-table rowKey="Name" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Status&quot;) || column.key === &quot;Status&quot; || column.dataIndex === &quot;Status&quot; || column.slotName === &quot;Status&quot;">
              <span>
                <template v-if="1==text">
                  <div class="u-color-74f808">
                    {{ $t('configComponent.video.VideoOnline') }}</div>
                  </template>
                  <template v-else>
                    <template v-if="0==text">
                      <div class="u-color-ea1111">
                        {{ $t('configComponent.video.VideoOffline') }}</div>
                      </template>
                    </template>
                  </span>
                          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Opt&quot;) || column.key === &quot;Opt&quot; || column.dataIndex === &quot;Opt&quot; || column.slotName === &quot;Opt&quot;">
                  <div>
                    <a-button class="u-margin-right-2px-padding-0-cursor-pointer-color-13c2c2" type="link" :disabled="IsExport" @click="goToEdit(record)">
                      <AppIcon name="edit">
                      </AppIcon>
                      <span class="u-margin-left-2px">
                        {{ $t('monitor.nodeEdit') }}</span>
                      </a-button>
                      <a-divider type="vertical">
                      </a-divider>
                      <a-upload name="file" :multiple="false" :action="upFileUrl+'/'+record.Uuid" :showUploadList="false" @change="localUpgradeCharge">
                        <a-button type="link">
                          <icon-font type="icon-SQLjiaoben">
                          </icon-font>
                          {{ $t('diyReportTemplete.SQLImportTemplate') }}</a-button>
                        </a-upload>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-button class="u-margin-right-2px-padding-0-cursor-pointer-color-13c2c2" type="link" @click="goToEditSql(record)">
                          <AppIcon name="export">
                          </AppIcon>
                          <span class="u-margin-left-2px">
                            {{ $t('diyReportTemplete.SQLQuery') }}</span>
                          </a-button>
                          <a-divider type="vertical">
                          </a-divider>
                          <a-button class="u-margin-right-2px-padding-0-cursor-pointer-color-13c2c2" type="link" @click="ExportReport(record)">
                            <AppIcon name="export">
                            </AppIcon>
                            <span class="u-margin-left-2px">
                              {{ $t('diyReportTemplete.ExportReport') }}</span>
                            </a-button>
                            <a-divider type="vertical">
                            </a-divider>
                            <a-popconfirm :disabled="IsExport" :title="$t('configComponent.video.DelVideoConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="DelSQLTemplateAction(record.Uuid)">
                              <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                              </AppIcon></template>
                              <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                              </AppIcon>
                              <a class="u-color-eb2f96">
                                {{ $t('configComponent.video.DelVideo') }}</a>
                              </a-popconfirm>
                            </div>
                                    </template>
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as sqlReportApi from "@/api/services/SqlReportApi";
import * as routes from "@/constants/Routes";
import CommonEditorComponent from "@/components/common/CommonEditor.vue";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "SQLDataHistoryTemplete" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const Mtextarea = TextareaWithCountComponent;
const codeEditor = CommonEditorComponent;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_AddForm = ref(null);
const __form_ref_EditForm = ref(null);
const AddForm = createLegacyForm({ formRef: __form_ref_AddForm }) as unknown as Record<string, DynamicValue>;
const EditForm = createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const messageShowLoad = ref(undefined);
const pagination = ref(undefined);
const isFullscreen = ref(undefined);
const codePopUpValue = ref(undefined);
const sqlVisible = ref(undefined);
const textAreValue = ref(undefined);
const editVisible = ref(undefined);
const addVisible = ref(undefined);
const SelectAlarmData = ref(undefined);
const SelectPeriod = ref(undefined);
const IsExport = ref(undefined);
const upFileUrl = ref(undefined);
const columns = ref(undefined);
const dataSource = ref(undefined);
const SelectDevice = ref(undefined);
const deviceTreeData = ref(undefined);
function changeCodeTextarea(itemValue) {
  state.codePopUpValue = itemValue;
}
function localUpgradeCharge(fileValue) {
  if (state.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    responseValue.Code == 0 ? message.success("".concat(fileValue.file.name, " ") + state.$t("dataModel.importSuccess")) : -2 == responseValue.Code ? message.error("".concat(fileValue.file.name, " ") + state.$t("dataModel.FormatError")) : message.error("".concat(fileValue.file.name, " ") + state.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else fileValue.file.status;
  state.messageShowLoad = false;
}
function ExportReport(uuidValue) {
    var uuidRecord: Record<string, DynamicValue> = {
      uuid: uuidValue.Uuid
    };
  message.loading({
    content: state.$t("diyReportTemplete.ExportLoading"),
    duration: 0
  });
  state.IsExport = true;
  sqlReportApi.exportSQLTemplate(uuidRecord).then(function (response?: DynamicValue) {
    if (isSuccessCode(response.data.code)) {
      message.destroy();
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
      state.IsExport = false;
      message.destroy();
      message.error(state.$t("diyReportTemplete.HandExportFailed"));
    }
  }).finally(function () {
    state.IsExport = false;
  });
}
function SQLAddTemplateAction() {
  state.AddForm.validateFields(function (fieldValue?: DynamicValue) {
    if (!fieldValue) {
      var nameRecord: Record<string, DynamicValue> = {
        Name: state.AddForm.getFieldValue("Name"),
        Describe: state.textAreValue
      };
      sqlReportApi.addSQLReportTemplete(nameRecord).then(function (response) {
        isSuccessCode(response.data.code) ? (state.GetSQLReportTemplates(), state.addVisible = false) : message.success(state.$t("alarm.trigger.AddFailed"));
      });
    }
  });
}
function EditSQLTemplateAction() {
  state.EditForm.validateFields(function (entryValue?: DynamicValue) {
    if (!entryValue) {
      var uuidRecord = {
        uuid: state.editUuid,
        data: {
          Name: state.EditForm.getFieldValue("Name"),
          Describe: state.textAreValue
        }
      };
      sqlReportApi.editSQLReportTemplete(uuidRecord).then(function (response) {
        isSuccessCode(response.data.code) ? (state.GetSQLReportTemplates(), message.success(state.$t("alarm.trigger.EditSuccess")), state.editVisible = false) : message.success(state.$t("VideoManager.EditFailed"));
      });
    }
  });
}
function goToEdit(uuidValue) {
  state.editUuid = uuidValue.Uuid;
  state.textAreValue = uuidValue.Describe;
  state.editVisible = true;
  message.loading(state.$t("monitor.loading"), 0.5);
  setTimeout(function () {
    state.EditForm.setFieldsValue({
      Name: uuidValue.Name,
      Describe: uuidValue.Describe
    });
  }, 200);
}
function goToEditSql(uuidValue) {
  state.editUuid = uuidValue.Uuid;
  state.codePopUpValue = uuidValue.SqlScript;
  state.sqlVisible = true;
}
function DelSQLTemplateAction(dataValue) {
    var uuidRecord = {
      Uuid: dataValue
    };
  sqlReportApi.delSQLReportTemplete(uuidRecord).then(function (response) {
    isSuccessCode(response.data.code) ? (state.GetSQLReportTemplates(), message.success(state.$t("component.systemImageModel.delImageSuccess")), state.addVisible = false) : message.error(state.$t("component.systemImageModel.delImageFailed"));
  });
}
function GetSQLReportTemplates() {
  state.loading = true;
  state.dataSource = [];
  sqlReportApi.getSQLReportTemplete().then(function (response) {
    state.loading = false;
    isSuccessCode(response.data.code) && (null == response.data.list ? state.dataSource = [] : state.dataSource = response.data.list);
  }).finally(function () {
    state.loading = false;
  });
}
function EditSQLTemplateQuery() {
    var uuidRecord = {
      uuid: state.editUuid,
      data: {
        SqlScript: state.codePopUpValue
      }
    };
  sqlReportApi.editSQLReportTemplete(uuidRecord).then(function (response) {
    isSuccessCode(response.data.code) ? (state.GetSQLReportTemplates(), message.success(state.$t("alarm.trigger.EditSuccess")), state.sqlVisible = false) : message.success(state.$t("VideoManager.EditFailed"));
  });
}
function formatDate(fieldValue) {
  return dateUtils.formatDateTimeValue(fieldValue, "yyyy-MM-dd hh:mm:ss");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
onMounted(function () {
  state.GetSQLReportTemplates();
});
onActivated(function () {

});
(() => {

})();
defineExpose(state);</script>
<style src="@/styles/views/reporting/SqlReportTemplate.css"></style>
