<template>

<div class="display-model-page">
  <a-card class="project-list display-model-list-card" :loading="loading" :bordered="false" :title="$t('displayModel.DisplayList')">
    <template #extra><a >
      <a-button type="primary" icon="plus" v-auth:role="'add'" @click="(event) => { visible=true,isEditStatus=0; }">
        {{ $t('displayModel.AddModel') }}</a-button>
      </a></template>
      <a-list :grid="{gutter:16,column:3}" :dataSource="modelList" :pagination="pagination">
        <template #renderItem="slotScope, slotData">
          <a-list-item>
            <a-card class="display-model-card" id="displayCard" hoverable="">
              <a-card-meta :title="slotScope.name" :description="slotScope.description">
              </a-card-meta>
              <template #cover>
                <vue-hover-mask>
                  <img class="display-model-cover" :src="''==slotScope.DisplayImage?'/static/images/appDefaultCover.svg':slotScope.DisplayImage"/>
                  <template #action>
                    <div class="display-model-upload-mask" @click="updateImageIndex(slotData)">
                      <a-upload progress="line" name="file" :multiple="true" :action="uploadDisPlayUrl+'/'+slotScope.uuid" :showUploadList="false" :beforeUpload="beforeUpload" @change="afterUpload">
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
                  <router-link class="display-model-action" :to="'/DisPlayEditor/'.concat(slotScope.uuid)" target="_blank" v-auth:role="'edit'">
                    <AppIcon name="form">
                    </AppIcon>
                    {{ $t('displayModel.ModelDesign') }}</router-link>
                    <router-link class="display-model-action" :to="'/AppRun/'.concat(slotScope.uuid)" target="_blank">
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
                              <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="ShowModelUser(slotScope.uuid)">
                                <icon-font style="color: #565c64; font-size: 15px" type="icon-authority">
                                </icon-font>
                                {{ $t('displayModel.Auth') }}</a>
                              </a-menu-item>
                              <a-menu-item>
                                <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="copyFn('/#/AppRun/'.concat(slotScope.uuid))">
                                  <AppIcon name="share-alt">
                                  </AppIcon>
                                  {{ $t('displayModel.ModelShare') }}</a>
                                </a-menu-item>
                                <a-menu-item>
                                  <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="openRuntimeDownloadModal(slotScope)">
                                    <AppIcon name="download">
                                    </AppIcon>
                                    下载</a>
                                  </a-menu-item>
                                  <a-menu-item>
                                    <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="showEditModel(slotScope,slotData)">
                                      <AppIcon name="edit">
                                      </AppIcon>
                                      {{ $t('displayModel.ModelEdit') }}</a>
                                    </a-menu-item>
                                    <a-menu-item>
                                      <a style="color: #565c64; font-size: 13px" v-auth:role="'delete'" @click="delModel(slotScope.uuid,slotData)">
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
                            <a-form-item :name="'uuid'" :rules="[{required:false}]" style="display: none" :label="$t('displayModel.ModelDescription')">
                              <a-input v-model:value="AddModelForm.model['uuid']" >
                              </a-input>
                            </a-form-item>
                          </a-form>
                        </a-modal>
                        <a-modal :footer="null" :width="620" wrapClassName="display-auth-transfer-modal" :title="$t('displayModel.AuthManage')" :bodyStyle="{height:'450px'}" v-model:open="addAuthVisible">
                          <a-transfer :listStyle="{height:'400px',width:'220px'}" :titles="[$t('displayModel.UserList'),$t('displayModel.AuthUserList')]" :data-source="UserList" show-search="" :filter-option="filterOption" :target-keys="targetKeys" :render="function(value){return value.title;}" @change="handleChange" @search="handleSearch">
                          </a-transfer>
                        </a-modal>
                        <a-modal title="下载到LVGL运行时" :confirm-loading="runtimeDownloading" ok-text="下载/升级" cancel-text="取消" width="720px" v-model:open="runtimeDownloadVisible" @ok="downloadRuntimeApp">
                          <a-form :label-col="{span:4}" :wrapper-col="{span:18}">
                            <a-form-item label="运行账号">
                              <a-input placeholder="请输入已授权当前应用的用户名" v-model:value="runtimeCredential.username">
                              </a-input>
                            </a-form-item>
                            <a-form-item label="运行密码">
                              <a-input-password placeholder="请输入运行账号密码" v-model:value="runtimeCredential.password">
                              </a-input-password>
                            </a-form-item>
                            <a-form-item label="目标板子">
                              <a-button size="small" icon="reload" :loading="runtimeSearching" @click="discoverRuntimeDevices">
                                重新搜索</a-button>
                                <span class="runtime-download-hint">
                                  可选择一块或多块在线板子</span>
                                </a-form-item>
                              </a-form>
                              <a-table size="small" rowKey="ip" :pagination="false" :loading="runtimeSearching" :columns="runtimeDeviceColumns" :dataSource="runtimeDevices" :row-selection="{selectedRowKeys:runtimeSelectedKeys,onChange:onRuntimeDeviceSelect}">
                              </a-table>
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
defineOptions({ name: "DisplayModelList" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const VueHoverMask = VueHoverMaskComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_AddModelForm = __ref(null);
const __form_ref_form = __ref(null);
const AddModelForm = __createLegacyForm({ formRef: __form_ref_AddModelForm }) as unknown as Record<string, DynamicValue>;
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const editIndex = __ref(undefined);
const isEditStatus = __ref(undefined);
const UserList = __ref(undefined);
const mockData = __ref(undefined);
const targetKeys = __ref(undefined);
const selectDisplayUuid = __ref(undefined);
const showSearch = __ref(undefined);
const addAuthVisible = __ref(undefined);
const runtimeDownloadVisible = __ref(undefined);
const runtimeSearching = __ref(undefined);
const runtimeDownloading = __ref(undefined);
const runtimeDownloadApp = __ref(undefined);
const runtimeDevices = __ref(undefined);
const runtimeSelectedKeys = __ref(undefined);
const runtimeCredential = __ref(undefined);
const runtimeDeviceColumns = __ref(undefined);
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
    content: sfcVm.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    duration: 0
  });
}
function SystemUserList() {
  var componentInstance = sfcVm;
  componentInstance.UserList = [];
  sfcVm.messageShowLoad = true;
  userAuthApi.systemDisplayUserList().then(function (response?: DynamicValue) {
    var displayUsers = Array.isArray(response?.data?.List) ? response.data.List : [];
    if (response?.data?.code == 0) for (var numericValueTertiary = 0; numericValueTertiary < displayUsers.length; numericValueTertiary++) {
      var entityRecord: Record<string, DynamicValue> = {
        key: numericValueTertiary.toString(),
        title: displayUsers[numericValueTertiary].name,
        uuid: displayUsers[numericValueTertiary].uuid,
        Username: displayUsers[numericValueTertiary].Username,
        chosen: 2 * Math.random() > 1
      };
      componentInstance.UserList.push(entityRecord);
    }
  }).finally(function () {
    componentInstance.messageShowLoad = false;
    componentInstance.refIconLoading = false;
  });
}
function copyFn(resultValue) {
  resultValue = location.protocol + "//" + location.hostname + ":" + location.port + resultValue;
  var createElementValue = document.createElement("input");
  createElementValue.setAttribute("value", resultValue);
  document.body.appendChild(createElementValue);
  createElementValue.select();
  try {
    document.execCommand("copy") && (document.body.removeChild(createElementValue), __message.success(sfcVm.$t("device.CopySuccess")));
  } catch (localValue: DynamicValue) {
    __message.error(sfcVm.$t("device.CopyFailed"));
  }
}
function openRuntimeDownloadModal(cellValue) {
  sfcVm.runtimeDownloadApp = cellValue;
  sfcVm.runtimeDownloadVisible = true;
  sfcVm.discoverRuntimeDevices();
}
function discoverRuntimeDevices() {
  var componentInstanceSecondary = sfcVm;
  sfcVm.runtimeSearching = true;
  displayModelApi.discoverLvglRuntimeDevices({}).then(function (responseSecondary?: DynamicValue) {
    var selectedValue = responseSecondary.data.devices || responseSecondary.data.Devices || [];
    componentInstanceSecondary.runtimeDevices = selectedValue;
    var derivedList = selectedValue.map(function (entryItem?: DynamicValue) {
      return entryItem.ip;
    });
    componentInstanceSecondary.runtimeSelectedKeys = componentInstanceSecondary.runtimeSelectedKeys.filter(function (entryItemSecondary?: DynamicValue) {
      return -1 !== derivedList.indexOf(entryItemSecondary);
    });
    selectedValue.length === 1 && componentInstanceSecondary.runtimeSelectedKeys.length === 0 && (componentInstanceSecondary.runtimeSelectedKeys = [selectedValue[0].ip]);
    selectedValue.length === 0 && __message.warning("未搜索到在线的LVGL运行时板子", 3);
  }).catch(function () {
    __message.error("搜索LVGL运行时板子失败", 3);
  }).finally(function () {
    componentInstanceSecondary.runtimeSearching = false;
  });
}
function onRuntimeDeviceSelect(rowValue) {
  sfcVm.runtimeSelectedKeys = rowValue;
}
function downloadRuntimeApp() {
  if (sfcVm.runtimeDownloadApp && sfcVm.runtimeDownloadApp.uuid) {
    var derivedListSecondary = sfcVm.runtimeSelectedKeys.slice();
    if (derivedListSecondary.length !== 0) {
      if (sfcVm.runtimeCredential.username && sfcVm.runtimeCredential.password) {
        var componentInstanceTertiary = sfcVm,
          selectedValueSecondary = sfcVm.$store && sfcVm.$store.state && sfcVm.$store.state.setting && sfcVm.$store.state.setting.lang || "CN",
          derivedListTertiary = derivedListSecondary.map(function (entryItemTertiary?: DynamicValue) {
            return displayModelApi.downloadDisplayModelToRuntime({
              displayUid: componentInstanceTertiary.runtimeDownloadApp.uuid,
              targetIp: entryItemTertiary,
              username: componentInstanceTertiary.runtimeCredential.username,
              password: componentInstanceTertiary.runtimeCredential.password,
              language: selectedValueSecondary
            });
          });
        sfcVm.runtimeDownloading = true;
        __message.loading({
          content: "正在下载/升级LVGL运行时...",
          duration: 0
        });
        Promise.all(derivedListTertiary).then(function (findValue?: DynamicValue) {
          __message.destroy();
          var findValueSecondary = findValue.find(function (entryItemQuaternary?: DynamicValue) {
            return entryItemQuaternary.data.code != 200;
          });
          findValueSecondary ? __message.error(findValueSecondary.data.msg || "下载/升级LVGL运行时失败", 3) : (componentInstanceTertiary.runtimeDownloadVisible = false, __message.success("已下载/升级LVGL运行时", 3));
        }).catch(function () {
          __message.destroy();
          __message.error("下载/升级LVGL运行时失败", 3);
        }).finally(function () {
          componentInstanceTertiary.runtimeDownloading = false;
        });
      } else __message.error("请输入运行账号和密码", 3);
    } else __message.error("请选择要下载的LVGL运行时板子", 3);
  } else __message.error("请选择要下载的应用", 3);
}
function afterUpload(fileValue) {
  if ("done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    __message.destroy();
    responseValue.Code == 200 ? (sfcVm.modelList[sfcVm.listIndex].DisplayImage = responseValue.Path, __message.success(sfcVm.$t("component.systemImageModel.uploadSuccess"))) : __message.error(sfcVm.$t("component.systemImageModel.uploadFailed"));
  }
}
function doWhat(payloadValue) {
  sfcVm.isEditStatus == 0 ? sfcVm.addModel(payloadValue) : sfcVm.editModel();
}
function addModel(event) {
  var componentInstanceQuaternary = sfcVm;
  event.preventDefault();
  sfcVm.AddModelForm.validateFields(function (fieldValueTertiary?: DynamicValue) {
    if (!fieldValueTertiary) {
      var entityRecordSecondary: Record<string, DynamicValue> = {
          name: componentInstanceQuaternary.AddModelForm.getFieldValue("name"),
          description: componentInstanceQuaternary.AddModelForm.getFieldValue("description"),
          DisplayType: 1
        },
        currentValueSecondary = componentInstanceQuaternary;
      displayModelApi.displayModelAdd(entityRecordSecondary).then(function (responseTertiary?: DynamicValue) {
        responseTertiary.data.code == 4002 ? (currentValueSecondary.getModelList(), currentValueSecondary.visible = false, __message.success(currentValueSecondary.$t("displayModel.AddModelSuccess"), 3)) : responseTertiary.data.code == 4001 ? __message.error(currentValueSecondary.$t("displayModel.ModelExist"), 3) : responseTertiary.data.code == 4003 ? __message.error(currentValueSecondary.$t("displayModel.AddModelFailed"), 3) : responseTertiary.data.code == 4005 && __message.error(currentValueSecondary.$t("displayModel.AppOutCount"), 3);
      });
    }
  });
}
function showEditModel(recordItem, fieldValueQuaternary) {
  sfcVm.visible = true;
  sfcVm.isEditStatus = 1;
  sfcVm.editIndex = fieldValueQuaternary;
  var componentInstanceQuinary = sfcVm;
  setTimeout(function () {
    componentInstanceQuinary.AddModelForm.setFieldsValue({
      name: recordItem.name,
      uuid: recordItem.uuid,
      description: recordItem.description
    });
  }, 300);
}
function editModel() {
  var componentInstanceSenary = sfcVm;
  sfcVm.AddModelForm.validateFields(function (fieldValueQuinary?: DynamicValue) {
    if (!fieldValueQuinary) {
      var uuidRecord: Record<string, DynamicValue> = {
          uuid: componentInstanceSenary.AddModelForm.getFieldValue("uuid"),
          updateData: {
            name: componentInstanceSenary.AddModelForm.getFieldValue("name"),
            description: componentInstanceSenary.AddModelForm.getFieldValue("description")
          }
        },
        currentValueTertiary = componentInstanceSenary;
      displayModelApi.displayModelEdit(uuidRecord).then(function (responseQuaternary?: DynamicValue) {
        if (responseQuaternary.data.code == 200) {
          currentValueTertiary.visible = false;
          for (var numericValueQuaternary = 0; numericValueQuaternary < currentValueTertiary.modelList.length; numericValueQuaternary++) if (currentValueTertiary.modelList[numericValueQuaternary].uuid == uuidRecord.uuid) {
            currentValueTertiary.modelList[numericValueQuaternary].name = uuidRecord.updateData.name;
            currentValueTertiary.modelList[numericValueQuaternary].description = uuidRecord.updateData.description;
            break;
          }
          __message.success(currentValueTertiary.$t("displayModel.EditModelSuccess"), 3);
        } else responseQuaternary.data.code == 4001 ? __message.error(currentValueTertiary.$t("displayModel.ModelExist"), 3) : responseQuaternary.data.code == 500 && __message.error(currentValueTertiary.$t("displayModel.EditModelFailed"), 3);
      });
    }
  });
}
function DelModelUser(lengthValueSecondary) {
  var componentInstanceSeptenary = sfcVm,
    itemListSecondary: DynamicValue[] = [];
  sfcVm.messageShowLoad = true;
  for (var numericValueQuinary = 0; numericValueQuinary < lengthValueSecondary.length; numericValueQuinary++) itemListSecondary.push(lengthValueSecondary[numericValueQuinary].uuid);
  var displayuuidRecord: Record<string, DynamicValue> = {
    displayuuid: sfcVm.selectDisplayUuid,
    users: itemListSecondary
  };
  displayModelApi.modelDelUser(displayuuidRecord).finally(function () {
    componentInstanceSeptenary.messageShowLoad = false;
    componentInstanceSeptenary.refIconLoading = false;
  });
}
function AddModelUser(fieldValueSeptenary) {
  var componentInstanceOctonary = sfcVm,
    displayuuidRecordSecondary: Record<string, DynamicValue> = {
      displayuuid: sfcVm.selectDisplayUuid,
      users: fieldValueSeptenary
    };
  sfcVm.messageShowLoad = true;
  displayModelApi.modelAddUser(displayuuidRecordSecondary).finally(function () {
    componentInstanceOctonary.messageShowLoad = false;
    componentInstanceOctonary.refIconLoading = false;
  });
}
function GetDisplayModelUser(fieldValueNonary) {
  var componentInstanceNonary = sfcVm,
    displayuuidRecordTertiary: Record<string, DynamicValue> = {
      displayuuid: sfcVm.selectDisplayUuid
    };
  sfcVm.messageShowLoad = true;
  displayModelApi.getModelUsers(displayuuidRecordTertiary).then(function (responseQuinary?: DynamicValue) {
    if (responseQuinary?.data?.code == 200) {
      var modelUsers = Array.isArray(responseQuinary.data.List) ? responseQuinary.data.List : [];
      var knownUsers = Array.isArray(componentInstanceNonary.UserList) ? componentInstanceNonary.UserList : [];
      for (var numericValueSenary = 0; numericValueSenary < modelUsers.length; numericValueSenary++) for (var numericValueSeptenary = 0; numericValueSeptenary < knownUsers.length; numericValueSeptenary++) modelUsers[numericValueSenary].suuid == knownUsers[numericValueSeptenary].uuid && componentInstanceNonary.targetKeys.push(knownUsers[numericValueSeptenary].key);
    }
  }).finally(function () {
    componentInstanceNonary.messageShowLoad = false;
    componentInstanceNonary.refIconLoading = false;
  });
}
function delModel(fieldValueAuxiliary, fieldValueAlternate) {
  var componentInstanceDenary = sfcVm;
  __confirm({
    title: componentInstanceDenary.$t("displayModel.DelModelConfirm"),
    okText: componentInstanceDenary.$t("displayModel.ConfirmOk"),
    onOk: function () {
      var displayUidRecord: Record<string, DynamicValue> = {
        displayUid: fieldValueAuxiliary
      };
      displayModelApi.displayModelDel(displayUidRecord).then(function (responseSenary?: DynamicValue) {
        responseSenary.data.code == 200 ? (componentInstanceDenary.getModelList(), __message.success(componentInstanceDenary.$t("displayModel.DelModelSuccess"), 3)) : responseSenary.data.code == 2004 ? __message.error(componentInstanceDenary.$t("displayModel.modelHavedBind"), 3) : __message.error(componentInstanceDenary.$t("displayModel.DelModelFailed"), 3);
      });
    },
    cancelText: componentInstanceDenary.$t("displayModel.ConfirmCancel"),
    onCancel: function () {}
  });
}
function handleCancel(fieldValueBackup) {
  sfcVm.visible = false;
}
function getModelList() {
  sfcVm.modelList = [];
  var componentInstanceAuxiliary = sfcVm;
  sfcVm.loading = true;
  displayModelApi.displayModelList({
    DisplayType: 1
  }).then(function (responseSeptenary?: DynamicValue) {
    if (null != responseSeptenary.data.list) for (var numericValueOctonary = 0; numericValueOctonary < responseSeptenary.data.list.length; numericValueOctonary++) {
      var resultRecord: DynamicValue = {};
      resultRecord.name = responseSeptenary.data.list[numericValueOctonary].name;
      resultRecord.description = responseSeptenary.data.list[numericValueOctonary].description;
      resultRecord.uuid = responseSeptenary.data.list[numericValueOctonary].displayUid;
      "" == responseSeptenary.data.list[numericValueOctonary].DisplayImage ? resultRecord.DisplayImage = "" : resultRecord.DisplayImage = responseSeptenary.data.list[numericValueOctonary].DisplayImage;
      componentInstanceAuxiliary.modelList.push(resultRecord);
      resultRecord = {};
    }
    componentInstanceAuxiliary.loading = false;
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
  title: "名称",
  dataIndex: "name"
}, {
  title: "IP",
  dataIndex: "ip"
}, {
  title: "版本",
  dataIndex: "version"
}, {
  title: "类型",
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
__onMounted(function () {

});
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
<style src="@/styles/views/device/DisplayModelList.css"></style>
