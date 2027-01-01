<template>

<div class="digital-twin-page">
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
                  <img class="digital-twin-cover" :src="''==slotScope.DisplayImage?'/static/images/appDefaultCover.svg':slotScope.DisplayImage"/>
                  <template #action>
                    <div class="digital-twin-upload-mask" @click="updateImageIndex(slotData)">
                      <a-upload progress="line" name="file" :multiple="true" :action="uploadDisPlayUrl+'/'+slotScope.uuid" :showUploadList="false" :beforeUpload="beforeUpload" @change="afterUpload">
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
                              <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="ShowModelUser(slotScope.uuid)">
                                <icon-font style="color: #565c64; font-size: 15px" type="icon-authority">
                                </icon-font>
                                {{ $t('displayModel3D.Auth') }}</a>
                              </a-menu-item>
                              <a-menu-item>
                                <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="copyFn('/#/DisPlay3DRunApp/'.concat(slotScope.uuid))">
                                  <AppIcon name="share-alt">
                                  </AppIcon>
                                  {{ $t('displayModel3D.ModelShare') }}</a>
                                </a-menu-item>
                                <a-menu-item>
                                  <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="showEditModel(slotScope,slotData)">
                                    <AppIcon name="edit">
                                    </AppIcon>
                                    {{ $t('displayModel3D.ModelEdit') }}</a>
                                  </a-menu-item>
                                  <a-menu-item>
                                    <a style="color: #565c64; font-size: 13px" v-auth:role="'delete'" @click="delModel(slotScope.uuid,slotData)">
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
                          <a-form-item :name="'uuid'" :rules="[{required:false}]" style="display: none" :label="$t('displayModel3D.ModelDescription')">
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
defineOptions({ name: "ISM3DAppList" });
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
function filterOption(fieldValueSecondary, descriptionValue) {
  return descriptionValue.description.indexOf(fieldValueSecondary) > -1;
}
function handleChange(itemValue, currentValue, lengthValue) {
  sfcVm.targetKeys = [];
  for (var itemList: DynamicValue[] = [], numericValue = 0; numericValue < lengthValue.length; numericValue++) for (var numericValueSecondary = 0; numericValueSecondary < sfcVm.UserList.length; numericValueSecondary++) lengthValue[numericValue] == sfcVm.UserList[numericValueSecondary].key && itemList.push(sfcVm.UserList[numericValueSecondary]);
  "right" == currentValue ? sfcVm.AddModelUser(itemList) : "left" == currentValue && sfcVm.DelModelUser(itemList);
  sfcVm.targetKeys = itemValue;
}
function ShowModelUser(fieldValue) {
  sfcVm.targetKeys = [];
  sfcVm.selectDisplayUuid = fieldValue;
  sfcVm.addAuthVisible = true;
  sfcVm.GetDisplayModelUser();
}
function handleSearch(entryValue, dataValue) {

}
function updateImageIndex(optionValue) {
  sfcVm.listIndex = optionValue;
}
function beforeUpload() {
  __message.loading({
    content: sfcVm.$t("configComponent.uploading"),
    duration: 0
  });
}
function SystemUserList() {
  var componentInstance = sfcVm;
  componentInstance.UserList = [];
  userAuthApi.systemDisplayUserList().then(function (response?: DynamicValue) {
    if (response.data.code == 0) {
      var localUserList = response.data.List || response.data.list || [];
      for (var numericValueTertiary = 0; numericValueTertiary < localUserList.length; numericValueTertiary++) {
        var entityRecord: Record<string, DynamicValue> = {
          key: numericValueTertiary.toString(),
          title: localUserList[numericValueTertiary].name,
          uuid: localUserList[numericValueTertiary].uuid,
          Username: localUserList[numericValueTertiary].Username,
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
    document.execCommand("copy") && (document.body.removeChild(createElementValue), __message.success(sfcVm.$t("device.CopySuccess")));
  } catch (localValue: DynamicValue) {
    __message.error(sfcVm.$t("device.CopyFailed"));
  }
}
function afterUpload(fileValue) {
  if ("done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    __message.destroy();
    responseValue.Code == 200 ? (sfcVm.modelList[sfcVm.listIndex].DisplayImage = responseValue.Path, __message.success(sfcVm.$t("component.systemImageModel.uploadSuccess"))) : __message.error(sfcVm.$t("component.systemImageModel.uploadFailed"));
  }
}
function doWhat(resultValue) {
  sfcVm.isEditStatus == 0 ? sfcVm.addModel(resultValue) : sfcVm.editModel();
}
function addModel(event) {
  var componentInstanceSecondary = sfcVm;
  event.preventDefault();
  sfcVm.AddModelForm.validateFields(function (selectedValue?: DynamicValue) {
    if (!selectedValue) {
      var entityRecordSecondary: Record<string, DynamicValue> = {
          name: componentInstanceSecondary.AddModelForm.getFieldValue("name"),
          description: componentInstanceSecondary.AddModelForm.getFieldValue("description"),
          DisplayType: 2
        },
        currentValueSecondary = componentInstanceSecondary;
      displayModelApi.displayModelAdd(entityRecordSecondary).then(function (responseSecondary?: DynamicValue) {
        responseSecondary.data.code == 4002 ? (currentValueSecondary.getModelList(), currentValueSecondary.visible = false, __message.success(currentValueSecondary.$t("displayModel3D.AddModelSuccess"), 3)) : responseSecondary.data.code == 4001 ? __message.error(currentValueSecondary.$t("displayModel3D.ModelExist"), 3) : responseSecondary.data.code == 4003 ? __message.error(currentValueSecondary.$t("displayModel3D.AddModelFailed"), 3) : responseSecondary.data.code == 4005 && __message.error(currentValueSecondary.$t("displayModel3D.AppOutCount"), 3);
      });
    }
  });
}
function showEditModel(recordItem, cellValue) {
  sfcVm.visible = true;
  sfcVm.isEditStatus = 1;
  sfcVm.editIndex = cellValue;
  var componentInstanceTertiary = sfcVm;
  setTimeout(function () {
    componentInstanceTertiary.AddModelForm.setFieldsValue({
      name: recordItem.name,
      uuid: recordItem.uuid,
      description: recordItem.description
    });
  }, 300);
}
function editModel() {
  var componentInstanceQuaternary = sfcVm;
  sfcVm.AddModelForm.validateFields(function (rowValue?: DynamicValue) {
    if (!rowValue) {
      var uuidRecord: Record<string, DynamicValue> = {
          uuid: componentInstanceQuaternary.AddModelForm.getFieldValue("uuid"),
          updateData: {
            name: componentInstanceQuaternary.AddModelForm.getFieldValue("name"),
            description: componentInstanceQuaternary.AddModelForm.getFieldValue("description")
          }
        },
        currentValueTertiary = componentInstanceQuaternary;
      displayModelApi.displayModelEdit(uuidRecord).then(function (responseTertiary?: DynamicValue) {
        if (responseTertiary.data.code == 200) {
          currentValueTertiary.visible = false;
          for (var numericValueQuaternary = 0; numericValueQuaternary < currentValueTertiary.modelList.length; numericValueQuaternary++) if (currentValueTertiary.modelList[numericValueQuaternary].uuid == uuidRecord.uuid) {
            currentValueTertiary.modelList[numericValueQuaternary].name = uuidRecord.updateData.name;
            currentValueTertiary.modelList[numericValueQuaternary].description = uuidRecord.updateData.description;
            break;
          }
          __message.success(currentValueTertiary.$t("displayModel3D.EditModelSuccess"), 3);
        } else responseTertiary.data.code == 4001 ? __message.error(currentValueTertiary.$t("displayModel3D.ModelExist"), 3) : responseTertiary.data.code == 500 && __message.error(currentValueTertiary.$t("displayModel3D.EditModelFailed"), 3);
      });
    }
  });
}
function DelModelUser(lengthValueSecondary) {
  for (var componentInstanceQuinary = sfcVm, itemListSecondary: DynamicValue[] = [], numericValueQuinary = 0; numericValueQuinary < lengthValueSecondary.length; numericValueQuinary++) itemListSecondary.push(lengthValueSecondary[numericValueQuinary].uuid);
  var displayuuidRecord: Record<string, DynamicValue> = {
    displayuuid: sfcVm.selectDisplayUuid,
    users: itemListSecondary
  };
  displayModelApi.modelDelUser(displayuuidRecord).finally(function () {
    componentInstanceQuinary.messageShowLoad = false;
    componentInstanceQuinary.refIconLoading = false;
  });
}
function AddModelUser(payloadValue) {
  var componentInstanceSenary = sfcVm,
    displayuuidRecordSecondary: Record<string, DynamicValue> = {
      displayuuid: sfcVm.selectDisplayUuid,
      users: payloadValue
    };
  displayModelApi.modelAddUser(displayuuidRecordSecondary).finally(function () {
    componentInstanceSenary.messageShowLoad = false;
    componentInstanceSenary.refIconLoading = false;
  });
}
function GetDisplayModelUser() {
  var componentInstanceSeptenary = sfcVm,
    displayuuidRecordTertiary: Record<string, DynamicValue> = {
      displayuuid: sfcVm.selectDisplayUuid
    };
  displayModelApi.getModelUsers(displayuuidRecordTertiary).then(function (responseQuaternary?: DynamicValue) {
    if (responseQuaternary.data.code == 200) {
      for (var numericValueSenary = 0; numericValueSenary < (responseQuaternary.data.List || []).length; numericValueSenary++) for (var numericValueSeptenary = 0; numericValueSeptenary < componentInstanceSeptenary.UserList.length; numericValueSeptenary++) (responseQuaternary.data.List || [])[numericValueSenary].suuid == componentInstanceSeptenary.UserList[numericValueSeptenary].uuid && componentInstanceSeptenary.targetKeys.push(componentInstanceSeptenary.UserList[numericValueSeptenary].key);
    }
  }).finally(function () {
    componentInstanceSeptenary.messageShowLoad = false;
    componentInstanceSeptenary.refIconLoading = false;
  });
}
function delModel(fieldValueTertiary, fieldValueQuaternary) {
  var componentInstanceOctonary = sfcVm;
  __confirm({
    title: componentInstanceOctonary.$t("displayModel3D.DelModelConfirm"),
    okText: componentInstanceOctonary.$t("displayModel3D.ConfirmOk"),
    onOk: function () {
      var displayUidRecord: Record<string, DynamicValue> = {
        displayUid: fieldValueTertiary
      };
      displayModelApi.displayModelDel(displayUidRecord).then(function (responseQuinary?: DynamicValue) {
        responseQuinary.data.code == 200 ? (componentInstanceOctonary.getModelList(), __message.success(componentInstanceOctonary.$t("displayModel3D.DelModelSuccess"), 3)) : responseQuinary.data.code == 2004 ? __message.error(componentInstanceOctonary.$t("displayModel3D.modelHavedBind"), 3) : __message.error(componentInstanceOctonary.$t("displayModel3D.DelModelFailed"), 3);
      });
    },
    cancelText: componentInstanceOctonary.$t("displayModel3D.ConfirmCancel"),
    onCancel: function () {}
  });
}
function handleCancel() {
  sfcVm.visible = false;
}
function getModelList() {
  sfcVm.modelList = [];
  var componentInstanceNonary = sfcVm;
  sfcVm.loading = true;
  displayModelApi.displayModelList({
    DisplayType: 2
  }).then(function (responseSenary?: DynamicValue) {
    if (null != responseSenary.data.list) for (var numericValueOctonary = 0; numericValueOctonary < responseSenary.data.list.length; numericValueOctonary++) {
      var resultRecord: DynamicValue = {};
      resultRecord.name = responseSenary.data.list[numericValueOctonary].name;
      resultRecord.description = responseSenary.data.list[numericValueOctonary].description;
      resultRecord.uuid = responseSenary.data.list[numericValueOctonary].displayUid;
      "" == responseSenary.data.list[numericValueOctonary].DisplayImage ? resultRecord.DisplayImage = "" : resultRecord.DisplayImage = responseSenary.data.list[numericValueOctonary].DisplayImage;
      componentInstanceNonary.modelList.push(resultRecord);
      resultRecord = {};
    }
    componentInstanceNonary.loading = false;
  });
}
const __state: Record<string, DynamicValue> = {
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
  sfcVm._hasBeenActivated && (sfcVm.modelList = [], sfcVm.SystemUserList(), sfcVm.getModelList());
  sfcVm._hasBeenActivated = true;
});
(() => {
  sfcVm.modelList = [];
  sfcVm.SystemUserList();
  sfcVm.getModelList();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/device/DigitalTwin.css"></style>
