<template>
<a-card>
  <a-button type="primary" @click="(event95) => { addVisible=true,textAreValue=&quot;&quot;,SelectDevice=[],SelectAlarmData=7,SelectPeriod=3; }">
    {{ " "+$t("configComponent.video.AddVideo")+" " }}</a-button>
    <a-divider type="vertical">
    </a-divider>
    <a-button :disabled="messageShowLoad" type="default" @click="(event97) => (GetReportTempletes())">
      {{ " "+$t("configComponent.video.VideoRefresh")+" " }}</a-button>
      <div style="margin-top: 5px">
        <a-table rowKey="Name" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event111, event112) in columns">
            <template>
              <span :key="event112">
                {{ $t(event111.slotName) }}</span>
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
                    <a-button type="link" :disabled="IsExport" style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" @click="(event105) => (goToEdit(slotIndex))">
                      <a-icon type="edit">
                      </a-icon>
                      <span style="margin-left: 2px">
                        {{ $t("monitor.nodeEdit") }}</span>
                      </a-button>
                      |
                      <a-button type="link" :disabled="IsExport" style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" @click="(event107) => (HandExport(slotIndex))">
                        <a-icon type="export">
                        </a-icon>
                        <span style="margin-left: 2px">
                          {{ $t("diyReportTemplete.HandExport") }}</span>
                        </a-button>
                        |
                        <router-link :disabled="IsExport" :to="&quot;/Reporting/ReportTempleteContent/&quot;.concat(slotIndex.Uuid)" style="color: darkorange">
                          <a-icon type="file-excel">
                          </a-icon>
                          {{ $t("diyReportTemplete.TempleteContent") }}</router-link>
                          |
                          <a-popconfirm :disabled="IsExport" :title="$t(&quot;configComponent.video.DelVideoConfirm&quot;)" :ok-text="$t(&quot;component.systemImageModel.delImageYes&quot;)" :cancel-text="$t(&quot;component.systemImageModel.delImageNo&quot;)" @confirm="(event109) => (DelTemplateAction(slotIndex.Uuid))">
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
                    <a-modal :title="$t(&quot;configComponent.video.AddVideo&quot;)" v-model="addVisible" @ok="AddTemplateAction">
                      <a-form :form="AddForm" :label-col="{span:4}" :wrapper-col="{span:19}">
                        <a-form-item :label="$t(&quot;diyReportTemplete.Name&quot;)">
                          <a-input v-decorator="[&quot;Name&quot;,{rules:[{required:true}]}]">
                          </a-input>
                        </a-form-item>
                        <a-form-item :label="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)">
                          <a-tree-select show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:&quot;400px&quot;,overflow:&quot;auto&quot;}" :tree-data="deviceTreeData" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;}" :placeholder="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)" tree-default-expand-all="" v-model="SelectDevice" style="width: 100%">
                          </a-tree-select>
                        </a-form-item>
                        <a-form-item :label="$t(&quot;diyReport.TimeGe&quot;)">
                          <a-select v-model="SelectAlarmData" style="width: 100%">
                          </a-select>
                        </a-form-item>
                        <a-form-item :label="$t(&quot;diyReportTemplete.Period&quot;)">
                          <a-select v-model="SelectPeriod" style="width: 100%">
                          </a-select>
                        </a-form-item>
                        <a-form-item :label="$t(&quot;diyReportTemplete.Describe&quot;)">
                          <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="[&quot;Describe&quot;,{rules:[{required:true,message:$t(&quot;diyReportTemplete.Describe&quot;)}]}]">
                          </Mtextarea>
                        </a-form-item>
                      </a-form>
                    </a-modal>
                    <a-modal :title="$t(&quot;configComponent.video.AddVideo&quot;)" v-model="editVisible" @ok="EditTempleteAction">
                      <a-form :form="EditForm" :label-col="{span:4}" :wrapper-col="{span:19}">
                        <a-form-item :label="$t(&quot;diyReportTemplete.Name&quot;)">
                          <a-input v-decorator="[&quot;Name&quot;,{rules:[{required:true}]}]">
                          </a-input>
                        </a-form-item>
                        <a-form-item :label="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)">
                          <a-tree-select show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:&quot;400px&quot;,overflow:&quot;auto&quot;}" :tree-data="deviceTreeData" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;}" :placeholder="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)" tree-default-expand-all="" v-model="SelectDevice" style="width: 100%">
                          </a-tree-select>
                        </a-form-item>
                        <a-form-item :label="$t(&quot;diyReport.TimeGe&quot;)">
                          <a-select v-model="SelectAlarmData" style="width: 100%">
                          </a-select>
                        </a-form-item>
                        <a-form-item :label="$t(&quot;diyReportTemplete.Period&quot;)">
                          <a-select v-model="SelectPeriod" style="width: 100%">
                          </a-select>
                        </a-form-item>
                        <a-form-item :label="$t(&quot;diyReportTemplete.Describe&quot;)">
                          <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="[&quot;Describe&quot;,{rules:[{required:true,message:$t(&quot;diyReportTemplete.Describe&quot;)}]}]">
                          </Mtextarea>
                        </a-form-item>
                      </a-form>
                    </a-modal>
                  </a-card>
</template>

<script>import * as module_16 from "@/utils/modules/cf45.js";
import * as module_17 from "@/constants/modules/comp_daf8.js";
import * as module_18 from "@/api/services/f64d.js";
import * as module_19 from "@/constants/modules/600d.js";
import * as module_21 from "@/utils/modules/2877.js";
import * as __inline_daf8 from "@/constants/modules/daf8.js";
import * as __inline_f64d from "@/api/services/f64d.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_e524 from "@/constants/modules/e524.js";
export default {
  name: "diyDataHistoryTemplete",
  components: {
    Mtextarea: module_17.a
  },
  data: function () {
    return {
      messageShowLoad: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      textAreValue: "",
      editVisible: false,
      addVisible: false,
      SelectAlarmData: 7,
      SelectPeriod: 3,
      IsExport: false,
      TimeGeList: [{
        value: 1,
        name: "diyReport.TimeGeOneMin"
      }, {
        value: 2,
        name: "diyReport.TimeGeFiveMin"
      }, {
        value: 3,
        name: "diyReport.TimeGeTenMin"
      }, {
        value: 4,
        name: "diyReport.TimeGeTenFiveMin"
      }, {
        value: 5,
        name: "diyReport.TimeGeTenThreeMin"
      }, {
        value: 6,
        name: "diyReport.TimeGeTenOneHour"
      }, {
        value: 7,
        name: "diyReport.TimeGeTenOneDay"
      }],
      Period: [{
        value: 1,
        name: "diyReportTemplete.PeriodList.oneDay"
      }, {
        value: 2,
        name: "diyReportTemplete.PeriodList.threeDay"
      }, {
        value: 3,
        name: "diyReportTemplete.PeriodList.sevenDay"
      }, {
        value: 4,
        name: "diyReportTemplete.PeriodList.fivethDay"
      }, {
        value: 5,
        name: "diyReportTemplete.PeriodList.onemonth"
      }],
      AddForm: this.$form.createForm(this),
      EditForm: this.$form.createForm(this),
      columns: [{
        slotName: "diyReportTemplete.Name",
        width: "15%",
        scopedSlots: {
          customRender: "Name",
          title: "diyReportTemplete.Name"
        },
        dataIndex: "Name"
      }, {
        width: "20%",
        slotName: "diyReportTemplete.Describe",
        scopedSlots: {
          customRender: "Describe",
          title: "diyReportTemplete.Describe"
        },
        dataIndex: "Describe"
      }, {
        slotName: "configComponent.video.TableVideoOpt",
        width: "20%",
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
    DelTemplateAction: "delete"
  },
  mounted: function () {
    this.getMonitorTree();
    this.GetReportTempletes();
  },
  activated: function () {},
  filters: {
    formatDate: function (param33) {
      return module_16.a(param33, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {},
  watch: {},
  methods: {
    getMonitorTree: function () {
      var vm35 = this;
      this.deviceTreeData = [];
      module_19.j().then(function (param37) {
        param37.data.code == 0 && (vm35.deviceTreeData = param37.data.list);
      });
    },
    HandExport: function (param39) {
      var vm40 = this,
        record41 = {
          uuid: param39.Uuid
        };
      vm40.$message.loading({
        content: vm40.$t("diyReportTemplete.ExportLoading"),
        duration: 0
      });
      vm40.IsExport = true;
      module_18.e(record41).then(function (param45) {
        if (param45.data.code == 0) {
          vm40.$message.destroy();
          var local46 = document.createElement("a");
          local46.href = param45.data.path;
          local46.setAttribute("download", param39.Name + ".zip");
          local46.style.display = "none";
          document.body.appendChild(local46);
          setTimeout(function () {
            local46.click();
            document.body.removeChild(local46);
          }, 66);
        } else {
          vm40.IsExport = false;
          vm40.$message.destroy();
          vm40.$message.error(vm40.$t("diyReportTemplete.HandExportFailed"));
        }
      }).finally(function (param49) {
        vm40.IsExport = false;
      });
    },
    AddTemplateAction: function () {
      var vm51 = this,
        vm52 = this;
      this.AddForm.validateFields(function (param55) {
        if (!param55) {
          var record56 = {
            Name: vm51.AddForm.getFieldValue("Name"),
            DeviceUuids: JSON.stringify(vm51.SelectDevice),
            TimeGe: vm51.SelectAlarmData,
            Period: vm51.SelectPeriod,
            Describe: vm51.textAreValue
          };
          module_18.a(record56).then(function (param59) {
            param59.data.code == 0 ? (vm52.GetReportTempletes(), vm52.addVisible = false) : vm52.$message.success(vm52.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    EditTempleteAction: function () {
      var vm61 = this,
        vm62 = this;
      this.EditForm.validateFields(function (param65) {
        if (!param65) {
          var record66 = {
            uuid: vm62.editUuid,
            data: {
              Name: vm61.EditForm.getFieldValue("Name"),
              DeviceUuids: JSON.stringify(vm61.SelectDevice),
              TimeGe: vm61.SelectAlarmData,
              Period: vm61.SelectPeriod,
              Describe: vm61.textAreValue
            }
          };
          module_18.c(record66).then(function (param69) {
            param69.data.code == 0 ? (vm62.GetReportTempletes(), vm62.$message.success(vm62.$t("alarm.trigger.EditSuccess")), vm62.editVisible = false) : vm62.$message.success(vm62.$t("VideoManager.EditFailed"));
          });
        }
      });
    },
    goToEdit: function (param71) {
      this.editUuid = param71.Uuid;
      this.textAreValue = param71.Describe;
      param71.TimeGe == 0 ? this.SelectAlarmData = 7 : this.SelectAlarmData = param71.TimeGe;
      param71.Period == 0 ? this.SelectPeriod = 3 : this.SelectPeriod = param71.Period;
      try {
        this.SelectDevice = JSON.parse(param71.DeviceUuids);
      } catch (local75) {
        this.SelectDevice = [];
      }
      var vm72 = this;
      this.editVisible = true;
      this.$message.loading(this.$t("monitor.loading"), 0.5);
      setTimeout(function () {
        vm72.EditForm.setFieldsValue({
          Name: param71.Name,
          Describe: param71.Describe
        });
      }, 200);
    },
    DelTemplateAction: function (param77) {
      var vm78 = this,
        record79 = {
          Uuid: param77
        };
      module_18.b(record79).then(function (param83) {
        param83.data.code == 0 ? (vm78.GetReportTempletes(), vm78.$message.success(vm78.$t("component.systemImageModel.delImageSuccess")), vm78.addVisible = false) : vm78.$message.error(vm78.$t("component.systemImageModel.delImageFailed"));
      });
    },
    GetReportTempletes: function () {
      var vm85 = this;
      vm85.loading = true;
      this.dataSource = [];
      module_18.d().then(function (param87) {
        vm85.loading = false;
        param87.data.code == 0 && (null == param87.data.list ? vm85.dataSource = [] : vm85.dataSource = param87.data.list);
      }).finally(function (param89) {
        vm85.loading = false;
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-a981a9d4.css"></style>
<style src="@/styles/chunks/chunk-21c45e5a.css"></style>
