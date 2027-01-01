<template>

<div class="view-fcxweb-network">
  <a-card>
    <a-spin :spinning="messageShowLoad">
      <a-tabs default-active-key="1" @change="callback">
        <a-tab-pane key="1">
          <template #tab><span class="u-font-size-20px" >
            {{ $t('FcxWebNode.General') }}</span></template>
            <template v-if="1==tabKey">
              <a-form class="u-margin-0" ref="__form_ref_GeneralFrom" :model="GeneralFrom.model"  layout="vertical">
                <a-form-item :name="'FcxWebNodeName'" :rules="[{required:true,message:$t('FcxWebNode.NodeName'),whitespace:true}]" :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('FcxWebNode.NodeName')">
                  <a-input v-model:value="GeneralFrom.model['FcxWebNodeName']" autocomplete="autocomplete" >
                  </a-input>
                </a-form-item>
                <a-form-item :name="'FcxWebNodePort'" :rules="[{required:true,message:$t('FcxWebNode.NodePort'),whitespace:true}]" :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('FcxWebNode.NodePort')">
                  <a-input v-model:value="GeneralFrom.model['FcxWebNodePort']" autocomplete="autocomplete" >
                  </a-input>
                </a-form-item>
                <a-divider orientation="left">
                  {{ $t('FcxWebNode.NodeInConfig') }}</a-divider>
                  <a-form-item :name="'pingHeart'" :rules="[{required:true,message:$t('FcxWebNode.pingHeart'),whitespace:true}]" :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('FcxWebNode.pingHeart')">
                    <a-input v-model:value="GeneralFrom.model['pingHeart']" autocomplete="autocomplete" >
                    </a-input>
                  </a-form-item>
                  <a-form-item :name="'pingOutTime'" :rules="[{required:true,message:$t('FcxWebNode.pingOutTime'),whitespace:true}]" :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('FcxWebNode.pingOutTime')">
                    <a-input v-model:value="GeneralFrom.model['pingOutTime']" autocomplete="autocomplete" >
                    </a-input>
                  </a-form-item>
                  <a-form-item :name="'pingOutTimeCount'" :rules="[{required:true,message:$t('FcxWebNode.pingOutTimeCount'),whitespace:true}]" :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('FcxWebNode.pingOutTimeCount')">
                    <a-input v-model:value="GeneralFrom.model['pingOutTimeCount']" autocomplete="autocomplete" >
                    </a-input>
                  </a-form-item>
                  <a-form-item class="u-margin-left-100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                    <a-button type="primary" v-auth:role="'edit'" @click="SetNodeConfig">
                      {{ $t('AlarmTips.Save') }}</a-button>
                    </a-form-item>
                  </a-form>
                </template>
              </a-tab-pane>
              <a-tab-pane force-render="" key="2">
                <template #tab><span class="u-font-size-20px" >
                  {{ $t('FcxWebNode.OutConnect') }}</span></template>
                  <template v-if="2==tabKey">
                    <div class="u-padding-5px">
                      <a-space class="operator">
                        <a-button type="primary" icon="plus" v-auth:role="'add'" @click="(event) => { ModelVisible=true; }">
                          {{ $t('dataModel.newModel') }}</a-button>
                          <a-button type="default" icon="sync" :loading="messageShowLoad" @click="GetConnectOut">
                            {{ $t('dataModel.refModel') }}</a-button>
                          </a-space>
                          <a-spin class="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
                            <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="OutConnectName">
                              <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                <template #ConnectStatus="slotScope, slotData">
                                  <div>
                                    <template v-if="2==slotData.IsEnable">
                                      <span class="u-margin-left-2px">
                                        {{ $t('NetWork.NodeWork.Disable') }}</span>
                                      </template>
                                      <template v-else>
                                        <span class="u-margin-left-2px">
                                          <template v-if="2==slotScope">
                                            {{ $t('NetWork.NodeWork.ConnFailed') }}</template>
                                            <template v-else>
                                              <template v-if="3==slotScope">
                                                {{ $t('NetWork.NodeWork.ConnSuccess') }}</template>
                                                <template v-else>
                                                  {{ $t('NetWork.NodeWork.ConnIng') }}</template>
                                                </template>
                                              </span>
                                            </template>
                                          </div>
                                        </template>
                                        <template #action="slotScope, slotData">
                                          <div>
                                            <a class="u-cursor-pointer-color-13c2c2" type="link" v-auth:role="'edit'" @click="gotoEditConnect(slotData)">
                                              <AppIcon name="edit">
                                              </AppIcon>
                                              <span class="u-margin-left-2px">
                                                {{ $t('dataModel.modelDetail') }}</span>
                                              </a>
                                              |
                                              <template v-if="1==slotData.IsEnable">
                                                <a class="u-cursor-pointer-color-0af4d1" type="link" v-auth:role="'edit'" @click="OptConnectOut(2,slotData)">
                                                  <AppIcon name="stop">
                                                  </AppIcon>
                                                  <span class="u-margin-left-2px">
                                                    {{ $t('monitor.NotUse') }}</span>
                                                  </a>
                                                </template>
                                                <template v-else>
                                                  <a class="u-cursor-pointer-color-f10742" type="link" v-auth:role="'edit'" @click="OptConnectOut(1,slotData)">
                                                    <AppIcon name="play-circle">
                                                    </AppIcon>
                                                    <span class="u-margin-left-2px">
                                                      {{ $t('monitor.HadUse') }}</span>
                                                    </a>
                                                  </template>
                                                  |
                                                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" v-auth:role="'delete'" @confirm="DelConnectOut(slotData)">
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
                                          </div>
                                        </template>
                                      </a-tab-pane>
                                      <a-tab-pane key="3">
                                        <template #tab><span class="u-font-size-20px" >
                                          {{ $t('FcxWebNode.inConnect') }}</span></template>
                                          <template v-if="3==tabKey">
                                            <div class="u-padding-5px">
                                              <a-space class="operator">
                                                <a-button type="default" icon="sync" :loading="messageShowLoad" @click="GetConnectIn">
                                                  {{ $t('dataModel.refModel') }}</a-button>
                                                </a-space>
                                                <a-spin class="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
                                                  <a-table :pagination="pagination" :columns="Incolumns" :data-source="ConnectIn" rowKey="OutConnectName">
                                                    <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                                      <template #ConnectStatus="slotScope, slotData">
                                                        <div>
                                                          <template v-if="2==slotData.IsEnable">
                                                            <span class="u-margin-left-2px">
                                                              {{ $t('NetWork.NodeWork.Disable') }}</span>
                                                            </template>
                                                            <template v-else>
                                                              <span class="u-margin-left-2px">
                                                                <template v-if="2==slotScope">
                                                                  {{ $t('NetWork.NodeWork.ConnFailed') }}</template>
                                                                  <template v-else>
                                                                    <template v-if="3==slotScope">
                                                                      {{ $t('NetWork.NodeWork.ConnSuccess') }}</template>
                                                                      <template v-else>
                                                                        {{ $t('NetWork.NodeWork.ConnIng') }}</template>
                                                                      </template>
                                                                    </span>
                                                                  </template>
                                                                </div>
                                                              </template>
                                                              <template #action="slotScope, slotData">
                                                                <div>
                                                                  <a class="u-cursor-pointer-color-13c2c2" type="link" v-auth:role="'edit'" @click="gotoEditConnect(slotData)">
                                                                    <AppIcon name="edit">
                                                                    </AppIcon>
                                                                    <span class="u-margin-left-2px">
                                                                      {{ $t('dataModel.modelDetail') }}</span>
                                                                    </a>
                                                                    |
                                                                    <template v-if="1==slotData.IsEnable">
                                                                      <a class="u-cursor-pointer-color-0af4d1" type="link" v-auth:role="'edit'" @click="OptConnectOut(2,slotData)">
                                                                        <AppIcon name="stop">
                                                                        </AppIcon>
                                                                        <span class="u-margin-left-2px">
                                                                          {{ $t('monitor.NotUse') }}</span>
                                                                        </a>
                                                                      </template>
                                                                      <template v-else>
                                                                        <a class="u-cursor-pointer-color-f10742" type="link" v-auth:role="'edit'" @click="OptConnectOut(1,slotData)">
                                                                          <AppIcon name="play-circle">
                                                                          </AppIcon>
                                                                          <span class="u-margin-left-2px">
                                                                            {{ $t('monitor.HadUse') }}</span>
                                                                          </a>
                                                                        </template>
                                                                        |
                                                                        <a-popconfirm :title="$t('dataModel.deleteConfirm')" v-auth:role="'delete'" @confirm="DelConnectOut(slotData)">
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
                                                                </div>
                                                              </template>
                                                            </a-tab-pane>
                                                          </a-tabs>
                                                        </a-spin>
                                                      </a-card>
                                                      <a-modal :title="$t('FcxWebNode.OutConnect')" v-model:open="ModelVisible" @ok="AddConnectOut">
                                                        <a-form ref="__form_ref_form" :model="form.model"  :label-col="{span:7}" :wrapper-col="{span:15}">
                                                          <a-form-item :name="'OutConnectName'" :rules="[{required:true,message:$t('FcxWebNode.OutConnectName'),whitespace:true}]" :label="$t('FcxWebNode.OutConnectName')">
                                                            <a-input v-model:value="form.model['OutConnectName']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'IpAddress'" :rules="[{required:true,message:$t('FcxWebNode.IpAddress'),whitespace:true}]" :label="$t('FcxWebNode.IpAddress')">
                                                            <a-input v-model:value="form.model['IpAddress']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'ConnectPort'" :rules="[{required:true,message:$t('FcxWebNode.ConnectPort'),whitespace:true}]" :label="$t('FcxWebNode.ConnectPort')">
                                                            <a-input v-model:value="form.model['ConnectPort']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'pingHeart'" :rules="[{required:true,message:$t('FcxWebNode.pingHeart'),whitespace:true}]" :label="$t('FcxWebNode.pingHeart')">
                                                            <a-input v-model:value="form.model['pingHeart']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'pingOutTime'" :rules="[{required:true,message:$t('FcxWebNode.pingOutTime'),whitespace:true}]" :label="$t('FcxWebNode.pingOutTime')">
                                                            <a-input v-model:value="form.model['pingOutTime']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'pingOutTimeCount'" :rules="[{required:true,message:$t('FcxWebNode.pingOutTimeCount'),whitespace:true}]" :label="$t('FcxWebNode.pingOutTimeCount')">
                                                            <a-input v-model:value="form.model['pingOutTimeCount']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-form>
                                                      </a-modal>
                                                      <a-modal :title="$t('FcxWebNode.OutConnect')" v-model:open="ModelEditVisible" @ok="EditConnectOut">
                                                        <a-form ref="__form_ref_editform" :model="editform.model"  :label-col="{span:7}" :wrapper-col="{span:15}">
                                                          <a-form-item :name="'OutConnectName'" :rules="[{required:true,message:$t('FcxWebNode.OutConnectName'),whitespace:true}]" :label="$t('FcxWebNode.OutConnectName')">
                                                            <a-input v-model:value="editform.model['OutConnectName']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'IpAddress'" :rules="[{required:true,message:$t('FcxWebNode.IpAddress'),whitespace:true}]" :label="$t('FcxWebNode.IpAddress')">
                                                            <a-input v-model:value="editform.model['IpAddress']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'ConnectPort'" :rules="[{required:true,message:$t('FcxWebNode.ConnectPort'),whitespace:true}]" :label="$t('FcxWebNode.ConnectPort')">
                                                            <a-input v-model:value="editform.model['ConnectPort']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'pingHeart'" :rules="[{required:true,message:$t('FcxWebNode.pingHeart'),whitespace:true}]" :label="$t('FcxWebNode.pingHeart')">
                                                            <a-input v-model:value="editform.model['pingHeart']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'pingOutTime'" :rules="[{required:true,message:$t('FcxWebNode.pingOutTime'),whitespace:true}]" :label="$t('FcxWebNode.pingOutTime')">
                                                            <a-input v-model:value="editform.model['pingOutTime']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'pingOutTimeCount'" :rules="[{required:true,message:$t('FcxWebNode.pingOutTimeCount'),whitespace:true}]" :label="$t('FcxWebNode.pingOutTimeCount')">
                                                            <a-input v-model:value="editform.model['pingOutTimeCount']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-form>
                                                      </a-modal>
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
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import { dayjs } from "@/utils/date";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "FcxWebNode" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue = dayjs;
function resolveValue(fieldValue) {
  return aResult.apply(__state, arguments as DynamicValue);
}
var aResult: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(itemValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.GETNODECONFIG, request.httpMethods.POST, itemValue));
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
        return loopCursor.abrupt("return", request.request(routes.SETNODECONFIG, request.httpMethods.POST, fieldValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue3(entryValue?: DynamicValue) {
  return aResult3.apply(__state, arguments as DynamicValue);
}
var aResult3 = runTask(getTaskRuntime().mark(function resolveValue(optionValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.ADDOUTCONNECT, request.httpMethods.POST, optionValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue4(inputValue?: DynamicValue) {
  return aResult4.apply(__state, arguments as DynamicValue);
}
var aResult4 = runTask(getTaskRuntime().mark(function resolveValue(resultValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.EDITOUTCONNECT, request.httpMethods.POST, resultValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue5(selectedValue?: DynamicValue) {
  return aResult5.apply(__state, arguments as DynamicValue);
}
var aResult5 = runTask(getTaskRuntime().mark(function resolveValue(cellValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.DELOUTCONNECT, request.httpMethods.POST, cellValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue6(rowValue?: DynamicValue) {
  return aResult6.apply(__state, arguments as DynamicValue);
}
var aResult6 = runTask(getTaskRuntime().mark(function resolveValue(payloadValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.OPTOUTCONNECT, request.httpMethods.POST, payloadValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue7(fieldValue) {
  return aResult7.apply(__state, arguments as DynamicValue);
}
var aResult7 = runTask(getTaskRuntime().mark(function resolveValue(fieldValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.GETOUTCONNECT, request.httpMethods.POST, fieldValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue8(fieldValue) {
  return aResult8.apply(__state, arguments as DynamicValue);
}
var aResult8 = runTask(getTaskRuntime().mark(function resolveValue(fieldValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.GETINCONNECT, request.httpMethods.POST, fieldValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_GeneralFrom = __ref(null);
const __form_ref_form = __ref(null);
const __form_ref_editform = __ref(null);
const GeneralFrom = __createLegacyForm({ formRef: __form_ref_GeneralFrom }) as unknown as Record<string, DynamicValue>;
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const editform = __createLegacyForm({ formRef: __form_ref_editform }) as unknown as Record<string, DynamicValue>;
const labelCol = __ref(undefined);
const tabKey = __ref(undefined);
const ModelVisible = __ref(undefined);
const pagination = __ref(undefined);
const ConnectIn = __ref(undefined);
const dataSource = __ref(undefined);
const EditUUid = __ref(undefined);
const ModelEditVisible = __ref(undefined);
const columns = __ref(undefined);
const Incolumns = __ref(undefined);
const messageShowLoad = __ref(undefined);
const wrapperCol = __ref(undefined);
function GetNodeConfig() {
  var componentInstance = __state;
  __state.messageShowLoad = true;
  __message.destroy();
  resolveValue().then(function (response?: DynamicValue) {
    if (response.data.code == 0) {
      var dataValue = response.data.data;
      componentInstance.GeneralFrom.setFieldsValue({
        FcxWebNodeName: dataValue.NodeName,
        FcxWebNodePort: dataValue.NodePort.toString(),
        pingHeart: dataValue.NodePing.toString(),
        pingOutTime: dataValue.PingOutTime.toString(),
        pingOutTimeCount: dataValue.PingOutTimeCount.toString()
      });
    } else __message.success(componentInstance.$t("FcxWebNode.Success"), 3);
    componentInstance.messageShowLoad = false;
  }).catch(function (fieldValue) {
    componentInstance.messageShowLoad = false;
    __message.error(componentInstance.$t("FcxWebNode.Failed"), 3);
  });
}
function SetNodeConfig() {
  var componentInstance = __state,
    componentInstance2 = __state;
  __state.GeneralFrom.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var nodeNameRecord: Record<string, DynamicValue> = {
        NodeName: componentInstance.GeneralFrom.getFieldValue("FcxWebNodeName"),
        NodePort: parseInt(componentInstance.GeneralFrom.getFieldValue("FcxWebNodePort")),
        NodePing: parseInt(componentInstance.GeneralFrom.getFieldValue("pingHeart")),
        PingOutTime: parseInt(componentInstance.GeneralFrom.getFieldValue("pingOutTime")),
        PingOutTimeCount: parseInt(componentInstance.GeneralFrom.getFieldValue("pingOutTimeCount"))
      };
      componentInstance.messageShowLoad = true;
      __message.destroy();
      resolveValue2(nodeNameRecord).then(function (response) {
        response.data.code == 0 ? __message.success(componentInstance2.$t("FcxWebNode.Success"), 3) : __message.error(componentInstance2.$t("FcxWebNode.Failed"), 3);
        componentInstance2.messageShowLoad = false;
      }).catch(function (fieldValue) {
        componentInstance2.messageShowLoad = false;
        __message.error(componentInstance2.$t("FcxWebNode.Failed"), 3);
      });
    }
  });
}
function GetConnectOut() {
  var componentInstance = __state;
  componentInstance.dataSource = [];
  resolveValue7().then(function (response) {
    if (response.data.code == 0) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        response.data.list[numericValue].CreatedAt = computedValue(response.data.list[numericValue].CreatedAt).format("YYYY-MM-DD HH:mm:ss");
        response.data.list[numericValue].UpdatedAt = computedValue(response.data.list[numericValue].UpdatedAt).format("YYYY-MM-DD HH:mm:ss");
      }
      componentInstance.dataSource = response.data.list;
    }
    componentInstance.messageShowLoad = false;
  }).catch(function (fieldValue) {
    componentInstance.messageShowLoad = false;
    __message.error(componentInstance.$t("loginPage.serverError"), 3);
  });
}
function gotoEditConnect(recordItem) {
  __state.ModelEditVisible = true;
  var componentInstance = __state;
  __state.EditUUid = recordItem.uuid;
  setTimeout(function () {
    componentInstance.editform.setFieldsValue({
      OutConnectName: recordItem.OutConnectName,
      IpAddress: recordItem.IpAddress,
      ConnectPort: recordItem.ConnectPort.toString(),
      pingOutTime: recordItem.PingOutTime.toString(),
      pingHeart: recordItem.pingHeart.toString(),
      pingOutTimeCount: recordItem.PingOutTimeCount.toString()
    });
  }, 500);
}
function DelConnectOut(recordData) {
  var componentInstance = __state;
  resolveValue5({
    Uuid: recordData.uuid
  }).then(function (response) {
    response.data.code == 0 && componentInstance.GetConnectOut();
    componentInstance.messageShowLoad = false;
  }).catch(function (fieldValue) {
    componentInstance.messageShowLoad = false;
    __message.error(componentInstance.$t("loginPage.serverError"), 3);
  });
}
function EditConnectOut() {
  var componentInstance = __state,
    componentInstance2 = __state;
  __state.editform.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var outConnectNameRecord: Record<string, DynamicValue> = {
          OutConnectName: componentInstance.editform.getFieldValue("OutConnectName").toString(),
          IpAddress: componentInstance.editform.getFieldValue("IpAddress").toString(),
          ConnectPort: parseInt(componentInstance.editform.getFieldValue("ConnectPort")),
          PingOutTime: parseInt(componentInstance.editform.getFieldValue("pingOutTime")),
          pingHeart: parseInt(componentInstance.editform.getFieldValue("pingHeart")),
          PingOutTimeCount: parseInt(componentInstance.editform.getFieldValue("pingOutTimeCount"))
        },
        uuidRecord: Record<string, DynamicValue> = {
          Uuid: componentInstance.EditUUid,
          editData: outConnectNameRecord
        };
      componentInstance.messageShowLoad = true;
      resolveValue4(uuidRecord).then(function (response) {
        response.data.code == 2002 ? (componentInstance2.ModelVisible = false, componentInstance2.GetConnectOut(), componentInstance2.ModelEditVisible = false) : __message.error(componentInstance2.$t("FcxWebNode.Failed"), 3);
        componentInstance2.messageShowLoad = false;
      }).catch(function (fieldValue) {
        componentInstance2.messageShowLoad = false;
        __message.error(componentInstance2.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function AddConnectOut() {
  var componentInstance = __state,
    componentInstance2 = __state;
  __state.form.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var outConnectNameRecord = {
        OutConnectName: componentInstance.form.getFieldValue("OutConnectName").toString(),
        IpAddress: componentInstance.form.getFieldValue("IpAddress").toString(),
        ConnectPort: parseInt(componentInstance.form.getFieldValue("ConnectPort")),
        PingOutTime: parseInt(componentInstance.form.getFieldValue("pingOutTime")),
        pingHeart: parseInt(componentInstance.form.getFieldValue("pingHeart")),
        PingOutTimeCount: parseInt(componentInstance.form.getFieldValue("pingOutTimeCount"))
      };
      componentInstance.messageShowLoad = true;
      resolveValue3(outConnectNameRecord).then(function (response) {
        response.data.code == 2002 ? (componentInstance2.ModelVisible = false, componentInstance2.GetConnectOut()) : __message.error(componentInstance2.$t("FcxWebNode.Failed"), 3);
        componentInstance2.messageShowLoad = false;
      }).catch(function (fieldValue) {
        componentInstance2.messageShowLoad = false;
        __message.error(componentInstance2.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function OptConnectOut(fieldValue, recordItem) {
  var componentInstance = __state,
    uuidRecord = {
      Uuid: recordItem.uuid,
      Status: fieldValue,
      Name: recordItem.OutConnectName
    };
  __state.messageShowLoad = true;
  resolveValue6(uuidRecord).then(function (response) {
    response.data.code == 2002 ? (componentInstance.ModelVisible = false, componentInstance.GetConnectOut(), componentInstance.ModelEditVisible = false) : __message.error(componentInstance.$t("FcxWebNode.Failed"), 3);
    componentInstance.messageShowLoad = false;
  }).catch(function (fieldValue) {
    componentInstance.messageShowLoad = false;
    __message.error(componentInstance.$t("loginPage.serverError"), 3);
  });
}
function callback(fieldValue) {
  __state.tabKey = fieldValue;
  fieldValue == 1 ? __state.GetNodeConfig() : fieldValue == 2 ? __state.GetConnectOut() : fieldValue == 3 && __state.GetConnectIn();
}
function GetConnectIn() {
  var componentInstance = __state;
  __state.messageShowLoad = true;
  __message.destroy();
  __state.ConnectIn = [];
  resolveValue8().then(function (response) {
    response.data.code == 0 ? componentInstance.ConnectIn = response.data.list : __message.success(componentInstance.$t("FcxWebNode.Success"), 3);
    componentInstance.messageShowLoad = false;
  }).catch(function (fieldValue) {
    componentInstance.messageShowLoad = false;
    __message.error(componentInstance.$t("FcxWebNode.Failed"), 3);
  });
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get labelCol() {return labelCol.value;},
  set labelCol(v: DynamicValue) {labelCol.value = v;},
  get tabKey() {return tabKey.value;},
  set tabKey(v: DynamicValue) {tabKey.value = v;},
  get ModelVisible() {return ModelVisible.value;},
  set ModelVisible(v: DynamicValue) {ModelVisible.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get ConnectIn() {return ConnectIn.value;},
  set ConnectIn(v: DynamicValue) {ConnectIn.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get EditUUid() {return EditUUid.value;},
  set EditUUid(v: DynamicValue) {EditUUid.value = v;},
  get ModelEditVisible() {return ModelEditVisible.value;},
  set ModelEditVisible(v: DynamicValue) {ModelEditVisible.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get Incolumns() {return Incolumns.value;},
  set Incolumns(v: DynamicValue) {Incolumns.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get wrapperCol() {return wrapperCol.value;},
  set wrapperCol(v: DynamicValue) {wrapperCol.value = v;},
  get GeneralFrom() {return GeneralFrom;},
  get form() {return form;},
  get editform() {return editform;},
  GetNodeConfig: GetNodeConfig,
  SetNodeConfig: SetNodeConfig,
  GetConnectOut: GetConnectOut,
  gotoEditConnect: gotoEditConnect,
  DelConnectOut: DelConnectOut,
  EditConnectOut: EditConnectOut,
  AddConnectOut: AddConnectOut,
  OptConnectOut: OptConnectOut,
  callback: callback,
  GetConnectIn: GetConnectIn
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
labelCol.value = {
  span: 2
};
tabKey.value = "1";
ModelVisible.value = false;
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
ConnectIn.value = [];
dataSource.value = [];
EditUUid.value = "";
ModelEditVisible.value = false;
columns.value = [{
  width: "15%",
  slotName: "FcxWebNode.OutConnectName",
  scopedSlots: {
    customRender: "OutConnectName",
    title: "FcxWebNode.OutConnectName"
  },
  dataIndex: "OutConnectName"
}, {
  width: "10%",
  slotName: "FcxWebNode.IpAddress",
  scopedSlots: {
    customRender: "IpAddress",
    title: "FcxWebNode.IpAddress"
  },
  dataIndex: "IpAddress"
}, {
  slotName: "FcxWebNode.ConnectPort",
  width: "10%",
  scopedSlots: {
    customRender: "ConnectPort",
    title: "FcxWebNode.ConnectPort"
  },
  dataIndex: "ConnectPort"
}, {
  slotName: "FcxWebNode.ConnectStatus",
  width: "10%",
  scopedSlots: {
    customRender: "ConnectStatus",
    title: "FcxWebNode.ConnectStatus"
  },
  dataIndex: "ConnectStatus"
}, {
  slotName: "FcxWebNode.CreateTime",
  width: "15%",
  scopedSlots: {
    customRender: "UpdatedAt",
    title: "FcxWebNode.CreateTime"
  },
  dataIndex: "UpdatedAt"
}, {
  slotName: "dataModel.modelTableOpt",
  width: "15%",
  scopedSlots: {
    customRender: "action",
    title: "dataModel.modelTableOpt"
  }
}];
Incolumns.value = [{
  width: "15%",
  slotName: "FcxWebNode.OutConnectName",
  scopedSlots: {
    customRender: "OutConnectName",
    title: "FcxWebNode.OutConnectName"
  },
  dataIndex: "NodeName"
}, {
  width: "10%",
  slotName: "FcxWebNode.IpAddress",
  scopedSlots: {
    customRender: "IpAddress",
    title: "FcxWebNode.IpAddress"
  },
  dataIndex: "NodeIpAddress"
}];
messageShowLoad.value = false;
wrapperCol.value = {
  span: 7
};
(form as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "ConnectPort": '8066', "pingHeart": '1000', "pingOutTime": '3000', "pingOutTimeCount": '3' });
(editform as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "ConnectPort": '8066', "pingHeart": '1000', "pingOutTime": '3000', "pingOutTimeCount": '3' });
(() => {
  __state.tabKey == 1 ? __state.GetNodeConfig() : __state.tabKey == 2 && __state.GetConnectOut();
})();
defineExpose(__state);</script>
<style src="@/styles/views/protocol/FcxWebNetwork.css"></style>
