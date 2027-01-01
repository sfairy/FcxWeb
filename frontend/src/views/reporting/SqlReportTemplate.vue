<template>
<a-card>
  <a-button type="primary" @click="(event) => { addVisible=true,textAreValue='',SelectDevice=[],SelectAlarmData=7,SelectPeriod=3; }">
    {{ $t('configComponent.video.AddVideo') }}</a-button>
    <a-divider type="vertical">
    </a-divider>
    <a-button :disabled="messageShowLoad" type="default" @click="GetSQLReportTemplates()">
      {{ $t('configComponent.video.VideoRefresh') }}</a-button>
      <div style="margin-top: 5px">
        <a-table rowKey="Name" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
            <template #Status="slotScope">
              <span>
                <template v-if="1==slotScope">
                  <div style="color: #74f808">
                    {{ $t('configComponent.video.VideoOnline') }}</div>
                  </template>
                  <template v-else>
                    <template v-if="0==slotScope">
                      <div style="color: #ea1111">
                        {{ $t('configComponent.video.VideoOffline') }}</div>
                      </template>
                    </template>
                  </span>
                </template>
                <template #Opt="slotScope, slotData">
                  <div>
                    <a-button style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" type="link" :disabled="IsExport" @click="goToEdit(slotData)">
                      <a-icon type="edit">
                      </a-icon>
                      <span style="margin-left: 2px">
                        {{ $t('monitor.nodeEdit') }}</span>
                      </a-button>
                      <a-divider type="vertical">
                      </a-divider>
                      <a-upload name="file" :multiple="false" :action="upFileUrl+'/'+slotData.Uuid" :showUploadList="false" @change="localUpgradeCharge">
                        <a-button type="link">
                          <icon-font type="icon-SQLjiaoben">
                          </icon-font>
                          {{ $t('diyReportTemplete.SQLImportTemplate') }}</a-button>
                        </a-upload>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-button style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" type="link" @click="goToEditSql(slotData)">
                          <a-icon type="export">
                          </a-icon>
                          <span style="margin-left: 2px">
                            {{ $t('diyReportTemplete.SQLQuery') }}</span>
                          </a-button>
                          <a-divider type="vertical">
                          </a-divider>
                          <a-button style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" type="link" @click="ExportReport(slotData)">
                            <a-icon type="export">
                            </a-icon>
                            <span style="margin-left: 2px">
                              {{ $t('diyReportTemplete.ExportReport') }}</span>
                            </a-button>
                            <a-divider type="vertical">
                            </a-divider>
                            <a-popconfirm :disabled="IsExport" :title="$t('configComponent.video.DelVideoConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="DelSQLTemplateAction(slotData.Uuid)">
                              <a-icon style="color: red" type="question-circle-o" slot="icon">
                              </a-icon>
                              <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                              </a-icon>
                              <a style="color: #eb2f96">
                                {{ $t('configComponent.video.DelVideo') }}</a>
                              </a-popconfirm>
                            </div>
                          </template>
                        </a-table>
                      </div>
                      <a-modal :title="$t('configComponent.video.AddVideo')" v-model="addVisible" @ok="SQLAddTemplateAction">
                        <a-form :form="AddForm" :label-col="{span:4}" :wrapper-col="{span:19}">
                          <a-form-item :label="$t('diyReportTemplete.Name')">
                            <a-input v-decorator="['Name',{rules:[{required:true}]}]">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('diyReportTemplete.Describe')">
                            <Mtextarea rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false" v-decorator="['Describe',{rules:[{required:true,message:$t('diyReportTemplete.Describe')}]}]" v-model="textAreValue">
                            </Mtextarea>
                          </a-form-item>
                        </a-form>
                      </a-modal>
                      <a-modal :title="$t('configComponent.video.AddVideo')" v-model="editVisible" @ok="EditSQLTemplateAction">
                        <a-form :form="EditForm" :label-col="{span:4}" :wrapper-col="{span:19}">
                          <a-form-item :label="$t('diyReportTemplete.Name')">
                            <a-input v-decorator="['Name',{rules:[{required:true}]}]">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('diyReportTemplete.Describe')">
                            <Mtextarea rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false" v-decorator="['Describe',{rules:[{required:true,message:$t('diyReportTemplete.Describe')}]}]" v-model="textAreValue">
                            </Mtextarea>
                          </a-form-item>
                        </a-form>
                      </a-modal>
                      <a-modal :visible="sqlVisible" :title="$t('displayConfig.Properties.CodeEditDig')" :width="600" :height="800" :destroyOnClose="true" :maskClosable="false" :maskStyle="{}" :mask="false" @cancel="(event) => { sqlVisible=false; }" @ok="EditSQLTemplateQuery">
                        <div>
                          <template v-if="sqlVisible">
                            <code-editor :editorValue="codePopUpValue" language="javascript" @input="(event) => { return changeCodeTextarea(event); }">
                            </code-editor>
                          </template>
                        </div>
                      </a-modal>
                    </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as dateFormat from "@/utils/modules/DateFormat";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as sqlReportApi from "@/api/services/SqlReportApi";
import * as routes from "@/constants/Routes";
import CommonEditorComponent from "@/components/common/CommonEditor.vue";
export default defineLooseComponent({
  name: "SQLDataHistoryTemplete",
  components: {
    Mtextarea: TextareaWithCountComponent,
    codeEditor: CommonEditorComponent
  },
  data: function(this: any) {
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
      upFileUrl: routes.UPDATESQLREPORTTEMPLETE,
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
  mounted: function(this: any) {
    this.GetSQLReportTemplates();
  },
  activated: function(this: any) {},
  filters: {
    formatDate: function(this: any, fieldValueSecondary?: any) {
      return dateFormat.formatDateTimeValue(fieldValueSecondary, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function(this: any) {},
  watch: {},
  methods: {
    changeCodeTextarea: function(this: any, itemValue?: any) {
      this.codePopUpValue = itemValue;
    },
    localUpgradeCharge: function(this: any, fileValue?: any) {
      if (this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        responseValue.Code == 0 ? this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.importSuccess")) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else fileValue.file.status;
      this.messageShowLoad = false;
    },
    ExportReport: function(this: any, uuidValue?: any) {
      var componentInstance = this,
        uuidRecord: Record<string, any> = {
          uuid: uuidValue.Uuid
        };
      componentInstance.$message.loading({
        content: componentInstance.$t("diyReportTemplete.ExportLoading"),
        duration: 0
      });
      componentInstance.IsExport = true;
      sqlReportApi.exportSQLTemplate(uuidRecord).then(function(this: any, response?: any) {
        if (response.data.code == 0) {
          componentInstance.$message.destroy();
          var createElementValue = document.createElement("a");
          createElementValue.href = response.data.path;
          createElementValue.setAttribute("download", uuidValue.Name + ".zip");
          createElementValue.style.display = "none";
          document.body.appendChild(createElementValue);
          setTimeout(function(this: any) {
            createElementValue.click();
            document.body.removeChild(createElementValue);
          }, 66);
        } else {
          componentInstance.IsExport = false;
          componentInstance.$message.destroy();
          componentInstance.$message.error(componentInstance.$t("diyReportTemplete.HandExportFailed"));
        }
      }).finally(function(this: any) {
        componentInstance.IsExport = false;
      });
    },
    SQLAddTemplateAction: function(this: any) {
      var componentInstanceSecondary = this,
        componentInstanceTertiary = this;
      this.AddForm.validateFields(function(this: any, fieldValue?: any) {
        if (!fieldValue) {
          var nameRecord: Record<string, any> = {
            Name: componentInstanceSecondary.AddForm.getFieldValue("Name"),
            Describe: componentInstanceSecondary.textAreValue
          };
          sqlReportApi.addSQLReportTemplete(nameRecord).then(function(this: any, responseSecondary?: any) {
            responseSecondary.data.code == 0 ? (componentInstanceTertiary.GetSQLReportTemplates(), componentInstanceTertiary.addVisible = false) : componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    EditSQLTemplateAction: function(this: any) {
      var componentInstanceQuaternary = this,
        componentInstanceQuinary = this;
      this.EditForm.validateFields(function(this: any, entryValue?: any) {
        if (!entryValue) {
          var uuidRecordSecondary: Record<string, any> = {
            uuid: componentInstanceQuinary.editUuid,
            data: {
              Name: componentInstanceQuaternary.EditForm.getFieldValue("Name"),
              Describe: componentInstanceQuaternary.textAreValue
            }
          };
          sqlReportApi.editSQLReportTemplete(uuidRecordSecondary).then(function(this: any, responseTertiary?: any) {
            responseTertiary.data.code == 0 ? (componentInstanceQuinary.GetSQLReportTemplates(), componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("alarm.trigger.EditSuccess")), componentInstanceQuinary.editVisible = false) : componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("VideoManager.EditFailed"));
          });
        }
      });
    },
    goToEdit: function(this: any, uuidValueSecondary?: any) {
      this.editUuid = uuidValueSecondary.Uuid;
      this.textAreValue = uuidValueSecondary.Describe;
      var componentInstanceSenary = this;
      this.editVisible = true;
      this.$message.loading(this.$t("monitor.loading"), 0.5);
      setTimeout(function(this: any) {
        componentInstanceSenary.EditForm.setFieldsValue({
          Name: uuidValueSecondary.Name,
          Describe: uuidValueSecondary.Describe
        });
      }, 200);
    },
    goToEditSql: function(this: any, uuidValueTertiary?: any) {
      this.editUuid = uuidValueTertiary.Uuid;
      this.codePopUpValue = uuidValueTertiary.SqlScript;
      this.sqlVisible = true;
    },
    DelSQLTemplateAction: function(this: any, dataValue?: any) {
      var componentInstanceSeptenary = this,
        uuidRecordTertiary: Record<string, any> = {
          Uuid: dataValue
        };
      sqlReportApi.delSQLReportTemplete(uuidRecordTertiary).then(function(this: any, responseQuaternary?: any) {
        responseQuaternary.data.code == 0 ? (componentInstanceSeptenary.GetSQLReportTemplates(), componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("component.systemImageModel.delImageSuccess")), componentInstanceSeptenary.addVisible = false) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("component.systemImageModel.delImageFailed"));
      });
    },
    GetSQLReportTemplates: function(this: any) {
      var componentInstanceOctonary = this;
      componentInstanceOctonary.loading = true;
      this.dataSource = [];
      sqlReportApi.getSQLReportTemplete().then(function(this: any, responseQuinary?: any) {
        componentInstanceOctonary.loading = false;
        responseQuinary.data.code == 0 && (null == responseQuinary.data.list ? componentInstanceOctonary.dataSource = [] : componentInstanceOctonary.dataSource = responseQuinary.data.list);
      }).finally(function(this: any) {
        componentInstanceOctonary.loading = false;
      });
    },
    EditSQLTemplateQuery: function(this: any) {
      var componentInstanceNonary = this,
        uuidRecordQuaternary: Record<string, any> = {
          uuid: componentInstanceNonary.editUuid,
          data: {
            SqlScript: this.codePopUpValue
          }
        };
      sqlReportApi.editSQLReportTemplete(uuidRecordQuaternary).then(function(this: any, responseSenary?: any) {
        responseSenary.data.code == 0 ? (componentInstanceNonary.GetSQLReportTemplates(), componentInstanceNonary.$message.success(componentInstanceNonary.$t("alarm.trigger.EditSuccess")), componentInstanceNonary.sqlVisible = false) : componentInstanceNonary.$message.success(componentInstanceNonary.$t("VideoManager.EditFailed"));
      });
    }
  }
});
</script>
<style src="@/styles/views/reporting/SqlReportTemplate.css"></style>
