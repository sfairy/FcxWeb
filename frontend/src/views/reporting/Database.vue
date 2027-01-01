<template>

<div class="page-header-index-wide">
  <a-card :style="{height:'100%'}" :bordered="false" :bodyStyle="{padding:'16px',height:'100%'}">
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
                    <a-checkbox-group style="margin-bottom: 10px" v-model:value="GetTables" @change="onChange">
                      <a-row>
                        <template :key="index" v-for="(item, index) in SystemTables">
                          <a-col :span="8" >
                            <a-checkbox :value="item">
                              <span style="font-size: 20px; font-weight: 400">
                                {{ item }}</span>
                              </a-checkbox>
                            </a-col>
                          </template>
                        </a-row>
                      </a-checkbox-group>
                      <a-button type="default" :loading="messageShowLoad" @click="BackUp">
                        {{ $t('DbBack.Backups') }}</a-button>
                        <a-checkbox style="margin-left: 20px" :indeterminate="indeterminate" :checked="checkAll" @change="onCheckAllChange">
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
                                    <a style="cursor: pointer; color: #13C2C2" type="link" @click="DbRestore(slotData.FilePath)">
                                      <AppIcon name="reload">
                                      </AppIcon>
                                      <span style="margin-left: 2px">
                                        {{ $t('DbBack.Restore') }}</span>
                                      </a>
                                      <a-divider type="vertical">
                                      </a-divider>
                                      <a style="cursor: pointer; color: #13C2C2" type="link" @click="DbDown(slotData.FilePath)">
                                        <AppIcon name="download">
                                        </AppIcon>
                                        <span style="margin-left: 2px">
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
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import type { DynamicValue } from "@/types/dynamic";
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue(fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult.apply(sfcVm, arguments as DynamicValue);
}
var aResult: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueOctonary(itemValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.DBBACKUP, request.httpMethods.POST, itemValue, {
          timeout: 600000
        }));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValueOctonary);
}));
function resolveValueSecondary(currentValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSecondary.apply(sfcVm, arguments as DynamicValue);
}
var aResultSecondary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueNonary(fieldValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
    for (;;) switch (iteratorState.prev = iteratorState.next) {
      case 0:
        return iteratorState.abrupt("return", request.request(routes.GETTABLESLIST, request.httpMethods.POST, fieldValue, {
          timeout: 600000
        }));
      case 1:
      case "end":
        return iteratorState.stop();
    }
  }, resolveValueNonary);
}));
function resolveValueTertiary(entryValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultTertiary.apply(sfcVm, arguments as DynamicValue);
}
var aResultTertiary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueDenary(dataValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
    for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
      case 0:
        return iteratorStateSecondary.abrupt("return", request.request(routes.GETBACKUPLIST, request.httpMethods.POST, dataValue, {
          timeout: 600000
        }));
      case 1:
      case "end":
        return iteratorStateSecondary.stop();
    }
  }, resolveValueDenary);
}));
function resolveValueQuaternary(optionValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultQuaternary.apply(sfcVm, arguments as DynamicValue);
}
var aResultQuaternary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueAuxiliary(inputValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
    for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
      case 0:
        return iteratorStateTertiary.abrupt("return", request.request(routes.DBRESTORE, request.httpMethods.POST, inputValue, {
          timeout: 3600000
        }));
      case 1:
      case "end":
        return iteratorStateTertiary.stop();
    }
  }, resolveValueAuxiliary);
}));
function resolveValueQuinary(resultValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultQuinary.apply(sfcVm, arguments as DynamicValue);
}
var aResultQuinary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueAlternate(selectedValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
    for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
      case 0:
        return iteratorStateQuaternary.abrupt("return", request.request(routes.DBDOWN, request.httpMethods.POST, selectedValue, {
          timeout: 3600000
        }));
      case 1:
      case "end":
        return iteratorStateQuaternary.stop();
    }
  }, resolveValueAlternate);
}));
function resolveValueSenary(cellValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSenary.apply(sfcVm, arguments as DynamicValue);
}
var aResultSenary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueBackup(rowValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateQuinary?: DynamicValue) {
    for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
      case 0:
        return iteratorStateQuinary.abrupt("return", request.request(routes.GETDBCONFIG, request.httpMethods.POST, rowValue, {
          timeout: 600000
        }));
      case 1:
      case "end":
        return iteratorStateQuinary.stop();
    }
  }, resolveValueBackup);
}));
function resolveValueSeptenary(payloadValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSeptenary.apply(sfcVm, arguments as DynamicValue);
}
var aResultSeptenary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueCached(fieldValueTertiary?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateSenary?: DynamicValue) {
    for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
      case 0:
        return iteratorStateSenary.abrupt("return", request.request(routes.SETDBCONFIG, request.httpMethods.POST, fieldValueTertiary, {
          timeout: 600000
        }));
      case 1:
      case "end":
        return iteratorStateSenary.stop();
    }
  }, resolveValueCached);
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
function chargeDb(fieldValueQuaternary) {
  sfcVm.DbType = fieldValueQuaternary;
}
function onCheckAllChange(event) {
  Object.assign(sfcVm, {
    GetTables: event.target.checked ? sfcVm.SystemTables : [],
    indeterminate: false,
    checkAll: event.target.checked
  });
}
function onChange(lengthValue) {
  sfcVm.indeterminate = !!lengthValue.length && lengthValue.length < sfcVm.SystemTables.length;
  sfcVm.checkAll = lengthValue.length === sfcVm.SystemTables.length;
}
function BackUp() {
  var componentInstance = sfcVm;
  if (sfcVm.GetTables.length != 0) {
    var tablesRecord: Record<string, DynamicValue> = {
      tables: sfcVm.GetTables
    };
    sfcVm.messageShowLoad = true;
    resolveValue(tablesRecord).then(function (response?: DynamicValue) {
      response.data.code == 0 ? __message.success(componentInstance.$t("DbBack.BackupsSuccess")) : __message.error(componentInstance.$t("DbBack.BackupsFailed"));
    }).finally(function () {
      componentInstance.messageShowLoad = false;
    });
  } else __message.error(componentInstance.$t("DbBack.BackupsTips"));
}
function GetDbConfig() {
  var componentInstanceSecondary = sfcVm;
  sfcVm.messageShowLoad = true;
  resolveValueSenary({}).then(function (responseSecondary?: DynamicValue) {
    responseSecondary.data.code == 0 && (componentInstanceSecondary.DbConfig = responseSecondary.data.config, componentInstanceSecondary.DbType = componentInstanceSecondary.DbConfig.DbType, componentInstanceSecondary.form.setFieldsValue({
      DbType: componentInstanceSecondary.DbConfig.DbType.toString()
    }), componentInstanceSecondary.DbType == 0 || componentInstanceSecondary.DbType == 3 ? setTimeout(function () {
      componentInstanceSecondary.form.setFieldsValue({
        DbUserName: componentInstanceSecondary.DbConfig.Mysqluser.toString(),
        DbPassword: componentInstanceSecondary.DbConfig.Mysqlpwd.toString(),
        DbServer: componentInstanceSecondary.DbConfig.Mysqlhost.toString(),
        DbServerPort: componentInstanceSecondary.DbConfig.Mysqlport.toString(),
        DbName: componentInstanceSecondary.DbConfig.Mysqldbname.toString()
      });
      componentInstanceSecondary.messageShowLoad = false;
    }, 1000) : componentInstanceSecondary.messageShowLoad = false);
  }).catch(function (fieldValueSenary?: DynamicValue) {
    componentInstanceSecondary.messageShowLoad = false;
  });
}
function SetDbConfig() {
  var componentInstanceTertiary = sfcVm,
    componentInstanceQuaternary = sfcVm;
  sfcVm.form.validateFields(function (fieldValueSeptenary?: DynamicValue) {
    if (!fieldValueSeptenary) {
      var dbTypeRecord: Record<string, DynamicValue> = {
        DbType: parseInt(componentInstanceTertiary.form.getFieldValue("DbType"))
      };
      dbTypeRecord.DbType != 0 && dbTypeRecord.DbType != 3 || (dbTypeRecord.Mysqluser = componentInstanceTertiary.form.getFieldValue("DbUserName"), dbTypeRecord.Mysqlpwd = componentInstanceTertiary.form.getFieldValue("DbPassword"), dbTypeRecord.Mysqlhost = componentInstanceTertiary.form.getFieldValue("DbServer"), dbTypeRecord.Mysqlport = componentInstanceTertiary.form.getFieldValue("DbServerPort"), dbTypeRecord.Mysqldbname = componentInstanceTertiary.form.getFieldValue("DbName"));
      componentInstanceTertiary.Configuring = true;
      resolveValueSeptenary(dbTypeRecord).then(function (responseTertiary?: DynamicValue) {
        responseTertiary.data.code == 0 ? (__message.success(componentInstanceQuaternary.$t("DbBack.ConfigureSuccess")), componentInstanceQuaternary.$router.push("/login")) : -3 == responseTertiary.data.code ? __message.error(componentInstanceQuaternary.$t("DbBack.DbConnectError")) : __message.error(componentInstanceQuaternary.$t("DbBack.ConfigureFailed"));
      }).finally(function () {
        componentInstanceQuaternary.Configuring = false;
      });
    }
  });
}
function callback(fieldValueNonary) {
  "2" == fieldValueNonary ? sfcVm.GetBackUpList() : "1" == fieldValueNonary ? sfcVm.GetTablesList() : "3" == fieldValueNonary && sfcVm.GetDbConfig();
}
function GetTablesList() {
  var componentInstanceQuinary = sfcVm;
  sfcVm.messageShowLoad = true;
  componentInstanceQuinary.SystemTables = [];
  resolveValueSecondary().then(function (responseQuaternary?: DynamicValue) {
    if (null == responseQuaternary.data.code) {
      for (var numericValue = 0; numericValue < responseQuaternary.data.list.length; numericValue++) "" != responseQuaternary.data.list[numericValue] && componentInstanceQuinary.SystemTables.push(responseQuaternary.data.list[numericValue]);
      componentInstanceQuinary.GetTables = componentInstanceQuinary.SystemTables;
      componentInstanceQuinary.checkAll = true;
    }
  }).finally(function () {
    componentInstanceQuinary.messageShowLoad = false;
  });
}
function GetBackUpList() {
  var componentInstanceSenary = sfcVm;
  sfcVm.messageShowLoad = true;
  componentInstanceSenary.BackupList = [];
  resolveValueTertiary().then(function (responseQuinary?: DynamicValue) {
    responseQuinary.data.code == 0 && (componentInstanceSenary.BackupList = responseQuinary.data.list);
  }).finally(function () {
    componentInstanceSenary.messageShowLoad = false;
  });
}
function DbRestore(fieldValueAlternate) {
  var componentInstanceSeptenary = sfcVm;
  sfcVm.messageShowLoad = true;
  resolveValueQuaternary({
    DbFilePath: fieldValueAlternate
  }).then(function (responseSenary?: DynamicValue) {
    responseSenary.data.code == 0 ? (__message.success(componentInstanceSeptenary.$t("DbBack.RestoreSuccess")), componentInstanceSeptenary.$router.push("/login")) : __message.error(componentInstanceSeptenary.$t("DbBack.RestoreFailed"));
  }).finally(function () {
    componentInstanceSeptenary.messageShowLoad = false;
  });
}
function beforeUpload() {
  __message.loading({
    content: sfcVm.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    duration: 0
  });
}
function localUpgradeCharge(fileValue) {
  sfcVm.dataSource = [];
  if (sfcVm.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    __message.destroy();
    responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + sfcVm.$t("SystemUpgrade.AuthUploadLoading")), sfcVm.$store.state.setting.IsOEM = responseValue.Oem, window.location.reload()) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("SystemUpgrade.UpgradeFileError")) : __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else {
    if ("uploading" === fileValue.file.status) {} else "error" === fileValue.file.status && (__message.loading(sfcVm.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
      location.reload();
    }, 10000));
  }
  sfcVm.messageShowLoad = false;
}
function DbDown(fieldValueCached) {
  var componentInstanceOctonary = sfcVm;
  resolveValueQuinary({
    DbFilePath: fieldValueCached
  }).then(function (responseSeptenary?: DynamicValue) {
    if (responseSeptenary.data.code == 0) {
      var createElementValue = document.createElement("a");
      createElementValue.href = responseSeptenary.data.path;
      createElementValue.target = "_blank";
      document.body.appendChild(createElementValue);
      createElementValue.click();
      document.body.removeChild(createElementValue);
    } else __message.error(componentInstanceOctonary.$t("DbBack.RestoreFailed"));
  }).finally(function () {
    componentInstanceOctonary.messageShowLoad = false;
  });
}
const __state: Record<string, DynamicValue> = {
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
  sfcVm.GetDbConfig();
});
defineExpose(sfcVm);</script>
<style src="@/styles/views/reporting/Database.css"></style>
