<template>

<div>
  <a-card>
    <a-spin :spinning="messageShowLoad">
      <a-tabs default-active-key="1" @change="callback">
        <a-tab-pane key="1">
          <template #tab><span style="font-size: 20px" >
            {{ $t('ISMNode.General') }}</span></template>
            <template v-if="1==tabKey">
              <a-form ref="__form_ref_GeneralFrom" :model="GeneralFrom.model" style="margin: 0"  layout="vertical">
                <a-form-item :name="'ISMNodeName'" :rules="[{required:true,message:$t('ISMNode.NodeName'),whitespace:true}]" :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('ISMNode.NodeName')">
                  <a-input v-model:value="GeneralFrom.model['ISMNodeName']" autocomplete="autocomplete" >
                  </a-input>
                </a-form-item>
                <a-form-item :name="'ISMNodePort'" :rules="[{required:true,message:$t('ISMNode.NodePort'),whitespace:true}]" :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('ISMNode.NodePort')">
                  <a-input v-model:value="GeneralFrom.model['ISMNodePort']" autocomplete="autocomplete" >
                  </a-input>
                </a-form-item>
                <a-divider orientation="left">
                  {{ $t('ISMNode.NodeInConfig') }}</a-divider>
                  <a-form-item :name="'pingHeart'" :rules="[{required:true,message:$t('ISMNode.pingHeart'),whitespace:true}]" :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('ISMNode.pingHeart')">
                    <a-input v-model:value="GeneralFrom.model['pingHeart']" autocomplete="autocomplete" >
                    </a-input>
                  </a-form-item>
                  <a-form-item :name="'pingOutTime'" :rules="[{required:true,message:$t('ISMNode.pingOutTime'),whitespace:true}]" :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('ISMNode.pingOutTime')">
                    <a-input v-model:value="GeneralFrom.model['pingOutTime']" autocomplete="autocomplete" >
                    </a-input>
                  </a-form-item>
                  <a-form-item :name="'pingOutTimeCount'" :rules="[{required:true,message:$t('ISMNode.pingOutTimeCount'),whitespace:true}]" :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('ISMNode.pingOutTimeCount')">
                    <a-input v-model:value="GeneralFrom.model['pingOutTimeCount']" autocomplete="autocomplete" >
                    </a-input>
                  </a-form-item>
                  <a-form-item style="margin-left: 100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                    <a-button type="primary" v-auth:role="'edit'" @click="SetNodeConfig">
                      {{ $t('AlarmTips.Save') }}</a-button>
                    </a-form-item>
                  </a-form>
                </template>
              </a-tab-pane>
              <a-tab-pane force-render="" key="2">
                <template #tab><span style="font-size: 20px" >
                  {{ $t('ISMNode.OutConnect') }}</span></template>
                  <template v-if="2==tabKey">
                    <div style="padding: 5px">
                      <a-space class="operator">
                        <a-button type="primary" icon="plus" v-auth:role="'add'" @click="(event) => { ModelVisible=true; }">
                          {{ $t('dataModel.newModel') }}</a-button>
                          <a-button type="default" icon="sync" :loading="messageShowLoad" @click="GetConnectOut">
                            {{ $t('dataModel.refModel') }}</a-button>
                          </a-space>
                          <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                            <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="OutConnectName">
                              <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                <template #ConnectStatus="slotScope, slotData">
                                  <div>
                                    <template v-if="2==slotData.IsEnable">
                                      <span style="margin-left: 2px">
                                        {{ $t('NetWork.NodeWork.Disable') }}</span>
                                      </template>
                                      <template v-else>
                                        <span style="margin-left: 2px">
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
                                            <a style="cursor: pointer; color: #13C2C2" type="link" v-auth:role="'edit'" @click="gotoEditConnect(slotData)">
                                              <AppIcon name="edit">
                                              </AppIcon>
                                              <span style="margin-left: 2px">
                                                {{ $t('dataModel.modelDetail') }}</span>
                                              </a>
                                              |
                                              <template v-if="1==slotData.IsEnable">
                                                <a style="cursor: pointer; color: #0af4d1" type="link" v-auth:role="'edit'" @click="OptConnectOut(2,slotData)">
                                                  <AppIcon name="stop">
                                                  </AppIcon>
                                                  <span style="margin-left: 2px">
                                                    {{ $t('monitor.NotUse') }}</span>
                                                  </a>
                                                </template>
                                                <template v-else>
                                                  <a style="cursor: pointer; color: #f10742" type="link" v-auth:role="'edit'" @click="OptConnectOut(1,slotData)">
                                                    <AppIcon name="play-circle">
                                                    </AppIcon>
                                                    <span style="margin-left: 2px">
                                                      {{ $t('monitor.HadUse') }}</span>
                                                    </a>
                                                  </template>
                                                  |
                                                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" v-auth:role="'delete'" @confirm="DelConnectOut(slotData)">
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
                                          </div>
                                        </template>
                                      </a-tab-pane>
                                      <a-tab-pane key="3">
                                        <template #tab><span style="font-size: 20px" >
                                          {{ $t('ISMNode.inConnect') }}</span></template>
                                          <template v-if="3==tabKey">
                                            <div style="padding: 5px">
                                              <a-space class="operator">
                                                <a-button type="default" icon="sync" :loading="messageShowLoad" @click="GetConnectIn">
                                                  {{ $t('dataModel.refModel') }}</a-button>
                                                </a-space>
                                                <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                                                  <a-table :pagination="pagination" :columns="Incolumns" :data-source="ConnectIn" rowKey="OutConnectName">
                                                    <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                                      <template #ConnectStatus="slotScope, slotData">
                                                        <div>
                                                          <template v-if="2==slotData.IsEnable">
                                                            <span style="margin-left: 2px">
                                                              {{ $t('NetWork.NodeWork.Disable') }}</span>
                                                            </template>
                                                            <template v-else>
                                                              <span style="margin-left: 2px">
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
                                                                  <a style="cursor: pointer; color: #13C2C2" type="link" v-auth:role="'edit'" @click="gotoEditConnect(slotData)">
                                                                    <AppIcon name="edit">
                                                                    </AppIcon>
                                                                    <span style="margin-left: 2px">
                                                                      {{ $t('dataModel.modelDetail') }}</span>
                                                                    </a>
                                                                    |
                                                                    <template v-if="1==slotData.IsEnable">
                                                                      <a style="cursor: pointer; color: #0af4d1" type="link" v-auth:role="'edit'" @click="OptConnectOut(2,slotData)">
                                                                        <AppIcon name="stop">
                                                                        </AppIcon>
                                                                        <span style="margin-left: 2px">
                                                                          {{ $t('monitor.NotUse') }}</span>
                                                                        </a>
                                                                      </template>
                                                                      <template v-else>
                                                                        <a style="cursor: pointer; color: #f10742" type="link" v-auth:role="'edit'" @click="OptConnectOut(1,slotData)">
                                                                          <AppIcon name="play-circle">
                                                                          </AppIcon>
                                                                          <span style="margin-left: 2px">
                                                                            {{ $t('monitor.HadUse') }}</span>
                                                                          </a>
                                                                        </template>
                                                                        |
                                                                        <a-popconfirm :title="$t('dataModel.deleteConfirm')" v-auth:role="'delete'" @confirm="DelConnectOut(slotData)">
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
                                                                </div>
                                                              </template>
                                                            </a-tab-pane>
                                                          </a-tabs>
                                                        </a-spin>
                                                      </a-card>
                                                      <a-modal :title="$t('ISMNode.OutConnect')" v-model:open="ModelVisible" @ok="AddConnectOut">
                                                        <a-form ref="__form_ref_form" :model="form.model"  :label-col="{span:7}" :wrapper-col="{span:15}">
                                                          <a-form-item :name="'OutConnectName'" :rules="[{required:true,message:$t('ISMNode.OutConnectName'),whitespace:true}]" :label="$t('ISMNode.OutConnectName')">
                                                            <a-input v-model:value="form.model['OutConnectName']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'IpAddress'" :rules="[{required:true,message:$t('ISMNode.IpAddress'),whitespace:true}]" :label="$t('ISMNode.IpAddress')">
                                                            <a-input v-model:value="form.model['IpAddress']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'ConnectPort'" :rules="[{required:true,message:$t('ISMNode.ConnectPort'),whitespace:true}]" :label="$t('ISMNode.ConnectPort')">
                                                            <a-input v-model:value="form.model['ConnectPort']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'pingHeart'" :rules="[{required:true,message:$t('ISMNode.pingHeart'),whitespace:true}]" :label="$t('ISMNode.pingHeart')">
                                                            <a-input v-model:value="form.model['pingHeart']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'pingOutTime'" :rules="[{required:true,message:$t('ISMNode.pingOutTime'),whitespace:true}]" :label="$t('ISMNode.pingOutTime')">
                                                            <a-input v-model:value="form.model['pingOutTime']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'pingOutTimeCount'" :rules="[{required:true,message:$t('ISMNode.pingOutTimeCount'),whitespace:true}]" :label="$t('ISMNode.pingOutTimeCount')">
                                                            <a-input v-model:value="form.model['pingOutTimeCount']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-form>
                                                      </a-modal>
                                                      <a-modal :title="$t('ISMNode.OutConnect')" v-model:open="ModelEditVisible" @ok="EditConnectOut">
                                                        <a-form ref="__form_ref_editform" :model="editform.model"  :label-col="{span:7}" :wrapper-col="{span:15}">
                                                          <a-form-item :name="'OutConnectName'" :rules="[{required:true,message:$t('ISMNode.OutConnectName'),whitespace:true}]" :label="$t('ISMNode.OutConnectName')">
                                                            <a-input v-model:value="editform.model['OutConnectName']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'IpAddress'" :rules="[{required:true,message:$t('ISMNode.IpAddress'),whitespace:true}]" :label="$t('ISMNode.IpAddress')">
                                                            <a-input v-model:value="editform.model['IpAddress']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'ConnectPort'" :rules="[{required:true,message:$t('ISMNode.ConnectPort'),whitespace:true}]" :label="$t('ISMNode.ConnectPort')">
                                                            <a-input v-model:value="editform.model['ConnectPort']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'pingHeart'" :rules="[{required:true,message:$t('ISMNode.pingHeart'),whitespace:true}]" :label="$t('ISMNode.pingHeart')">
                                                            <a-input v-model:value="editform.model['pingHeart']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'pingOutTime'" :rules="[{required:true,message:$t('ISMNode.pingOutTime'),whitespace:true}]" :label="$t('ISMNode.pingOutTime')">
                                                            <a-input v-model:value="editform.model['pingOutTime']" autocomplete="autocomplete" >
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :name="'pingOutTimeCount'" :rules="[{required:true,message:$t('ISMNode.pingOutTimeCount'),whitespace:true}]" :label="$t('ISMNode.pingOutTimeCount')">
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
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import moment from "moment";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "ISMNode" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = moment;
function resolveValue(fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult.apply(sfcVm, arguments as DynamicValue);
}
var aResult: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueNonary(itemValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.GETNODECONFIG, request.httpMethods.POST, itemValue));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValueNonary);
}));
function resolveValueSecondary(currentValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSecondary.apply(sfcVm, arguments as DynamicValue);
}
var aResultSecondary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueDenary(fieldValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
    for (;;) switch (iteratorState.prev = iteratorState.next) {
      case 0:
        return iteratorState.abrupt("return", request.request(routes.SETNODECONFIG, request.httpMethods.POST, fieldValue));
      case 1:
      case "end":
        return iteratorState.stop();
    }
  }, resolveValueDenary);
}));
function resolveValueTertiary(entryValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultTertiary.apply(sfcVm, arguments as DynamicValue);
}
var aResultTertiary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueAuxiliary(optionValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
    for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
      case 0:
        return iteratorStateSecondary.abrupt("return", request.request(routes.ADDOUTCONNECT, request.httpMethods.POST, optionValue));
      case 1:
      case "end":
        return iteratorStateSecondary.stop();
    }
  }, resolveValueAuxiliary);
}));
function resolveValueQuaternary(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultQuaternary.apply(sfcVm, arguments as DynamicValue);
}
var aResultQuaternary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueAlternate(resultValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
    for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
      case 0:
        return iteratorStateTertiary.abrupt("return", request.request(routes.EDITOUTCONNECT, request.httpMethods.POST, resultValue));
      case 1:
      case "end":
        return iteratorStateTertiary.stop();
    }
  }, resolveValueAlternate);
}));
function resolveValueQuinary(selectedValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultQuinary.apply(sfcVm, arguments as DynamicValue);
}
var aResultQuinary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueBackup(cellValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
    for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
      case 0:
        return iteratorStateQuaternary.abrupt("return", request.request(routes.DELOUTCONNECT, request.httpMethods.POST, cellValue));
      case 1:
      case "end":
        return iteratorStateQuaternary.stop();
    }
  }, resolveValueBackup);
}));
function resolveValueSenary(rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSenary.apply(sfcVm, arguments as DynamicValue);
}
var aResultSenary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueCached(payloadValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateQuinary?: DynamicValue) {
    for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
      case 0:
        return iteratorStateQuinary.abrupt("return", request.request(routes.OPTOUTCONNECT, request.httpMethods.POST, payloadValue));
      case 1:
      case "end":
        return iteratorStateQuinary.stop();
    }
  }, resolveValueCached);
}));
function resolveValueSeptenary(fieldValueTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSeptenary.apply(sfcVm, arguments as DynamicValue);
}
var aResultSeptenary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueCandidate(fieldValueQuaternary?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateSenary?: DynamicValue) {
    for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
      case 0:
        return iteratorStateSenary.abrupt("return", request.request(routes.GETOUTCONNECT, request.httpMethods.POST, fieldValueQuaternary));
      case 1:
      case "end":
        return iteratorStateSenary.stop();
    }
  }, resolveValueCandidate);
}));
function resolveValueOctonary(fieldValueQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultOctonary.apply(sfcVm, arguments as DynamicValue);
}
var aResultOctonary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueCaptured(fieldValueSenary?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateSeptenary?: DynamicValue) {
    for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
      case 0:
        return iteratorStateSeptenary.abrupt("return", request.request(routes.GETINCONNECT, request.httpMethods.POST, fieldValueSenary));
      case 1:
      case "end":
        return iteratorStateSeptenary.stop();
    }
  }, resolveValueCaptured);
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
  var componentInstance = sfcVm;
  sfcVm.messageShowLoad = true;
  __message.destroy();
  resolveValue().then(function (response?: DynamicValue) {
    if (response.data.code == 0) {
      var dataValue = response.data.data;
      componentInstance.GeneralFrom.setFieldsValue({
        ISMNodeName: dataValue.NodeName,
        ISMNodePort: dataValue.NodePort.toString(),
        pingHeart: dataValue.NodePing.toString(),
        pingOutTime: dataValue.PingOutTime.toString(),
        pingOutTimeCount: dataValue.PingOutTimeCount.toString()
      });
    } else __message.success(componentInstance.$t("ISMNode.Success"), 3);
    componentInstance.messageShowLoad = false;
  }).catch(function (fieldValueSeptenary?: DynamicValue) {
    componentInstance.messageShowLoad = false;
    __message.error(componentInstance.$t("ISMNode.Failed"), 3);
  });
}
function SetNodeConfig() {
  var componentInstanceSecondary = sfcVm,
    componentInstanceTertiary = sfcVm;
  sfcVm.GeneralFrom.validateFields(function (fieldValueOctonary?: DynamicValue) {
    if (!fieldValueOctonary) {
      var nodeNameRecord: Record<string, DynamicValue> = {
        NodeName: componentInstanceSecondary.GeneralFrom.getFieldValue("ISMNodeName"),
        NodePort: parseInt(componentInstanceSecondary.GeneralFrom.getFieldValue("ISMNodePort")),
        NodePing: parseInt(componentInstanceSecondary.GeneralFrom.getFieldValue("pingHeart")),
        PingOutTime: parseInt(componentInstanceSecondary.GeneralFrom.getFieldValue("pingOutTime")),
        PingOutTimeCount: parseInt(componentInstanceSecondary.GeneralFrom.getFieldValue("pingOutTimeCount"))
      };
      componentInstanceSecondary.messageShowLoad = true;
      __message.destroy();
      resolveValueSecondary(nodeNameRecord).then(function (responseSecondary?: DynamicValue) {
        responseSecondary.data.code == 0 ? __message.success(componentInstanceTertiary.$t("ISMNode.Success"), 3) : __message.error(componentInstanceTertiary.$t("ISMNode.Failed"), 3);
        componentInstanceTertiary.messageShowLoad = false;
      }).catch(function (fieldValueNonary?: DynamicValue) {
        componentInstanceTertiary.messageShowLoad = false;
        __message.error(componentInstanceTertiary.$t("ISMNode.Failed"), 3);
      });
    }
  });
}
function GetConnectOut() {
  var componentInstanceQuaternary = sfcVm;
  componentInstanceQuaternary.dataSource = [];
  resolveValueSeptenary().then(function (responseTertiary?: DynamicValue) {
    if (responseTertiary.data.code == 0) {
      for (var numericValue = 0; numericValue < responseTertiary.data.list.length; numericValue++) {
        responseTertiary.data.list[numericValue].CreatedAt = computedValue(responseTertiary.data.list[numericValue].CreatedAt).format("YYYY-MM-DD HH:mm:ss");
        responseTertiary.data.list[numericValue].UpdatedAt = computedValue(responseTertiary.data.list[numericValue].UpdatedAt).format("YYYY-MM-DD HH:mm:ss");
      }
      componentInstanceQuaternary.dataSource = responseTertiary.data.list;
    }
    componentInstanceQuaternary.messageShowLoad = false;
  }).catch(function (fieldValueDenary?: DynamicValue) {
    componentInstanceQuaternary.messageShowLoad = false;
    __message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
  });
}
function gotoEditConnect(recordItemSecondary) {
  sfcVm.ModelEditVisible = true;
  var componentInstanceQuinary = sfcVm;
  sfcVm.EditUUid = recordItemSecondary.uuid;
  setTimeout(function () {
    componentInstanceQuinary.editform.setFieldsValue({
      OutConnectName: recordItemSecondary.OutConnectName,
      IpAddress: recordItemSecondary.IpAddress,
      ConnectPort: recordItemSecondary.ConnectPort.toString(),
      pingOutTime: recordItemSecondary.PingOutTime.toString(),
      pingHeart: recordItemSecondary.pingHeart.toString(),
      pingOutTimeCount: recordItemSecondary.PingOutTimeCount.toString()
    });
  }, 500);
}
function DelConnectOut(recordData) {
  var componentInstanceSenary = sfcVm;
  resolveValueQuinary({
    Uuid: recordData.uuid
  }).then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 0 && componentInstanceSenary.GetConnectOut();
    componentInstanceSenary.messageShowLoad = false;
  }).catch(function (fieldValueAuxiliary?: DynamicValue) {
    componentInstanceSenary.messageShowLoad = false;
    __message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
  });
}
function EditConnectOut() {
  var componentInstanceSeptenary = sfcVm,
    componentInstanceOctonary = sfcVm;
  sfcVm.editform.validateFields(function (fieldValueAlternate?: DynamicValue) {
    if (!fieldValueAlternate) {
      var outConnectNameRecord: Record<string, DynamicValue> = {
          OutConnectName: componentInstanceSeptenary.editform.getFieldValue("OutConnectName").toString(),
          IpAddress: componentInstanceSeptenary.editform.getFieldValue("IpAddress").toString(),
          ConnectPort: parseInt(componentInstanceSeptenary.editform.getFieldValue("ConnectPort")),
          PingOutTime: parseInt(componentInstanceSeptenary.editform.getFieldValue("pingOutTime")),
          pingHeart: parseInt(componentInstanceSeptenary.editform.getFieldValue("pingHeart")),
          PingOutTimeCount: parseInt(componentInstanceSeptenary.editform.getFieldValue("pingOutTimeCount"))
        },
        uuidRecord: Record<string, DynamicValue> = {
          Uuid: componentInstanceSeptenary.EditUUid,
          editData: outConnectNameRecord
        };
      componentInstanceSeptenary.messageShowLoad = true;
      resolveValueQuaternary(uuidRecord).then(function (responseQuinary?: DynamicValue) {
        responseQuinary.data.code == 2002 ? (componentInstanceOctonary.ModelVisible = false, componentInstanceOctonary.GetConnectOut(), componentInstanceOctonary.ModelEditVisible = false) : __message.error(componentInstanceOctonary.$t("ISMNode.Failed"), 3);
        componentInstanceOctonary.messageShowLoad = false;
      }).catch(function (fieldValueBackup?: DynamicValue) {
        componentInstanceOctonary.messageShowLoad = false;
        __message.error(componentInstanceOctonary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function AddConnectOut() {
  var componentInstanceNonary = sfcVm,
    componentInstanceDenary = sfcVm;
  sfcVm.form.validateFields(function (fieldValueCached?: DynamicValue) {
    if (!fieldValueCached) {
      var outConnectNameRecordSecondary: Record<string, DynamicValue> = {
        OutConnectName: componentInstanceNonary.form.getFieldValue("OutConnectName").toString(),
        IpAddress: componentInstanceNonary.form.getFieldValue("IpAddress").toString(),
        ConnectPort: parseInt(componentInstanceNonary.form.getFieldValue("ConnectPort")),
        PingOutTime: parseInt(componentInstanceNonary.form.getFieldValue("pingOutTime")),
        pingHeart: parseInt(componentInstanceNonary.form.getFieldValue("pingHeart")),
        PingOutTimeCount: parseInt(componentInstanceNonary.form.getFieldValue("pingOutTimeCount"))
      };
      componentInstanceNonary.messageShowLoad = true;
      resolveValueTertiary(outConnectNameRecordSecondary).then(function (responseSenary?: DynamicValue) {
        responseSenary.data.code == 2002 ? (componentInstanceDenary.ModelVisible = false, componentInstanceDenary.GetConnectOut()) : __message.error(componentInstanceDenary.$t("ISMNode.Failed"), 3);
        componentInstanceDenary.messageShowLoad = false;
      }).catch(function (fieldValueCandidate?: DynamicValue) {
        componentInstanceDenary.messageShowLoad = false;
        __message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function OptConnectOut(fieldValueCaptured, recordItem) {
  var componentInstanceAuxiliary = sfcVm,
    uuidRecordSecondary: Record<string, DynamicValue> = {
      Uuid: recordItem.uuid,
      Status: fieldValueCaptured,
      Name: recordItem.OutConnectName
    };
  sfcVm.messageShowLoad = true;
  resolveValueSenary(uuidRecordSecondary).then(function (responseSeptenary?: DynamicValue) {
    responseSeptenary.data.code == 2002 ? (componentInstanceAuxiliary.ModelVisible = false, componentInstanceAuxiliary.GetConnectOut(), componentInstanceAuxiliary.ModelEditVisible = false) : __message.error(componentInstanceAuxiliary.$t("ISMNode.Failed"), 3);
    componentInstanceAuxiliary.messageShowLoad = false;
  }).catch(function (fieldValueCombined?: DynamicValue) {
    componentInstanceAuxiliary.messageShowLoad = false;
    __message.error(componentInstanceAuxiliary.$t("loginPage.serverError"), 3);
  });
}
function callback(fieldValueCompact) {
  sfcVm.tabKey = fieldValueCompact;
  fieldValueCompact == 1 ? sfcVm.GetNodeConfig() : fieldValueCompact == 2 ? sfcVm.GetConnectOut() : fieldValueCompact == 3 && sfcVm.GetConnectIn();
}
function GetConnectIn() {
  var componentInstanceAlternate = sfcVm;
  sfcVm.messageShowLoad = true;
  __message.destroy();
  sfcVm.ConnectIn = [];
  resolveValueOctonary().then(function (responseOctonary?: DynamicValue) {
    responseOctonary.data.code == 0 ? componentInstanceAlternate.ConnectIn = responseOctonary.data.list : __message.success(componentInstanceAlternate.$t("ISMNode.Success"), 3);
    componentInstanceAlternate.messageShowLoad = false;
  }).catch(function (fieldValueComputed?: DynamicValue) {
    componentInstanceAlternate.messageShowLoad = false;
    __message.error(componentInstanceAlternate.$t("ISMNode.Failed"), 3);
  });
}
const __state: Record<string, DynamicValue> = {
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
  slotName: "ISMNode.OutConnectName",
  scopedSlots: {
    customRender: "OutConnectName",
    title: "ISMNode.OutConnectName"
  },
  dataIndex: "OutConnectName"
}, {
  width: "10%",
  slotName: "ISMNode.IpAddress",
  scopedSlots: {
    customRender: "IpAddress",
    title: "ISMNode.IpAddress"
  },
  dataIndex: "IpAddress"
}, {
  slotName: "ISMNode.ConnectPort",
  width: "10%",
  scopedSlots: {
    customRender: "ConnectPort",
    title: "ISMNode.ConnectPort"
  },
  dataIndex: "ConnectPort"
}, {
  slotName: "ISMNode.ConnectStatus",
  width: "10%",
  scopedSlots: {
    customRender: "ConnectStatus",
    title: "ISMNode.ConnectStatus"
  },
  dataIndex: "ConnectStatus"
}, {
  slotName: "ISMNode.CreateTime",
  width: "15%",
  scopedSlots: {
    customRender: "UpdatedAt",
    title: "ISMNode.CreateTime"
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
  slotName: "ISMNode.OutConnectName",
  scopedSlots: {
    customRender: "OutConnectName",
    title: "ISMNode.OutConnectName"
  },
  dataIndex: "NodeName"
}, {
  width: "10%",
  slotName: "ISMNode.IpAddress",
  scopedSlots: {
    customRender: "IpAddress",
    title: "ISMNode.IpAddress"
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
  sfcVm.tabKey == 1 ? sfcVm.GetNodeConfig() : sfcVm.tabKey == 2 && sfcVm.GetConnectOut();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/protocol/IsmNetwork.css"></style>
