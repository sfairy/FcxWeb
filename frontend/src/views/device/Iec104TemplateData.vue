<template>

<div>
  <a-card style="min-height: 400px">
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
            <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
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
                                    </a-card>
                                    <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" :width="720" :zIndex="100" :open="RegisterVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                                      <a-spin style="padding: 1px" :spinning="ShowRegisterLoading" tip="Loading...">
                                        <a-form ref="__form_ref_RegisterForm" :model="RegisterForm.model"  layout="vertical" @submit="AddNodeId">
                                          <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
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
                                                                        <a-form-item :name="'TempleteBandData'" :rules="[{required:true,message:$t('ISMDataTemplete.TempleteBandData'),whitespace:true}]" :label="$t('ISMDataTemplete.TempleteBandData')">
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
                                                                  <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                                                    <template v-if="isEdit">
                                                                      <a-button :style="{marginRight:'8px'}" type="primary" key="submit" @click="save">
                                                                        {{ $t('component.deviceDataModel.Edit') }}</a-button>
                                                                      </template>
                                                                      <template v-else>
                                                                        <a-button :style="{marginRight:'8px'}" type="primary" key="submit" @click="AddNodeId">
                                                                          {{ $t('component.deviceDataModel.submit') }}</a-button>
                                                                        </template>
                                                                        <a-button key="back" @click="(event) => { RegisterVisible=false; }">
                                                                          {{ $t('component.deviceDataModel.cancel') }}</a-button>
                                                                        </div>
                                                                      </a-drawer>
                                                                      <device-data-model style="z-index: 999999999" ref="__ref_deviceDataModel" @onSelectDataModel="onSelectData">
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
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "IEC104PushData" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue(fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult.apply(sfcVm, arguments as DynamicValue);
}
var aResult: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueQuinary(itemValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.IEC104DATAPUSHADD, request.httpMethods.POST, itemValue));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValueQuinary);
}));
function resolveValueSecondary(currentValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSecondary.apply(sfcVm, arguments as DynamicValue);
}
var aResultSecondary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueSenary(fieldValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
    for (;;) switch (iteratorState.prev = iteratorState.next) {
      case 0:
        return iteratorState.abrupt("return", request.request(routes.IEC104DATAPUSHDEL, request.httpMethods.POST, fieldValue));
      case 1:
      case "end":
        return iteratorState.stop();
    }
  }, resolveValueSenary);
}));
function resolveValueTertiary(entryValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultTertiary.apply(sfcVm, arguments as DynamicValue);
}
var aResultTertiary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueSeptenary(dataValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
    for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
      case 0:
        return iteratorStateSecondary.abrupt("return", request.request(routes.IEC104DATAPUSHEDIT, request.httpMethods.POST, dataValue));
      case 1:
      case "end":
        return iteratorStateSecondary.stop();
    }
  }, resolveValueSeptenary);
}));
function resolveValueQuaternary(optionValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultQuaternary.apply(sfcVm, arguments as DynamicValue);
}
var aResultQuaternary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueOctonary(inputValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
    for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
      case 0:
        return iteratorStateTertiary.abrupt("return", request.request(routes.IEC104DATAPUSHLIST, request.httpMethods.POST, inputValue));
      case 1:
      case "end":
        return iteratorStateTertiary.stop();
    }
  }, resolveValueOctonary);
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
  var componentInstance = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueNonary() {
    return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return iteratorStateQuaternary.next = 2, excelExportUtils.createExportDescriptor(componentInstance.registerGroupDataSource, componentInstance.json_fields_cn, componentInstance.exportName);
        case 2:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueNonary);
  }))();
}
function ShowDeviceDataModel() {
  sfcVm.$refs.deviceDataModel.showDataModal();
}
function onSelectData(recordData) {
  var combinedText = recordData.DeviceName + "->" + recordData.name;
  sfcVm.RegisterForm.setFieldsValue({
    TempleteBandData: combinedText
  });
}
function isSpec(cellValue) {
  return /[~!@#$%^&*<>|'-]/gi.test(cellValue);
}
function isValidateTxtNonSpec(rowValue, charAtValue, payloadValue) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValueSecondary = charAtValue.charAt(0);
    sfcVm.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? payloadValue(new Error(sfcVm.$t("status.noSpecialCharOrSpace"))) : payloadValue();
  } else payloadValue();
}
function chargeDataRecordType(fieldValueTertiary) {
  sfcVm.DataRecordType = parseInt(fieldValueTertiary);
}
function beforeUpload() {
  __message.loading({
    content: sfcVm.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    loadingKey: "updatable",
    duration: 0
  });
}
function localUpgradeCharge(fileValue) {
  if (sfcVm.dataSource = [], sfcVm.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    __message.destroy();
    responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.importSuccess")), sfcVm.NodeIdList()) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.FormatError")) : __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else fileValue.file.status;
  sfcVm.messageShowLoad = false;
}
function nodeidImport(fileValueSecondary) {
  sfcVm.dataSource = [];
  var componentInstanceSecondary = sfcVm;
  (sfcVm.messageShowLoad = true, "done" === fileValueSecondary.file.status) && (fileValueSecondary.file.response.Code == 0 ? (sfcVm.NodeIdList(), __message.success(sfcVm.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
    __message.destroy();
  }, 1000)) : (__message.error(sfcVm.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
    __message.destroy();
  }, 1000)));
  sfcVm.messageShowLoad = false;
}
function onClose() {
  sfcVm.RegisterVisible = false;
}
function edit(recordItem) {
  var componentInstanceTertiary = sfcVm;
  sfcVm.isEdit = true;
  sfcVm.RegisterVisible = true;
  sfcVm.editingKey = recordItem.uuid;
  sfcVm.alarmStatus = recordItem.alarm;
  sfcVm.recordStatus = recordItem.record;
  sfcVm.ShowRegisterLoading = true;
  sfcVm.DataRecordType = recordItem.RecordType;
  sfcVm.SelectDataCategory = recordItem.DataCategory;
  sfcVm.DataCategoryYaoTiaoType = recordItem.DataCategoryYaoTiaoType;
  recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
  setTimeout(function () {
    componentInstanceTertiary.RegisterForm.setFieldsValue({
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
    componentInstanceTertiary.ShowRegisterLoading = false;
  }, 500);
  sfcVm.editVisible = true;
}
function save() {
  var componentInstanceQuaternary = sfcVm;
  sfcVm.RegisterForm.validateFields(function (fieldValueQuaternary?: DynamicValue) {
    if (!fieldValueQuaternary) {
      var uuidRecord: Record<string, DynamicValue> = {
          uuid: componentInstanceQuaternary.editingKey,
          muid: componentInstanceQuaternary.$route.params.uid,
          data: {
            name: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDName"),
            DataPoint: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataFlag")),
            DataCategory: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategory")),
            DataCategoryYaoKongType: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
            DataCategoryYaoTiaoType: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
            DataCategoryYaoTiaoGuiYiED: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
            type: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDataType"),
            Description: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDec"),
            BandData: componentInstanceQuaternary.RegisterForm.getFieldValue("TempleteBandData")
          }
        },
        localValue = componentInstanceQuaternary;
      resolveValueTertiary(uuidRecord).then(function (response?: DynamicValue) {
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
  sfcVm.messageShowLoad = true;
  var muidRecord: Record<string, DynamicValue> = {
    muid: sfcVm.$route.params.uid
  };
  sfcVm.RegisterVisible = false;
  var componentInstanceQuinary = sfcVm;
  componentInstanceQuinary.registerGroupDataSource = [];
  resolveValueQuaternary(muidRecord).then(function (responseSecondary?: DynamicValue) {
    componentInstanceQuinary.messageShowLoad = false;
    responseSecondary.data.code == 0 && (componentInstanceQuinary.registerGroupDataSource = responseSecondary.data.list);
  }).catch(function () {
    componentInstanceQuinary.messageShowLoad = false;
    __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
  });
}
function AddNodeId() {
  var componentInstanceSenary = sfcVm;
  sfcVm.RegisterForm.validateFields(function (fieldValueQuinary?: DynamicValue) {
    if (!fieldValueQuinary) {
      componentInstanceSenary.messageShowLoad = true;
      var muidRecordSecondary: Record<string, DynamicValue> = {
        muid: componentInstanceSenary.$route.params.uid,
        name: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDName"),
        DataPoint: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataFlag")),
        DataCategory: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategory")),
        DataCategoryYaoKongType: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
        DataCategoryYaoTiaoType: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
        DataCategoryYaoTiaoGuiYiED: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
        type: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDataType"),
        BandData: componentInstanceSenary.RegisterForm.getFieldValue("TempleteBandData"),
        Description: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDec")
      };
      componentInstanceSenary.RegisterVisible = false;
      var currentValueSecondary = componentInstanceSenary;
      resolveValue(muidRecordSecondary).then(function (responseTertiary?: DynamicValue) {
        currentValueSecondary.messageShowLoad = false;
        responseTertiary.data.code == 2002 ? (currentValueSecondary.NodeIdList(), __message.success(currentValueSecondary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? __message.error(currentValueSecondary.$t("dataModel.IEC104Model.IsErrorExist")) : __message.error(currentValueSecondary.$t("dataModel.saveFailed"));
      }).catch(function () {
        currentValueSecondary.messageShowLoad = false;
        __message.error(currentValueSecondary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function deleteRecord(fieldValueSenary, fieldValueSeptenary) {
  var componentInstanceSeptenary = sfcVm;
  resolveValueSecondary({
    uuid: fieldValueSenary,
    muid: fieldValueSeptenary
  }).then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 200 ? (__message.success(componentInstanceSeptenary.$t("dataModel.deleteSuccess")), componentInstanceSeptenary.NodeIdList()) : __message.error(componentInstanceSeptenary.$t("dataModel.deleteFailed"));
  });
}
function onBlackCLK() {
  sfcVm.$router.push("/DataPush/IEC104DataTemplete");
}
function alarmCharge(fieldValueOctonary) {
  sfcVm.alarmStatus = parseInt(fieldValueOctonary);
  var componentInstanceOctonary = sfcVm;
  __nextTick(function () {
    componentInstanceOctonary.RegisterForm.setFieldsValue({
      AlarmLevel: "0"
    });
  });
}
function DataCategoryAlarmCharge(fieldValueNonary) {
  sfcVm.SelectDataCategory = parseInt(fieldValueNonary);
}
function DataCategoryYaoTiaoGuiYiCharge(fieldValueDenary) {
  sfcVm.DataCategoryYaoTiaoType = parseInt(fieldValueDenary);
}
function recordCharge(fieldValueAuxiliary) {
  sfcVm.recordStatus = parseInt(fieldValueAuxiliary);
}
const __state: Record<string, DynamicValue> = {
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
isEdit.value = false;
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
DataRecordType.value = 0;
importUrl.value = routes.ImportNodeID + "/" + sfcVm.$route.params.uid;
registerGroupListTable.value = true;
error.value = "";
NodeIDAccessLevel.value = [];
ShowRegisterLoading.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
selectDataTableUuid.value = [];
rowSelection.value = {
  onSelect: sfcVm.onDataTableSelect,
  onSelectAll: sfcVm.onDataTableSelectAll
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
localUpgradeUrl.value = routes.LOCALUPGATEDATAIEC104DATA + "/" + sfcVm.$route.params.uid;
registerGroupColumns.value = [{
  slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDName"),
  scopedSlots: {
    customRender: "name",
    title: sfcVm.$t("dataModel.opcuaModel.NodeIDName")
  },
  width: "15%",
  dataIndex: "name"
}, {
  slotName: sfcVm.$t("dataModel.IEC104Model.DataCategory"),
  scopedSlots: {
    customRender: "DataCategory",
    title: sfcVm.$t("dataModel.IEC104Model.DataCategory")
  },
  width: "15%",
  align: "left",
  dataIndex: "DataCategory"
}, {
  slotName: sfcVm.$t("dataModel.IEC104Model.DataFlag"),
  scopedSlots: {
    customRender: "DataPoint",
    title: sfcVm.$t("dataModel.IEC104Model.DataFlag")
  },
  width: "15%",
  align: "left",
  dataIndex: "DataPoint"
}, {
  slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDDataType"),
  scopedSlots: {
    customRender: "NodeIDDataType",
    title: sfcVm.$t("dataModel.opcuaModel.NodeIDDataType")
  },
  width: "15%",
  align: "center",
  dataIndex: "type"
}, {
  slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
  scopedSlots: {
    customRender: "AccessLevel",
    title: sfcVm.$t("dataModel.opcuaModel.NodeIDAccessLevel")
  },
  width: "15%",
  align: "center",
  dataIndex: "AccessLevel"
}, {
  title: sfcVm.$t("dataModel.modelTableOpt"),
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
  sfcVm.NodeIdList();
  sfcVm.registerGroupListTable = true;
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/device/Iec104TemplateData.css"></style>
