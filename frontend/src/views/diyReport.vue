<template>
<a-card>
  <a-button type="primary" @click="(clickEvent) => { addVisible=true,textAreValue='',SelectDevice=[],SelectAlarmData=7,SelectPeriod=3; }">
    {{ " "+$t("configComponent.video.AddVideo")+" " }}</a-button>
    <a-divider type="vertical">
    </a-divider>
    <a-button :disabled="messageShowLoad" type="default" @click="(clickEvent2) => (GetReportTempletes())">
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
                      |
                      <a-button type="link" :disabled="IsExport" style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" @click="(clickEvent4) => (HandExport(slotData))">
                        <a-icon type="export">
                        </a-icon>
                        <span style="margin-left: 2px">
                          {{ $t("diyReportTemplete.HandExport") }}</span>
                        </a-button>
                        |
                        <router-link :disabled="IsExport" :to="'/Reporting/ReportTempleteContent/'.concat(slotData.Uuid)" style="color: darkorange">
                          <a-icon type="file-excel">
                          </a-icon>
                          {{ $t("diyReportTemplete.TempleteContent") }}</router-link>
                          |
                          <a-popconfirm :disabled="IsExport" :title="$t('configComponent.video.DelVideoConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="(confirmEvent) => (DelTemplateAction(slotData.Uuid))">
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
                    <a-modal :title="$t('configComponent.video.AddVideo')" v-model="addVisible" @ok="AddTemplateAction">
                      <a-form :form="AddForm" :label-col="{span:4}" :wrapper-col="{span:19}">
                        <a-form-item :label="$t('diyReportTemplete.Name')">
                          <a-input v-decorator="['Name',{rules:[{required:true}]}]">
                          </a-input>
                        </a-form-item>
                        <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')">
                          <a-tree-select show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice" style="width: 100%">
                          </a-tree-select>
                        </a-form-item>
                        <a-form-item :label="$t('diyReport.TimeGe')">
                          <a-select v-model="SelectAlarmData" style="width: 100%">
                          </a-select>
                        </a-form-item>
                        <a-form-item :label="$t('diyReportTemplete.Period')">
                          <a-select v-model="SelectPeriod" style="width: 100%">
                          </a-select>
                        </a-form-item>
                        <a-form-item :label="$t('diyReportTemplete.Describe')">
                          <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="['Describe',{rules:[{required:true,message:$t('diyReportTemplete.Describe')}]}]">
                          </Mtextarea>
                        </a-form-item>
                      </a-form>
                    </a-modal>
                    <a-modal :title="$t('configComponent.video.AddVideo')" v-model="editVisible" @ok="EditTempleteAction">
                      <a-form :form="EditForm" :label-col="{span:4}" :wrapper-col="{span:19}">
                        <a-form-item :label="$t('diyReportTemplete.Name')">
                          <a-input v-decorator="['Name',{rules:[{required:true}]}]">
                          </a-input>
                        </a-form-item>
                        <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')">
                          <a-tree-select show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice" style="width: 100%">
                          </a-tree-select>
                        </a-form-item>
                        <a-form-item :label="$t('diyReport.TimeGe')">
                          <a-select v-model="SelectAlarmData" style="width: 100%">
                          </a-select>
                        </a-form-item>
                        <a-form-item :label="$t('diyReportTemplete.Period')">
                          <a-select v-model="SelectPeriod" style="width: 100%">
                          </a-select>
                        </a-form-item>
                        <a-form-item :label="$t('diyReportTemplete.Describe')">
                          <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="['Describe',{rules:[{required:true,message:$t('diyReportTemplete.Describe')}]}]">
                          </Mtextarea>
                        </a-form-item>
                      </a-form>
                    </a-modal>
                  </a-card>
</template>

<script>import * as dateFormat from "@/utils/modules/dateFormat.js";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as reportTemplateApi from "@/api/services/reportTemplateApi.js";
import * as monitorApi from "@/api/services/monitorApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "diyDataHistoryTemplete",
  components: {
    Mtextarea: TextareaWithCountComponent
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
    formatDate: function (itemValue) {
      return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {},
  watch: {},
  methods: {
    getMonitorTree: function () {
      var componentInstance = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (response) {
        response.data.code == 0 && (componentInstance.deviceTreeData = response.data.list);
      });
    },
    HandExport: function (uuidValue) {
      var componentInstance2 = this,
        uuidRecord = {
          uuid: uuidValue.Uuid
        };
      componentInstance2.$message.loading({
        content: componentInstance2.$t("diyReportTemplete.ExportLoading"),
        duration: 0
      });
      componentInstance2.IsExport = true;
      reportTemplateApi.handExport(uuidRecord).then(function (response2) {
        if (response2.data.code == 0) {
          componentInstance2.$message.destroy();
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
          componentInstance2.IsExport = false;
          componentInstance2.$message.destroy();
          componentInstance2.$message.error(componentInstance2.$t("diyReportTemplete.HandExportFailed"));
        }
      }).finally(function (currentValue) {
        componentInstance2.IsExport = false;
      });
    },
    AddTemplateAction: function () {
      var componentInstance3 = this,
        componentInstance4 = this;
      this.AddForm.validateFields(function (fieldValue) {
        if (!fieldValue) {
          var nameRecord = {
            Name: componentInstance3.AddForm.getFieldValue("Name"),
            DeviceUuids: JSON.stringify(componentInstance3.SelectDevice),
            TimeGe: componentInstance3.SelectAlarmData,
            Period: componentInstance3.SelectPeriod,
            Describe: componentInstance3.textAreValue
          };
          reportTemplateApi.addReportTemplete(nameRecord).then(function (response3) {
            response3.data.code == 0 ? (componentInstance4.GetReportTempletes(), componentInstance4.addVisible = false) : componentInstance4.$message.success(componentInstance4.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    EditTempleteAction: function () {
      var componentInstance5 = this,
        componentInstance6 = this;
      this.EditForm.validateFields(function (entryValue) {
        if (!entryValue) {
          var uuidRecord2 = {
            uuid: componentInstance6.editUuid,
            data: {
              Name: componentInstance5.EditForm.getFieldValue("Name"),
              DeviceUuids: JSON.stringify(componentInstance5.SelectDevice),
              TimeGe: componentInstance5.SelectAlarmData,
              Period: componentInstance5.SelectPeriod,
              Describe: componentInstance5.textAreValue
            }
          };
          reportTemplateApi.editReportTemplete(uuidRecord2).then(function (response4) {
            response4.data.code == 0 ? (componentInstance6.GetReportTempletes(), componentInstance6.$message.success(componentInstance6.$t("alarm.trigger.EditSuccess")), componentInstance6.editVisible = false) : componentInstance6.$message.success(componentInstance6.$t("VideoManager.EditFailed"));
          });
        }
      });
    },
    goToEdit: function (uuidValue2) {
      this.editUuid = uuidValue2.Uuid;
      this.textAreValue = uuidValue2.Describe;
      uuidValue2.TimeGe == 0 ? this.SelectAlarmData = 7 : this.SelectAlarmData = uuidValue2.TimeGe;
      uuidValue2.Period == 0 ? this.SelectPeriod = 3 : this.SelectPeriod = uuidValue2.Period;
      try {
        this.SelectDevice = JSON.parse(uuidValue2.DeviceUuids);
      } catch (localValue) {
        this.SelectDevice = [];
      }
      var componentInstance7 = this;
      this.editVisible = true;
      this.$message.loading(this.$t("monitor.loading"), 0.5);
      setTimeout(function () {
        componentInstance7.EditForm.setFieldsValue({
          Name: uuidValue2.Name,
          Describe: uuidValue2.Describe
        });
      }, 200);
    },
    DelTemplateAction: function (dataValue) {
      var componentInstance8 = this,
        uuidRecord3 = {
          Uuid: dataValue
        };
      reportTemplateApi.delReportTemplete(uuidRecord3).then(function (response5) {
        response5.data.code == 0 ? (componentInstance8.GetReportTempletes(), componentInstance8.$message.success(componentInstance8.$t("component.systemImageModel.delImageSuccess")), componentInstance8.addVisible = false) : componentInstance8.$message.error(componentInstance8.$t("component.systemImageModel.delImageFailed"));
      });
    },
    GetReportTempletes: function () {
      var componentInstance9 = this;
      componentInstance9.loading = true;
      this.dataSource = [];
      reportTemplateApi.getReportTemplete().then(function (response6) {
        componentInstance9.loading = false;
        response6.data.code == 0 && (null == response6.data.list ? componentInstance9.dataSource = [] : componentInstance9.dataSource = response6.data.list);
      }).finally(function (optionValue) {
        componentInstance9.loading = false;
      });
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-20b54bf8.css"></style>
<style src="@legacy-styles/chunks/chunk-21c45e5a.css"></style>
