<template>

<div class="digital-twin-page view-digital-twin">
  <a-card class="project-list digital-twin-list-card" :loading="loading" :bordered="false" :title="$t('displayModel3D.DisplayList')">
    <template #extra><a >
      <a-button type="primary" icon="plus" v-auth:role="'add'" @click="(event) => { visible=true,isEditStatus=0; }">
        {{ $t('displayModel3D.AddModel') }}</a-button>
      </a></template>
      <a-list :grid="{gutter:16,column:3}" :dataSource="modelList" :pagination="pagination">
        <template #renderItem="slotScope, slotData">
          <a-list-item>
            <a-card class="digital-twin-card" id="display3dCard" hoverable="">
              <a-card-meta :title="slotScope.name" :description="slotScope.description">
              </a-card-meta>
              <template #cover>
                <vue-hover-mask>
                  <img class="digital-twin-cover" :src="''==slotScope.DisplayImage?'/static/images/brand/app-cover-default.svg':slotScope.DisplayImage"/>
                  <template #action>
                    <div class="digital-twin-upload-mask" @click="updateImageIndex(slotData)">
                      <a-upload :progress="{ type: 'line' }" name="file" :multiple="true" :action="uploadDisPlayUrl+'/'+slotScope.uuid" :showUploadList="false" :beforeUpload="beforeUpload" @change="afterUpload">
                        <a-row>
                          <span class="digital-twin-upload-icon">
                            <AppIcon name="upload">
                            </AppIcon>
                          </span>
                        </a-row>
                        <a-row>
                          <span class="digital-twin-upload-text">
                            {{ $t('displayModel3D.UploadImage') }}</span>
                          </a-row>
                        </a-upload>
                      </div>
                    </template>
                  </vue-hover-mask>
                </template>
                <template #actions>
                  <router-link class="digital-twin-action" :to="'/DisPlay3DEditor/'.concat(slotScope.uuid)" target="_blank" v-auth:role="'edit'">
                    <AppIcon name="form">
                    </AppIcon>
                    {{ $t('displayModel3D.ModelDesign') }}</router-link>
                    <router-link class="digital-twin-action" :to="'/DisPlay3DRunApp/'.concat(slotScope.uuid)" target="_blank">
                      <AppIcon name="play-circle">
                      </AppIcon>
                      {{ $t('displayModel3D.modelRun') }}</router-link>
                      <a-dropdown>
                        <a class="ant-dropdown-link digital-twin-action digital-twin-action-muted" @click="(event) => { event.preventDefault(); }">
                          {{ $t('displayModel3D.More') }}
                          <AppIcon name="down">
                          </AppIcon>
                        </a>
                        <template #overlay>
                          <a-menu>
                            <a-menu-item>
                              <a class="u-color-565c64-font-size-13px" v-auth:role="'edit'" @click="ShowModelUser(slotScope.uuid)">
                                <icon-font class="u-color-565c64-font-size-15px" type="icon-authority">
                                </icon-font>
                                {{ $t('displayModel3D.Auth') }}</a>
                              </a-menu-item>
                              <a-menu-item>
                                <a class="u-color-565c64-font-size-13px" v-auth:role="'edit'" @click="copyFn('/#/DisPlay3DRunApp/'.concat(slotScope.uuid))">
                                  <AppIcon name="share-alt">
                                  </AppIcon>
                                  {{ $t('displayModel3D.ModelShare') }}</a>
                                </a-menu-item>
                                <a-menu-item>
                                  <a class="u-color-565c64-font-size-13px" v-auth:role="'edit'" @click="showEditModel(slotScope,slotData)">
                                    <AppIcon name="edit">
                                    </AppIcon>
                                    {{ $t('displayModel3D.ModelEdit') }}</a>
                                  </a-menu-item>
                                  <a-menu-item>
                                    <a class="u-color-565c64-font-size-13px" v-auth:role="'delete'" @click="delModel(slotScope.uuid,slotData)">
                                      <AppIcon name="delete">
                                      </AppIcon>
                                      {{ $t('displayModel3D.ModelDelete') }}</a>
                                    </a-menu-item>
                                  </a-menu>
                                </template>
                              </a-dropdown>
                            </template>
                          </a-card>
                        </a-list-item>
                      </template>
                    </a-list>
                  </a-card>
                  <a-modal :title="0===isEditStatus?$t('displayModel3D.AddModel'):$t('displayModel3D.EditModelTitle')" v-model:open="visible">
                    <template #footer>
                      <a-button type="primary" v-auth:role="0===isEditStatus?'add':'edit'" @click="doWhat">
                        {{ $t('displayModel3D.ModelSure') }}</a-button>
                        <a-button @click="handleCancel">
                          {{ $t('displayModel3D.ModelCancel') }}</a-button>
                        </template>
                        <a-form ref="__form_ref_AddModelForm" :model="AddModelForm.model"  :label-col="{span:3}" :wrapper-col="{span:18}">
                          <a-form-item :name="'name'" :rules="[{required:true,message:$t('displayModel3D.ModelName')}]" :label="$t('displayModel3D.ModelName')">
                            <a-input v-model:value="AddModelForm.model['name']" >
                            </a-input>
                          </a-form-item>
                          <a-form-item :name="'description'" :rules="[{required:true,message:$t('displayModel3D.ModelDescription')}]" :label="$t('displayModel3D.ModelDescription')">
                            <a-textarea v-model:value="AddModelForm.model['description']" >
                            </a-textarea>
                          </a-form-item>
                          <a-form-item class="u-display-none" :name="'uuid'" :rules="[{required:false}]" :label="$t('displayModel3D.ModelDescription')">
                            <a-input v-model:value="AddModelForm.model['uuid']" >
                            </a-input>
                          </a-form-item>
                        </a-form>
                      </a-modal>
                      <a-modal :footer="null" :width="620" wrapClassName="display-auth-transfer-modal" :title="$t('displayModel3D.AuthManage')" :bodyStyle="{height:'450px'}" v-model:open="addAuthVisible">
                        <a-transfer :listStyle="{height:'400px',width:'220px'}" :titles="[$t('displayModel3D.UserList'),$t('displayModel3D.AuthUserList')]" :data-source="UserList" show-search="" :filter-option="filterOption" :target-keys="targetKeys" :render="function(value){return value.title;}" @change="handleChange" @search="handleSearch">
                        </a-transfer>
                      </a-modal>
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
import * as displayModelApi from "@/api/services/DisplayModelApi";
import VueHoverMaskComponent from "@/components/common/VueHoverMask.vue";
import * as routes from "@/constants/Routes";
import * as userAuthApi from "@/api/services/UserAuthApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "FcxWeb3DAppList" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const VueHoverMask = VueHoverMaskComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_AddModelForm = __ref(null);
const AddModelForm = __createLegacyForm({ formRef: __form_ref_AddModelForm }) as unknown as Record<string, DynamicValue>;
const editIndex = __ref(undefined);
const isEditStatus = __ref(undefined);
const UserList = __ref(undefined);
const mockData = __ref(undefined);
const targetKeys = __ref(undefined);
const selectDisplayUuid = __ref(undefined);
const showSearch = __ref(undefined);
const addAuthVisible = __ref(undefined);
const loading = __ref(undefined);
const uploadDisPlayUrl = __ref(undefined);
const visible = __ref(undefined);
const listIndex = __ref(undefined);
const pagination = __ref(undefined);
const modelList = __ref(undefined);
function filterOption(fieldValue, descriptionValue) {
  return descriptionValue.description.indexOf(fieldValue) > -1;
}
function handleChange(itemValue, fieldValue, lengthValue) {
  __state.targetKeys = [];
  for (var itemList: DynamicValue[] = [], numericValue = 0; numericValue < lengthValue.length; numericValue++) for (var numericValue2 = 0; numericValue2 < __state.UserList.length; numericValue2++) lengthValue[numericValue] == __state.UserList[numericValue2].key && itemList.push(__state.UserList[numericValue2]);
  "right" == fieldValue ? __state.AddModelUser(itemList) : "left" == fieldValue && __state.DelModelUser(itemList);
  __state.targetKeys = itemValue;
}
function ShowModelUser(fieldValue) {
  __state.targetKeys = [];
  __state.selectDisplayUuid = fieldValue;
  __state.addAuthVisible = true;
  __state.GetDisplayModelUser();
}
function handleSearch(entryValue, dataValue) {

}
function updateImageIndex(optionValue) {
  __state.listIndex = optionValue;
}
function beforeUpload() {
  __message.loading({
    content: __state.$t("configComponent.uploading"),
    duration: 0
  });
}
function SystemUserList() {
  var componentInstance = __state;
  componentInstance.UserList = [];
  userAuthApi.systemDisplayUserList().then(function (response?: DynamicValue) {
    if (response.data.code == 0) {
      var localUserList = response.data.List || response.data.list || [];
      for (var numericValue = 0; numericValue < localUserList.length; numericValue++) {
        var entityRecord: Record<string, DynamicValue> = {
          key: numericValue.toString(),
          title: localUserList[numericValue].name,
          uuid: localUserList[numericValue].uuid,
          Username: localUserList[numericValue].Username,
          chosen: 2 * Math.random() > 1
        };
        componentInstance.UserList.push(entityRecord);
      }
    }
  }).finally(function () {
    componentInstance.messageShowLoad = false;
    componentInstance.refIconLoading = false;
  });
}
function copyFn(inputValue) {
  inputValue = location.protocol + "//" + location.hostname + ":" + location.port + inputValue;
  var createElementValue = document.createElement("input");
  createElementValue.setAttribute("value", inputValue);
  document.body.appendChild(createElementValue);
  createElementValue.select();
  try {
    document.execCommand("copy") && (document.body.removeChild(createElementValue), __message.success(__state.$t("device.CopySuccess")));
  } catch (localValue: DynamicValue) {
    __message.error(__state.$t("device.CopyFailed"));
  }
}
function afterUpload(fileValue) {
  if ("done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    __message.destroy();
    responseValue.Code == 200 ? (__state.modelList[__state.listIndex].DisplayImage = responseValue.Path, __message.success(__state.$t("component.systemImageModel.uploadSuccess"))) : __message.error(__state.$t("component.systemImageModel.uploadFailed"));
  }
}
function doWhat(resultValue) {
  __state.isEditStatus == 0 ? __state.addModel(resultValue) : __state.editModel();
}
function addModel(event) {
  var componentInstance = __state;
  event.preventDefault();
  __state.AddModelForm.validateFields(function (selectedValue?: DynamicValue) {
    if (!selectedValue) {
      var entityRecord = {
          name: componentInstance.AddModelForm.getFieldValue("name"),
          description: componentInstance.AddModelForm.getFieldValue("description"),
          DisplayType: 2
        },
        fieldValue = componentInstance;
      displayModelApi.displayModelAdd(entityRecord).then(function (response) {
        response.data.code == 4002 ? (fieldValue.getModelList(), fieldValue.visible = false, __message.success(fieldValue.$t("displayModel3D.AddModelSuccess"), 3)) : response.data.code == 4001 ? __message.error(fieldValue.$t("displayModel3D.ModelExist"), 3) : response.data.code == 4003 ? __message.error(fieldValue.$t("displayModel3D.AddModelFailed"), 3) : response.data.code == 4005 && __message.error(fieldValue.$t("displayModel3D.AppOutCount"), 3);
      });
    }
  });
}
function showEditModel(recordItem, cellValue) {
  __state.visible = true;
  __state.isEditStatus = 1;
  __state.editIndex = cellValue;
  var componentInstance = __state;
  setTimeout(function () {
    componentInstance.AddModelForm.setFieldsValue({
      name: recordItem.name,
      uuid: recordItem.uuid,
      description: recordItem.description
    });
  }, 300);
}
function editModel() {
  var componentInstance = __state;
  __state.AddModelForm.validateFields(function (rowValue?: DynamicValue) {
    if (!rowValue) {
      var uuidRecord: Record<string, DynamicValue> = {
          uuid: componentInstance.AddModelForm.getFieldValue("uuid"),
          updateData: {
            name: componentInstance.AddModelForm.getFieldValue("name"),
            description: componentInstance.AddModelForm.getFieldValue("description")
          }
        },
        fieldValue = componentInstance;
      displayModelApi.displayModelEdit(uuidRecord).then(function (response) {
        if (response.data.code == 200) {
          fieldValue.visible = false;
          for (var numericValue = 0; numericValue < fieldValue.modelList.length; numericValue++) if (fieldValue.modelList[numericValue].uuid == uuidRecord.uuid) {
            fieldValue.modelList[numericValue].name = uuidRecord.updateData.name;
            fieldValue.modelList[numericValue].description = uuidRecord.updateData.description;
            break;
          }
          __message.success(fieldValue.$t("displayModel3D.EditModelSuccess"), 3);
        } else response.data.code == 4001 ? __message.error(fieldValue.$t("displayModel3D.ModelExist"), 3) : response.data.code == 500 && __message.error(fieldValue.$t("displayModel3D.EditModelFailed"), 3);
      });
    }
  });
}
function DelModelUser(lengthValue) {
  for (var componentInstance = __state, secondaryUuidList: DynamicValue[] = [], numericValue = 0; numericValue < lengthValue.length; numericValue++) secondaryUuidList.push(lengthValue[numericValue].uuid);
  var displayuuidRecord: Record<string, DynamicValue> = {
    displayuuid: __state.selectDisplayUuid,
    users: secondaryUuidList
  };
  displayModelApi.modelDelUser(displayuuidRecord).finally(function () {
    componentInstance.messageShowLoad = false;
    componentInstance.refIconLoading = false;
  });
}
function AddModelUser(payloadValue) {
  var componentInstance = __state,
    displayuuidRecord = {
      displayuuid: __state.selectDisplayUuid,
      users: payloadValue
    };
  displayModelApi.modelAddUser(displayuuidRecord).finally(function () {
    componentInstance.messageShowLoad = false;
    componentInstance.refIconLoading = false;
  });
}
function GetDisplayModelUser() {
  var componentInstance = __state,
    displayuuidRecord = {
      displayuuid: __state.selectDisplayUuid
    };
  displayModelApi.getModelUsers(displayuuidRecord).then(function (response) {
    if (response.data.code == 200) {
      for (var numericValue = 0; numericValue < (response.data.List || []).length; numericValue++) for (var numericValue2 = 0; numericValue2 < componentInstance.UserList.length; numericValue2++) (response.data.List || [])[numericValue].suuid == componentInstance.UserList[numericValue2].uuid && componentInstance.targetKeys.push(componentInstance.UserList[numericValue2].key);
    }
  }).finally(function () {
    componentInstance.messageShowLoad = false;
    componentInstance.refIconLoading = false;
  });
}
function delModel(fieldValue, fieldValue2) {
  var componentInstance = __state;
  __confirm({
    title: componentInstance.$t("displayModel3D.DelModelConfirm"),
    okText: componentInstance.$t("displayModel3D.ConfirmOk"),
    onOk: function () {
      var displayUidRecord: Record<string, DynamicValue> = {
        displayUid: fieldValue
      };
      displayModelApi.displayModelDel(displayUidRecord).then(function (response) {
        response.data.code == 200 ? (componentInstance.getModelList(), __message.success(componentInstance.$t("displayModel3D.DelModelSuccess"), 3)) : response.data.code == 2004 ? __message.error(componentInstance.$t("displayModel3D.modelHavedBind"), 3) : __message.error(componentInstance.$t("displayModel3D.DelModelFailed"), 3);
      });
    },
    cancelText: componentInstance.$t("displayModel3D.ConfirmCancel"),
    onCancel: function () {}
  });
}
function handleCancel() {
  __state.visible = false;
}
function getModelList() {
  __state.modelList = [];
  var componentInstance = __state;
  __state.loading = true;
  displayModelApi.displayModelList({
    DisplayType: 2
  }).then(function (response) {
    if (null != response.data.list) for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
      var resultRecord: DynamicValue = {};
      resultRecord.name = response.data.list[numericValue].name;
      resultRecord.description = response.data.list[numericValue].description;
      resultRecord.uuid = response.data.list[numericValue].displayUid;
      "" == response.data.list[numericValue].DisplayImage ? resultRecord.DisplayImage = "" : resultRecord.DisplayImage = response.data.list[numericValue].DisplayImage;
      componentInstance.modelList.push(resultRecord);
      resultRecord = {};
    }
    componentInstance.loading = false;
  });
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get editIndex() {return editIndex.value;},
  set editIndex(v: DynamicValue) {editIndex.value = v;},
  get isEditStatus() {return isEditStatus.value;},
  set isEditStatus(v: DynamicValue) {isEditStatus.value = v;},
  get UserList() {return UserList.value;},
  set UserList(v: DynamicValue) {UserList.value = v;},
  get mockData() {return mockData.value;},
  set mockData(v: DynamicValue) {mockData.value = v;},
  get targetKeys() {return targetKeys.value;},
  set targetKeys(v: DynamicValue) {targetKeys.value = v;},
  get selectDisplayUuid() {return selectDisplayUuid.value;},
  set selectDisplayUuid(v: DynamicValue) {selectDisplayUuid.value = v;},
  get showSearch() {return showSearch.value;},
  set showSearch(v: DynamicValue) {showSearch.value = v;},
  get addAuthVisible() {return addAuthVisible.value;},
  set addAuthVisible(v: DynamicValue) {addAuthVisible.value = v;},
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get uploadDisPlayUrl() {return uploadDisPlayUrl.value;},
  set uploadDisPlayUrl(v: DynamicValue) {uploadDisPlayUrl.value = v;},
  get visible() {return visible.value;},
  set visible(v: DynamicValue) {visible.value = v;},
  get listIndex() {return listIndex.value;},
  set listIndex(v: DynamicValue) {listIndex.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get modelList() {return modelList.value;},
  set modelList(v: DynamicValue) {modelList.value = v;},
  get AddModelForm() {return AddModelForm;},
  filterOption: filterOption,
  handleChange: handleChange,
  ShowModelUser: ShowModelUser,
  handleSearch: handleSearch,
  updateImageIndex: updateImageIndex,
  beforeUpload: beforeUpload,
  SystemUserList: SystemUserList,
  copyFn: copyFn,
  afterUpload: afterUpload,
  doWhat: doWhat,
  addModel: addModel,
  showEditModel: showEditModel,
  editModel: editModel,
  DelModelUser: DelModelUser,
  AddModelUser: AddModelUser,
  GetDisplayModelUser: GetDisplayModelUser,
  delModel: delModel,
  handleCancel: handleCancel,
  getModelList: getModelList
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
editIndex.value = 0;
isEditStatus.value = 0;
UserList.value = [];
mockData.value = [];
targetKeys.value = [];
selectDisplayUuid.value = "";
showSearch.value = true;
addAuthVisible.value = false;
loading.value = false;
uploadDisPlayUrl.value = routes.DISPLAYIMAGEUPLOAD;
visible.value = false;
listIndex.value = -1;
pagination.value = {
  hideOnSinglePage: true,
  showQuickJumper: true,
  pageSize: 3
};
modelList.value = [];
__onActivated(function () {
  __state._hasBeenActivated && (__state.modelList = [], __state.SystemUserList(), __state.getModelList());
  __state._hasBeenActivated = true;
});
(() => {
  __state.modelList = [];
  __state.SystemUserList();
  __state.getModelList();
})();
defineExpose(__state);</script>
<style src="@/styles/views/device/DigitalTwin.css"></style>
