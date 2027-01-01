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
import { ensureAmisAssets } from "@/utils/appLibraries";
defineOptions({ name: "AmisEditor" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const preview = __ref(undefined);
const schema = __ref(undefined);
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get preview() { return preview.value; },
  set preview(v: DynamicValue) { preview.value = v; },
  get schema() { return schema.value; },
  set schema(v: DynamicValue) { schema.value = v; },
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = __refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && __refsList[key]) { __refsList[key].value = value; return true; } return false; } });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
preview.value = (true);
schema.value = ({});
(() => {
__state.schema = {
  type: "page",
  title: __state.$t("amisEditor.cssSupport"),
  body: [{
    type: "crud",
    draggable: true,
    syncLocation: false,
    api: "http://127.0.0.1:18089/RestApi",
    keepItemSelectionOnPageChange: true,
    autoGenerateFilter: true,
    bulkActions: [{
      type: "button",
      label: __state.$t("amisEditor.batchDelete"),
      actionType: "ajax",
      api: "delete:https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/${ids|raw}",
      confirmText: __state.$t("amisEditor.confirmBatchDelete"),
      id: "u:cdd3f6a89ad7"
    }, {
      type: "button",
      label: __state.$t("amisEditor.batchModify"),
      actionType: "dialog",
      dialog: {
        title: __state.$t("amisEditor.batchEdit"),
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
      label: __state.$t("amisEditor.resetTestData"),
      actionType: "ajax",
      size: "sm",
      api: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/reset",
      id: "u:3b4250586b32"
    }, "export-excel", {
      type: "tpl",
      tpl: __state.$t("amisEditor.totalRows"),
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
        label: __state.$t("amisEditor.primaryKey"),
        placeholder: __state.$t("amisEditor.inputId"),
        id: "u:f5d4e8272960"
      },
      id: "u:757100a0d226"
    }, {
      name: "Browser",
      label: "Browser",
      searchable: {
        type: "select",
        name: "browser",
        label: __state.$t("amisEditor.browser"),
        placeholder: __state.$t("amisEditor.selectBrowser"),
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
      label: __state.$t("amisEditor.platform"),
      popOver: {
        trigger: "hover",
        body: {
          type: "tpl",
          tpl: __state.$t("amisEditor.popoverDemo")
        }
      },
      sortable: true,
      type: "text",
      id: "u:5b2b605e5614"
    }, {
      name: "Grade",
      label: __state.$t("amisEditor.cssLevel"),
      type: "select",
      options: ["A", "B", "C", "D", "X"],
      id: "u:abd42b710ce9"
    }, {
      type: "Operation",
      label: __state.$t("amisEditor.operation"),
      width: 100,
      buttons: [{
        type: "button",
        actionType: "ajax",
        label: __state.$t("amisEditor.delete"),
        confirmText: __state.$t("amisEditor.confirmDelete"),
        api: "delete:https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/$id",
        id: "u:536bacccc8a7"
      }],
      id: "u:e7ced0ae0197"
    }],
    id: "u:be141af79f8e"
  }],
  remark: __state.$t("amisEditor.dataDisclaimer"),
  id: "u:b02ec829e806"
};
})();
let amisEditorDisposed = false;
__onMounted(async function() {
  try {
    await ensureAmisAssets();
  } catch {
    return;
  }
  if (amisEditorDisposed) return;
});
__onBeforeUnmount(function() {
  amisEditorDisposed = true;
});
defineExpose(__state);
</script>
