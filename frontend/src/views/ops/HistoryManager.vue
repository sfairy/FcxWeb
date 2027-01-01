<template>

<div class="page-header-index-wide">
  <a-card :style="{height:'100%'}" :bordered="false" :bodyStyle="{padding:'16px',height:'100%'}">
    <a-tabs default-active-key="3">
      <a-tab-pane :tab="$t('DbBack.DbConfig')" key="1">
        <a-spin :tip="$t('DbBack.Loading')" :spinning="messageShowLoad">
          <a-form :label-col="{span:5}" :wrapper-col="{span:12}">
            <a-form-item :label="$t('DbBack.DbType')">
              <a-select v-model:value="DbType" @select="chargeDb">
                <a-select-option value="1">
                  {{ $t('DbBack.BuiltIn') }}</a-select-option>
                  <a-select-option value="2">
                    TDengine</a-select-option>
                    <a-select-option value="3">
                      ClickHouse</a-select-option>
                      <a-select-option value="4">
                        Influxdb</a-select-option>
                        <a-select-option value="5">
                          PostgreSQL</a-select-option>
                        </a-select>
                      </a-form-item>
                      <template v-if="2==DbType">
                        <div>
                          <a-form-item :label="$t('DbBack.DbServer')">
                            <a-input v-model:value="td.TDengineHost">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbServerPort')">
                            <a-input v-model:value="td.TDenginePort">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbUserName')">
                            <a-input v-model:value="td.TDengineUserName">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbPassword')">
                            <a-input v-model:value="td.TDenginePassWord">
                            </a-input>
                          </a-form-item>
                        </div>
                      </template>
                      <template v-if="3==DbType">
                        <div>
                          <a-form-item :label="$t('DbBack.DbServer')">
                            <a-input v-model:value="ChickHouse.ChickHouseHost">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbServerPort')">
                            <a-input v-model:value="ChickHouse.ChickHousePort">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbName')">
                            <a-input v-model:value="ChickHouse.ChickHouseDataBase">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbUserName')">
                            <a-input v-model:value="ChickHouse.ChickHouseUserName">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbPassword')">
                            <a-input v-model:value="ChickHouse.ChickHousePassWord">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.ConnOutTime')">
                            <a-input v-model:value="ChickHouse.ChickHouseConnectTimeout">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.ReadOutTime')">
                            <a-input v-model:value="ChickHouse.ChickHouseReadTimeout">
                            </a-input>
                          </a-form-item>
                        </div>
                      </template>
                      <template v-if="4==DbType">
                        <div>
                          <a-form-item label="InfluxDB Version">
                            <a-select v-model:value="Influxdb.InfluxdbVersion">
                              <a-select-option value="2">
                                InfluxDB 2.x</a-select-option>
                                <a-select-option value="3">
                                  InfluxDB 3.x</a-select-option>
                                </a-select>
                              </a-form-item>
                              <a-form-item :label="$t('DbBack.InfluxdbUrl')">
                                <a-input v-model:value="Influxdb.InfluxdbUrl">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('DbBack.InfluxdbToken')">
                                <a-input v-model:value="Influxdb.InfluxdbToken">
                                </a-input>
                              </a-form-item>
                              <template v-if="2==Influxdb.InfluxdbVersion">
                                <a-form-item :label="$t('DbBack.InfluxdbOrg')">
                                  <a-input v-model:value="Influxdb.InfluxdbOrg">
                                  </a-input>
                                </a-form-item>
                              </template>
                              <a-form-item :label="3==Influxdb.InfluxdbVersion?'InfluxDB Database':$t('DbBack.InfluxdbBucket')">
                                <a-input v-model:value="Influxdb.InfluxdbBucket">
                                </a-input>
                              </a-form-item>
                            </div>
                          </template>
                          <template v-if="5==DbType">
                            <div>
                              <a-form-item :label="$t('DbBack.DbServer')">
                                <a-input v-model:value="pg.PGHost">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('DbBack.DbServerPort')">
                                <a-input v-model:value="pg.PGPort">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('DbBack.DbName')">
                                <a-input v-model:value="pg.PGDbName">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('DbBack.DbUserName')">
                                <a-input v-model:value="pg.PGUser">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('DbBack.DbPassword')">
                                <a-input type="password" v-model:value="pg.PGPassWord">
                                </a-input>
                              </a-form-item>
                            </div>
                          </template>
                          <a-form-item :wrapper-col="{span:12,offset:5}">
                            <a-button type="primary" html-type="submit" @click="SetDbConfig">
                              {{ $t('DbBack.Sure') }}</a-button>
                            </a-form-item>
                          </a-form>
                        </a-spin>
                      </a-tab-pane>
                      <a-tab-pane :tab="$t('DbBack.Partition')" key="2">
                        <a-spin :tip="$t('DbBack.Loading')" :spinning="messageShowLoad">
                          <a-form :label-col="{span:5}" :wrapper-col="{span:12}">
                            <a-form-item :label="$t('DbBack.OneWriteNumbers')">
                              <a-input v-model:value="OnceWriteHistoryCounts">
                              </a-input>
                            </a-form-item>
                            <template v-if="1==DbType||5==DbType">
                              <a-form-item :label="$t('DbBack.PartitionType')">
                                <a-select v-model:value="PartitionType">
                                  <a-select-option value="0">
                                    {{ $t('DbBack.PartitionNo') }}</a-select-option>
                                    <a-select-option value="1">
                                      {{ $t('DbBack.PartitionYear') }}</a-select-option>
                                      <a-select-option value="2">
                                        {{ $t('DbBack.PartitionMonth') }}</a-select-option>
                                        <a-select-option value="3">
                                          {{ $t('DbBack.PartitionDay') }}</a-select-option>
                                          <a-select-option value="4">
                                            {{ $t('DbBack.PartitionHour') }}</a-select-option>
                                          </a-select>
                                        </a-form-item>
                                      </template>
                                      <a-form-item :wrapper-col="{span:12,offset:5}">
                                        <a-button type="primary" html-type="submit" @click="SetDbConfig">
                                          {{ $t('DbBack.Sure') }}</a-button>
                                        </a-form-item>
                                      </a-form>
                                    </a-spin>
                                  </a-tab-pane>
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
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const messageShowLoad = __ref(undefined);
const DbType = __ref(undefined);
const OnceWriteHistoryCounts = __ref(undefined);
const PartitionType = __ref(undefined);
const td = __ref(undefined);
const ChickHouse = __ref(undefined);
const Influxdb = __ref(undefined);
const pg = __ref(undefined);
function chargeDb(fieldValue) {
  sfcVm.DbType = fieldValue;
}
function GetDbConfig() {
  var componentInstance = sfcVm;
  sfcVm.messageShowLoad = true;
  systemApi.getSystemHistoryConfig({}).then(function (response?: DynamicValue) {
    componentInstance.messageShowLoad = false;
    componentInstance.OnceWriteHistoryCounts = response.data.result.OnceWriteHistoryCounts;
    componentInstance.DbType = response.data.result.HistoryRecordDbType;
    componentInstance.PartitionType = response.data.result.PartitionType;
    componentInstance.td.TDengineHost = response.data.result.TDengineHost;
    componentInstance.td.TDenginePassWord = response.data.result.TDenginePassWord;
    componentInstance.td.TDengineUserName = response.data.result.TDengineUserName;
    componentInstance.td.TDenginePort = response.data.result.TDenginePort;
    componentInstance.ChickHouse.ChickHousePort = response.data.result.ChickHousePort;
    componentInstance.ChickHouse.ChickHouseHost = response.data.result.ChickHouseHost;
    componentInstance.ChickHouse.ChickHouseUserName = response.data.result.ChickHouseUserName;
    componentInstance.ChickHouse.ChickHousePassWord = response.data.result.ChickHousePassWord;
    componentInstance.ChickHouse.ChickHouseDataBase = response.data.result.ChickHouseDataBase;
    componentInstance.ChickHouse.ChickHouseConnectTimeout = response.data.result.ChickHouseConnectTimeout;
    componentInstance.ChickHouse.ChickHouseReadTimeout = response.data.result.ChickHouseReadTimeout;
    componentInstance.Influxdb.InfluxdbUrl = response.data.result.InfluxdbUrl;
    componentInstance.Influxdb.InfluxdbVersion = response.data.result.InfluxdbVersion || "2";
    componentInstance.Influxdb.InfluxdbToken = response.data.result.InfluxdbToken;
    componentInstance.Influxdb.InfluxdbOrg = response.data.result.InfluxdbOrg;
    componentInstance.Influxdb.InfluxdbBucket = response.data.result.InfluxdbBucket;
    componentInstance.pg.PGHost = response.data.result.PGHost;
    componentInstance.pg.PGPort = response.data.result.PGPort;
    componentInstance.pg.PGDbName = response.data.result.PGDbName;
    componentInstance.pg.PGUser = response.data.result.PGUser;
    componentInstance.pg.PGPassWord = response.data.result.PGPassWord;
  }).catch(function (itemValue?: DynamicValue) {
    componentInstance.messageShowLoad = false;
  });
}
function SetDbConfig() {
  var componentInstanceSecondary = sfcVm,
    historyRecordDbTypeRecord: Record<string, DynamicValue> = {
      HistoryRecordDbType: componentInstanceSecondary.DbType,
      PartitionType: componentInstanceSecondary.PartitionType,
      OnceWriteHistoryCounts: componentInstanceSecondary.OnceWriteHistoryCounts,
      TDengineHost: componentInstanceSecondary.td.TDengineHost,
      TDenginePassWord: componentInstanceSecondary.td.TDenginePassWord,
      TDenginePort: componentInstanceSecondary.td.TDenginePort,
      TDengineUserName: componentInstanceSecondary.td.TDengineUserName,
      ChickHousePort: componentInstanceSecondary.ChickHouse.ChickHousePort,
      ChickHouseHost: componentInstanceSecondary.ChickHouse.ChickHouseHost,
      ChickHouseUserName: componentInstanceSecondary.ChickHouse.ChickHouseUserName,
      ChickHousePassWord: componentInstanceSecondary.ChickHouse.ChickHousePassWord,
      ChickHouseDataBase: componentInstanceSecondary.ChickHouse.ChickHouseDataBase,
      ChickHouseConnectTimeout: componentInstanceSecondary.ChickHouse.ChickHouseConnectTimeout,
      ChickHouseReadTimeout: componentInstanceSecondary.ChickHouse.ChickHouseReadTimeout,
      InfluxdbUrl: componentInstanceSecondary.Influxdb.InfluxdbUrl,
      InfluxdbVersion: componentInstanceSecondary.Influxdb.InfluxdbVersion,
      InfluxdbToken: componentInstanceSecondary.Influxdb.InfluxdbToken,
      InfluxdbOrg: componentInstanceSecondary.Influxdb.InfluxdbOrg,
      InfluxdbBucket: componentInstanceSecondary.Influxdb.InfluxdbBucket,
      PGHost: componentInstanceSecondary.pg.PGHost,
      PGPort: componentInstanceSecondary.pg.PGPort,
      PGDbName: componentInstanceSecondary.pg.PGDbName,
      PGUser: componentInstanceSecondary.pg.PGUser,
      PGPassWord: componentInstanceSecondary.pg.PGPassWord
    };
  sfcVm.Configuring = true;
  systemApi.saveSystemHistoryConfig(historyRecordDbTypeRecord).then(function (responseSecondary?: DynamicValue) {
    responseSecondary.data.code == 0 ? __message.success(componentInstanceSecondary.$t("DbBack.ConfigureSuccess")) : -3 == responseSecondary.data.code ? __message.error(componentInstanceSecondary.$t("DbBack.DbConnectError")) : __message.error(componentInstanceSecondary.$t("DbBack.ConfigureFailed"));
  }).finally(function () {
    componentInstanceSecondary.Configuring = false;
  });
}
const __state: Record<string, DynamicValue> = {
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get DbType() {return DbType.value;},
  set DbType(v: DynamicValue) {DbType.value = v;},
  get OnceWriteHistoryCounts() {return OnceWriteHistoryCounts.value;},
  set OnceWriteHistoryCounts(v: DynamicValue) {OnceWriteHistoryCounts.value = v;},
  get PartitionType() {return PartitionType.value;},
  set PartitionType(v: DynamicValue) {PartitionType.value = v;},
  get td() {return td.value;},
  set td(v: DynamicValue) {td.value = v;},
  get ChickHouse() {return ChickHouse.value;},
  set ChickHouse(v: DynamicValue) {ChickHouse.value = v;},
  get Influxdb() {return Influxdb.value;},
  set Influxdb(v: DynamicValue) {Influxdb.value = v;},
  get pg() {return pg.value;},
  set pg(v: DynamicValue) {pg.value = v;},
  get form() {return form;},
  chargeDb: chargeDb,
  GetDbConfig: GetDbConfig,
  SetDbConfig: SetDbConfig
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
messageShowLoad.value = false;
DbType.value = "1";
OnceWriteHistoryCounts.value = 100;
PartitionType.value = 1;
td.value = {
  TDengineHost: "127.0.0.1",
  TDenginePassWord: "taosdata",
  TDenginePort: 6041,
  TDengineUserName: "root"
};
ChickHouse.value = {
  ChickHousePort: 9000,
  ChickHouseHost: "",
  ChickHouseUserName: "",
  ChickHousePassWord: "",
  ChickHouseDataBase: "",
  ChickHouseConnectTimeout: "",
  ChickHouseReadTimeout: ""
};
Influxdb.value = {
  InfluxdbVersion: "2",
  InfluxdbUrl: "",
  InfluxdbToken: "",
  InfluxdbOrg: "",
  InfluxdbBucket: ""
};
pg.value = {
  PGHost: "",
  PGPort: 5432,
  PGDbName: "",
  PGUser: "",
  PGPassWord: ""
};
__onMounted(function () {
  sfcVm.GetDbConfig();
});
defineExpose(sfcVm);</script>
<style src="@/styles/views/ops/HistoryManager.css"></style>
