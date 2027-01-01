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
                  <template #FunctionCode="slotScope">
                    <template v-if="1==slotScope">
                      <span>
                        01 {{ $t('dataModel.modbusModel.FunctionReadCoils') }}</span>
                      </template>
                      <template v-else>
                        <template v-if="2==slotScope">
                          <span>
                            02 {{ $t('dataModel.modbusModel.FunctionReadDisCrete') }}</span>
                          </template>
                          <template v-else>
                            <template v-if="3==slotScope">
                              <span>
                                03 {{ $t('dataModel.modbusModel.FunctionReadHoldingRegisters') }}
                              </span>
                            </template>
                            <template v-else>
                              <template v-if="4==slotScope">
                                <span>
                                  04 {{ $t('dataModel.modbusModel.FunctionReadInputRegisters') }}
                                </span>
                              </template>
                            </template>
                          </template>
                        </template>
                      </template>
                      <template #NodeIDDataType="slotScope">
                        <template v-if="'Short'==slotScope">
                          <span>
                            Signed</span>
                          </template>
                          <template v-else>
                            <template v-if="'Unsigned short'==slotScope">
                              <span>
                                Unsigned</span>
                              </template>
                              <template v-else>
                                <template v-if="'Long'==slotScope">
                                  <span>
                                    Long</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="'Float'==slotScope">
                                      <span>
                                        Float</span>
                                      </template>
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
                                      <a-form-item :name="'RegisterAddr'" :rules="[{required:true,message:$t('dataModel.modbusModel.RegisterAddr'),whitespace:true}]" :label="$t('dataModel.modbusModel.RegisterAddr')">
                                        <a-input v-model:value="RegisterForm.model['RegisterAddr']" autocomplete="autocomplete" >
                                        </a-input>
                                      </a-form-item>
                                    </a-col>
                                    <a-col :span="12">
                                      <a-form-item :name="'RegisterFunction'" :rules="[{required:true,message:$t('dataModel.modbusModel.RegisterFunction'),whitespace:true}]" :label="$t('dataModel.modbusModel.RegisterFunction')">
                                        <a-select v-model:value="RegisterForm.model['RegisterFunction']" class="DataType" autocomplete="autocomplete" >
                                          <a-select-option value="1">
                                            01 {{ $t('dataModel.modbusModel.FunctionReadCoils') }}</a-select-option>
                                            <a-select-option value="2">
                                              02 {{ $t('dataModel.modbusModel.FunctionReadDisCrete') }}</a-select-option>
                                              <a-select-option value="3">
                                                03 {{ $t('dataModel.modbusModel.FunctionReadHoldingRegisters') }}
                                              </a-select-option>
                                              <a-select-option value="4">
                                                04 {{ $t('dataModel.modbusModel.FunctionReadInputRegisters') }}
                                              </a-select-option>
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                        <a-col :span="12">
                                          <a-form-item :name="'dataType'" :rules="[{required:true,message:$t('dataModel.editData.dataType')}]" :label="$t('dataModel.editData.dataType')">
                                            <a-select v-model:value="RegisterForm.model['dataType']" autocomplete="autocomplete"  @change="changeDataType">
                                              <a-select-option value="Short">
                                                Signed</a-select-option>
                                                <a-select-option value="Unsigned short">
                                                  Unsigned</a-select-option>
                                                  <a-select-option value="Long">
                                                    Long</a-select-option>
                                                    <a-select-option value="Float">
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
defineOptions({ name: "ModbusTcpPushData" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue(fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult.apply(sfcVm, arguments as DynamicValue);
}
var aResult: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueQuinary(itemValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.MODBUSTCPDATAPUSHADD, request.httpMethods.POST, itemValue));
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
        return iteratorState.abrupt("return", request.request(routes.MODBUSTCPDATAPUSHDEL, request.httpMethods.POST, fieldValue));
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
        return iteratorStateSecondary.abrupt("return", request.request(routes.MODBUSTCPDATAPUSHEDIT, request.httpMethods.POST, dataValue));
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
        return iteratorStateTertiary.abrupt("return", request.request(routes.MODBUSTCPDATAPUSHLIST, request.httpMethods.POST, inputValue));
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
const dataType = __ref(undefined);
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
function changeDataType(cellValue) {
  sfcVm.dataType = cellValue;
}
function ShowDeviceDataModel() {
  sfcVm.$refs.deviceDataModel.showDataModal();
}
function onSelectData(recordItem) {
  var combinedText = recordItem.DeviceName + "->" + recordItem.name;
  sfcVm.RegisterForm.setFieldsValue({
    TempleteBandData: combinedText
  });
}
function isSpec(rowValue) {
  return /[~!@#$%^&*<>|'-]/gi.test(rowValue);
}
function isValidateTxtNonSpec(payloadValue, charAtValue, fieldValueTertiary) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValueSecondary = charAtValue.charAt(0);
    sfcVm.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? fieldValueTertiary(new Error(sfcVm.$t("status.noSpecialCharOrSpace"))) : fieldValueTertiary();
  } else fieldValueTertiary();
}
function chargeDataRecordType(fieldValueQuaternary) {
  sfcVm.DataRecordType = parseInt(fieldValueQuaternary);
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
function onClose() {
  sfcVm.RegisterVisible = false;
}
function edit(recordData) {
  var componentInstanceSecondary = sfcVm;
  sfcVm.isEdit = true;
  sfcVm.RegisterVisible = true;
  sfcVm.editingKey = recordData.uuid;
  sfcVm.ShowRegisterLoading = true;
  setTimeout(function () {
    componentInstanceSecondary.RegisterForm.setFieldsValue({
      NodeIDName: recordData.name,
      RegisterAddr: recordData.registerAddress.toString(),
      RegisterFunction: recordData.FunctionCode.toString(),
      ByteOrder: recordData.ByteOrder,
      dataType: recordData.type,
      TempleteBandData: recordData.BandData,
      NodeIDDec: recordData.Description
    });
    componentInstanceSecondary.ShowRegisterLoading = false;
  }, 500);
  sfcVm.editVisible = true;
}
function save() {
  var componentInstanceTertiary = sfcVm;
  sfcVm.RegisterForm.validateFields(function (fieldValueQuinary?: DynamicValue) {
    if (!fieldValueQuinary) {
      var uuidRecord: Record<string, DynamicValue> = {
          uuid: componentInstanceTertiary.editingKey,
          muid: componentInstanceTertiary.$route.params.uid,
          data: {
            name: componentInstanceTertiary.RegisterForm.getFieldValue("NodeIDName"),
            registerAddress: parseInt(componentInstanceTertiary.RegisterForm.getFieldValue("RegisterAddr")),
            FunctionCode: parseInt(componentInstanceTertiary.RegisterForm.getFieldValue("RegisterFunction")),
            ByteOrder: componentInstanceTertiary.RegisterForm.getFieldValue("ByteOrder"),
            type: componentInstanceTertiary.RegisterForm.getFieldValue("dataType"),
            BandData: componentInstanceTertiary.RegisterForm.getFieldValue("TempleteBandData"),
            Description: componentInstanceTertiary.RegisterForm.getFieldValue("NodeIDDec")
          }
        },
        localValue = componentInstanceTertiary;
      resolveValueTertiary(uuidRecord).then(function (response?: DynamicValue) {
        if (response.data.code == 2002) {
          var computedValue = toArray(localValue.registerGroupDataSource),
            memberValue = computedValue.filter(function (entryItem?: DynamicValue) {
              return localValue.editingKey === entryItem.uuid;
            })[0];
          memberValue && (memberValue.name = localValue.RegisterForm.getFieldValue("NodeIDName"), memberValue.registerAddress = localValue.RegisterForm.getFieldValue("RegisterAddr"), memberValue.FunctionCode = localValue.RegisterForm.getFieldValue("RegisterFunction"), memberValue.ByteOrder = localValue.RegisterForm.getFieldValue("ByteOrder"), memberValue.type = localValue.RegisterForm.getFieldValue("dataType"), memberValue.BandData = localValue.RegisterForm.getFieldValue("TempleteBandData"), memberValue.Description = localValue.RegisterForm.getFieldValue("NodeIDDec"), localValue.registerGroupDataSource = computedValue);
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
  var componentInstanceQuaternary = sfcVm;
  componentInstanceQuaternary.registerGroupDataSource = [];
  resolveValueQuaternary(muidRecord).then(function (responseSecondary?: DynamicValue) {
    componentInstanceQuaternary.messageShowLoad = false;
    responseSecondary.data.code == 0 && (componentInstanceQuaternary.registerGroupDataSource = responseSecondary.data.list);
  }).catch(function () {
    componentInstanceQuaternary.messageShowLoad = false;
    __message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
  });
}
function AddNodeId() {
  var componentInstanceQuinary = sfcVm;
  sfcVm.RegisterForm.validateFields(function (fieldValueSenary?: DynamicValue) {
    if (!fieldValueSenary) {
      componentInstanceQuinary.messageShowLoad = true;
      var muidRecordSecondary: Record<string, DynamicValue> = {
        muid: componentInstanceQuinary.$route.params.uid,
        name: componentInstanceQuinary.RegisterForm.getFieldValue("NodeIDName"),
        registerAddress: parseInt(componentInstanceQuinary.RegisterForm.getFieldValue("RegisterAddr")),
        FunctionCode: parseInt(componentInstanceQuinary.RegisterForm.getFieldValue("RegisterFunction")),
        ByteOrder: componentInstanceQuinary.RegisterForm.getFieldValue("ByteOrder"),
        type: componentInstanceQuinary.RegisterForm.getFieldValue("dataType"),
        BandData: componentInstanceQuinary.RegisterForm.getFieldValue("TempleteBandData"),
        Description: componentInstanceQuinary.RegisterForm.getFieldValue("NodeIDDec")
      };
      componentInstanceQuinary.RegisterVisible = false;
      var currentValueSecondary = componentInstanceQuinary;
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
function deleteRecord(fieldValueSeptenary, fieldValueOctonary) {
  var componentInstanceSenary = sfcVm;
  resolveValueSecondary({
    uuid: fieldValueSeptenary,
    muid: fieldValueOctonary
  }).then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 200 ? (__message.success(componentInstanceSenary.$t("dataModel.deleteSuccess")), componentInstanceSenary.NodeIdList()) : __message.error(componentInstanceSenary.$t("dataModel.deleteFailed"));
  });
}
function onBlackCLK() {
  sfcVm.$router.push("/DataPush/ModbusDataTemplete");
}
const __state: Record<string, DynamicValue> = {
  get dataType() {return dataType.value;},
  set dataType(v: DynamicValue) {dataType.value = v;},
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
  changeDataType: changeDataType,
  ShowDeviceDataModel: ShowDeviceDataModel,
  onSelectData: onSelectData,
  isSpec: isSpec,
  isValidateTxtNonSpec: isValidateTxtNonSpec,
  chargeDataRecordType: chargeDataRecordType,
  beforeUpload: beforeUpload,
  localUpgradeCharge: localUpgradeCharge,
  onClose: onClose,
  edit: edit,
  save: save,
  NodeIdList: NodeIdList,
  AddNodeId: AddNodeId,
  deleteRecord: deleteRecord,
  onBlackCLK: onBlackCLK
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
dataType.value = "Short";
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
  "功能码": {
    field: "FunctionCode",
    callback: function (resultValue?: DynamicValue) {
      switch (resultValue) {
        case 1:
          return "01";
        case 2:
          return "02";
        case 3:
          return "03";
        case 4:
          return "04";
      }
    }
  },
  "寄存器地址": "registerAddress",
  "绑定数据": "BandData",
  "类型": {
    field: "type",
    callback: function (selectedValue?: DynamicValue) {
      switch (selectedValue) {
        case "Short":
          return "Signed";
        case "Unsigned short":
          return "Unsigned";
        case "Long":
          return "Long";
        case "Float":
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
exportName.value = "ModbusTCP数据点表模板";
localUpgradeUrl.value = routes.LOCALUPGATEDATAMODBUSTCPDATA + "/" + sfcVm.$route.params.uid;
registerGroupColumns.value = [{
  slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDName"),
  scopedSlots: {
    customRender: "name",
    title: sfcVm.$t("dataModel.opcuaModel.NodeIDName")
  },
  width: "15%",
  dataIndex: "name"
}, {
  slotName: sfcVm.$t("dataModel.modbusModel.RegisterFunction"),
  scopedSlots: {
    customRender: "FunctionCode",
    title: sfcVm.$t("dataModel.modbusModel.RegisterFunction")
  },
  width: "15%",
  align: "left",
  dataIndex: "FunctionCode"
}, {
  slotName: sfcVm.$t("dataModel.modbusModel.RegisterAddr"),
  scopedSlots: {
    customRender: "registerAddress",
    title: sfcVm.$t("dataModel.modbusModel.RegisterAddr")
  },
  width: "10%",
  align: "left",
  dataIndex: "registerAddress"
}, {
  slotName: sfcVm.$t("ISMDataTemplete.TempleteBandData"),
  scopedSlots: {
    customRender: "BandData",
    title: sfcVm.$t("ISMDataTemplete.TempleteBandData")
  },
  width: "15%",
  align: "left",
  dataIndex: "BandData"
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
  title: sfcVm.$t("dataModel.modelTableOpt"),
  width: "15%",
  scopedSlots: {
    customRender: "action"
  }
}];
dataSource.value = itemList;
registerGroupDataSource.value = [];
selectedRows.value = [];
(RegisterForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "RegisterFunction": '1' });
__onMounted(function () {

});
__onActivated(function () {

});
(() => {
  sfcVm.NodeIdList();
  sfcVm.registerGroupListTable = true;
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/device/ModbusTemplateData.css"></style>
