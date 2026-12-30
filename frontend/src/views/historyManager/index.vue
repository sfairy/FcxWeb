<template>
<div class="page-header-index-wide">
  <a-card :style="{height:&quot;100%&quot;}" :bordered="false" :bodyStyle="{padding:&quot;16px&quot;,height:&quot;100%&quot;}">
    <a-tabs default-active-key="3">
      <a-tab-pane key="1" :tab="$t(&quot;DbBack.DbConfig&quot;)">
        <a-spin :tip="$t(&quot;DbBack.Loading&quot;)" :spinning="messageShowLoad">
          <a-form :label-col="{span:5}" :wrapper-col="{span:12}">
            <a-form-item :label="$t(&quot;DbBack.DbType&quot;)">
              <a-select v-model="DbType" @select="chargeDb">
                <a-select-option value="1">
                  {{ " "+$t("DbBack.BuiltIn")+" " }}</a-select-option>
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
                          <a-form-item :label="$t(&quot;DbBack.DbServer&quot;)">
                            <a-input v-model="td.TDengineHost">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;DbBack.DbServerPort&quot;)">
                            <a-input v-model="td.TDenginePort">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;DbBack.DbUserName&quot;)">
                            <a-input v-model="td.TDengineUserName">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;DbBack.DbPassword&quot;)">
                            <a-input v-model="td.TDenginePassWord">
                            </a-input>
                          </a-form-item>
                        </div>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="3==DbType">
                        <div>
                          <a-form-item :label="$t(&quot;DbBack.DbServer&quot;)">
                            <a-input v-model="ChickHouse.ChickHouseHost">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;DbBack.DbServerPort&quot;)">
                            <a-input v-model="ChickHouse.ChickHousePort">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;DbBack.DbName&quot;)">
                            <a-input v-model="ChickHouse.ChickHouseDataBase">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;DbBack.DbUserName&quot;)">
                            <a-input v-model="ChickHouse.ChickHouseUserName">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;DbBack.DbPassword&quot;)">
                            <a-input v-model="ChickHouse.ChickHousePassWord">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;DbBack.ConnOutTime&quot;)">
                            <a-input v-model="ChickHouse.ChickHouseConnectTimeout">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;DbBack.ReadOutTime&quot;)">
                            <a-input v-model="ChickHouse.ChickHouseReadTimeout">
                            </a-input>
                          </a-form-item>
                        </div>
                      </template>
                      <template v-else>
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
                              <a-form-item :label="$t(&quot;DbBack.InfluxdbUrl&quot;)">
                                <a-input v-model="Influxdb.InfluxdbUrl">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t(&quot;DbBack.InfluxdbToken&quot;)">
                                <a-input v-model="Influxdb.InfluxdbToken">
                                </a-input>
                              </a-form-item>
                              <template v-if="2==Influxdb.InfluxdbVersion">
                                <a-form-item :label="$t(&quot;DbBack.InfluxdbOrg&quot;)">
                                  <a-input v-model="Influxdb.InfluxdbOrg">
                                  </a-input>
                                </a-form-item>
                              </template>
                              <template v-else>
                              </template>
                              <a-form-item :label="3==Influxdb.InfluxdbVersion?&quot;InfluxDB Database&quot;:$t(&quot;DbBack.InfluxdbBucket&quot;)">
                                <a-input v-model="Influxdb.InfluxdbBucket">
                                </a-input>
                              </a-form-item>
                            </div>
                          </template>
                          <template v-else>
                          </template>
                          <template v-if="5==DbType">
                            <div>
                              <a-form-item :label="$t(&quot;DbBack.DbServer&quot;)">
                                <a-input v-model="pg.PGHost">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t(&quot;DbBack.DbServerPort&quot;)">
                                <a-input v-model="pg.PGPort">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t(&quot;DbBack.DbName&quot;)">
                                <a-input v-model="pg.PGDbName">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t(&quot;DbBack.DbUserName&quot;)">
                                <a-input v-model="pg.PGUser">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t(&quot;DbBack.DbPassword&quot;)">
                                <a-input type="password" v-model="pg.PGPassWord">
                                </a-input>
                              </a-form-item>
                            </div>
                          </template>
                          <template v-else>
                          </template>
                          <a-form-item :wrapper-col="{span:12,offset:5}">
                            <a-button type="primary" html-type="submit" @click="SetDbConfig">
                              {{ " "+$t("DbBack.Sure")+" " }}</a-button>
                            </a-form-item>
                          </a-form>
                        </a-spin>
                      </a-tab-pane>
                      <a-tab-pane key="2" :tab="$t(&quot;DbBack.Partition&quot;)">
                        <a-spin :tip="$t(&quot;DbBack.Loading&quot;)" :spinning="messageShowLoad">
                          <a-form :label-col="{span:5}" :wrapper-col="{span:12}">
                            <a-form-item :label="$t(&quot;DbBack.OneWriteNumbers&quot;)">
                              <a-input v-model="OnceWriteHistoryCounts">
                              </a-input>
                            </a-form-item>
                            <template v-if="1==DbType||5==DbType">
                              <a-form-item :label="$t(&quot;DbBack.PartitionType&quot;)">
                                <a-select v-model="PartitionType">
                                  <a-select-option value="0">
                                    {{ " "+$t("DbBack.PartitionNo")+" " }}</a-select-option>
                                    <a-select-option value="1">
                                      {{ " "+$t("DbBack.PartitionYear")+" " }}</a-select-option>
                                      <a-select-option value="2">
                                        {{ " "+$t("DbBack.PartitionMonth")+" " }}</a-select-option>
                                        <a-select-option value="3">
                                          {{ " "+$t("DbBack.PartitionDay")+" " }}</a-select-option>
                                          <a-select-option value="4">
                                            {{ " "+$t("DbBack.PartitionHour")+" " }}</a-select-option>
                                          </a-select>
                                        </a-form-item>
                                      </template>
                                      <template v-else>
                                      </template>
                                      <a-form-item :wrapper-col="{span:12,offset:5}">
                                        <a-button type="primary" html-type="submit" @click="SetDbConfig">
                                          {{ " "+$t("DbBack.Sure")+" " }}</a-button>
                                        </a-form-item>
                                      </a-form>
                                    </a-spin>
                                  </a-tab-pane>
                                </a-tabs>
                              </a-card>
                            </div>
</template>

<script>import * as module_10 from "@/constants/modules/1d40.js";
import * as module_12 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_d458 from "@/constants/modules/d458.js";
export default {
  data: function () {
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
  mounted: function () {
    this.GetDbConfig();
  },
  methods: {
    chargeDb: function (param21) {
      this.DbType = param21;
    },
    GetDbConfig: function () {
      var vm23 = this;
      this.messageShowLoad = true;
      module_10.y({}).then(function (param25) {
        vm23.messageShowLoad = false;
        vm23.OnceWriteHistoryCounts = param25.data.result.OnceWriteHistoryCounts;
        vm23.DbType = param25.data.result.HistoryRecordDbType;
        vm23.PartitionType = param25.data.result.PartitionType;
        vm23.td.TDengineHost = param25.data.result.TDengineHost;
        vm23.td.TDenginePassWord = param25.data.result.TDenginePassWord;
        vm23.td.TDengineUserName = param25.data.result.TDengineUserName;
        vm23.td.TDenginePort = param25.data.result.TDenginePort;
        vm23.ChickHouse.ChickHousePort = param25.data.result.ChickHousePort;
        vm23.ChickHouse.ChickHouseHost = param25.data.result.ChickHouseHost;
        vm23.ChickHouse.ChickHouseUserName = param25.data.result.ChickHouseUserName;
        vm23.ChickHouse.ChickHousePassWord = param25.data.result.ChickHousePassWord;
        vm23.ChickHouse.ChickHouseDataBase = param25.data.result.ChickHouseDataBase;
        vm23.ChickHouse.ChickHouseConnectTimeout = param25.data.result.ChickHouseConnectTimeout;
        vm23.ChickHouse.ChickHouseReadTimeout = param25.data.result.ChickHouseReadTimeout;
        vm23.Influxdb.InfluxdbUrl = param25.data.result.InfluxdbUrl;
        vm23.Influxdb.InfluxdbVersion = param25.data.result.InfluxdbVersion || "2";
        vm23.Influxdb.InfluxdbToken = param25.data.result.InfluxdbToken;
        vm23.Influxdb.InfluxdbOrg = param25.data.result.InfluxdbOrg;
        vm23.Influxdb.InfluxdbBucket = param25.data.result.InfluxdbBucket;
        vm23.pg.PGHost = param25.data.result.PGHost;
        vm23.pg.PGPort = param25.data.result.PGPort;
        vm23.pg.PGDbName = param25.data.result.PGDbName;
        vm23.pg.PGUser = param25.data.result.PGUser;
        vm23.pg.PGPassWord = param25.data.result.PGPassWord;
      }).catch(function (param27) {
        vm23.messageShowLoad = false;
      });
    },
    SetDbConfig: function () {
      var vm29 = this,
        record30 = {
          HistoryRecordDbType: vm29.DbType,
          PartitionType: vm29.PartitionType,
          OnceWriteHistoryCounts: vm29.OnceWriteHistoryCounts,
          TDengineHost: vm29.td.TDengineHost,
          TDenginePassWord: vm29.td.TDenginePassWord,
          TDenginePort: vm29.td.TDenginePort,
          TDengineUserName: vm29.td.TDengineUserName,
          ChickHousePort: vm29.ChickHouse.ChickHousePort,
          ChickHouseHost: vm29.ChickHouse.ChickHouseHost,
          ChickHouseUserName: vm29.ChickHouse.ChickHouseUserName,
          ChickHousePassWord: vm29.ChickHouse.ChickHousePassWord,
          ChickHouseDataBase: vm29.ChickHouse.ChickHouseDataBase,
          ChickHouseConnectTimeout: vm29.ChickHouse.ChickHouseConnectTimeout,
          ChickHouseReadTimeout: vm29.ChickHouse.ChickHouseReadTimeout,
          InfluxdbUrl: vm29.Influxdb.InfluxdbUrl,
          InfluxdbVersion: vm29.Influxdb.InfluxdbVersion,
          InfluxdbToken: vm29.Influxdb.InfluxdbToken,
          InfluxdbOrg: vm29.Influxdb.InfluxdbOrg,
          InfluxdbBucket: vm29.Influxdb.InfluxdbBucket,
          PGHost: vm29.pg.PGHost,
          PGPort: vm29.pg.PGPort,
          PGDbName: vm29.pg.PGDbName,
          PGUser: vm29.pg.PGUser,
          PGPassWord: vm29.pg.PGPassWord
        };
      this.Configuring = true;
      module_10.O(record30).then(function (param33) {
        param33.data.code == 0 ? vm29.$message.success(vm29.$t("DbBack.ConfigureSuccess")) : -3 == param33.data.code ? vm29.$message.error(vm29.$t("DbBack.DbConnectError")) : vm29.$message.error(vm29.$t("DbBack.ConfigureFailed"));
      }).finally(function (param35) {
        vm29.Configuring = false;
      });
    }
  },
  watch: {}
};</script>
<style src="@/styles/chunks/chunk-265e6bd4.css"></style>
