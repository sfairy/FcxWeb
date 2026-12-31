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
                  <a-table :loading="loading" :columns="columns" :data-source="list" :row-key="function(value){return value.uuid;}" :pagination="{pageSize:10}" size="middle">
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
