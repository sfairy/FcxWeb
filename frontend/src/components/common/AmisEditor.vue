<template>

<div id="app">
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
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "AmisEditor" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const preview = __ref(undefined);
const schema = __ref(undefined);
const __state: Record<string, DynamicValue> = {
  get preview() { return preview.value; },
  set preview(v: DynamicValue) { preview.value = v; },
  get schema() { return schema.value; },
  set schema(v: DynamicValue) { schema.value = v; },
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
preview.value = (true);
schema.value = ({});
(() => {
sfcVm.schema = {
  type: "page",
  title: sfcVm.$t("amisEditor.cssSupport"),
  body: [{
    type: "crud",
    draggable: true,
    syncLocation: false,
    api: "http://127.0.0.1:18089/RestApi",
    keepItemSelectionOnPageChange: true,
    autoGenerateFilter: true,
    bulkActions: [{
      type: "button",
      label: sfcVm.$t("amisEditor.batchDelete"),
      actionType: "ajax",
      api: "delete:https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/${ids|raw}",
      confirmText: sfcVm.$t("amisEditor.confirmBatchDelete"),
      id: "u:cdd3f6a89ad7"
    }, {
      type: "button",
      label: sfcVm.$t("amisEditor.batchModify"),
      actionType: "dialog",
      dialog: {
        title: sfcVm.$t("amisEditor.batchEdit"),
        name: "sample-bulk-edit",
        body: {
          type: "form",
          api: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/bulkUpdate2",
          body: [{
            type: "hidden",
            name: "ids"
          }, {
            type: "input-text",
            name: "engine",
            label: "Engine"
          }]
        }
      },
      id: "u:1d09bed8de6e"
    }],
    quickSaveApi: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/bulkUpdate",
    quickSaveItemApi: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/$id",
    headerToolbar: ["bulkActions", {
      type: "button",
      label: sfcVm.$t("amisEditor.resetTestData"),
      actionType: "ajax",
      size: "sm",
      api: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/reset",
      id: "u:3b4250586b32"
    }, "export-excel", {
      type: "tpl",
      tpl: sfcVm.$t("amisEditor.totalRows"),
      className: "v-middle",
      id: "u:c13c4d1b4ee5"
    }, {
      type: "columns-toggler",
      align: "right",
      draggable: true
    }, {
      type: "drag-toggler",
      align: "right"
    }],
    footerToolbar: ["statistics", "switch-per-page", "pagination"],
    columns: [{
      name: "Id",
      label: "ID",
      width: 20,
      sortable: true,
      type: "text",
      searchable: {
        type: "input-text",
        name: "id",
        label: sfcVm.$t("amisEditor.primaryKey"),
        placeholder: sfcVm.$t("amisEditor.inputId"),
        id: "u:f5d4e8272960"
      },
      id: "u:757100a0d226"
    }, {
      name: "Browser",
      label: "Browser",
      searchable: {
        type: "select",
        name: "browser",
        label: sfcVm.$t("amisEditor.browser"),
        placeholder: sfcVm.$t("amisEditor.selectBrowser"),
        options: [{
          label: "Internet Explorer ",
          value: "ie"
        }, {
          label: "AOL browser",
          value: "aol"
        }, {
          label: "Firefox",
          value: "firefox"
        }],
        id: "u:6cab195138de"
      },
      id: "u:8672b62de77b"
    }, {
      name: "Platform",
      label: sfcVm.$t("amisEditor.platform"),
      popOver: {
        trigger: "hover",
        body: {
          type: "tpl",
          tpl: sfcVm.$t("amisEditor.popoverDemo")
        }
      },
      sortable: true,
      type: "text",
      id: "u:5b2b605e5614"
    }, {
      name: "Grade",
      label: sfcVm.$t("amisEditor.cssLevel"),
      type: "select",
      options: ["A", "B", "C", "D", "X"],
      id: "u:abd42b710ce9"
    }, {
      type: "Operation",
      label: sfcVm.$t("amisEditor.operation"),
      width: 100,
      buttons: [{
        type: "button",
        actionType: "ajax",
        label: sfcVm.$t("amisEditor.delete"),
        confirmText: sfcVm.$t("amisEditor.confirmDelete"),
        api: "delete:https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/$id",
        id: "u:536bacccc8a7"
      }],
      id: "u:e7ced0ae0197"
    }],
    id: "u:be141af79f8e"
  }],
  remark: sfcVm.$t("amisEditor.dataDisclaimer"),
  id: "u:b02ec829e806"
};
})();
defineExpose(sfcVm);
</script>
