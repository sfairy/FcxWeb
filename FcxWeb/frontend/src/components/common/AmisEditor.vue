<template>

<div id="app">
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
import type { DynamicValue } from "@/types/dynamic";
import { ensureAmisAssets } from "@/utils/appLibraries";
defineOptions({ name: "AmisEditor" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const preview = ref(undefined);
const schema = ref(undefined);
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get preview() { return preview.value; },
  set preview(v: DynamicValue) { preview.value = v; },
  get schema() { return schema.value; },
  set schema(v: DynamicValue) { schema.value = v; },
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && refsList[key]) { refsList[key].value = value; return true; } return false; } });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
preview.value = (true);
schema.value = ({});
(() => {
state.schema = {
  type: "page",
  title: state.$t("amisEditor.cssSupport"),
  body: [{
    type: "crud",
    draggable: true,
    syncLocation: false,
    api: "http://127.0.0.1:18089/RestApi",
    keepItemSelectionOnPageChange: true,
    autoGenerateFilter: true,
    bulkActions: [{
      type: "button",
      label: state.$t("amisEditor.batchDelete"),
      actionType: "ajax",
      api: "delete:https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/${ids|raw}",
      confirmText: state.$t("amisEditor.confirmBatchDelete"),
      id: "u:cdd3f6a89ad7"
    }, {
      type: "button",
      label: state.$t("amisEditor.batchModify"),
      actionType: "dialog",
      dialog: {
        title: state.$t("amisEditor.batchEdit"),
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
      label: state.$t("amisEditor.resetTestData"),
      actionType: "ajax",
      size: "sm",
      api: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/reset",
      id: "u:3b4250586b32"
    }, "export-excel", {
      type: "tpl",
      tpl: state.$t("amisEditor.totalRows"),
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
        label: state.$t("amisEditor.primaryKey"),
        placeholder: state.$t("amisEditor.inputId"),
        id: "u:f5d4e8272960"
      },
      id: "u:757100a0d226"
    }, {
      name: "Browser",
      label: "Browser",
      searchable: {
        type: "select",
        name: "browser",
        label: state.$t("amisEditor.browser"),
        placeholder: state.$t("amisEditor.selectBrowser"),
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
      label: state.$t("amisEditor.platform"),
      popOver: {
        trigger: "hover",
        body: {
          type: "tpl",
          tpl: state.$t("amisEditor.popoverDemo")
        }
      },
      sortable: true,
      type: "text",
      id: "u:5b2b605e5614"
    }, {
      name: "Grade",
      label: state.$t("amisEditor.cssLevel"),
      type: "select",
      options: ["A", "B", "C", "D", "X"],
      id: "u:abd42b710ce9"
    }, {
      type: "Operation",
      label: state.$t("amisEditor.operation"),
      width: 100,
      buttons: [{
        type: "button",
        actionType: "ajax",
        label: state.$t("amisEditor.delete"),
        confirmText: state.$t("amisEditor.confirmDelete"),
        api: "delete:https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/$id",
        id: "u:536bacccc8a7"
      }],
      id: "u:e7ced0ae0197"
    }],
    id: "u:be141af79f8e"
  }],
  remark: state.$t("amisEditor.dataDisclaimer"),
  id: "u:b02ec829e806"
};
})();
let amisEditorDisposed = false;
onMounted(async function() {
  try {
    await ensureAmisAssets();
  } catch {
    return;
  }
  if (amisEditorDisposed) return;
});
onBeforeUnmount(function() {
  amisEditorDisposed = true;
});
defineExpose(state);
</script>
