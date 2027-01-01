<template>

<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="safety" @click="TokenAdd">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')">
        <a-table rowKey="ID" :pagination="pagination" :columns="columns" :data-source="TokenList">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #CreatedAt="slotScope">
              <div>
                {{formatDate(slotScope)}}</div>
              </template>
              <template #action="slotScope, slotData">
                <div>
                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="TokenDel(slotData)">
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

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as dateFormat from "@/utils/modules/DateFormat";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "ApiToken" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const pagination = __ref(undefined);
const TokenList = __ref(undefined);
const refIconLoading = __ref(undefined);
const messageShowLoad = __ref(undefined);
const columns = __ref(undefined);
function refresh() {
sfcVm.refIconLoading = true;
sfcVm.SystemTokenList();
}
function SystemTokenList() {
var componentInstance = sfcVm;
componentInstance.TokenList = [];
sfcVm.messageShowLoad = true;
userAuthApi.getAccessTokenList().then(function (response?: DynamicValue) {
  response.data.code == 0 && (componentInstance.TokenList = response.data.list);
}).finally(function () {
  componentInstance.messageShowLoad = false;
  componentInstance.refIconLoading = false;
});
}
function TokenAdd() {
var componentInstanceSecondary = sfcVm;
componentInstanceSecondary.messageShowLoad = true;
userAuthApi.createAccessToken({}).then(function (currentValue?: DynamicValue) {
  componentInstanceSecondary.SystemTokenList();
}).finally(function () {
  componentInstanceSecondary.messageShowLoad = false;
  componentInstanceSecondary.refIconLoading = false;
});
}
function TokenDel(accessTokenValue) {
var componentInstanceTertiary = sfcVm,
  accesstokenRecord: Record<string, DynamicValue> = {
    accesstoken: accessTokenValue.AccessToken
  };
componentInstanceTertiary.messageShowLoad = true;
userAuthApi.delAccessToken(accesstokenRecord).then(function (entryValue?: DynamicValue) {
  componentInstanceTertiary.SystemTokenList();
}).finally(function () {
  componentInstanceTertiary.messageShowLoad = false;
  componentInstanceTertiary.refIconLoading = false;
});
}
function formatDate(fieldValueSecondary) {
return dateFormat.formatDateTimeValue(fieldValueSecondary, "yyyy-MM-dd hh:mm:ss");
}
const __state: Record<string, DynamicValue> = {
  get pagination() { return pagination.value; },
  set pagination(v: DynamicValue) { pagination.value = v; },
  get TokenList() { return TokenList.value; },
  set TokenList(v: DynamicValue) { TokenList.value = v; },
  get refIconLoading() { return refIconLoading.value; },
  set refIconLoading(v: DynamicValue) { refIconLoading.value = v; },
  get messageShowLoad() { return messageShowLoad.value; },
  set messageShowLoad(v: DynamicValue) { messageShowLoad.value = v; },
  get columns() { return columns.value; },
  set columns(v: DynamicValue) { columns.value = v; },
  refresh: refresh,
  SystemTokenList: SystemTokenList,
  TokenAdd: TokenAdd,
  TokenDel: TokenDel,
  formatDate: formatDate,
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = __refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && __refsList[key]) { __refsList[key].value = value; return true; } return false; } });
const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
      if (desc && desc.set) { (target as DynamicValue)[key] = value; return true; }
      if (!(key in target)) { target[key] = value; return true; }
    }
    return true;
  }
});
pagination.value = ({
  pageSize: 15,
  showSizeChanger: true
});
TokenList.value = ([]);
refIconLoading.value = (false);
messageShowLoad.value = (false);
columns.value = ([{
  width: "8%",
  slotName: "dataModel.modelTableIndex",
  scopedSlots: {
    customRender: "serial",
    title: "dataModel.modelTableIndex"
  },
  dataIndex: "ID"
}, {
  width: "65%",
  slotName: "account.settings.token.token",
  scopedSlots: {
    customRender: "AccessToken",
    title: "account.settings.token.token"
  },
  dataIndex: "AccessToken"
}, {
  slotName: "account.settings.token.CreateDate",
  width: "15%",
  scopedSlots: {
    customRender: "CreatedAt",
    title: "account.settings.token.CreateDate"
  },
  dataIndex: "CreatedAt"
}, {
  slotName: "dataModel.modelTableOpt",
  scopedSlots: {
    customRender: "action",
    title: "dataModel.modelTableOpt"
  }
}]);
__onActivated(function() {
sfcVm._hasBeenActivated && sfcVm.SystemTokenList();
sfcVm._hasBeenActivated = true;
});
(() => {
sfcVm.SystemTokenList();
})();
defineExpose(sfcVm);
</script>
<style src="@/styles/views/auth/AccessToken.css"></style>
