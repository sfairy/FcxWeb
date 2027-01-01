<template>

<a-card class="view-ethernet-ip-model-detail" :title="$t('ethernetip.editModel')" :loading="loading">
  <template v-if="current">
    <a-form ref="__form_ref_form" :model="form.model"  :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
      <a-form-item :name="'name'" :rules="[{required:true,whitespace:true,message:$t('ethernetip.required')},{max:250}]" :label="$t('ethernetip.name')">
        <a-input v-model:value="form.model['name']" :maxlength="250" >
        </a-input>
      </a-form-item>
      <a-form-item :name="'dec'" :rules="[{required:true,whitespace:true,message:$t('ethernetip.required')},{max:250}]" :label="$t('ethernetip.description')">
        <a-textarea v-model:value="form.model['dec']" :rows="4" :maxlength="250" >
        </a-textarea>
      </a-form-item>
      <a-form-item :wrapper-col="{span:14,offset:5}">
        <a-button type="primary" html-type="submit" :loading="submitting" v-auth:role="'edit'">
          {{ $t('ethernetip.save') }}</a-button>
          <a-button class="secondary" :disabled="submitting" @click="back">
            {{ $t('ethernetip.back') }}</a-button>
          </a-form-item>
        </a-form>
      </template>
      <template v-else>
        <template v-if="!(loading)">
          <a-empty :description="$t('ethernetip.notFound')">
          </a-empty>
        </template>
      </template>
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
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as ethernetIpApi from "@/api/services/EthernetIpApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "EthernetIPModelDetail" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const current = __ref(undefined);
const loading = __ref(undefined);
const submitting = __ref(undefined);
function load() {
  var componentInstance = __state;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue, currentFieldValueSecondary: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstance.loading = true, componentInstance.current = null, prevValue.prev = 2, prevValue.next = 5, ethernetIpApi.getEthernetIPModelList({
            uuid: componentInstance.$route.params.uid
          });
        case 5:
          localValue = prevValue.sent;
          currentFieldValueSecondary = localValue.data && localValue.data.code === 0 && Array.isArray(localValue.data.list);
          componentInstance.current = currentFieldValueSecondary ? localValue.data.list[0] : null;
          currentFieldValueSecondary || __message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstance.$t("ethernetip.loadFailed"));
          componentInstance.current && __nextTick(function () {
            return componentInstance.form.setFieldsValue({
              name: componentInstance.current.name,
              dec: componentInstance.current.dec
            });
          });
          prevValue.next = 16;
          break;
        case 12:
          prevValue.prev = 12;
          prevValue.t0 = prevValue.catch(2);
          componentInstance.current = null;
          __message.error(componentInstance.$t("ethernetip.loadFailed"));
        case 16:
          return prevValue.prev = 16, componentInstance.loading = false, prevValue.finish(16);
        case 19:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[2, 12, 16, 19]]);
  }))();
}
function submit(event, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var componentInstanceSecondary = __state;
  event.preventDefault();
  !__state.submitting && __state.current && __state.form.validateFields(function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var resolvedValue = runTask(getTaskRuntime().mark(function resolveValueSecondary(fieldValue?: DynamicValue, recordItem?: DynamicValue) {
      var currentFieldValueTertiary: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (!fieldValue) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return componentInstanceSecondary.submitting = true, loopCursor.prev = 3, loopCursor.next = 6, ethernetIpApi.editEthernetIPModel({
              uuid: componentInstanceSecondary.$route.params.uid,
              data: {
                name: recordItem.name.trim(),
                dec: recordItem.dec.trim()
              }
            });
          case 6:
            if ((currentFieldValueTertiary = loopCursor.sent).data && currentFieldValueTertiary.data.code === 200) {
              loopCursor.next = 10;
              break;
            }
            return __message.error(currentFieldValueTertiary.data && currentFieldValueTertiary.data.msg ? currentFieldValueTertiary.data.msg : componentInstanceSecondary.$t("ethernetip.saveFailed")), loopCursor.abrupt("return");
          case 10:
            __message.success(componentInstanceSecondary.$t("ethernetip.saveSuccess"));
            componentInstanceSecondary.back();
            loopCursor.next = 17;
            break;
          case 14:
            loopCursor.prev = 14;
            loopCursor.t0 = loopCursor.catch(3);
            __message.error(componentInstanceSecondary.$t("ethernetip.saveFailed"));
          case 17:
            return loopCursor.prev = 17, componentInstanceSecondary.submitting = false, loopCursor.finish(17);
          case 20:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValueSecondary, null, [[3, 14, 17, 20]]);
    }));
    return function (itemValue?: DynamicValue, currentFieldValue?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      return resolvedValue.apply(__state, arguments as DynamicValue);
    };
  }());
}
function back() {
  __state.$router.push("/DeviceModel/EthernetIPModel");
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get current() {return current.value;},
  set current(v: DynamicValue) {current.value = v;},
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get submitting() {return submitting.value;},
  set submitting(v: DynamicValue) {submitting.value = v;},
  get form() {return form;},
  load: load,
  submit: submit,
  back: back
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
current.value = null;
loading.value = false;
submitting.value = false;
(() => {
  __state.load();
})();
defineExpose(__state);</script>
<style src="@/styles/views/protocol/EthernetIpModelDetail.css"></style>
