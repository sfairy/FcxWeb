<template>

<div class="digital-twin-page view-digital-twin">
  <a-card class="project-list digital-twin-list-card" :loading="loading" :bordered="false" :title="$t('displayModel3D.DisplayList')">
    <template #extra><a >
      <a-button type="primary" icon="plus" v-auth:role="'add'" @click="(event) => { visible=true,isEditStatus=0; }">
        {{ $t('displayModel3D.AddModel') }}</a-button>
      </a></template>
      <a-list :grid="{gutter:16,column:3}" :dataSource="modelList" :pagination="pagination">
        <template #renderItem="{ item, index }">
          <a-list-item>
            <a-card class="digital-twin-card" id="display3dCard" hoverable="">
              <a-card-meta :title="item.name" :description="item.description">
              </a-card-meta>
              <template #cover>
                <vue-hover-mask>
                  <img class="digital-twin-cover" :src="''==item.DisplayImage?'/static/images/brand/app-cover-default.svg':item.DisplayImage"/>
                  <template #action>
                    <div class="digital-twin-upload-mask" @click="updateImageIndex(index)">
                      <a-upload :progress="{ type: 'line' }" name="file" :multiple="true" :action="uploadDisPlayUrl+'/'+item.uuid" :showUploadList="false" :beforeUpload="beforeUpload" @change="afterUpload">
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
                  <router-link class="digital-twin-action" :to="'/DisPlay3DEditor/'.concat(item.uuid)" target="_blank" v-auth:role="'edit'">
                    <AppIcon name="form">
                    </AppIcon>
                    {{ $t('displayModel3D.ModelDesign') }}</router-link>
                    <router-link class="digital-twin-action" :to="'/DisPlay3DRunApp/'.concat(item.uuid)" target="_blank">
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
                              <a class="u-color-565c64-font-size-13px" v-auth:role="'edit'" @click="ShowModelUser(item.uuid)">
                                <icon-font class="u-color-565c64-font-size-15px" type="icon-authority">
                                </icon-font>
                                {{ $t('displayModel3D.Auth') }}</a>
                              </a-menu-item>
                              <a-menu-item>
                                <a class="u-color-565c64-font-size-13px" v-auth:role="'edit'" @click="copyFn('/#/DisPlay3DRunApp/'.concat(item.uuid))">
                                  <AppIcon name="share-alt">
                                  </AppIcon>
                                  {{ $t('displayModel3D.ModelShare') }}</a>
                                </a-menu-item>
                                <a-menu-item>
                                  <a class="u-color-565c64-font-size-13px" v-auth:role="'edit'" @click="showEditModel(item,index)">
                                    <AppIcon name="edit">
                                    </AppIcon>
                                    {{ $t('displayModel3D.ModelEdit') }}</a>
                                  </a-menu-item>
                                  <a-menu-item>
                                    <a class="u-color-565c64-font-size-13px" v-auth:role="'delete'" @click="delModel(item.uuid,index)">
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import VueHoverMaskComponent from "@/components/common/VueHoverMask.vue";
import * as routes from "@/constants/Routes";
import * as userAuthApi from "@/api/services/UserAuthApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "FcxWeb3DAppList" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const VueHoverMask = VueHoverMaskComponent;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_AddModelForm = ref(null);
const AddModelForm = createLegacyForm({ formRef: __form_ref_AddModelForm }) as unknown as Record<string, DynamicValue>;
const editIndex = ref(undefined);
const isEditStatus = ref(undefined);
const UserList = ref(undefined);
const targetKeys = ref(undefined);
const selectDisplayUuid = ref(undefined);
const showSearch = ref(undefined);
const addAuthVisible = ref(undefined);
const loading = ref(undefined);
const uploadDisPlayUrl = ref(undefined);
const visible = ref(undefined);
const listIndex = ref(undefined);
const pagination = ref(undefined);
const modelList = ref(undefined);
function filterOption(fieldValue, descriptionValue) {
  return descriptionValue.description.indexOf(fieldValue) > -1;
}
function handleChange(itemValue, fieldValue, lengthValue) {
  state.targetKeys = [];
  for (var itemList: DynamicValue[] = [], numericValue = 0; numericValue < lengthValue.length; numericValue++) for (var numericValue2 = 0; numericValue2 < state.UserList.length; numericValue2++) lengthValue[numericValue] == state.UserList[numericValue2].key && itemList.push(state.UserList[numericValue2]);
  "right" == fieldValue ? state.AddModelUser(itemList) : "left" == fieldValue && state.DelModelUser(itemList);
  state.targetKeys = itemValue;
}
function ShowModelUser(fieldValue) {
  state.targetKeys = [];
  state.selectDisplayUuid = fieldValue;
  state.addAuthVisible = true;
  state.GetDisplayModelUser();
}
function handleSearch(entryValue, dataValue) {

}
function updateImageIndex(optionValue) {
  state.listIndex = optionValue;
}
function beforeUpload() {
  message.loading({
    content: state.$t("configComponent.uploading"),
    duration: 0
  });
}
function SystemUserList() {
  state.UserList = [];
  userAuthApi.systemDisplayUserList().then(function (response?: DynamicValue) {
    if (isSuccessCode(response.data.code)) {
      var localUserList = response.data.List || response.data.list || [];
      for (var numericValue = 0; numericValue < localUserList.length; numericValue++) {
        var entityRecord: Record<string, DynamicValue> = {
          key: numericValue.toString(),
          title: localUserList[numericValue].name,
          uuid: localUserList[numericValue].uuid,
          Username: localUserList[numericValue].Username,
          chosen: 2 * Math.random() > 1
        };
        state.UserList.push(entityRecord);
      }
    }
  }).finally(function () {
    state.messageShowLoad = false;
    state.refIconLoading = false;
  });
}
function copyFn(inputValue) {
  inputValue = location.protocol + "//" + location.hostname + ":" + location.port + inputValue;
  var createElementValue = document.createElement("input");
  createElementValue.setAttribute("value", inputValue);
  document.body.appendChild(createElementValue);
  createElementValue.select();
  try {
    document.execCommand("copy") && (document.body.removeChild(createElementValue), message.success(state.$t("device.CopySuccess")));
  } catch (localValue: DynamicValue) {
    message.error(state.$t("device.CopyFailed"));
  }
}
function afterUpload(fileValue) {
  if ("done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    message.destroy();
    responseValue.Code == 200 ? (state.modelList[state.listIndex].DisplayImage = responseValue.Path, message.success(state.$t("component.systemImageModel.uploadSuccess"))) : message.error(state.$t("component.systemImageModel.uploadFailed"));
  }
}
function doWhat(resultValue) {
  state.isEditStatus == 0 ? state.addModel(resultValue) : state.editModel();
}
function addModel(event) {
  event.preventDefault();
  state.AddModelForm.validateFields(function (selectedValue?: DynamicValue) {
    if (!selectedValue) {
      var entityRecord = {
          name: state.AddModelForm.getFieldValue("name"),
          description: state.AddModelForm.getFieldValue("description"),
          DisplayType: 2
        },
        fieldValue = state;
      displayModelApi.displayModelAdd(entityRecord).then(function (response) {
        response.data.code == 4002 ? (fieldValue.getModelList(), fieldValue.visible = false, message.success(fieldValue.$t("displayModel3D.AddModelSuccess"), 3)) : response.data.code == 4001 ? message.error(fieldValue.$t("displayModel3D.ModelExist"), 3) : response.data.code == 4003 ? message.error(fieldValue.$t("displayModel3D.AddModelFailed"), 3) : response.data.code == 4005 && message.error(fieldValue.$t("displayModel3D.AppOutCount"), 3);
      });
    }
  });
}
function showEditModel(recordItem, cellValue) {
  state.visible = true;
  state.isEditStatus = 1;
  state.editIndex = cellValue;
  setTimeout(function () {
    state.AddModelForm.setFieldsValue({
      name: recordItem.name,
      uuid: recordItem.uuid,
      description: recordItem.description
    });
  }, 300);
}
function editModel() {
  state.AddModelForm.validateFields(function (rowValue?: DynamicValue) {
    if (!rowValue) {
      var uuidRecord: Record<string, DynamicValue> = {
          uuid: state.AddModelForm.getFieldValue("uuid"),
          updateData: {
            name: state.AddModelForm.getFieldValue("name"),
            description: state.AddModelForm.getFieldValue("description")
          }
        },
        fieldValue = state;
      displayModelApi.displayModelEdit(uuidRecord).then(function (response) {
        if (isSuccessCode(response.data.code)) {
          fieldValue.visible = false;
          for (var numericValue = 0; numericValue < fieldValue.modelList.length; numericValue++) if (fieldValue.modelList[numericValue].uuid == uuidRecord.uuid) {
            fieldValue.modelList[numericValue].name = uuidRecord.updateData.name;
            fieldValue.modelList[numericValue].description = uuidRecord.updateData.description;
            break;
          }
          message.success(fieldValue.$t("displayModel3D.EditModelSuccess"), 3);
        } else response.data.code == 4001 ? message.error(fieldValue.$t("displayModel3D.ModelExist"), 3) : response.data.code == 500 && message.error(fieldValue.$t("displayModel3D.EditModelFailed"), 3);
      });
    }
  });
}
function DelModelUser(lengthValue) {
  for (var secondaryUuidList: DynamicValue[] = [], numericValue = 0; numericValue < lengthValue.length; numericValue++) secondaryUuidList.push(lengthValue[numericValue].uuid);
  var displayuuidRecord: Record<string, DynamicValue> = {
    displayuuid: state.selectDisplayUuid,
    users: secondaryUuidList
  };
  displayModelApi.modelDelUser(displayuuidRecord).finally(function () {
    state.messageShowLoad = false;
    state.refIconLoading = false;
  });
}
function AddModelUser(payloadValue) {
    var displayuuidRecord = {
      displayuuid: state.selectDisplayUuid,
      users: payloadValue
    };
  displayModelApi.modelAddUser(displayuuidRecord).finally(function () {
    state.messageShowLoad = false;
    state.refIconLoading = false;
  });
}
function GetDisplayModelUser() {
    var displayuuidRecord = {
      displayuuid: state.selectDisplayUuid
    };
  displayModelApi.getModelUsers(displayuuidRecord).then(function (response) {
    if (isSuccessCode(response.data.code)) {
      for (var numericValue = 0; numericValue < (response.data.List || []).length; numericValue++) for (var numericValue2 = 0; numericValue2 < state.UserList.length; numericValue2++) (response.data.List || [])[numericValue].suuid == state.UserList[numericValue2].uuid && state.targetKeys.push(state.UserList[numericValue2].key);
    }
  }).finally(function () {
    state.messageShowLoad = false;
    state.refIconLoading = false;
  });
}
function delModel(fieldValue, fieldValue2) {
  confirm({
    title: state.$t("displayModel3D.DelModelConfirm"),
    okText: state.$t("displayModel3D.ConfirmOk"),
    onOk: function () {
      var displayUidRecord: Record<string, DynamicValue> = {
        displayUid: fieldValue
      };
      displayModelApi.displayModelDel(displayUidRecord).then(function (response) {
        isSuccessCode(response.data.code) ? (state.getModelList(), message.success(state.$t("displayModel3D.DelModelSuccess"), 3)) : response.data.code == 2004 ? message.error(state.$t("displayModel3D.modelHavedBind"), 3) : message.error(state.$t("displayModel3D.DelModelFailed"), 3);
      });
    },
    cancelText: state.$t("displayModel3D.ConfirmCancel"),
    onCancel: function () {}
  });
}
function handleCancel() {
  state.visible = false;
}
function getModelList() {
  state.modelList = [];
  state.loading = true;
  displayModelApi.displayModelList({
    DisplayType: 2
  }).then(function (response) {
    if (null != response.data.list) for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
      var resultRecord: DynamicValue = {};
      resultRecord.name = response.data.list[numericValue].name;
      resultRecord.description = response.data.list[numericValue].description;
      resultRecord.uuid = response.data.list[numericValue].displayUid;
      "" == response.data.list[numericValue].DisplayImage ? resultRecord.DisplayImage = "" : resultRecord.DisplayImage = response.data.list[numericValue].DisplayImage;
      state.modelList.push(resultRecord);
      resultRecord = {};
    }
    state.loading = false;
  });
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get editIndex() {return editIndex.value;},
  set editIndex(v: DynamicValue) {editIndex.value = v;},
  get isEditStatus() {return isEditStatus.value;},
  set isEditStatus(v: DynamicValue) {isEditStatus.value = v;},
  get UserList() {return UserList.value;},
  set UserList(v: DynamicValue) {UserList.value = v;},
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
editIndex.value = 0;
isEditStatus.value = 0;
UserList.value = [];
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
onActivated(function () {
  state._hasBeenActivated && (state.modelList = [], state.SystemUserList(), state.getModelList());
  state._hasBeenActivated = true;
});
(() => {
  state.modelList = [];
  state.SystemUserList();
  state.getModelList();
})();
defineExpose(state);</script>
<style src="@/styles/views/device/DigitalTwin.css"></style>
