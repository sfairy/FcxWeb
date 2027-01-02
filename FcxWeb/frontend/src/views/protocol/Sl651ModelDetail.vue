<template>

<a-card class="view-sl651-model-detail" :title="$t('sl651.editModel')" :loading="loading">
  <template v-if="current">
    <a-form ref="__form_ref_form" :model="form.model"  :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
      <a-form-item :name="'name'" :rules="[{required:true,whitespace:true,message:$t('sl651.required')}]" :label="$t('sl651.name')">
        <a-input v-model:value="form.model['name']" :maxlength="250" >
        </a-input>
      </a-form-item>
      <a-form-item :name="'dec'" :rules="[{required:true,whitespace:true,message:$t('sl651.required')}]" :label="$t('sl651.description')">
        <a-textarea v-model:value="form.model['dec']" :rows="4" :maxlength="250" >
        </a-textarea>
      </a-form-item>
      <a-form-item :name="'SL651Mode'" :label="$t('sl651.mode')">
        <a-select v-model:value="form.model['SL651Mode']" >
          <a-select-option value="M1">
            M1</a-select-option>
            <a-select-option value="M2">
              M2</a-select-option>
              <a-select-option value="M3">
                M3</a-select-option>
                <a-select-option value="M4">
                  M4</a-select-option>
                </a-select>
              </a-form-item>
              <a-form-item :wrapper-col="{span:14,offset:5}">
                <a-button type="primary" html-type="submit" :loading="submitting" v-auth:role="'edit'">
                  {{ $t('sl651.save') }}</a-button>
                  <a-button class="secondary" @click="back">
                    {{ $t('sl651.back') }}</a-button>
                  </a-form-item>
                </a-form>
              </template>
              <template v-else>
                <template v-if="!(loading)">
                  <a-empty :description="$t('sl651.notFound')">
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
import * as sl651Api from "@/api/services/Sl651Api";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "SL651ModelDetail" });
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
    var localValue: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return state.loading = true, prevValue.prev = 1, prevValue.next = 4, sl651Api.getSL651ModelList({
            uuid: state.$route.params.uid
          });
        case 4:
          localValue = prevValue.sent;
          state.current = localValue.data && isSuccessCode(localValue.data.code) && localValue.data.list && localValue.data.list[0];
          state.current && nextTick(function () {
            return state.form.setFieldsValue({
              name: state.current.name,
              dec: state.current.dec,
              SL651Mode: state.current.SL651Mode || "M2"
            });
          });
          prevValue.next = 12;
          break;
        case 9:
          prevValue.prev = 9;
          prevValue.t0 = prevValue.catch(1);
          message.error(state.$t("sl651.loadFailed"));
        case 12:
          return prevValue.prev = 12, state.loading = false, prevValue.finish(12);
        case 15:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 9, 12, 15]]);
  }))();
}
function submit(event) {
  event.preventDefault();
  state.form.validateFields(function () {
    var resolvedValue = runTask(getTaskRuntime().mark(function resolveValue(fieldValue?: DynamicValue, recordItem?: DynamicValue) {
      var fieldValue2;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (!fieldValue && !state.submitting) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return state.submitting = true, loopCursor.prev = 3, loopCursor.next = 6, sl651Api.editSL651Model({
              uuid: state.$route.params.uid,
              data: {
                name: recordItem.name.trim(),
                dec: recordItem.dec.trim(),
                SL651Mode: recordItem.SL651Mode || "M2"
              }
            });
          case 6:
            if ((fieldValue2 = loopCursor.sent).data && isSuccessCode(fieldValue2.data.code)) {
              loopCursor.next = 10;
              break;
            }
            return message.error(fieldValue2.data && fieldValue2.data.msg || state.$t("sl651.saveFailed")), loopCursor.abrupt("return");
          case 10:
            message.success(state.$t("sl651.saveSuccess"));
            state.back();
            loopCursor.next = 17;
            break;
          case 14:
            loopCursor.prev = 14;
            loopCursor.t0 = loopCursor.catch(3);
            message.error(state.$t("sl651.saveFailed"));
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
  state.$router.push("/DeviceModel/SL651Model");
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
(form as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "SL651Mode": 'M2' });
(() => {
  state.load();
})();
defineExpose(state);</script>
<style src="@/styles/views/protocol/Sl651ModelDetail.css"></style>
