<template>
<project-layout>
  <a-row>
    <a-col style="padding: 0px" :xl="24" :lg="24" :md="24" :sm="24" :xs="24">
      <a-card class="project-list" style="padding: 0px; min-height: 400px" :loading="loading" :bordered="false" :title="$t('project.MyProject')">
        <a slot="extra">
          <a-button style="width: 132px; height: 30px; font-size: 15px; font-weight: 500" type="primary" @click="openAddProject">
            {{ $t('project.AddProject') }}</a-button>
            <a-button style="width: 132px; height: 30px; font-size: 15px; margin-left: 20px; font-weight: 500" type="primary" :loading="importingProject" @click="selectImportProject">
              {{ $t('project.ImportProject') }}</a-button>
              <input style="display: none" type="file" accept=".proj" ref="projectImportInput" @change="ImportProject"/>
            </a>
            <a-row>
              <template v-if="projects.length>0">
                <div>
                  <template v-for="(item, index) in projects">
                    <a-col style="padding-left: 10px; padding-right: 10px" :xl="12" :key="index">
                      <a-card class="project-card" :hoverable="true" :bordered="true" @click="GoProject(item.ProjectInfo.uuid)">
                        <a-card-meta>
                          <div class="projectTitle" slot="title">
                            <p>
                              {{ item.ProjectInfo.name }}</p>
                            </div>
                            <div class="description" slot="description">
                              <p>
                                {{ item.ProjectInfo.description }}</p>
                              </div>
                            </a-card-meta>
                            <div class="nav-box">
                              <div class="nav-item">
                                <div class="top">
                                  {{ $t('project.ProjectDeviceCount') }}</div>
                                  <div class="bottom">
                                    {{ item.DeviceCount }}</div>
                                  </div>
                                  <div class="nav-item">
                                    <div class="top">
                                      {{ $t('project.ProjectAppCount') }}</div>
                                      <div class="bottom">
                                        {{ item.AppCount }}</div>
                                      </div>
                                      <div class="nav-item">
                                        <div class="top">
                                          {{ $t('project.ProjectDeviceOfflineCount') }}</div>
                                          <div class="bottom">
                                            {{ item.DeviceOffCount }}</div>
                                          </div>
                                        </div>
                                        <div class="operate-box">
                                          <div class="create-time">
                                            <label for="create-time-label">
                                              {{ $t('project.ProjectCreateTime') }}:</label>
                                              <span id="create-time-label">
                                                {{ item.ProjectInfo.CreatedAt | formatDate }}</span>
                                              </div>
                                              <div class="create-time">
                                                <label for="create-time-label">
                                                  {{ $t('project.ProjectCreator') }}:</label>
                                                  <span id="creator-label">
                                                    {{ getI18nUserName(item.ProjectInfo.creator) }}</span>
                                                  </div>
                                                  <div class="operate-btn">
                                                    <a-tooltip>
                                                      <template slot="title">
                                                        {{ $t('project.ExportProject') }}</template>
                                                        <button type="default" @click.stop="openExportProject($event,item.ProjectInfo)">
                                                          <a-icon type="export">
                                                          </a-icon>
                                                        </button>
                                                      </a-tooltip>
                                                      <a-tooltip>
                                                        <template slot="title">
                                                          {{ $t('project.EditProject') }}</template>
                                                          <button type="primary" @click.stop="editProject($event,item.ProjectInfo)">
                                                            <a-icon type="edit">
                                                            </a-icon>
                                                          </button>
                                                        </a-tooltip>
                                                        <a-tooltip>
                                                          <template slot="title">
                                                            {{ $t('project.DelProject') }}</template>
                                                            <button type="danger" @click.stop="delProject($event,item.ProjectInfo)">
                                                              <a-icon style="color: #ff4d4f" type="delete">
                                                              </a-icon>
                                                            </button>
                                                          </a-tooltip>
                                                        </div>
                                                      </div>
                                                    </a-card>
                                                  </a-col>
                                                </template>
                                              </div>
                                            </template>
                                            <template v-else>
                                              <div>
                                                <a-empty>
                                                  <span slot="description">
                                                    {{ $t('project.ProjectEmpty') }}</span>
                                                  </a-empty>
                                                </div>
                                              </template>
                                            </a-row>
                                          </a-card>
                                          <a-card style="margin-top: 20px" :bordered="true" :title="$t('project.ProjectHelp')">
                                            <a-steps type="navigation" :current="4" direction="horizontal">
                                              <a-step status="finish">
                                                <template slot="title">
                                                  {{ $t('project.ProjectHelpStep1') }}</template>
                                                  <span slot="description">
                                                    {{ $t('project.ProjectHelpStep1Description') }}</span>
                                                  </a-step>
                                                  <a-step>
                                                    <template slot="title">
                                                      {{ $t('project.ProjectHelpStep2') }}</template>
                                                      <span slot="description">
                                                        {{ $t('project.ProjectHelpStep2Description') }}</span>
                                                      </a-step>
                                                      <a-step>
                                                        <template slot="title">
                                                          {{ $t('project.ProjectHelpStep3') }}</template>
                                                          <span slot="description">
                                                            {{ $t('project.ProjectHelpStep3Description') }}</span>
                                                          </a-step>
                                                          <a-step>
                                                            <template slot="title">
                                                              {{ $t('project.ProjectHelpStep4') }}</template>
                                                              <span slot="description">
                                                                {{ $t('project.ProjectHelpStep4Description') }}</span>
                                                              </a-step>
                                                              <a-step status="finish">
                                                                <template slot="title">
                                                                  {{ $t('project.ProjectHelpStep5') }}</template>
                                                                  <span slot="description">
                                                                    {{ $t('project.ProjectHelpStep5Description') }}</span>
                                                                  </a-step>
                                                                </a-steps>
                                                              </a-card>
                                                            </a-col>
                                                          </a-row>
                                                          <a-modal lg="" :title="isEditStatus?$t('project.EditProject'):$t('project.AddProject')" v-model="projectVisible">
                                                            <template slot="footer">
                                                              <a-button type="primary" @click="doAddProject">
                                                                {{ $t('displayModel.ModelSure') }}</a-button>
                                                                <a-button @click="(event) => { projectVisible=false; }">
                                                                  {{ $t('displayModel.ModelCancel') }}</a-button>
                                                                </template>
                                                                <a-form :form="AddModelForm" :label-col="{span:5}" :wrapper-col="{span:16}">
                                                                  <a-form-item :label="$t('project.ProjectName')">
                                                                    <a-input v-decorator="['ProjectName',{rules:[{required:true,message:$t('project.ProjectName')}]}]">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                  <a-form-item :label="$t('project.ProjectIndustry')">
                                                                    <a-select style="width: 100%; height: 100%" :getPopupContainer="function(value){return value.parentNode||document.body;}" :allowClear="true" :dropdownStyle="{maxHeight:'500px',overflow:'auto'}" :dropdownMenuStyle="{height:'100%',maxHeight:'500px',overflow:'auto'}" v-decorator="['ProjectIndustry',{rules:[{required:true,message:$t('project.ProjectIndustry')}]}]">
                                                                      <template v-for="item in Industry">
                                                                        <a-select-option :value="item.value" :key="item.value">
                                                                          {{ $t(item.label) }}</a-select-option>
                                                                        </template>
                                                                      </a-select>
                                                                    </a-form-item>
                                                                    <a-form-item :label="$t('project.ProjectDescription')">
                                                                      <Mtextarea rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false" v-decorator="['description',{rules:[{required:true,message:$t('project.ProjectDescription')}]}]" v-model="textAreValue">
                                                                      </Mtextarea>
                                                                    </a-form-item>
                                                                  </a-form>
                                                                </a-modal>
                                                                <a-modal :title="$t('project.ExportProjectTitle')" :confirmLoading="exportingProject" v-model="exportVisible" @ok="ExportProject" @cancel="closeExportProject">
                                                                  <div class="export-password-row">
                                                                    <span class="export-password-label">
                                                                      {{ $t('project.ExportPassword') }}</span>
                                                                      <a-input-password class="export-password-input" :placeholder="$t('project.ExportPasswordPlaceholder')" v-model="exportOptions.password">
                                                                      </a-input-password>
                                                                    </div>
                                                                    <a-checkbox v-model="exportOptions.includeHistory">
                                                                      {{ $t('project.ExportIncludeHistory') }}</a-checkbox>
                                                                      <a-checkbox style="display: block; margin-top: 12px; margin-left: 0" v-model="exportOptions.includeAlarms">
                                                                        {{ $t('project.ExportIncludeAlarms') }}</a-checkbox>
                                                                        <a-checkbox style="display: block; margin-top: 12px; margin-left: 0" v-model="exportOptions.includeJournals">
                                                                          {{ $t('project.ExportIncludeJournals') }}</a-checkbox>
                                                                        </a-modal>
                                                                      </project-layout>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as request from "@/api/services/request.js";
import ProjectLayoutComponent from "@/components/common/ProjectLayout.vue";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import md5 from "js-md5";
import * as projectApi from "@/api/services/projectApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = md5;
var textValue = "updatable";
export default {
  name: "Project",
  components: {
    ProjectLayout: ProjectLayoutComponent,
    Mtextarea: TextareaWithCountComponent
  },
  data: function () {
    return {
      loading: false,
      importingProject: false,
      exportingProject: false,
      exportVisible: false,
      exportProjectItem: null,
      exportOptions: {
        password: "",
        includeHistory: true,
        includeAlarms: true,
        includeJournals: true
      },
      textAreValue: "",
      OptLoading: false,
      isEditStatus: 0,
      editProjectUUid: "",
      Industry: [{
        value: 1,
        label: "project.IndustrialInternet"
      }, {
        value: 2,
        label: "project.SmartAgriculture"
      }, {
        value: 3,
        label: "project.Education"
      }, {
        value: 4,
        label: "project.NewEnergy"
      }, {
        value: 5,
        label: "project.IntelligentManufacturing"
      }, {
        value: 6,
        label: "project.SmartCity"
      }, {
        value: 7,
        label: "project.IntelligentMedicalTreatment"
      }, {
        value: 8,
        label: "project.OtherIndustry"
      }],
      AddModelForm: this.$form.createForm(this),
      projectVisible: false,
      projects: [],
      form: this.$form.createForm(this)
    };
  },
  filters: {
    formatDate: function (itemValue) {
      return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  computed: {
    SystemDynamicUrl: function () {
      return this.$store.state.setting.SystemDynamicUrl;
    }
  },
  created: function () {
    this.GetProjectList();
  },
  methods: {
    getI18nUserName: function (currentValue) {
      var itemRecord = {
        "超级管理员": "project.SuperAdmin",
        "超級管理員": "project.SuperAdmin",
        "Super Administrator": "project.SuperAdmin",
        "Super Admin": "project.SuperAdmin"
      };
      return itemRecord[currentValue] ? this.$t(itemRecord[currentValue]) : currentValue;
    },
    openAddProject: function () {
      var componentInstance = this;
      this.projectVisible = true;
      this.isEditStatus = 0;
      this.editProjectUUid = "";
      this.textAreValue = "";
      this.$nextTick(function () {
        componentInstance.AddModelForm.resetFields();
      });
    },
    selectImportProject: function () {
      this.$refs.projectImportInput && (this.$refs.projectImportInput.value = "", this.$refs.projectImportInput.click());
    },
    ImportProject: function (event) {
      var componentInstance2 = this,
        selectedValue = event.target.files && event.target.files[0];
      if (selectedValue) {
        if (/\.proj$/i.test(selectedValue.name)) {
          var formData = new FormData();
          formData.append("file", selectedValue);
          this.importingProject = true;
          projectApi.importProject(formData).then(function (response) {
            response.data && response.data.code === 0 ? (componentInstance2.$message.success(componentInstance2.$t("project.ImportProject") + " success", 3), componentInstance2.GetProjectList()) : response.data && response.data.code === 4001 ? componentInstance2.$message.warning("项目已存在，请不要重复导入", 3) : componentInstance2.$message.error(componentInstance2.$t("project.ImportProject") + " failed", 3);
          }).catch(function () {
            componentInstance2.$message.error(componentInstance2.$t("project.ImportProject") + " failed", 3);
          }).finally(function () {
            componentInstance2.importingProject = false;
          });
        } else this.$message.error(this.$t("project.ImportProject") + " failed");
      }
    },
    GoProject: function (fieldValue) {
      request.setAuthToken({
        token: fieldValue
      }, request.authModes.AUTH1);
      this.$router.push("/dashboard");
    },
    editProject: function (entryValue, record) {
      this.projectVisible = true;
      this.isEditStatus = 1;
      var componentInstance3 = this;
      this.editProjectUUid = record.uuid;
      this.$nextTick(function () {
        componentInstance3.textAreValue = record.description;
        componentInstance3.AddModelForm.setFieldsValue({
          ProjectName: record.name,
          ProjectIndustry: record.industry,
          description: record.description
        });
      });
    },
    openExportProject: function (dataValue, optionValue) {
      this.exportProjectItem = optionValue;
      this.exportOptions = {
        password: "",
        includeHistory: true,
        includeAlarms: true,
        includeJournals: true
      };
      this.exportVisible = true;
    },
    closeExportProject: function () {
      this.exportVisible = false;
      this.exportProjectItem = null;
    },
    ExportProject: function () {
      var exportProjectItemValue = this.exportProjectItem;
      if (exportProjectItemValue) {
        if (this.exportOptions.password) {
          var componentInstance4 = this,
            uuidRecord = {
              uuid: exportProjectItemValue.uuid,
              password: computedValue.a(this.exportOptions.password),
              includeHistory: this.exportOptions.includeHistory,
              includeAlarms: this.exportOptions.includeAlarms,
              includeJournals: this.exportOptions.includeJournals
            };
          this.exportingProject = true;
          componentInstance4.$message.loading({
            content: "Loading...",
            key: textValue,
            duration: 0
          });
          projectApi.exportProject(uuidRecord).then(function () {
            var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(response2) {
              var localValue, localValue2, localValue3, localValue4, localValue5;
              return regeneratorRuntime.a().wrap(function (prevValue) {
                for (;;) switch (prevValue.prev = prevValue.next) {
                  case 0:
                    if (!(response2.data && response2.data.type && response2.data.type.indexOf("application/json") > -1)) {
                      prevValue.next = 8;
                      break;
                    }
                    return prevValue.next = 3, response2.data.text();
                  case 3:
                    localValue = prevValue.sent;
                    localValue2 = {};
                    try {
                      localValue2 = JSON.parse(localValue);
                    } catch (localValue6) {
                      localValue2 = {};
                    }
                    return -10 === localValue2.code ? componentInstance4.$message.error({
                      content: componentInstance4.$t("project.ExportPasswordError"),
                      key: textValue,
                      duration: 3
                    }) : componentInstance4.$message.error({
                      content: componentInstance4.$t("project.ExportProject") + " failed",
                      key: textValue,
                      duration: 3
                    }), prevValue.abrupt("return");
                  case 8:
                    if ((localValue3 = new Blob([response2.data], {
                      type: "application/octet-stream"
                    })).size !== 0) {
                      prevValue.next = 12;
                      break;
                    }
                    return componentInstance4.$message.error({
                      content: componentInstance4.$t("project.ExportProject") + " failed",
                      key: textValue,
                      duration: 3
                    }), prevValue.abrupt("return");
                  case 12:
                    localValue4 = window.URL.createObjectURL(localValue3);
                    (localValue5 = document.createElement("a")).href = localValue4;
                    localValue5.download = "".concat(exportProjectItemValue.name || "project", ".proj");
                    document.body.appendChild(localValue5);
                    localValue5.click();
                    document.body.removeChild(localValue5);
                    window.URL.revokeObjectURL(localValue4);
                    componentInstance4.exportVisible = false;
                    componentInstance4.$message.success({
                      content: componentInstance4.$t("project.ExportProject") + " success",
                      key: textValue,
                      duration: 3
                    });
                  case 22:
                  case "end":
                    return prevValue.stop();
                }
              }, resolveValue);
            }));
            return function (inputValue) {
              return resolvedValue.apply(this, arguments);
            };
          }()).catch(function () {
            componentInstance4.$message.error({
              content: componentInstance4.$t("project.ExportProject") + " failed",
              key: textValue,
              duration: 3
            });
          }).finally(function () {
            componentInstance4.exportingProject = false;
          });
        } else this.$message.warning(this.$t("project.ExportPasswordRequired"), 3);
      }
    },
    delProject: function (resultValue, recordData) {
      var componentInstance5 = this;
      this.$confirm({
        title: recordData.name,
        content: componentInstance5.$t("project.DelProjectTips"),
        okText: componentInstance5.$t("displayModel.ConfirmOk"),
        onOk: function () {
          componentInstance5.$message.loading({
            content: "Loading...",
            loadingKey: textValue,
            duration: 0
          });
          var uuidRecord2 = {
            uuid: recordData.uuid
          };
          projectApi.deleteProject(uuidRecord2).then(function (response3) {
            response3.data.code == 200 ? (componentInstance5.GetProjectList(), componentInstance5.$message.success(componentInstance5.$t("project.ProjectDelSuccess"), 3), setTimeout(function () {
              componentInstance5.$message.destroy();
            }, 300)) : (componentInstance5.$message.error(componentInstance5.$t("project.ProjectDelFailed"), 3), setTimeout(function () {
              componentInstance5.$message.destroy();
            }, 300));
          });
        },
        cancelText: componentInstance5.$t("displayModel.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    doAddProject: function (cellValue) {
      this.isEditStatus == 0 ? this.addProjectModel(cellValue) : this.editProjectModel(cellValue);
    },
    editProjectModel: function (eventInfo) {
      var componentInstance6 = this,
        componentInstance7 = this;
      eventInfo.preventDefault();
      this.AddModelForm.validateFields(function (rowValue) {
        if (!rowValue) {
          componentInstance7.OptLoading = true;
          var uuidRecord3 = {
            uuid: componentInstance7.editProjectUUid,
            data: {
              name: componentInstance6.AddModelForm.getFieldValue("ProjectName"),
              industry: parseInt(componentInstance6.AddModelForm.getFieldValue("ProjectIndustry")),
              description: componentInstance6.AddModelForm.getFieldValue("description")
            }
          };
          projectApi.editProject(uuidRecord3).then(function (response4) {
            componentInstance7.OptLoading = false;
            response4.data.code == 200 ? (componentInstance7.GetProjectList(), componentInstance7.projectVisible = false, componentInstance7.$message.success(componentInstance7.$t("project.ProjectEditSuccess"), 3)) : componentInstance7.$message.error(componentInstance7.$t("project.ProjectEditFailed"), 3);
          });
        }
      });
    },
    addProjectModel: function (eventPayload) {
      var componentInstance8 = this,
        componentInstance9 = this;
      eventPayload.preventDefault();
      this.AddModelForm.validateFields(function (payloadValue) {
        if (!payloadValue) {
          componentInstance9.OptLoading = true;
          var entityRecord = {
            name: componentInstance8.AddModelForm.getFieldValue("ProjectName"),
            industry: parseInt(componentInstance8.AddModelForm.getFieldValue("ProjectIndustry")),
            description: componentInstance8.AddModelForm.getFieldValue("description")
          };
          projectApi.addProject(entityRecord).then(function (response5) {
            componentInstance9.OptLoading = false;
            response5.data.code == 4002 ? (componentInstance9.GetProjectList(), componentInstance9.projectVisible = false, componentInstance9.$message.success(componentInstance9.$t("project.ProjectAddSuccess"), 3)) : componentInstance9.$message.error(componentInstance9.$t("project.ProjectAddFailed"), 3);
          });
        }
      });
    },
    GetProjectList: function () {
      var componentInstance10 = this;
      componentInstance10.loading = true;
      this.projects = [];
      projectApi.getProjectList().then(function (response6) {
        componentInstance10.loading = false;
        response6.data.code == 0 && (null == response6.data.list ? componentInstance10.projects = [] : componentInstance10.projects = response6.data.list);
      }).finally(function (valueA) {
        componentInstance10.loading = false;
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-e30b6dbe.css */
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
  -webkit-animation: nprogress-spinner-676c2958 0.4s linear infinite;
  animation: nprogress-spinner-676c2958 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-676c2958 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-676c2958 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.right-guide-item {
  margin-left: 20px;
  height: auto;
}
.right-guide-dt {
  margin-left: 20px;
  height: 500px;
}
.right-guide-item p {
  display: block;
  -webkit-margin-before: 1em;
  margin-block-start: 1em;
  -webkit-margin-after: 1em;
  margin-block-end: 1em;
  -webkit-margin-start: 0;
  margin-inline-start: 0;
  -webkit-margin-end: 0;
  margin-inline-end: 0;
  font-size: 14px;
  font-weight: 400;
  color: #333;
  line-height: 20px;
  -webkit-font-feature-settings: "kern";
  font-feature-settings: "kern";
  cursor: pointer;
}
.ant-modal-header {
  padding: 16px 24px 5px;
  border-bottom: 0 solid #f0f0f0;
}
.ant-form-item {
  margin-bottom: 15px;
}
.ant-modal-body {
  padding: 20px 30px;
  max-height: 60vh;
  font-size: 14px;
  line-height: 1.5;
  word-wrap: break-word;
}
.ant-modal .ant-modal-content {
  width: 640px;
}
.ant-modal-footer {
  padding: 1px 16px 20px;
  border-top: 0 solid #f0f0f0;
}
.project-card .operate-box .operate-btn button i {
  width: 22px;
  height: 22px;
  font-size: 22px;
  color: #13c2c2;
}
.project-card .operate-box .operate-btn button {
  width: 25px;
  height: 24px;
  border: 0;
  background: transparent;
  text-align: center;
  line-height: 24px;
  float: left;
  margin: 0 5px;
  cursor: pointer;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  padding-top: 2px;
}
.ant-card-head-title {
  font-size: 16px;
  font-weight: 650;
  color: #333;
  line-height: 21px;
  -webkit-font-feature-settings: "kern";
  font-feature-settings: "kern";
}
.project-card .operate-box .create-time span {
  font-size: 14px;
  font-weight: 400;
  color: #333;
  line-height: normal;
  -webkit-font-feature-settings: "kern";
  font-feature-settings: "kern";
}
.ant-card-hoverable:hover {
  border: 1px solid #13c2c2;
  -webkit-box-shadow: 10px 5px 5px rgba(0, 0, 0, 0.09);
  box-shadow: 10px 5px 5px rgba(0, 0, 0, 0.09);
}
.ant-card-body {
  padding: 10px;
  zoom: 1;
}
.ant-card-head {
  border-bottom: 0 solid #f0f0f0;
}
.project-card {
  background-color: #fff;
  border: 1px solid #e6e6e6;
  border-radius: 0;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  padding: 10px;
  height: 100%;
  cursor: pointer;
  margin-bottom: 10px;
}
.project-card .projectTitle {
  font-weight: 550;
}
.project-card .projectTitle,
.project-card .description {
  font-size: 20px;
  width: 100%;
  color: #333;
  height: 30px;
  overflow: hidden;
  text-overflow: ellipsis;
  word-break: break-all;
  z-index: 2;
}
.project-card .description {
  font-weight: 200;
}
.project-card .nav-box {
  margin-top: 20px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
.project-card h2 {
  font-size: 20px;
  font-weight: 400;
  color: #333;
  -webkit-font-feature-settings: "kern";
  font-feature-settings: "kern";
  line-height: 30px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.project-card .nav-box .nav-item {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
}
.project-card .nav-box .nav-item .top {
  font-size: 14px;
  font-weight: 400;
  color: #999;
  line-height: normal;
  -webkit-font-feature-settings: "kern";
  font-feature-settings: "kern";
}
.project-card .nav-box .nav-item .bottom {
  font-size: 18px;
  font-weight: 500;
  color: #333;
  line-height: normal;
  -webkit-font-feature-settings: "kern";
  font-feature-settings: "kern";
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.project-card .operate-box {
  margin-top: 20px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
.project-card .operate-box .create-time label {
  font-size: 14px;
  font-weight: 400;
  color: #999;
  line-height: normal;
  -webkit-font-feature-settings: "kern";
  font-feature-settings: "kern";
  margin-right: 5px;
}
.export-password-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  margin-bottom: 12px;
}
.export-password-label {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 76px;
  flex: 0 0 76px;
  color: #333;
  text-align: right;
}
.export-password-input {
  width: 240px;
}
</style>
