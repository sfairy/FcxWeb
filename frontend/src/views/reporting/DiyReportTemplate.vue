<template>
<a-card>
  <a-button type="primary" @click="(event) => { addVisible=true,textAreValue='',SelectDevice=[],SelectAlarmData=7,SelectPeriod=3; }">
    {{ $t('configComponent.video.AddVideo') }}</a-button>
    <a-divider type="vertical">
    </a-divider>
    <a-button :disabled="messageShowLoad" type="default" @click="GetReportTempletes()">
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
                      |
                      <a-button style="margin-right: 2px; padding: 0; cursor: pointer; color: #13C2C2" type="link" :disabled="IsExport" @click="HandExport(slotData)">
                        <a-icon type="export">
                        </a-icon>
                        <span style="margin-left: 2px">
                          {{ $t('diyReportTemplete.HandExport') }}</span>
                        </a-button>
                        |
                        <router-link style="color: darkorange" :disabled="IsExport" :to="'/Reporting/ReportTempleteContent/'.concat(slotData.Uuid)">
                          <a-icon type="file-excel">
                          </a-icon>
                          {{ $t('diyReportTemplete.TempleteContent') }}</router-link>
                          |
                          <a-popconfirm :disabled="IsExport" :title="$t('configComponent.video.DelVideoConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="DelTemplateAction(slotData.Uuid)">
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
                    <a-modal :title="$t('configComponent.video.AddVideo')" v-model="addVisible" @ok="AddTemplateAction">
                      <a-form :form="AddForm" :label-col="{span:4}" :wrapper-col="{span:19}">
                        <a-form-item :label="$t('diyReportTemplete.Name')">
                          <a-input v-decorator="['Name',{rules:[{required:true}]}]">
                          </a-input>
                        </a-form-item>
                        <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')">
                          <a-tree-select style="width: 100%" show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice">
                          </a-tree-select>
                        </a-form-item>
                        <a-form-item :label="$t('diyReport.TimeGe')">
                          <a-select style="width: 100%" v-model="SelectAlarmData">
                            <template v-for="(item, index) in TimeGeList">
                              <a-select-option :value="item.value" :key="index">
                                {{ $t(item.name) }}</a-select-option>
                              </template>
                            </a-select>
                          </a-form-item>
                          <a-form-item :label="$t('diyReportTemplete.Period')">
                            <a-select style="width: 100%" v-model="SelectPeriod">
                              <template v-for="(item, index) in Period">
                                <a-select-option :value="item.value" :key="index">
                                  {{ $t(item.name) }}</a-select-option>
                                </template>
                              </a-select>
                            </a-form-item>
                            <a-form-item :label="$t('diyReportTemplete.Describe')">
                              <Mtextarea rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false" v-decorator="['Describe',{rules:[{required:true,message:$t('diyReportTemplete.Describe')}]}]" v-model="textAreValue">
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
                              <a-tree-select style="width: 100%" show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice">
                              </a-tree-select>
                            </a-form-item>
                            <a-form-item :label="$t('diyReport.TimeGe')">
                              <a-select style="width: 100%" v-model="SelectAlarmData">
                                <template v-for="(item, index) in TimeGeList">
                                  <a-select-option :value="item.value" :key="index">
                                    {{ $t(item.name) }}</a-select-option>
                                  </template>
                                </a-select>
                              </a-form-item>
                              <a-form-item :label="$t('diyReportTemplete.Period')">
                                <a-select style="width: 100%" v-model="SelectPeriod">
                                  <template v-for="(item, index) in Period">
                                    <a-select-option :value="item.value" :key="index">
                                      {{ $t(item.name) }}</a-select-option>
                                    </template>
                                  </a-select>
                                </a-form-item>
                                <a-form-item :label="$t('diyReportTemplete.Describe')">
                                  <Mtextarea rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false" v-decorator="['Describe',{rules:[{required:true,message:$t('diyReportTemplete.Describe')}]}]" v-model="textAreValue">
                                  </Mtextarea>
                                </a-form-item>
                              </a-form>
                            </a-modal>
                          </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as dateFormat from "@/utils/modules/DateFormat";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as reportTemplateApi from "@/api/services/ReportTemplateApi";
import * as monitorApi from "@/api/services/MonitorApi";
export default defineLooseComponent({
  name: "diyDataHistoryTemplete",
  components: {
    Mtextarea: TextareaWithCountComponent
  },
  data: function(this: any) {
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
  mounted: function(this: any) {
    this.getMonitorTree();
    this.GetReportTempletes();
  },
  activated: function(this: any) {},
  filters: {
    formatDate: function(this: any, itemValue?: any) {
      return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function(this: any) {},
  watch: {},
  methods: {
    getMonitorTree: function(this: any) {
      var componentInstance = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function(this: any, response?: any) {
        response.data.code == 0 && (componentInstance.deviceTreeData = response.data.list);
      });
    },
    HandExport: function(this: any, uuidValue?: any) {
      var componentInstanceSecondary = this,
        uuidRecord: Record<string, any> = {
          uuid: uuidValue.Uuid
        };
      componentInstanceSecondary.$message.loading({
        content: componentInstanceSecondary.$t("diyReportTemplete.ExportLoading"),
        duration: 0
      });
      componentInstanceSecondary.IsExport = true;
      reportTemplateApi.handExport(uuidRecord).then(function(this: any, responseSecondary?: any) {
        if (responseSecondary.data.code == 0) {
          componentInstanceSecondary.$message.destroy();
          var createElementValue = document.createElement("a");
          createElementValue.href = responseSecondary.data.path;
          createElementValue.setAttribute("download", uuidValue.Name + ".zip");
          createElementValue.style.display = "none";
          document.body.appendChild(createElementValue);
          setTimeout(function(this: any) {
            createElementValue.click();
            document.body.removeChild(createElementValue);
          }, 66);
        } else {
          componentInstanceSecondary.IsExport = false;
          componentInstanceSecondary.$message.destroy();
          componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("diyReportTemplete.HandExportFailed"));
        }
      }).finally(function(this: any) {
        componentInstanceSecondary.IsExport = false;
      });
    },
    AddTemplateAction: function(this: any) {
      var componentInstanceTertiary = this,
        componentInstanceQuaternary = this;
      this.AddForm.validateFields(function(this: any, fieldValue?: any) {
        if (!fieldValue) {
          var nameRecord: Record<string, any> = {
            Name: componentInstanceTertiary.AddForm.getFieldValue("Name"),
            DeviceUuids: JSON.stringify(componentInstanceTertiary.SelectDevice),
            TimeGe: componentInstanceTertiary.SelectAlarmData,
            Period: componentInstanceTertiary.SelectPeriod,
            Describe: componentInstanceTertiary.textAreValue
          };
          reportTemplateApi.addReportTemplete(nameRecord).then(function(this: any, responseTertiary?: any) {
            responseTertiary.data.code == 0 ? (componentInstanceQuaternary.GetReportTempletes(), componentInstanceQuaternary.addVisible = false) : componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    EditTempleteAction: function(this: any) {
      var componentInstanceQuinary = this,
        componentInstanceSenary = this;
      this.EditForm.validateFields(function(this: any, entryValue?: any) {
        if (!entryValue) {
          var uuidRecordSecondary: Record<string, any> = {
            uuid: componentInstanceSenary.editUuid,
            data: {
              Name: componentInstanceQuinary.EditForm.getFieldValue("Name"),
              DeviceUuids: JSON.stringify(componentInstanceQuinary.SelectDevice),
              TimeGe: componentInstanceQuinary.SelectAlarmData,
              Period: componentInstanceQuinary.SelectPeriod,
              Describe: componentInstanceQuinary.textAreValue
            }
          };
          reportTemplateApi.editReportTemplete(uuidRecordSecondary).then(function(this: any, responseQuaternary?: any) {
            responseQuaternary.data.code == 0 ? (componentInstanceSenary.GetReportTempletes(), componentInstanceSenary.$message.success(componentInstanceSenary.$t("alarm.trigger.EditSuccess")), componentInstanceSenary.editVisible = false) : componentInstanceSenary.$message.success(componentInstanceSenary.$t("VideoManager.EditFailed"));
          });
        }
      });
    },
    goToEdit: function(this: any, uuidValueSecondary?: any) {
      this.editUuid = uuidValueSecondary.Uuid;
      this.textAreValue = uuidValueSecondary.Describe;
      uuidValueSecondary.TimeGe == 0 ? this.SelectAlarmData = 7 : this.SelectAlarmData = uuidValueSecondary.TimeGe;
      uuidValueSecondary.Period == 0 ? this.SelectPeriod = 3 : this.SelectPeriod = uuidValueSecondary.Period;
      try {
        this.SelectDevice = JSON.parse(uuidValueSecondary.DeviceUuids);
      } catch (localValue: any) {
        this.SelectDevice = [];
      }
      var componentInstanceSeptenary = this;
      this.editVisible = true;
      this.$message.loading(this.$t("monitor.loading"), 0.5);
      setTimeout(function(this: any) {
        componentInstanceSeptenary.EditForm.setFieldsValue({
          Name: uuidValueSecondary.Name,
          Describe: uuidValueSecondary.Describe
        });
      }, 200);
    },
    DelTemplateAction: function(this: any, dataValue?: any) {
      var componentInstanceOctonary = this,
        uuidRecordTertiary: Record<string, any> = {
          Uuid: dataValue
        };
      reportTemplateApi.delReportTemplete(uuidRecordTertiary).then(function(this: any, responseQuinary?: any) {
        responseQuinary.data.code == 0 ? (componentInstanceOctonary.GetReportTempletes(), componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("component.systemImageModel.delImageSuccess")), componentInstanceOctonary.addVisible = false) : componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("component.systemImageModel.delImageFailed"));
      });
    },
    GetReportTempletes: function(this: any) {
      var componentInstanceNonary = this;
      componentInstanceNonary.loading = true;
      this.dataSource = [];
      reportTemplateApi.getReportTemplete().then(function(this: any, responseSenary?: any) {
        componentInstanceNonary.loading = false;
        responseSenary.data.code == 0 && (null == responseSenary.data.list ? componentInstanceNonary.dataSource = [] : componentInstanceNonary.dataSource = responseSenary.data.list);
      }).finally(function(this: any) {
        componentInstanceNonary.loading = false;
      });
    }
  }
});
</script>
<style src="@/styles/views/reporting/DiyReportTemplate.css"></style>
