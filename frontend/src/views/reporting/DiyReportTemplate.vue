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

<script>import * as dateFormat from "@/utils/modules/DateFormat";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as reportTemplateApi from "@/api/services/ReportTemplateApi";
import * as monitorApi from "@/api/services/MonitorApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
      var componentInstanceSecondary = this,
        uuidRecord = {
          uuid: uuidValue.Uuid
        };
      componentInstanceSecondary.$message.loading({
        content: componentInstanceSecondary.$t("diyReportTemplete.ExportLoading"),
        duration: 0
      });
      componentInstanceSecondary.IsExport = true;
      reportTemplateApi.handExport(uuidRecord).then(function (responseSecondary) {
        if (responseSecondary.data.code == 0) {
          componentInstanceSecondary.$message.destroy();
          var createElementValue = document.createElement("a");
          createElementValue.href = responseSecondary.data.path;
          createElementValue.setAttribute("download", uuidValue.Name + ".zip");
          createElementValue.style.display = "none";
          document.body.appendChild(createElementValue);
          setTimeout(function () {
            createElementValue.click();
            document.body.removeChild(createElementValue);
          }, 66);
        } else {
          componentInstanceSecondary.IsExport = false;
          componentInstanceSecondary.$message.destroy();
          componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("diyReportTemplete.HandExportFailed"));
        }
      }).finally(function (currentValue) {
        componentInstanceSecondary.IsExport = false;
      });
    },
    AddTemplateAction: function () {
      var componentInstanceTertiary = this,
        componentInstanceQuaternary = this;
      this.AddForm.validateFields(function (fieldValue) {
        if (!fieldValue) {
          var nameRecord = {
            Name: componentInstanceTertiary.AddForm.getFieldValue("Name"),
            DeviceUuids: JSON.stringify(componentInstanceTertiary.SelectDevice),
            TimeGe: componentInstanceTertiary.SelectAlarmData,
            Period: componentInstanceTertiary.SelectPeriod,
            Describe: componentInstanceTertiary.textAreValue
          };
          reportTemplateApi.addReportTemplete(nameRecord).then(function (responseTertiary) {
            responseTertiary.data.code == 0 ? (componentInstanceQuaternary.GetReportTempletes(), componentInstanceQuaternary.addVisible = false) : componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    EditTempleteAction: function () {
      var componentInstanceQuinary = this,
        componentInstanceSenary = this;
      this.EditForm.validateFields(function (entryValue) {
        if (!entryValue) {
          var uuidRecordSecondary = {
            uuid: componentInstanceSenary.editUuid,
            data: {
              Name: componentInstanceQuinary.EditForm.getFieldValue("Name"),
              DeviceUuids: JSON.stringify(componentInstanceQuinary.SelectDevice),
              TimeGe: componentInstanceQuinary.SelectAlarmData,
              Period: componentInstanceQuinary.SelectPeriod,
              Describe: componentInstanceQuinary.textAreValue
            }
          };
          reportTemplateApi.editReportTemplete(uuidRecordSecondary).then(function (responseQuaternary) {
            responseQuaternary.data.code == 0 ? (componentInstanceSenary.GetReportTempletes(), componentInstanceSenary.$message.success(componentInstanceSenary.$t("alarm.trigger.EditSuccess")), componentInstanceSenary.editVisible = false) : componentInstanceSenary.$message.success(componentInstanceSenary.$t("VideoManager.EditFailed"));
          });
        }
      });
    },
    goToEdit: function (uuidValueSecondary) {
      this.editUuid = uuidValueSecondary.Uuid;
      this.textAreValue = uuidValueSecondary.Describe;
      uuidValueSecondary.TimeGe == 0 ? this.SelectAlarmData = 7 : this.SelectAlarmData = uuidValueSecondary.TimeGe;
      uuidValueSecondary.Period == 0 ? this.SelectPeriod = 3 : this.SelectPeriod = uuidValueSecondary.Period;
      try {
        this.SelectDevice = JSON.parse(uuidValueSecondary.DeviceUuids);
      } catch (localValue) {
        this.SelectDevice = [];
      }
      var componentInstanceSeptenary = this;
      this.editVisible = true;
      this.$message.loading(this.$t("monitor.loading"), 0.5);
      setTimeout(function () {
        componentInstanceSeptenary.EditForm.setFieldsValue({
          Name: uuidValueSecondary.Name,
          Describe: uuidValueSecondary.Describe
        });
      }, 200);
    },
    DelTemplateAction: function (dataValue) {
      var componentInstanceOctonary = this,
        uuidRecordTertiary = {
          Uuid: dataValue
        };
      reportTemplateApi.delReportTemplete(uuidRecordTertiary).then(function (responseQuinary) {
        responseQuinary.data.code == 0 ? (componentInstanceOctonary.GetReportTempletes(), componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("component.systemImageModel.delImageSuccess")), componentInstanceOctonary.addVisible = false) : componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("component.systemImageModel.delImageFailed"));
      });
    },
    GetReportTempletes: function () {
      var componentInstanceNonary = this;
      componentInstanceNonary.loading = true;
      this.dataSource = [];
      reportTemplateApi.getReportTemplete().then(function (responseSenary) {
        componentInstanceNonary.loading = false;
        responseSenary.data.code == 0 && (null == responseSenary.data.list ? componentInstanceNonary.dataSource = [] : componentInstanceNonary.dataSource = responseSenary.data.list);
      }).finally(function (optionValue) {
        componentInstanceNonary.loading = false;
      });
    }
  }
};</script>
<style>
.week-mode[data-v-b9c09c60]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-b9c09c60]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-b9c09c60],.ant-select-dropdown-menu[data-v-b9c09c60],.ant-select-tree[data-v-b9c09c60]{-ms-overflow-style:none}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-track,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-button,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-b9c09c60]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-b9c09c60]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-b9c09c60]{pointer-events:none}#nprogress .bar[data-v-b9c09c60]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-b9c09c60]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-b9c09c60]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-b9c09c60]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-b9c09c60 .4s linear infinite;animation:nprogress-spinner-b9c09c60 .4s linear infinite}.nprogress-custom-parent[data-v-b9c09c60]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-b9c09c60],.nprogress-custom-parent #nprogress .spinner[data-v-b9c09c60]{position:absolute}@-webkit-keyframes nprogress-spinner-b9c09c60{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-b9c09c60{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.textarea-wrapper[data-v-b9c09c60]{position:relative;display:block}.textarea-wrapper .m-textarea[data-v-b9c09c60]{padding:8px 12px;height:100%}.textarea-wrapper .m-count[data-v-b9c09c60]{color:#808080;background:#fff;position:absolute;font-size:12px;bottom:8px;right:12px}.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25)}.disabled,#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner .4s linear infinite;animation:nprogress-spinner .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.plus-icon-enter-active{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-enter{opacity:0}.plus-icon-leave-active{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-leave-to{opacity:0}.plus-icon-enter-to{opacity:1}.code-box-actions{padding-top:12px;text-align:center;opacity:.7;-webkit-transition:opacity .3s;transition:opacity .3s}.code-box-meta .demo-description>h4,.code-box-meta>h4{position:absolute;top:-14px;padding:1px 8px;margin-left:16px;color:#777;border-radius:2px 2px 0 0;background:#fff;font-size:14px;width:auto}.code-box{border:1px solid #ebedf0;border-radius:2px;display:inline-block;width:100%;position:relative;margin:0 0 16px;-webkit-transition:all .2s;transition:all .2s}.search{margin-bottom:54px}.fold{width:calc(100% - 216px);display:inline-block}.operator{margin-bottom:18px}@media screen and (max-width:900px){.fold{width:100%}}.ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}.ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}.ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>

<style>
.week-mode[data-v-58ee8aec]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-58ee8aec]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-58ee8aec]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-58ee8aec]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-58ee8aec]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-58ee8aec],.ant-select-dropdown-menu[data-v-58ee8aec],.ant-select-tree[data-v-58ee8aec]{-ms-overflow-style:none}.ant-cascader-menu[data-v-58ee8aec]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-58ee8aec]::-webkit-scrollbar,.ant-select-tree[data-v-58ee8aec]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-58ee8aec]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-58ee8aec]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-58ee8aec]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-58ee8aec]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-58ee8aec]::-webkit-scrollbar-track,.ant-select-tree[data-v-58ee8aec]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-58ee8aec]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-58ee8aec]::-webkit-scrollbar-button,.ant-select-tree[data-v-58ee8aec]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-58ee8aec]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-58ee8aec]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-58ee8aec]{pointer-events:none}#nprogress .bar[data-v-58ee8aec]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-58ee8aec]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-58ee8aec]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-58ee8aec]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-58ee8aec .4s linear infinite;animation:nprogress-spinner-58ee8aec .4s linear infinite}.nprogress-custom-parent[data-v-58ee8aec]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-58ee8aec],.nprogress-custom-parent #nprogress .spinner[data-v-58ee8aec]{position:absolute}@-webkit-keyframes nprogress-spinner-58ee8aec{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-58ee8aec{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-58ee8aec] .ant-modal-body{padding:5px}[data-v-58ee8aec] .ant-select-dropdown{z-index:900000}#DataGrid .datagrid-field-td[data-v-58ee8aec]{display:none}#DataGrid .datagrid-header[data-v-58ee8aec]{border-style:unset}.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25)}.disabled,#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner .4s linear infinite;animation:nprogress-spinner .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.plus-icon-enter-active{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-enter{opacity:0}.plus-icon-leave-active{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-leave-to{opacity:0}.plus-icon-enter-to{opacity:1}.code-box-actions{padding-top:12px;text-align:center;opacity:.7;-webkit-transition:opacity .3s;transition:opacity .3s}.code-box-meta .demo-description>h4,.code-box-meta>h4{position:absolute;top:-14px;padding:1px 8px;margin-left:16px;color:#777;border-radius:2px 2px 0 0;background:#fff;font-size:14px;width:auto}.code-box{border:1px solid #ebedf0;border-radius:2px;display:inline-block;width:100%;position:relative;margin:0 0 16px;-webkit-transition:all .2s;transition:all .2s}.search{margin-bottom:54px}.fold{width:calc(100% - 216px);display:inline-block}.operator{margin-bottom:18px}@media screen and (max-width:900px){.fold{width:100%}}.ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}.ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}.ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>
