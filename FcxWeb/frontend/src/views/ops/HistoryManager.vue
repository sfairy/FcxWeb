<template>

<div class="page-header-index-wide view-history-manager">
  <a-card class="u-height-100pct" :bordered="false" :bodyStyle="{padding:'16px',height:'100%'}">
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const messageShowLoad = ref(undefined);
const DbType = ref(undefined);
const OnceWriteHistoryCounts = ref(undefined);
const PartitionType = ref(undefined);
const td = ref(undefined);
const ChickHouse = ref(undefined);
const Influxdb = ref(undefined);
const pg = ref(undefined);
function chargeDb(fieldValue) {
  state.DbType = fieldValue;
}
function GetDbConfig() {
  state.messageShowLoad = true;
  systemApi.getSystemHistoryConfig({}).then(function (response?: DynamicValue) {
    state.messageShowLoad = false;
    state.OnceWriteHistoryCounts = response.data.result.OnceWriteHistoryCounts;
    state.DbType = response.data.result.HistoryRecordDbType;
    state.PartitionType = response.data.result.PartitionType;
    state.td.TDengineHost = response.data.result.TDengineHost;
    state.td.TDenginePassWord = response.data.result.TDenginePassWord;
    state.td.TDengineUserName = response.data.result.TDengineUserName;
    state.td.TDenginePort = response.data.result.TDenginePort;
    state.ChickHouse.ChickHousePort = response.data.result.ChickHousePort;
    state.ChickHouse.ChickHouseHost = response.data.result.ChickHouseHost;
    state.ChickHouse.ChickHouseUserName = response.data.result.ChickHouseUserName;
    state.ChickHouse.ChickHousePassWord = response.data.result.ChickHousePassWord;
    state.ChickHouse.ChickHouseDataBase = response.data.result.ChickHouseDataBase;
    state.ChickHouse.ChickHouseConnectTimeout = response.data.result.ChickHouseConnectTimeout;
    state.ChickHouse.ChickHouseReadTimeout = response.data.result.ChickHouseReadTimeout;
    state.Influxdb.InfluxdbUrl = response.data.result.InfluxdbUrl;
    state.Influxdb.InfluxdbVersion = response.data.result.InfluxdbVersion || "2";
    state.Influxdb.InfluxdbToken = response.data.result.InfluxdbToken;
    state.Influxdb.InfluxdbOrg = response.data.result.InfluxdbOrg;
    state.Influxdb.InfluxdbBucket = response.data.result.InfluxdbBucket;
    state.pg.PGHost = response.data.result.PGHost;
    state.pg.PGPort = response.data.result.PGPort;
    state.pg.PGDbName = response.data.result.PGDbName;
    state.pg.PGUser = response.data.result.PGUser;
    state.pg.PGPassWord = response.data.result.PGPassWord;
  }).catch(function (itemValue?: DynamicValue) {
    state.messageShowLoad = false;
  });
}
function SetDbConfig() {
    var historyRecordDbTypeRecord: Record<string, DynamicValue> = {
      HistoryRecordDbType: state.DbType,
      PartitionType: state.PartitionType,
      OnceWriteHistoryCounts: state.OnceWriteHistoryCounts,
      TDengineHost: state.td.TDengineHost,
      TDenginePassWord: state.td.TDenginePassWord,
      TDenginePort: state.td.TDenginePort,
      TDengineUserName: state.td.TDengineUserName,
      ChickHousePort: state.ChickHouse.ChickHousePort,
      ChickHouseHost: state.ChickHouse.ChickHouseHost,
      ChickHouseUserName: state.ChickHouse.ChickHouseUserName,
      ChickHousePassWord: state.ChickHouse.ChickHousePassWord,
      ChickHouseDataBase: state.ChickHouse.ChickHouseDataBase,
      ChickHouseConnectTimeout: state.ChickHouse.ChickHouseConnectTimeout,
      ChickHouseReadTimeout: state.ChickHouse.ChickHouseReadTimeout,
      InfluxdbUrl: state.Influxdb.InfluxdbUrl,
      InfluxdbVersion: state.Influxdb.InfluxdbVersion,
      InfluxdbToken: state.Influxdb.InfluxdbToken,
      InfluxdbOrg: state.Influxdb.InfluxdbOrg,
      InfluxdbBucket: state.Influxdb.InfluxdbBucket,
      PGHost: state.pg.PGHost,
      PGPort: state.pg.PGPort,
      PGDbName: state.pg.PGDbName,
      PGUser: state.pg.PGUser,
      PGPassWord: state.pg.PGPassWord
    };
  state.Configuring = true;
  systemApi.saveSystemHistoryConfig(historyRecordDbTypeRecord).then(function (response) {
    isSuccessCode(response.data.code) ? message.success(state.$t("DbBack.ConfigureSuccess")) : -3 == response.data.code ? message.error(state.$t("DbBack.DbConnectError")) : message.error(state.$t("DbBack.ConfigureFailed"));
  }).finally(function () {
    state.Configuring = false;
  });
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
onMounted(function () {
  state.GetDbConfig();
});
defineExpose(state);</script>
<style src="@/styles/views/ops/HistoryManager.css"></style>
