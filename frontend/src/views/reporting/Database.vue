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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function resolveValue(this: any, fieldValueSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResult.apply(this, arguments as any);
}
var aResult: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(this: any, itemValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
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
function resolveValueSecondary(this: any, currentValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSecondary.apply(this, arguments as any);
}
var aResultSecondary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(this: any, fieldValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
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
function resolveValueTertiary(this: any, entryValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultTertiary.apply(this, arguments as any);
}
var aResultTertiary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(this: any, dataValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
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
function resolveValueQuaternary(this: any, optionValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultQuaternary.apply(this, arguments as any);
}
var aResultQuaternary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(this: any, inputValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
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
function resolveValueQuinary(this: any, resultValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultQuinary.apply(this, arguments as any);
}
var aResultQuinary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(this: any, selectedValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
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
function resolveValueSenary(this: any, cellValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSenary.apply(this, arguments as any);
}
var aResultSenary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup(this: any, rowValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuinary?: any) {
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
function resolveValueSeptenary(this: any, payloadValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSeptenary.apply(this, arguments as any);
}
var aResultSeptenary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached(this: any, fieldValueTertiary?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSenary?: any) {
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
export default defineLooseComponent({
  data: function(this: any) {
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
  mounted: function(this: any) {
    this.GetDbConfig();
  },
  methods: {
    chargeDb: function(this: any, fieldValueQuaternary?: any) {
      this.DbType = fieldValueQuaternary;
    },
    onCheckAllChange: function(this: any, event?: any) {
      Object.assign(this, {
        GetTables: event.target.checked ? this.SystemTables : [],
        indeterminate: false,
        checkAll: event.target.checked
      });
    },
    onChange: function(this: any, lengthValue?: any) {
      this.indeterminate = !!lengthValue.length && lengthValue.length < this.SystemTables.length;
      this.checkAll = lengthValue.length === this.SystemTables.length;
    },
    BackUp: function(this: any) {
      var componentInstance = this;
      if (this.GetTables.length != 0) {
        var tablesRecord: Record<string, any> = {
          tables: this.GetTables
        };
        this.messageShowLoad = true;
        resolveValue(tablesRecord).then(function(this: any, response?: any) {
          response.data.code == 0 ? componentInstance.$message.success(componentInstance.$t("DbBack.BackupsSuccess")) : componentInstance.$message.error(componentInstance.$t("DbBack.BackupsFailed"));
        }).finally(function(this: any) {
          componentInstance.messageShowLoad = false;
        });
      } else componentInstance.$message.error(componentInstance.$t("DbBack.BackupsTips"));
    },
    GetDbConfig: function(this: any) {
      var componentInstanceSecondary = this;
      this.messageShowLoad = true;
      resolveValueSenary({}).then(function(this: any, responseSecondary?: any) {
        responseSecondary.data.code == 0 && (componentInstanceSecondary.DbConfig = responseSecondary.data.config, componentInstanceSecondary.DbType = componentInstanceSecondary.DbConfig.DbType, componentInstanceSecondary.form.setFieldsValue({
          DbType: componentInstanceSecondary.DbConfig.DbType.toString()
        }), componentInstanceSecondary.DbType == 0 || componentInstanceSecondary.DbType == 3 ? setTimeout(function(this: any) {
          componentInstanceSecondary.form.setFieldsValue({
            DbUserName: componentInstanceSecondary.DbConfig.Mysqluser.toString(),
            DbPassword: componentInstanceSecondary.DbConfig.Mysqlpwd.toString(),
            DbServer: componentInstanceSecondary.DbConfig.Mysqlhost.toString(),
            DbServerPort: componentInstanceSecondary.DbConfig.Mysqlport.toString(),
            DbName: componentInstanceSecondary.DbConfig.Mysqldbname.toString()
          });
          componentInstanceSecondary.messageShowLoad = false;
        }, 1000) : componentInstanceSecondary.messageShowLoad = false);
      }).catch(function(this: any, fieldValueSenary?: any) {
        componentInstanceSecondary.messageShowLoad = false;
      });
    },
    SetDbConfig: function(this: any) {
      var componentInstanceTertiary = this,
        componentInstanceQuaternary = this;
      this.form.validateFields(function(this: any, fieldValueSeptenary?: any) {
        if (!fieldValueSeptenary) {
          var dbTypeRecord: Record<string, any> = {
            DbType: parseInt(componentInstanceTertiary.form.getFieldValue("DbType"))
          };
          dbTypeRecord.DbType != 0 && dbTypeRecord.DbType != 3 || (dbTypeRecord.Mysqluser = componentInstanceTertiary.form.getFieldValue("DbUserName"), dbTypeRecord.Mysqlpwd = componentInstanceTertiary.form.getFieldValue("DbPassword"), dbTypeRecord.Mysqlhost = componentInstanceTertiary.form.getFieldValue("DbServer"), dbTypeRecord.Mysqlport = componentInstanceTertiary.form.getFieldValue("DbServerPort"), dbTypeRecord.Mysqldbname = componentInstanceTertiary.form.getFieldValue("DbName"));
          componentInstanceTertiary.Configuring = true;
          resolveValueSeptenary(dbTypeRecord).then(function(this: any, responseTertiary?: any) {
            responseTertiary.data.code == 0 ? (componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("DbBack.ConfigureSuccess")), componentInstanceQuaternary.$router.push("/login")) : -3 == responseTertiary.data.code ? componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("DbBack.DbConnectError")) : componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("DbBack.ConfigureFailed"));
          }).finally(function(this: any) {
            componentInstanceQuaternary.Configuring = false;
          });
        }
      });
    },
    callback: function(this: any, fieldValueNonary?: any) {
      "2" == fieldValueNonary ? this.GetBackUpList() : "1" == fieldValueNonary ? this.GetTablesList() : "3" == fieldValueNonary && this.GetDbConfig();
    },
    GetTablesList: function(this: any) {
      var componentInstanceQuinary = this;
      this.messageShowLoad = true;
      componentInstanceQuinary.SystemTables = [];
      resolveValueSecondary().then(function(this: any, responseQuaternary?: any) {
        if (null == responseQuaternary.data.code) {
          for (var numericValue = 0; numericValue < responseQuaternary.data.list.length; numericValue++) "" != responseQuaternary.data.list[numericValue] && componentInstanceQuinary.SystemTables.push(responseQuaternary.data.list[numericValue]);
          componentInstanceQuinary.GetTables = componentInstanceQuinary.SystemTables;
          componentInstanceQuinary.checkAll = true;
        }
      }).finally(function(this: any) {
        componentInstanceQuinary.messageShowLoad = false;
      });
    },
    GetBackUpList: function(this: any) {
      var componentInstanceSenary = this;
      this.messageShowLoad = true;
      componentInstanceSenary.BackupList = [];
      resolveValueTertiary().then(function(this: any, responseQuinary?: any) {
        responseQuinary.data.code == 0 && (componentInstanceSenary.BackupList = responseQuinary.data.list);
      }).finally(function(this: any) {
        componentInstanceSenary.messageShowLoad = false;
      });
    },
    DbRestore: function(this: any, fieldValueAlternate?: any) {
      var componentInstanceSeptenary = this;
      this.messageShowLoad = true;
      resolveValueQuaternary({
        DbFilePath: fieldValueAlternate
      }).then(function(this: any, responseSenary?: any) {
        responseSenary.data.code == 0 ? (componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("DbBack.RestoreSuccess")), componentInstanceSeptenary.$router.push("/login")) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("DbBack.RestoreFailed"));
      }).finally(function(this: any) {
        componentInstanceSeptenary.messageShowLoad = false;
      });
    },
    beforeUpload: function(this: any) {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        duration: 0
      });
    },
    localUpgradeCharge: function(this: any, fileValue?: any) {
      this.dataSource = [];
      if (this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.AuthUploadLoading")), this.$store.state.setting.IsOEM = responseValue.Oem, window.location.reload()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else {
        if ("uploading" === fileValue.file.status) {}else "error" === fileValue.file.status && (this.$message.loading(this.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function(this: any) {
          location.reload();
        }, 10000));
      }
      this.messageShowLoad = false;
    },
    DbDown: function(this: any, fieldValueCached?: any) {
      var componentInstanceOctonary = this;
      resolveValueQuinary({
        DbFilePath: fieldValueCached
      }).then(function(this: any, responseSeptenary?: any) {
        if (responseSeptenary.data.code == 0) {
          var createElementValue = document.createElement("a");
          createElementValue.href = responseSeptenary.data.path;
          createElementValue.target = "_blank";
          document.body.appendChild(createElementValue);
          createElementValue.click();
          document.body.removeChild(createElementValue);
        } else componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("DbBack.RestoreFailed"));
      }).finally(function(this: any) {
        componentInstanceOctonary.messageShowLoad = false;
      });
    }
  },
  watch: {}
});
</script>
<style src="@/styles/views/reporting/Database.css"></style>

