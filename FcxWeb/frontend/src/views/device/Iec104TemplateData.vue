<template>

<div class="view-iec104-template-data">
  <a-card class="u-min-height-400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event) => { RegisterVisible=true,isEdit=false; }">
        <AppIcon name="plus">
        </AppIcon>
        {{ $t('dataModel.DLT645Model.AddData') }}</a-button>
        <a-button type="link" @click="handleExport">
          <AppIcon name="export">
          </AppIcon>
          {{ $t('dataModel.export') }}</a-button>
          <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
            <a-button type="link">
              <AppIcon name="import">
              </AppIcon>
              {{ $t('dataModel.import') }}</a-button>
            </a-upload>
            <a-button type="link" @click="onBlackCLK()">
              <AppIcon name="backward">
              </AppIcon>
              {{ $t('dataModel.opcuaModel.Back') }}</a-button>
            </a-space>
            <a-spin class="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
              <a-table class="ant-table-tbody" :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
                <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                  <template #DataCategory="slotScope">
                    <template v-if="1==slotScope">
                      <span>
                        {{ $t('dataModel.IEC104Model.DataCategoryYaoXin') }}</span>
                      </template>
                      <template v-else>
                        <template v-if="2==slotScope">
                          <span>
                            {{ $t('dataModel.IEC104Model.DataCategoryYaoCe') }}</span>
                          </template>
                          <template v-else>
                            <template v-if="3==slotScope">
                              <span>
                                {{ $t('dataModel.IEC104Model.DataCategoryMaiChong') }}</span>
                              </template>
                              <template v-else>
                                <template v-if="4==slotScope">
                                  <span>
                                    {{ $t('dataModel.IEC104Model.DataCategoryYaoKong') }}</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="5==slotScope">
                                      <span>
                                        {{ $t('dataModel.IEC104Model.DataCategoryYaoTiao') }}</span>
                                      </template>
                                    </template>
                                  </template>
                                </template>
                              </template>
                            </template>
                            <template #NodeIDDataType="slotScope">
                              <template v-if="8==slotScope">
                                <span>
                                  Int</span>
                                </template>
                                <template v-else>
                                  <template v-if="10==slotScope">
                                    <span>
                                      Float</span>
                                    </template>
                                  </template>
                                </template>
                                <template #auth="slotScope">
                                  <template v-if="'ReadOnly'==slotScope">
                                    <span>
                                      ReadOnly</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="'ReadWrite'==slotScope">
                                        <span>
                                          ReadWrite</span>
                                        </template>
                                        <template v-else>
                                          <template v-if="'WriteOnly'==slotScope">
                                            <span>
                                              WriteOnly</span>
                                            </template>
                                          </template>
                                        </template>
                                      </template>
                                      <template #action="slotScope, slotData">
                                        <div class="editable-row-operations">
                                          <span>
                                            <a @click="edit(slotData)">
                                              <AppIcon name="edit">
                                              </AppIcon>
                                              {{ $t('dataModel.opcuaModel.NodeIDEdit') }}</a>
                                            </span>
                                            <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.uuid,slotData.muid)">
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
                                    </a-card>
                                    <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" :width="720" :zIndex="100" :open="RegisterVisible" root-class-name="drawer-body-bottom-80" @close="onClose">
                                      <a-spin class="u-padding-1px" :spinning="ShowRegisterLoading" tip="Loading...">
                                        <a-form ref="__form_ref_RegisterForm" :model="RegisterForm.model"  layout="vertical" @submit="AddNodeId">
                                          <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                          </a-alert>
                                          <a-row :gutter="16">
                                            <a-col :span="12">
                                              <a-form-item :name="'NodeIDName'" :rules="[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDName')">
                                                <a-input v-model:value="RegisterForm.model['NodeIDName']" autocomplete="autocomplete" >
                                                </a-input>
                                              </a-form-item>
                                            </a-col>
                                            <a-col :span="12">
                                              <a-form-item :name="'DataFlag'" :rules="[{required:true,message:$t('dataModel.IEC104Model.DataFlag'),whitespace:true}]" :label="$t('dataModel.IEC104Model.DataFlag')">
                                                <a-input v-model:value="RegisterForm.model['DataFlag']" autocomplete="autocomplete" >
                                                </a-input>
                                              </a-form-item>
                                            </a-col>
                                            <a-col :span="12">
                                              <a-form-item :name="'DataCategory'" :rules="[{required:true,message:$t('dataModel.IEC104Model.DataCategory'),whitespace:true}]" :label="$t('dataModel.IEC104Model.DataCategory')">
                                                <a-select v-model:value="RegisterForm.model['DataCategory']" class="DataType" autocomplete="autocomplete"  @change="DataCategoryAlarmCharge">
                                                  <a-select-option value="1">
                                                    {{ $t('dataModel.IEC104Model.DataCategoryYaoXin') }}</a-select-option>
                                                    <a-select-option value="2">
                                                      {{ $t('dataModel.IEC104Model.DataCategoryYaoCe') }}</a-select-option>
                                                      <a-select-option value="3">
                                                        {{ $t('dataModel.IEC104Model.DataCategoryMaiChong') }}</a-select-option>
                                                        <a-select-option value="4">
                                                          {{ $t('dataModel.IEC104Model.DataCategoryYaoKong') }}</a-select-option>
                                                          <a-select-option value="5">
                                                            {{ $t('dataModel.IEC104Model.DataCategoryYaoTiao') }}</a-select-option>
                                                          </a-select>
                                                        </a-form-item>
                                                      </a-col>
                                                      <template v-if="4==SelectDataCategory||1==SelectDataCategory">
                                                        <a-col :span="12">
                                                          <a-form-item :name="'DataCategoryYaoKongType'" :rules="[{required:true,message:$t('dataModel.IEC104Model.DataCategoryYaoKongType'),whitespace:true}]" :label="$t('dataModel.IEC104Model.DataCategoryYaoKongType')">
                                                            <a-select v-model:value="RegisterForm.model['DataCategoryYaoKongType']" class="DataType" autocomplete="autocomplete" >
                                                              <a-select-option value="1">
                                                                {{ $t('dataModel.IEC104Model.DataCategoryYaoKongSingle') }}</a-select-option>
                                                                <a-select-option value="2">
                                                                  {{ $t('dataModel.IEC104Model.DataCategoryYaoKongDouble') }}</a-select-option>
                                                                </a-select>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                          <template v-if="5==SelectDataCategory||2==SelectDataCategory">
                                                            <a-col :span="12">
                                                              <a-form-item :name="'DataCategoryYaoTiaoType'" :rules="[{required:true,message:$t('dataModel.IEC104Model.DataCategoryYaoTiaoType'),whitespace:true}]" :label="$t('dataModel.IEC104Model.DataCategoryYaoTiaoType')">
                                                                <a-select v-model:value="RegisterForm.model['DataCategoryYaoTiaoType']" class="DataType" autocomplete="autocomplete"  @change="DataCategoryYaoTiaoGuiYiCharge">
                                                                  <a-select-option value="1">
                                                                    {{ $t('dataModel.IEC104Model.DataCategoryYaoTiaoGuiYi') }}</a-select-option>
                                                                    <a-select-option value="2">
                                                                      {{ $t('dataModel.IEC104Model.DataCategoryYaoTiaoBZ') }}</a-select-option>
                                                                      <a-select-option value="3">
                                                                        {{ $t('dataModel.IEC104Model.DataCategoryYaoTiaoFloat') }}</a-select-option>
                                                                      </a-select>
                                                                    </a-form-item>
                                                                  </a-col>
                                                                </template>
                                                                <template v-if="2==SelectDataCategory&amp;&amp;1==DataCategoryYaoTiaoType">
                                                                  <a-col :span="12">
                                                                    <a-form-item :name="'DataCategoryYaoTiaoGuiYiED'" :rules="[{required:true,message:$t('dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED')}]" :label="$t('dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED')">
                                                                      <a-tooltip placement="top">
                                                                        <template #title>
                                                                          <span>
                                                                            {{ $t('dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED') }}</span>
                                                                          </template>
                                                                          <a-input v-model:value="RegisterForm.model['DataCategoryYaoTiaoGuiYiED']" autocomplete="autocomplete" >
                                                                          </a-input>
                                                                        </a-tooltip>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                  </template>
                                                                  <a-col :span="12">
                                                                    <a-form-item :name="'NodeIDDataType'" :rules="[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataType'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDDataType')">
                                                                      <a-select v-model:value="RegisterForm.model['NodeIDDataType']" class="DataType" autocomplete="autocomplete" >
                                                                        <a-select-option value="8">
                                                                          Int</a-select-option>
                                                                          <a-select-option value="10">
                                                                            Float</a-select-option>
                                                                          </a-select>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                      <a-col :span="12">
                                                                        <a-form-item :name="'TempleteBandData'" :rules="[{required:true,message:$t('FcxWebDataTemplete.TempleteBandData'),whitespace:true}]" :label="$t('FcxWebDataTemplete.TempleteBandData')">
                                                                          <a-input v-model:value="RegisterForm.model['TempleteBandData']" >
                                                                            <template #addonAfter><a-tooltip placement="top" >
                                                                              <template #title>
                                                                                <span>
                                                                                  {{ $t('displayConfig.Properties.SelectValue') }}</span>
                                                                                </template>
                                                                                <icon-font type="icon-xuanzeshuju" @click="ShowDeviceDataModel()">
                                                                                </icon-font>
                                                                              </a-tooltip></template>
                                                                            </a-input>
                                                                          </a-form-item>
                                                                        </a-col>
                                                                      </a-row>
                                                                      <a-row :gutter="16">
                                                                        <a-col :span="24">
                                                                          <a-form-item :name="'NodeIDDec'" :rules="[{required:false,message:$t('dataModel.opcuaModel.NodeIDDec'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDDec')">
                                                                            <a-textarea v-model:value="RegisterForm.model['NodeIDDec']" autocomplete="autocomplete" >
                                                                            </a-textarea>
                                                                          </a-form-item>
                                                                        </a-col>
                                                                      </a-row>
                                                                    </a-form>
                                                                  </a-spin>
                                                                  <div class="drawer-footer-bar">
                                                                    <template v-if="isEdit">
                                                                      <a-button class="u-margin-right-8px" type="primary" key="submit" @click="save">
                                                                        {{ $t('component.deviceDataModel.Edit') }}</a-button>
                                                                      </template>
                                                                      <template v-else>
                                                                        <a-button class="u-margin-right-8px" type="primary" key="submit" @click="AddNodeId">
                                                                          {{ $t('component.deviceDataModel.submit') }}</a-button>
                                                                        </template>
                                                                        <a-button key="back" @click="(event) => { RegisterVisible=false; }">
                                                                          {{ $t('component.deviceDataModel.cancel') }}</a-button>
                                                                        </div>
                                                                      </a-drawer>
                                                                      <device-data-model class="u-z-index-999999999" ref="__ref_deviceDataModel" @onSelectDataModel="onSelectData">
                                                                      </device-data-model>
                                                                    </div>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "IEC104PushData" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue(fieldValue) {
  return aResult.apply(__state, arguments as DynamicValue);
}
var aResult: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(itemValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.IEC104DATAPUSHADD, request.httpMethods.POST, itemValue));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValue);
}));
function resolveValue2(fieldValue) {
  return aResult2.apply(__state, arguments as DynamicValue);
}
var aResult2 = runTask(getTaskRuntime().mark(function resolveValue(fieldValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.IEC104DATAPUSHDEL, request.httpMethods.POST, fieldValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue3(entryValue?: DynamicValue) {
  return aResult3.apply(__state, arguments as DynamicValue);
}
var aResult3 = runTask(getTaskRuntime().mark(function resolveValue(dataValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.IEC104DATAPUSHEDIT, request.httpMethods.POST, dataValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue4(optionValue?: DynamicValue) {
  return aResult4.apply(__state, arguments as DynamicValue);
}
var aResult4 = runTask(getTaskRuntime().mark(function resolveValue(inputValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.IEC104DATAPUSHLIST, request.httpMethods.POST, inputValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
var itemList: DynamicValue[] = [];
const deviceDataModel = DeviceDataModelComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_RegisterForm = __ref(null);
const __form_ref_EditForm = __ref(null);
const RegisterForm = __createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, DynamicValue>;
const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const __ref_deviceDataModel = __ref(null);
const isEdit = __ref(undefined);
const pagination = __ref(undefined);
const DataRecordType = __ref(undefined);
const importUrl = __ref(undefined);
const registerGroupListTable = __ref(undefined);
const error = __ref(undefined);
const NodeIDAccessLevel = __ref(undefined);
const ShowRegisterLoading = __ref(undefined);
const alarmStatus = __ref(undefined);
const recordStatus = __ref(undefined);
const selectDataTableUuid = __ref(undefined);
const rowSelection = __ref(undefined);
const RegisterVisible = __ref(undefined);
const editVisible = __ref(undefined);
const messageShowLoad = __ref(undefined);
const SelectDataCategory = __ref(undefined);
const DataCategoryYaoTiaoType = __ref(undefined);
const RegisterMessageShowLoad = __ref(undefined);
const json_fields_cn = __ref(undefined);
const json_meta = __ref(undefined);
const exportName = __ref(undefined);
const localUpgradeUrl = __ref(undefined);
const registerGroupColumns = __ref(undefined);
const dataSource = __ref(undefined);
const registerGroupDataSource = __ref(undefined);
const selectedRows = __ref(undefined);
function handleExport() {
  var componentInstance = __state;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.next = 2, excelExportUtils.createExportDescriptor(componentInstance.registerGroupDataSource, componentInstance.json_fields_cn, componentInstance.exportName);
        case 2:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}
function ShowDeviceDataModel() {
  __state.$refs.deviceDataModel.showDataModal();
}
function onSelectData(recordData) {
  var combinedText = recordData.DeviceName + "->" + recordData.name;
  __state.RegisterForm.setFieldsValue({
    TempleteBandData: combinedText
  });
}
function isSpec(cellValue) {
  return /[~!@#$%^&*<>|'-]/gi.test(cellValue);
}
function isValidateTxtNonSpec(rowValue, charAtValue, payloadValue) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValue2 = charAtValue.charAt(0);
    __state.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? payloadValue(new Error(__state.$t("status.noSpecialCharOrSpace"))) : payloadValue();
  } else payloadValue();
}
function chargeDataRecordType(fieldValue) {
  __state.DataRecordType = parseInt(fieldValue);
}
function beforeUpload() {
  __message.loading({
    content: __state.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    loadingKey: "updatable",
    duration: 0
  });
}
function localUpgradeCharge(fileValue) {
  if (__state.dataSource = [], __state.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    __message.destroy();
    responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + __state.$t("dataModel.importSuccess")), __state.NodeIdList()) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + __state.$t("dataModel.FormatError")) : __message.error("".concat(fileValue.file.name, " ") + __state.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else fileValue.file.status;
  __state.messageShowLoad = false;
}
function nodeidImport(fileValue) {
  __state.dataSource = [];
  var componentInstance = __state;
  (__state.messageShowLoad = true, "done" === fileValue.file.status) && (fileValue.file.response.Code == 0 ? (__state.NodeIdList(), __message.success(__state.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
    __message.destroy();
  }, 1000)) : (__message.error(__state.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
    __message.destroy();
  }, 1000)));
  __state.messageShowLoad = false;
}
function onClose() {
  __state.RegisterVisible = false;
}
function edit(recordItem) {
  var componentInstance = __state;
  __state.isEdit = true;
  __state.RegisterVisible = true;
  __state.editingKey = recordItem.uuid;
  __state.alarmStatus = recordItem.alarm;
  __state.recordStatus = recordItem.record;
  __state.ShowRegisterLoading = true;
  __state.DataRecordType = recordItem.RecordType;
  __state.SelectDataCategory = recordItem.DataCategory;
  __state.DataCategoryYaoTiaoType = recordItem.DataCategoryYaoTiaoType;
  recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
  setTimeout(function () {
    componentInstance.RegisterForm.setFieldsValue({
      NodeIDName: recordItem.name,
      DataFlag: recordItem.DataPoint.toString(),
      DataCategory: recordItem.DataCategory.toString(),
      NodeIDDataType: recordItem.type,
      TempleteBandData: recordItem.BandData,
      NodeIDDec: recordItem.Description,
      DataCategoryYaoKongType: recordItem.DataCategoryYaoKongType ? recordItem.DataCategoryYaoKongType.toString() : "1",
      DataCategoryYaoTiaoType: recordItem.DataCategoryYaoTiaoType ? recordItem.DataCategoryYaoTiaoType.toString() : "2",
      DataCategoryYaoTiaoGuiYiED: recordItem.DataCategoryYaoTiaoGuiYiED ? recordItem.DataCategoryYaoTiaoGuiYiED.toString() : "32768"
    });
    componentInstance.ShowRegisterLoading = false;
  }, 500);
  __state.editVisible = true;
}
function save() {
  var componentInstance = __state;
  __state.RegisterForm.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var uuidRecord: Record<string, DynamicValue> = {
          uuid: componentInstance.editingKey,
          muid: componentInstance.$route.params.uid,
          data: {
            name: componentInstance.RegisterForm.getFieldValue("NodeIDName"),
            DataPoint: parseInt(componentInstance.RegisterForm.getFieldValue("DataFlag")),
            DataCategory: parseInt(componentInstance.RegisterForm.getFieldValue("DataCategory")),
            DataCategoryYaoKongType: parseInt(componentInstance.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(componentInstance.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
            DataCategoryYaoTiaoType: parseInt(componentInstance.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(componentInstance.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
            DataCategoryYaoTiaoGuiYiED: parseInt(componentInstance.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(componentInstance.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
            type: componentInstance.RegisterForm.getFieldValue("NodeIDDataType"),
            Description: componentInstance.RegisterForm.getFieldValue("NodeIDDec"),
            BandData: componentInstance.RegisterForm.getFieldValue("TempleteBandData")
          }
        },
        localValue = componentInstance;
      resolveValue3(uuidRecord).then(function (response?: DynamicValue) {
        if (response.data.code == 2002) {
          var computedValue = toArray(localValue.registerGroupDataSource),
            memberValue = computedValue.filter(function (entryItem?: DynamicValue) {
              return localValue.editingKey === entryItem.uuid;
            })[0];
          memberValue && (memberValue.name = localValue.RegisterForm.getFieldValue("NodeIDName"), memberValue.DataPoint = localValue.RegisterForm.getFieldValue("DataFlag"), memberValue.DataCategory = localValue.RegisterForm.getFieldValue("DataCategory"), memberValue.DataCategoryYaoKongType = localValue.RegisterForm.getFieldValue("DataCategoryYaoKongType"), memberValue.DataCategoryYaoTiaoType = localValue.RegisterForm.getFieldValue("DataCategoryYaoTiaoType"), memberValue.DataCategoryYaoTiaoGuiYiED = localValue.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED"), memberValue.type = localValue.RegisterForm.getFieldValue("NodeIDDataType"), memberValue.BandData = localValue.RegisterForm.getFieldValue("TempleteBandData"), memberValue.Description = localValue.RegisterForm.getFieldValue("NodeIDDec"), localValue.registerGroupDataSource = computedValue);
          __message.success(localValue.$t("dataModel.saveSuccess"));
          localValue.RegisterVisible = false;
        } else __message.error(localValue.$t("dataModel.saveFailed"));
      });
    }
  });
}
function NodeIdList() {
  __state.messageShowLoad = true;
  var muidRecord: Record<string, DynamicValue> = {
    muid: __state.$route.params.uid
  };
  __state.RegisterVisible = false;
  var componentInstance = __state;
  componentInstance.registerGroupDataSource = [];
  resolveValue4(muidRecord).then(function (response) {
    componentInstance.messageShowLoad = false;
    response.data.code == 0 && (componentInstance.registerGroupDataSource = response.data.list);
  }).catch(function () {
    componentInstance.messageShowLoad = false;
    __message.error(componentInstance.$t("loginPage.serverError"), 3);
  });
}
function AddNodeId() {
  var componentInstance = __state;
  __state.RegisterForm.validateFields(function (fieldValue) {
    if (!fieldValue) {
      componentInstance.messageShowLoad = true;
      var muidRecord = {
        muid: componentInstance.$route.params.uid,
        name: componentInstance.RegisterForm.getFieldValue("NodeIDName"),
        DataPoint: parseInt(componentInstance.RegisterForm.getFieldValue("DataFlag")),
        DataCategory: parseInt(componentInstance.RegisterForm.getFieldValue("DataCategory")),
        DataCategoryYaoKongType: parseInt(componentInstance.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(componentInstance.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
        DataCategoryYaoTiaoType: parseInt(componentInstance.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(componentInstance.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
        DataCategoryYaoTiaoGuiYiED: parseInt(componentInstance.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(componentInstance.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
        type: componentInstance.RegisterForm.getFieldValue("NodeIDDataType"),
        BandData: componentInstance.RegisterForm.getFieldValue("TempleteBandData"),
        Description: componentInstance.RegisterForm.getFieldValue("NodeIDDec")
      };
      componentInstance.RegisterVisible = false;
      var fieldValue2 = componentInstance;
      resolveValue(muidRecord).then(function (response) {
        fieldValue2.messageShowLoad = false;
        response.data.code == 2002 ? (fieldValue2.NodeIdList(), __message.success(fieldValue2.$t("dataModel.saveSuccess"))) : response.data.code == 2001 ? __message.error(fieldValue2.$t("dataModel.IEC104Model.IsErrorExist")) : __message.error(fieldValue2.$t("dataModel.saveFailed"));
      }).catch(function () {
        fieldValue2.messageShowLoad = false;
        __message.error(fieldValue2.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function deleteRecord(fieldValue, fieldValue2) {
  var componentInstance = __state;
  resolveValue2({
    uuid: fieldValue,
    muid: fieldValue2
  }).then(function (response) {
    response.data.code == 200 ? (__message.success(componentInstance.$t("dataModel.deleteSuccess")), componentInstance.NodeIdList()) : __message.error(componentInstance.$t("dataModel.deleteFailed"));
  });
}
function onBlackCLK() {
  __state.$router.push("/DataPush/IEC104DataTemplete");
}
function alarmCharge(fieldValue) {
  __state.alarmStatus = parseInt(fieldValue);
  var componentInstance = __state;
  __nextTick(function () {
    componentInstance.RegisterForm.setFieldsValue({
      AlarmLevel: "0"
    });
  });
}
function DataCategoryAlarmCharge(fieldValue) {
  __state.SelectDataCategory = parseInt(fieldValue);
}
function DataCategoryYaoTiaoGuiYiCharge(fieldValue) {
  __state.DataCategoryYaoTiaoType = parseInt(fieldValue);
}
function recordCharge(fieldValue) {
  __state.recordStatus = parseInt(fieldValue);
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get isEdit() {return isEdit.value;},
  set isEdit(v: DynamicValue) {isEdit.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get DataRecordType() {return DataRecordType.value;},
  set DataRecordType(v: DynamicValue) {DataRecordType.value = v;},
  get importUrl() {return importUrl.value;},
  set importUrl(v: DynamicValue) {importUrl.value = v;},
  get registerGroupListTable() {return registerGroupListTable.value;},
  set registerGroupListTable(v: DynamicValue) {registerGroupListTable.value = v;},
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get NodeIDAccessLevel() {return NodeIDAccessLevel.value;},
  set NodeIDAccessLevel(v: DynamicValue) {NodeIDAccessLevel.value = v;},
  get ShowRegisterLoading() {return ShowRegisterLoading.value;},
  set ShowRegisterLoading(v: DynamicValue) {ShowRegisterLoading.value = v;},
  get alarmStatus() {return alarmStatus.value;},
  set alarmStatus(v: DynamicValue) {alarmStatus.value = v;},
  get recordStatus() {return recordStatus.value;},
  set recordStatus(v: DynamicValue) {recordStatus.value = v;},
  get selectDataTableUuid() {return selectDataTableUuid.value;},
  set selectDataTableUuid(v: DynamicValue) {selectDataTableUuid.value = v;},
  get rowSelection() {return rowSelection.value;},
  set rowSelection(v: DynamicValue) {rowSelection.value = v;},
  get RegisterVisible() {return RegisterVisible.value;},
  set RegisterVisible(v: DynamicValue) {RegisterVisible.value = v;},
  get editVisible() {return editVisible.value;},
  set editVisible(v: DynamicValue) {editVisible.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get SelectDataCategory() {return SelectDataCategory.value;},
  set SelectDataCategory(v: DynamicValue) {SelectDataCategory.value = v;},
  get DataCategoryYaoTiaoType() {return DataCategoryYaoTiaoType.value;},
  set DataCategoryYaoTiaoType(v: DynamicValue) {DataCategoryYaoTiaoType.value = v;},
  get RegisterMessageShowLoad() {return RegisterMessageShowLoad.value;},
  set RegisterMessageShowLoad(v: DynamicValue) {RegisterMessageShowLoad.value = v;},
  get json_fields_cn() {return json_fields_cn.value;},
  set json_fields_cn(v: DynamicValue) {json_fields_cn.value = v;},
  get json_meta() {return json_meta.value;},
  set json_meta(v: DynamicValue) {json_meta.value = v;},
  get exportName() {return exportName.value;},
  set exportName(v: DynamicValue) {exportName.value = v;},
  get localUpgradeUrl() {return localUpgradeUrl.value;},
  set localUpgradeUrl(v: DynamicValue) {localUpgradeUrl.value = v;},
  get registerGroupColumns() {return registerGroupColumns.value;},
  set registerGroupColumns(v: DynamicValue) {registerGroupColumns.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get registerGroupDataSource() {return registerGroupDataSource.value;},
  set registerGroupDataSource(v: DynamicValue) {registerGroupDataSource.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  get RegisterForm() {return RegisterForm;},
  get EditForm() {return EditForm;},
  handleExport: handleExport,
  ShowDeviceDataModel: ShowDeviceDataModel,
  onSelectData: onSelectData,
  isSpec: isSpec,
  isValidateTxtNonSpec: isValidateTxtNonSpec,
  chargeDataRecordType: chargeDataRecordType,
  beforeUpload: beforeUpload,
  localUpgradeCharge: localUpgradeCharge,
  nodeidImport: nodeidImport,
  onClose: onClose,
  edit: edit,
  save: save,
  NodeIdList: NodeIdList,
  AddNodeId: AddNodeId,
  deleteRecord: deleteRecord,
  onBlackCLK: onBlackCLK,
  alarmCharge: alarmCharge,
  DataCategoryAlarmCharge: DataCategoryAlarmCharge,
  DataCategoryYaoTiaoGuiYiCharge: DataCategoryYaoTiaoGuiYiCharge,
  recordCharge: recordCharge
};
const __refsList: Record<string, DynamicValue> = { "deviceDataModel": __ref_deviceDataModel };
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
isEdit.value = false;
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
DataRecordType.value = 0;
importUrl.value = routes.ImportNodeID + "/" + __state.$route.params.uid;
registerGroupListTable.value = true;
error.value = "";
NodeIDAccessLevel.value = [];
ShowRegisterLoading.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
selectDataTableUuid.value = [];
rowSelection.value = {
  onSelect: __state.onDataTableSelect,
  onSelectAll: __state.onDataTableSelectAll
};
RegisterVisible.value = false;
editVisible.value = false;
messageShowLoad.value = false;
SelectDataCategory.value = 1;
DataCategoryYaoTiaoType.value = 3;
RegisterMessageShowLoad.value = false;
json_fields_cn.value = {
  "数据名称": "name",
  "数据类别": {
    field: "DataCategory",
    callback: function (resultValue?: DynamicValue) {
      switch (resultValue) {
        case 1:
          return "遥信";
        case 2:
          return "遥测";
        case 3:
          return "脉冲(电量)";
        case 4:
          return "遥控";
        case 5:
          return "遥调(设点)";
      }
    }
  },
  "信息点地址": "DataPoint",
  "绑定数据": "BandData",
  "类型": {
    field: "type",
    callback: function (selectedValue?: DynamicValue) {
      switch (selectedValue) {
        case "8":
          return "Int";
        case "10":
          return "Float";
      }
    }
  },
  "模版数据ID(勿修改)": "uuid"
};
json_meta.value = [[{
  " key ": " charset ",
  " value ": " utf- 8 "
}]];
exportName.value = "IEC104数据点表模板";
localUpgradeUrl.value = routes.LOCALUPGATEDATAIEC104DATA + "/" + __state.$route.params.uid;
registerGroupColumns.value = [{
  slotName: __state.$t("dataModel.opcuaModel.NodeIDName"),
  scopedSlots: {
    customRender: "name",
    title: __state.$t("dataModel.opcuaModel.NodeIDName")
  },
  width: "15%",
  dataIndex: "name"
}, {
  slotName: __state.$t("dataModel.IEC104Model.DataCategory"),
  scopedSlots: {
    customRender: "DataCategory",
    title: __state.$t("dataModel.IEC104Model.DataCategory")
  },
  width: "15%",
  align: "left",
  dataIndex: "DataCategory"
}, {
  slotName: __state.$t("dataModel.IEC104Model.DataFlag"),
  scopedSlots: {
    customRender: "DataPoint",
    title: __state.$t("dataModel.IEC104Model.DataFlag")
  },
  width: "15%",
  align: "left",
  dataIndex: "DataPoint"
}, {
  slotName: __state.$t("dataModel.opcuaModel.NodeIDDataType"),
  scopedSlots: {
    customRender: "NodeIDDataType",
    title: __state.$t("dataModel.opcuaModel.NodeIDDataType")
  },
  width: "15%",
  align: "center",
  dataIndex: "type"
}, {
  slotName: __state.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
  scopedSlots: {
    customRender: "AccessLevel",
    title: __state.$t("dataModel.opcuaModel.NodeIDAccessLevel")
  },
  width: "15%",
  align: "center",
  dataIndex: "AccessLevel"
}, {
  title: __state.$t("dataModel.modelTableOpt"),
  width: "15%",
  scopedSlots: {
    customRender: "action"
  }
}];
dataSource.value = itemList;
registerGroupDataSource.value = [];
selectedRows.value = [];
(RegisterForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "DataCategory": '1', "DataCategoryYaoKongType": '1', "DataCategoryYaoTiaoType": '3', "DataCategoryYaoTiaoGuiYiED": '32768', "NodeIDDataType": '10' });
__onMounted(function () {

});
__onActivated(function () {

});
(() => {
  __state.NodeIdList();
  __state.registerGroupListTable = true;
})();
defineExpose(__state);</script>
<style src="@/styles/views/device/Iec104TemplateData.css"></style>
