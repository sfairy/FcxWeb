<template>

<project-layout>
  <div class="card-list">
    <a-row>
      <template :key="index" v-for="(item, index) in modelList">
        <a-col :span="isMobile?24:6"  @click="GoToRun(item.uuid)">
          <a-card style="width: 300px; border-radius: 2px 2px 0 0; margin-bottom: 20px" id="displayCard" hoverable="">
            <a-card-meta :title="item.name" :description="item.description">
            </a-card-meta>
            <template #cover>
              <img style="width: 298px; height: 220px; cursor: pointer" :src="''==item.DisplayImage?'/static/images/pcDefaultCover.jpg':item.DisplayImage"/>
            </template>
          </a-card>
        </a-col>
      </template>
    </a-row>
  </div>
</project-layout>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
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
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const editIndex = __ref(undefined);
const isEditStatus = __ref(undefined);
const loading = __ref(undefined);
const uploadDisPlayUrl = __ref(undefined);
const visible = __ref(undefined);
const listIndex = __ref(undefined);
const pagination = __ref(undefined);
const modelList = __ref(undefined);
const isMobile = __computed(() => __vuex.state["setting"]["isMobile"]);
function GoToRun(itemValue) {
sfcVm.$router.push("/AppRun/" + itemValue);
}
function getModelList() {
sfcVm.modelList = [];
var componentInstance = sfcVm,
  uuidRecord: Record<string, DynamicValue> = {
    uuid: sfcVm.$route.params.uuid
  };
sfcVm.loading = true;
displayModelApi.getUserDisplayList(uuidRecord).then(function (response?: DynamicValue) {
  if (null != response.data.list) {
    if (response.data.list.length > 1) for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
      var resultRecord: DynamicValue = {};
      resultRecord.name = response.data.list[numericValue].name;
      resultRecord.description = response.data.list[numericValue].description;
      resultRecord.uuid = response.data.list[numericValue].displayUid;
      "" == response.data.list[numericValue].DisplayImage ? resultRecord.DisplayImage = "" : resultRecord.DisplayImage = response.data.list[numericValue].DisplayImage;
      componentInstance.modelList.push(resultRecord);
      resultRecord = {};
    } else response.data.list.length == 1 && (request.setAuthToken({
      token: response.data.list[0].project_uuid
    }, request.authModes.AUTH1), componentInstance.$router.push("/AppRun/" + response.data.list[0].displayUid));
  }
  componentInstance.loading = false;
});
}
const __state: Record<string, DynamicValue> = {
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
__watch(() => __getPath(sfcVm, "$route.params.uuid"), function(newValue: DynamicValue, oldValue: DynamicValue) {
fieldValue && (sfcVm.modelList = [], sfcVm.getModelList());
});
__onMounted(function() {

});
__onActivated(function() {

});
(() => {
sfcVm.getModelList();
})();
defineExpose(sfcVm);
</script>
<style src="@/styles/views/device/UserDisplayModelList.css"></style>
