<template>
<project-layout>
  <a-row>
    <a-col xl="24" lg="24" md="24" sm="24" xs="24" style="padding: 0px">
      <a-card :loading="loading" :bordered="false" :title="$t(&quot;project.MyProject&quot;)" class="project-list" style="padding: 0px; min-height: 400px">
        <a slot="extra">
          <a-button type="primary" style="width: 132px; height: 30px; font-size: 15px; font-weight: 500" @click="openAddProject">
            {{ " "+$t("project.AddProject")+" " }}</a-button>
            <a-button type="primary" :loading="importingProject" style="width: 132px; height: 30px; font-size: 15px; margin-left: 20px; font-weight: 500" @click="selectImportProject">
              {{ " "+$t("project.ImportProject")+" " }}</a-button>
              <input type="file" accept=".proj" ref="&quot;projectImportInput&quot;" style="display: none" @change="ImportProject"/>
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
            <a-card :bordered="true" :title="$t(&quot;project.ProjectHelp&quot;)" style="margin-top: 20px">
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
                            <a-modal lg="" :title="isEditStatus?$t(&quot;project.EditProject&quot;):$t(&quot;project.AddProject&quot;)" v-model="projectVisible">
                              <template>
                                <a-button type="primary" @click="doAddProject">
                                  {{ " "+$t("displayModel.ModelSure")+" " }}</a-button>
                                  <a-button @click="(event153) => { projectVisible=false; }">
                                    {{ " "+$t("displayModel.ModelCancel")+" " }}</a-button>
                                  </template>
                                  <a-form :form="AddModelForm" :label-col="{span:5}" :wrapper-col="{span:16}">
                                    <a-form-item :label="$t(&quot;project.ProjectName&quot;)">
                                      <a-input v-decorator="[&quot;ProjectName&quot;,{rules:[{required:true,message:$t(&quot;project.ProjectName&quot;)}]}]">
                                      </a-input>
                                    </a-form-item>
                                    <a-form-item :label="$t(&quot;project.ProjectIndustry&quot;)">
                                      <a-select :getPopupContainer="function(event155){return event155.parentNode||document.body;}" :allowClear="true" :dropdownStyle="{maxHeight:&quot;500px&quot;,overflow:&quot;auto&quot;}" :dropdownMenuStyle="{height:&quot;100%&quot;,maxHeight:&quot;500px&quot;,overflow:&quot;auto&quot;}" v-decorator="[&quot;ProjectIndustry&quot;,{rules:[{required:true,message:$t(&quot;project.ProjectIndustry&quot;)}]}]" style="width: 100%; height: 100%">
                                      </a-select>
                                    </a-form-item>
                                    <a-form-item :label="$t(&quot;project.ProjectDescription&quot;)">
                                      <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="[&quot;description&quot;,{rules:[{required:true,message:$t(&quot;project.ProjectDescription&quot;)}]}]">
                                      </Mtextarea>
                                    </a-form-item>
                                  </a-form>
                                </a-modal>
                                <a-modal :title="$t(&quot;project.ExportProjectTitle&quot;)" :confirmLoading="exportingProject" v-model="exportVisible" @ok="ExportProject" @cancel="closeExportProject">
                                  <div class="export-password-row">
                                    <span class="export-password-label">
                                      {{ $t("project.ExportPassword") }}</span>
                                      <a-input-password :placeholder="$t(&quot;project.ExportPasswordPlaceholder&quot;)" v-model="exportOptions.password" class="export-password-input">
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

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_4 from "@/utils/runtime/c7eb.js";
import * as module_5 from "@/utils/runtime/1da1.js";
import * as module_6 from "@/constants/modules/comp_daf8.js";
import * as module_7 from "@/api/services/b775.js";
import * as module_8 from "@/constants/modules/comp_028b.js";
import * as module_9 from "@/utils/modules/cf45.js";
import * as module_10 from "@/constants/modules/8237.js";
import * as module_12 from "@/utils/modules/a06e.js";
import * as module_16 from "@/utils/modules/2877.js";
import * as __inline_daf8 from "@/constants/modules/daf8.js";
import * as __inline_028b from "@/constants/modules/028b.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_695d from "@/constants/modules/695d.js";
const local11 = __interopDefault(module_10);
var local13 = "updatable";
export default {
  name: "Project",
  components: {
    ProjectLayout: module_8.a,
    Mtextarea: module_6.a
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
    formatDate: function (param35) {
      return module_9.a(param35, "yyyy-MM-dd hh:mm:ss");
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
    getI18nUserName: function (param37) {
      var record38 = {
        "超级管理员": "project.SuperAdmin",
        "超級管理員": "project.SuperAdmin",
        "Super Administrator": "project.SuperAdmin",
        "Super Admin": "project.SuperAdmin"
      };
      return record38[param37] ? this.$t(record38[param37]) : param37;
    },
    openAddProject: function () {
      var vm41 = this;
      this.projectVisible = true;
      this.isEditStatus = 0;
      this.editProjectUUid = "";
      this.textAreValue = "";
      this.$nextTick(function () {
        vm41.AddModelForm.resetFields();
      });
    },
    selectImportProject: function () {
      this.$refs.projectImportInput && (this.$refs.projectImportInput.value = "", this.$refs.projectImportInput.click());
    },
    ImportProject: function (param43) {
      var vm44 = this,
        local45 = param43.target.files && param43.target.files[0];
      if (local45) {
        if (/\.proj$/i.test(local45.name)) {
          var instance46 = new FormData();
          instance46.append("file", local45);
          this.importingProject = true;
          module_12.b(instance46).then(function (param51) {
            param51.data && param51.data.code === 0 ? (vm44.$message.success(vm44.$t("project.ImportProject") + " success", 3), vm44.GetProjectList()) : param51.data && param51.data.code === 4001 ? vm44.$message.warning("项目已存在，请不要重复导入", 3) : vm44.$message.error(vm44.$t("project.ImportProject") + " failed", 3);
          }).catch(function () {
            vm44.$message.error(vm44.$t("project.ImportProject") + " failed", 3);
          }).finally(function () {
            vm44.importingProject = false;
          });
        } else this.$message.error(this.$t("project.ImportProject") + " failed");
      }
    },
    GoProject: function (param53) {
      module_7.h({
        token: param53
      }, module_7.a.AUTH1);
      this.$router.push("/dashboard");
    },
    editProject: function (param55, param56) {
      this.projectVisible = true;
      this.isEditStatus = 1;
      var vm57 = this;
      this.editProjectUUid = param56.uuid;
      this.$nextTick(function () {
        vm57.textAreValue = param56.description;
        vm57.AddModelForm.setFieldsValue({
          ProjectName: param56.name,
          ProjectIndustry: param56.industry,
          description: param56.description
        });
      });
    },
    openExportProject: function (param61, param62) {
      this.exportProjectItem = param62;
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
      var local65 = this.exportProjectItem;
      if (local65) {
        if (this.exportOptions.password) {
          var vm66 = this,
            record67 = {
              uuid: local65.uuid,
              password: local11()(this.exportOptions.password),
              includeHistory: this.exportOptions.includeHistory,
              includeAlarms: this.exportOptions.includeAlarms,
              includeJournals: this.exportOptions.includeJournals
            };
          this.exportingProject = true;
          vm66.$message.loading({
            content: "Loading...",
            key: local13,
            duration: 0
          });
          module_12.a(record67).then(function () {
            var local71 = module_5.a(module_4.a().mark(function fn74(param73) {
              var local75, local76, local77, local78, local79;
              return module_4.a().wrap(function (param87) {
                for (;;) switch (param87.prev = param87.next) {
                  case 0:
                    if (!(param73.data && param73.data.type && param73.data.type.indexOf("application/json") > -1)) {
                      param87.next = 8;
                      break;
                    }
                    return param87.next = 3, param73.data.text();
                  case 3:
                    local75 = param87.sent;
                    local76 = {};
                    try {
                      local76 = JSON.parse(local75);
                    } catch (local89) {
                      local76 = {};
                    }
                    return -10 === local76.code ? vm66.$message.error({
                      content: vm66.$t("project.ExportPasswordError"),
                      key: local13,
                      duration: 3
                    }) : vm66.$message.error({
                      content: vm66.$t("project.ExportProject") + " failed",
                      key: local13,
                      duration: 3
                    }), param87.abrupt("return");
                  case 8:
                    if ((local77 = new Blob([param73.data], {
                      type: "application/octet-stream"
                    })).size !== 0) {
                      param87.next = 12;
                      break;
                    }
                    return vm66.$message.error({
                      content: vm66.$t("project.ExportProject") + " failed",
                      key: local13,
                      duration: 3
                    }), param87.abrupt("return");
                  case 12:
                    local78 = window.URL.createObjectURL(local77);
                    (local79 = document.createElement("a")).href = local78;
                    local79.download = "".concat(local65.name || "project", ".proj");
                    document.body.appendChild(local79);
                    local79.click();
                    document.body.removeChild(local79);
                    window.URL.revokeObjectURL(local78);
                    vm66.exportVisible = false;
                    vm66.$message.success({
                      content: vm66.$t("project.ExportProject") + " success",
                      key: local13,
                      duration: 3
                    });
                  case 22:
                  case "end":
                    return param87.stop();
                }
              }, fn74);
            }));
            return function (param91) {
              return local71.apply(this, arguments);
            };
          }()).catch(function () {
            vm66.$message.error({
              content: vm66.$t("project.ExportProject") + " failed",
              key: local13,
              duration: 3
            });
          }).finally(function () {
            vm66.exportingProject = false;
          });
        } else this.$message.warning(this.$t("project.ExportPasswordRequired"), 3);
      }
    },
    delProject: function (param93, param94) {
      var vm95 = this;
      this.$confirm({
        title: param94.name,
        content: vm95.$t("project.DelProjectTips"),
        okText: vm95.$t("displayModel.ConfirmOk"),
        onOk: function () {
          vm95.$message.loading({
            content: "Loading...",
            loadingKey: local13,
            duration: 0
          });
          var record99 = {
            uuid: param94.uuid
          };
          module_12.d(record99).then(function (param101) {
            param101.data.code == 200 ? (vm95.GetProjectList(), vm95.$message.success(vm95.$t("project.ProjectDelSuccess"), 3), setTimeout(function () {
              vm95.$message.destroy();
            }, 300)) : (vm95.$message.error(vm95.$t("project.ProjectDelFailed"), 3), setTimeout(function () {
              vm95.$message.destroy();
            }, 300));
          });
        },
        cancelText: vm95.$t("displayModel.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    doAddProject: function (param103) {
      this.isEditStatus == 0 ? this.addProjectModel(param103) : this.editProjectModel(param103);
    },
    editProjectModel: function (param105) {
      var vm106 = this,
        vm107 = this;
      param105.preventDefault();
      this.AddModelForm.validateFields(function (param111) {
        if (!param111) {
          vm107.OptLoading = true;
          var record112 = {
            uuid: vm107.editProjectUUid,
            data: {
              name: vm106.AddModelForm.getFieldValue("ProjectName"),
              industry: parseInt(vm106.AddModelForm.getFieldValue("ProjectIndustry")),
              description: vm106.AddModelForm.getFieldValue("description")
            }
          };
          module_12.e(record112).then(function (param115) {
            vm107.OptLoading = false;
            param115.data.code == 200 ? (vm107.GetProjectList(), vm107.projectVisible = false, vm107.$message.success(vm107.$t("project.ProjectEditSuccess"), 3)) : vm107.$message.error(vm107.$t("project.ProjectEditFailed"), 3);
          });
        }
      });
    },
    addProjectModel: function (param117) {
      var vm118 = this,
        vm119 = this;
      param117.preventDefault();
      this.AddModelForm.validateFields(function (param123) {
        if (!param123) {
          vm119.OptLoading = true;
          var record124 = {
            name: vm118.AddModelForm.getFieldValue("ProjectName"),
            industry: parseInt(vm118.AddModelForm.getFieldValue("ProjectIndustry")),
            description: vm118.AddModelForm.getFieldValue("description")
          };
          module_12.c(record124).then(function (param127) {
            vm119.OptLoading = false;
            param127.data.code == 4002 ? (vm119.GetProjectList(), vm119.projectVisible = false, vm119.$message.success(vm119.$t("project.ProjectAddSuccess"), 3)) : vm119.$message.error(vm119.$t("project.ProjectAddFailed"), 3);
          });
        }
      });
    },
    GetProjectList: function () {
      var vm129 = this;
      vm129.loading = true;
      this.projects = [];
      module_12.f().then(function (param131) {
        vm129.loading = false;
        param131.data.code == 0 && (null == param131.data.list ? vm129.projects = [] : vm129.projects = param131.data.list);
      }).finally(function (param133) {
        vm129.loading = false;
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-e30b6dbe.css"></style>
