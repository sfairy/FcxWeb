<template>

<div class="display-model-page view-display-model-list">
  <a-card class="project-list display-model-list-card" :loading="loading" :bordered="false" :title="$t('displayModel.DisplayList')">
    <template #extra><a >
      <a-button type="primary" icon="plus" v-auth:role="'add'" @click="(event) => { visible=true,isEditStatus=0; }">
        {{ $t('displayModel.AddModel') }}</a-button>
      </a></template>
      <a-list :grid="{gutter:16,column:3}" :dataSource="modelList" :pagination="pagination">
        <template #renderItem="{ item, index }">
          <a-list-item>
            <a-card class="display-model-card" id="displayCard" hoverable="">
              <a-card-meta :title="item.name" :description="item.description">
              </a-card-meta>
              <template #cover>
                <vue-hover-mask>
                  <img class="display-model-cover" :src="''==item.DisplayImage?'/static/images/brand/app-cover-default.svg':item.DisplayImage"/>
                  <template #action>
                    <div class="display-model-upload-mask" @click="updateImageIndex(index)">
                      <a-upload :progress="{ type: 'line' }" name="file" :multiple="true" :action="uploadDisPlayUrl+'/'+item.uuid" :showUploadList="false" :beforeUpload="beforeUpload" @change="afterUpload">
                        <a-row>
                          <span class="display-model-upload-icon">
                            <AppIcon name="upload">
                            </AppIcon>
                          </span>
                        </a-row>
                        <a-row>
                          <span class="display-model-upload-text">
                            {{ $t('displayModel.UploadImage') }}</span>
                          </a-row>
                        </a-upload>
                      </div>
                    </template>
                  </vue-hover-mask>
                </template>
                <template #actions>
                  <router-link class="display-model-action" :to="'/DisPlayEditor/'.concat(item.uuid)" target="_blank" v-auth:role="'edit'">
                    <AppIcon name="form">
                    </AppIcon>
                    {{ $t('displayModel.ModelDesign') }}</router-link>
                    <router-link class="display-model-action" :to="'/AppRun/'.concat(item.uuid)" target="_blank">
                      <AppIcon name="play-circle">
                      </AppIcon>
                      {{ $t('displayModel.modelRun') }}</router-link>
                      <a-dropdown>
                        <a class="ant-dropdown-link display-model-action display-model-action-muted" @click="(event) => { event.preventDefault(); }">
                          {{ $t('displayModel.More') }}
                          <AppIcon name="down">
                          </AppIcon>
                        </a>
                        <template #overlay>
                          <a-menu>
                            <a-menu-item>
                              <a class="u-color-565c64-font-size-13px" v-auth:role="'edit'" @click="ShowModelUser(item.uuid)">
                                <icon-font class="u-color-565c64-font-size-15px" type="icon-authority">
                                </icon-font>
                                {{ $t('displayModel.Auth') }}</a>
                              </a-menu-item>
                              <a-menu-item>
                                <a class="u-color-565c64-font-size-13px" v-auth:role="'edit'" @click="copyFn('/#/AppRun/'.concat(item.uuid))">
                                  <AppIcon name="share-alt">
                                  </AppIcon>
                                  {{ $t('displayModel.ModelShare') }}</a>
                                </a-menu-item>
                                <a-menu-item>
                                  <a class="u-color-565c64-font-size-13px" v-auth:role="'edit'" @click="openRuntimeDownloadModal(item)">
                                    <AppIcon name="download">
                                    </AppIcon>
{{ $t('editor.auto.download') }}</a>
                                  </a-menu-item>
                                  <a-menu-item>
                                    <a class="u-color-565c64-font-size-13px" v-auth:role="'edit'" @click="showEditModel(item,index)">
                                      <AppIcon name="edit">
                                      </AppIcon>
                                      {{ $t('displayModel.ModelEdit') }}</a>
                                    </a-menu-item>
                                    <a-menu-item>
                                      <a class="u-color-565c64-font-size-13px" v-auth:role="'delete'" @click="delModel(item.uuid,index)">
                                        <AppIcon name="delete">
                                        </AppIcon>
                                        {{ $t('displayModel.ModelDelete') }}</a>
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
                    <a-modal :title="$t('displayModel.AddModel')" v-model:open="visible">
                      <template #footer>
                        <a-button type="primary" v-auth:role="0===isEditStatus?'add':'edit'" @click="doWhat">
                          {{ $t('displayModel.ModelSure') }}</a-button>
                          <a-button @click="handleCancel">
                            {{ $t('displayModel.ModelCancel') }}</a-button>
                          </template>
                          <a-form ref="__form_ref_AddModelForm" :model="AddModelForm.model"  :label-col="{span:3}" :wrapper-col="{span:18}">
                            <a-form-item :name="'name'" :rules="[{required:true,message:$t('displayModel.ModelName')}]" :label="$t('displayModel.ModelName')">
                              <a-input v-model:value="AddModelForm.model['name']" >
                              </a-input>
                            </a-form-item>
                            <a-form-item :name="'description'" :rules="[{required:true,message:$t('displayModel.ModelDescription')}]" :label="$t('displayModel.ModelDescription')">
                              <a-textarea v-model:value="AddModelForm.model['description']" >
                              </a-textarea>
                            </a-form-item>
                            <a-form-item class="u-display-none" :name="'uuid'" :rules="[{required:false}]" :label="$t('displayModel.ModelDescription')">
                              <a-input v-model:value="AddModelForm.model['uuid']" >
                              </a-input>
                            </a-form-item>
                          </a-form>
                        </a-modal>
                        <a-modal :footer="null" :width="620" wrapClassName="display-auth-transfer-modal" :title="$t('displayModel.AuthManage')" :bodyStyle="{height:'450px'}" v-model:open="addAuthVisible">
                          <a-transfer :listStyle="{height:'400px',width:'220px'}" :titles="[$t('displayModel.UserList'),$t('displayModel.AuthUserList')]" :data-source="UserList" show-search="" :filter-option="filterOption" :target-keys="targetKeys" :render="function(value){return value.title;}" @change="handleChange" @search="handleSearch">
                          </a-transfer>
                        </a-modal>
                        <a-modal :title="$t('editor.auto.downloadToLvglButton')" :confirm-loading="runtimeDownloading" :ok-text="$t('editor.auto.downloadUpgrade')" :cancel-text="$t('editor.auto.cancel')" width="720px" v-model:open="runtimeDownloadVisible" @ok="downloadRuntimeApp">
                          <a-form :label-col="{span:4}" :wrapper-col="{span:18}">
                            <a-form-item :label="$t('editor.auto.runtimeAccount')">
                              <a-input :placeholder="$t('editor.auto.authorizedUsernamePlaceholder')" v-model:value="runtimeCredential.username">
                              </a-input>
                            </a-form-item>
                            <a-form-item :label="$t('editor.auto.runtimePassword')">
                              <a-input-password :placeholder="$t('editor.auto.runtimePasswordPlaceholder')" v-model:value="runtimeCredential.password">
                              </a-input-password>
                            </a-form-item>
                            <a-form-item :label="$t('editor.auto.targetBoard')">
                              <a-button size="small" icon="reload" :loading="runtimeSearching" @click="discoverRuntimeDevices">
{{ $t('editor.auto.searchAgain') }}</a-button>
                                <span class="runtime-download-hint">
{{ $t('editor.auto.selectOneOrMoreOnlineBoards') }}</span>
                                </a-form-item>
                              </a-form>
                              <a-table size="small" rowKey="ip" :pagination="false" :loading="runtimeSearching" :columns="runtimeDeviceColumns" :dataSource="runtimeDevices" :row-selection="{selectedRowKeys:runtimeSelectedKeys,onChange:onRuntimeDeviceSelect}">
                              </a-table>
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
defineOptions({ name: "DisplayModelList" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const VueHoverMask = VueHoverMaskComponent;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_AddModelForm = ref(null);
const __form_ref_form = ref(null);
const AddModelForm = createLegacyForm({ formRef: __form_ref_AddModelForm }) as unknown as Record<string, DynamicValue>;
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const editIndex = ref(undefined);
const isEditStatus = ref(undefined);
const UserList = ref(undefined);
const targetKeys = ref(undefined);
const selectDisplayUuid = ref(undefined);
const showSearch = ref(undefined);
const addAuthVisible = ref(undefined);
const runtimeDownloadVisible = ref(undefined);
const runtimeSearching = ref(undefined);
const runtimeDownloading = ref(undefined);
const runtimeDownloadApp = ref(undefined);
const runtimeDevices = ref(undefined);
const runtimeSelectedKeys = ref(undefined);
const runtimeCredential = ref(undefined);
const runtimeDeviceColumns = ref(undefined);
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
    content: state.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    duration: 0
  });
}
function SystemUserList() {
  state.UserList = [];
  state.messageShowLoad = true;
  userAuthApi.systemDisplayUserList().then(function (response?: DynamicValue) {
    var displayUsers = Array.isArray(response?.data?.List) ? response.data.List : [];
    if (isSuccessCode(response?.data?.code)) for (var numericValue = 0; numericValue < displayUsers.length; numericValue++) {
      var entityRecord: Record<string, DynamicValue> = {
        key: numericValue.toString(),
        title: displayUsers[numericValue].name,
        uuid: displayUsers[numericValue].uuid,
        Username: displayUsers[numericValue].Username,
        chosen: 2 * Math.random() > 1
      };
      state.UserList.push(entityRecord);
    }
  }).finally(function () {
    state.messageShowLoad = false;
    state.refIconLoading = false;
  });
}
function copyFn(resultValue) {
  resultValue = location.protocol + "//" + location.hostname + ":" + location.port + resultValue;
  var createElementValue = document.createElement("input");
  createElementValue.setAttribute("value", resultValue);
  document.body.appendChild(createElementValue);
  createElementValue.select();
  try {
    document.execCommand("copy") && (document.body.removeChild(createElementValue), message.success(state.$t("device.CopySuccess")));
  } catch (localValue: DynamicValue) {
    message.error(state.$t("device.CopyFailed"));
  }
}
function openRuntimeDownloadModal(cellValue) {
  state.runtimeDownloadApp = cellValue;
  state.runtimeDownloadVisible = true;
  state.discoverRuntimeDevices();
}
function discoverRuntimeDevices() {
  state.runtimeSearching = true;
  displayModelApi.discoverLvglRuntimeDevices({}).then(function (response) {
    var selectedValue = response.data.devices || response.data.Devices || [];
    state.runtimeDevices = selectedValue;
    var derivedList = selectedValue.map(function (entryItem?: DynamicValue) {
      return entryItem.ip;
    });
    state.runtimeSelectedKeys = state.runtimeSelectedKeys.filter(function (entryItem) {
      return -1 !== derivedList.indexOf(entryItem);
    });
    selectedValue.length === 1 && state.runtimeSelectedKeys.length === 0 && (state.runtimeSelectedKeys = [selectedValue[0].ip]);
    selectedValue.length === 0 && message.warning(t('editor.auto.noOnlineLvglBoards'), 3);
  }).catch(function () {
    message.error(t('editor.auto.lvglBoardSearchFailed'), 3);
  }).finally(function () {
    state.runtimeSearching = false;
  });
}
function onRuntimeDeviceSelect(rowValue) {
  state.runtimeSelectedKeys = rowValue;
}
function downloadRuntimeApp() {
  if (state.runtimeDownloadApp && state.runtimeDownloadApp.uuid) {
    var derivedList = state.runtimeSelectedKeys.slice();
    if (derivedList.length !== 0) {
      if (state.runtimeCredential.username && state.runtimeCredential.password) {
          var endpointMap = state.$store && state.$store.state && state.$store.state.setting && state.$store.state.setting.lang || "CN",
          derivedList2 = derivedList.map(function (entryItem) {
            return displayModelApi.downloadDisplayModelToRuntime({
              displayUid: state.runtimeDownloadApp.uuid,
              targetIp: entryItem,
              username: state.runtimeCredential.username,
              password: state.runtimeCredential.password,
              language: endpointMap
            });
          });
        state.runtimeDownloading = true;
        message.loading({
          content: t('editor.auto.lvglDownloadingMessage'),
          duration: 0
        });
        Promise.all(derivedList2).then(function (findValue?: DynamicValue) {
          message.destroy();
          var findValue2 = findValue.find(function (entryItem) {
            return !isSuccessCode(entryItem.data.code);
          });
          findValue2 ? message.error(findValue2.data.msg || t('editor.auto.lvglDownloadUpgradeFailed'), 3) : (state.runtimeDownloadVisible = false, message.success(t('editor.auto.lvglRuntimeUpdated'), 3));
        }).catch(function () {
          message.destroy();
          message.error(t('editor.auto.lvglDownloadUpgradeFailed'), 3);
        }).finally(function () {
          state.runtimeDownloading = false;
        });
      } else message.error(t('editor.auto.runtimePasswordRequired'), 3);
    } else message.error(t('editor.auto.selectLvglBoardHint'), 3);
  } else message.error(t('editor.auto.selectDownloadAppHint'), 3);
}
function afterUpload(fileValue) {
  if ("done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    message.destroy();
    responseValue.Code == 200 ? (state.modelList[state.listIndex].DisplayImage = responseValue.Path, message.success(state.$t("component.systemImageModel.uploadSuccess"))) : message.error(state.$t("component.systemImageModel.uploadFailed"));
  }
}
function doWhat(payloadValue) {
  state.isEditStatus == 0 ? state.addModel(payloadValue) : state.editModel();
}
function addModel(event) {
  event.preventDefault();
  state.AddModelForm.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var entityRecord = {
          name: state.AddModelForm.getFieldValue("name"),
          description: state.AddModelForm.getFieldValue("description"),
          DisplayType: 1
        },
        fieldValue2 = state;
      displayModelApi.displayModelAdd(entityRecord).then(function (response) {
        response.data.code == 4002 ? (fieldValue2.getModelList(), fieldValue2.visible = false, message.success(fieldValue2.$t("displayModel.AddModelSuccess"), 3)) : response.data.code == 4001 ? message.error(fieldValue2.$t("displayModel.ModelExist"), 3) : response.data.code == 4003 ? message.error(fieldValue2.$t("displayModel.AddModelFailed"), 3) : response.data.code == 4005 && message.error(fieldValue2.$t("displayModel.AppOutCount"), 3);
      });
    }
  });
}
function showEditModel(recordItem, fieldValue) {
  state.visible = true;
  state.isEditStatus = 1;
  state.editIndex = fieldValue;
  setTimeout(function () {
    state.AddModelForm.setFieldsValue({
      name: recordItem.name,
      uuid: recordItem.uuid,
      description: recordItem.description
    });
  }, 300);
}
function editModel() {
  state.AddModelForm.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var uuidRecord: Record<string, DynamicValue> = {
          uuid: state.AddModelForm.getFieldValue("uuid"),
          updateData: {
            name: state.AddModelForm.getFieldValue("name"),
            description: state.AddModelForm.getFieldValue("description")
          }
        },
        fieldValue2 = state;
      displayModelApi.displayModelEdit(uuidRecord).then(function (response) {
        if (isSuccessCode(response.data.code)) {
          fieldValue2.visible = false;
          for (var numericValue = 0; numericValue < fieldValue2.modelList.length; numericValue++) if (fieldValue2.modelList[numericValue].uuid == uuidRecord.uuid) {
            fieldValue2.modelList[numericValue].name = uuidRecord.updateData.name;
            fieldValue2.modelList[numericValue].description = uuidRecord.updateData.description;
            break;
          }
          message.success(fieldValue2.$t("displayModel.EditModelSuccess"), 3);
        } else response.data.code == 4001 ? message.error(fieldValue2.$t("displayModel.ModelExist"), 3) : response.data.code == 500 && message.error(fieldValue2.$t("displayModel.EditModelFailed"), 3);
      });
    }
  });
}
function DelModelUser(lengthValue) {
    var secondaryUuidList: DynamicValue[] = [];
  state.messageShowLoad = true;
  for (var numericValue = 0; numericValue < lengthValue.length; numericValue++) secondaryUuidList.push(lengthValue[numericValue].uuid);
  var displayuuidRecord: Record<string, DynamicValue> = {
    displayuuid: state.selectDisplayUuid,
    users: secondaryUuidList
  };
  displayModelApi.modelDelUser(displayuuidRecord).finally(function () {
    state.messageShowLoad = false;
    state.refIconLoading = false;
  });
}
function AddModelUser(fieldValue) {
    var displayuuidRecord = {
      displayuuid: state.selectDisplayUuid,
      users: fieldValue
    };
  state.messageShowLoad = true;
  displayModelApi.modelAddUser(displayuuidRecord).finally(function () {
    state.messageShowLoad = false;
    state.refIconLoading = false;
  });
}
function GetDisplayModelUser(fieldValue) {
    var displayuuidRecord = {
      displayuuid: state.selectDisplayUuid
    };
  state.messageShowLoad = true;
  displayModelApi.getModelUsers(displayuuidRecord).then(function (response) {
    if (isSuccessCode(response?.data?.code)) {
      var modelUsers = Array.isArray(response.data.List) ? response.data.List : [];
      var knownUsers = Array.isArray(state.UserList) ? state.UserList : [];
      for (var numericValue = 0; numericValue < modelUsers.length; numericValue++) for (var numericValue2 = 0; numericValue2 < knownUsers.length; numericValue2++) modelUsers[numericValue].suuid == knownUsers[numericValue2].uuid && state.targetKeys.push(knownUsers[numericValue2].key);
    }
  }).finally(function () {
    state.messageShowLoad = false;
    state.refIconLoading = false;
  });
}
function delModel(fieldValue, fieldValue2) {
  confirm({
    title: state.$t("displayModel.DelModelConfirm"),
    okText: state.$t("displayModel.ConfirmOk"),
    onOk: function () {
      var displayUidRecord: Record<string, DynamicValue> = {
        displayUid: fieldValue
      };
      displayModelApi.displayModelDel(displayUidRecord).then(function (response) {
        isSuccessCode(response.data.code) ? (state.getModelList(), message.success(state.$t("displayModel.DelModelSuccess"), 3)) : response.data.code == 2004 ? message.error(state.$t("displayModel.modelHavedBind"), 3) : message.error(state.$t("displayModel.DelModelFailed"), 3);
      });
    },
    cancelText: state.$t("displayModel.ConfirmCancel"),
    onCancel: function () {}
  });
}
function handleCancel(fieldValue) {
  state.visible = false;
}
function getModelList() {
  state.modelList = [];
  state.loading = true;
  displayModelApi.displayModelList({
    DisplayType: 1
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
  get runtimeDownloadVisible() {return runtimeDownloadVisible.value;},
  set runtimeDownloadVisible(v: DynamicValue) {runtimeDownloadVisible.value = v;},
  get runtimeSearching() {return runtimeSearching.value;},
  set runtimeSearching(v: DynamicValue) {runtimeSearching.value = v;},
  get runtimeDownloading() {return runtimeDownloading.value;},
  set runtimeDownloading(v: DynamicValue) {runtimeDownloading.value = v;},
  get runtimeDownloadApp() {return runtimeDownloadApp.value;},
  set runtimeDownloadApp(v: DynamicValue) {runtimeDownloadApp.value = v;},
  get runtimeDevices() {return runtimeDevices.value;},
  set runtimeDevices(v: DynamicValue) {runtimeDevices.value = v;},
  get runtimeSelectedKeys() {return runtimeSelectedKeys.value;},
  set runtimeSelectedKeys(v: DynamicValue) {runtimeSelectedKeys.value = v;},
  get runtimeCredential() {return runtimeCredential.value;},
  set runtimeCredential(v: DynamicValue) {runtimeCredential.value = v;},
  get runtimeDeviceColumns() {return runtimeDeviceColumns.value;},
  set runtimeDeviceColumns(v: DynamicValue) {runtimeDeviceColumns.value = v;},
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
  get form() {return form;},
  filterOption: filterOption,
  handleChange: handleChange,
  ShowModelUser: ShowModelUser,
  handleSearch: handleSearch,
  updateImageIndex: updateImageIndex,
  beforeUpload: beforeUpload,
  SystemUserList: SystemUserList,
  copyFn: copyFn,
  openRuntimeDownloadModal: openRuntimeDownloadModal,
  discoverRuntimeDevices: discoverRuntimeDevices,
  onRuntimeDeviceSelect: onRuntimeDeviceSelect,
  downloadRuntimeApp: downloadRuntimeApp,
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
runtimeDownloadVisible.value = false;
runtimeSearching.value = false;
runtimeDownloading.value = false;
runtimeDownloadApp.value = null;
runtimeDevices.value = [];
runtimeSelectedKeys.value = [];
runtimeCredential.value = {
  username: "",
  password: ""
};
runtimeDeviceColumns.value = [{
  title: t('editor.auto.name'),
  dataIndex: "name"
}, {
  title: "IP",
  dataIndex: "ip"
}, {
  title: t('editor.auto.version'),
  dataIndex: "version"
}, {
  title: t('editor.auto.type'),
  dataIndex: "device"
}];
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
onMounted(function () {

});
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
<style src="@/styles/views/device/DisplayModelList.css"></style>
