<template>

<project-layout class="view-user-display-model-list">
  <div class="card-list">
    <a-row>
      <template :key="index" v-for="(item, index) in modelList">
        <a-col :span="isMobile?24:6"  @click="GoToRun(item.uuid)">
          <a-card class="u-width-300px-border-radius-2px-2px-0-0-margin-bottom-20px" id="displayCard" hoverable="">
            <a-card-meta :title="item.name" :description="item.description">
            </a-card-meta>
            <template #cover>
              <img class="u-width-298px-height-220px-cursor-pointer" :src="''==item.DisplayImage?'/static/images/brand/display-cover-default.png':item.DisplayImage"/>
            </template>
          </a-card>
        </a-col>
      </template>
    </a-row>
  </div>
</project-layout>

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { mergeRecords } from "@/utils/common/collection";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import ProjectLayoutComponent from "@/components/common/ProjectLayout.vue";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "UserDisplayModelList" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const ProjectLayout = ProjectLayoutComponent;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const editIndex = ref(undefined);
const isEditStatus = ref(undefined);
const loading = ref(undefined);
const uploadDisPlayUrl = ref(undefined);
const visible = ref(undefined);
const listIndex = ref(undefined);
const pagination = ref(undefined);
const modelList = ref(undefined);
const isMobile = computed(() => __vuex.state["setting"]["isMobile"]);
function GoToRun(itemValue) {
state.$router.push("/AppRun/" + itemValue);
}
function getModelList() {
state.modelList = [];
  var uuidRecord: Record<string, DynamicValue> = {
    uuid: state.$route.params.uuid
  };
state.loading = true;
displayModelApi.getUserDisplayList(uuidRecord).then(function (response?: DynamicValue) {
  if (null != response.data.list) {
    if (response.data.list.length > 1) for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
      var resultRecord: DynamicValue = {};
      resultRecord.name = response.data.list[numericValue].name;
      resultRecord.description = response.data.list[numericValue].description;
      resultRecord.uuid = response.data.list[numericValue].displayUid;
      "" == response.data.list[numericValue].DisplayImage ? resultRecord.DisplayImage = "" : resultRecord.DisplayImage = response.data.list[numericValue].DisplayImage;
      state.modelList.push(resultRecord);
      resultRecord = {};
    } else response.data.list.length == 1 && (request.setAuthToken({
      token: response.data.list[0].project_uuid
    }, request.authModes.AUTH1), state.$router.push("/AppRun/" + response.data.list[0].displayUid));
  }
  state.loading = false;
});
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get editIndex() { return editIndex.value; },
  set editIndex(v: DynamicValue) { editIndex.value = v; },
  get isEditStatus() { return isEditStatus.value; },
  set isEditStatus(v: DynamicValue) { isEditStatus.value = v; },
  get loading() { return loading.value; },
  set loading(v: DynamicValue) { loading.value = v; },
  get uploadDisPlayUrl() { return uploadDisPlayUrl.value; },
  set uploadDisPlayUrl(v: DynamicValue) { uploadDisPlayUrl.value = v; },
  get visible() { return visible.value; },
  set visible(v: DynamicValue) { visible.value = v; },
  get listIndex() { return listIndex.value; },
  set listIndex(v: DynamicValue) { listIndex.value = v; },
  get pagination() { return pagination.value; },
  set pagination(v: DynamicValue) { pagination.value = v; },
  get modelList() { return modelList.value; },
  set modelList(v: DynamicValue) { modelList.value = v; },
  get isMobile() { return isMobile.value; },
  GoToRun: GoToRun,
  getModelList: getModelList,
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && refsList[key]) { refsList[key].value = value; return true; } return false; } });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
editIndex.value = (0);
isEditStatus.value = (0);
loading.value = (false);
uploadDisPlayUrl.value = (routes.DISPLAYIMAGEUPLOAD);
visible.value = (false);
listIndex.value = (-1);
pagination.value = ({
  hideOnSinglePage: true,
  showQuickJumper: true,
  pageSize: 4
});
modelList.value = ([]);
watch(() => __getPath(state, "$route.params.uuid"), function(newValue: DynamicValue, oldValue: DynamicValue) {
newValue && (state.modelList = [], state.getModelList());
});
onMounted(function() {

});
onActivated(function() {

});
(() => {
state.getModelList();
})();
defineExpose(state);
</script>
<style src="@/styles/views/device/UserDisplayModelList.css"></style>
