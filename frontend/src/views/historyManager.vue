<template>
<div class="page-header-index-wide">
  <a-card :style="{height:'100%'}" :bordered="false" :bodyStyle="{padding:'16px',height:'100%'}">
    <a-tabs default-active-key="3">
      <a-tab-pane key="1" :tab="$t('DbBack.DbConfig')">
        <a-spin :tip="$t('DbBack.Loading')" :spinning="messageShowLoad">
          <a-form :label-col="{span:5}" :wrapper-col="{span:12}">
            <a-form-item :label="$t('DbBack.DbType')">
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
                      <template v-else>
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
                              <template v-else>
                              </template>
                              <a-form-item :label="3==Influxdb.InfluxdbVersion?'InfluxDB Database':$t('DbBack.InfluxdbBucket')">
                                <a-input v-model="Influxdb.InfluxdbBucket">
                                </a-input>
                              </a-form-item>
                            </div>
                          </template>
                          <template v-else>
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
                          <template v-else>
                          </template>
                          <a-form-item :wrapper-col="{span:12,offset:5}">
                            <a-button type="primary" html-type="submit" @click="SetDbConfig">
                              {{ " "+$t("DbBack.Sure")+" " }}</a-button>
                            </a-form-item>
                          </a-form>
                        </a-spin>
                      </a-tab-pane>
                      <a-tab-pane key="2" :tab="$t('DbBack.Partition')">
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

<script>import * as systemApi from "@/api/services/systemApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
    chargeDb: function (value) {
      this.DbType = value;
    },
    GetDbConfig: function () {
      var componentInstance = this;
      this.messageShowLoad = true;
      systemApi.getSystemHistoryConfig({}).then(function (response) {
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
      }).catch(function (itemValue) {
        componentInstance.messageShowLoad = false;
      });
    },
    SetDbConfig: function () {
      var componentInstance2 = this,
        historyRecordDbTypeRecord = {
          HistoryRecordDbType: componentInstance2.DbType,
          PartitionType: componentInstance2.PartitionType,
          OnceWriteHistoryCounts: componentInstance2.OnceWriteHistoryCounts,
          TDengineHost: componentInstance2.td.TDengineHost,
          TDenginePassWord: componentInstance2.td.TDenginePassWord,
          TDenginePort: componentInstance2.td.TDenginePort,
          TDengineUserName: componentInstance2.td.TDengineUserName,
          ChickHousePort: componentInstance2.ChickHouse.ChickHousePort,
          ChickHouseHost: componentInstance2.ChickHouse.ChickHouseHost,
          ChickHouseUserName: componentInstance2.ChickHouse.ChickHouseUserName,
          ChickHousePassWord: componentInstance2.ChickHouse.ChickHousePassWord,
          ChickHouseDataBase: componentInstance2.ChickHouse.ChickHouseDataBase,
          ChickHouseConnectTimeout: componentInstance2.ChickHouse.ChickHouseConnectTimeout,
          ChickHouseReadTimeout: componentInstance2.ChickHouse.ChickHouseReadTimeout,
          InfluxdbUrl: componentInstance2.Influxdb.InfluxdbUrl,
          InfluxdbVersion: componentInstance2.Influxdb.InfluxdbVersion,
          InfluxdbToken: componentInstance2.Influxdb.InfluxdbToken,
          InfluxdbOrg: componentInstance2.Influxdb.InfluxdbOrg,
          InfluxdbBucket: componentInstance2.Influxdb.InfluxdbBucket,
          PGHost: componentInstance2.pg.PGHost,
          PGPort: componentInstance2.pg.PGPort,
          PGDbName: componentInstance2.pg.PGDbName,
          PGUser: componentInstance2.pg.PGUser,
          PGPassWord: componentInstance2.pg.PGPassWord
        };
      this.Configuring = true;
      systemApi.saveSystemHistoryConfig(historyRecordDbTypeRecord).then(function (response2) {
        response2.data.code == 0 ? componentInstance2.$message.success(componentInstance2.$t("DbBack.ConfigureSuccess")) : -3 == response2.data.code ? componentInstance2.$message.error(componentInstance2.$t("DbBack.DbConnectError")) : componentInstance2.$message.error(componentInstance2.$t("DbBack.ConfigureFailed"));
      }).finally(function (currentValue) {
        componentInstance2.Configuring = false;
      });
    }
  },
  watch: {}
};</script>
<style>
/* 反编译自原项目编译样式 chunk-265e6bd4.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-26e376cb 0.4s linear infinite;
  animation: nprogress-spinner-26e376cb 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-26e376cb {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-26e376cb {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.ant-form-item {
  margin-bottom: 5px;
}
.page-header-index-wide {
  padding: 20px;
}
.account-settings-info-main {
  width: 100%;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  height: 100%;
  overflow: auto;
}
.account-settings-info-main.mobile {
  display: block;
}
.account-settings-info-main.mobile .account-settings-info-left {
  border-right: unset;
  border-bottom: 1px solid #e8e8e8;
  width: 100%;
  height: 50px;
  overflow-x: auto;
  overflow-y: scroll;
}
.account-settings-info-main.mobile .account-settings-info-right {
  padding: 20px 40px;
}
.account-settings-info-main .account-settings-info-left {
  border-right: 1px solid #e8e8e8;
  width: 224px;
}
.account-settings-info-main .account-settings-info-right {
  -webkit-box-flex: 1;
  -ms-flex: 1 1;
  flex: 1 1;
  padding: 8px 40px;
}
.account-settings-info-main .account-settings-info-right .account-settings-info-title {
  color: rgba(0, 0, 0, 0.85);
  font-size: 20px;
  font-weight: 500;
  line-height: 28px;
  margin-bottom: 12px;
}
.account-settings-info-main .account-settings-info-right .account-settings-info-view {
  padding-top: 12px;
}
</style>
