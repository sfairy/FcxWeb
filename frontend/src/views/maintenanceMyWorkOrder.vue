<template>
<a-card :title="title" :bordered="false">
  <div class="maintenance-toolbar">
    <template v-if="'plan'===mode">
      <a-select :value="organization.uuid" disabled="" :placeholder="$t('maintenance.plan.selectOrganization')" style="width: 180px">
        <template v-if="organization.uuid">
          <a-select-option :value="organization.uuid">
            {{ " "+organization.name+" " }}</a-select-option>
          </template>
          <template v-else>
          </template>
        </a-select>
      </template>
      <template v-else>
      </template>
      <template v-if="'plan'===mode">
        <a-select allow-clear="" :placeholder="$t('maintenance.plan.allTypes')" v-model="planTargetType" style="width: 160px" @change="load">
          <a-select-option value="device_list">
            {{ $t("maintenance.plan.deviceList") }}</a-select-option>
            <a-select-option value="device_archive">
              {{ $t("maintenance.plan.deviceArchive") }}</a-select-option>
            </a-select>
          </template>
          <template v-else>
          </template>
          <a-input-search :placeholder="$t('maintenance.searchPlaceholder')" v-model="keyword" style="width: 260px" @search="load">
          </a-input-search>
          <a-select allow-clear="" :placeholder="$t('maintenance.statusPlaceholder')" v-model="status" style="width: 150px" @change="load">
          </a-select>
          <template v-if="canCreate">
            <a-button type="primary" icon="plus" @click="openCreate">
              {{ createText }}</a-button>
            </template>
            <template v-else>
            </template>
            <a-button icon="reload" @click="load">
              {{ $t("maintenance.refresh") }}</a-button>
            </div>
            <div class="maintenance-summary">
            </div>
            <a-table :loading="loading" :columns="columns" :data-source="list" :row-key="function(rowkeyEvent){return rowkeyEvent.uuid;}" :pagination="{pageSize:10}" size="middle">
              <template #status="slotScope">
                <a-tag :color="statusColor(slotScope)">
                  {{ statusLabel(slotScope) }}</a-tag>
                </template>
                <template #priority="slotScope">
                  <a-tag :color="priorityColor(slotScope)">
                    {{ priorityLabel(slotScope) }}</a-tag>
                  </template>
                  <template #maintenanceTitle="slotScope">
                    {{ " "+translateMaintenanceText(slotScope)+" " }}</template>
                    <template #planCycle="slotScope">
                      {{ " "+planCycleLabel(slotData)+" " }}</template>
                      <template #alarms="slotScope">
                        <template v-if="slotData.alarm_count">
                          <a-tooltip :title="alarmSummary(slotData)">
                            <span class="maintenance-alarm-count">
                              {{ slotData.alarm_count }}</span>
                            </a-tooltip>
                          </template>
                          <template v-else>
                            <span>
                              -</span>
                            </template>
                          </template>
                          <template #dispatcher="slotScope">
                            {{ " "+dispatcherLabel(slotScope)+" " }}</template>
                            <template #actions="slotScope">
                              <template v-if="canEdit">
                                <a-button type="link" size="small" @click="(clickEvent) => (openEdit(slotScope))">
                                  {{ " "+$t("maintenance.edit")+" " }}</a-button>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="'repair'===mode&&canCreateOrder&&!slotScope.work_order_uuid">
                                  <a-button type="link" size="small" @click="(clickEvent2) => (createOrder(slotScope))">
                                    {{ " "+$t("maintenance.createOrder")+" " }}</a-button>
                                  </template>
                                  <template v-else>
                                    <template v-if="'repair'===mode&&slotScope.work_order_uuid">
                                      <span class="maintenance-order-created">
                                        {{ " "+$t("maintenance.orderCreated")+" " }}</span>
                                      </template>
                                      <template v-else>
                                      </template>
                                    </template>
                                    <template v-if="canDeleteRecord(slotScope)">
                                      <a-popconfirm :title="$t('maintenance.deleteConfirm')" @confirm="(confirmEvent) => (remove(slotScope))">
                                        <a-button type="link" size="small" class="danger-link">
                                          {{ $t("maintenance.delete") }}</a-button>
                                        </a-popconfirm>
                                      </template>
                                      <template v-else>
                                      </template>
                                    </template>
                                  </a-table>
                                  <template v-if="'plan'===mode">
                                    <a-drawer :title="editing?$t('maintenance.edit'):$t('maintenance.plan.create')" :visible="visible" width="560" :mask-closable="false" @close="(closeEvent) => { visible=false; }">
                                      <a-form-model :model="form" :label-col="{span:7}" :wrapper-col="{span:16}">
                                        <a-form-model-item :label="$t('maintenance.plan.planName')" required="">
                                          <a-input v-model="form.title">
                                          </a-input>
                                        </a-form-model-item>
                                        <a-form-model-item :label="$t('maintenance.plan.target')" required="">
                                          <a-radio-group v-model="form.target_type" @change="onPlanTargetTypeChange">
                                            <a-radio value="device_list">
                                              {{ $t("maintenance.plan.deviceList") }}</a-radio>
                                              <a-radio value="device_archive">
                                                {{ $t("maintenance.plan.deviceArchive") }}</a-radio>
                                              </a-radio-group>
                                            </a-form-model-item>
                                            <template v-if="'device_list'===form.target_type">
                                              <a-form-model-item :label="$t('maintenance.plan.deviceName')" required="">
                                                <a-tree-select show-search="" tree-checkable="" allow-clear="" :placeholder="$t('maintenance.plan.selectDevice')" :tree-data="deviceTree" :replace-fields="{value:'key',title:'text',children:'children'}" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" tree-default-expand-all="" tree-node-filter-prop="title" v-model="planTreeKeys" style="width: 100%" @change="syncPlanTargets">
                                                </a-tree-select>
                                              </a-form-model-item>
                                            </template>
                                            <template v-else>
                                              <a-form-model-item :label="$t('maintenance.plan.deviceArchive')" required="">
                                                <a-select show-search="" allow-clear="" :placeholder="$t('maintenance.plan.selectArchive')" v-model="form.target_uuid" style="width: 100%" @change="syncPlanTarget">
                                                </a-select>
                                              </a-form-model-item>
                                            </template>
                                            <a-form-model-item :label="$t('maintenance.plan.warrantyTime')" required="">
                                              <div class="maintenance-unit-control">
                                                <a-input-number min="0" v-model="form.warranty_value">
                                                </a-input-number>
                                                <a-select v-model="form.warranty_unit">
                                                </a-select>
                                              </div>
                                            </a-form-model-item>
                                            <a-form-model-item :label="$t('maintenance.plan.cycle')" required="">
                                              <div class="maintenance-unit-control">
                                                <a-input-number min="1" v-model="form.cycle_value">
                                                </a-input-number>
                                                <a-select v-model="form.cycle_unit">
                                                </a-select>
                                              </div>
                                            </a-form-model-item>
                                            <a-form-model-item :label="$t('maintenance.plan.startDate')" required="">
                                              <a-date-picker :value="datePickerValue(form.start_date)" format="YYYY-MM-DD" :placeholder="$t('maintenance.selectDate')" style="width: 100%" @change="(changeEvent) => (onDateChange('start_date',changeEvent))">
                                              </a-date-picker>
                                            </a-form-model-item>
                                            <a-form-model-item :wrapper-col="{span:16,offset:7}">
                                              <a-checkbox v-model="form.stop_on_expire">
                                                {{ " "+$t("maintenance.plan.stopOnExpire")+" " }}</a-checkbox>
                                              </a-form-model-item>
                                              <a-form-model-item :label="$t('maintenance.plan.dispatchAdvance')" required="">
                                                <div class="maintenance-unit-control">
                                                  <a-input-number min="0" v-model="form.dispatch_advance_value">
                                                  </a-input-number>
                                                  <a-select v-model="form.dispatch_advance_unit">
                                                  </a-select>
                                                </div>
                                              </a-form-model-item>
                                              <a-form-model-item :label="$t('maintenance.fields.status')">
                                                <a-select v-model="form.status" style="width: 100%">
                                                </a-select>
                                              </a-form-model-item>
                                              <a-form-model-item :label="$t('maintenance.fields.remark')">
                                                <a-textarea rows="3" v-model="form.remark">
                                                </a-textarea>
                                              </a-form-model-item>
                                            </a-form-model>
                                            <div class="maintenance-drawer-footer">
                                              <a-button @click="(clickEvent3) => { visible=false; }">
                                                {{ $t("maintenance.plan.cancel") }}</a-button>
                                                <a-button type="primary" :loading="saving" @click="save">
                                                  {{ $t("maintenance.plan.save") }}</a-button>
                                                </div>
                                              </a-drawer>
                                            </template>
                                            <template v-else>
                                              <template v-if="'repair'===mode">
                                                <a-drawer :title="$t('maintenance.repair.create')" :visible="visible" width="960" :mask-closable="false" :body-style="{paddingBottom:'72px'}" @close="(closeEvent2) => { visible=false; }">
                                                  <a-form-model :model="form" :label-col="{span:6}" :wrapper-col="{span:17}">
                                                    <a-form-model-item :label="$t('maintenance.repair.target')" required="">
                                                      <a-radio-group v-model="form.target_type" @change="onRepairTargetTypeChange">
                                                        <a-radio value="device_list">
                                                          {{ $t("maintenance.repair.deviceList") }}</a-radio>
                                                          <a-radio value="device_archive">
                                                            {{ $t("maintenance.repair.deviceArchive") }}</a-radio>
                                                          </a-radio-group>
                                                        </a-form-model-item>
                                                        <template v-if="'device_list'===form.target_type">
                                                          <a-form-model-item :label="$t('maintenance.repair.deviceName')" required="">
                                                            <a-tree-select show-search="" tree-checkable="" allow-clear="" :placeholder="$t('maintenance.repair.selectDevice')" :tree-data="deviceTree" :replace-fields="{value:'key',title:'text',children:'children'}" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" tree-default-expand-all="" tree-node-filter-prop="title" v-model="repairTreeKeys" style="width: 100%" @change="syncRepairTargets">
                                                            </a-tree-select>
                                                          </a-form-model-item>
                                                        </template>
                                                        <template v-else>
                                                          <a-form-model-item :label="$t('maintenance.repair.deviceArchive')" required="">
                                                            <a-select show-search="" allow-clear="" :placeholder="$t('maintenance.repair.selectArchive')" v-model="form.target_uuid" style="width: 100%" @change="syncRepairArchive">
                                                            </a-select>
                                                          </a-form-model-item>
                                                        </template>
                                                        <a-form-model-item :label="$t('maintenance.fields.title')" required="">
                                                          <a-input max-length="250" v-model="form.title">
                                                          </a-input>
                                                        </a-form-model-item>
                                                        <a-form-model-item :label="$t('maintenance.repair.description')" required="">
                                                          <a-textarea rows="5" max-length="240" :placeholder="$t('maintenance.repair.descriptionPlaceholder')" v-model="form.description">
                                                          </a-textarea>
                                                          <div class="repair-description-counter">
                                                            {{ (form.description||"").length+" / 240" }}</div>
                                                          </a-form-model-item>
                                                          <a-form-model-item :label="$t('maintenance.repair.uploadImages')">
                                                            <div class="repair-upload-list">
                                                              <template v-for="(vforEvent, vforEvent2) in form.images">
                                                                <div :key="''.concat(vforEvent.name,'-').concat(vforEvent2)" class="repair-image-item">
                                                                  <img :src="vforEvent.url" :alt="vforEvent.name"/>
                                                                  <a-button type="link" icon="close-circle" class="repair-image-remove" @click="(clickEvent4) => (removeRepairImage(vforEvent2))">
                                                                  </a-button>
                                                                </div>
                                                              </template>
                                                              <template v-if="form.images.length<5">
                                                                <a-upload accept=".jpg,.jpeg,.png,image/jpeg,image/png" :multiple="true" :show-upload-list="false" :before-upload="beforeRepairUpload">
                                                                  <div class="repair-upload-entry">
                                                                    <a-icon type="plus">
                                                                    </a-icon>
                                                                  </div>
                                                                </a-upload>
                                                              </template>
                                                              <template v-else>
                                                              </template>
                                                            </div>
                                                            <div class="repair-upload-tip">
                                                              {{ $t("maintenance.repair.uploadTip") }}</div>
                                                            </a-form-model-item>
                                                            <a-form-model-item :label="$t('maintenance.repair.reporter')" required="">
                                                              <a-input :placeholder="$t('maintenance.repair.reporterPlaceholder')" v-model="form.reporter_name">
                                                              </a-input>
                                                            </a-form-model-item>
                                                          </a-form-model>
                                                          <div class="maintenance-drawer-footer">
                                                            <a-button @click="(clickEvent5) => { visible=false; }">
                                                              {{ $t("maintenance.repair.cancel") }}</a-button>
                                                              <a-button type="primary" :loading="saving" @click="save">
                                                                {{ $t("maintenance.repair.save") }}</a-button>
                                                              </div>
                                                            </a-drawer>
                                                          </template>
                                                          <template v-else>
                                                            <a-modal :title="editing?$t('maintenance.edit'):createText" :visible="visible" :confirm-loading="saving" @ok="save" @cancel="(cancelEvent) => { visible=false; }">
                                                              <a-form-model :model="form" :label-col="{span:6}" :wrapper-col="{span:17}">
                                                                <template v-if="needsDevice&&'plan'!==mode">
                                                                  <a-form-model-item :label="$t('maintenance.fields.device')">
                                                                    <a-select show-search="" allow-clear="" v-model="form.device_uuid" style="width: 100%" @change="syncDevice">
                                                                    </a-select>
                                                                  </a-form-model-item>
                                                                </template>
                                                                <template v-else>
                                                                </template>
                                                                <template v-if="needsTitle">
                                                                  <a-form-model-item :label="$t('maintenance.fields.title')">
                                                                    <a-input v-model="form.title">
                                                                    </a-input>
                                                                  </a-form-model-item>
                                                                </template>
                                                                <template v-else>
                                                                </template>
                                                                <template v-if="needsDescription">
                                                                  <a-form-model-item :label="$t('maintenance.fields.description')">
                                                                    <a-textarea rows="3" v-model="form.description">
                                                                    </a-textarea>
                                                                  </a-form-model-item>
                                                                </template>
                                                                <template v-else>
                                                                </template>
                                                                <template v-if="'repair'===mode">
                                                                  <a-form-model-item :label="$t('maintenance.fields.priority')">
                                                                    <a-select v-model="form.priority" style="width: 100%">
                                                                      <a-select-option value="low">
                                                                        {{ $t("maintenance.priority.low") }}</a-select-option>
                                                                        <a-select-option value="medium">
                                                                          {{ $t("maintenance.priority.medium") }}</a-select-option>
                                                                          <a-select-option value="high">
                                                                            {{ $t("maintenance.priority.high") }}</a-select-option>
                                                                          </a-select>
                                                                        </a-form-model-item>
                                                                      </template>
                                                                      <template v-else>
                                                                      </template>
                                                                      <template v-if="'workOrder'===mode">
                                                                        <a-form-model-item :label="$t('maintenance.fields.assignee')">
                                                                          <a-select allow-clear="" v-model="form.assignee_uuid" style="width: 100%" @change="syncAssignee">
                                                                          </a-select>
                                                                        </a-form-model-item>
                                                                      </template>
                                                                      <template v-else>
                                                                      </template>
                                                                      <template v-if="'workOrder'===mode">
                                                                        <a-form-model-item :label="$t('maintenance.fields.nextDate')">
                                                                          <a-date-picker :value="datePickerValue(form.scheduled_date)" format="YYYY-MM-DD" :placeholder="$t('maintenance.selectDate')" style="width: 100%" @change="(changeEvent2) => (onDateChange('scheduled_date',changeEvent2))">
                                                                          </a-date-picker>
                                                                        </a-form-model-item>
                                                                      </template>
                                                                      <template v-else>
                                                                      </template>
                                                                      <template v-if="showStatusField">
                                                                        <a-form-model-item :label="$t('maintenance.fields.status')">
                                                                          <a-select v-model="form.status" style="width: 100%">
                                                                          </a-select>
                                                                        </a-form-model-item>
                                                                      </template>
                                                                      <template v-else>
                                                                      </template>
                                                                      <template v-if="'archive'===mode">
                                                                        <a-form-model-item :label="$t('maintenance.fields.manufacturer')">
                                                                          <a-input v-model="form.manufacturer">
                                                                          </a-input>
                                                                        </a-form-model-item>
                                                                        <a-form-model-item :label="$t('maintenance.fields.model')">
                                                                          <a-input v-model="form.model">
                                                                          </a-input>
                                                                        </a-form-model-item>
                                                                        <a-form-model-item :label="$t('maintenance.fields.serialNumber')">
                                                                          <a-input v-model="form.serial_number">
                                                                          </a-input>
                                                                        </a-form-model-item>
                                                                        <a-form-model-item :label="$t('maintenance.fields.installDate')">
                                                                          <a-date-picker :value="datePickerValue(form.install_date)" format="YYYY-MM-DD" :placeholder="$t('maintenance.selectDate')" style="width: 100%" @change="(changeEvent3) => (onDateChange('install_date',changeEvent3))">
                                                                          </a-date-picker>
                                                                        </a-form-model-item>
                                                                        <a-form-model-item :label="$t('maintenance.fields.expireDate')">
                                                                          <a-date-picker :value="datePickerValue(form.expire_date)" format="YYYY-MM-DD" :placeholder="$t('maintenance.selectDate')" style="width: 100%" @change="(changeEvent4) => (onDateChange('expire_date',changeEvent4))">
                                                                          </a-date-picker>
                                                                        </a-form-model-item>
                                                                      </template>
                                                                      <template v-else>
                                                                      </template>
                                                                      <template v-if="needsRemark">
                                                                        <a-form-model-item :label="$t('maintenance.fields.remark')">
                                                                          <a-textarea rows="3" v-model="form.remark">
                                                                          </a-textarea>
                                                                        </a-form-model-item>
                                                                      </template>
                                                                      <template v-else>
                                                                      </template>
                                                                    </a-form-model>
                                                                  </a-modal>
                                                                </template>
                                                              </template>
                                                            </a-card>
</template>

<script>import typeofValue from "@babel/runtime/helpers/esm/typeof";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import * as monitorApi from "@/api/services/monitorApi.js";
import * as maintenanceApi from "@/api/services/maintenanceApi.js";
import moment from "moment";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = moment;
export default {
  name: "MaintenancePage",
  data: function () {
    return {
      loading: false,
      saving: false,
      visible: false,
      editing: false,
      keyword: "",
      status: void 0,
      list: [],
      devices: [],
      deviceTree: [],
      archives: [],
      organization: {},
      users: [],
      planTargetType: void 0,
      planTreeKeys: [],
      repairTreeKeys: [],
      alarmPrefillKey: "",
      form: {
        uuid: "",
        device_uuid: "",
        device_name: "",
        target_type: "device_list",
        target_uuid: "",
        target_name: "",
        archive_uuid: "",
        archive_name: "",
        device_uuids: [],
        device_names: [],
        images: [],
        alarm_id: "",
        title: "",
        description: "",
        warranty_value: 0,
        warranty_unit: "day",
        cycle_value: 1,
        cycle_unit: "day",
        cycle_type: "month",
        start_date: "",
        next_date: "",
        scheduled_date: "",
        stop_on_expire: true,
        dispatch_advance_value: 1,
        dispatch_advance_unit: "day",
        priority: "medium",
        status: "",
        assignee_uuid: "",
        assignee_name: "",
        reporter_name: "",
        manufacturer: "",
        model: "",
        serial_number: "",
        install_date: "",
        expire_date: "",
        remark: ""
      },
      stats: {
        active_plans: 0,
        pending_repairs: 0,
        open_orders: 0,
        overdue_plans: 0
      }
    };
  },
  computed: {
    mode: function () {
      var selectedValue = this.$route.path || "";
      if (selectedValue.endsWith("/MaintenancePlan")) return "plan";
      if (selectedValue.endsWith("/MaintenanceRepair")) return "repair";
      if (selectedValue.endsWith("/MaintenanceWorkOrder")) return "workOrder";
      if (selectedValue.endsWith("/MaintenanceMyWorkOrder")) return "myWorkOrder";
      if (selectedValue.endsWith("/MaintenanceDeviceArchive")) return "archive";
      var selectedValue2 = this.$route.name || "";
      return "维保计划" === selectedValue2 ? "plan" : "维保报修" === selectedValue2 ? "repair" : "工单管理" === selectedValue2 ? "workOrder" : "我的工单" === selectedValue2 ? "myWorkOrder" : "archive";
    },
    title: function () {
      return this.translateMaintenanceText(this.$t("maintenance.titles.".concat(this.mode)));
    },
    createText: function () {
      return "plan" === this.mode ? this.$t("maintenance.plan.create") : "repair" === this.mode ? this.$t("maintenance.submitRepair") : this.$t("maintenance.create");
    },
    isManager: function () {
      return (this.$store.getters["account/roles"] || []).some(function (item) {
        return "Admin" === item || "Operator" === item || "Admin" === item.id || "Operator" === item.id;
      });
    },
    canCreate: function () {
      return "repair" === this.mode || this.isManager && ["plan", "archive"].includes(this.mode);
    },
    canEdit: function () {
      return "myWorkOrder" === this.mode || this.isManager && ["plan", "workOrder", "archive"].includes(this.mode);
    },
    canDelete: function () {
      return this.isManager && ["plan", "repair", "workOrder", "archive"].includes(this.mode);
    },
    canCreateOrder: function () {
      return this.isManager;
    },
    needsDevice: function () {
      return ["plan", "repair", "archive"].includes(this.mode);
    },
    needsTitle: function () {
      return ["plan", "repair"].includes(this.mode);
    },
    needsDescription: function () {
      return ["repair", "myWorkOrder"].includes(this.mode);
    },
    needsRemark: function () {
      return ["plan", "workOrder", "myWorkOrder", "archive"].includes(this.mode);
    },
    showStatusField: function () {
      return ["plan", "workOrder", "myWorkOrder", "archive"].includes(this.mode);
    },
    statusOptions: function () {
      var componentInstance = this;
      return {
        plan: [["active", "maintenance.status.active"], ["paused", "maintenance.status.paused"]],
        repair: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["closed", "maintenance.status.closed"]],
        workOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
        myWorkOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
        archive: [["active", "maintenance.status.active"], ["disabled", "maintenance.status.disabled"], ["scrapped", "maintenance.status.scrapped"]]
      }[this.mode].map(function (item2) {
        return {
          value: item2[0],
          label: componentInstance.$t(item2[1])
        };
      });
    },
    maintenanceUnits: function () {
      var componentInstance2 = this;
      return ["day", "week", "month", "year"].map(function (item3) {
        return {
          value: item3,
          label: componentInstance2.$t("maintenance.units.".concat(item3))
        };
      });
    },
    summaryItems: function () {
      var selectedValue3 = "US" === String(this.$i18n && this.$i18n.locale || "").toUpperCase() ? {
        active_plans: "Active Plans",
        pending_repairs: "Pending Repairs",
        open_orders: "Open Work Orders",
        overdue_plans: "Overdue Plans"
      } : {
        active_plans: "启用计划",
        pending_repairs: "待处理报修",
        open_orders: "未完成工单",
        overdue_plans: "逾期计划"
      };
      return Object.keys(selectedValue3).map(function (item4) {
        return {
          key: item4,
          label: selectedValue3[item4]
        };
      });
    },
    deviceMap: function () {
      var resultRecord = {};
      this.devices.forEach(function (item5) {
        item5.uuid && (resultRecord[item5.uuid] = {
          uuid: item5.uuid,
          name: item5.name
        });
      });
      var handleAction = function (itemValue) {
        (itemValue || []).forEach(function (item6) {
          item6.value && item6.value.type === 1 && item6.key && (resultRecord[item6.key] = {
            uuid: item6.key,
            name: item6.text
          });
          handleAction(item6.children);
        });
      };
      return handleAction(this.deviceTree), resultRecord;
    },
    actionColumn: function () {
      return {
        title: this.$t("maintenance.fields.actions"),
        key: "actions",
        scopedSlots: {
          customRender: "actions"
        }
      };
    },
    columns: function () {
      var itemList = [{
        title: this.$t("maintenance.fields.device"),
        dataIndex: "device_name",
        key: "device_name"
      }, {
        title: this.$t("maintenance.fields.title"),
        dataIndex: "title",
        key: "title",
        scopedSlots: {
          customRender: "maintenanceTitle"
        }
      }, {
        title: this.$t("maintenance.fields.status"),
        dataIndex: "status",
        key: "status",
        scopedSlots: {
          customRender: "status"
        }
      }];
      return "plan" === this.mode ? [{
        title: this.$t("maintenance.plan.organization"),
        dataIndex: "organization_name",
        key: "organization_name"
      }, {
        title: this.$t("maintenance.plan.planName"),
        dataIndex: "title",
        key: "title",
        scopedSlots: {
          customRender: "maintenanceTitle"
        }
      }, {
        title: this.$t("maintenance.plan.target"),
        dataIndex: "target_name",
        key: "target_name"
      }, {
        title: this.$t("maintenance.plan.cycle"),
        dataIndex: "cycle_value",
        key: "cycle_value",
        scopedSlots: {
          customRender: "planCycle"
        }
      }, {
        title: this.$t("maintenance.plan.startDate"),
        dataIndex: "start_date",
        key: "start_date"
      }, {
        title: this.$t("maintenance.fields.status"),
        dataIndex: "status",
        key: "status",
        scopedSlots: {
          customRender: "status"
        }
      }, this.actionColumn] : "repair" === this.mode ? [].concat(itemList, [{
        title: this.$t("maintenance.fields.reporter"),
        dataIndex: "reporter_name",
        key: "reporter_name"
      }, {
        title: this.$t("maintenance.fields.priority"),
        dataIndex: "priority",
        key: "priority",
        scopedSlots: {
          customRender: "priority"
        }
      }, this.actionColumn]) : "workOrder" === this.mode || "myWorkOrder" === this.mode ? [].concat(itemList, [{
        title: this.$t("maintenance.fields.nextDate"),
        dataIndex: "scheduled_date",
        key: "scheduled_date"
      }, {
        title: this.$t("maintenance.fields.dispatcher"),
        dataIndex: "dispatcher_name",
        key: "dispatcher_name",
        scopedSlots: {
          customRender: "dispatcher"
        }
      }, {
        title: this.$t("maintenance.fields.assignee"),
        dataIndex: "assignee_name",
        key: "assignee_name"
      }, {
        title: this.$t("maintenance.fields.alarm"),
        dataIndex: "alarm_count",
        key: "alarm_count",
        scopedSlots: {
          customRender: "alarms"
        }
      }, this.actionColumn]) : [{
        title: this.$t("maintenance.fields.device"),
        dataIndex: "device_name",
        key: "device_name"
      }, {
        title: this.$t("maintenance.fields.manufacturer"),
        dataIndex: "manufacturer",
        key: "manufacturer"
      }, {
        title: this.$t("maintenance.fields.model"),
        dataIndex: "model",
        key: "model"
      }, {
        title: this.$t("maintenance.fields.serialNumber"),
        dataIndex: "serial_number",
        key: "serial_number"
      }, {
        title: this.$t("maintenance.fields.status"),
        dataIndex: "status",
        key: "status",
        scopedSlots: {
          customRender: "status"
        }
      }, this.actionColumn];
    }
  },
  created: function () {
    this.loadOptions();
    this.load();
    this.loadStats();
  },
  watch: {
    "$route.path": function () {
      this.status = void 0;
      this.form = {
        uuid: "",
        device_uuid: "",
        device_name: "",
        target_type: "device_list",
        target_uuid: "",
        target_name: "",
        archive_uuid: "",
        archive_name: "",
        device_uuids: [],
        device_names: [],
        images: [],
        alarm_id: "",
        title: "",
        description: "",
        warranty_value: 0,
        warranty_unit: "day",
        cycle_value: 1,
        cycle_unit: "day",
        cycle_type: "month",
        start_date: "",
        next_date: "",
        scheduled_date: "",
        stop_on_expire: true,
        dispatch_advance_value: 1,
        dispatch_advance_unit: "day",
        priority: "medium",
        status: "",
        assignee_uuid: "",
        assignee_name: "",
        reporter_name: "",
        manufacturer: "",
        model: "",
        serial_number: "",
        install_date: "",
        expire_date: "",
        remark: ""
      };
      this.planTreeKeys = [];
      this.repairTreeKeys = [];
      this.alarmPrefillKey = "";
      this.applyAlarmPrefill();
      this.load();
      this.loadStats();
    },
    "$route.query": function () {
      this.applyAlarmPrefill();
    }
  },
  methods: {
    loadOptions: function () {
      var componentInstance3 = this;
      Promise.all([maintenanceApi.actiona.options(), monitorApi.monitorTree().catch(function () {
        return {
          data: {}
        };
      })]).then(function (currentValue) {
        var computedValue2 = slicedToArray(currentValue, 2),
          memberValue = computedValue2[0],
          memberValue2 = computedValue2[1],
          selectedValue4 = memberValue.data || {},
          selectedValue5 = selectedValue4.data && !Array.isArray(selectedValue4.data) ? selectedValue4.data : selectedValue4.list && !Array.isArray(selectedValue4.list) ? selectedValue4.list : selectedValue4;
        if (selectedValue5) {
          componentInstance3.devices = selectedValue5.devices || [];
          var selectedValue6 = memberValue2 && memberValue2.data ? memberValue2.data : {},
            selectedValue7 = selectedValue6.code === 0 && Array.isArray(selectedValue6.list) ? selectedValue6.list : selectedValue5.device_tree || [];
          componentInstance3.deviceTree = componentInstance3.decorateDeviceTree(selectedValue7);
          componentInstance3.archives = selectedValue5.archives || [];
          componentInstance3.organization = selectedValue5.organization || {};
          componentInstance3.users = selectedValue5.users || [];
          componentInstance3.applyAlarmPrefill(true);
        }
      });
    },
    applyAlarmPrefill: function () {
      var selectedValue8 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      if ("repair" === this.mode) {
        var selectedValue9 = this.$route.query || {},
          stringValue = String(selectedValue9.alarm_id || "");
        if (stringValue) {
          if ("1" === selectedValue9.alarm_prefill) {
            var stringValue2 = String(selectedValue9.device_uuid || ""),
              derivedList = "".concat(stringValue, ":").concat(stringValue2);
            if ((selectedValue8 || this.alarmPrefillKey !== derivedList) && (!(selectedValue8 && this.form.alarm_id === stringValue && stringValue2 && this.form.device_uuids && this.form.device_uuids.length) || this.form.device_uuids.includes(stringValue2))) {
              if (this.form.alarm_id !== stringValue) {
                this.form = {
                  uuid: "",
                  device_uuid: "",
                  device_name: "",
                  target_type: "device_list",
                  target_uuid: "",
                  target_name: "",
                  archive_uuid: "",
                  archive_name: "",
                  device_uuids: [],
                  device_names: [],
                  images: [],
                  alarm_id: "",
                  title: "",
                  description: "",
                  warranty_value: 0,
                  warranty_unit: "day",
                  cycle_value: 1,
                  cycle_unit: "day",
                  cycle_type: "month",
                  start_date: "",
                  next_date: "",
                  scheduled_date: "",
                  stop_on_expire: true,
                  dispatch_advance_value: 1,
                  dispatch_advance_unit: "day",
                  priority: "medium",
                  status: "",
                  assignee_uuid: "",
                  assignee_name: "",
                  reporter_name: "",
                  manufacturer: "",
                  model: "",
                  serial_number: "",
                  install_date: "",
                  expire_date: "",
                  remark: ""
                };
                this.editing = false;
                var selectedValue10 = this.$store.getters["account/user"] || {};
                this.form.reporter_name = selectedValue10.name || selectedValue10.Name || selectedValue10.username || selectedValue10.Username || "";
              }
              if (this.form.alarm_id = stringValue, !stringValue2) return this.alarmPrefillKey = derivedList, this.visible = true, void this.clearAlarmPrefillQuery(selectedValue9);
              var selectedValue11 = this.deviceMap[stringValue2] || {
                uuid: stringValue2,
                name: String(selectedValue9.device_name || "")
              };
              this.form.target_type = "device_list";
              this.form.target_uuid = selectedValue11.uuid;
              this.form.target_name = selectedValue11.name;
              this.form.device_uuid = selectedValue11.uuid;
              this.form.device_name = selectedValue11.name;
              this.form.device_uuids = [selectedValue11.uuid];
              this.form.device_names = selectedValue11.name ? [selectedValue11.name] : [];
              this.repairTreeKeys = [selectedValue11.uuid];
              this.alarmPrefillKey = derivedList;
              this.visible = true;
              this.clearAlarmPrefillQuery(selectedValue9);
            }
          } else this.clearAlarmPrefillQuery(selectedValue9);
        }
      }
    },
    clearAlarmPrefillQuery: function (fieldValue) {
      var computedValue3 = extendsHelper({}, fieldValue);
      delete computedValue3.alarm_id;
      delete computedValue3.device_uuid;
      delete computedValue3.device_name;
      delete computedValue3.alarm_prefill;
      this.$router.replace({
        path: this.$route.path,
        query: computedValue3
      });
    },
    load: function () {
      var componentInstance4 = this;
      this.loading = true;
      var keywordRecord = {
        keyword: this.keyword,
        status: this.status || ""
      };
      "plan" === this.mode && (keywordRecord.target_type = this.planTargetType || "");
      var archiveListValue = maintenanceApi.actiona.archiveList;
      "plan" === this.mode && (archiveListValue = maintenanceApi.actiona.planList);
      "repair" === this.mode && (archiveListValue = maintenanceApi.actiona.repairList);
      "workOrder" === this.mode && (archiveListValue = maintenanceApi.actiona.workOrderList);
      "myWorkOrder" === this.mode && (archiveListValue = maintenanceApi.actiona.myWorkOrderList);
      archiveListValue(keywordRecord).then(function (response) {
        var selectedValue12 = response.data || {};
        componentInstance4.list = selectedValue12.list || selectedValue12.data || [];
      }).finally(function () {
        componentInstance4.loading = false;
      });
    },
    loadStats: function () {
      var componentInstance5 = this;
      maintenanceApi.actiona.stats().then(function (response2) {
        var selectedValue13 = response2.data || {},
          selectedValue14 = selectedValue13.data && !Array.isArray(selectedValue13.data) ? selectedValue13.data : selectedValue13;
        componentInstance5.stats = extendsHelper(extendsHelper({}, componentInstance5.stats), selectedValue14 || {});
      }).catch(function () {});
    },
    openCreate: function () {
      if (this.editing = false, this.form = {
        uuid: "",
        device_uuid: "",
        device_name: "",
        target_type: "device_list",
        target_uuid: "",
        target_name: "",
        archive_uuid: "",
        archive_name: "",
        device_uuids: [],
        device_names: [],
        images: [],
        alarm_id: "",
        title: "",
        description: "",
        warranty_value: 0,
        warranty_unit: "day",
        cycle_value: 1,
        cycle_unit: "day",
        cycle_type: "month",
        start_date: "",
        next_date: "",
        scheduled_date: "",
        stop_on_expire: true,
        dispatch_advance_value: 1,
        dispatch_advance_unit: "day",
        priority: "medium",
        status: "",
        assignee_uuid: "",
        assignee_name: "",
        reporter_name: "",
        manufacturer: "",
        model: "",
        serial_number: "",
        install_date: "",
        expire_date: "",
        remark: ""
      }, this.planTreeKeys = [], this.repairTreeKeys = [], "repair" === this.mode) {
        var selectedValue15 = this.$store.getters["account/user"] || {};
        this.form.reporter_name = selectedValue15.name || selectedValue15.Name || selectedValue15.username || selectedValue15.Username || "";
      }
      this.form.status = this.statusOptions[0] && this.statusOptions[0].value;
      "plan" === this.mode && (this.form.start_date = computedValue.a().format("YYYY-MM-DD"), this.form.next_date = this.form.start_date);
      this.visible = true;
    },
    openEdit: function (imagesValue) {
      this.editing = true;
      this.form = extendsHelper(extendsHelper({}, {
        uuid: "",
        device_uuid: "",
        device_name: "",
        target_type: "device_list",
        target_uuid: "",
        target_name: "",
        archive_uuid: "",
        archive_name: "",
        device_uuids: [],
        device_names: [],
        images: [],
        alarm_id: "",
        title: "",
        description: "",
        warranty_value: 0,
        warranty_unit: "day",
        cycle_value: 1,
        cycle_unit: "day",
        cycle_type: "month",
        start_date: "",
        next_date: "",
        scheduled_date: "",
        stop_on_expire: true,
        dispatch_advance_value: 1,
        dispatch_advance_unit: "day",
        priority: "medium",
        status: "",
        assignee_uuid: "",
        assignee_name: "",
        reporter_name: "",
        manufacturer: "",
        model: "",
        serial_number: "",
        install_date: "",
        expire_date: "",
        remark: ""
      }), imagesValue);
      this.form.images = this.parseImages(imagesValue.images);
      "plan" === this.mode ? (this.form.target_type = imagesValue.target_type || "device_list", this.form.target_uuid = imagesValue.target_uuid || imagesValue.archive_uuid || imagesValue.device_uuid || "", this.form.target_name = imagesValue.target_name || imagesValue.device_name || "", this.form.device_uuids = this.parseList(imagesValue.device_uuids), "device_list" === this.form.target_type && this.form.device_uuids.length === 0 && this.form.target_uuid && (this.form.device_uuids = [this.form.target_uuid]), this.form.device_names = this.parseList(imagesValue.device_names), "device_list" === this.form.target_type && this.form.device_names.length === 0 && this.form.target_name && (this.form.device_names = [this.form.target_name]), this.planTreeKeys = this.form.device_uuids.slice(), "device_archive" === this.form.target_type && (this.planTreeKeys = []), this.form.start_date = imagesValue.start_date || imagesValue.next_date || "", this.form.warranty_value = Number(imagesValue.warranty_value || 0), this.form.cycle_value = Number(imagesValue.cycle_value || 1), this.form.dispatch_advance_value = Number(imagesValue.dispatch_advance_value || 1)) : "repair" === this.mode && (this.form.target_type = imagesValue.target_type || "device_list", this.form.target_uuid = imagesValue.target_uuid || imagesValue.archive_uuid || imagesValue.device_uuid || "", this.form.target_name = imagesValue.target_name || imagesValue.device_name || "", this.form.device_uuids = this.parseList(imagesValue.device_uuids), this.form.device_uuids.length === 0 && this.form.device_uuid && (this.form.device_uuids = [this.form.device_uuid]), this.repairTreeKeys = "device_list" === this.form.target_type ? this.form.device_uuids.slice() : []);
      this.visible = true;
    },
    syncDevice: function (entryValue) {
      var findValue = this.devices.find(function (item7) {
        return item7.uuid === entryValue;
      });
      this.form.device_name = findValue ? findValue.name : "";
    },
    syncAssignee: function (dataValue) {
      var findValue2 = this.users.find(function (item8) {
        return item8.uuid === dataValue;
      });
      this.form.assignee_name = findValue2 ? findValue2.name || findValue2.username : "";
    },
    onPlanTargetTypeChange: function () {
      this.form.target_uuid = "";
      this.form.target_name = "";
      this.form.device_uuids = [];
      this.form.device_names = [];
      this.planTreeKeys = [];
      this.form.device_uuid = "";
      this.form.device_name = "";
      this.form.archive_uuid = "";
      this.form.archive_name = "";
    },
    syncPlanTarget: function (optionValue) {
      if ("device_archive" === this.form.target_type) {
        var findValue3 = this.archives.find(function (item9) {
          return item9.uuid === optionValue;
        });
        this.form.archive_uuid = findValue3 ? findValue3.uuid : "";
        this.form.archive_name = findValue3 ? findValue3.device_name : "";
        this.form.target_name = findValue3 ? findValue3.device_name : "";
        this.form.device_uuid = findValue3 ? findValue3.device_uuid : "";
        this.form.device_name = findValue3 ? findValue3.device_name : "";
      } else {
        var findValue4 = this.devices.find(function (item10) {
          return item10.uuid === optionValue;
        });
        this.form.device_uuid = findValue4 ? findValue4.uuid : "";
        this.form.device_name = findValue4 ? findValue4.name : "";
        this.form.target_name = findValue4 ? findValue4.name : "";
        this.form.archive_uuid = "";
        this.form.archive_name = "";
      }
    },
    syncPlanTargets: function (inputValue) {
      var componentInstance6 = this,
        getSelectedDeviceUuidsValue = this.getSelectedDeviceUuids(inputValue),
        derivedList2 = getSelectedDeviceUuidsValue.map(function (item11) {
          return componentInstance6.deviceMap[item11];
        }).filter(Boolean).map(function (item12) {
          return item12.name;
        });
      this.form.device_uuids = getSelectedDeviceUuidsValue;
      this.form.device_names = derivedList2;
      this.form.target_uuid = getSelectedDeviceUuidsValue[0] || "";
      this.form.target_name = derivedList2.join(", ");
      this.form.device_uuid = getSelectedDeviceUuidsValue[0] || "";
      this.form.device_name = derivedList2[0] || "";
    },
    onRepairTargetTypeChange: function () {
      this.form.target_uuid = "";
      this.form.target_name = "";
      this.form.archive_uuid = "";
      this.form.archive_name = "";
      this.form.device_uuid = "";
      this.form.device_name = "";
      this.form.device_uuids = [];
      this.form.device_names = [];
      this.repairTreeKeys = [];
    },
    syncRepairTargets: function (resultValue) {
      var componentInstance7 = this,
        getSelectedDeviceUuidsValue2 = this.getSelectedDeviceUuids(resultValue),
        derivedList3 = getSelectedDeviceUuidsValue2.map(function (item13) {
          return componentInstance7.deviceMap[item13];
        }).filter(Boolean).map(function (item14) {
          return item14.name;
        });
      this.form.device_uuids = getSelectedDeviceUuidsValue2;
      this.form.device_names = derivedList3;
      this.form.device_uuid = getSelectedDeviceUuidsValue2[0] || "";
      this.form.device_name = derivedList3[0] || "";
      this.form.target_uuid = getSelectedDeviceUuidsValue2[0] || "";
      this.form.target_name = derivedList3.join(", ");
      this.form.archive_uuid = "";
      this.form.archive_name = "";
    },
    syncRepairArchive: function (cellValue) {
      var findValue5 = this.archives.find(function (item15) {
        return item15.uuid === cellValue;
      });
      this.form.archive_uuid = findValue5 ? findValue5.uuid : "";
      this.form.archive_name = findValue5 ? findValue5.device_name : "";
      this.form.target_uuid = findValue5 ? findValue5.uuid : "";
      this.form.target_name = findValue5 ? findValue5.device_name : "";
      this.form.device_uuid = findValue5 ? findValue5.device_uuid : "";
      this.form.device_name = findValue5 ? findValue5.device_name : "";
      this.form.device_uuids = findValue5 && findValue5.device_uuid ? [findValue5.device_uuid] : [];
      this.form.device_names = findValue5 && findValue5.device_name ? [findValue5.device_name] : [];
      this.repairTreeKeys = [];
    },
    parseImages: function (rowValue) {
      if (Array.isArray(rowValue)) return rowValue;
      if (!rowValue) return [];
      try {
        var parsedData = JSON.parse(rowValue);
        return Array.isArray(parsedData) ? parsedData : [];
      } catch (localValue) {
        return [];
      }
    },
    beforeRepairUpload: function (record) {
      var componentInstance8 = this,
        normalizedText = String(record.type || "").toLowerCase(),
        popValue = String(record.name || "").toLowerCase().split(".").pop();
      if (!["image/jpeg", "image/png"].includes(normalizedText) && !["jpg", "jpeg", "png"].includes(popValue)) return this.$message.error(this.$t("maintenance.repair.invalidImageType")), false;
      if (record.size > 5242880) return this.$message.error(this.$t("maintenance.repair.invalidImageSize")), false;
      if (this.form.images.length >= 5) return this.$message.warning(this.$t("maintenance.repair.maxImages")), false;
      var fileReaderInstance = new FileReader();
      return fileReaderInstance.onload = function (event) {
        componentInstance8.form.images.length < 5 && componentInstance8.form.images.push({
          name: record.name,
          url: event.target.result
        });
      }, fileReaderInstance.onerror = function () {
        return componentInstance8.$message.error(componentInstance8.$t("maintenance.repair.imageReadFailed"));
      }, fileReaderInstance.readAsDataURL(record), false;
    },
    removeRepairImage: function (payloadValue) {
      this.form.images.splice(payloadValue, 1);
    },
    decorateDeviceTree: function (valueA) {
      var componentInstance9 = this;
      return (valueA || []).map(function (item16) {
        return extendsHelper(extendsHelper({}, item16), {}, {
          children: componentInstance9.decorateDeviceTree(item16.children)
        });
      });
    },
    getSelectedDeviceUuids: function (valueB) {
      var valueSet = new Set(Array.isArray(valueB) ? valueB : []),
        itemList2 = [],
        resultRecord2 = {},
        handleAction2 = function (valueC) {
          (valueC || []).forEach(function (item17) {
            (item17.value || {}).type === 1 && item17.key && !resultRecord2[item17.key] && (resultRecord2[item17.key] = true, itemList2.push(item17.key));
            handleAction2(item17.children);
          });
        },
        handleAction3 = function (valueD) {
          (valueD || []).forEach(function (item18) {
            valueSet.has(item18.key) && (item18.value && item18.value.type === 1 ? resultRecord2[item18.key] || (resultRecord2[item18.key] = true, itemList2.push(item18.key)) : handleAction2(item18.children));
            handleAction3(item18.children);
          });
        };
      return handleAction3(this.deviceTree), itemList2;
    },
    parseList: function (valueE) {
      if (Array.isArray(valueE)) return valueE;
      if (!valueE) return [];
      try {
        var parsedData2 = JSON.parse(valueE);
        return Array.isArray(parsedData2) ? parsedData2 : [valueE];
      } catch (localValue2) {
        return String(valueE).split(",").map(function (item19) {
          return item19.trim();
        }).filter(Boolean);
      }
    },
    datePickerValue: function (valueF) {
      return valueF ? computedValue.a(valueF, "YYYY-MM-DD") : null;
    },
    onDateChange: function (valueG, formatValue) {
      this.form[valueG] = formatValue ? formatValue.format("YYYY-MM-DD") : "";
      "start_date" !== valueG || this.form.next_date || (this.form.next_date = this.form.start_date);
    },
    save: function () {
      var componentInstance10 = this;
      if (("plan" !== this.mode || this.validatePlan()) && ("repair" !== this.mode || this.validateRepair())) {
        var localValue3;
        this.saving = true;
        "plan" === this.mode && (localValue3 = this.editing ? maintenanceApi.actiona.planEdit : maintenanceApi.actiona.planAdd);
        "repair" === this.mode && (localValue3 = maintenanceApi.actiona.repairAdd);
        "workOrder" === this.mode && (localValue3 = maintenanceApi.actiona.workOrderEdit);
        "myWorkOrder" === this.mode && (localValue3 = maintenanceApi.actiona.myWorkOrderEdit);
        "archive" === this.mode && (localValue3 = this.editing ? maintenanceApi.actiona.archiveEdit : maintenanceApi.actiona.archiveAdd);
        "plan" === this.mode && (this.form.next_date = this.form.start_date, this.form.cycle_type = "".concat(this.form.cycle_value).concat(this.form.cycle_unit));
        var computedValue4 = extendsHelper({}, this.form);
        "plan" === this.mode && (computedValue4.device_uuids = JSON.stringify(this.form.device_uuids || []), computedValue4.device_names = JSON.stringify(this.form.device_names || []));
        "repair" === this.mode && (computedValue4.alarm_id = this.form.alarm_id ? Number(this.form.alarm_id) : 0, computedValue4.device_uuids = JSON.stringify(this.form.device_uuids || []), computedValue4.device_names = JSON.stringify(this.form.device_names || []), computedValue4.images = JSON.stringify(this.form.images || []));
        localValue3(computedValue4).then(function () {
          componentInstance10.$message.success(componentInstance10.$t("maintenance.saveSuccess"));
          componentInstance10.visible = false;
          componentInstance10.load();
          componentInstance10.loadStats();
        }).catch(function () {
          componentInstance10.$message.error(componentInstance10.$t("maintenance.saveFailed"));
        }).finally(function () {
          componentInstance10.saving = false;
        });
      }
    },
    validatePlan: function () {
      var selectedValue16 = "device_list" === this.form.target_type ? this.form.device_uuids && this.form.device_uuids.length > 0 : this.form.target_uuid;
      return this.form.title && selectedValue16 && this.form.start_date ? !(!this.form.cycle_value || this.form.cycle_value < 1) || (this.$message.warning(this.$t("maintenance.plan.invalidCycle")), false) : (this.$message.warning(this.$t("maintenance.plan.requiredFields")), false);
    },
    validateRepair: function () {
      return !!(("device_archive" === this.form.target_type ? Boolean(this.form.target_uuid) : Boolean(this.form.device_uuids && this.form.device_uuids.length)) && String(this.form.title || "").trim() && String(this.form.description || "").trim() && String(this.form.reporter_name || "").trim()) || (this.$message.warning(this.$t("maintenance.repair.requiredFields")), false);
    },
    remove: function (recordData) {
      var localValue4,
        componentInstance11 = this;
      "plan" === this.mode && (localValue4 = maintenanceApi.actiona.planDelete);
      "repair" === this.mode && (localValue4 = maintenanceApi.actiona.repairDelete);
      "workOrder" === this.mode && (localValue4 = maintenanceApi.actiona.workOrderDelete);
      "archive" === this.mode && (localValue4 = maintenanceApi.actiona.archiveDelete);
      localValue4({
        uuid: recordData.uuid
      }).then(function (response3) {
        var selectedValue17 = response3 && response3.data ? Number(response3.data.code) : -1;
        if (![0, 200].includes(selectedValue17)) throw new Error("maintenance delete failed");
        componentInstance11.$message.success(componentInstance11.$t("maintenance.deleteSuccess"));
        componentInstance11.load();
        componentInstance11.loadStats();
      }).catch(function () {
        componentInstance11.$message.error(componentInstance11.$t("maintenance.deleteFailed"));
      });
    },
    canDeleteRecord: function (workOrderUuidValue) {
      return !!this.canDelete && ("repair" !== this.mode || !workOrderUuidValue.work_order_uuid);
    },
    createOrder: function (recordItem) {
      var componentInstance12 = this;
      this.$confirm({
        title: this.$t("maintenance.createOrder"),
        content: this.$t("maintenance.confirmCreateOrder"),
        onOk: function () {
          return maintenanceApi.actiona.repairCreateOrder({
            uuid: recordItem.uuid
          }).then(function () {
            componentInstance12.$message.success(componentInstance12.$t("maintenance.orderCreated"));
            componentInstance12.load();
            componentInstance12.loadStats();
          }).catch(function () {
            componentInstance12.$message.error(componentInstance12.$t("maintenance.createOrderFailed"));
          });
        }
      });
    },
    alarmSummary: function (alarmsValue) {
      var componentInstance13 = this;
      return (Array.isArray(alarmsValue && alarmsValue.alarms) ? alarmsValue.alarms : alarmsValue && alarmsValue.alarms ? [alarmsValue.alarms] : []).map(function (item20) {
        return item20 && "object" === typeofValue(item20) ? componentInstance13.translateMaintenanceText(item20.alarm_name || item20.alarm_message || item20.name || item20.message || item20.title) : componentInstance13.translateMaintenanceText(item20);
      }).filter(Boolean).join(", ");
    },
    dispatcherLabel: function (valueH) {
      return valueH ? "system" === valueH ? this.$t("maintenance.dispatcher.system") : valueH : "-";
    },
    translateMaintenanceText: function (valueJ) {
      var extractMaintenanceTextValue = this.extractMaintenanceText(valueJ);
      return extractMaintenanceTextValue ? this.$te(extractMaintenanceTextValue) && this.extractMaintenanceText(this.$t(extractMaintenanceTextValue)) || extractMaintenanceTextValue : "";
    },
    extractMaintenanceText: function (mapValue) {
      var componentInstance14 = this;
      if (null == mapValue) return "";
      if ("string" == typeof mapValue || "number" == typeof mapValue || "boolean" == typeof mapValue) return String(mapValue);
      if (Array.isArray(mapValue)) return mapValue.map(function (item21) {
        return componentInstance14.extractMaintenanceText(item21);
      }).filter(Boolean).join(", ");
      if ("object" === typeofValue(mapValue)) for (var numericValue = 0, itemList3 = [this.mode, "name", "title", "label", "message", "text", "value", "alarm_name", "alarm_message"]; numericValue < itemList3.length; numericValue++) {
        var numericValueValue = itemList3[numericValue];
        if (Object.prototype.hasOwnProperty.call(mapValue, numericValueValue)) {
          var extractMaintenanceTextValue2 = this.extractMaintenanceText(mapValue[numericValueValue]);
          if (extractMaintenanceTextValue2) return extractMaintenanceTextValue2;
        }
      }
      return "";
    },
    statusLabel: function (valueK) {
      var findValue6 = this.statusOptions.find(function (item22) {
        return item22.value === valueK;
      });
      return findValue6 ? findValue6.label : valueK;
    },
    cycleLabel: function (valueL) {
      return this.$t("maintenance.cycle.".concat(valueL));
    },
    planCycleLabel: function (cycleValueValue) {
      if (!cycleValueValue) return "";
      var selectedValue18 = cycleValueValue.cycle_value || 0,
        selectedValue19 = cycleValueValue.cycle_unit || "day";
      return "".concat(selectedValue18, " ").concat(this.$t("maintenance.units.".concat(selectedValue19)));
    },
    statusColor: function (valueM) {
      return {
        active: "green",
        assigned: "blue",
        in_progress: "orange",
        closed: "green",
        paused: "orange",
        pending: "gold",
        disabled: "grey",
        scrapped: "red"
      }[valueM] || "blue";
    },
    priorityLabel: function (valueN) {
      return this.$t("maintenance.priority.".concat(valueN));
    },
    priorityColor: function (valueP) {
      return {
        low: "green",
        medium: "orange",
        high: "red"
      }[valueP] || "blue";
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-6b2ec940.css */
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
  -webkit-animation: nprogress-spinner-d872e492 0.4s linear infinite;
  animation: nprogress-spinner-d872e492 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-d872e492 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-d872e492 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.ds-page {
  --ds-primary: #13c2c2;
  --ds-primary-deep: #0e9c9c;
  --ds-primary-soft: #e8fafa;
  --ds-text: rgba(0, 0, 0, 0.88);
  --ds-text-2: rgba(0, 0, 0, 0.5);
  --ds-text-3: rgba(0, 0, 0, 0.32);
  --ds-border: #e8eef0;
  --ds-bg-subtle: #f6fafb;
  --ds-shadow: 0 1px 2px rgba(14, 156, 156, 0.04), 0 8px 22px rgba(14, 156, 156, 0.05);
  position: relative;
  z-index: 99;
  min-height: calc(100vh - 142px);
  padding: 2px 16px 20px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  background: transparent;
}
.ds-inner {
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ds-inner,
.ds-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 16px;
}
.ds-head {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  padding: 2px 2px 0;
}
.ds-head-main {
  min-width: 0;
}
.ds-crumb {
  font-size: 12px;
  color: var(--ds-text-3);
  margin-bottom: 4px;
}
.ds-crumb b {
  color: var(--ds-text-2);
  font-weight: 600;
}
.ds-title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.35;
  color: var(--ds-text);
}
.ds-head-side {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
}
.ds-clock {
  font-size: 12px;
  color: var(--ds-text-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ds-status {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 13px;
  border: 1px solid rgba(19, 194, 194, 0.28);
  border-radius: 16px;
  background: -webkit-gradient(linear, left top, left bottom, from(#ffffff), to(var(--ds-primary-soft)));
  background: linear-gradient(180deg, #ffffff, var(--ds-primary-soft));
  font-size: 12px;
  font-weight: 600;
  color: var(--ds-primary-deep);
  white-space: nowrap;
}
.ds-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ds-primary);
  -webkit-animation: ds-pulse-d872e492 1.8s ease-in-out infinite;
  animation: ds-pulse-d872e492 1.8s ease-in-out infinite;
}
@-webkit-keyframes ds-pulse-d872e492 {
  0%,
  to {
    -webkit-box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
    box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
  }
  50% {
    -webkit-box-shadow: 0 0 0 6px rgba(19, 194, 194, 0);
    box-shadow: 0 0 0 6px rgba(19, 194, 194, 0);
  }
}
@keyframes ds-pulse-d872e492 {
  0%,
  to {
    -webkit-box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
    box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
  }
  50% {
    -webkit-box-shadow: 0 0 0 6px rgba(19, 194, 194, 0);
    box-shadow: 0 0 0 6px rgba(19, 194, 194, 0);
  }
}
.ds-kpis {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px;
}
.ds-kpi {
  position: relative;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 10px;
  padding: 15px 15px 13px;
  border: 1px solid var(--ds-border);
  border-radius: 11px;
  background: #fff;
  -webkit-box-shadow: var(--ds-shadow);
  box-shadow: var(--ds-shadow);
  overflow: hidden;
}
.ds-kpi:after {
  content: "";
  position: absolute;
  right: -18px;
  top: -18px;
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: var(--ds-primary-soft);
  opacity: 0.55;
}
.ds-kpi-h {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  position: relative;
  z-index: 1;
}
.ds-kpi-l {
  font-size: 12px;
  font-weight: 600;
  color: var(--ds-text-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ds-kpi-ic {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--ds-primary-soft);
  color: var(--ds-primary-deep);
  font-size: 14px;
  position: relative;
  z-index: 1;
}
.ds-kpi.kpi-1 .ds-kpi-ic {
  background: rgba(22, 163, 74, 0.1);
  color: #16a34a;
}
.ds-kpi.kpi-3 .ds-kpi-ic {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}
.ds-kpi.kpi-4 .ds-kpi-ic {
  background: rgba(245, 158, 11, 0.12);
  color: #f59e0b;
}
.ds-kpi-v {
  font-size: 27px;
  font-weight: 750;
  line-height: 1.1;
  letter-spacing: -0.6px;
  color: var(--ds-text);
  font-variant-numeric: tabular-nums;
  position: relative;
  z-index: 1;
}
.ds-kpi-v small {
  margin-left: 3px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ds-text-3);
}
.ds-kpi-f {
  font-size: 11.5px;
  color: var(--ds-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  position: relative;
  z-index: 1;
}
.ds-kpi-f .ft-ok {
  color: #16a34a;
  font-weight: 700;
}
.ds-kpi-f .ft-down {
  color: #ef4444;
  font-weight: 700;
}
.ds-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.ds-grid2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.ds-card {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  padding: 16px 18px;
  border: 1px solid var(--ds-border);
  border-radius: 12px;
  background: #fff;
  -webkit-box-shadow: var(--ds-shadow);
  box-shadow: var(--ds-shadow);
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  -webkit-transition: -webkit-box-shadow 0.18s;
  transition: -webkit-box-shadow 0.18s;
  transition: box-shadow 0.18s;
  transition: box-shadow 0.18s, -webkit-box-shadow 0.18s;
}
.ds-card:hover {
  -webkit-box-shadow: 0 8px 24px rgba(14, 156, 156, 0.1);
  box-shadow: 0 8px 24px rgba(14, 156, 156, 0.1);
}
.ds-card-h {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  min-height: 22px;
}
.ds-card-h b {
  font-size: 14px;
  font-weight: 700;
  color: var(--ds-text);
}
.ds-card-h > span {
  font-size: 11.5px;
  color: var(--ds-text-3);
}
.ds-card-b {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
}
.ds-link {
  font-size: 11.5px;
  color: var(--ds-primary-deep);
  cursor: pointer;
  text-decoration: none;
}
.ds-link:hover {
  color: var(--ds-primary);
}
.ds-empty {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-height: 180px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  font-size: 12px;
  color: var(--ds-text-3);
}
.ds-donut-wrap {
  position: relative;
  width: 150px;
  height: 150px;
  margin: 2px auto 0;
}
.ds-donut {
  width: 150px;
  height: 150px;
}
.ds-donut-c {
  position: absolute;
  inset: 0;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  pointer-events: none;
}
.ds-donut-c b {
  font-size: 26px;
  font-weight: 700;
  line-height: 1;
  color: var(--ds-text);
  font-variant-numeric: tabular-nums;
}
.ds-donut-c span {
  margin-top: 6px;
  font-size: 11px;
  color: var(--ds-text-3);
}
.ds-dev-lg {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  gap: 22px;
  font-size: 12px;
  color: var(--ds-text-2);
}
.ds-dev-lg div {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
}
.ds-dev-lg b {
  color: var(--ds-text);
}
.lg-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  display: inline-block;
}
.lg-dot.on {
  background: #13c2c2;
}
.lg-dot.off {
  background: #f59e0b;
}
.lg-dot.cyan {
  background: #08979c;
}
.ds-mini-hr {
  height: 1px;
  background: var(--ds-border);
}
.ds-res {
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ds-res,
.ds-res-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 10px;
}
.ds-res-row {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  font-size: 12px;
  color: var(--ds-text-2);
}
.ds-res-row > span {
  width: 40px;
  -ms-flex-negative: 0;
  flex-shrink: 0;
}
.ds-res-row > b {
  width: 38px;
  text-align: right;
  color: var(--ds-text);
  font-variant-numeric: tabular-nums;
}
.ds-res-bar {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  height: 7px;
  border-radius: 4px;
  background: #eef1f3;
  overflow: hidden;
}
.ds-res-bar i {
  display: block;
  height: 100%;
  border-radius: 4px;
  background: #13c2c2;
  -webkit-transition: width 0.4s;
  transition: width 0.4s;
}
.ds-res-bar i.g {
  background: #08979c;
}
.ds-res-bar i.o {
  background: #f59e0b;
}
.ds-chart-wrap {
  position: relative;
  min-height: 260px;
}
.ds-trend {
  width: 100%;
  height: 240px;
  border-radius: 8px;
  background: -webkit-gradient(
    linear,
    left top,
    left bottom,
    from(rgba(246, 250, 251, 0.7)),
    to(rgba(255, 255, 255, 0))
  );
  background: linear-gradient(180deg, rgba(246, 250, 251, 0.7), rgba(255, 255, 255, 0));
}
.ds-lg2 {
  position: absolute;
  left: 12px;
  bottom: 0;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 18px;
  font-size: 11.5px;
  color: var(--ds-text-2);
}
.ds-lg2 span {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
}
.ds-plist {
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 14px;
}
.ds-plist,
.ds-pi {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
}
.ds-pi {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 4px;
  border-radius: 8px;
  -webkit-transition: background 0.15s;
  transition: background 0.15s;
}
.ds-pi:hover {
  background: var(--ds-bg-subtle);
}
.ds-pi-ic {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  font-size: 15px;
  background: #e8fafa;
  color: #0e9c9c;
}
.ds-pi-ic.pi-1 {
  background: rgba(54, 207, 201, 0.12);
  color: #0fb9b1;
}
.ds-pi-ic.pi-2 {
  background: rgba(245, 158, 11, 0.12);
  color: #f59e0b;
}
.ds-pi-ic.pi-3 {
  background: rgba(167, 139, 250, 0.12);
  color: #a78bfa;
}
.ds-pi-main {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 0;
}
.ds-pi-t {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 7px;
}
.ds-pi-t b {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ds-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ds-pi-t span {
  font-size: 12px;
  font-weight: 700;
  color: var(--ds-primary-deep);
}
.ds-pi-sub {
  font-size: 11px;
  color: var(--ds-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ds-pi-sub em {
  font-style: normal;
}
.ds-pi-t span {
  font-size: 11px;
  font-weight: 600;
  padding: 1px 7px;
  border-radius: 9px;
  background: #e8fafa;
  color: #0e9c9c;
}
.ds-pi-t span.st-in_progress {
  background: #e6f7ff;
  color: #1677ff;
}
.ds-pi-t span.st-paused {
  background: #fff7e6;
  color: #d46b08;
}
.ds-pi-t span.st-assigned,
.ds-pi-t span.st-pending {
  background: #f5f5f5;
  color: #8c8c8c;
}
.ds-alist {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ds-arow {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  min-height: 52px;
  padding: 8px 4px;
  border-top: 1px dashed var(--ds-border);
  cursor: pointer;
  -webkit-transition: background 0.15s;
  transition: background 0.15s;
}
.ds-arow:hover {
  background: var(--ds-bg-subtle);
}
.ds-arow:first-child {
  border-top: 0;
}
.ds-lv {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  min-width: 40px;
  height: 22px;
  padding: 0 8px;
  border-radius: 11px;
  font-size: 11px;
  font-weight: 700;
}
.ds-lv.lv0 {
  background: #e6f7ff;
  color: #1890ff;
}
.ds-lv.lv1 {
  background: #f0f5ff;
  color: #2f54eb;
}
.ds-lv.lv2 {
  background: #fff7e6;
  color: #d46b08;
}
.ds-lv.lv3 {
  background: #fff2e8;
  color: #d4380d;
}
.ds-lv.lv4 {
  background: #fff1f0;
  color: #cf1322;
}
.ds-a-main {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  color: var(--ds-text);
}
.ds-a-main b {
  font-weight: 600;
}
.ds-a-main span {
  color: var(--ds-text-2);
}
.ds-a-dev {
  margin-top: 3px;
  font-size: 11px;
  color: var(--ds-text-3);
}
.ds-a-time {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  font-size: 11.5px;
  color: var(--ds-text-3);
  font-variant-numeric: tabular-nums;
}
.ds-quick {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  -ms-flex-line-pack: center;
  align-content: center;
}
.ds-qi {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 7px;
  padding: 16px 6px;
  border: 1px solid var(--ds-border);
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
  text-align: center;
  -webkit-transition: border-color 0.18s, -webkit-transform 0.18s, -webkit-box-shadow 0.18s;
  transition: border-color 0.18s, -webkit-transform 0.18s, -webkit-box-shadow 0.18s;
  transition: transform 0.18s, border-color 0.18s, box-shadow 0.18s;
  transition: transform 0.18s, border-color 0.18s, box-shadow 0.18s, -webkit-transform 0.18s, -webkit-box-shadow 0.18s;
}
.ds-qi:hover {
  -webkit-transform: translateY(-2px);
  transform: translateY(-2px);
  border-color: rgba(19, 194, 194, 0.42);
  -webkit-box-shadow: 0 6px 16px rgba(14, 156, 156, 0.1);
  box-shadow: 0 6px 16px rgba(14, 156, 156, 0.1);
}
.ds-qi b {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ds-text);
}
.ds-qi span {
  font-size: 11px;
  color: var(--ds-text-3);
}
.ds-qi-ic {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  font-size: 18px;
  background: #e8fafa;
  color: #0e9c9c;
}
.ds-qi-ic.qi-1 {
  background: rgba(167, 139, 250, 0.12);
  color: #a78bfa;
}
.ds-qi-ic.qi-2 {
  background: rgba(22, 163, 74, 0.1);
  color: #16a34a;
}
.ds-qi-ic.qi-3 {
  background: rgba(245, 158, 11, 0.13);
  color: #f59e0b;
}
.ds-runtime-sec {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 10px;
}
.ds-collapse-bar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 8px 12px;
  border: 1px solid var(--ds-border);
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
}
.ds-collapse-bar b {
  font-size: 13px;
  font-weight: 700;
  color: var(--ds-text);
}
.ds-collapse-bar span {
  font-size: 11.5px;
  color: var(--ds-text-3);
}
.ds-collapse-bar:hover {
  border-color: rgba(19, 194, 194, 0.42);
}
.ds-runtime-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  -webkit-column-gap: 36px;
  -moz-column-gap: 36px;
  column-gap: 36px;
}
.ds-runtime-col {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ds-runtime-col .ds-meta-row,
.ds-runtime .ds-meta-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  min-height: 32px;
  font-size: 12px;
  border-top: 1px dashed var(--ds-border);
}
.ds-runtime-col .ds-meta-row:first-child,
.ds-runtime .ds-meta-row:first-child {
  border-top: 0;
}
.ds-runtime-col .ds-meta-row span,
.ds-runtime .ds-meta-row span {
  color: var(--ds-text-2);
  white-space: nowrap;
}
.ds-runtime-col .ds-meta-row b,
.ds-runtime .ds-meta-row b {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ds-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
@media screen and (max-width: 1440px) {
  .ds-kpis {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .ds-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media screen and (max-width: 1180px) {
  .ds-page {
    padding: 0 12px 16px;
  }
  .ds-grid2,
  .ds-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .ds-runtime-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    -webkit-column-gap: 24px;
    -moz-column-gap: 24px;
    column-gap: 24px;
  }
}
@media screen and (max-width: 768px) {
  .ds-kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ds-runtime-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .ds-head-side {
    width: 100%;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }
  .ds-title {
    font-size: 19px;
  }
  .ds-kpi-v {
    font-size: 24px;
  }
  .ds-quick {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-0cf8d0db.css */
.maintenance-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.maintenance-summary {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}
.maintenance-summary-item {
  padding: 12px 16px;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  background: #fff;
}
.maintenance-summary-label {
  color: #8c8c8c;
  font-size: 12px;
}
.maintenance-summary-value {
  margin-top: 4px;
  color: #262626;
  font-size: 24px;
  font-weight: 600;
  line-height: 30px;
}
.maintenance-summary-value.is-pending_repairs {
  color: #d48806;
}
.maintenance-summary-value.is-open_orders {
  color: #1890ff;
}
.maintenance-summary-value.is-overdue_plans {
  color: #cf1322;
}
.maintenance-unit-control {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 8px;
}
.maintenance-unit-control .ant-input-number {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
}
.maintenance-unit-control .ant-select {
  width: 108px;
}
.maintenance-drawer-footer {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 100%;
  padding: 10px 24px;
  text-align: right;
  background: #fff;
  border-top: 1px solid #e8e8e8;
}
.maintenance-drawer-footer .ant-btn + .ant-btn {
  margin-left: 8px;
}
.repair-description-counter {
  color: #8c8c8c;
  font-size: 12px;
  line-height: 20px;
  text-align: right;
}
.repair-upload-list {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 8px;
}
.repair-image-item,
.repair-upload-entry {
  position: relative;
  width: 96px;
  height: 96px;
  border: 1px dashed #d9d9d9;
  border-radius: 2px;
  background: #fafafa;
}
.repair-upload-entry {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  color: #8c8c8c;
  font-size: 28px;
}
.repair-image-item {
  overflow: hidden;
}
.repair-image-item img {
  width: 100%;
  height: 100%;
  -o-object-fit: cover;
  object-fit: cover;
}
.repair-image-remove {
  position: absolute;
  top: 2px;
  right: 2px;
  padding: 0;
  color: #fff;
  line-height: 20px;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
}
.repair-upload-tip {
  margin-top: 8px;
  color: #8c8c8c;
  font-size: 12px;
  line-height: 20px;
}
.danger-link {
  color: #f5222d;
}
</style>
