<template>

<a-card class="view-fins-model-detail" :title="$t('fins.editModel')" :loading="loading">
  <template v-if="current">
    <a-form ref="__form_ref_form" :model="form.model"  :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
      <a-form-item :name="'name'" :rules="[{required:true,whitespace:true,message:$t('fins.required')},{max:250,message:$t('fins.invalidPoint')}]" :label="$t('fins.modelName')">
        <a-input v-model:value="form.model['name']" :maxlength="250" >
        </a-input>
      </a-form-item>
      <a-form-item :name="'dec'" :rules="[{required:true,whitespace:true,message:$t('fins.required')},{max:250,message:$t('fins.invalidPoint')}]" :label="$t('fins.modelDescription')">
        <a-textarea v-model:value="form.model['dec']" :rows="4" :maxlength="250" >
        </a-textarea>
      </a-form-item>
      <a-form-item :wrapper-col="{span:14,offset:5}">
        <a-button type="primary" html-type="submit" :loading="submitting" v-auth:role="'edit'">
          {{ $t('fins.save') }}</a-button>
          <a-button class="secondary" :disabled="submitting" @click="back">
            {{ $t('fins.back') }}</a-button>
          </a-form-item>
        </a-form>
      </template>
      <template v-else>
        <template v-if="!(loading)">
          <a-empty :description="$t('fins.notFound')">
          </a-empty>
        </template>
      </template>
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
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as finsApi from "@/api/services/FinsApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "FinsModelDetail" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const current = ref(undefined);
const loading = ref(undefined);
const submitting = ref(undefined);
function load() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue, fieldValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return state.loading = true, prevValue.prev = 1, prevValue.next = 4, finsApi.getFinsModelList({
            uuid: state.$route.params.uid
          });
        case 4:
          localValue = prevValue.sent;
          fieldValue = localValue.data && isSuccessCode(localValue.data.code) && Array.isArray(localValue.data.list);
          state.current = fieldValue ? localValue.data.list[0] : null;
          fieldValue || message.error(localValue.data && localValue.data.msg ? localValue.data.msg : state.$t("fins.loadFailed"));
          state.current && nextTick(function () {
            return state.form.setFieldsValue({
              name: state.current.name,
              dec: state.current.dec
            });
          });
          prevValue.next = 15;
          break;
        case 11:
          prevValue.prev = 11;
          prevValue.t0 = prevValue.catch(1);
          state.current = null;
          message.error(state.$t("fins.loadFailed"));
        case 15:
          return prevValue.prev = 15, state.loading = false, prevValue.finish(15);
        case 18:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 11, 15, 18]]);
  }))();
}
function submit(event) {
  event.preventDefault();
  !state.submitting && state.current && state.form.validateFields(function () {
    var resolvedValue = runTask(getTaskRuntime().mark(function resolveValue(fieldValue?: DynamicValue, recordItem?: DynamicValue) {
      var fieldValue2;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (!fieldValue) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return state.submitting = true, loopCursor.prev = 3, loopCursor.next = 6, finsApi.editFinsModel({
              uuid: state.$route.params.uid,
              data: {
                name: recordItem.name.trim(),
                dec: recordItem.dec.trim()
              }
            });
          case 6:
            if ((fieldValue2 = loopCursor.sent).data && isSuccessCode(fieldValue2.data.code)) {
              loopCursor.next = 10;
              break;
            }
            return message.error(fieldValue2.data && fieldValue2.data.msg ? fieldValue2.data.msg : state.$t("fins.saveFailed")), loopCursor.abrupt("return");
          case 10:
            message.success(state.$t("fins.saveSuccess"));
            state.back();
            loopCursor.next = 17;
            break;
          case 14:
            loopCursor.prev = 14;
            loopCursor.t0 = loopCursor.catch(3);
            message.error(state.$t("fins.saveFailed"));
          case 17:
            return loopCursor.prev = 17, state.submitting = false, loopCursor.finish(17);
          case 20:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[3, 14, 17, 20]]);
    }));
    return function (itemValue?: DynamicValue, fieldValue?) {
      return resolvedValue.apply(state, arguments as DynamicValue);
    };
  }());
}
function back() {
  state.$router.push("/DeviceModel/FinsModel");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
current.value = null;
loading.value = false;
submitting.value = false;
(() => {
  state.load();
})();
defineExpose(state);</script>
<style src="@/styles/views/protocol/FinsModelDetail.css"></style>
