<template>
<div class="page-header-index-wide">
  <a-card :style="{height:&quot;100%&quot;}" :bordered="false" :bodyStyle="{padding:&quot;16px&quot;,height:&quot;100%&quot;}">
    <a-tabs default-active-key="3" @change="callback">
      <a-tab-pane key="3" :tab="$t(&quot;DbBack.DbConfig&quot;)">
        <a-spin :tip="$t(&quot;DbBack.Loading&quot;)" :spinning="messageShowLoad">
          <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:12}">
            <a-form-item :label="$t(&quot;DbBack.DbType&quot;)">
              <a-select v-decorator="[&quot;DbType&quot;,{rules:[{required:true,message:$t(&quot;DbBack.DbType&quot;)}]}]" @select="chargeDb">
                <a-select-option value="1">
                  Sqlite3</a-select-option>
                  <a-select-option value="0">
                    Mysql</a-select-option>
                    <a-select-option value="3">
                      {{ " "+$t("DbBack.DamengDatabase")+" " }}</a-select-option>
                    </a-select>
                  </a-form-item>
                  <template v-if="0==DbType||3==DbType">
                    <div>
                      <a-form-item :label="$t(&quot;DbBack.DbServer&quot;)">
                        <a-input v-decorator="[&quot;DbServer&quot;,{rules:[{required:true,message:$t(&quot;DbBack.DbServer&quot;)}]}]">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label="$t(&quot;DbBack.DbServerPort&quot;)">
                        <a-input v-decorator="[&quot;DbServerPort&quot;,{rules:[{required:true,message:$t(&quot;DbBack.DbServerPort&quot;)}]}]">
                        </a-input>
                      </a-form-item>
                      <template v-if="0==DbType">
                        <a-form-item :label="$t(&quot;DbBack.DbName&quot;)">
                          <a-input v-decorator="[&quot;DbName&quot;,{rules:[{required:true,message:$t(&quot;DbBack.DbName&quot;)}]}]">
                          </a-input>
                        </a-form-item>
                      </template>
                      <template v-else>
                      </template>
                      <a-form-item :label="$t(&quot;DbBack.DbUserName&quot;)">
                        <a-input v-decorator="[&quot;DbUserName&quot;,{rules:[{required:true,message:$t(&quot;DbBack.DbUserName&quot;)}]}]">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label="$t(&quot;DbBack.DbPassword&quot;)">
                        <a-input type="password" v-decorator="[&quot;DbPassword&quot;,{rules:[{required:true,message:$t(&quot;DbBack.DbPassword&quot;)}]}]">
                        </a-input>
                      </a-form-item>
                    </div>
                  </template>
                  <template v-else>
                  </template>
                  <a-form-item :wrapper-col="{span:12,offset:5}">
                    <a-button type="primary" html-type="submit" :loading="Configuring" @click="SetDbConfig">
                      {{ " "+$t("DbBack.Sure")+" " }}</a-button>
                    </a-form-item>
                  </a-form>
                </a-spin>
              </a-tab-pane>
              <template v-if="3!=DbType">
                <a-tab-pane key="1" :tab="$t(&quot;DbBack.Backups&quot;)">
                  <a-spin :tip="$t(&quot;DbBack.BackingUp&quot;)" :spinning="messageShowLoad">
                    <a-checkbox-group v-model="GetTables" style="margin-bottom: 10px" @change="onChange">
                      <a-row>
                      </a-row>
                    </a-checkbox-group>
                    <a-button type="default" :loading="messageShowLoad" @click="BackUp">
                      {{ " "+$t("DbBack.Backups")+" " }}</a-button>
                      <a-checkbox :indeterminate="indeterminate" :checked="checkAll" style="margin-left: 20px" @change="onCheckAllChange">
                        {{ " "+$t("DbBack.CheckAll")+" " }}</a-checkbox>
                      </a-spin>
                    </a-tab-pane>
                  </template>
                  <template v-else>
                  </template>
                  <template v-if="3!=DbType">
                    <a-tab-pane key="2" :tab="$t(&quot;DbBack.Restore&quot;)">
                      <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
                        <a-button type="default">
                          <a-icon type="upload">
                          </a-icon>
                          {{ " "+$t("DbBack.BackupUpload")+" " }}</a-button>
                        </a-upload>
                        <a-spin :tip="$t(&quot;DbBack.Restoring&quot;)" :spinning="messageShowLoad">
                          <a-table rowKey="FileName" :pagination="pagination" :columns="columns" :data-source="BackupList">
                            <template v-for="(event193, event194) in columns">
                              <template>
                                <span :key="event194">
                                  {{ $t(event193.slotName) }}</span>
                                </template>
                              </template>
                              <template #Opt="slotProps">
                                <div>
                                  <a type="link" style="cursor: pointer; color: #13C2C2" @click="(event189) => (DbRestore(slotIndex.FilePath))">
                                    <a-icon type="reload">
                                    </a-icon>
                                    <span style="margin-left: 2px">
                                      {{ $t("DbBack.Restore") }}</span>
                                    </a>
                                    <a-divider type="vertical">
                                    </a-divider>
                                    <a type="link" style="cursor: pointer; color: #13C2C2" @click="(event191) => (DbDown(slotIndex.FilePath))">
                                      <a-icon type="download">
                                      </a-icon>
                                      <span style="margin-left: 2px">
                                        {{ $t("DbBack.download") }}</span>
                                      </a>
                                    </div>
                                  </template>
                                </a-table>
                              </a-spin>
                            </a-tab-pane>
                          </template>
                          <template v-else>
                          </template>
                        </a-tabs>
                      </a-card>
                    </div>
</template>

<script>import * as module_4 from "@/utils/runtime/c7eb.js";
import * as module_5 from "@/utils/runtime/1da1.js";
import * as module_6 from "@/constants/routes.js";
import * as module_7 from "@/api/services/b775.js";
import * as module_23 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_a28a from "@/constants/modules/a28a.js";
function fn8(param49) {
  return fn9.apply(this, arguments);
}
function fn9() {
  return (fn9 = module_5.a(module_4.a().mark(function fn52(param51) {
    return module_4.a().wrap(function (param55) {
      for (;;) switch (param55.prev = param55.next) {
        case 0:
          return param55.abrupt("return", module_7.g(module_6.DBBACKUP, module_7.b.POST, param51, {
            timeout: 600000
          }));
        case 1:
        case "end":
          return param55.stop();
      }
    }, fn52);
  }))).apply(this, arguments);
}
function fn10(param57) {
  return fn11.apply(this, arguments);
}
function fn11() {
  return (fn11 = module_5.a(module_4.a().mark(function fn60(param59) {
    return module_4.a().wrap(function (param63) {
      for (;;) switch (param63.prev = param63.next) {
        case 0:
          return param63.abrupt("return", module_7.g(module_6.GETTABLESLIST, module_7.b.POST, param59, {
            timeout: 600000
          }));
        case 1:
        case "end":
          return param63.stop();
      }
    }, fn60);
  }))).apply(this, arguments);
}
function fn12(param65) {
  return fn13.apply(this, arguments);
}
function fn13() {
  return (fn13 = module_5.a(module_4.a().mark(function fn68(param67) {
    return module_4.a().wrap(function (param71) {
      for (;;) switch (param71.prev = param71.next) {
        case 0:
          return param71.abrupt("return", module_7.g(module_6.GETBACKUPLIST, module_7.b.POST, param67, {
            timeout: 600000
          }));
        case 1:
        case "end":
          return param71.stop();
      }
    }, fn68);
  }))).apply(this, arguments);
}
function fn14(param73) {
  return fn15.apply(this, arguments);
}
function fn15() {
  return (fn15 = module_5.a(module_4.a().mark(function fn76(param75) {
    return module_4.a().wrap(function (param79) {
      for (;;) switch (param79.prev = param79.next) {
        case 0:
          return param79.abrupt("return", module_7.g(module_6.DBRESTORE, module_7.b.POST, param75, {
            timeout: 3600000
          }));
        case 1:
        case "end":
          return param79.stop();
      }
    }, fn76);
  }))).apply(this, arguments);
}
function fn16(param81) {
  return fn17.apply(this, arguments);
}
function fn17() {
  return (fn17 = module_5.a(module_4.a().mark(function fn84(param83) {
    return module_4.a().wrap(function (param87) {
      for (;;) switch (param87.prev = param87.next) {
        case 0:
          return param87.abrupt("return", module_7.g(module_6.DBDOWN, module_7.b.POST, param83, {
            timeout: 3600000
          }));
        case 1:
        case "end":
          return param87.stop();
      }
    }, fn84);
  }))).apply(this, arguments);
}
function fn18(param89) {
  return fn19.apply(this, arguments);
}
function fn19() {
  return (fn19 = module_5.a(module_4.a().mark(function fn92(param91) {
    return module_4.a().wrap(function (param95) {
      for (;;) switch (param95.prev = param95.next) {
        case 0:
          return param95.abrupt("return", module_7.g(module_6.GETDBCONFIG, module_7.b.POST, param91, {
            timeout: 600000
          }));
        case 1:
        case "end":
          return param95.stop();
      }
    }, fn92);
  }))).apply(this, arguments);
}
function fn20(param97) {
  return fn21.apply(this, arguments);
}
function fn21() {
  return (fn21 = module_5.a(module_4.a().mark(function fn100(param99) {
    return module_4.a().wrap(function (param103) {
      for (;;) switch (param103.prev = param103.next) {
        case 0:
          return param103.abrupt("return", module_7.g(module_6.SETDBCONFIG, module_7.b.POST, param99, {
            timeout: 600000
          }));
        case 1:
        case "end":
          return param103.stop();
      }
    }, fn100);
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
      localUpgradeUrl: module_6.SQLUPLOAD,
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
    chargeDb: function (param105) {
      this.DbType = param105;
    },
    onCheckAllChange: function (param107) {
      Object.assign(this, {
        GetTables: param107.target.checked ? this.SystemTables : [],
        indeterminate: false,
        checkAll: param107.target.checked
      });
    },
    onChange: function (param109) {
      this.indeterminate = !!param109.length && param109.length < this.SystemTables.length;
      this.checkAll = param109.length === this.SystemTables.length;
    },
    BackUp: function () {
      var vm111 = this;
      if (this.GetTables.length != 0) {
        var record112 = {
          tables: this.GetTables
        };
        this.messageShowLoad = true;
        fn8(record112).then(function (param115) {
          param115.data.code == 0 ? vm111.$message.success(vm111.$t("DbBack.BackupsSuccess")) : vm111.$message.error(vm111.$t("DbBack.BackupsFailed"));
        }).finally(function (param117) {
          vm111.messageShowLoad = false;
        });
      } else vm111.$message.error(vm111.$t("DbBack.BackupsTips"));
    },
    GetDbConfig: function () {
      var vm119 = this;
      this.messageShowLoad = true;
      fn18({}).then(function (param121) {
        param121.data.code == 0 && (vm119.DbConfig = param121.data.config, vm119.DbType = vm119.DbConfig.DbType, vm119.form.setFieldsValue({
          DbType: vm119.DbConfig.DbType.toString()
        }), vm119.DbType == 0 || vm119.DbType == 3 ? setTimeout(function () {
          vm119.form.setFieldsValue({
            DbUserName: vm119.DbConfig.Mysqluser.toString(),
            DbPassword: vm119.DbConfig.Mysqlpwd.toString(),
            DbServer: vm119.DbConfig.Mysqlhost.toString(),
            DbServerPort: vm119.DbConfig.Mysqlport.toString(),
            DbName: vm119.DbConfig.Mysqldbname.toString()
          });
          vm119.messageShowLoad = false;
        }, 1000) : vm119.messageShowLoad = false);
      }).catch(function (param123) {
        vm119.messageShowLoad = false;
      });
    },
    SetDbConfig: function () {
      var vm125 = this,
        vm126 = this;
      this.form.validateFields(function (param129) {
        if (!param129) {
          var record130 = {
            DbType: parseInt(vm125.form.getFieldValue("DbType"))
          };
          record130.DbType != 0 && record130.DbType != 3 || (record130.Mysqluser = vm125.form.getFieldValue("DbUserName"), record130.Mysqlpwd = vm125.form.getFieldValue("DbPassword"), record130.Mysqlhost = vm125.form.getFieldValue("DbServer"), record130.Mysqlport = vm125.form.getFieldValue("DbServerPort"), record130.Mysqldbname = vm125.form.getFieldValue("DbName"));
          vm125.Configuring = true;
          fn20(record130).then(function (param133) {
            param133.data.code == 0 ? (vm126.$message.success(vm126.$t("DbBack.ConfigureSuccess")), vm126.$router.push("/login")) : -3 == param133.data.code ? vm126.$message.error(vm126.$t("DbBack.DbConnectError")) : vm126.$message.error(vm126.$t("DbBack.ConfigureFailed"));
          }).finally(function (param135) {
            vm126.Configuring = false;
          });
        }
      });
    },
    callback: function (param137) {
      "2" == param137 ? this.GetBackUpList() : "1" == param137 ? this.GetTablesList() : "3" == param137 && this.GetDbConfig();
    },
    GetTablesList: function () {
      var vm139 = this;
      this.messageShowLoad = true;
      vm139.SystemTables = [];
      fn10().then(function (param141) {
        if (null == param141.data.code) {
          for (var local142 = 0; local142 < param141.data.list.length; local142++) "" != param141.data.list[local142] && vm139.SystemTables.push(param141.data.list[local142]);
          vm139.GetTables = vm139.SystemTables;
          vm139.checkAll = true;
        }
      }).finally(function (param145) {
        vm139.messageShowLoad = false;
      });
    },
    GetBackUpList: function () {
      var vm147 = this;
      this.messageShowLoad = true;
      vm147.BackupList = [];
      fn12().then(function (param149) {
        param149.data.code == 0 && (vm147.BackupList = param149.data.list);
      }).finally(function (param151) {
        vm147.messageShowLoad = false;
      });
    },
    DbRestore: function (param153) {
      var vm154 = this;
      this.messageShowLoad = true;
      fn14({
        DbFilePath: param153
      }).then(function (param157) {
        param157.data.code == 0 ? (vm154.$message.success(vm154.$t("DbBack.RestoreSuccess")), vm154.$router.push("/login")) : vm154.$message.error(vm154.$t("DbBack.RestoreFailed"));
      }).finally(function (param159) {
        vm154.messageShowLoad = false;
      });
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        duration: 0
      });
    },
    localUpgradeCharge: function (param161) {
      this.dataSource = [];
      if (this.messageShowLoad = true, "done" === param161.file.status) {
        var local162 = param161.file.response;
        this.$message.destroy();
        local162.Code == 0 ? (this.$message.success("".concat(param161.file.name, " ") + this.$t("SystemUpgrade.AuthUploadLoading")), this.$store.state.setting.IsOEM = local162.Oem, window.location.reload()) : -2 == local162.Code ? this.$message.error("".concat(param161.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileError")) : this.$message.error("".concat(param161.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else {
        if ("uploading" === param161.file.status) ;else "error" === param161.file.status && (this.$message.loading(this.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
          location.reload();
        }, 10000));
      }
      this.messageShowLoad = false;
    },
    DbDown: function (param165) {
      var vm166 = this;
      fn16({
        DbFilePath: param165
      }).then(function (param169) {
        if (param169.data.code == 0) {
          var local170 = document.createElement("a");
          local170.href = param169.data.path;
          local170.target = "_blank";
          document.body.appendChild(local170);
          local170.click();
          document.body.removeChild(local170);
        } else vm166.$message.error(vm166.$t("DbBack.RestoreFailed"));
      }).finally(function (param173) {
        vm166.messageShowLoad = false;
      });
    }
  },
  watch: {}
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-7ba2c7b0.css"></style>
