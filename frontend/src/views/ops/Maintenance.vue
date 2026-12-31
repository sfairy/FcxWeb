<template>
<a-card :title="title" :bordered="false">
  <div class="maintenance-toolbar">
    <template v-if="'plan'===mode">
      <a-select style="width: 180px" :value="organization.uuid" disabled="" :placeholder="$t('maintenance.plan.selectOrganization')">
        <template v-if="organization.uuid">
          <a-select-option :value="organization.uuid">
            {{ organization.name }}</a-select-option>
          </template>
        </a-select>
      </template>
      <template v-if="'plan'===mode">
        <a-select style="width: 160px" allow-clear="" :placeholder="$t('maintenance.plan.allTypes')" v-model="planTargetType" @change="load">
          <a-select-option value="device_list">
            {{ $t('maintenance.plan.deviceList') }}</a-select-option>
            <a-select-option value="device_archive">
              {{ $t('maintenance.plan.deviceArchive') }}</a-select-option>
            </a-select>
          </template>
          <a-input-search style="width: 260px" :placeholder="$t('maintenance.searchPlaceholder')" v-model="keyword" @search="load">
          </a-input-search>
          <a-select style="width: 150px" allow-clear="" :placeholder="$t('maintenance.statusPlaceholder')" v-model="status" @change="load">
            <template v-for="item in statusOptions">
              <a-select-option :value="item.value" :key="item.value">
                {{ item.label }}</a-select-option>
              </template>
            </a-select>
            <template v-if="canCreate">
              <a-button type="primary" icon="plus" @click="openCreate">
                {{ createText }}</a-button>
              </template>
              <a-button icon="reload" @click="load">
                {{ $t('maintenance.refresh') }}</a-button>
              </div>
              <div class="maintenance-summary">
                <template v-for="item in summaryItems">
                  <div class="maintenance-summary-item" :key="item.key">
                    <div class="maintenance-summary-label">
                      {{ item.label }}</div>
                      <div class="maintenance-summary-value" :class="'is-'.concat(item.key)">
                        {{ stats[item.key]||0 }}</div>
                      </div>
                    </template>
                  </div>
                  <a-table :loading="loading" :columns="columns" :data-source="dataList" :row-key="function(value){return value.uuid;}" :pagination="{pageSize:10}" size="middle">
                    <template #status="slotScope">
                      <a-tag :color="statusColor(slotScope)">
                        {{ statusLabel(slotScope) }}</a-tag>
                      </template>
                      <template #priority="slotScope">
                        <a-tag :color="priorityColor(slotScope)">
                          {{ priorityLabel(slotScope) }}</a-tag>
                        </template>
                        <template #maintenanceTitle="slotScope">
                          {{ translateMaintenanceText(slotScope) }}</template>
                          <template #planCycle="slotScope, slotData">
                            {{ planCycleLabel(slotData) }}</template>
                            <template #alarms="slotScope, slotData">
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
                                  {{ dispatcherLabel(slotScope) }}</template>
                                  <template #actions="slotScope">
                                    <template v-if="canEdit">
                                      <a-button type="link" size="small" @click="openEdit(slotScope)">
                                        {{ $t('maintenance.edit') }}</a-button>
                                      </template>
                                      <template v-if="'repair'===mode&amp;&amp;canCreateOrder&amp;&amp;!slotScope.work_order_uuid">
                                        <a-button type="link" size="small" @click="createOrder(slotScope)">
                                          {{ $t('maintenance.createOrder') }}</a-button>
                                        </template>
                                        <template v-else>
                                          <template v-if="'repair'===mode&amp;&amp;slotScope.work_order_uuid">
                                            <span class="maintenance-order-created">
                                              {{ $t('maintenance.orderCreated') }}</span>
                                            </template>
                                          </template>
                                          <template v-if="canDeleteRecord(slotScope)">
                                            <a-popconfirm :title="$t('maintenance.deleteConfirm')" @confirm="remove(slotScope)">
                                              <a-button class="danger-link" type="link" size="small">
                                                {{ $t('maintenance.delete') }}</a-button>
                                              </a-popconfirm>
                                            </template>
                                          </template>
                                        </a-table>
                                        <template v-if="'plan'===mode">
                                          <a-drawer :title="editing?$t('maintenance.edit'):$t('maintenance.plan.create')" :visible="visible" width="560" :mask-closable="false" @close="(event) => { visible=false; }">
                                            <a-form-model :model="form" :label-col="{span:7}" :wrapper-col="{span:16}">
                                              <a-form-model-item :label="$t('maintenance.plan.planName')" required="">
                                                <a-input v-model="form.title">
                                                </a-input>
                                              </a-form-model-item>
                                              <a-form-model-item :label="$t('maintenance.plan.target')" required="">
                                                <a-radio-group v-model="form.target_type" @change="onPlanTargetTypeChange">
                                                  <a-radio value="device_list">
                                                    {{ $t('maintenance.plan.deviceList') }}</a-radio>
                                                    <a-radio value="device_archive">
                                                      {{ $t('maintenance.plan.deviceArchive') }}</a-radio>
                                                    </a-radio-group>
                                                  </a-form-model-item>
                                                  <template v-if="'device_list'===form.target_type">
                                                    <a-form-model-item :label="$t('maintenance.plan.deviceName')" required="">
                                                      <a-tree-select style="width: 100%" show-search="" tree-checkable="" allow-clear="" :placeholder="$t('maintenance.plan.selectDevice')" :tree-data="deviceTree" :replace-fields="{value:'key',title:'text',children:'children'}" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" tree-default-expand-all="" tree-node-filter-prop="title" v-model="planTreeKeys" @change="syncPlanTargets">
                                                      </a-tree-select>
                                                    </a-form-model-item>
                                                  </template>
                                                  <template v-else>
                                                    <a-form-model-item :label="$t('maintenance.plan.deviceArchive')" required="">
                                                      <a-select style="width: 100%" show-search="" allow-clear="" :placeholder="$t('maintenance.plan.selectArchive')" v-model="form.target_uuid" @change="syncPlanTarget">
                                                        <template v-for="item in archives">
                                                          <a-select-option :value="item.uuid" :key="item.uuid">
                                                            {{ item.device_name }}</a-select-option>
                                                          </template>
                                                        </a-select>
                                                      </a-form-model-item>
                                                    </template>
                                                    <a-form-model-item :label="$t('maintenance.plan.warrantyTime')" required="">
                                                      <div class="maintenance-unit-control">
                                                        <a-input-number :min="0" v-model="form.warranty_value">
                                                        </a-input-number>
                                                        <a-select v-model="form.warranty_unit">
                                                          <template v-for="item in maintenanceUnits">
                                                            <a-select-option :value="item.value" :key="item.value">
                                                              {{ item.label }}</a-select-option>
                                                            </template>
                                                          </a-select>
                                                        </div>
                                                      </a-form-model-item>
                                                      <a-form-model-item :label="$t('maintenance.plan.cycle')" required="">
                                                        <div class="maintenance-unit-control">
                                                          <a-input-number :min="1" v-model="form.cycle_value">
                                                          </a-input-number>
                                                          <a-select v-model="form.cycle_unit">
                                                            <template v-for="item in maintenanceUnits">
                                                              <a-select-option :value="item.value" :key="item.value">
                                                                {{ item.label }}</a-select-option>
                                                              </template>
                                                            </a-select>
                                                          </div>
                                                        </a-form-model-item>
                                                        <a-form-model-item :label="$t('maintenance.plan.startDate')" required="">
                                                          <a-date-picker style="width: 100%" :value="datePickerValue(form.start_date)" format="YYYY-MM-DD" :placeholder="$t('maintenance.selectDate')" @change="(event) => { return onDateChange('start_date',event); }">
                                                          </a-date-picker>
                                                        </a-form-model-item>
                                                        <a-form-model-item :wrapper-col="{span:16,offset:7}">
                                                          <a-checkbox v-model="form.stop_on_expire">
                                                            {{ $t('maintenance.plan.stopOnExpire') }}</a-checkbox>
                                                          </a-form-model-item>
                                                          <a-form-model-item :label="$t('maintenance.plan.dispatchAdvance')" required="">
                                                            <div class="maintenance-unit-control">
                                                              <a-input-number :min="0" v-model="form.dispatch_advance_value">
                                                              </a-input-number>
                                                              <a-select v-model="form.dispatch_advance_unit">
                                                                <template v-for="item in maintenanceUnits">
                                                                  <a-select-option :value="item.value" :key="item.value">
                                                                    {{ item.label }}</a-select-option>
                                                                  </template>
                                                                </a-select>
                                                              </div>
                                                            </a-form-model-item>
                                                            <a-form-model-item :label="$t('maintenance.fields.status')">
                                                              <a-select style="width: 100%" v-model="form.status">
                                                                <template v-for="item in statusOptions">
                                                                  <a-select-option :value="item.value" :key="item.value">
                                                                    {{ item.label }}</a-select-option>
                                                                  </template>
                                                                </a-select>
                                                              </a-form-model-item>
                                                              <a-form-model-item :label="$t('maintenance.fields.remark')">
                                                                <a-textarea :rows="3" v-model="form.remark">
                                                                </a-textarea>
                                                              </a-form-model-item>
                                                            </a-form-model>
                                                            <div class="maintenance-drawer-footer">
                                                              <a-button @click="(event) => { visible=false; }">
                                                                {{ $t('maintenance.plan.cancel') }}</a-button>
                                                                <a-button type="primary" :loading="saving" @click="save">
                                                                  {{ $t('maintenance.plan.save') }}</a-button>
                                                                </div>
                                                              </a-drawer>
                                                            </template>
                                                            <template v-else>
                                                              <template v-if="'repair'===mode">
                                                                <a-drawer :title="$t('maintenance.repair.create')" :visible="visible" width="960" :mask-closable="false" :body-style="{paddingBottom:'72px'}" @close="(event) => { visible=false; }">
                                                                  <a-form-model :model="form" :label-col="{span:6}" :wrapper-col="{span:17}">
                                                                    <a-form-model-item :label="$t('maintenance.repair.target')" required="">
                                                                      <a-radio-group v-model="form.target_type" @change="onRepairTargetTypeChange">
                                                                        <a-radio value="device_list">
                                                                          {{ $t('maintenance.repair.deviceList') }}</a-radio>
                                                                          <a-radio value="device_archive">
                                                                            {{ $t('maintenance.repair.deviceArchive') }}</a-radio>
                                                                          </a-radio-group>
                                                                        </a-form-model-item>
                                                                        <template v-if="'device_list'===form.target_type">
                                                                          <a-form-model-item :label="$t('maintenance.repair.deviceName')" required="">
                                                                            <a-tree-select style="width: 100%" show-search="" tree-checkable="" allow-clear="" :placeholder="$t('maintenance.repair.selectDevice')" :tree-data="deviceTree" :replace-fields="{value:'key',title:'text',children:'children'}" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" tree-default-expand-all="" tree-node-filter-prop="title" v-model="repairTreeKeys" @change="syncRepairTargets">
                                                                            </a-tree-select>
                                                                          </a-form-model-item>
                                                                        </template>
                                                                        <template v-else>
                                                                          <a-form-model-item :label="$t('maintenance.repair.deviceArchive')" required="">
                                                                            <a-select style="width: 100%" show-search="" allow-clear="" :placeholder="$t('maintenance.repair.selectArchive')" v-model="form.target_uuid" @change="syncRepairArchive">
                                                                              <template v-for="item in archives">
                                                                                <a-select-option :value="item.uuid" :key="item.uuid">
                                                                                  {{ item.device_name }}</a-select-option>
                                                                                </template>
                                                                              </a-select>
                                                                            </a-form-model-item>
                                                                          </template>
                                                                          <a-form-model-item :label="$t('maintenance.fields.title')" required="">
                                                                            <a-input :max-length="250" v-model="form.title">
                                                                            </a-input>
                                                                          </a-form-model-item>
                                                                          <a-form-model-item :label="$t('maintenance.repair.description')" required="">
                                                                            <a-textarea :rows="5" :max-length="240" :placeholder="$t('maintenance.repair.descriptionPlaceholder')" v-model="form.description">
                                                                            </a-textarea>
                                                                            <div class="repair-description-counter">
                                                                              {{ (form.description||'').length }} / 240</div>
                                                                            </a-form-model-item>
                                                                            <a-form-model-item :label="$t('maintenance.repair.uploadImages')">
                                                                              <div class="repair-upload-list">
                                                                                <template v-for="(item, index) in form.images">
                                                                                  <div class="repair-image-item" :key="''.concat(item.name,'-').concat(index)">
                                                                                    <img :src="item.url" :alt="item.name"/>
                                                                                    <a-button class="repair-image-remove" type="link" icon="close-circle" @click="removeRepairImage(index)">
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
                                                                              </div>
                                                                              <div class="repair-upload-tip">
                                                                                {{ $t('maintenance.repair.uploadTip') }}</div>
                                                                              </a-form-model-item>
                                                                              <a-form-model-item :label="$t('maintenance.repair.reporter')" required="">
                                                                                <a-input :placeholder="$t('maintenance.repair.reporterPlaceholder')" v-model="form.reporter_name">
                                                                                </a-input>
                                                                              </a-form-model-item>
                                                                            </a-form-model>
                                                                            <div class="maintenance-drawer-footer">
                                                                              <a-button @click="(event) => { visible=false; }">
                                                                                {{ $t('maintenance.repair.cancel') }}</a-button>
                                                                                <a-button type="primary" :loading="saving" @click="save">
                                                                                  {{ $t('maintenance.repair.save') }}</a-button>
                                                                                </div>
                                                                              </a-drawer>
                                                                            </template>
                                                                            <template v-else>
                                                                              <a-modal :title="editing?$t('maintenance.edit'):createText" :visible="visible" :confirm-loading="saving" @ok="save" @cancel="(event) => { visible=false; }">
                                                                                <a-form-model :model="form" :label-col="{span:6}" :wrapper-col="{span:17}">
                                                                                  <template v-if="needsDevice&amp;&amp;'plan'!==mode">
                                                                                    <a-form-model-item :label="$t('maintenance.fields.device')">
                                                                                      <a-select style="width: 100%" show-search="" allow-clear="" v-model="form.device_uuid" @change="syncDevice">
                                                                                        <template v-for="item in devices">
                                                                                          <a-select-option :value="item.uuid" :key="item.uuid">
                                                                                            {{ item.name }}</a-select-option>
                                                                                          </template>
                                                                                        </a-select>
                                                                                      </a-form-model-item>
                                                                                    </template>
                                                                                    <template v-if="needsTitle">
                                                                                      <a-form-model-item :label="$t('maintenance.fields.title')">
                                                                                        <a-input v-model="form.title">
                                                                                        </a-input>
                                                                                      </a-form-model-item>
                                                                                    </template>
                                                                                    <template v-if="needsDescription">
                                                                                      <a-form-model-item :label="$t('maintenance.fields.description')">
                                                                                        <a-textarea :rows="3" v-model="form.description">
                                                                                        </a-textarea>
                                                                                      </a-form-model-item>
                                                                                    </template>
                                                                                    <template v-if="'repair'===mode">
                                                                                      <a-form-model-item :label="$t('maintenance.fields.priority')">
                                                                                        <a-select style="width: 100%" v-model="form.priority">
                                                                                          <a-select-option value="low">
                                                                                            {{ $t('maintenance.priority.low') }}</a-select-option>
                                                                                            <a-select-option value="medium">
                                                                                              {{ $t('maintenance.priority.medium') }}</a-select-option>
                                                                                              <a-select-option value="high">
                                                                                                {{ $t('maintenance.priority.high') }}</a-select-option>
                                                                                              </a-select>
                                                                                            </a-form-model-item>
                                                                                          </template>
                                                                                          <template v-if="'workOrder'===mode">
                                                                                            <a-form-model-item :label="$t('maintenance.fields.assignee')">
                                                                                              <a-select style="width: 100%" allow-clear="" v-model="form.assignee_uuid" @change="syncAssignee">
                                                                                                <template v-for="item in users">
                                                                                                  <a-select-option :value="item.uuid" :key="item.uuid">
                                                                                                    {{ item.name||item.username }}</a-select-option>
                                                                                                  </template>
                                                                                                </a-select>
                                                                                              </a-form-model-item>
                                                                                            </template>
                                                                                            <template v-if="'workOrder'===mode">
                                                                                              <a-form-model-item :label="$t('maintenance.fields.nextDate')">
                                                                                                <a-date-picker style="width: 100%" :value="datePickerValue(form.scheduled_date)" format="YYYY-MM-DD" :placeholder="$t('maintenance.selectDate')" @change="(event) => { return onDateChange('scheduled_date',event); }">
                                                                                                </a-date-picker>
                                                                                              </a-form-model-item>
                                                                                            </template>
                                                                                            <template v-if="showStatusField">
                                                                                              <a-form-model-item :label="$t('maintenance.fields.status')">
                                                                                                <a-select style="width: 100%" v-model="form.status">
                                                                                                  <template v-for="item in statusOptions">
                                                                                                    <a-select-option :value="item.value" :key="item.value">
                                                                                                      {{ item.label }}</a-select-option>
                                                                                                    </template>
                                                                                                  </a-select>
                                                                                                </a-form-model-item>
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
                                                                                                  <a-date-picker style="width: 100%" :value="datePickerValue(form.install_date)" format="YYYY-MM-DD" :placeholder="$t('maintenance.selectDate')" @change="(event) => { return onDateChange('install_date',event); }">
                                                                                                  </a-date-picker>
                                                                                                </a-form-model-item>
                                                                                                <a-form-model-item :label="$t('maintenance.fields.expireDate')">
                                                                                                  <a-date-picker style="width: 100%" :value="datePickerValue(form.expire_date)" format="YYYY-MM-DD" :placeholder="$t('maintenance.selectDate')" @change="(event) => { return onDateChange('expire_date',event); }">
                                                                                                  </a-date-picker>
                                                                                                </a-form-model-item>
                                                                                              </template>
                                                                                              <template v-if="needsRemark">
                                                                                                <a-form-model-item :label="$t('maintenance.fields.remark')">
                                                                                                  <a-textarea :rows="3" v-model="form.remark">
                                                                                                  </a-textarea>
                                                                                                </a-form-model-item>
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
import * as monitorApi from "@/api/services/MonitorApi";
import * as maintenanceApi from "@/api/services/MaintenanceApi";
import moment from "moment";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
      dataList: [],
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
      var selectedValueSecondary = this.$route.name || "";
      return "维保计划" === selectedValueSecondary ? "plan" : "维保报修" === selectedValueSecondary ? "repair" : "工单管理" === selectedValueSecondary ? "workOrder" : "我的工单" === selectedValueSecondary ? "myWorkOrder" : "archive";
    },
    title: function () {
      return this.translateMaintenanceText(this.$t("maintenance.titles.".concat(this.mode)));
    },
    createText: function () {
      return "plan" === this.mode ? this.$t("maintenance.plan.create") : "repair" === this.mode ? this.$t("maintenance.submitRepair") : this.$t("maintenance.create");
    },
    isManager: function () {
      return (this.$store.getters["account/roles"] || []).some(function (entryItem) {
        return "Admin" === entryItem || "Operator" === entryItem || "Admin" === entryItem.id || "Operator" === entryItem.id;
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
      }[this.mode].map(function (entryItemSecondary) {
        return {
          value: entryItemSecondary[0],
          label: componentInstance.$t(entryItemSecondary[1])
        };
      });
    },
    maintenanceUnits: function () {
      var componentInstanceSecondary = this;
      return ["day", "week", "month", "year"].map(function (entryItemTertiary) {
        return {
          value: entryItemTertiary,
          label: componentInstanceSecondary.$t("maintenance.units.".concat(entryItemTertiary))
        };
      });
    },
    summaryItems: function () {
      var selectedValueTertiary = "US" === String(this.$i18n && this.$i18n.locale || "").toUpperCase() ? {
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
      return Object.keys(selectedValueTertiary).map(function (entryItemQuaternary) {
        return {
          key: entryItemQuaternary,
          label: selectedValueTertiary[entryItemQuaternary]
        };
      });
    },
    deviceMap: function () {
      var resultRecord = {};
      this.devices.forEach(function (entryItemQuinary) {
        entryItemQuinary.uuid && (resultRecord[entryItemQuinary.uuid] = {
          uuid: entryItemQuinary.uuid,
          name: entryItemQuinary.name
        });
      });
      var handleAction = function (itemValue) {
        (itemValue || []).forEach(function (entryItemSenary) {
          entryItemSenary.value && entryItemSenary.value.type === 1 && entryItemSenary.key && (resultRecord[entryItemSenary.key] = {
            uuid: entryItemSenary.key,
            name: entryItemSenary.text
          });
          handleAction(entryItemSenary.children);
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
      var componentInstanceTertiary = this;
      Promise.all([maintenanceApi.actiona.options(), monitorApi.monitorTree().catch(function () {
        return {
          data: {}
        };
      })]).then(function (currentValue) {
        var computedValueSecondary = slicedToArray(currentValue, 2),
          memberValue = computedValueSecondary[0],
          memberValueSecondary = computedValueSecondary[1],
          selectedValueQuaternary = memberValue.data || {},
          selectedValueQuinary = selectedValueQuaternary.data && !Array.isArray(selectedValueQuaternary.data) ? selectedValueQuaternary.data : selectedValueQuaternary.list && !Array.isArray(selectedValueQuaternary.list) ? selectedValueQuaternary.list : selectedValueQuaternary;
        if (selectedValueQuinary) {
          componentInstanceTertiary.devices = selectedValueQuinary.devices || [];
          var selectedValueSenary = memberValueSecondary && memberValueSecondary.data ? memberValueSecondary.data : {},
            selectedValueSeptenary = selectedValueSenary.code === 0 && Array.isArray(selectedValueSenary.list) ? selectedValueSenary.list : selectedValueQuinary.device_tree || [];
          componentInstanceTertiary.deviceTree = componentInstanceTertiary.decorateDeviceTree(selectedValueSeptenary);
          componentInstanceTertiary.archives = selectedValueQuinary.archives || [];
          componentInstanceTertiary.organization = selectedValueQuinary.organization || {};
          componentInstanceTertiary.users = selectedValueQuinary.users || [];
          componentInstanceTertiary.applyAlarmPrefill(true);
        }
      });
    },
    applyAlarmPrefill: function () {
      var selectedValueOctonary = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      if ("repair" === this.mode) {
        var selectedValueNonary = this.$route.query || {},
          stringValue = String(selectedValueNonary.alarm_id || "");
        if (stringValue) {
          if ("1" === selectedValueNonary.alarm_prefill) {
            var stringValueSecondary = String(selectedValueNonary.device_uuid || ""),
              derivedList = "".concat(stringValue, ":").concat(stringValueSecondary);
            if ((selectedValueOctonary || this.alarmPrefillKey !== derivedList) && (!(selectedValueOctonary && this.form.alarm_id === stringValue && stringValueSecondary && this.form.device_uuids && this.form.device_uuids.length) || this.form.device_uuids.includes(stringValueSecondary))) {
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
                var selectedValueDenary = this.$store.getters["account/user"] || {};
                this.form.reporter_name = selectedValueDenary.name || selectedValueDenary.Name || selectedValueDenary.username || selectedValueDenary.Username || "";
              }
              if (this.form.alarm_id = stringValue, !stringValueSecondary) return this.alarmPrefillKey = derivedList, this.visible = true, void this.clearAlarmPrefillQuery(selectedValueNonary);
              var selectedValueAuxiliary = this.deviceMap[stringValueSecondary] || {
                uuid: stringValueSecondary,
                name: String(selectedValueNonary.device_name || "")
              };
              this.form.target_type = "device_list";
              this.form.target_uuid = selectedValueAuxiliary.uuid;
              this.form.target_name = selectedValueAuxiliary.name;
              this.form.device_uuid = selectedValueAuxiliary.uuid;
              this.form.device_name = selectedValueAuxiliary.name;
              this.form.device_uuids = [selectedValueAuxiliary.uuid];
              this.form.device_names = selectedValueAuxiliary.name ? [selectedValueAuxiliary.name] : [];
              this.repairTreeKeys = [selectedValueAuxiliary.uuid];
              this.alarmPrefillKey = derivedList;
              this.visible = true;
              this.clearAlarmPrefillQuery(selectedValueNonary);
            }
          } else this.clearAlarmPrefillQuery(selectedValueNonary);
        }
      }
    },
    clearAlarmPrefillQuery: function (fieldValue) {
      var computedValueTertiary = extendsHelper({}, fieldValue);
      delete computedValueTertiary.alarm_id;
      delete computedValueTertiary.device_uuid;
      delete computedValueTertiary.device_name;
      delete computedValueTertiary.alarm_prefill;
      this.$router.replace({
        path: this.$route.path,
        query: computedValueTertiary
      });
    },
    load: function () {
      var componentInstanceQuaternary = this;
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
        var selectedValueAlternate = response.data || {};
        componentInstanceQuaternary.dataList = selectedValueAlternate.list || selectedValueAlternate.data || [];
      }).finally(function () {
        componentInstanceQuaternary.loading = false;
      });
    },
    loadStats: function () {
      var componentInstanceQuinary = this;
      maintenanceApi.actiona.stats().then(function (responseSecondary) {
        var selectedValueBackup = responseSecondary.data || {},
          selectedValueCached = selectedValueBackup.data && !Array.isArray(selectedValueBackup.data) ? selectedValueBackup.data : selectedValueBackup;
        componentInstanceQuinary.stats = extendsHelper(extendsHelper({}, componentInstanceQuinary.stats), selectedValueCached || {});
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
        var selectedValueCandidate = this.$store.getters["account/user"] || {};
        this.form.reporter_name = selectedValueCandidate.name || selectedValueCandidate.Name || selectedValueCandidate.username || selectedValueCandidate.Username || "";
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
      var findValue = this.devices.find(function (entryItemSeptenary) {
        return entryItemSeptenary.uuid === entryValue;
      });
      this.form.device_name = findValue ? findValue.name : "";
    },
    syncAssignee: function (dataValue) {
      var findValueSecondary = this.users.find(function (entryItemOctonary) {
        return entryItemOctonary.uuid === dataValue;
      });
      this.form.assignee_name = findValueSecondary ? findValueSecondary.name || findValueSecondary.username : "";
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
        var findValueTertiary = this.archives.find(function (entryItemNonary) {
          return entryItemNonary.uuid === optionValue;
        });
        this.form.archive_uuid = findValueTertiary ? findValueTertiary.uuid : "";
        this.form.archive_name = findValueTertiary ? findValueTertiary.device_name : "";
        this.form.target_name = findValueTertiary ? findValueTertiary.device_name : "";
        this.form.device_uuid = findValueTertiary ? findValueTertiary.device_uuid : "";
        this.form.device_name = findValueTertiary ? findValueTertiary.device_name : "";
      } else {
        var findValueQuaternary = this.devices.find(function (entryItemDenary) {
          return entryItemDenary.uuid === optionValue;
        });
        this.form.device_uuid = findValueQuaternary ? findValueQuaternary.uuid : "";
        this.form.device_name = findValueQuaternary ? findValueQuaternary.name : "";
        this.form.target_name = findValueQuaternary ? findValueQuaternary.name : "";
        this.form.archive_uuid = "";
        this.form.archive_name = "";
      }
    },
    syncPlanTargets: function (inputValue) {
      var componentInstanceSenary = this,
        getSelectedDeviceUuidsValue = this.getSelectedDeviceUuids(inputValue),
        derivedListSecondary = getSelectedDeviceUuidsValue.map(function (entryItemAuxiliary) {
          return componentInstanceSenary.deviceMap[entryItemAuxiliary];
        }).filter(Boolean).map(function (entryItemAlternate) {
          return entryItemAlternate.name;
        });
      this.form.device_uuids = getSelectedDeviceUuidsValue;
      this.form.device_names = derivedListSecondary;
      this.form.target_uuid = getSelectedDeviceUuidsValue[0] || "";
      this.form.target_name = derivedListSecondary.join(", ");
      this.form.device_uuid = getSelectedDeviceUuidsValue[0] || "";
      this.form.device_name = derivedListSecondary[0] || "";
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
      var componentInstanceSeptenary = this,
        getSelectedDeviceUuidsValueSecondary = this.getSelectedDeviceUuids(resultValue),
        derivedListTertiary = getSelectedDeviceUuidsValueSecondary.map(function (entryItemBackup) {
          return componentInstanceSeptenary.deviceMap[entryItemBackup];
        }).filter(Boolean).map(function (entryItemCached) {
          return entryItemCached.name;
        });
      this.form.device_uuids = getSelectedDeviceUuidsValueSecondary;
      this.form.device_names = derivedListTertiary;
      this.form.device_uuid = getSelectedDeviceUuidsValueSecondary[0] || "";
      this.form.device_name = derivedListTertiary[0] || "";
      this.form.target_uuid = getSelectedDeviceUuidsValueSecondary[0] || "";
      this.form.target_name = derivedListTertiary.join(", ");
      this.form.archive_uuid = "";
      this.form.archive_name = "";
    },
    syncRepairArchive: function (cellValue) {
      var findValueQuinary = this.archives.find(function (entryItemCandidate) {
        return entryItemCandidate.uuid === cellValue;
      });
      this.form.archive_uuid = findValueQuinary ? findValueQuinary.uuid : "";
      this.form.archive_name = findValueQuinary ? findValueQuinary.device_name : "";
      this.form.target_uuid = findValueQuinary ? findValueQuinary.uuid : "";
      this.form.target_name = findValueQuinary ? findValueQuinary.device_name : "";
      this.form.device_uuid = findValueQuinary ? findValueQuinary.device_uuid : "";
      this.form.device_name = findValueQuinary ? findValueQuinary.device_name : "";
      this.form.device_uuids = findValueQuinary && findValueQuinary.device_uuid ? [findValueQuinary.device_uuid] : [];
      this.form.device_names = findValueQuinary && findValueQuinary.device_name ? [findValueQuinary.device_name] : [];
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
    beforeRepairUpload: function (recordItemSecondary) {
      var componentInstanceOctonary = this,
        normalizedText = String(recordItemSecondary.type || "").toLowerCase(),
        popValue = String(recordItemSecondary.name || "").toLowerCase().split(".").pop();
      if (!["image/jpeg", "image/png"].includes(normalizedText) && !["jpg", "jpeg", "png"].includes(popValue)) return this.$message.error(this.$t("maintenance.repair.invalidImageType")), false;
      if (recordItemSecondary.size > 5242880) return this.$message.error(this.$t("maintenance.repair.invalidImageSize")), false;
      if (this.form.images.length >= 5) return this.$message.warning(this.$t("maintenance.repair.maxImages")), false;
      var fileReaderInstance = new FileReader();
      return fileReaderInstance.onload = function (event) {
        componentInstanceOctonary.form.images.length < 5 && componentInstanceOctonary.form.images.push({
          name: recordItemSecondary.name,
          url: event.target.result
        });
      }, fileReaderInstance.onerror = function () {
        return componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("maintenance.repair.imageReadFailed"));
      }, fileReaderInstance.readAsDataURL(recordItemSecondary), false;
    },
    removeRepairImage: function (payloadValue) {
      this.form.images.splice(payloadValue, 1);
    },
    decorateDeviceTree: function (fieldValueSecondary) {
      var componentInstanceNonary = this;
      return (fieldValueSecondary || []).map(function (entryItemCaptured) {
        return extendsHelper(extendsHelper({}, entryItemCaptured), {}, {
          children: componentInstanceNonary.decorateDeviceTree(entryItemCaptured.children)
        });
      });
    },
    getSelectedDeviceUuids: function (fieldValueTertiary) {
      var valueSet = new Set(Array.isArray(fieldValueTertiary) ? fieldValueTertiary : []),
        itemListSecondary = [],
        resultRecordSecondary = {},
        handleActionSecondary = function (fieldValueQuaternary) {
          (fieldValueQuaternary || []).forEach(function (entryItemCombined) {
            (entryItemCombined.value || {}).type === 1 && entryItemCombined.key && !resultRecordSecondary[entryItemCombined.key] && (resultRecordSecondary[entryItemCombined.key] = true, itemListSecondary.push(entryItemCombined.key));
            handleActionSecondary(entryItemCombined.children);
          });
        },
        handleActionTertiary = function (fieldValueQuinary) {
          (fieldValueQuinary || []).forEach(function (entryItemCompact) {
            valueSet.has(entryItemCompact.key) && (entryItemCompact.value && entryItemCompact.value.type === 1 ? resultRecordSecondary[entryItemCompact.key] || (resultRecordSecondary[entryItemCompact.key] = true, itemListSecondary.push(entryItemCompact.key)) : handleActionSecondary(entryItemCompact.children));
            handleActionTertiary(entryItemCompact.children);
          });
        };
      return handleActionTertiary(this.deviceTree), itemListSecondary;
    },
    parseList: function (fieldValueSenary) {
      if (Array.isArray(fieldValueSenary)) return fieldValueSenary;
      if (!fieldValueSenary) return [];
      try {
        var parsedDataSecondary = JSON.parse(fieldValueSenary);
        return Array.isArray(parsedDataSecondary) ? parsedDataSecondary : [fieldValueSenary];
      } catch (currentValueSecondary) {
        return String(fieldValueSenary).split(",").map(function (entryItemComputed) {
          return entryItemComputed.trim();
        }).filter(Boolean);
      }
    },
    datePickerValue: function (fieldValueSeptenary) {
      return fieldValueSeptenary ? computedValue.a(fieldValueSeptenary, "YYYY-MM-DD") : null;
    },
    onDateChange: function (fieldValueOctonary, formatValue) {
      this.form[fieldValueOctonary] = formatValue ? formatValue.format("YYYY-MM-DD") : "";
      "start_date" !== fieldValueOctonary || this.form.next_date || (this.form.next_date = this.form.start_date);
    },
    save: function () {
      var componentInstanceDenary = this;
      if (("plan" !== this.mode || this.validatePlan()) && ("repair" !== this.mode || this.validateRepair())) {
        var currentValueTertiary;
        this.saving = true;
        "plan" === this.mode && (currentValueTertiary = this.editing ? maintenanceApi.actiona.planEdit : maintenanceApi.actiona.planAdd);
        "repair" === this.mode && (currentValueTertiary = maintenanceApi.actiona.repairAdd);
        "workOrder" === this.mode && (currentValueTertiary = maintenanceApi.actiona.workOrderEdit);
        "myWorkOrder" === this.mode && (currentValueTertiary = maintenanceApi.actiona.myWorkOrderEdit);
        "archive" === this.mode && (currentValueTertiary = this.editing ? maintenanceApi.actiona.archiveEdit : maintenanceApi.actiona.archiveAdd);
        "plan" === this.mode && (this.form.next_date = this.form.start_date, this.form.cycle_type = "".concat(this.form.cycle_value).concat(this.form.cycle_unit));
        var computedValueQuaternary = extendsHelper({}, this.form);
        "plan" === this.mode && (computedValueQuaternary.device_uuids = JSON.stringify(this.form.device_uuids || []), computedValueQuaternary.device_names = JSON.stringify(this.form.device_names || []));
        "repair" === this.mode && (computedValueQuaternary.alarm_id = this.form.alarm_id ? Number(this.form.alarm_id) : 0, computedValueQuaternary.device_uuids = JSON.stringify(this.form.device_uuids || []), computedValueQuaternary.device_names = JSON.stringify(this.form.device_names || []), computedValueQuaternary.images = JSON.stringify(this.form.images || []));
        currentValueTertiary(computedValueQuaternary).then(function () {
          componentInstanceDenary.$message.success(componentInstanceDenary.$t("maintenance.saveSuccess"));
          componentInstanceDenary.visible = false;
          componentInstanceDenary.load();
          componentInstanceDenary.loadStats();
        }).catch(function () {
          componentInstanceDenary.$message.error(componentInstanceDenary.$t("maintenance.saveFailed"));
        }).finally(function () {
          componentInstanceDenary.saving = false;
        });
      }
    },
    validatePlan: function () {
      var selectedValueCaptured = "device_list" === this.form.target_type ? this.form.device_uuids && this.form.device_uuids.length > 0 : this.form.target_uuid;
      return this.form.title && selectedValueCaptured && this.form.start_date ? !(!this.form.cycle_value || this.form.cycle_value < 1) || (this.$message.warning(this.$t("maintenance.plan.invalidCycle")), false) : (this.$message.warning(this.$t("maintenance.plan.requiredFields")), false);
    },
    validateRepair: function () {
      return !!(("device_archive" === this.form.target_type ? Boolean(this.form.target_uuid) : Boolean(this.form.device_uuids && this.form.device_uuids.length)) && String(this.form.title || "").trim() && String(this.form.description || "").trim() && String(this.form.reporter_name || "").trim()) || (this.$message.warning(this.$t("maintenance.repair.requiredFields")), false);
    },
    remove: function (recordData) {
      var currentValueQuaternary,
        componentInstanceAuxiliary = this;
      "plan" === this.mode && (currentValueQuaternary = maintenanceApi.actiona.planDelete);
      "repair" === this.mode && (currentValueQuaternary = maintenanceApi.actiona.repairDelete);
      "workOrder" === this.mode && (currentValueQuaternary = maintenanceApi.actiona.workOrderDelete);
      "archive" === this.mode && (currentValueQuaternary = maintenanceApi.actiona.archiveDelete);
      currentValueQuaternary({
        uuid: recordData.uuid
      }).then(function (responseTertiary) {
        var selectedValueCombined = responseTertiary && responseTertiary.data ? Number(responseTertiary.data.code) : -1;
        if (![0, 200].includes(selectedValueCombined)) throw new Error("maintenance delete failed");
        componentInstanceAuxiliary.$message.success(componentInstanceAuxiliary.$t("maintenance.deleteSuccess"));
        componentInstanceAuxiliary.load();
        componentInstanceAuxiliary.loadStats();
      }).catch(function () {
        componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("maintenance.deleteFailed"));
      });
    },
    canDeleteRecord: function (workOrderUuidValue) {
      return !!this.canDelete && ("repair" !== this.mode || !workOrderUuidValue.work_order_uuid);
    },
    createOrder: function (recordItem) {
      var componentInstanceAlternate = this;
      this.$confirm({
        title: this.$t("maintenance.createOrder"),
        content: this.$t("maintenance.confirmCreateOrder"),
        onOk: function () {
          return maintenanceApi.actiona.repairCreateOrder({
            uuid: recordItem.uuid
          }).then(function () {
            componentInstanceAlternate.$message.success(componentInstanceAlternate.$t("maintenance.orderCreated"));
            componentInstanceAlternate.load();
            componentInstanceAlternate.loadStats();
          }).catch(function () {
            componentInstanceAlternate.$message.error(componentInstanceAlternate.$t("maintenance.createOrderFailed"));
          });
        }
      });
    },
    alarmSummary: function (alarmsValue) {
      var componentInstanceBackup = this;
      return (Array.isArray(alarmsValue && alarmsValue.alarms) ? alarmsValue.alarms : alarmsValue && alarmsValue.alarms ? [alarmsValue.alarms] : []).map(function (entryItemContextual) {
        return entryItemContextual && "object" === typeofValue(entryItemContextual) ? componentInstanceBackup.translateMaintenanceText(entryItemContextual.alarm_name || entryItemContextual.alarm_message || entryItemContextual.name || entryItemContextual.message || entryItemContextual.title) : componentInstanceBackup.translateMaintenanceText(entryItemContextual);
      }).filter(Boolean).join(", ");
    },
    dispatcherLabel: function (fieldValueNonary) {
      return fieldValueNonary ? "system" === fieldValueNonary ? this.$t("maintenance.dispatcher.system") : fieldValueNonary : "-";
    },
    translateMaintenanceText: function (fieldValueDenary) {
      var extractMaintenanceTextValue = this.extractMaintenanceText(fieldValueDenary);
      return extractMaintenanceTextValue ? this.$te(extractMaintenanceTextValue) && this.extractMaintenanceText(this.$t(extractMaintenanceTextValue)) || extractMaintenanceTextValue : "";
    },
    extractMaintenanceText: function (mapValue) {
      var componentInstanceCached = this;
      if (null == mapValue) return "";
      if ("string" == typeof mapValue || "number" == typeof mapValue || "boolean" == typeof mapValue) return String(mapValue);
      if (Array.isArray(mapValue)) return mapValue.map(function (entryItemCurrent) {
        return componentInstanceCached.extractMaintenanceText(entryItemCurrent);
      }).filter(Boolean).join(", ");
      if ("object" === typeofValue(mapValue)) for (var numericValue = 0, itemListTertiary = [this.mode, "name", "title", "label", "message", "text", "value", "alarm_name", "alarm_message"]; numericValue < itemListTertiary.length; numericValue++) {
        var numericValueValue = itemListTertiary[numericValue];
        if (Object.prototype.hasOwnProperty.call(mapValue, numericValueValue)) {
          var extractMaintenanceTextValueSecondary = this.extractMaintenanceText(mapValue[numericValueValue]);
          if (extractMaintenanceTextValueSecondary) return extractMaintenanceTextValueSecondary;
        }
      }
      return "";
    },
    statusLabel: function (fieldValueAuxiliary) {
      var findValueSenary = this.statusOptions.find(function (entryItemDerived) {
        return entryItemDerived.value === fieldValueAuxiliary;
      });
      return findValueSenary ? findValueSenary.label : fieldValueAuxiliary;
    },
    cycleLabel: function (fieldValueAlternate) {
      return this.$t("maintenance.cycle.".concat(fieldValueAlternate));
    },
    planCycleLabel: function (cycleValueValue) {
      if (!cycleValueValue) return "";
      var selectedValueCompact = cycleValueValue.cycle_value || 0,
        selectedValueComputed = cycleValueValue.cycle_unit || "day";
      return "".concat(selectedValueCompact, " ").concat(this.$t("maintenance.units.".concat(selectedValueComputed)));
    },
    statusColor: function (fieldValueBackup) {
      return {
        active: "green",
        assigned: "blue",
        in_progress: "orange",
        closed: "green",
        paused: "orange",
        pending: "gold",
        disabled: "grey",
        scrapped: "red"
      }[fieldValueBackup] || "blue";
    },
    priorityLabel: function (fieldValueCached) {
      return this.$t("maintenance.priority.".concat(fieldValueCached));
    },
    priorityColor: function (fieldValueCandidate) {
      return {
        low: "green",
        medium: "orange",
        high: "red"
      }[fieldValueCandidate] || "blue";
    }
  }
};</script>
<style>
.maintenance-toolbar[data-v-7dca67dc]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:12px;margin-bottom:16px}.maintenance-summary[data-v-7dca67dc]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:16px}.maintenance-summary-item[data-v-7dca67dc]{padding:12px 16px;border:1px solid #e8e8e8;border-radius:4px;background:#fff}.maintenance-summary-label[data-v-7dca67dc]{color:#8c8c8c;font-size:12px}.maintenance-summary-value[data-v-7dca67dc]{margin-top:4px;color:#262626;font-size:24px;font-weight:600;line-height:30px}.maintenance-summary-value.is-pending_repairs[data-v-7dca67dc]{color:#d48806}.maintenance-summary-value.is-open_orders[data-v-7dca67dc]{color:#1890ff}.maintenance-summary-value.is-overdue_plans[data-v-7dca67dc]{color:#cf1322}.maintenance-unit-control[data-v-7dca67dc]{display:-webkit-box;display:-ms-flexbox;display:flex;gap:8px}.maintenance-unit-control .ant-input-number[data-v-7dca67dc]{-webkit-box-flex:1;-ms-flex:1;flex:1}.maintenance-unit-control .ant-select[data-v-7dca67dc]{width:108px}.maintenance-drawer-footer[data-v-7dca67dc]{position:absolute;right:0;bottom:0;width:100%;padding:10px 24px;text-align:right;background:#fff;border-top:1px solid #e8e8e8}.maintenance-drawer-footer .ant-btn+.ant-btn[data-v-7dca67dc]{margin-left:8px}.repair-description-counter[data-v-7dca67dc]{color:#8c8c8c;font-size:12px;line-height:20px;text-align:right}.repair-upload-list[data-v-7dca67dc]{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:8px}.repair-image-item[data-v-7dca67dc],.repair-upload-entry[data-v-7dca67dc]{position:relative;width:96px;height:96px;border:1px dashed #d9d9d9;border-radius:2px;background:#fafafa}.repair-upload-entry[data-v-7dca67dc]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;color:#8c8c8c;font-size:28px}.repair-image-item[data-v-7dca67dc]{overflow:hidden}.repair-image-item img[data-v-7dca67dc]{width:100%;height:100%;-o-object-fit:cover;object-fit:cover}.repair-image-remove[data-v-7dca67dc]{position:absolute;top:2px;right:2px;padding:0;color:#fff;line-height:20px;text-shadow:0 1px 3px rgba(0,0,0,.5)}.repair-upload-tip[data-v-7dca67dc]{margin-top:8px;color:#8c8c8c;font-size:12px;line-height:20px}.danger-link[data-v-7dca67dc]{color:#f5222d}
</style>
