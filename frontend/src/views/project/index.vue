<template>
<project-layout>
  <a-row>
    <a-col xl="24" lg="24" md="24" sm="24" xs="24" style="padding: 0px">
      <a-card :loading="loading" :bordered="false" :title="$t('project.MyProject')" class="project-list" style="padding: 0px; min-height: 400px">
        <a slot="extra">
          <a-button type="primary" style="width: 132px; height: 30px; font-size: 15px; font-weight: 500" @click="openAddProject">
            {{ " "+$t("project.AddProject")+" " }}</a-button>
            <a-button type="primary" :loading="importingProject" style="width: 132px; height: 30px; font-size: 15px; margin-left: 20px; font-weight: 500" @click="selectImportProject">
              {{ " "+$t("project.ImportProject")+" " }}</a-button>
              <input type="file" accept=".proj" ref="projectImportInput" style="display: none" @change="ImportProject"/>
            </a>
            <a-row>
              <template v-if="projects.length>0">
                <div>
                </div>
              </template>
              <template v-else>
                <div>
                  <a-empty>
                    <span slot="description">
                      {{ " "+$t("project.ProjectEmpty") }}</span>
                    </a-empty>
                  </div>
                </template>
              </a-row>
            </a-card>
            <a-card :bordered="true" :title="$t('project.ProjectHelp')" style="margin-top: 20px">
              <a-steps type="navigation" current="4" direction="horizontal">
                <a-step status="finish">
                  <template>
                    {{ " "+$t("project.ProjectHelpStep1")+" " }}</template>
                    <span slot="description">
                      {{ $t("project.ProjectHelpStep1Description") }}</span>
                    </a-step>
                    <a-step>
                      <template>
                        {{ " "+$t("project.ProjectHelpStep2")+" " }}</template>
                        <span slot="description">
                          {{ $t("project.ProjectHelpStep2Description") }}</span>
                        </a-step>
                        <a-step>
                          <template>
                            {{ " "+$t("project.ProjectHelpStep3")+" " }}</template>
                            <span slot="description">
                              {{ $t("project.ProjectHelpStep3Description") }}</span>
                            </a-step>
                            <a-step>
                              <template>
                                {{ " "+$t("project.ProjectHelpStep4")+" " }}</template>
                                <span slot="description">
                                  {{ $t("project.ProjectHelpStep4Description") }}</span>
                                </a-step>
                                <a-step status="finish">
                                  <template>
                                    {{ " "+$t("project.ProjectHelpStep5")+" " }}</template>
                                    <span slot="description">
                                      {{ $t("project.ProjectHelpStep5Description") }}</span>
                                    </a-step>
                                  </a-steps>
                                </a-card>
                              </a-col>
                            </a-row>
                            <a-modal lg="" :title="isEditStatus?$t('project.EditProject'):$t('project.AddProject')" v-model="projectVisible">
                              <template>
                                <a-button type="primary" @click="doAddProject">
                                  {{ " "+$t("displayModel.ModelSure")+" " }}</a-button>
                                  <a-button @click="(clickEvent) => { projectVisible=false; }">
                                    {{ " "+$t("displayModel.ModelCancel")+" " }}</a-button>
                                  </template>
                                  <a-form :form="AddModelForm" :label-col="{span:5}" :wrapper-col="{span:16}">
                                    <a-form-item :label="$t('project.ProjectName')">
                                      <a-input v-decorator="['ProjectName',{rules:[{required:true,message:$t('project.ProjectName')}]}]">
                                      </a-input>
                                    </a-form-item>
                                    <a-form-item :label="$t('project.ProjectIndustry')">
                                      <a-select :getPopupContainer="function(getPopupContainerEvent){return getPopupContainerEvent.parentNode||document.body;}" :allowClear="true" :dropdownStyle="{maxHeight:'500px',overflow:'auto'}" :dropdownMenuStyle="{height:'100%',maxHeight:'500px',overflow:'auto'}" v-decorator="['ProjectIndustry',{rules:[{required:true,message:$t('project.ProjectIndustry')}]}]" style="width: 100%; height: 100%">
                                      </a-select>
                                    </a-form-item>
                                    <a-form-item :label="$t('project.ProjectDescription')">
                                      <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="['description',{rules:[{required:true,message:$t('project.ProjectDescription')}]}]">
                                      </Mtextarea>
                                    </a-form-item>
                                  </a-form>
                                </a-modal>
                                <a-modal :title="$t('project.ExportProjectTitle')" :confirmLoading="exportingProject" v-model="exportVisible" @ok="ExportProject" @cancel="closeExportProject">
                                  <div class="export-password-row">
                                    <span class="export-password-label">
                                      {{ $t("project.ExportPassword") }}</span>
                                      <a-input-password :placeholder="$t('project.ExportPasswordPlaceholder')" v-model="exportOptions.password" class="export-password-input">
                                      </a-input-password>
                                    </div>
                                    <a-checkbox v-model="exportOptions.includeHistory">
                                      {{ $t("project.ExportIncludeHistory") }}</a-checkbox>
                                      <a-checkbox v-model="exportOptions.includeAlarms" style="display: block; margin-top: 12px; margin-left: 0">
                                        {{ $t("project.ExportIncludeAlarms") }}</a-checkbox>
                                        <a-checkbox v-model="exportOptions.includeJournals" style="display: block; margin-top: 12px; margin-left: 0">
                                          {{ $t("project.ExportIncludeJournals") }}</a-checkbox>
                                        </a-modal>
                                      </project-layout>
</template>

<script>import { interopDefault } from "@/utils/runtime.js";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as request from "@/api/services/request.js";
import ProjectLayoutComponent from "@/components/common/ProjectLayout.vue";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as md5 from "@/constants/modules/md5.js";
import * as projectApi from "@/api/services/projectApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = interopDefault(md5);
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
<style src="@/styles/chunks/chunk-e30b6dbe.css"></style>
