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
                                <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Opt&quot;) || column.key === &quot;Opt&quot; || column.dataIndex === &quot;Opt&quot; || column.slotName === &quot;Opt&quot;">
                                  <div>
                                    <a class="u-cursor-pointer-color-13c2c2" type="link" @click="DbRestore(record.FilePath)">
                                      <AppIcon name="reload">
                                      </AppIcon>
                                      <span class="u-margin-left-2px">
                                        {{ $t('DbBack.Restore') }}</span>
                                      </a>
                                      <a-divider type="vertical">
                                      </a-divider>
                                      <a class="u-cursor-pointer-color-13c2c2" type="link" @click="DbDown(record.FilePath)">
                                        <AppIcon name="download">
                                        </AppIcon>
                                        <span class="u-margin-left-2px">
                                          {{ $t('DbBack.download') }}</span>
                                        </a>
                                      </div>
                                              </template>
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue(fieldValue) {
  return aResult.apply(state, arguments as DynamicValue);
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
  return aResult2.apply(state, arguments as DynamicValue);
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
  return aResult3.apply(state, arguments as DynamicValue);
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
  return aResult4.apply(state, arguments as DynamicValue);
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
  return aResult5.apply(state, arguments as DynamicValue);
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
  return aResult6.apply(state, arguments as DynamicValue);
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
  return aResult7.apply(state, arguments as DynamicValue);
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
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const checkAll = ref(undefined);
const messageShowLoad = ref(undefined);
const indeterminate = ref(undefined);
const SystemTables = ref(undefined);
const DbType = ref(undefined);
const DbConfig = ref(undefined);
const localUpgradeUrl = ref(undefined);
const GetTables = ref(undefined);
const Configuring = ref(undefined);
const BackupList = ref(undefined);
const pagination = ref(undefined);
const columns = ref(undefined);
function chargeDb(fieldValue) {
  state.DbType = fieldValue;
}
function onCheckAllChange(event) {
  Object.assign(state, {
    GetTables: event.target.checked ? state.SystemTables : [],
    indeterminate: false,
    checkAll: event.target.checked
  });
}
function onChange(lengthValue) {
  state.indeterminate = !!lengthValue.length && lengthValue.length < state.SystemTables.length;
  state.checkAll = lengthValue.length === state.SystemTables.length;
}
function BackUp() {
  if (state.GetTables.length != 0) {
    var tablesRecord: Record<string, DynamicValue> = {
      tables: state.GetTables
    };
    state.messageShowLoad = true;
    resolveValue(tablesRecord).then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) ? message.success(state.$t("DbBack.BackupsSuccess")) : message.error(state.$t("DbBack.BackupsFailed"));
    }).finally(function () {
      state.messageShowLoad = false;
    });
  } else message.error(state.$t("DbBack.BackupsTips"));
}
function GetDbConfig() {
  state.messageShowLoad = true;
  resolveValue6({}).then(function (response) {
    isSuccessCode(response.data.code) && (state.DbConfig = response.data.config, state.DbType = state.DbConfig.DbType, state.form.setFieldsValue({
      DbType: state.DbConfig.DbType.toString()
    }), state.DbType == 0 || state.DbType == 3 ? setTimeout(function () {
      state.form.setFieldsValue({
        DbUserName: state.DbConfig.Mysqluser.toString(),
        DbPassword: state.DbConfig.Mysqlpwd.toString(),
        DbServer: state.DbConfig.Mysqlhost.toString(),
        DbServerPort: state.DbConfig.Mysqlport.toString(),
        DbName: state.DbConfig.Mysqldbname.toString()
      });
      state.messageShowLoad = false;
    }, 1000) : state.messageShowLoad = false);
  }).catch(function (fieldValue) {
    state.messageShowLoad = false;
  });
}
function SetDbConfig() {
  state.form.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var dbTypeRecord: Record<string, DynamicValue> = {
        DbType: parseInt(state.form.getFieldValue("DbType"))
      };
      dbTypeRecord.DbType != 0 && dbTypeRecord.DbType != 3 || (dbTypeRecord.Mysqluser = state.form.getFieldValue("DbUserName"), dbTypeRecord.Mysqlpwd = state.form.getFieldValue("DbPassword"), dbTypeRecord.Mysqlhost = state.form.getFieldValue("DbServer"), dbTypeRecord.Mysqlport = state.form.getFieldValue("DbServerPort"), dbTypeRecord.Mysqldbname = state.form.getFieldValue("DbName"));
      state.Configuring = true;
      resolveValue7(dbTypeRecord).then(function (response) {
        isSuccessCode(response.data.code) ? (message.success(state.$t("DbBack.ConfigureSuccess")), state.$router.push("/login")) : -3 == response.data.code ? message.error(state.$t("DbBack.DbConnectError")) : message.error(state.$t("DbBack.ConfigureFailed"));
      }).finally(function () {
        state.Configuring = false;
      });
    }
  });
}
function callback(fieldValue) {
  "2" == fieldValue ? state.GetBackUpList() : "1" == fieldValue ? state.GetTablesList() : "3" == fieldValue && state.GetDbConfig();
}
function GetTablesList() {
  state.messageShowLoad = true;
  state.SystemTables = [];
  resolveValue2().then(function (response) {
    if (null == response.data.code) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) "" != response.data.list[numericValue] && state.SystemTables.push(response.data.list[numericValue]);
      state.GetTables = state.SystemTables;
      state.checkAll = true;
    }
  }).finally(function () {
    state.messageShowLoad = false;
  });
}
function GetBackUpList() {
  state.messageShowLoad = true;
  state.BackupList = [];
  resolveValue3().then(function (response) {
    isSuccessCode(response.data.code) && (state.BackupList = response.data.list);
  }).finally(function () {
    state.messageShowLoad = false;
  });
}
function DbRestore(fieldValue) {
  state.messageShowLoad = true;
  resolveValue4({
    DbFilePath: fieldValue
  }).then(function (response) {
    isSuccessCode(response.data.code) ? (message.success(state.$t("DbBack.RestoreSuccess")), state.$router.push("/login")) : message.error(state.$t("DbBack.RestoreFailed"));
  }).finally(function () {
    state.messageShowLoad = false;
  });
}
function beforeUpload() {
  message.loading({
    content: state.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    duration: 0
  });
}
function localUpgradeCharge(fileValue) {
  state.dataSource = [];
  if (state.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    message.destroy();
    responseValue.Code == 0 ? (message.success("".concat(fileValue.file.name, " ") + state.$t("SystemUpgrade.AuthUploadLoading")), state.$store.state.setting.IsOEM = responseValue.Oem, window.location.reload()) : -2 == responseValue.Code ? message.error("".concat(fileValue.file.name, " ") + state.$t("SystemUpgrade.UpgradeFileError")) : message.error("".concat(fileValue.file.name, " ") + state.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else {
    if ("uploading" === fileValue.file.status) {} else "error" === fileValue.file.status && (message.loading(state.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
      location.reload();
    }, 10000));
  }
  state.messageShowLoad = false;
}
function DbDown(fieldValue) {
  resolveValue5({
    DbFilePath: fieldValue
  }).then(function (response) {
    if (isSuccessCode(response.data.code)) {
      var createElementValue = document.createElement("a");
      createElementValue.href = response.data.path;
      createElementValue.target = "_blank";
      document.body.appendChild(createElementValue);
      createElementValue.click();
      document.body.removeChild(createElementValue);
    } else message.error(state.$t("DbBack.RestoreFailed"));
  }).finally(function () {
    state.messageShowLoad = false;
  });
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
onMounted(function () {
  state.GetDbConfig();
});
defineExpose(state);</script>
<style src="@/styles/views/reporting/Database.css"></style>
