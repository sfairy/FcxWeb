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
            <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
              <a-table class="ant-table-tbody" :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
                <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                  <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;DataCategory&quot;) || column.key === &quot;DataCategory&quot; || column.dataIndex === &quot;DataCategory&quot; || column.slotName === &quot;DataCategory&quot;">
                    <template v-if="1==text">
                      <span>
                        {{ $t('dataModel.IEC104Model.DataCategoryYaoXin') }}</span>
                      </template>
                      <template v-else>
                        <template v-if="2==text">
                          <span>
                            {{ $t('dataModel.IEC104Model.DataCategoryYaoCe') }}</span>
                          </template>
                          <template v-else>
                            <template v-if="3==text">
                              <span>
                                {{ $t('dataModel.IEC104Model.DataCategoryMaiChong') }}</span>
                              </template>
                              <template v-else>
                                <template v-if="4==text">
                                  <span>
                                    {{ $t('dataModel.IEC104Model.DataCategoryYaoKong') }}</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="5==text">
                                      <span>
                                        {{ $t('dataModel.IEC104Model.DataCategoryYaoTiao') }}</span>
                                      </template>
                                    </template>
                                  </template>
                                </template>
                              </template>
                                      </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;NodeIDDataType&quot;) || column.key === &quot;NodeIDDataType&quot; || column.dataIndex === &quot;NodeIDDataType&quot; || column.slotName === &quot;NodeIDDataType&quot;">
                              <template v-if="8==text">
                                <span>
                                  Int</span>
                                </template>
                                <template v-else>
                                  <template v-if="10==text">
                                    <span>
                                      Float</span>
                                    </template>
                                  </template>
                                          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;auth&quot;) || column.key === &quot;auth&quot; || column.dataIndex === &quot;auth&quot; || column.slotName === &quot;auth&quot;">
                                  <template v-if="'ReadOnly'==text">
                                    <span>
                                      ReadOnly</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="'ReadWrite'==text">
                                        <span>
                                          ReadWrite</span>
                                        </template>
                                        <template v-else>
                                          <template v-if="'WriteOnly'==text">
                                            <span>
                                              WriteOnly</span>
                                            </template>
                                          </template>
                                        </template>
                                                </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                                        <div class="editable-row-operations">
                                          <span>
                                            <a @click="edit(record)">
                                              <AppIcon name="edit">
                                              </AppIcon>
                                              {{ $t('dataModel.opcuaModel.NodeIDEdit') }}</a>
                                            </span>
                                            <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(record.uuid,record.muid)">
                                              <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                              </AppIcon></template>
                                              <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                                              </AppIcon>
                                              <a class="u-color-eb2f96">
                                                {{ $t('dataModel.delete') }}</a>
                                              </a-popconfirm>
                                            </div>
                                                    </template>
                  </template>
                            
                                
                                      
                                        </a-table>
                                      </a-spin>
                                    </a-card>
                                    <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" :width="720" :zIndex="100" :open="RegisterVisible" root-class-name="drawer-body-bottom-80" @close="onClose">
                                      <a-spin wrapper-class-name="u-padding-1px" :spinning="ShowRegisterLoading" tip="Loading...">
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "IEC104PushData" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue(fieldValue) {
  return aResult.apply(state, arguments as DynamicValue);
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
  return aResult2.apply(state, arguments as DynamicValue);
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
  return aResult3.apply(state, arguments as DynamicValue);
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
  return aResult4.apply(state, arguments as DynamicValue);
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
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_RegisterForm = ref(null);
const __form_ref_EditForm = ref(null);
const RegisterForm = createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, DynamicValue>;
const EditForm = createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const __ref_deviceDataModel = ref(null);
const isEdit = ref(undefined);
const pagination = ref(undefined);
const DataRecordType = ref(undefined);
const importUrl = ref(undefined);
const registerGroupListTable = ref(undefined);
const error = ref(undefined);
const NodeIDAccessLevel = ref(undefined);
const ShowRegisterLoading = ref(undefined);
const alarmStatus = ref(undefined);
const recordStatus = ref(undefined);
const selectDataTableUuid = ref(undefined);
const rowSelection = ref(undefined);
const RegisterVisible = ref(undefined);
const editVisible = ref(undefined);
const messageShowLoad = ref(undefined);
const SelectDataCategory = ref(undefined);
const DataCategoryYaoTiaoType = ref(undefined);
const RegisterMessageShowLoad = ref(undefined);
const json_fields_cn = ref(undefined);
const json_meta = ref(undefined);
const exportName = ref(undefined);
const localUpgradeUrl = ref(undefined);
const registerGroupColumns = ref(undefined);
const dataSource = ref(undefined);
const registerGroupDataSource = ref(undefined);
const selectedRows = ref(undefined);
function handleExport() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.next = 2, excelExportUtils.createExportDescriptor(state.registerGroupDataSource, state.json_fields_cn, state.exportName);
        case 2:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}
function ShowDeviceDataModel() {
  state.$refs.deviceDataModel.showDataModal();
}
function onSelectData(recordData) {
  var combinedText = recordData.DeviceName + "->" + recordData.name;
  state.RegisterForm.setFieldsValue({
    TempleteBandData: combinedText
  });
}
function isSpec(cellValue) {
  return /[~!@#$%^&*<>|'-]/gi.test(cellValue);
}
function isValidateTxtNonSpec(rowValue, charAtValue, payloadValue) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValue2 = charAtValue.charAt(0);
    state.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? payloadValue(new Error(state.$t("status.noSpecialCharOrSpace"))) : payloadValue();
  } else payloadValue();
}
function chargeDataRecordType(fieldValue) {
  state.DataRecordType = parseInt(fieldValue);
}
function beforeUpload() {
  message.loading({
    content: state.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    loadingKey: "updatable",
    duration: 0
  });
}
function localUpgradeCharge(fileValue) {
  if (state.dataSource = [], state.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    message.destroy();
    responseValue.Code == 0 ? (message.success("".concat(fileValue.file.name, " ") + state.$t("dataModel.importSuccess")), state.NodeIdList()) : -2 == responseValue.Code ? message.error("".concat(fileValue.file.name, " ") + state.$t("dataModel.FormatError")) : message.error("".concat(fileValue.file.name, " ") + state.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else fileValue.file.status;
  state.messageShowLoad = false;
}
function nodeidImport(fileValue) {
  state.dataSource = [];
  (state.messageShowLoad = true, "done" === fileValue.file.status) && (fileValue.file.response.Code == 0 ? (state.NodeIdList(), message.success(state.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
    message.destroy();
  }, 1000)) : (message.error(state.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
    message.destroy();
  }, 1000)));
  state.messageShowLoad = false;
}
function onClose() {
  state.RegisterVisible = false;
}
function edit(recordItem) {
  state.isEdit = true;
  state.RegisterVisible = true;
  state.editingKey = recordItem.uuid;
  state.alarmStatus = recordItem.alarm;
  state.recordStatus = recordItem.record;
  state.ShowRegisterLoading = true;
  state.DataRecordType = recordItem.RecordType;
  state.SelectDataCategory = recordItem.DataCategory;
  state.DataCategoryYaoTiaoType = recordItem.DataCategoryYaoTiaoType;
  recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
  setTimeout(function () {
    state.RegisterForm.setFieldsValue({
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
    state.ShowRegisterLoading = false;
  }, 500);
  state.editVisible = true;
}
function save() {
  state.RegisterForm.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var uuidRecord: Record<string, DynamicValue> = {
          uuid: state.editingKey,
          muid: state.$route.params.uid,
          data: {
            name: state.RegisterForm.getFieldValue("NodeIDName"),
            DataPoint: parseInt(state.RegisterForm.getFieldValue("DataFlag")),
            DataCategory: parseInt(state.RegisterForm.getFieldValue("DataCategory")),
            DataCategoryYaoKongType: parseInt(state.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(state.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
            DataCategoryYaoTiaoType: parseInt(state.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(state.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
            DataCategoryYaoTiaoGuiYiED: parseInt(state.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(state.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
            type: state.RegisterForm.getFieldValue("NodeIDDataType"),
            Description: state.RegisterForm.getFieldValue("NodeIDDec"),
            BandData: state.RegisterForm.getFieldValue("TempleteBandData")
          }
        },
        localValue = state;
      resolveValue3(uuidRecord).then(function (response?: DynamicValue) {
        if (response.data.code == 2002) {
          var computedValue = toArray(localValue.registerGroupDataSource),
            memberValue = computedValue.filter(function (entryItem?: DynamicValue) {
              return localValue.editingKey === entryItem.uuid;
            })[0];
          memberValue && (memberValue.name = localValue.RegisterForm.getFieldValue("NodeIDName"), memberValue.DataPoint = localValue.RegisterForm.getFieldValue("DataFlag"), memberValue.DataCategory = localValue.RegisterForm.getFieldValue("DataCategory"), memberValue.DataCategoryYaoKongType = localValue.RegisterForm.getFieldValue("DataCategoryYaoKongType"), memberValue.DataCategoryYaoTiaoType = localValue.RegisterForm.getFieldValue("DataCategoryYaoTiaoType"), memberValue.DataCategoryYaoTiaoGuiYiED = localValue.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED"), memberValue.type = localValue.RegisterForm.getFieldValue("NodeIDDataType"), memberValue.BandData = localValue.RegisterForm.getFieldValue("TempleteBandData"), memberValue.Description = localValue.RegisterForm.getFieldValue("NodeIDDec"), localValue.registerGroupDataSource = computedValue);
          message.success(localValue.$t("dataModel.saveSuccess"));
          localValue.RegisterVisible = false;
        } else message.error(localValue.$t("dataModel.saveFailed"));
      });
    }
  });
}
function NodeIdList() {
  state.messageShowLoad = true;
  var muidRecord: Record<string, DynamicValue> = {
    muid: state.$route.params.uid
  };
  state.RegisterVisible = false;
  state.registerGroupDataSource = [];
  resolveValue4(muidRecord).then(function (response) {
    state.messageShowLoad = false;
    isSuccessCode(response.data.code) && (state.registerGroupDataSource = response.data.list);
  }).catch(function () {
    state.messageShowLoad = false;
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function AddNodeId() {
  state.RegisterForm.validateFields(function (fieldValue) {
    if (!fieldValue) {
      state.messageShowLoad = true;
      var muidRecord = {
        muid: state.$route.params.uid,
        name: state.RegisterForm.getFieldValue("NodeIDName"),
        DataPoint: parseInt(state.RegisterForm.getFieldValue("DataFlag")),
        DataCategory: parseInt(state.RegisterForm.getFieldValue("DataCategory")),
        DataCategoryYaoKongType: parseInt(state.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(state.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
        DataCategoryYaoTiaoType: parseInt(state.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(state.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
        DataCategoryYaoTiaoGuiYiED: parseInt(state.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(state.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
        type: state.RegisterForm.getFieldValue("NodeIDDataType"),
        BandData: state.RegisterForm.getFieldValue("TempleteBandData"),
        Description: state.RegisterForm.getFieldValue("NodeIDDec")
      };
      state.RegisterVisible = false;
      var fieldValue2 = state;
      resolveValue(muidRecord).then(function (response) {
        fieldValue2.messageShowLoad = false;
        response.data.code == 2002 ? (fieldValue2.NodeIdList(), message.success(fieldValue2.$t("dataModel.saveSuccess"))) : response.data.code == 2001 ? message.error(fieldValue2.$t("dataModel.IEC104Model.IsErrorExist")) : message.error(fieldValue2.$t("dataModel.saveFailed"));
      }).catch(function () {
        fieldValue2.messageShowLoad = false;
        message.error(fieldValue2.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function deleteRecord(fieldValue, fieldValue2) {
  resolveValue2({
    uuid: fieldValue,
    muid: fieldValue2
  }).then(function (response) {
    isSuccessCode(response.data.code) ? (message.success(state.$t("dataModel.deleteSuccess")), state.NodeIdList()) : message.error(state.$t("dataModel.deleteFailed"));
  });
}
function onBlackCLK() {
  state.$router.push("/DataPush/IEC104DataTemplete");
}
function alarmCharge(fieldValue) {
  state.alarmStatus = parseInt(fieldValue);
  nextTick(function () {
    state.RegisterForm.setFieldsValue({
      AlarmLevel: "0"
    });
  });
}
function DataCategoryAlarmCharge(fieldValue) {
  state.SelectDataCategory = parseInt(fieldValue);
}
function DataCategoryYaoTiaoGuiYiCharge(fieldValue) {
  state.DataCategoryYaoTiaoType = parseInt(fieldValue);
}
function recordCharge(fieldValue) {
  state.recordStatus = parseInt(fieldValue);
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = { "deviceDataModel": __ref_deviceDataModel };
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
isEdit.value = false;
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
DataRecordType.value = 0;
importUrl.value = routes.ImportNodeID + "/" + state.$route.params.uid;
registerGroupListTable.value = true;
error.value = "";
NodeIDAccessLevel.value = [];
ShowRegisterLoading.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
selectDataTableUuid.value = [];
rowSelection.value = {
  onSelect: state.onDataTableSelect,
  onSelectAll: state.onDataTableSelectAll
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
localUpgradeUrl.value = routes.LOCALUPGATEDATAIEC104DATA + "/" + state.$route.params.uid;
registerGroupColumns.value = [{
  slotName: state.$t("dataModel.opcuaModel.NodeIDName"),
  scopedSlots: {
    customRender: "name",
    title: state.$t("dataModel.opcuaModel.NodeIDName")
  },
  width: "15%",
  dataIndex: "name"
}, {
  slotName: state.$t("dataModel.IEC104Model.DataCategory"),
  scopedSlots: {
    customRender: "DataCategory",
    title: state.$t("dataModel.IEC104Model.DataCategory")
  },
  width: "15%",
  align: "left",
  dataIndex: "DataCategory"
}, {
  slotName: state.$t("dataModel.IEC104Model.DataFlag"),
  scopedSlots: {
    customRender: "DataPoint",
    title: state.$t("dataModel.IEC104Model.DataFlag")
  },
  width: "15%",
  align: "left",
  dataIndex: "DataPoint"
}, {
  slotName: state.$t("dataModel.opcuaModel.NodeIDDataType"),
  scopedSlots: {
    customRender: "NodeIDDataType",
    title: state.$t("dataModel.opcuaModel.NodeIDDataType")
  },
  width: "15%",
  align: "center",
  dataIndex: "type"
}, {
  slotName: state.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
  scopedSlots: {
    customRender: "AccessLevel",
    title: state.$t("dataModel.opcuaModel.NodeIDAccessLevel")
  },
  width: "15%",
  align: "center",
  dataIndex: "AccessLevel"
}, {
  title: state.$t("dataModel.modelTableOpt"),
  width: "15%",
  scopedSlots: {
    customRender: "action"
  }
}];
dataSource.value = itemList;
registerGroupDataSource.value = [];
selectedRows.value = [];
(RegisterForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "DataCategory": '1', "DataCategoryYaoKongType": '1', "DataCategoryYaoTiaoType": '3', "DataCategoryYaoTiaoGuiYiED": '32768', "NodeIDDataType": '10' });
onMounted(function () {

});
onActivated(function () {

});
(() => {
  state.NodeIdList();
  state.registerGroupListTable = true;
})();
defineExpose(state);</script>
<style src="@/styles/views/device/Iec104TemplateData.css"></style>
