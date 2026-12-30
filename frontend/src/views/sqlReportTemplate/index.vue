<template>
<a-card>
  <a-button type="primary" @click="(event263) => { addVisible=true,textAreValue=&quot;&quot;,SelectDevice=[],SelectAlarmData=7,SelectPeriod=3; }">
    {{ " "+$t("configComponent.video.AddVideo")+" " }}</a-button>
    <a-divider type="vertical">
    </a-divider>
    <a-button :disabled="messageShowLoad" type="default" @click="(event265) => (GetSQLReportTemplates())">
      {{ " "+$t("configComponent.video.VideoRefresh")+" " }}</a-button>
      <div style="margin-top: 5px">
        <a-table rowKey="Name" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event281, event282) in columns">
            <template>
              <span :key="event282">
                {{ $t(event281.slotName) }}</span>
              </template>
            </template>
            <template #Status="slotProps">
              <span>
                <template v-if="1==slotProps">
                  <div style="color: #74f808">
                    {{ " "+$t("configComponent.video.VideoOnline")+" " }}</div>
                  </template>
                  <template v-else>
                    <template v-if="0==slotProps">
                      <div style="color: #ea1111">
                        {{ " "+$t("configComponent.video.VideoOffline")+" " }}</div>
                      </template>
                      <template v-else>
                      </template>
                    </template>
                  </span>
                </template>
                <template #Opt="slotProps">
                  <div>
                    <a-button type="link" :disabled="IsExport" style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" @click="(event273) => (goToEdit(slotIndex))">
                      <a-icon type="edit">
                      </a-icon>
                      <span style="margin-left: 2px">
                        {{ $t("monitor.nodeEdit") }}</span>
                      </a-button>
                      <a-divider type="vertical">
                      </a-divider>
                      <a-upload name="file" :multiple="false" :action="upFileUrl+&quot;/&quot;+slotIndex.Uuid" :showUploadList="false" @change="localUpgradeCharge">
                        <a-button type="link">
                          <icon-font type="icon-SQLjiaoben">
                          </icon-font>
                          {{ " "+$t("diyReportTemplete.SQLImportTemplate")+" " }}</a-button>
                        </a-upload>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-button type="link" style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" @click="(event275) => (goToEditSql(slotIndex))">
                          <a-icon type="export">
                          </a-icon>
                          <span style="margin-left: 2px">
                            {{ $t("diyReportTemplete.SQLQuery") }}</span>
                          </a-button>
                          <a-divider type="vertical">
                          </a-divider>
                          <a-button type="link" style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" @click="(event277) => (ExportReport(slotIndex))">
                            <a-icon type="export">
                            </a-icon>
                            <span style="margin-left: 2px">
                              {{ $t("diyReportTemplete.ExportReport") }}</span>
                            </a-button>
                            <a-divider type="vertical">
                            </a-divider>
                            <a-popconfirm :disabled="IsExport" :title="$t(&quot;configComponent.video.DelVideoConfirm&quot;)" :ok-text="$t(&quot;component.systemImageModel.delImageYes&quot;)" :cancel-text="$t(&quot;component.systemImageModel.delImageNo&quot;)" @confirm="(event279) => (DelSQLTemplateAction(slotIndex.Uuid))">
                              <a-icon slot="icon" type="question-circle-o" style="color: red">
                              </a-icon>
                              <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                              </a-icon>
                              <a style="color: #eb2f96">
                                {{ $t("configComponent.video.DelVideo") }}</a>
                              </a-popconfirm>
                            </div>
                          </template>
                        </a-table>
                      </div>
                      <a-modal :title="$t(&quot;configComponent.video.AddVideo&quot;)" v-model="addVisible" @ok="SQLAddTemplateAction">
                        <a-form :form="AddForm" :label-col="{span:4}" :wrapper-col="{span:19}">
                          <a-form-item :label="$t(&quot;diyReportTemplete.Name&quot;)">
                            <a-input v-decorator="[&quot;Name&quot;,{rules:[{required:true}]}]">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;diyReportTemplete.Describe&quot;)">
                            <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="[&quot;Describe&quot;,{rules:[{required:true,message:$t(&quot;diyReportTemplete.Describe&quot;)}]}]">
                            </Mtextarea>
                          </a-form-item>
                        </a-form>
                      </a-modal>
                      <a-modal :title="$t(&quot;configComponent.video.AddVideo&quot;)" v-model="editVisible" @ok="EditSQLTemplateAction">
                        <a-form :form="EditForm" :label-col="{span:4}" :wrapper-col="{span:19}">
                          <a-form-item :label="$t(&quot;diyReportTemplete.Name&quot;)">
                            <a-input v-decorator="[&quot;Name&quot;,{rules:[{required:true}]}]">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;diyReportTemplete.Describe&quot;)">
                            <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="[&quot;Describe&quot;,{rules:[{required:true,message:$t(&quot;diyReportTemplete.Describe&quot;)}]}]">
                            </Mtextarea>
                          </a-form-item>
                        </a-form>
                      </a-modal>
                      <a-modal :visible="sqlVisible" :title="$t(&quot;displayConfig.Properties.CodeEditDig&quot;)" width="600" height="800" :destroyOnClose="true" :maskClosable="false" :maskStyle="{}" :mask="false" @cancel="(event293) => { sqlVisible=false; }" @ok="EditSQLTemplateQuery">
                        <div>
                          <template v-if="sqlVisible">
                            <code-editor :value="codePopUpValue" language="javascript" @input="changeCodeTextarea">
                            </code-editor>
                          </template>
                          <template v-else>
                          </template>
                        </div>
                      </a-modal>
                    </a-card>
</template>

<script>import * as module_174 from "@/utils/modules/cf45.js";
import * as module_175 from "@/constants/modules/comp_daf8.js";
import * as module_176 from "@/api/services/6878.js";
import * as module_177 from "@/constants/routes.js";
import * as module_178 from "@/constants/modules/comp_6260.js";
import * as module_180 from "@/utils/modules/2877.js";
import * as __inline_daf8 from "@/constants/modules/daf8.js";
import * as __inline_6878 from "@/api/services/6878.js";
import * as __inline_6260 from "@/utils/modules/6260.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_dbb3 from "@/constants/modules/dbb3.js";
export default {
  name: "SQLDataHistoryTemplete",
  components: {
    Mtextarea: module_175.a,
    codeEditor: module_178.a
  },
  data: function () {
    return {
      messageShowLoad: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      isFullscreen: false,
      codePopUpValue: "",
      sqlVisible: false,
      textAreValue: "",
      editVisible: false,
      addVisible: false,
      SelectAlarmData: 7,
      SelectPeriod: 3,
      IsExport: false,
      upFileUrl: module_177.UPDATESQLREPORTTEMPLETE,
      AddForm: this.$form.createForm(this),
      EditForm: this.$form.createForm(this),
      columns: [{
        slotName: "diyReportTemplete.SQLReportName",
        width: "30%",
        scopedSlots: {
          customRender: "Name",
          title: "diyReportTemplete.SQLReportName"
        },
        dataIndex: "Name"
      }, {
        width: "30%",
        slotName: "diyReportTemplete.SQLReportDes",
        scopedSlots: {
          customRender: "Describe",
          title: "diyReportTemplete.SQLReportDes"
        },
        dataIndex: "Describe"
      }, {
        slotName: "configComponent.video.TableVideoOpt",
        width: "40%",
        scopedSlots: {
          customRender: "Opt",
          title: "configComponent.video.TableVideoOpt"
        }
      }],
      dataSource: [],
      SelectDevice: [],
      deviceTreeData: []
    };
  },
  authorize: {
    DelSQLTemplateAction: "delete"
  },
  mounted: function () {
    this.GetSQLReportTemplates();
  },
  activated: function () {},
  filters: {
    formatDate: function (param193) {
      return module_174.a(param193, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {},
  watch: {},
  methods: {
    changeCodeTextarea: function (param195) {
      this.codePopUpValue = param195;
    },
    localUpgradeCharge: function (param197) {
      if (this.messageShowLoad = true, "done" === param197.file.status) {
        var local198 = param197.file.response;
        local198.Code == 0 ? this.$message.success("".concat(param197.file.name, " ") + this.$t("dataModel.importSuccess")) : -2 == local198.Code ? this.$message.error("".concat(param197.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param197.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else param197.file.status;
      this.messageShowLoad = false;
    },
    ExportReport: function (param201) {
      var vm202 = this,
        record203 = {
          uuid: param201.Uuid
        };
      vm202.$message.loading({
        content: vm202.$t("diyReportTemplete.ExportLoading"),
        duration: 0
      });
      vm202.IsExport = true;
      module_176.d(record203).then(function (param207) {
        if (param207.data.code == 0) {
          vm202.$message.destroy();
          var local208 = document.createElement("a");
          local208.href = param207.data.path;
          local208.setAttribute("download", param201.Name + ".zip");
          local208.style.display = "none";
          document.body.appendChild(local208);
          setTimeout(function () {
            local208.click();
            document.body.removeChild(local208);
          }, 66);
        } else {
          vm202.IsExport = false;
          vm202.$message.destroy();
          vm202.$message.error(vm202.$t("diyReportTemplete.HandExportFailed"));
        }
      }).finally(function (param211) {
        vm202.IsExport = false;
      });
    },
    SQLAddTemplateAction: function () {
      var vm213 = this,
        vm214 = this;
      this.AddForm.validateFields(function (param217) {
        if (!param217) {
          var record218 = {
            Name: vm213.AddForm.getFieldValue("Name"),
            Describe: vm213.textAreValue
          };
          module_176.a(record218).then(function (param221) {
            param221.data.code == 0 ? (vm214.GetSQLReportTemplates(), vm214.addVisible = false) : vm214.$message.success(vm214.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    EditSQLTemplateAction: function () {
      var vm223 = this,
        vm224 = this;
      this.EditForm.validateFields(function (param227) {
        if (!param227) {
          var record228 = {
            uuid: vm224.editUuid,
            data: {
              Name: vm223.EditForm.getFieldValue("Name"),
              Describe: vm223.textAreValue
            }
          };
          module_176.c(record228).then(function (param231) {
            param231.data.code == 0 ? (vm224.GetSQLReportTemplates(), vm224.$message.success(vm224.$t("alarm.trigger.EditSuccess")), vm224.editVisible = false) : vm224.$message.success(vm224.$t("VideoManager.EditFailed"));
          });
        }
      });
    },
    goToEdit: function (param233) {
      this.editUuid = param233.Uuid;
      this.textAreValue = param233.Describe;
      var vm234 = this;
      this.editVisible = true;
      this.$message.loading(this.$t("monitor.loading"), 0.5);
      setTimeout(function () {
        vm234.EditForm.setFieldsValue({
          Name: param233.Name,
          Describe: param233.Describe
        });
      }, 200);
    },
    goToEditSql: function (param237) {
      this.editUuid = param237.Uuid;
      this.codePopUpValue = param237.SqlScript;
      this.sqlVisible = true;
    },
    DelSQLTemplateAction: function (param239) {
      var vm240 = this,
        record241 = {
          Uuid: param239
        };
      module_176.b(record241).then(function (param245) {
        param245.data.code == 0 ? (vm240.GetSQLReportTemplates(), vm240.$message.success(vm240.$t("component.systemImageModel.delImageSuccess")), vm240.addVisible = false) : vm240.$message.error(vm240.$t("component.systemImageModel.delImageFailed"));
      });
    },
    GetSQLReportTemplates: function () {
      var vm247 = this;
      vm247.loading = true;
      this.dataSource = [];
      module_176.e().then(function (param249) {
        vm247.loading = false;
        param249.data.code == 0 && (null == param249.data.list ? vm247.dataSource = [] : vm247.dataSource = param249.data.list);
      }).finally(function (param251) {
        vm247.loading = false;
      });
    },
    EditSQLTemplateQuery: function () {
      var vm253 = this,
        record254 = {
          uuid: vm253.editUuid,
          data: {
            SqlScript: this.codePopUpValue
          }
        };
      module_176.c(record254).then(function (param257) {
        param257.data.code == 0 ? (vm253.GetSQLReportTemplates(), vm253.$message.success(vm253.$t("alarm.trigger.EditSuccess")), vm253.sqlVisible = false) : vm253.$message.success(vm253.$t("VideoManager.EditFailed"));
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-48dc2045.css"></style>
