<template>
<div class="page-header-index-wide">
  <a-card :style="{height:'100%'}" :bordered="false" :bodyStyle="{padding:'16px',height:'100%'}">
    <a-tabs default-active-key="3">
      <a-tab-pane :tab="$t('DbBack.DbConfig')" key="1">
        <a-spin :tip="$t('DbBack.Loading')" :spinning="messageShowLoad">
          <a-form :label-col="{span:5}" :wrapper-col="{span:12}">
            <a-form-item :label="$t('DbBack.DbType')">
              <a-select v-model="DbType" @select="chargeDb">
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
                            <a-input v-model="td.TDengineHost">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbServerPort')">
                            <a-input v-model="td.TDenginePort">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbUserName')">
                            <a-input v-model="td.TDengineUserName">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbPassword')">
                            <a-input v-model="td.TDenginePassWord">
                            </a-input>
                          </a-form-item>
                        </div>
                      </template>
                      <template v-if="3==DbType">
                        <div>
                          <a-form-item :label="$t('DbBack.DbServer')">
                            <a-input v-model="ChickHouse.ChickHouseHost">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbServerPort')">
                            <a-input v-model="ChickHouse.ChickHousePort">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbName')">
                            <a-input v-model="ChickHouse.ChickHouseDataBase">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbUserName')">
                            <a-input v-model="ChickHouse.ChickHouseUserName">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.DbPassword')">
                            <a-input v-model="ChickHouse.ChickHousePassWord">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.ConnOutTime')">
                            <a-input v-model="ChickHouse.ChickHouseConnectTimeout">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('DbBack.ReadOutTime')">
                            <a-input v-model="ChickHouse.ChickHouseReadTimeout">
                            </a-input>
                          </a-form-item>
                        </div>
                      </template>
                      <template v-if="4==DbType">
                        <div>
                          <a-form-item label="InfluxDB Version">
                            <a-select v-model="Influxdb.InfluxdbVersion">
                              <a-select-option value="2">
                                InfluxDB 2.x</a-select-option>
                                <a-select-option value="3">
                                  InfluxDB 3.x</a-select-option>
                                </a-select>
                              </a-form-item>
                              <a-form-item :label="$t('DbBack.InfluxdbUrl')">
                                <a-input v-model="Influxdb.InfluxdbUrl">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('DbBack.InfluxdbToken')">
                                <a-input v-model="Influxdb.InfluxdbToken">
                                </a-input>
                              </a-form-item>
                              <template v-if="2==Influxdb.InfluxdbVersion">
                                <a-form-item :label="$t('DbBack.InfluxdbOrg')">
                                  <a-input v-model="Influxdb.InfluxdbOrg">
                                  </a-input>
                                </a-form-item>
                              </template>
                              <a-form-item :label="3==Influxdb.InfluxdbVersion?'InfluxDB Database':$t('DbBack.InfluxdbBucket')">
                                <a-input v-model="Influxdb.InfluxdbBucket">
                                </a-input>
                              </a-form-item>
                            </div>
                          </template>
                          <template v-if="5==DbType">
                            <div>
                              <a-form-item :label="$t('DbBack.DbServer')">
                                <a-input v-model="pg.PGHost">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('DbBack.DbServerPort')">
                                <a-input v-model="pg.PGPort">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('DbBack.DbName')">
                                <a-input v-model="pg.PGDbName">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('DbBack.DbUserName')">
                                <a-input v-model="pg.PGUser">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('DbBack.DbPassword')">
                                <a-input type="password" v-model="pg.PGPassWord">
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
                              <a-input v-model="OnceWriteHistoryCounts">
                              </a-input>
                            </a-form-item>
                            <template v-if="1==DbType||5==DbType">
                              <a-form-item :label="$t('DbBack.PartitionType')">
                                <a-select v-model="PartitionType">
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as systemApi from "@/api/services/SystemApi";
export default defineLooseComponent({
  data: function(this: any) {
    return {
      messageShowLoad: false,
      DbType: "1",
      OnceWriteHistoryCounts: 100,
      PartitionType: 1,
      td: {
        TDengineHost: "127.0.0.1",
        TDenginePassWord: "taosdata",
        TDenginePort: 6041,
        TDengineUserName: "root"
      },
      ChickHouse: {
        ChickHousePort: 9000,
        ChickHouseHost: "",
        ChickHouseUserName: "",
        ChickHousePassWord: "",
        ChickHouseDataBase: "",
        ChickHouseConnectTimeout: "",
        ChickHouseReadTimeout: ""
      },
      Influxdb: {
        InfluxdbVersion: "2",
        InfluxdbUrl: "",
        InfluxdbToken: "",
        InfluxdbOrg: "",
        InfluxdbBucket: ""
      },
      pg: {
        PGHost: "",
        PGPort: 5432,
        PGDbName: "",
        PGUser: "",
        PGPassWord: ""
      }
    };
  },
  components: {},
  mounted: function(this: any) {
    this.GetDbConfig();
  },
  methods: {
    chargeDb: function(this: any, fieldValue?: any) {
      this.DbType = fieldValue;
    },
    GetDbConfig: function(this: any) {
      var componentInstance = this;
      this.messageShowLoad = true;
      systemApi.getSystemHistoryConfig({}).then(function(this: any, response?: any) {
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
      }).catch(function(this: any, itemValue?: any) {
        componentInstance.messageShowLoad = false;
      });
    },
    SetDbConfig: function(this: any) {
      var componentInstanceSecondary = this,
        historyRecordDbTypeRecord: Record<string, any> = {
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
      this.Configuring = true;
      systemApi.saveSystemHistoryConfig(historyRecordDbTypeRecord).then(function(this: any, responseSecondary?: any) {
        responseSecondary.data.code == 0 ? componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("DbBack.ConfigureSuccess")) : -3 == responseSecondary.data.code ? componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("DbBack.DbConnectError")) : componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("DbBack.ConfigureFailed"));
      }).finally(function(this: any) {
        componentInstanceSecondary.Configuring = false;
      });
    }
  },
  watch: {}
});
</script>
<style src="@/styles/views/ops/HistoryManager.css"></style>
