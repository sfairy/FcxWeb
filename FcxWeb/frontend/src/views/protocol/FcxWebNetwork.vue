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
                          <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
                            <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="OutConnectName">
                              <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;ConnectStatus&quot;) || column.key === &quot;ConnectStatus&quot; || column.dataIndex === &quot;ConnectStatus&quot; || column.slotName === &quot;ConnectStatus&quot;">
                                  <div>
                                    <template v-if="2==record.IsEnable">
                                      <span class="u-margin-left-2px">
                                        {{ $t('NetWork.NodeWork.Disable') }}</span>
                                      </template>
                                      <template v-else>
                                        <span class="u-margin-left-2px">
                                          <template v-if="2==text">
                                            {{ $t('NetWork.NodeWork.ConnFailed') }}</template>
                                            <template v-else>
                                              <template v-if="3==text">
                                                {{ $t('NetWork.NodeWork.ConnSuccess') }}</template>
                                                <template v-else>
                                                  {{ $t('NetWork.NodeWork.ConnIng') }}</template>
                                                </template>
                                              </span>
                                            </template>
                                          </div>
                                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                                          <div>
                                            <a class="u-cursor-pointer-color-13c2c2" type="link" v-auth:role="'edit'" @click="gotoEditConnect(record)">
                                              <AppIcon name="edit">
                                              </AppIcon>
                                              <span class="u-margin-left-2px">
                                                {{ $t('dataModel.modelDetail') }}</span>
                                              </a>
                                              |
                                              <template v-if="1==record.IsEnable">
                                                <a class="u-cursor-pointer-color-0af4d1" type="link" v-auth:role="'edit'" @click="OptConnectOut(2,record)">
                                                  <AppIcon name="stop">
                                                  </AppIcon>
                                                  <span class="u-margin-left-2px">
                                                    {{ $t('monitor.NotUse') }}</span>
                                                  </a>
                                                </template>
                                                <template v-else>
                                                  <a class="u-cursor-pointer-color-f10742" type="link" v-auth:role="'edit'" @click="OptConnectOut(1,record)">
                                                    <AppIcon name="play-circle">
                                                    </AppIcon>
                                                    <span class="u-margin-left-2px">
                                                      {{ $t('monitor.HadUse') }}</span>
                                                    </a>
                                                  </template>
                                                  |
                                                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="DelConnectOut(record)">
                                                    <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                                    </AppIcon></template>
                                                    <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                                                    </AppIcon>
                                                    <a class="u-color-eb2f96" v-auth:role="'delete'">
                                                      {{ $t('dataModel.delete') }}</a>
                                                    </a-popconfirm>
                                                  </div>
                                                          </template>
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
                                                <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
                                                  <a-table :pagination="pagination" :columns="Incolumns" :data-source="ConnectIn" rowKey="OutConnectName">
                                                    <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                                      <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;ConnectStatus&quot;) || column.key === &quot;ConnectStatus&quot; || column.dataIndex === &quot;ConnectStatus&quot; || column.slotName === &quot;ConnectStatus&quot;">
                                                        <div>
                                                          <template v-if="2==record.IsEnable">
                                                            <span class="u-margin-left-2px">
                                                              {{ $t('NetWork.NodeWork.Disable') }}</span>
                                                            </template>
                                                            <template v-else>
                                                              <span class="u-margin-left-2px">
                                                                <template v-if="2==text">
                                                                  {{ $t('NetWork.NodeWork.ConnFailed') }}</template>
                                                                  <template v-else>
                                                                    <template v-if="3==text">
                                                                      {{ $t('NetWork.NodeWork.ConnSuccess') }}</template>
                                                                      <template v-else>
                                                                        {{ $t('NetWork.NodeWork.ConnIng') }}</template>
                                                                      </template>
                                                                    </span>
                                                                  </template>
                                                                </div>
                                                                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                                                                <div>
                                                                  <a class="u-cursor-pointer-color-13c2c2" type="link" v-auth:role="'edit'" @click="gotoEditConnect(record)">
                                                                    <AppIcon name="edit">
                                                                    </AppIcon>
                                                                    <span class="u-margin-left-2px">
                                                                      {{ $t('dataModel.modelDetail') }}</span>
                                                                    </a>
                                                                    |
                                                                    <template v-if="1==record.IsEnable">
                                                                      <a class="u-cursor-pointer-color-0af4d1" type="link" v-auth:role="'edit'" @click="OptConnectOut(2,record)">
                                                                        <AppIcon name="stop">
                                                                        </AppIcon>
                                                                        <span class="u-margin-left-2px">
                                                                          {{ $t('monitor.NotUse') }}</span>
                                                                        </a>
                                                                      </template>
                                                                      <template v-else>
                                                                        <a class="u-cursor-pointer-color-f10742" type="link" v-auth:role="'edit'" @click="OptConnectOut(1,record)">
                                                                          <AppIcon name="play-circle">
                                                                          </AppIcon>
                                                                          <span class="u-margin-left-2px">
                                                                            {{ $t('monitor.HadUse') }}</span>
                                                                          </a>
                                                                        </template>
                                                                        |
                                                                        <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="DelConnectOut(record)">
                                                                          <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                                                          </AppIcon></template>
                                                                          <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                                                                          </AppIcon>
                                                                          <a class="u-color-eb2f96" v-auth:role="'delete'">
                                                                            {{ $t('dataModel.delete') }}</a>
                                                                          </a-popconfirm>
                                                                        </div>
                                                                                </template>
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import { dayjs } from "@/utils/date";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "FcxWebNode" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue = dayjs;
function resolveValue(fieldValue) {
  return aResult.apply(state, arguments as DynamicValue);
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
  return aResult2.apply(state, arguments as DynamicValue);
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
  return aResult3.apply(state, arguments as DynamicValue);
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
  return aResult4.apply(state, arguments as DynamicValue);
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
  return aResult5.apply(state, arguments as DynamicValue);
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
  return aResult6.apply(state, arguments as DynamicValue);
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
  return aResult7.apply(state, arguments as DynamicValue);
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
  return aResult8.apply(state, arguments as DynamicValue);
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
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_GeneralFrom = ref(null);
const __form_ref_form = ref(null);
const __form_ref_editform = ref(null);
const GeneralFrom = createLegacyForm({ formRef: __form_ref_GeneralFrom }) as unknown as Record<string, DynamicValue>;
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const editform = createLegacyForm({ formRef: __form_ref_editform }) as unknown as Record<string, DynamicValue>;
const labelCol = ref(undefined);
const tabKey = ref(undefined);
const ModelVisible = ref(undefined);
const pagination = ref(undefined);
const ConnectIn = ref(undefined);
const dataSource = ref(undefined);
const EditUUid = ref(undefined);
const ModelEditVisible = ref(undefined);
const columns = ref(undefined);
const Incolumns = ref(undefined);
const messageShowLoad = ref(undefined);
const wrapperCol = ref(undefined);
function GetNodeConfig() {
  state.messageShowLoad = true;
  message.destroy();
  resolveValue().then(function (response?: DynamicValue) {
    if (isSuccessCode(response.data.code)) {
      var dataValue = response.data.data || {};
      state.GeneralFrom.setFieldsValue({
        FcxWebNodeName: dataValue.NodeName || "",
        FcxWebNodePort: String(dataValue.NodePort ?? ""),
        pingHeart: String(dataValue.NodePing ?? ""),
        pingOutTime: String(dataValue.PingOutTime ?? ""),
        pingOutTimeCount: String(dataValue.PingOutTimeCount ?? "")
      });
    } else message.error(state.$t("FcxWebNode.Failed"), 3);
    state.messageShowLoad = false;
  }).catch(function (fieldValue) {
    state.messageShowLoad = false;
    message.error(state.$t("FcxWebNode.Failed"), 3);
  });
}
function SetNodeConfig() {
  state.GeneralFrom.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var nodeNameRecord: Record<string, DynamicValue> = {
        NodeName: state.GeneralFrom.getFieldValue("FcxWebNodeName"),
        NodePort: parseInt(state.GeneralFrom.getFieldValue("FcxWebNodePort")),
        NodePing: parseInt(state.GeneralFrom.getFieldValue("pingHeart")),
        PingOutTime: parseInt(state.GeneralFrom.getFieldValue("pingOutTime")),
        PingOutTimeCount: parseInt(state.GeneralFrom.getFieldValue("pingOutTimeCount"))
      };
      state.messageShowLoad = true;
      message.destroy();
      resolveValue2(nodeNameRecord).then(function (response) {
        isSuccessCode(response.data.code) ? message.success(state.$t("FcxWebNode.Success"), 3) : message.error(state.$t("FcxWebNode.Failed"), 3);
        state.messageShowLoad = false;
      }).catch(function (fieldValue) {
        state.messageShowLoad = false;
        message.error(state.$t("FcxWebNode.Failed"), 3);
      });
    }
  });
}
function GetConnectOut() {
  state.dataSource = [];
  resolveValue7().then(function (response) {
    if (isSuccessCode(response.data.code)) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        response.data.list[numericValue].CreatedAt = computedValue(response.data.list[numericValue].CreatedAt).format("YYYY-MM-DD HH:mm:ss");
        response.data.list[numericValue].UpdatedAt = computedValue(response.data.list[numericValue].UpdatedAt).format("YYYY-MM-DD HH:mm:ss");
      }
      state.dataSource = response.data.list;
    }
    state.messageShowLoad = false;
  }).catch(function (fieldValue) {
    state.messageShowLoad = false;
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function gotoEditConnect(recordItem) {
  state.ModelEditVisible = true;
  state.EditUUid = recordItem.uuid;
  setTimeout(function () {
    state.editform.setFieldsValue({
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
  resolveValue5({
    Uuid: recordData.uuid
  }).then(function (response) {
    isSuccessCode(response.data.code) && state.GetConnectOut();
    state.messageShowLoad = false;
  }).catch(function (fieldValue) {
    state.messageShowLoad = false;
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function EditConnectOut() {
  state.editform.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var outConnectNameRecord: Record<string, DynamicValue> = {
          OutConnectName: state.editform.getFieldValue("OutConnectName").toString(),
          IpAddress: state.editform.getFieldValue("IpAddress").toString(),
          ConnectPort: parseInt(state.editform.getFieldValue("ConnectPort")),
          PingOutTime: parseInt(state.editform.getFieldValue("pingOutTime")),
          pingHeart: parseInt(state.editform.getFieldValue("pingHeart")),
          PingOutTimeCount: parseInt(state.editform.getFieldValue("pingOutTimeCount"))
        },
        uuidRecord: Record<string, DynamicValue> = {
          Uuid: state.EditUUid,
          editData: outConnectNameRecord
        };
      state.messageShowLoad = true;
      resolveValue4(uuidRecord).then(function (response) {
        response.data.code == 2002 ? (state.ModelVisible = false, state.GetConnectOut(), state.ModelEditVisible = false) : message.error(state.$t("FcxWebNode.Failed"), 3);
        state.messageShowLoad = false;
      }).catch(function (fieldValue) {
        state.messageShowLoad = false;
        message.error(state.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function AddConnectOut() {
  state.form.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var outConnectNameRecord = {
        OutConnectName: state.form.getFieldValue("OutConnectName").toString(),
        IpAddress: state.form.getFieldValue("IpAddress").toString(),
        ConnectPort: parseInt(state.form.getFieldValue("ConnectPort")),
        PingOutTime: parseInt(state.form.getFieldValue("pingOutTime")),
        pingHeart: parseInt(state.form.getFieldValue("pingHeart")),
        PingOutTimeCount: parseInt(state.form.getFieldValue("pingOutTimeCount"))
      };
      state.messageShowLoad = true;
      resolveValue3(outConnectNameRecord).then(function (response) {
        response.data.code == 2002 ? (state.ModelVisible = false, state.GetConnectOut()) : message.error(state.$t("FcxWebNode.Failed"), 3);
        state.messageShowLoad = false;
      }).catch(function (fieldValue) {
        state.messageShowLoad = false;
        message.error(state.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function OptConnectOut(fieldValue, recordItem) {
    var uuidRecord = {
      Uuid: recordItem.uuid,
      Status: fieldValue,
      Name: recordItem.OutConnectName
    };
  state.messageShowLoad = true;
  resolveValue6(uuidRecord).then(function (response) {
    response.data.code == 2002 ? (state.ModelVisible = false, state.GetConnectOut(), state.ModelEditVisible = false) : message.error(state.$t("FcxWebNode.Failed"), 3);
    state.messageShowLoad = false;
  }).catch(function (fieldValue) {
    state.messageShowLoad = false;
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function callback(fieldValue) {
  state.tabKey = fieldValue;
  fieldValue == 1 ? state.GetNodeConfig() : fieldValue == 2 ? state.GetConnectOut() : fieldValue == 3 && state.GetConnectIn();
}
function GetConnectIn() {
  state.messageShowLoad = true;
  message.destroy();
  state.ConnectIn = [];
  resolveValue8().then(function (response) {
    isSuccessCode(response.data.code) ? state.ConnectIn = response.data.list : message.success(state.$t("FcxWebNode.Success"), 3);
    state.messageShowLoad = false;
  }).catch(function (fieldValue) {
    state.messageShowLoad = false;
    message.error(state.$t("FcxWebNode.Failed"), 3);
  });
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
  state.tabKey == 1 ? state.GetNodeConfig() : state.tabKey == 2 && state.GetConnectOut();
})();
defineExpose(state);</script>
<style src="@/styles/views/protocol/FcxWebNetwork.css"></style>
