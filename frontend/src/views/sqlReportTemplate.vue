<template>
<a-card>
  <a-button type="primary" @click="(clickEvent) => { addVisible=true,textAreValue='',SelectDevice=[],SelectAlarmData=7,SelectPeriod=3; }">
    {{ " "+$t("configComponent.video.AddVideo")+" " }}</a-button>
    <a-divider type="vertical">
    </a-divider>
    <a-button :disabled="messageShowLoad" type="default" @click="(clickEvent2) => (GetSQLReportTemplates())">
      {{ " "+$t("configComponent.video.VideoRefresh")+" " }}</a-button>
      <div style="margin-top: 5px">
        <a-table rowKey="Name" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(vforEvent, vforEvent2) in columns">
            <template>
              <span :key="vforEvent2">
                {{ $t(vforEvent.slotName) }}</span>
              </template>
            </template>
            <template #Status="slotScope">
              <span>
                <template v-if="1==slotScope.text">
                  <div style="color: #74f808">
                    {{ " "+$t("configComponent.video.VideoOnline")+" " }}</div>
                  </template>
                  <template v-else>
                    <template v-if="0==slotScope.text">
                      <div style="color: #ea1111">
                        {{ " "+$t("configComponent.video.VideoOffline")+" " }}</div>
                      </template>
                      <template v-else>
                      </template>
                    </template>
                  </span>
                </template>
                <template #Opt="slotScope">
                  <div>
                    <a-button type="link" :disabled="IsExport" style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" @click="(clickEvent3) => (goToEdit(slotData))">
                      <a-icon type="edit">
                      </a-icon>
                      <span style="margin-left: 2px">
                        {{ $t("monitor.nodeEdit") }}</span>
                      </a-button>
                      <a-divider type="vertical">
                      </a-divider>
                      <a-upload name="file" :multiple="false" :action="upFileUrl+'/'+slotData.Uuid" :showUploadList="false" @change="localUpgradeCharge">
                        <a-button type="link">
                          <icon-font type="icon-SQLjiaoben">
                          </icon-font>
                          {{ " "+$t("diyReportTemplete.SQLImportTemplate")+" " }}</a-button>
                        </a-upload>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-button type="link" style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" @click="(clickEvent4) => (goToEditSql(slotData))">
                          <a-icon type="export">
                          </a-icon>
                          <span style="margin-left: 2px">
                            {{ $t("diyReportTemplete.SQLQuery") }}</span>
                          </a-button>
                          <a-divider type="vertical">
                          </a-divider>
                          <a-button type="link" style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" @click="(clickEvent5) => (ExportReport(slotData))">
                            <a-icon type="export">
                            </a-icon>
                            <span style="margin-left: 2px">
                              {{ $t("diyReportTemplete.ExportReport") }}</span>
                            </a-button>
                            <a-divider type="vertical">
                            </a-divider>
                            <a-popconfirm :disabled="IsExport" :title="$t('configComponent.video.DelVideoConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="(confirmEvent) => (DelSQLTemplateAction(slotData.Uuid))">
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
                      <a-modal :title="$t('configComponent.video.AddVideo')" v-model="addVisible" @ok="SQLAddTemplateAction">
                        <a-form :form="AddForm" :label-col="{span:4}" :wrapper-col="{span:19}">
                          <a-form-item :label="$t('diyReportTemplete.Name')">
                            <a-input v-decorator="['Name',{rules:[{required:true}]}]">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('diyReportTemplete.Describe')">
                            <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="['Describe',{rules:[{required:true,message:$t('diyReportTemplete.Describe')}]}]">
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
                            <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="['Describe',{rules:[{required:true,message:$t('diyReportTemplete.Describe')}]}]">
                            </Mtextarea>
                          </a-form-item>
                        </a-form>
                      </a-modal>
                      <a-modal :visible="sqlVisible" :title="$t('displayConfig.Properties.CodeEditDig')" width="600" height="800" :destroyOnClose="true" :maskClosable="false" :maskStyle="{}" :mask="false" @cancel="(cancelEvent) => { sqlVisible=false; }" @ok="EditSQLTemplateQuery">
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

<script>import * as dateFormat from "@/utils/modules/dateFormat.js";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as sqlReportApi from "@/api/services/sqlReportApi.js";
import * as routes from "@/constants/routes.js";
import CommonEditorComponent from "@/components/common/CommonEditor.vue";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
    formatDate: function (value) {
      return dateFormat.formatDateTimeValue(value, "yyyy-MM-dd hh:mm:ss");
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
      sqlReportApi.exportSQLTemplate(uuidRecord).then(function (response2) {
        if (response2.data.code == 0) {
          componentInstance.$message.destroy();
          var createElementValue = document.createElement("a");
          createElementValue.href = response2.data.path;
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
      var componentInstance2 = this,
        componentInstance3 = this;
      this.AddForm.validateFields(function (fieldValue) {
        if (!fieldValue) {
          var nameRecord = {
            Name: componentInstance2.AddForm.getFieldValue("Name"),
            Describe: componentInstance2.textAreValue
          };
          sqlReportApi.addSQLReportTemplete(nameRecord).then(function (response3) {
            response3.data.code == 0 ? (componentInstance3.GetSQLReportTemplates(), componentInstance3.addVisible = false) : componentInstance3.$message.success(componentInstance3.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    EditSQLTemplateAction: function () {
      var componentInstance4 = this,
        componentInstance5 = this;
      this.EditForm.validateFields(function (entryValue) {
        if (!entryValue) {
          var uuidRecord2 = {
            uuid: componentInstance5.editUuid,
            data: {
              Name: componentInstance4.EditForm.getFieldValue("Name"),
              Describe: componentInstance4.textAreValue
            }
          };
          sqlReportApi.editSQLReportTemplete(uuidRecord2).then(function (response4) {
            response4.data.code == 0 ? (componentInstance5.GetSQLReportTemplates(), componentInstance5.$message.success(componentInstance5.$t("alarm.trigger.EditSuccess")), componentInstance5.editVisible = false) : componentInstance5.$message.success(componentInstance5.$t("VideoManager.EditFailed"));
          });
        }
      });
    },
    goToEdit: function (uuidValue2) {
      this.editUuid = uuidValue2.Uuid;
      this.textAreValue = uuidValue2.Describe;
      var componentInstance6 = this;
      this.editVisible = true;
      this.$message.loading(this.$t("monitor.loading"), 0.5);
      setTimeout(function () {
        componentInstance6.EditForm.setFieldsValue({
          Name: uuidValue2.Name,
          Describe: uuidValue2.Describe
        });
      }, 200);
    },
    goToEditSql: function (uuidValue3) {
      this.editUuid = uuidValue3.Uuid;
      this.codePopUpValue = uuidValue3.SqlScript;
      this.sqlVisible = true;
    },
    DelSQLTemplateAction: function (dataValue) {
      var componentInstance7 = this,
        uuidRecord3 = {
          Uuid: dataValue
        };
      sqlReportApi.delSQLReportTemplete(uuidRecord3).then(function (response5) {
        response5.data.code == 0 ? (componentInstance7.GetSQLReportTemplates(), componentInstance7.$message.success(componentInstance7.$t("component.systemImageModel.delImageSuccess")), componentInstance7.addVisible = false) : componentInstance7.$message.error(componentInstance7.$t("component.systemImageModel.delImageFailed"));
      });
    },
    GetSQLReportTemplates: function () {
      var componentInstance8 = this;
      componentInstance8.loading = true;
      this.dataSource = [];
      sqlReportApi.getSQLReportTemplete().then(function (response6) {
        componentInstance8.loading = false;
        response6.data.code == 0 && (null == response6.data.list ? componentInstance8.dataSource = [] : componentInstance8.dataSource = response6.data.list);
      }).finally(function (optionValue) {
        componentInstance8.loading = false;
      });
    },
    EditSQLTemplateQuery: function () {
      var componentInstance9 = this,
        uuidRecord4 = {
          uuid: componentInstance9.editUuid,
          data: {
            SqlScript: this.codePopUpValue
          }
        };
      sqlReportApi.editSQLReportTemplete(uuidRecord4).then(function (response7) {
        response7.data.code == 0 ? (componentInstance9.GetSQLReportTemplates(), componentInstance9.$message.success(componentInstance9.$t("alarm.trigger.EditSuccess")), componentInstance9.sqlVisible = false) : componentInstance9.$message.success(componentInstance9.$t("VideoManager.EditFailed"));
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-48dc2045.css */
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
  -webkit-animation: nprogress-spinner-b9c09c60 0.4s linear infinite;
  animation: nprogress-spinner-b9c09c60 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-b9c09c60 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-b9c09c60 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.textarea-wrapper {
  position: relative;
  display: block;
}
.textarea-wrapper .m-textarea {
  padding: 8px 12px;
  height: 100%;
}
.textarea-wrapper .m-count {
  color: #808080;
  background: #fff;
  position: absolute;
  font-size: 12px;
  bottom: 8px;
  right: 12px;
}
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
  -webkit-animation: nprogress-spinner-4c0d1130 0.4s linear infinite;
  animation: nprogress-spinner-4c0d1130 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-4c0d1130 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-4c0d1130 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.common-editor {
  width: 100%;
  height: 100%;
}
.common-editor .CodeMirror {
  direction: ltr;
  line-height: 20px;
  width: 100%;
  height: 100%;
}
.common-editor .CodeMirror-hints {
  z-index: 9999 !important;
}
.common-editor .custom-class .CodeMirror {
  width: 100%;
}
.CodeMirror-hints {
  z-index: 1000;
}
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
  -webkit-animation: nprogress-spinner-4b613369 0.4s linear infinite;
  animation: nprogress-spinner-4b613369 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-4b613369 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-4b613369 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.ant-modal-body {
  padding: 0;
}
.plus-icon-enter-active {
  -webkit-transition: opacity 0.5s;
  transition: opacity 0.5s;
}
.plus-icon-enter {
  opacity: 0;
}
.plus-icon-leave-active {
  -webkit-transition: opacity 0.5s;
  transition: opacity 0.5s;
}
.plus-icon-leave-to {
  opacity: 0;
}
.plus-icon-enter-to {
  opacity: 1;
}
.code-box-actions {
  padding-top: 12px;
  text-align: center;
  opacity: 0.7;
  -webkit-transition: opacity 0.3s;
  transition: opacity 0.3s;
}
.code-box-meta > h4,
.code-box-meta .demo-description > h4 {
  position: absolute;
  top: -14px;
  padding: 1px 8px;
  margin-left: 16px;
  color: #777;
  border-radius: 2px 2px 0 0;
  background: #fff;
  font-size: 14px;
  width: auto;
}
.code-box {
  border: 1px solid #ebedf0;
  border-radius: 2px;
  display: inline-block;
  width: 100%;
  position: relative;
  margin: 0 0 16px;
  -webkit-transition: all 0.2s;
  transition: all 0.2s;
}
.search {
  margin-bottom: 54px;
}
.fold {
  width: calc(100% - 216px);
  display: inline-block;
}
.operator {
  margin-bottom: 18px;
}
@media screen and (max-width: 900px) {
  .fold {
    width: 100%;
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
</style>
