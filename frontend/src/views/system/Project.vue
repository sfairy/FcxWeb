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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as request from "@/api/services/Request";
import ProjectLayoutComponent from "@/components/common/ProjectLayout.vue";
import * as dateFormat from "@/utils/modules/DateFormat";
import md5 from "js-md5";
import * as projectApi from "@/api/services/ProjectApi";
const computedValue: any = md5;
var textValue = "updatable";
export default defineLooseComponent({
  name: "Project",
  components: {
    ProjectLayout: ProjectLayoutComponent,
    Mtextarea: TextareaWithCountComponent
  },
  data: function(this: any) {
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
    formatDate: function(this: any, itemValue?: any) {
      return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  computed: {
    SystemDynamicUrl: function(this: any) {
      return this.$store.state.setting.SystemDynamicUrl;
    }
  },
  created: function(this: any) {
    this.GetProjectList();
  },
  methods: {
    getI18nUserName: function(this: any, currentValue?: any) {
      var itemRecord: Record<string, any> = {
        "超级管理员": "project.SuperAdmin",
        "超級管理員": "project.SuperAdmin",
        "Super Administrator": "project.SuperAdmin",
        "Super Admin": "project.SuperAdmin"
      };
      return itemRecord[currentValue] ? this.$t(itemRecord[currentValue]) : currentValue;
    },
    openAddProject: function(this: any) {
      var componentInstance = this;
      this.projectVisible = true;
      this.isEditStatus = 0;
      this.editProjectUUid = "";
      this.textAreValue = "";
      this.$nextTick(function(this: any) {
        componentInstance.AddModelForm.resetFields();
      });
    },
    selectImportProject: function(this: any) {
      this.$refs.projectImportInput && (this.$refs.projectImportInput.value = "", this.$refs.projectImportInput.click());
    },
    ImportProject: function(this: any, event?: any) {
      var componentInstanceSecondary = this,
        selectedValue = event.target.files && event.target.files[0];
      if (selectedValue) {
        if (/\.proj$/i.test(selectedValue.name)) {
          var formData = new FormData();
          formData.append("file", selectedValue);
          this.importingProject = true;
          projectApi.importProject(formData).then(function(this: any, response?: any) {
            response.data && response.data.code === 0 ? (componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("project.ImportProject") + " success", 3), componentInstanceSecondary.GetProjectList()) : response.data && response.data.code === 4001 ? componentInstanceSecondary.$message.warning("项目已存在，请不要重复导入", 3) : componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("project.ImportProject") + " failed", 3);
          }).catch(function(this: any) {
            componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("project.ImportProject") + " failed", 3);
          }).finally(function(this: any) {
            componentInstanceSecondary.importingProject = false;
          });
        } else this.$message.error(this.$t("project.ImportProject") + " failed");
      }
    },
    GoProject: function(this: any, fieldValue?: any) {
      request.setAuthToken({
        token: fieldValue
      }, request.authModes.AUTH1);
      this.$router.push("/dashboard");
    },
    editProject: function(this: any, entryValue?: any, recordItem?: any) {
      this.projectVisible = true;
      this.isEditStatus = 1;
      var componentInstanceTertiary = this;
      this.editProjectUUid = recordItem.uuid;
      this.$nextTick(function(this: any) {
        componentInstanceTertiary.textAreValue = recordItem.description;
        componentInstanceTertiary.AddModelForm.setFieldsValue({
          ProjectName: recordItem.name,
          ProjectIndustry: recordItem.industry,
          description: recordItem.description
        });
      });
    },
    openExportProject: function(this: any, dataValue?: any, optionValue?: any) {
      this.exportProjectItem = optionValue;
      this.exportOptions = {
        password: "",
        includeHistory: true,
        includeAlarms: true,
        includeJournals: true
      };
      this.exportVisible = true;
    },
    closeExportProject: function(this: any) {
      this.exportVisible = false;
      this.exportProjectItem = null;
    },
    ExportProject: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var exportProjectItemValue = this.exportProjectItem;
      if (exportProjectItemValue) {
        if (this.exportOptions.password) {
          var componentInstanceQuaternary = this,
            uuidRecord: Record<string, any> = {
              uuid: exportProjectItemValue.uuid,
              password: computedValue.a(this.exportOptions.password),
              includeHistory: this.exportOptions.includeHistory,
              includeAlarms: this.exportOptions.includeAlarms,
              includeJournals: this.exportOptions.includeJournals
            };
          this.exportingProject = true;
          componentInstanceQuaternary.$message.loading({
            content: "Loading...",
            key: textValue,
            duration: 0
          });
          projectApi.exportProject(uuidRecord).then(function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
            var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any, responseSecondary?: any) {
              var localValue: any, currentValueSecondary: any, currentValueTertiary: any, currentValueQuaternary: any, currentValueQuinary: any;
              return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
                for (;;) switch (prevValue.prev = prevValue.next) {
                  case 0:
                    if (!(responseSecondary.data && responseSecondary.data.type && responseSecondary.data.type.indexOf("application/json") > -1)) {
                      prevValue.next = 8;
                      break;
                    }
                    return prevValue.next = 3, responseSecondary.data.text();
                  case 3:
                    localValue = prevValue.sent;
                    currentValueSecondary = {};
                    try {
                      currentValueSecondary = JSON.parse(localValue);
                    } catch (currentValueSenary: any) {
                      currentValueSecondary = {};
                    }
                    return -10 === currentValueSecondary.code ? componentInstanceQuaternary.$message.error({
                      content: componentInstanceQuaternary.$t("project.ExportPasswordError"),
                      key: textValue,
                      duration: 3
                    }) : componentInstanceQuaternary.$message.error({
                      content: componentInstanceQuaternary.$t("project.ExportProject") + " failed",
                      key: textValue,
                      duration: 3
                    }), prevValue.abrupt("return");
                  case 8:
                    if ((currentValueTertiary = new Blob([responseSecondary.data], {
                      type: "application/octet-stream"
                    })).size !== 0) {
                      prevValue.next = 12;
                      break;
                    }
                    return componentInstanceQuaternary.$message.error({
                      content: componentInstanceQuaternary.$t("project.ExportProject") + " failed",
                      key: textValue,
                      duration: 3
                    }), prevValue.abrupt("return");
                  case 12:
                    currentValueQuaternary = window.URL.createObjectURL(currentValueTertiary);
                    (currentValueQuinary = document.createElement("a")).href = currentValueQuaternary;
                    currentValueQuinary.download = "".concat(exportProjectItemValue.name || "project", ".proj");
                    document.body.appendChild(currentValueQuinary);
                    currentValueQuinary.click();
                    document.body.removeChild(currentValueQuinary);
                    window.URL.revokeObjectURL(currentValueQuaternary);
                    componentInstanceQuaternary.exportVisible = false;
                    componentInstanceQuaternary.$message.success({
                      content: componentInstanceQuaternary.$t("project.ExportProject") + " success",
                      key: textValue,
                      duration: 3
                    });
                  case 22:
                  case "end":
                    return prevValue.stop();
                }
              }, resolveValue);
            }));
            return function(this: any, inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
              return resolvedValue.apply(this, arguments as any);
            };
          }()).catch(function(this: any) {
            componentInstanceQuaternary.$message.error({
              content: componentInstanceQuaternary.$t("project.ExportProject") + " failed",
              key: textValue,
              duration: 3
            });
          }).finally(function(this: any) {
            componentInstanceQuaternary.exportingProject = false;
          });
        } else this.$message.warning(this.$t("project.ExportPasswordRequired"), 3);
      }
    },
    delProject: function(this: any, resultValue?: any, recordData?: any) {
      var componentInstanceQuinary = this;
      this.$confirm({
        title: recordData.name,
        content: componentInstanceQuinary.$t("project.DelProjectTips"),
        okText: componentInstanceQuinary.$t("displayModel.ConfirmOk"),
        onOk: function(this: any) {
          componentInstanceQuinary.$message.loading({
            content: "Loading...",
            loadingKey: textValue,
            duration: 0
          });
          var uuidRecordSecondary: Record<string, any> = {
            uuid: recordData.uuid
          };
          projectApi.deleteProject(uuidRecordSecondary).then(function(this: any, responseTertiary?: any) {
            responseTertiary.data.code == 200 ? (componentInstanceQuinary.GetProjectList(), componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("project.ProjectDelSuccess"), 3), setTimeout(function(this: any) {
              componentInstanceQuinary.$message.destroy();
            }, 300)) : (componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("project.ProjectDelFailed"), 3), setTimeout(function(this: any) {
              componentInstanceQuinary.$message.destroy();
            }, 300));
          });
        },
        cancelText: componentInstanceQuinary.$t("displayModel.ConfirmCancel"),
        onCancel: function(this: any) {}
      });
    },
    doAddProject: function(this: any, cellValue?: any) {
      this.isEditStatus == 0 ? this.addProjectModel(cellValue) : this.editProjectModel(cellValue);
    },
    editProjectModel: function(this: any, eventInfo?: any) {
      var componentInstanceSenary = this,
        componentInstanceSeptenary = this;
      eventInfo.preventDefault();
      this.AddModelForm.validateFields(function(this: any, rowValue?: any) {
        if (!rowValue) {
          componentInstanceSeptenary.OptLoading = true;
          var uuidRecordTertiary: Record<string, any> = {
            uuid: componentInstanceSeptenary.editProjectUUid,
            data: {
              name: componentInstanceSenary.AddModelForm.getFieldValue("ProjectName"),
              industry: parseInt(componentInstanceSenary.AddModelForm.getFieldValue("ProjectIndustry")),
              description: componentInstanceSenary.AddModelForm.getFieldValue("description")
            }
          };
          projectApi.editProject(uuidRecordTertiary).then(function(this: any, responseQuaternary?: any) {
            componentInstanceSeptenary.OptLoading = false;
            responseQuaternary.data.code == 200 ? (componentInstanceSeptenary.GetProjectList(), componentInstanceSeptenary.projectVisible = false, componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("project.ProjectEditSuccess"), 3)) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("project.ProjectEditFailed"), 3);
          });
        }
      });
    },
    addProjectModel: function(this: any, eventPayload?: any) {
      var componentInstanceOctonary = this,
        componentInstanceNonary = this;
      eventPayload.preventDefault();
      this.AddModelForm.validateFields(function(this: any, payloadValue?: any) {
        if (!payloadValue) {
          componentInstanceNonary.OptLoading = true;
          var entityRecord: Record<string, any> = {
            name: componentInstanceOctonary.AddModelForm.getFieldValue("ProjectName"),
            industry: parseInt(componentInstanceOctonary.AddModelForm.getFieldValue("ProjectIndustry")),
            description: componentInstanceOctonary.AddModelForm.getFieldValue("description")
          };
          projectApi.addProject(entityRecord).then(function(this: any, responseQuinary?: any) {
            componentInstanceNonary.OptLoading = false;
            responseQuinary.data.code == 4002 ? (componentInstanceNonary.GetProjectList(), componentInstanceNonary.projectVisible = false, componentInstanceNonary.$message.success(componentInstanceNonary.$t("project.ProjectAddSuccess"), 3)) : componentInstanceNonary.$message.error(componentInstanceNonary.$t("project.ProjectAddFailed"), 3);
          });
        }
      });
    },
    GetProjectList: function(this: any) {
      var componentInstanceDenary = this;
      componentInstanceDenary.loading = true;
      this.projects = [];
      projectApi.getProjectList().then(function(this: any, responseSenary?: any) {
        componentInstanceDenary.loading = false;
        responseSenary.data.code == 0 && (null == responseSenary.data.list ? componentInstanceDenary.projects = [] : componentInstanceDenary.projects = responseSenary.data.list);
      }).finally(function(this: any) {
        componentInstanceDenary.loading = false;
      });
    }
  }
});
</script>
<style src="@/styles/views/system/Project.css"></style>
