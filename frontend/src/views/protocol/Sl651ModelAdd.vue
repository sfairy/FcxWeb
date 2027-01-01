<template>

<a-card :title="$t('sl651.addModel')">
  <a-form ref="__form_ref_form" :model="form.model"  :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
    <a-form-item :name="'name'" :rules="[{required:true,whitespace:true,message:$t('sl651.required')},{max:250}]" :label="$t('sl651.name')">
      <a-input v-model:value="form.model['name']" :maxlength="250" >
      </a-input>
    </a-form-item>
    <a-form-item :name="'dec'" :rules="[{required:true,whitespace:true,message:$t('sl651.required')},{max:250}]" :label="$t('sl651.description')">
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
              <a-button type="primary" html-type="submit" :loading="submitting" v-auth:role="'add'">
                {{ $t('sl651.save') }}</a-button>
                <a-button class="secondary" @click="back">
                  {{ $t('sl651.cancel') }}</a-button>
                </a-form-item>
              </a-form>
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
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as sl651Api from "@/api/services/Sl651Api";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "SL651ModelAdd" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const submitting = __ref(undefined);
function submit(event, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var componentInstance = sfcVm;
  event.preventDefault();
  sfcVm.form.validateFields(function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var resolvedValue = runAsync(getAsyncRuntime().mark(function resolveValue(fieldValue?: DynamicValue, recordItem?: DynamicValue) {
      var localValue: DynamicValue;
      return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            if (!fieldValue && !componentInstance.submitting) {
              prevValue.next = 2;
              break;
            }
            return prevValue.abrupt("return");
          case 2:
            return componentInstance.submitting = true, prevValue.prev = 3, prevValue.next = 6, sl651Api.addSL651Model({
              name: recordItem.name.trim(),
              dec: recordItem.dec.trim(),
              SL651Mode: recordItem.SL651Mode || "M2"
            });
          case 6:
            if ((localValue = prevValue.sent).data && localValue.data.code === 2002) {
              prevValue.next = 10;
              break;
            }
            return __message.error(localValue.data && localValue.data.msg || componentInstance.$t("sl651.saveFailed")), prevValue.abrupt("return");
          case 10:
            __message.success(componentInstance.$t("sl651.saveSuccess"));
            componentInstance.back();
            prevValue.next = 17;
            break;
          case 14:
            prevValue.prev = 14;
            prevValue.t0 = prevValue.catch(3);
            __message.error(componentInstance.$t("sl651.saveFailed"));
          case 17:
            return prevValue.prev = 17, componentInstance.submitting = false, prevValue.finish(17);
          case 20:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue, null, [[3, 14, 17, 20]]);
    }));
    return function (itemValue?: DynamicValue, currentValue?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      return resolvedValue.apply(sfcVm, arguments as DynamicValue);
    };
  }());
}
function back() {
  sfcVm.$router.push("/DeviceModel/SL651Model");
}
const __state: Record<string, DynamicValue> = {
  get submitting() {return submitting.value;},
  set submitting(v: DynamicValue) {submitting.value = v;},
  get form() {return form;},
  submit: submit,
  back: back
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
submitting.value = false;
(form as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "SL651Mode": 'M2' });
defineExpose(sfcVm);</script>
<style src="@/styles/views/protocol/Sl651ModelAdd.css"></style>
