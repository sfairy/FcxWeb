<template>
<div class="page-header-index-wide">
  <a-card :style="{height:'100%'}" :bordered="false" :bodyStyle="{padding:'16px',height:'100%'}">
    <a-tabs default-active-key="3" @change="callback">
      <a-tab-pane :tab="$t('DbBack.DbConfig')" key="3">
        <a-spin :tip="$t('DbBack.Loading')" :spinning="messageShowLoad">
          <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:12}">
            <a-form-item :label="$t('DbBack.DbType')">
              <a-select v-decorator="['DbType',{rules:[{required:true,message:$t('DbBack.DbType')}]}]" @select="chargeDb">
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
                      <a-form-item :label="$t('DbBack.DbServer')">
                        <a-input v-decorator="['DbServer',{rules:[{required:true,message:$t('DbBack.DbServer')}]}]">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label="$t('DbBack.DbServerPort')">
                        <a-input v-decorator="['DbServerPort',{rules:[{required:true,message:$t('DbBack.DbServerPort')}]}]">
                        </a-input>
                      </a-form-item>
                      <template v-if="0==DbType">
                        <a-form-item :label="$t('DbBack.DbName')">
                          <a-input v-decorator="['DbName',{rules:[{required:true,message:$t('DbBack.DbName')}]}]">
                          </a-input>
                        </a-form-item>
                      </template>
                      <a-form-item :label="$t('DbBack.DbUserName')">
                        <a-input v-decorator="['DbUserName',{rules:[{required:true,message:$t('DbBack.DbUserName')}]}]">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label="$t('DbBack.DbPassword')">
                        <a-input type="password" v-decorator="['DbPassword',{rules:[{required:true,message:$t('DbBack.DbPassword')}]}]">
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
                    <a-checkbox-group style="margin-bottom: 10px" v-model="GetTables" @change="onChange">
                      <a-row>
                        <template v-for="(item, index) in SystemTables">
                          <a-col :span="8" :key="index">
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
                            <a-icon type="upload">
                            </a-icon>
                            {{ $t('DbBack.BackupUpload') }}</a-button>
                          </a-upload>
                          <a-spin :tip="$t('DbBack.Restoring')" :spinning="messageShowLoad">
                            <a-table rowKey="FileName" :pagination="pagination" :columns="columns" :data-source="BackupList">
                              <template v-for="(item, index) in columns">
                                <template :slot="item.slotName">
                                  <span :key="index">
                                    {{ $t(item.slotName) }}</span>
                                  </template>
                                </template>
                                <template #Opt="slotScope, slotData">
                                  <div>
                                    <a style="cursor: pointer; color: #13C2C2" type="link" @click="DbRestore(slotData.FilePath)">
                                      <a-icon type="reload">
                                      </a-icon>
                                      <span style="margin-left: 2px">
                                        {{ $t('DbBack.Restore') }}</span>
                                      </a>
                                      <a-divider type="vertical">
                                      </a-divider>
                                      <a style="cursor: pointer; color: #13C2C2" type="link" @click="DbDown(slotData.FilePath)">
                                        <a-icon type="download">
                                        </a-icon>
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

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as routes from "@/constants/routes.js";
import * as request2 from "@/api/services/request.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
function resolveValue(value) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.DBBACKUP, request2.httpMethods.POST, itemValue, {
            timeout: 600000
          }));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue8);
  }))).apply(this, arguments);
}
function resolveValue2(currentValue) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.GETTABLESLIST, request2.httpMethods.POST, fieldValue, {
            timeout: 600000
          }));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue9);
  }))).apply(this, arguments);
}
function resolveValue3(entryValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10(dataValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.GETBACKUPLIST, request2.httpMethods.POST, dataValue, {
            timeout: 600000
          }));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue10);
  }))).apply(this, arguments);
}
function resolveValue4(optionValue) {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11(inputValue) {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.DBRESTORE, request2.httpMethods.POST, inputValue, {
            timeout: 3600000
          }));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue11);
  }))).apply(this, arguments);
}
function resolveValue5(resultValue) {
  return aResult5.apply(this, arguments);
}
function aResult5() {
  return (aResult5 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue12(selectedValue) {
    return regeneratorRuntime.a().wrap(function (prevValue5) {
      for (;;) switch (prevValue5.prev = prevValue5.next) {
        case 0:
          return prevValue5.abrupt("return", request2.request(routes.DBDOWN, request2.httpMethods.POST, selectedValue, {
            timeout: 3600000
          }));
        case 1:
        case "end":
          return prevValue5.stop();
      }
    }, resolveValue12);
  }))).apply(this, arguments);
}
function resolveValue6(cellValue) {
  return aResult6.apply(this, arguments);
}
function aResult6() {
  return (aResult6 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue13(rowValue) {
    return regeneratorRuntime.a().wrap(function (prevValue6) {
      for (;;) switch (prevValue6.prev = prevValue6.next) {
        case 0:
          return prevValue6.abrupt("return", request2.request(routes.GETDBCONFIG, request2.httpMethods.POST, rowValue, {
            timeout: 600000
          }));
        case 1:
        case "end":
          return prevValue6.stop();
      }
    }, resolveValue13);
  }))).apply(this, arguments);
}
function resolveValue7(payloadValue) {
  return aResult7.apply(this, arguments);
}
function aResult7() {
  return (aResult7 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue14(valueA) {
    return regeneratorRuntime.a().wrap(function (prevValue7) {
      for (;;) switch (prevValue7.prev = prevValue7.next) {
        case 0:
          return prevValue7.abrupt("return", request2.request(routes.SETDBCONFIG, request2.httpMethods.POST, valueA, {
            timeout: 600000
          }));
        case 1:
        case "end":
          return prevValue7.stop();
      }
    }, resolveValue14);
  }))).apply(this, arguments);
}
export default {
  data: function () {
    return {
      checkAll: true,
      messageShowLoad: false,
      indeterminate: false,
      SystemTables: [],
      DbType: "1",
      DbConfig: {},
      localUpgradeUrl: routes.SQLUPLOAD,
      GetTables: [],
      Configuring: false,
      form: this.$form.createForm(this),
      BackupList: [],
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      columns: [{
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
      }]
    };
  },
  components: {},
  mounted: function () {
    this.GetDbConfig();
  },
  methods: {
    chargeDb: function (valueB) {
      this.DbType = valueB;
    },
    onCheckAllChange: function (event) {
      Object.assign(this, {
        GetTables: event.target.checked ? this.SystemTables : [],
        indeterminate: false,
        checkAll: event.target.checked
      });
    },
    onChange: function (lengthValue) {
      this.indeterminate = !!lengthValue.length && lengthValue.length < this.SystemTables.length;
      this.checkAll = lengthValue.length === this.SystemTables.length;
    },
    BackUp: function () {
      var componentInstance = this;
      if (this.GetTables.length != 0) {
        var tablesRecord = {
          tables: this.GetTables
        };
        this.messageShowLoad = true;
        resolveValue(tablesRecord).then(function (response2) {
          response2.data.code == 0 ? componentInstance.$message.success(componentInstance.$t("DbBack.BackupsSuccess")) : componentInstance.$message.error(componentInstance.$t("DbBack.BackupsFailed"));
        }).finally(function (valueC) {
          componentInstance.messageShowLoad = false;
        });
      } else componentInstance.$message.error(componentInstance.$t("DbBack.BackupsTips"));
    },
    GetDbConfig: function () {
      var componentInstance2 = this;
      this.messageShowLoad = true;
      resolveValue6({}).then(function (response3) {
        response3.data.code == 0 && (componentInstance2.DbConfig = response3.data.config, componentInstance2.DbType = componentInstance2.DbConfig.DbType, componentInstance2.form.setFieldsValue({
          DbType: componentInstance2.DbConfig.DbType.toString()
        }), componentInstance2.DbType == 0 || componentInstance2.DbType == 3 ? setTimeout(function () {
          componentInstance2.form.setFieldsValue({
            DbUserName: componentInstance2.DbConfig.Mysqluser.toString(),
            DbPassword: componentInstance2.DbConfig.Mysqlpwd.toString(),
            DbServer: componentInstance2.DbConfig.Mysqlhost.toString(),
            DbServerPort: componentInstance2.DbConfig.Mysqlport.toString(),
            DbName: componentInstance2.DbConfig.Mysqldbname.toString()
          });
          componentInstance2.messageShowLoad = false;
        }, 1000) : componentInstance2.messageShowLoad = false);
      }).catch(function (valueD) {
        componentInstance2.messageShowLoad = false;
      });
    },
    SetDbConfig: function () {
      var componentInstance3 = this,
        componentInstance4 = this;
      this.form.validateFields(function (valueE) {
        if (!valueE) {
          var dbTypeRecord = {
            DbType: parseInt(componentInstance3.form.getFieldValue("DbType"))
          };
          dbTypeRecord.DbType != 0 && dbTypeRecord.DbType != 3 || (dbTypeRecord.Mysqluser = componentInstance3.form.getFieldValue("DbUserName"), dbTypeRecord.Mysqlpwd = componentInstance3.form.getFieldValue("DbPassword"), dbTypeRecord.Mysqlhost = componentInstance3.form.getFieldValue("DbServer"), dbTypeRecord.Mysqlport = componentInstance3.form.getFieldValue("DbServerPort"), dbTypeRecord.Mysqldbname = componentInstance3.form.getFieldValue("DbName"));
          componentInstance3.Configuring = true;
          resolveValue7(dbTypeRecord).then(function (response4) {
            response4.data.code == 0 ? (componentInstance4.$message.success(componentInstance4.$t("DbBack.ConfigureSuccess")), componentInstance4.$router.push("/login")) : -3 == response4.data.code ? componentInstance4.$message.error(componentInstance4.$t("DbBack.DbConnectError")) : componentInstance4.$message.error(componentInstance4.$t("DbBack.ConfigureFailed"));
          }).finally(function (valueF) {
            componentInstance4.Configuring = false;
          });
        }
      });
    },
    callback: function (valueG) {
      "2" == valueG ? this.GetBackUpList() : "1" == valueG ? this.GetTablesList() : "3" == valueG && this.GetDbConfig();
    },
    GetTablesList: function () {
      var componentInstance5 = this;
      this.messageShowLoad = true;
      componentInstance5.SystemTables = [];
      resolveValue2().then(function (response5) {
        if (null == response5.data.code) {
          for (var numericValue = 0; numericValue < response5.data.list.length; numericValue++) "" != response5.data.list[numericValue] && componentInstance5.SystemTables.push(response5.data.list[numericValue]);
          componentInstance5.GetTables = componentInstance5.SystemTables;
          componentInstance5.checkAll = true;
        }
      }).finally(function (valueH) {
        componentInstance5.messageShowLoad = false;
      });
    },
    GetBackUpList: function () {
      var componentInstance6 = this;
      this.messageShowLoad = true;
      componentInstance6.BackupList = [];
      resolveValue3().then(function (response6) {
        response6.data.code == 0 && (componentInstance6.BackupList = response6.data.list);
      }).finally(function (valueJ) {
        componentInstance6.messageShowLoad = false;
      });
    },
    DbRestore: function (valueK) {
      var componentInstance7 = this;
      this.messageShowLoad = true;
      resolveValue4({
        DbFilePath: valueK
      }).then(function (response7) {
        response7.data.code == 0 ? (componentInstance7.$message.success(componentInstance7.$t("DbBack.RestoreSuccess")), componentInstance7.$router.push("/login")) : componentInstance7.$message.error(componentInstance7.$t("DbBack.RestoreFailed"));
      }).finally(function (valueL) {
        componentInstance7.messageShowLoad = false;
      });
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        duration: 0
      });
    },
    localUpgradeCharge: function (fileValue) {
      this.dataSource = [];
      if (this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.AuthUploadLoading")), this.$store.state.setting.IsOEM = responseValue.Oem, window.location.reload()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else {
        if ("uploading" === fileValue.file.status) ;else "error" === fileValue.file.status && (this.$message.loading(this.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
          location.reload();
        }, 10000));
      }
      this.messageShowLoad = false;
    },
    DbDown: function (valueM) {
      var componentInstance8 = this;
      resolveValue5({
        DbFilePath: valueM
      }).then(function (response8) {
        if (response8.data.code == 0) {
          var createElementValue = document.createElement("a");
          createElementValue.href = response8.data.path;
          createElementValue.target = "_blank";
          document.body.appendChild(createElementValue);
          createElementValue.click();
          document.body.removeChild(createElementValue);
        } else componentInstance8.$message.error(componentInstance8.$t("DbBack.RestoreFailed"));
      }).finally(function (valueN) {
        componentInstance8.messageShowLoad = false;
      });
    }
  },
  watch: {}
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4647540c.css */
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
  -webkit-animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
  animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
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
.permission-block {
  margin-bottom: 8px;
}
.permission-title {
  margin-bottom: 10px;
  color: #606266;
  font-weight: 500;
}
.menu-permission-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
}
.menu-operation-pane,
.menu-tree-pane {
  max-height: 470px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
}
.menu-tree-pane {
  padding: 8px 8px 8px 4px;
  min-height: 310px;
}
.menu-operation-pane {
  padding: 10px 12px;
  max-height: none;
}
.menu-operation-title {
  margin-bottom: 10px;
  color: #606266;
  font-size: 13px;
  font-weight: 500;
}
.menu-operation-list {
  display: block;
}
.menu-operation-row {
  display: grid;
  grid-template-columns: minmax(120px, 160px) 1fr;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-height: 38px;
  padding: 4px 0;
}
.menu-operation-name {
  min-width: 0;
  overflow: hidden;
  color: #303133;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-operation-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  -webkit-column-gap: 22px;
  -moz-column-gap: 22px;
  column-gap: 22px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.menu-operation-group .ant-checkbox-wrapper {
  margin-left: 0;
  line-height: 24px;
  white-space: nowrap;
}
.device-permission-block {
  height: 100%;
  margin-bottom: 0;
}
.device-permission-tip {
  margin-bottom: 8px;
  color: #909399;
  font-size: 12px;
}
.device-tree-pane {
  height: 430px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 8px 8px 8px 4px;
  background: #fff;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-7ba2c7b0.css */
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
  -webkit-animation: nprogress-spinner-f2146fb6 0.4s linear infinite;
  animation: nprogress-spinner-f2146fb6 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-f2146fb6 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-f2146fb6 {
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
