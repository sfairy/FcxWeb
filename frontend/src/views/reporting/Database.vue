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

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
function resolveValue(fieldValueSecondary) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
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
  }))).apply(this, arguments);
}
function resolveValueSecondary(currentValue) {
  return aResultSecondary.apply(this, arguments);
}
function aResultSecondary() {
  return (aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(fieldValue) {
    return regeneratorRuntime.a().wrap(function (iteratorState) {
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
  }))).apply(this, arguments);
}
function resolveValueTertiary(entryValue) {
  return aResultTertiary.apply(this, arguments);
}
function aResultTertiary() {
  return (aResultTertiary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(dataValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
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
  }))).apply(this, arguments);
}
function resolveValueQuaternary(optionValue) {
  return aResultQuaternary.apply(this, arguments);
}
function aResultQuaternary() {
  return (aResultQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(inputValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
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
  }))).apply(this, arguments);
}
function resolveValueQuinary(resultValue) {
  return aResultQuinary.apply(this, arguments);
}
function aResultQuinary() {
  return (aResultQuinary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(selectedValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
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
  }))).apply(this, arguments);
}
function resolveValueSenary(cellValue) {
  return aResultSenary.apply(this, arguments);
}
function aResultSenary() {
  return (aResultSenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup(rowValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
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
  }))).apply(this, arguments);
}
function resolveValueSeptenary(payloadValue) {
  return aResultSeptenary.apply(this, arguments);
}
function aResultSeptenary() {
  return (aResultSeptenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached(fieldValueTertiary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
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
    chargeDb: function (fieldValueQuaternary) {
      this.DbType = fieldValueQuaternary;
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
        resolveValue(tablesRecord).then(function (response) {
          response.data.code == 0 ? componentInstance.$message.success(componentInstance.$t("DbBack.BackupsSuccess")) : componentInstance.$message.error(componentInstance.$t("DbBack.BackupsFailed"));
        }).finally(function (fieldValueQuinary) {
          componentInstance.messageShowLoad = false;
        });
      } else componentInstance.$message.error(componentInstance.$t("DbBack.BackupsTips"));
    },
    GetDbConfig: function () {
      var componentInstanceSecondary = this;
      this.messageShowLoad = true;
      resolveValueSenary({}).then(function (responseSecondary) {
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
      }).catch(function (fieldValueSenary) {
        componentInstanceSecondary.messageShowLoad = false;
      });
    },
    SetDbConfig: function () {
      var componentInstanceTertiary = this,
        componentInstanceQuaternary = this;
      this.form.validateFields(function (fieldValueSeptenary) {
        if (!fieldValueSeptenary) {
          var dbTypeRecord = {
            DbType: parseInt(componentInstanceTertiary.form.getFieldValue("DbType"))
          };
          dbTypeRecord.DbType != 0 && dbTypeRecord.DbType != 3 || (dbTypeRecord.Mysqluser = componentInstanceTertiary.form.getFieldValue("DbUserName"), dbTypeRecord.Mysqlpwd = componentInstanceTertiary.form.getFieldValue("DbPassword"), dbTypeRecord.Mysqlhost = componentInstanceTertiary.form.getFieldValue("DbServer"), dbTypeRecord.Mysqlport = componentInstanceTertiary.form.getFieldValue("DbServerPort"), dbTypeRecord.Mysqldbname = componentInstanceTertiary.form.getFieldValue("DbName"));
          componentInstanceTertiary.Configuring = true;
          resolveValueSeptenary(dbTypeRecord).then(function (responseTertiary) {
            responseTertiary.data.code == 0 ? (componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("DbBack.ConfigureSuccess")), componentInstanceQuaternary.$router.push("/login")) : -3 == responseTertiary.data.code ? componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("DbBack.DbConnectError")) : componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("DbBack.ConfigureFailed"));
          }).finally(function (fieldValueOctonary) {
            componentInstanceQuaternary.Configuring = false;
          });
        }
      });
    },
    callback: function (fieldValueNonary) {
      "2" == fieldValueNonary ? this.GetBackUpList() : "1" == fieldValueNonary ? this.GetTablesList() : "3" == fieldValueNonary && this.GetDbConfig();
    },
    GetTablesList: function () {
      var componentInstanceQuinary = this;
      this.messageShowLoad = true;
      componentInstanceQuinary.SystemTables = [];
      resolveValueSecondary().then(function (responseQuaternary) {
        if (null == responseQuaternary.data.code) {
          for (var numericValue = 0; numericValue < responseQuaternary.data.list.length; numericValue++) "" != responseQuaternary.data.list[numericValue] && componentInstanceQuinary.SystemTables.push(responseQuaternary.data.list[numericValue]);
          componentInstanceQuinary.GetTables = componentInstanceQuinary.SystemTables;
          componentInstanceQuinary.checkAll = true;
        }
      }).finally(function (fieldValueDenary) {
        componentInstanceQuinary.messageShowLoad = false;
      });
    },
    GetBackUpList: function () {
      var componentInstanceSenary = this;
      this.messageShowLoad = true;
      componentInstanceSenary.BackupList = [];
      resolveValueTertiary().then(function (responseQuinary) {
        responseQuinary.data.code == 0 && (componentInstanceSenary.BackupList = responseQuinary.data.list);
      }).finally(function (fieldValueAuxiliary) {
        componentInstanceSenary.messageShowLoad = false;
      });
    },
    DbRestore: function (fieldValueAlternate) {
      var componentInstanceSeptenary = this;
      this.messageShowLoad = true;
      resolveValueQuaternary({
        DbFilePath: fieldValueAlternate
      }).then(function (responseSenary) {
        responseSenary.data.code == 0 ? (componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("DbBack.RestoreSuccess")), componentInstanceSeptenary.$router.push("/login")) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("DbBack.RestoreFailed"));
      }).finally(function (fieldValueBackup) {
        componentInstanceSeptenary.messageShowLoad = false;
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
    DbDown: function (fieldValueCached) {
      var componentInstanceOctonary = this;
      resolveValueQuinary({
        DbFilePath: fieldValueCached
      }).then(function (responseSeptenary) {
        if (responseSeptenary.data.code == 0) {
          var createElementValue = document.createElement("a");
          createElementValue.href = responseSeptenary.data.path;
          createElementValue.target = "_blank";
          document.body.appendChild(createElementValue);
          createElementValue.click();
          document.body.removeChild(createElementValue);
        } else componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("DbBack.RestoreFailed"));
      }).finally(function (fieldValueCandidate) {
        componentInstanceOctonary.messageShowLoad = false;
      });
    }
  },
  watch: {}
};</script>
<style>
.week-mode[data-v-5fe1246f]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-5fe1246f]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-5fe1246f]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-5fe1246f]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-5fe1246f]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-5fe1246f],.ant-select-dropdown-menu[data-v-5fe1246f],.ant-select-tree[data-v-5fe1246f]{-ms-overflow-style:none}.ant-cascader-menu[data-v-5fe1246f]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-5fe1246f]::-webkit-scrollbar,.ant-select-tree[data-v-5fe1246f]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-5fe1246f]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-5fe1246f]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-5fe1246f]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-5fe1246f]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-5fe1246f]::-webkit-scrollbar-track,.ant-select-tree[data-v-5fe1246f]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-5fe1246f]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-5fe1246f]::-webkit-scrollbar-button,.ant-select-tree[data-v-5fe1246f]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-5fe1246f]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-5fe1246f]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-5fe1246f]{pointer-events:none}#nprogress .bar[data-v-5fe1246f]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-5fe1246f]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-5fe1246f]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-5fe1246f]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-5fe1246f .4s linear infinite;animation:nprogress-spinner-5fe1246f .4s linear infinite}.nprogress-custom-parent[data-v-5fe1246f]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-5fe1246f],.nprogress-custom-parent #nprogress .spinner[data-v-5fe1246f]{position:absolute}@-webkit-keyframes nprogress-spinner-5fe1246f{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-5fe1246f{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.operator[data-v-5fe1246f]{margin-bottom:18px}[data-v-5fe1246f] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-5fe1246f] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-5fe1246f] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}.permission-block[data-v-5fe1246f]{margin-bottom:8px}.permission-title[data-v-5fe1246f]{margin-bottom:10px;color:#606266;font-weight:500}.menu-permission-panel[data-v-5fe1246f]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:12px;min-height:320px}.menu-operation-pane[data-v-5fe1246f],.menu-tree-pane[data-v-5fe1246f]{max-height:470px;overflow-y:auto;overflow-x:hidden;border:1px solid #ebeef5;border-radius:4px;background:#fff}.menu-tree-pane[data-v-5fe1246f]{padding:8px 8px 8px 4px;min-height:310px}.menu-operation-pane[data-v-5fe1246f]{padding:10px 12px;max-height:none}.menu-operation-title[data-v-5fe1246f]{margin-bottom:10px;color:#606266;font-size:13px;font-weight:500}.menu-operation-list[data-v-5fe1246f]{display:block}.menu-operation-row[data-v-5fe1246f]{display:grid;grid-template-columns:minmax(120px,160px) 1fr;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:16px;min-height:38px;padding:4px 0}.menu-operation-name[data-v-5fe1246f]{min-width:0;overflow:hidden;color:#303133;font-size:13px;text-overflow:ellipsis;white-space:nowrap}.menu-operation-group[data-v-5fe1246f]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;min-width:0;-webkit-column-gap:22px;-moz-column-gap:22px;column-gap:22px;-ms-flex-wrap:nowrap;flex-wrap:nowrap;white-space:nowrap}.menu-operation-group[data-v-5fe1246f] .ant-checkbox-wrapper{margin-left:0;line-height:24px;white-space:nowrap}.device-permission-block[data-v-5fe1246f]{height:100%;margin-bottom:0}.device-permission-tip[data-v-5fe1246f]{margin-bottom:8px;color:#909399;font-size:12px}.device-tree-pane[data-v-5fe1246f]{height:430px;overflow-y:auto;overflow-x:hidden;border:1px solid #ebeef5;border-radius:4px;padding:8px 8px 8px 4px;background:#fff}
</style>

