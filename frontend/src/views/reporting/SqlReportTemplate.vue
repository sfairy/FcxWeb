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

<script>import * as dateFormat from "@/utils/modules/DateFormat";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as sqlReportApi from "@/api/services/SqlReportApi";
import * as routes from "@/constants/Routes";
import CommonEditorComponent from "@/components/common/CommonEditor.vue";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "SQLDataHistoryTemplete",
  components: {
    Mtextarea: TextareaWithCountComponent,
    codeEditor: CommonEditorComponent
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
  mounted: function () {
    this.GetSQLReportTemplates();
  },
  activated: function () {},
  filters: {
    formatDate: function (fieldValueSecondary) {
      return dateFormat.formatDateTimeValue(fieldValueSecondary, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {},
  watch: {},
  methods: {
    changeCodeTextarea: function (itemValue) {
      this.codePopUpValue = itemValue;
    },
    localUpgradeCharge: function (fileValue) {
      if (this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        responseValue.Code == 0 ? this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.importSuccess")) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else fileValue.file.status;
      this.messageShowLoad = false;
    },
    ExportReport: function (uuidValue) {
      var componentInstance = this,
        uuidRecord = {
          uuid: uuidValue.Uuid
        };
      componentInstance.$message.loading({
        content: componentInstance.$t("diyReportTemplete.ExportLoading"),
        duration: 0
      });
      componentInstance.IsExport = true;
      sqlReportApi.exportSQLTemplate(uuidRecord).then(function (response) {
        if (response.data.code == 0) {
          componentInstance.$message.destroy();
          var createElementValue = document.createElement("a");
          createElementValue.href = response.data.path;
          createElementValue.setAttribute("download", uuidValue.Name + ".zip");
          createElementValue.style.display = "none";
          document.body.appendChild(createElementValue);
          setTimeout(function () {
            createElementValue.click();
            document.body.removeChild(createElementValue);
          }, 66);
        } else {
          componentInstance.IsExport = false;
          componentInstance.$message.destroy();
          componentInstance.$message.error(componentInstance.$t("diyReportTemplete.HandExportFailed"));
        }
      }).finally(function (currentValue) {
        componentInstance.IsExport = false;
      });
    },
    SQLAddTemplateAction: function () {
      var componentInstanceSecondary = this,
        componentInstanceTertiary = this;
      this.AddForm.validateFields(function (fieldValue) {
        if (!fieldValue) {
          var nameRecord = {
            Name: componentInstanceSecondary.AddForm.getFieldValue("Name"),
            Describe: componentInstanceSecondary.textAreValue
          };
          sqlReportApi.addSQLReportTemplete(nameRecord).then(function (responseSecondary) {
            responseSecondary.data.code == 0 ? (componentInstanceTertiary.GetSQLReportTemplates(), componentInstanceTertiary.addVisible = false) : componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    EditSQLTemplateAction: function () {
      var componentInstanceQuaternary = this,
        componentInstanceQuinary = this;
      this.EditForm.validateFields(function (entryValue) {
        if (!entryValue) {
          var uuidRecordSecondary = {
            uuid: componentInstanceQuinary.editUuid,
            data: {
              Name: componentInstanceQuaternary.EditForm.getFieldValue("Name"),
              Describe: componentInstanceQuaternary.textAreValue
            }
          };
          sqlReportApi.editSQLReportTemplete(uuidRecordSecondary).then(function (responseTertiary) {
            responseTertiary.data.code == 0 ? (componentInstanceQuinary.GetSQLReportTemplates(), componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("alarm.trigger.EditSuccess")), componentInstanceQuinary.editVisible = false) : componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("VideoManager.EditFailed"));
          });
        }
      });
    },
    goToEdit: function (uuidValueSecondary) {
      this.editUuid = uuidValueSecondary.Uuid;
      this.textAreValue = uuidValueSecondary.Describe;
      var componentInstanceSenary = this;
      this.editVisible = true;
      this.$message.loading(this.$t("monitor.loading"), 0.5);
      setTimeout(function () {
        componentInstanceSenary.EditForm.setFieldsValue({
          Name: uuidValueSecondary.Name,
          Describe: uuidValueSecondary.Describe
        });
      }, 200);
    },
    goToEditSql: function (uuidValueTertiary) {
      this.editUuid = uuidValueTertiary.Uuid;
      this.codePopUpValue = uuidValueTertiary.SqlScript;
      this.sqlVisible = true;
    },
    DelSQLTemplateAction: function (dataValue) {
      var componentInstanceSeptenary = this,
        uuidRecordTertiary = {
          Uuid: dataValue
        };
      sqlReportApi.delSQLReportTemplete(uuidRecordTertiary).then(function (responseQuaternary) {
        responseQuaternary.data.code == 0 ? (componentInstanceSeptenary.GetSQLReportTemplates(), componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("component.systemImageModel.delImageSuccess")), componentInstanceSeptenary.addVisible = false) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("component.systemImageModel.delImageFailed"));
      });
    },
    GetSQLReportTemplates: function () {
      var componentInstanceOctonary = this;
      componentInstanceOctonary.loading = true;
      this.dataSource = [];
      sqlReportApi.getSQLReportTemplete().then(function (responseQuinary) {
        componentInstanceOctonary.loading = false;
        responseQuinary.data.code == 0 && (null == responseQuinary.data.list ? componentInstanceOctonary.dataSource = [] : componentInstanceOctonary.dataSource = responseQuinary.data.list);
      }).finally(function (optionValue) {
        componentInstanceOctonary.loading = false;
      });
    },
    EditSQLTemplateQuery: function () {
      var componentInstanceNonary = this,
        uuidRecordQuaternary = {
          uuid: componentInstanceNonary.editUuid,
          data: {
            SqlScript: this.codePopUpValue
          }
        };
      sqlReportApi.editSQLReportTemplete(uuidRecordQuaternary).then(function (responseSenary) {
        responseSenary.data.code == 0 ? (componentInstanceNonary.GetSQLReportTemplates(), componentInstanceNonary.$message.success(componentInstanceNonary.$t("alarm.trigger.EditSuccess")), componentInstanceNonary.sqlVisible = false) : componentInstanceNonary.$message.success(componentInstanceNonary.$t("VideoManager.EditFailed"));
      });
    }
  }
};</script>
<style>
.week-mode[data-v-b9c09c60]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-b9c09c60]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-b9c09c60],.ant-select-dropdown-menu[data-v-b9c09c60],.ant-select-tree[data-v-b9c09c60]{-ms-overflow-style:none}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-track,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-button,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-b9c09c60]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-b9c09c60]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-b9c09c60]{pointer-events:none}#nprogress .bar[data-v-b9c09c60]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-b9c09c60]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-b9c09c60]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-b9c09c60]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-b9c09c60 .4s linear infinite;animation:nprogress-spinner-b9c09c60 .4s linear infinite}.nprogress-custom-parent[data-v-b9c09c60]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-b9c09c60],.nprogress-custom-parent #nprogress .spinner[data-v-b9c09c60]{position:absolute}@-webkit-keyframes nprogress-spinner-b9c09c60{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-b9c09c60{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.textarea-wrapper[data-v-b9c09c60]{position:relative;display:block}.textarea-wrapper .m-textarea[data-v-b9c09c60]{padding:8px 12px;height:100%}.textarea-wrapper .m-count[data-v-b9c09c60]{color:#808080;background:#fff;position:absolute;font-size:12px;bottom:8px;right:12px}.week-mode[data-v-4c0d1130]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-4c0d1130]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-4c0d1130]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-4c0d1130]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-4c0d1130]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-4c0d1130],.ant-select-dropdown-menu[data-v-4c0d1130],.ant-select-tree[data-v-4c0d1130]{-ms-overflow-style:none}.ant-cascader-menu[data-v-4c0d1130]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-4c0d1130]::-webkit-scrollbar,.ant-select-tree[data-v-4c0d1130]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-4c0d1130]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-4c0d1130]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-4c0d1130]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-4c0d1130]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-4c0d1130]::-webkit-scrollbar-track,.ant-select-tree[data-v-4c0d1130]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-4c0d1130]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-4c0d1130]::-webkit-scrollbar-button,.ant-select-tree[data-v-4c0d1130]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-4c0d1130]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-4c0d1130]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-4c0d1130]{pointer-events:none}#nprogress .bar[data-v-4c0d1130]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-4c0d1130]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-4c0d1130]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-4c0d1130]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-4c0d1130 .4s linear infinite;animation:nprogress-spinner-4c0d1130 .4s linear infinite}.nprogress-custom-parent[data-v-4c0d1130]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-4c0d1130],.nprogress-custom-parent #nprogress .spinner[data-v-4c0d1130]{position:absolute}@-webkit-keyframes nprogress-spinner-4c0d1130{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-4c0d1130{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.common-editor[data-v-4c0d1130]{width:100%;height:100%}.common-editor .CodeMirror[data-v-4c0d1130]{direction:ltr;line-height:20px;width:100%;height:100%}.common-editor .CodeMirror-hints[data-v-4c0d1130]{z-index:9999!important}.common-editor .custom-class .CodeMirror[data-v-4c0d1130]{width:100%}.CodeMirror-hints[data-v-4c0d1130]{z-index:1000}.week-mode[data-v-4b613369]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-4b613369]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-4b613369]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-4b613369]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-4b613369]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-4b613369],.ant-select-dropdown-menu[data-v-4b613369],.ant-select-tree[data-v-4b613369]{-ms-overflow-style:none}.ant-cascader-menu[data-v-4b613369]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-4b613369]::-webkit-scrollbar,.ant-select-tree[data-v-4b613369]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-4b613369]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-4b613369]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-4b613369]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-4b613369]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-4b613369]::-webkit-scrollbar-track,.ant-select-tree[data-v-4b613369]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-4b613369]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-4b613369]::-webkit-scrollbar-button,.ant-select-tree[data-v-4b613369]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-4b613369]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-4b613369]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-4b613369]{pointer-events:none}#nprogress .bar[data-v-4b613369]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-4b613369]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-4b613369]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-4b613369]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-4b613369 .4s linear infinite;animation:nprogress-spinner-4b613369 .4s linear infinite}.nprogress-custom-parent[data-v-4b613369]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-4b613369],.nprogress-custom-parent #nprogress .spinner[data-v-4b613369]{position:absolute}@-webkit-keyframes nprogress-spinner-4b613369{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-4b613369{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-4b613369] .ant-modal-body{padding:0}[data-v-4b613369] .plus-icon-enter-active{-webkit-transition:opacity .5s;transition:opacity .5s}[data-v-4b613369] .plus-icon-enter{opacity:0}.plus-icon-leave-active[data-v-4b613369]{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-leave-to[data-v-4b613369]{opacity:0}.plus-icon-enter-to[data-v-4b613369]{opacity:1}[data-v-4b613369] .code-box-actions{padding-top:12px;text-align:center;opacity:.7;-webkit-transition:opacity .3s;transition:opacity .3s}.code-box-meta>h4[data-v-4b613369],[data-v-4b613369] .code-box-meta .demo-description>h4{position:absolute;top:-14px;padding:1px 8px;margin-left:16px;color:#777;border-radius:2px 2px 0 0;background:#fff;font-size:14px;width:auto}[data-v-4b613369] .code-box{border:1px solid #ebedf0;border-radius:2px;display:inline-block;width:100%;position:relative;margin:0 0 16px;-webkit-transition:all .2s;transition:all .2s}[data-v-4b613369] .search{margin-bottom:54px}.fold[data-v-4b613369]{width:calc(100% - 216px);display:inline-block}.operator[data-v-4b613369]{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-4b613369]{width:100%}}[data-v-4b613369] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-4b613369] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-4b613369] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>
