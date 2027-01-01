<template>

<div class="page-header-index-wide view-database">
  <a-card class="u-height-100pct" :bordered="false" :bodyStyle="{padding:'16px',height:'100%'}">
    <a-tabs default-active-key="3" @change="callback">
      <a-tab-pane :tab="$t('DbBack.DbConfig')" key="3">
        <a-spin :tip="$t('DbBack.Loading')" :spinning="messageShowLoad">
          <a-form ref="__form_ref_form" :model="form.model"  :label-col="{span:5}" :wrapper-col="{span:12}">
            <a-form-item :name="'DbType'" :rules="[{required:true,message:$t('DbBack.DbType')}]" :label="$t('DbBack.DbType')">
              <a-select v-model:value="form.model['DbType']"  @select="chargeDb">
                <a-select-option value="1">
                  Sqlite3</a-select-option>
                  <a-select-option value="0">
                    Mysql</a-select-option>
                    <a-select-option value="3">
                      {{ $t('DbBack.DamengDatabase') }}</a-select-option>
                    </a-select>
                  </a-form-item>
                  <template v-if="0==DbType||3==DbType">
                    <div>
                      <a-form-item :name="'DbServer'" :rules="[{required:true,message:$t('DbBack.DbServer')}]" :label="$t('DbBack.DbServer')">
                        <a-input v-model:value="form.model['DbServer']" >
                        </a-input>
                      </a-form-item>
                      <a-form-item :name="'DbServerPort'" :rules="[{required:true,message:$t('DbBack.DbServerPort')}]" :label="$t('DbBack.DbServerPort')">
                        <a-input v-model:value="form.model['DbServerPort']" >
                        </a-input>
                      </a-form-item>
                      <template v-if="0==DbType">
                        <a-form-item :name="'DbName'" :rules="[{required:true,message:$t('DbBack.DbName')}]" :label="$t('DbBack.DbName')">
                          <a-input v-model:value="form.model['DbName']" >
                          </a-input>
                        </a-form-item>
                      </template>
                      <a-form-item :name="'DbUserName'" :rules="[{required:true,message:$t('DbBack.DbUserName')}]" :label="$t('DbBack.DbUserName')">
                        <a-input v-model:value="form.model['DbUserName']" >
                        </a-input>
                      </a-form-item>
                      <a-form-item :name="'DbPassword'" :rules="[{required:true,message:$t('DbBack.DbPassword')}]" :label="$t('DbBack.DbPassword')">
                        <a-input v-model:value="form.model['DbPassword']" type="password" >
                        </a-input>
                      </a-form-item>
                    </div>
                  </template>
                  <a-form-item :wrapper-col="{span:12,offset:5}">
                    <a-button type="primary" html-type="submit" :loading="Configuring" @click="SetDbConfig">
                      {{ $t('DbBack.Sure') }}</a-button>
                    </a-form-item>
                  </a-form>
                </a-spin>
              </a-tab-pane>
              <template v-if="3!=DbType">
                <a-tab-pane :tab="$t('DbBack.Backups')" key="1">
                  <a-spin :tip="$t('DbBack.BackingUp')" :spinning="messageShowLoad">
                    <a-checkbox-group class="u-margin-bottom-10px" v-model:value="GetTables" @change="onChange">
                      <a-row>
                        <template :key="index" v-for="(item, index) in SystemTables">
                          <a-col :span="8" >
                            <a-checkbox :value="item">
                              <span class="u-font-size-20px-font-weight-400">
                                {{ item }}</span>
                              </a-checkbox>
                            </a-col>
                          </template>
                        </a-row>
                      </a-checkbox-group>
                      <a-button type="default" :loading="messageShowLoad" @click="BackUp">
                        {{ $t('DbBack.Backups') }}</a-button>
                        <a-checkbox class="u-margin-left-20px" :indeterminate="indeterminate" :checked="checkAll" @change="onCheckAllChange">
                          {{ $t('DbBack.CheckAll') }}</a-checkbox>
                        </a-spin>
                      </a-tab-pane>
                    </template>
                    <template v-if="3!=DbType">
                      <a-tab-pane :tab="$t('DbBack.Restore')" key="2">
                        <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
                          <a-button type="default">
                            <AppIcon name="upload">
                            </AppIcon>
                            {{ $t('DbBack.BackupUpload') }}</a-button>
                          </a-upload>
                          <a-spin :tip="$t('DbBack.Restoring')" :spinning="messageShowLoad">
                            <a-table rowKey="FileName" :pagination="pagination" :columns="columns" :data-source="BackupList">
                              <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                <template #Opt="slotScope, slotData">
                                  <div>
                                    <a class="u-cursor-pointer-color-13c2c2" type="link" @click="DbRestore(slotData.FilePath)">
                                      <AppIcon name="reload">
                                      </AppIcon>
                                      <span class="u-margin-left-2px">
                                        {{ $t('DbBack.Restore') }}</span>
                                      </a>
                                      <a-divider type="vertical">
                                      </a-divider>
                                      <a class="u-cursor-pointer-color-13c2c2" type="link" @click="DbDown(slotData.FilePath)">
                                        <AppIcon name="download">
                                        </AppIcon>
                                        <span class="u-margin-left-2px">
                                          {{ $t('DbBack.download') }}</span>
                                        </a>
                                      </div>
                                    </template>
                                  </a-table>
                                </a-spin>
                              </a-tab-pane>
                            </template>
                          </a-tabs>
                        </a-card>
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
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import type { DynamicValue } from "@/types/dynamic";
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue(fieldValue) {
  return aResult.apply(__state, arguments as DynamicValue);
}
var aResult: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(itemValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.DBBACKUP, request.httpMethods.POST, itemValue, {
          timeout: 600000
        }));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValue);
}));
function resolveValue2(fieldValue) {
  return aResult2.apply(__state, arguments as DynamicValue);
}
var aResult2 = runTask(getTaskRuntime().mark(function resolveValue(fieldValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.GETTABLESLIST, request.httpMethods.POST, fieldValue, {
          timeout: 600000
        }));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue3(entryValue?: DynamicValue) {
  return aResult3.apply(__state, arguments as DynamicValue);
}
var aResult3 = runTask(getTaskRuntime().mark(function resolveValue(dataValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.GETBACKUPLIST, request.httpMethods.POST, dataValue, {
          timeout: 600000
        }));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue4(optionValue?: DynamicValue) {
  return aResult4.apply(__state, arguments as DynamicValue);
}
var aResult4 = runTask(getTaskRuntime().mark(function resolveValue(inputValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.DBRESTORE, request.httpMethods.POST, inputValue, {
          timeout: 3600000
        }));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue5(resultValue?: DynamicValue) {
  return aResult5.apply(__state, arguments as DynamicValue);
}
var aResult5 = runTask(getTaskRuntime().mark(function resolveValue(selectedValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.DBDOWN, request.httpMethods.POST, selectedValue, {
          timeout: 3600000
        }));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue6(cellValue?: DynamicValue) {
  return aResult6.apply(__state, arguments as DynamicValue);
}
var aResult6 = runTask(getTaskRuntime().mark(function resolveValue(rowValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.GETDBCONFIG, request.httpMethods.POST, rowValue, {
          timeout: 600000
        }));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue7(payloadValue?: DynamicValue) {
  return aResult7.apply(__state, arguments as DynamicValue);
}
var aResult7 = runTask(getTaskRuntime().mark(function resolveValue(fieldValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.SETDBCONFIG, request.httpMethods.POST, fieldValue, {
          timeout: 600000
        }));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const checkAll = __ref(undefined);
const messageShowLoad = __ref(undefined);
const indeterminate = __ref(undefined);
const SystemTables = __ref(undefined);
const DbType = __ref(undefined);
const DbConfig = __ref(undefined);
const localUpgradeUrl = __ref(undefined);
const GetTables = __ref(undefined);
const Configuring = __ref(undefined);
const BackupList = __ref(undefined);
const pagination = __ref(undefined);
const columns = __ref(undefined);
function chargeDb(fieldValue) {
  __state.DbType = fieldValue;
}
function onCheckAllChange(event) {
  Object.assign(__state, {
    GetTables: event.target.checked ? __state.SystemTables : [],
    indeterminate: false,
    checkAll: event.target.checked
  });
}
function onChange(lengthValue) {
  __state.indeterminate = !!lengthValue.length && lengthValue.length < __state.SystemTables.length;
  __state.checkAll = lengthValue.length === __state.SystemTables.length;
}
function BackUp() {
  var componentInstance = __state;
  if (__state.GetTables.length != 0) {
    var tablesRecord: Record<string, DynamicValue> = {
      tables: __state.GetTables
    };
    __state.messageShowLoad = true;
    resolveValue(tablesRecord).then(function (response?: DynamicValue) {
      response.data.code == 0 ? __message.success(componentInstance.$t("DbBack.BackupsSuccess")) : __message.error(componentInstance.$t("DbBack.BackupsFailed"));
    }).finally(function () {
      componentInstance.messageShowLoad = false;
    });
  } else __message.error(componentInstance.$t("DbBack.BackupsTips"));
}
function GetDbConfig() {
  var componentInstance = __state;
  __state.messageShowLoad = true;
  resolveValue6({}).then(function (response) {
    response.data.code == 0 && (componentInstance.DbConfig = response.data.config, componentInstance.DbType = componentInstance.DbConfig.DbType, componentInstance.form.setFieldsValue({
      DbType: componentInstance.DbConfig.DbType.toString()
    }), componentInstance.DbType == 0 || componentInstance.DbType == 3 ? setTimeout(function () {
      componentInstance.form.setFieldsValue({
        DbUserName: componentInstance.DbConfig.Mysqluser.toString(),
        DbPassword: componentInstance.DbConfig.Mysqlpwd.toString(),
        DbServer: componentInstance.DbConfig.Mysqlhost.toString(),
        DbServerPort: componentInstance.DbConfig.Mysqlport.toString(),
        DbName: componentInstance.DbConfig.Mysqldbname.toString()
      });
      componentInstance.messageShowLoad = false;
    }, 1000) : componentInstance.messageShowLoad = false);
  }).catch(function (fieldValue) {
    componentInstance.messageShowLoad = false;
  });
}
function SetDbConfig() {
  var componentInstance = __state,
    componentInstance2 = __state;
  __state.form.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var dbTypeRecord: Record<string, DynamicValue> = {
        DbType: parseInt(componentInstance.form.getFieldValue("DbType"))
      };
      dbTypeRecord.DbType != 0 && dbTypeRecord.DbType != 3 || (dbTypeRecord.Mysqluser = componentInstance.form.getFieldValue("DbUserName"), dbTypeRecord.Mysqlpwd = componentInstance.form.getFieldValue("DbPassword"), dbTypeRecord.Mysqlhost = componentInstance.form.getFieldValue("DbServer"), dbTypeRecord.Mysqlport = componentInstance.form.getFieldValue("DbServerPort"), dbTypeRecord.Mysqldbname = componentInstance.form.getFieldValue("DbName"));
      componentInstance.Configuring = true;
      resolveValue7(dbTypeRecord).then(function (response) {
        response.data.code == 0 ? (__message.success(componentInstance2.$t("DbBack.ConfigureSuccess")), componentInstance2.$router.push("/login")) : -3 == response.data.code ? __message.error(componentInstance2.$t("DbBack.DbConnectError")) : __message.error(componentInstance2.$t("DbBack.ConfigureFailed"));
      }).finally(function () {
        componentInstance2.Configuring = false;
      });
    }
  });
}
function callback(fieldValue) {
  "2" == fieldValue ? __state.GetBackUpList() : "1" == fieldValue ? __state.GetTablesList() : "3" == fieldValue && __state.GetDbConfig();
}
function GetTablesList() {
  var componentInstance = __state;
  __state.messageShowLoad = true;
  componentInstance.SystemTables = [];
  resolveValue2().then(function (response) {
    if (null == response.data.code) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) "" != response.data.list[numericValue] && componentInstance.SystemTables.push(response.data.list[numericValue]);
      componentInstance.GetTables = componentInstance.SystemTables;
      componentInstance.checkAll = true;
    }
  }).finally(function () {
    componentInstance.messageShowLoad = false;
  });
}
function GetBackUpList() {
  var componentInstance = __state;
  __state.messageShowLoad = true;
  componentInstance.BackupList = [];
  resolveValue3().then(function (response) {
    response.data.code == 0 && (componentInstance.BackupList = response.data.list);
  }).finally(function () {
    componentInstance.messageShowLoad = false;
  });
}
function DbRestore(fieldValue) {
  var componentInstance = __state;
  __state.messageShowLoad = true;
  resolveValue4({
    DbFilePath: fieldValue
  }).then(function (response) {
    response.data.code == 0 ? (__message.success(componentInstance.$t("DbBack.RestoreSuccess")), componentInstance.$router.push("/login")) : __message.error(componentInstance.$t("DbBack.RestoreFailed"));
  }).finally(function () {
    componentInstance.messageShowLoad = false;
  });
}
function beforeUpload() {
  __message.loading({
    content: __state.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    duration: 0
  });
}
function localUpgradeCharge(fileValue) {
  __state.dataSource = [];
  if (__state.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    __message.destroy();
    responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + __state.$t("SystemUpgrade.AuthUploadLoading")), __state.$store.state.setting.IsOEM = responseValue.Oem, window.location.reload()) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + __state.$t("SystemUpgrade.UpgradeFileError")) : __message.error("".concat(fileValue.file.name, " ") + __state.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else {
    if ("uploading" === fileValue.file.status) {} else "error" === fileValue.file.status && (__message.loading(__state.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
      location.reload();
    }, 10000));
  }
  __state.messageShowLoad = false;
}
function DbDown(fieldValue) {
  var componentInstance = __state;
  resolveValue5({
    DbFilePath: fieldValue
  }).then(function (response) {
    if (response.data.code == 0) {
      var createElementValue = document.createElement("a");
      createElementValue.href = response.data.path;
      createElementValue.target = "_blank";
      document.body.appendChild(createElementValue);
      createElementValue.click();
      document.body.removeChild(createElementValue);
    } else __message.error(componentInstance.$t("DbBack.RestoreFailed"));
  }).finally(function () {
    componentInstance.messageShowLoad = false;
  });
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get checkAll() {return checkAll.value;},
  set checkAll(v: DynamicValue) {checkAll.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get indeterminate() {return indeterminate.value;},
  set indeterminate(v: DynamicValue) {indeterminate.value = v;},
  get SystemTables() {return SystemTables.value;},
  set SystemTables(v: DynamicValue) {SystemTables.value = v;},
  get DbType() {return DbType.value;},
  set DbType(v: DynamicValue) {DbType.value = v;},
  get DbConfig() {return DbConfig.value;},
  set DbConfig(v: DynamicValue) {DbConfig.value = v;},
  get localUpgradeUrl() {return localUpgradeUrl.value;},
  set localUpgradeUrl(v: DynamicValue) {localUpgradeUrl.value = v;},
  get GetTables() {return GetTables.value;},
  set GetTables(v: DynamicValue) {GetTables.value = v;},
  get Configuring() {return Configuring.value;},
  set Configuring(v: DynamicValue) {Configuring.value = v;},
  get BackupList() {return BackupList.value;},
  set BackupList(v: DynamicValue) {BackupList.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get form() {return form;},
  chargeDb: chargeDb,
  onCheckAllChange: onCheckAllChange,
  onChange: onChange,
  BackUp: BackUp,
  GetDbConfig: GetDbConfig,
  SetDbConfig: SetDbConfig,
  callback: callback,
  GetTablesList: GetTablesList,
  GetBackUpList: GetBackUpList,
  DbRestore: DbRestore,
  beforeUpload: beforeUpload,
  localUpgradeCharge: localUpgradeCharge,
  DbDown: DbDown
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
checkAll.value = true;
messageShowLoad.value = false;
indeterminate.value = false;
SystemTables.value = [];
DbType.value = "1";
DbConfig.value = {};
localUpgradeUrl.value = routes.SQLUPLOAD;
GetTables.value = [];
Configuring.value = false;
BackupList.value = [];
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
columns.value = [{
  width: "20%",
  slotName: "DbBack.Name",
  scopedSlots: {
    customRender: "FileName",
    title: "DbBack.Name"
  },
  dataIndex: "FileName"
}, {
  slotName: "DbBack.BackUpTime",
  width: "20%",
  scopedSlots: {
    customRender: "CreateTime",
    title: "DbBack.BackUpTime"
  },
  dataIndex: "CreateTime"
}, {
  slotName: "DbBack.FileSize",
  width: "20%",
  scopedSlots: {
    customRender: "FileSize",
    title: "DbBack.FileSize"
  },
  dataIndex: "FileSize"
}, {
  slotName: "configComponent.video.TableVideoOpt",
  width: "10%",
  scopedSlots: {
    customRender: "Opt",
    title: "configComponent.video.TableVideoOpt"
  }
}];
__onMounted(function () {
  __state.GetDbConfig();
});
defineExpose(__state);</script>
<style src="@/styles/views/reporting/Database.css"></style>
