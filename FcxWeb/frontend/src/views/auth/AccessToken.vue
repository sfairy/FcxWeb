<template>

<a-card class="view-access-token">
  <a-space class="operator">
    <a-button type="primary" icon="safety" @click="TokenAdd">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')">
        <a-table rowKey="ID" :pagination="pagination" :columns="columns" :data-source="TokenList">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;CreatedAt&quot;) || column.key === &quot;CreatedAt&quot; || column.dataIndex === &quot;CreatedAt&quot; || column.slotName === &quot;CreatedAt&quot;">
              <div>
                {{formatDate(text)}}</div>
                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                <div>
                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="TokenDel(record)">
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

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as userAuthApi from "@/api/services/UserAuthApi";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "ApiToken" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const pagination = ref(undefined);
const TokenList = ref(undefined);
const refIconLoading = ref(undefined);
const messageShowLoad = ref(undefined);
const columns = ref(undefined);
function refresh() {
state.refIconLoading = true;
state.SystemTokenList();
}
function SystemTokenList() {
state.TokenList = [];
state.messageShowLoad = true;
userAuthApi.getAccessTokenList().then(function (response?: DynamicValue) {
  isSuccessCode(response.data.code) && (state.TokenList = response.data.list);
}).finally(function () {
  state.messageShowLoad = false;
  state.refIconLoading = false;
});
}
function TokenAdd() {
state.messageShowLoad = true;
userAuthApi.createAccessToken({}).then(function (fieldValue) {
  state.SystemTokenList();
}).finally(function () {
  state.messageShowLoad = false;
  state.refIconLoading = false;
});
}
function TokenDel(accessTokenValue) {
  var accesstokenRecord: Record<string, DynamicValue> = {
    accesstoken: accessTokenValue.AccessToken
  };
state.messageShowLoad = true;
userAuthApi.delAccessToken(accesstokenRecord).then(function (entryValue?: DynamicValue) {
  state.SystemTokenList();
}).finally(function () {
  state.messageShowLoad = false;
  state.refIconLoading = false;
});
}
function formatDate(fieldValue) {
return dateUtils.formatDateTimeValue(fieldValue, "yyyy-MM-dd hh:mm:ss");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && refsList[key]) { refsList[key].value = value; return true; } return false; } });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
onActivated(function() {
state._hasBeenActivated && state.SystemTokenList();
state._hasBeenActivated = true;
});
(() => {
state.SystemTokenList();
})();
defineExpose(state);
</script>
<style src="@/styles/views/auth/AccessToken.css"></style>
