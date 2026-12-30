<template>
<a-card :title="title" :bordered="false">
  <div class="maintenance-toolbar">
    <template v-if="&quot;plan&quot;===mode">
      <a-select :value="organization.uuid" disabled="" :placeholder="$t(&quot;maintenance.plan.selectOrganization&quot;)" style="width: 180px">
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
      <template v-if="&quot;plan&quot;===mode">
        <a-select allow-clear="" :placeholder="$t(&quot;maintenance.plan.allTypes&quot;)" v-model="planTargetType" style="width: 160px" @change="load">
          <a-select-option value="device_list">
            {{ $t("maintenance.plan.deviceList") }}</a-select-option>
            <a-select-option value="device_archive">
              {{ $t("maintenance.plan.deviceArchive") }}</a-select-option>
            </a-select>
          </template>
          <template v-else>
          </template>
          <a-input-search :placeholder="$t(&quot;maintenance.searchPlaceholder&quot;)" v-model="keyword" style="width: 260px" @search="load">
          </a-input-search>
          <a-select allow-clear="" :placeholder="$t(&quot;maintenance.statusPlaceholder&quot;)" v-model="status" style="width: 150px" @change="load">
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
            <a-table :loading="loading" :columns="columns" :data-source="list" :row-key="function(event319){return event319.uuid;}" :pagination="{pageSize:10}" size="middle">
              <template #status="slotProps">
                <a-tag :color="statusColor(slotProps)">
                  {{ statusLabel(slotProps) }}</a-tag>
                </template>
                <template #priority="slotProps">
                  <a-tag :color="priorityColor(slotProps)">
                    {{ priorityLabel(slotProps) }}</a-tag>
                  </template>
                  <template #maintenanceTitle="slotProps">
                    {{ " "+translateMaintenanceText(slotProps)+" " }}</template>
                    <template #planCycle="slotProps">
                      {{ " "+planCycleLabel(slotIndex)+" " }}</template>
                      <template #alarms="slotProps">
                        <template v-if="slotIndex.alarm_count">
                          <a-tooltip :title="alarmSummary(slotIndex)">
                            <span class="maintenance-alarm-count">
                              {{ slotIndex.alarm_count }}</span>
                            </a-tooltip>
                          </template>
                          <template v-else>
                            <span>
                              -</span>
                            </template>
                          </template>
                          <template #dispatcher="slotProps">
                            {{ " "+dispatcherLabel(slotProps)+" " }}</template>
                            <template #actions="slotProps">
                              <template v-if="canEdit">
                                <a-button type="link" size="small" @click="(event339) => (openEdit(slotProps))">
                                  {{ " "+$t("maintenance.edit")+" " }}</a-button>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="&quot;repair&quot;===mode&&canCreateOrder&&!slotProps.work_order_uuid">
                                  <a-button type="link" size="small" @click="(event341) => (createOrder(slotProps))">
                                    {{ " "+$t("maintenance.createOrder")+" " }}</a-button>
                                  </template>
                                  <template v-else>
                                    <template v-if="&quot;repair&quot;===mode&&slotProps.work_order_uuid">
                                      <span class="maintenance-order-created">
                                        {{ " "+$t("maintenance.orderCreated")+" " }}</span>
                                      </template>
                                      <template v-else>
                                      </template>
                                    </template>
                                    <template v-if="canDeleteRecord(slotProps)">
                                      <a-popconfirm :title="$t(&quot;maintenance.deleteConfirm&quot;)" @confirm="(event343) => (remove(slotProps))">
                                        <a-button type="link" size="small" class="danger-link">
                                          {{ $t("maintenance.delete") }}</a-button>
                                        </a-popconfirm>
                                      </template>
                                      <template v-else>
                                      </template>
                                    </template>
                                  </a-table>
                                  <template v-if="&quot;plan&quot;===mode">
                                    <a-drawer :title="editing?$t(&quot;maintenance.edit&quot;):$t(&quot;maintenance.plan.create&quot;)" :visible="visible" width="560" :mask-closable="false" @close="(event345) => { visible=false; }">
                                      <a-form-model :model="form" :label-col="{span:7}" :wrapper-col="{span:16}">
                                        <a-form-model-item :label="$t(&quot;maintenance.plan.planName&quot;)" required="">
                                          <a-input v-model="form.title">
                                          </a-input>
                                        </a-form-model-item>
                                        <a-form-model-item :label="$t(&quot;maintenance.plan.target&quot;)" required="">
                                          <a-radio-group v-model="form.target_type" @change="onPlanTargetTypeChange">
                                            <a-radio value="device_list">
                                              {{ $t("maintenance.plan.deviceList") }}</a-radio>
                                              <a-radio value="device_archive">
                                                {{ $t("maintenance.plan.deviceArchive") }}</a-radio>
                                              </a-radio-group>
                                            </a-form-model-item>
                                            <template v-if="&quot;device_list&quot;===form.target_type">
                                              <a-form-model-item :label="$t(&quot;maintenance.plan.deviceName&quot;)" required="">
                                                <a-tree-select show-search="" tree-checkable="" allow-clear="" :placeholder="$t(&quot;maintenance.plan.selectDevice&quot;)" :tree-data="deviceTree" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;,children:&quot;children&quot;}" :dropdown-style="{maxHeight:&quot;400px&quot;,overflow:&quot;auto&quot;}" tree-default-expand-all="" tree-node-filter-prop="title" v-model="planTreeKeys" style="width: 100%" @change="syncPlanTargets">
                                                </a-tree-select>
                                              </a-form-model-item>
                                            </template>
                                            <template v-else>
                                              <a-form-model-item :label="$t(&quot;maintenance.plan.deviceArchive&quot;)" required="">
                                                <a-select show-search="" allow-clear="" :placeholder="$t(&quot;maintenance.plan.selectArchive&quot;)" v-model="form.target_uuid" style="width: 100%" @change="syncPlanTarget">
                                                </a-select>
                                              </a-form-model-item>
                                            </template>
                                            <a-form-model-item :label="$t(&quot;maintenance.plan.warrantyTime&quot;)" required="">
                                              <div class="maintenance-unit-control">
                                                <a-input-number min="0" v-model="form.warranty_value">
                                                </a-input-number>
                                                <a-select v-model="form.warranty_unit">
                                                </a-select>
                                              </div>
                                            </a-form-model-item>
                                            <a-form-model-item :label="$t(&quot;maintenance.plan.cycle&quot;)" required="">
                                              <div class="maintenance-unit-control">
                                                <a-input-number min="1" v-model="form.cycle_value">
                                                </a-input-number>
                                                <a-select v-model="form.cycle_unit">
                                                </a-select>
                                              </div>
                                            </a-form-model-item>
                                            <a-form-model-item :label="$t(&quot;maintenance.plan.startDate&quot;)" required="">
                                              <a-date-picker :value="datePickerValue(form.start_date)" format="YYYY-MM-DD" :placeholder="$t(&quot;maintenance.selectDate&quot;)" style="width: 100%" @change="(event369) => (onDateChange(&quot;start_date&quot;,event369))">
                                              </a-date-picker>
                                            </a-form-model-item>
                                            <a-form-model-item :wrapper-col="{span:16,offset:7}">
                                              <a-checkbox v-model="form.stop_on_expire">
                                                {{ " "+$t("maintenance.plan.stopOnExpire")+" " }}</a-checkbox>
                                              </a-form-model-item>
                                              <a-form-model-item :label="$t(&quot;maintenance.plan.dispatchAdvance&quot;)" required="">
                                                <div class="maintenance-unit-control">
                                                  <a-input-number min="0" v-model="form.dispatch_advance_value">
                                                  </a-input-number>
                                                  <a-select v-model="form.dispatch_advance_unit">
                                                  </a-select>
                                                </div>
                                              </a-form-model-item>
                                              <a-form-model-item :label="$t(&quot;maintenance.fields.status&quot;)">
                                                <a-select v-model="form.status" style="width: 100%">
                                                </a-select>
                                              </a-form-model-item>
                                              <a-form-model-item :label="$t(&quot;maintenance.fields.remark&quot;)">
                                                <a-textarea rows="3" v-model="form.remark">
                                                </a-textarea>
                                              </a-form-model-item>
                                            </a-form-model>
                                            <div class="maintenance-drawer-footer">
                                              <a-button @click="(event385) => { visible=false; }">
                                                {{ $t("maintenance.plan.cancel") }}</a-button>
                                                <a-button type="primary" :loading="saving" @click="save">
                                                  {{ $t("maintenance.plan.save") }}</a-button>
                                                </div>
                                              </a-drawer>
                                            </template>
                                            <template v-else>
                                              <template v-if="&quot;repair&quot;===mode">
                                                <a-drawer :title="$t(&quot;maintenance.repair.create&quot;)" :visible="visible" width="960" :mask-closable="false" :body-style="{paddingBottom:&quot;72px&quot;}" @close="(event387) => { visible=false; }">
                                                  <a-form-model :model="form" :label-col="{span:6}" :wrapper-col="{span:17}">
                                                    <a-form-model-item :label="$t(&quot;maintenance.repair.target&quot;)" required="">
                                                      <a-radio-group v-model="form.target_type" @change="onRepairTargetTypeChange">
                                                        <a-radio value="device_list">
                                                          {{ $t("maintenance.repair.deviceList") }}</a-radio>
                                                          <a-radio value="device_archive">
                                                            {{ $t("maintenance.repair.deviceArchive") }}</a-radio>
                                                          </a-radio-group>
                                                        </a-form-model-item>
                                                        <template v-if="&quot;device_list&quot;===form.target_type">
                                                          <a-form-model-item :label="$t(&quot;maintenance.repair.deviceName&quot;)" required="">
                                                            <a-tree-select show-search="" tree-checkable="" allow-clear="" :placeholder="$t(&quot;maintenance.repair.selectDevice&quot;)" :tree-data="deviceTree" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;,children:&quot;children&quot;}" :dropdown-style="{maxHeight:&quot;400px&quot;,overflow:&quot;auto&quot;}" tree-default-expand-all="" tree-node-filter-prop="title" v-model="repairTreeKeys" style="width: 100%" @change="syncRepairTargets">
                                                            </a-tree-select>
                                                          </a-form-model-item>
                                                        </template>
                                                        <template v-else>
                                                          <a-form-model-item :label="$t(&quot;maintenance.repair.deviceArchive&quot;)" required="">
                                                            <a-select show-search="" allow-clear="" :placeholder="$t(&quot;maintenance.repair.selectArchive&quot;)" v-model="form.target_uuid" style="width: 100%" @change="syncRepairArchive">
                                                            </a-select>
                                                          </a-form-model-item>
                                                        </template>
                                                        <a-form-model-item :label="$t(&quot;maintenance.fields.title&quot;)" required="">
                                                          <a-input max-length="250" v-model="form.title">
                                                          </a-input>
                                                        </a-form-model-item>
                                                        <a-form-model-item :label="$t(&quot;maintenance.repair.description&quot;)" required="">
                                                          <a-textarea rows="5" max-length="240" :placeholder="$t(&quot;maintenance.repair.descriptionPlaceholder&quot;)" v-model="form.description">
                                                          </a-textarea>
                                                          <div class="repair-description-counter">
                                                            {{ (form.description||"").length+" / 240" }}</div>
                                                          </a-form-model-item>
                                                          <a-form-model-item :label="$t(&quot;maintenance.repair.uploadImages&quot;)">
                                                            <div class="repair-upload-list">
                                                              <template v-for="(event401, event402) in form.images">
                                                                <div :key="&quot;&quot;.concat(event401.name,&quot;-&quot;).concat(event402)" class="repair-image-item">
                                                                  <img :src="event401.url" :alt="event401.name"/>
                                                                  <a-button type="link" icon="close-circle" class="repair-image-remove" @click="(event405) => (removeRepairImage(event402))">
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
                                                            <a-form-model-item :label="$t(&quot;maintenance.repair.reporter&quot;)" required="">
                                                              <a-input :placeholder="$t(&quot;maintenance.repair.reporterPlaceholder&quot;)" v-model="form.reporter_name">
                                                              </a-input>
                                                            </a-form-model-item>
                                                          </a-form-model>
                                                          <div class="maintenance-drawer-footer">
                                                            <a-button @click="(event409) => { visible=false; }">
                                                              {{ $t("maintenance.repair.cancel") }}</a-button>
                                                              <a-button type="primary" :loading="saving" @click="save">
                                                                {{ $t("maintenance.repair.save") }}</a-button>
                                                              </div>
                                                            </a-drawer>
                                                          </template>
                                                          <template v-else>
                                                            <a-modal :title="editing?$t(&quot;maintenance.edit&quot;):createText" :visible="visible" :confirm-loading="saving" @ok="save" @cancel="(event411) => { visible=false; }">
                                                              <a-form-model :model="form" :label-col="{span:6}" :wrapper-col="{span:17}">
                                                                <template v-if="needsDevice&&&quot;plan&quot;!==mode">
                                                                  <a-form-model-item :label="$t(&quot;maintenance.fields.device&quot;)">
                                                                    <a-select show-search="" allow-clear="" v-model="form.device_uuid" style="width: 100%" @change="syncDevice">
                                                                    </a-select>
                                                                  </a-form-model-item>
                                                                </template>
                                                                <template v-else>
                                                                </template>
                                                                <template v-if="needsTitle">
                                                                  <a-form-model-item :label="$t(&quot;maintenance.fields.title&quot;)">
                                                                    <a-input v-model="form.title">
                                                                    </a-input>
                                                                  </a-form-model-item>
                                                                </template>
                                                                <template v-else>
                                                                </template>
                                                                <template v-if="needsDescription">
                                                                  <a-form-model-item :label="$t(&quot;maintenance.fields.description&quot;)">
                                                                    <a-textarea rows="3" v-model="form.description">
                                                                    </a-textarea>
                                                                  </a-form-model-item>
                                                                </template>
                                                                <template v-else>
                                                                </template>
                                                                <template v-if="&quot;repair&quot;===mode">
                                                                  <a-form-model-item :label="$t(&quot;maintenance.fields.priority&quot;)">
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
                                                                      <template v-if="&quot;workOrder&quot;===mode">
                                                                        <a-form-model-item :label="$t(&quot;maintenance.fields.assignee&quot;)">
                                                                          <a-select allow-clear="" v-model="form.assignee_uuid" style="width: 100%" @change="syncAssignee">
                                                                          </a-select>
                                                                        </a-form-model-item>
                                                                      </template>
                                                                      <template v-else>
                                                                      </template>
                                                                      <template v-if="&quot;workOrder&quot;===mode">
                                                                        <a-form-model-item :label="$t(&quot;maintenance.fields.nextDate&quot;)">
                                                                          <a-date-picker :value="datePickerValue(form.scheduled_date)" format="YYYY-MM-DD" :placeholder="$t(&quot;maintenance.selectDate&quot;)" style="width: 100%" @change="(event427) => (onDateChange(&quot;scheduled_date&quot;,event427))">
                                                                          </a-date-picker>
                                                                        </a-form-model-item>
                                                                      </template>
                                                                      <template v-else>
                                                                      </template>
                                                                      <template v-if="showStatusField">
                                                                        <a-form-model-item :label="$t(&quot;maintenance.fields.status&quot;)">
                                                                          <a-select v-model="form.status" style="width: 100%">
                                                                          </a-select>
                                                                        </a-form-model-item>
                                                                      </template>
                                                                      <template v-else>
                                                                      </template>
                                                                      <template v-if="&quot;archive&quot;===mode">
                                                                        <a-form-model-item :label="$t(&quot;maintenance.fields.manufacturer&quot;)">
                                                                          <a-input v-model="form.manufacturer">
                                                                          </a-input>
                                                                        </a-form-model-item>
                                                                        <a-form-model-item :label="$t(&quot;maintenance.fields.model&quot;)">
                                                                          <a-input v-model="form.model">
                                                                          </a-input>
                                                                        </a-form-model-item>
                                                                        <a-form-model-item :label="$t(&quot;maintenance.fields.serialNumber&quot;)">
                                                                          <a-input v-model="form.serial_number">
                                                                          </a-input>
                                                                        </a-form-model-item>
                                                                        <a-form-model-item :label="$t(&quot;maintenance.fields.installDate&quot;)">
                                                                          <a-date-picker :value="datePickerValue(form.install_date)" format="YYYY-MM-DD" :placeholder="$t(&quot;maintenance.selectDate&quot;)" style="width: 100%" @change="(event439) => (onDateChange(&quot;install_date&quot;,event439))">
                                                                          </a-date-picker>
                                                                        </a-form-model-item>
                                                                        <a-form-model-item :label="$t(&quot;maintenance.fields.expireDate&quot;)">
                                                                          <a-date-picker :value="datePickerValue(form.expire_date)" format="YYYY-MM-DD" :placeholder="$t(&quot;maintenance.selectDate&quot;)" style="width: 100%" @change="(event441) => (onDateChange(&quot;expire_date&quot;,event441))">
                                                                          </a-date-picker>
                                                                        </a-form-model-item>
                                                                      </template>
                                                                      <template v-else>
                                                                      </template>
                                                                      <template v-if="needsRemark">
                                                                        <a-form-model-item :label="$t(&quot;maintenance.fields.remark&quot;)">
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

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_10 from "@/utils/modules/53ca.js";
import * as module_11 from "@/constants/modules/5530.js";
import * as module_12 from "@/utils/modules/3835.js";
import * as module_13 from "@/constants/modules/600d.js";
import * as module_14 from "@/api/services/8a21.js";
import * as module_15 from "@/constants/modules/c1df.js";
import * as module_19 from "@/utils/modules/2877.js";
import * as __inline_8a21 from "@/api/services/8a21.js";
import * as __inline_f1ea from "@/constants/modules/f1ea.js";
const local16 = __interopDefault(module_15);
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
      var local35 = this.$route.path || "";
      if (local35.endsWith("/MaintenancePlan")) return "plan";
      if (local35.endsWith("/MaintenanceRepair")) return "repair";
      if (local35.endsWith("/MaintenanceWorkOrder")) return "workOrder";
      if (local35.endsWith("/MaintenanceMyWorkOrder")) return "myWorkOrder";
      if (local35.endsWith("/MaintenanceDeviceArchive")) return "archive";
      var local36 = this.$route.name || "";
      return "维保计划" === local36 ? "plan" : "维保报修" === local36 ? "repair" : "工单管理" === local36 ? "workOrder" : "我的工单" === local36 ? "myWorkOrder" : "archive";
    },
    title: function () {
      return this.translateMaintenanceText(this.$t("maintenance.titles.".concat(this.mode)));
    },
    createText: function () {
      return "plan" === this.mode ? this.$t("maintenance.plan.create") : "repair" === this.mode ? this.$t("maintenance.submitRepair") : this.$t("maintenance.create");
    },
    isManager: function () {
      return (this.$store.getters["account/roles"] || []).some(function (param39) {
        return "Admin" === param39 || "Operator" === param39 || "Admin" === param39.id || "Operator" === param39.id;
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
      var vm41 = this;
      return {
        plan: [["active", "maintenance.status.active"], ["paused", "maintenance.status.paused"]],
        repair: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["closed", "maintenance.status.closed"]],
        workOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
        myWorkOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
        archive: [["active", "maintenance.status.active"], ["disabled", "maintenance.status.disabled"], ["scrapped", "maintenance.status.scrapped"]]
      }[this.mode].map(function (param43) {
        return {
          value: param43[0],
          label: vm41.$t(param43[1])
        };
      });
    },
    maintenanceUnits: function () {
      var vm45 = this;
      return ["day", "week", "month", "year"].map(function (param47) {
        return {
          value: param47,
          label: vm45.$t("maintenance.units.".concat(param47))
        };
      });
    },
    summaryItems: function () {
      var local49 = "US" === String(this.$i18n && this.$i18n.locale || "").toUpperCase() ? {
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
      return Object.keys(local49).map(function (param51) {
        return {
          key: param51,
          label: local49[param51]
        };
      });
    },
    deviceMap: function () {
      var record53 = {};
      this.devices.forEach(function (param57) {
        param57.uuid && (record53[param57.uuid] = {
          uuid: param57.uuid,
          name: param57.name
        });
      });
      var handler54 = function (param59) {
        (param59 || []).forEach(function (param61) {
          param61.value && param61.value.type === 1 && param61.key && (record53[param61.key] = {
            uuid: param61.key,
            name: param61.text
          });
          handler54(param61.children);
        });
      };
      return handler54(this.deviceTree), record53;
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
      var list63 = [{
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
      }, this.actionColumn] : "repair" === this.mode ? [].concat(list63, [{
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
      }, this.actionColumn]) : "workOrder" === this.mode || "myWorkOrder" === this.mode ? [].concat(list63, [{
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
      var vm65 = this;
      Promise.all([module_14.a.options(), module_13.j().catch(function () {
        return {
          data: {}
        };
      })]).then(function (param67) {
        var local68 = module_12.a(param67, 2),
          local69 = local68[0],
          local70 = local68[1],
          local71 = local69.data || {},
          local72 = local71.data && !Array.isArray(local71.data) ? local71.data : local71.list && !Array.isArray(local71.list) ? local71.list : local71;
        if (local72) {
          vm65.devices = local72.devices || [];
          var local73 = local70 && local70.data ? local70.data : {},
            local74 = local73.code === 0 && Array.isArray(local73.list) ? local73.list : local72.device_tree || [];
          vm65.deviceTree = vm65.decorateDeviceTree(local74);
          vm65.archives = local72.archives || [];
          vm65.organization = local72.organization || {};
          vm65.users = local72.users || [];
          vm65.applyAlarmPrefill(true);
        }
      });
    },
    applyAlarmPrefill: function () {
      var local83 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      if ("repair" === this.mode) {
        var local84 = this.$route.query || {},
          local85 = String(local84.alarm_id || "");
        if (local85) {
          if ("1" === local84.alarm_prefill) {
            var local86 = String(local84.device_uuid || ""),
              local87 = "".concat(local85, ":").concat(local86);
            if ((local83 || this.alarmPrefillKey !== local87) && (!(local83 && this.form.alarm_id === local85 && local86 && this.form.device_uuids && this.form.device_uuids.length) || this.form.device_uuids.includes(local86))) {
              if (this.form.alarm_id !== local85) {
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
                var local88 = this.$store.getters["account/user"] || {};
                this.form.reporter_name = local88.name || local88.Name || local88.username || local88.Username || "";
              }
              if (this.form.alarm_id = local85, !local86) return this.alarmPrefillKey = local87, this.visible = true, void this.clearAlarmPrefillQuery(local84);
              var local89 = this.deviceMap[local86] || {
                uuid: local86,
                name: String(local84.device_name || "")
              };
              this.form.target_type = "device_list";
              this.form.target_uuid = local89.uuid;
              this.form.target_name = local89.name;
              this.form.device_uuid = local89.uuid;
              this.form.device_name = local89.name;
              this.form.device_uuids = [local89.uuid];
              this.form.device_names = local89.name ? [local89.name] : [];
              this.repairTreeKeys = [local89.uuid];
              this.alarmPrefillKey = local87;
              this.visible = true;
              this.clearAlarmPrefillQuery(local84);
            }
          } else this.clearAlarmPrefillQuery(local84);
        }
      }
    },
    clearAlarmPrefillQuery: function (param97) {
      var local98 = module_11.a({}, param97);
      delete local98.alarm_id;
      delete local98.device_uuid;
      delete local98.device_name;
      delete local98.alarm_prefill;
      this.$router.replace({
        path: this.$route.path,
        query: local98
      });
    },
    load: function () {
      var vm101 = this;
      this.loading = true;
      var record102 = {
        keyword: this.keyword,
        status: this.status || ""
      };
      "plan" === this.mode && (record102.target_type = this.planTargetType || "");
      var local103 = module_14.a.archiveList;
      "plan" === this.mode && (local103 = module_14.a.planList);
      "repair" === this.mode && (local103 = module_14.a.repairList);
      "workOrder" === this.mode && (local103 = module_14.a.workOrderList);
      "myWorkOrder" === this.mode && (local103 = module_14.a.myWorkOrderList);
      local103(record102).then(function (param107) {
        var local108 = param107.data || {};
        vm101.list = local108.list || local108.data || [];
      }).finally(function () {
        vm101.loading = false;
      });
    },
    loadStats: function () {
      var vm111 = this;
      module_14.a.stats().then(function (param113) {
        var local114 = param113.data || {},
          local115 = local114.data && !Array.isArray(local114.data) ? local114.data : local114;
        vm111.stats = module_11.a(module_11.a({}, vm111.stats), local115 || {});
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
        var local119 = this.$store.getters["account/user"] || {};
        this.form.reporter_name = local119.name || local119.Name || local119.username || local119.Username || "";
      }
      this.form.status = this.statusOptions[0] && this.statusOptions[0].value;
      "plan" === this.mode && (this.form.start_date = local16()().format("YYYY-MM-DD"), this.form.next_date = this.form.start_date);
      this.visible = true;
    },
    openEdit: function (param121) {
      this.editing = true;
      this.form = module_11.a(module_11.a({}, {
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
      }), param121);
      this.form.images = this.parseImages(param121.images);
      "plan" === this.mode ? (this.form.target_type = param121.target_type || "device_list", this.form.target_uuid = param121.target_uuid || param121.archive_uuid || param121.device_uuid || "", this.form.target_name = param121.target_name || param121.device_name || "", this.form.device_uuids = this.parseList(param121.device_uuids), "device_list" === this.form.target_type && this.form.device_uuids.length === 0 && this.form.target_uuid && (this.form.device_uuids = [this.form.target_uuid]), this.form.device_names = this.parseList(param121.device_names), "device_list" === this.form.target_type && this.form.device_names.length === 0 && this.form.target_name && (this.form.device_names = [this.form.target_name]), this.planTreeKeys = this.form.device_uuids.slice(), "device_archive" === this.form.target_type && (this.planTreeKeys = []), this.form.start_date = param121.start_date || param121.next_date || "", this.form.warranty_value = Number(param121.warranty_value || 0), this.form.cycle_value = Number(param121.cycle_value || 1), this.form.dispatch_advance_value = Number(param121.dispatch_advance_value || 1)) : "repair" === this.mode && (this.form.target_type = param121.target_type || "device_list", this.form.target_uuid = param121.target_uuid || param121.archive_uuid || param121.device_uuid || "", this.form.target_name = param121.target_name || param121.device_name || "", this.form.device_uuids = this.parseList(param121.device_uuids), this.form.device_uuids.length === 0 && this.form.device_uuid && (this.form.device_uuids = [this.form.device_uuid]), this.repairTreeKeys = "device_list" === this.form.target_type ? this.form.device_uuids.slice() : []);
      this.visible = true;
    },
    syncDevice: function (param123) {
      var local124 = this.devices.find(function (param127) {
        return param127.uuid === param123;
      });
      this.form.device_name = local124 ? local124.name : "";
    },
    syncAssignee: function (param129) {
      var local130 = this.users.find(function (param133) {
        return param133.uuid === param129;
      });
      this.form.assignee_name = local130 ? local130.name || local130.username : "";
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
    syncPlanTarget: function (param135) {
      if ("device_archive" === this.form.target_type) {
        var local136 = this.archives.find(function (param141) {
          return param141.uuid === param135;
        });
        this.form.archive_uuid = local136 ? local136.uuid : "";
        this.form.archive_name = local136 ? local136.device_name : "";
        this.form.target_name = local136 ? local136.device_name : "";
        this.form.device_uuid = local136 ? local136.device_uuid : "";
        this.form.device_name = local136 ? local136.device_name : "";
      } else {
        var local137 = this.devices.find(function (param143) {
          return param143.uuid === param135;
        });
        this.form.device_uuid = local137 ? local137.uuid : "";
        this.form.device_name = local137 ? local137.name : "";
        this.form.target_name = local137 ? local137.name : "";
        this.form.archive_uuid = "";
        this.form.archive_name = "";
      }
    },
    syncPlanTargets: function (param145) {
      var vm146 = this,
        local147 = this.getSelectedDeviceUuids(param145),
        local148 = local147.map(function (param153) {
          return vm146.deviceMap[param153];
        }).filter(Boolean).map(function (param155) {
          return param155.name;
        });
      this.form.device_uuids = local147;
      this.form.device_names = local148;
      this.form.target_uuid = local147[0] || "";
      this.form.target_name = local148.join(", ");
      this.form.device_uuid = local147[0] || "";
      this.form.device_name = local148[0] || "";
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
    syncRepairTargets: function (param157) {
      var vm158 = this,
        local159 = this.getSelectedDeviceUuids(param157),
        local160 = local159.map(function (param165) {
          return vm158.deviceMap[param165];
        }).filter(Boolean).map(function (param167) {
          return param167.name;
        });
      this.form.device_uuids = local159;
      this.form.device_names = local160;
      this.form.device_uuid = local159[0] || "";
      this.form.device_name = local160[0] || "";
      this.form.target_uuid = local159[0] || "";
      this.form.target_name = local160.join(", ");
      this.form.archive_uuid = "";
      this.form.archive_name = "";
    },
    syncRepairArchive: function (param169) {
      var local170 = this.archives.find(function (param173) {
        return param173.uuid === param169;
      });
      this.form.archive_uuid = local170 ? local170.uuid : "";
      this.form.archive_name = local170 ? local170.device_name : "";
      this.form.target_uuid = local170 ? local170.uuid : "";
      this.form.target_name = local170 ? local170.device_name : "";
      this.form.device_uuid = local170 ? local170.device_uuid : "";
      this.form.device_name = local170 ? local170.device_name : "";
      this.form.device_uuids = local170 && local170.device_uuid ? [local170.device_uuid] : [];
      this.form.device_names = local170 && local170.device_name ? [local170.device_name] : [];
      this.repairTreeKeys = [];
    },
    parseImages: function (param175) {
      if (Array.isArray(param175)) return param175;
      if (!param175) return [];
      try {
        var local176 = JSON.parse(param175);
        return Array.isArray(local176) ? local176 : [];
      } catch (local179) {
        return [];
      }
    },
    beforeRepairUpload: function (param181) {
      var vm182 = this,
        local183 = String(param181.type || "").toLowerCase(),
        local184 = String(param181.name || "").toLowerCase().split(".").pop();
      if (!["image/jpeg", "image/png"].includes(local183) && !["jpg", "jpeg", "png"].includes(local184)) return this.$message.error(this.$t("maintenance.repair.invalidImageType")), false;
      if (param181.size > 5242880) return this.$message.error(this.$t("maintenance.repair.invalidImageSize")), false;
      if (this.form.images.length >= 5) return this.$message.warning(this.$t("maintenance.repair.maxImages")), false;
      var instance185 = new FileReader();
      return instance185.onload = function (param191) {
        vm182.form.images.length < 5 && vm182.form.images.push({
          name: param181.name,
          url: param191.target.result
        });
      }, instance185.onerror = function () {
        return vm182.$message.error(vm182.$t("maintenance.repair.imageReadFailed"));
      }, instance185.readAsDataURL(param181), false;
    },
    removeRepairImage: function (param193) {
      this.form.images.splice(param193, 1);
    },
    decorateDeviceTree: function (param195) {
      var vm196 = this;
      return (param195 || []).map(function (param199) {
        return module_11.a(module_11.a({}, param199), {}, {
          children: vm196.decorateDeviceTree(param199.children)
        });
      });
    },
    getSelectedDeviceUuids: function (param201) {
      var instance202 = new Set(Array.isArray(param201) ? param201 : []),
        list203 = [],
        record204 = {},
        handler205 = function (param213) {
          (param213 || []).forEach(function (param215) {
            (param215.value || {}).type === 1 && param215.key && !record204[param215.key] && (record204[param215.key] = true, list203.push(param215.key));
            handler205(param215.children);
          });
        },
        handler206 = function (param217) {
          (param217 || []).forEach(function (param219) {
            instance202.has(param219.key) && (param219.value && param219.value.type === 1 ? record204[param219.key] || (record204[param219.key] = true, list203.push(param219.key)) : handler205(param219.children));
            handler206(param219.children);
          });
        };
      return handler206(this.deviceTree), list203;
    },
    parseList: function (param221) {
      if (Array.isArray(param221)) return param221;
      if (!param221) return [];
      try {
        var local222 = JSON.parse(param221);
        return Array.isArray(local222) ? local222 : [param221];
      } catch (local225) {
        return String(param221).split(",").map(function (param227) {
          return param227.trim();
        }).filter(Boolean);
      }
    },
    datePickerValue: function (param229) {
      return param229 ? local16()(param229, "YYYY-MM-DD") : null;
    },
    onDateChange: function (param231, param232) {
      this.form[param231] = param232 ? param232.format("YYYY-MM-DD") : "";
      "start_date" !== param231 || this.form.next_date || (this.form.next_date = this.form.start_date);
    },
    save: function () {
      var vm235 = this;
      if (("plan" !== this.mode || this.validatePlan()) && ("repair" !== this.mode || this.validateRepair())) {
        var local236;
        this.saving = true;
        "plan" === this.mode && (local236 = this.editing ? module_14.a.planEdit : module_14.a.planAdd);
        "repair" === this.mode && (local236 = module_14.a.repairAdd);
        "workOrder" === this.mode && (local236 = module_14.a.workOrderEdit);
        "myWorkOrder" === this.mode && (local236 = module_14.a.myWorkOrderEdit);
        "archive" === this.mode && (local236 = this.editing ? module_14.a.archiveEdit : module_14.a.archiveAdd);
        "plan" === this.mode && (this.form.next_date = this.form.start_date, this.form.cycle_type = "".concat(this.form.cycle_value).concat(this.form.cycle_unit));
        var local237 = module_11.a({}, this.form);
        "plan" === this.mode && (local237.device_uuids = JSON.stringify(this.form.device_uuids || []), local237.device_names = JSON.stringify(this.form.device_names || []));
        "repair" === this.mode && (local237.alarm_id = this.form.alarm_id ? Number(this.form.alarm_id) : 0, local237.device_uuids = JSON.stringify(this.form.device_uuids || []), local237.device_names = JSON.stringify(this.form.device_names || []), local237.images = JSON.stringify(this.form.images || []));
        local236(local237).then(function () {
          vm235.$message.success(vm235.$t("maintenance.saveSuccess"));
          vm235.visible = false;
          vm235.load();
          vm235.loadStats();
        }).catch(function () {
          vm235.$message.error(vm235.$t("maintenance.saveFailed"));
        }).finally(function () {
          vm235.saving = false;
        });
      }
    },
    validatePlan: function () {
      var local241 = "device_list" === this.form.target_type ? this.form.device_uuids && this.form.device_uuids.length > 0 : this.form.target_uuid;
      return this.form.title && local241 && this.form.start_date ? !(!this.form.cycle_value || this.form.cycle_value < 1) || (this.$message.warning(this.$t("maintenance.plan.invalidCycle")), false) : (this.$message.warning(this.$t("maintenance.plan.requiredFields")), false);
    },
    validateRepair: function () {
      return !!(("device_archive" === this.form.target_type ? Boolean(this.form.target_uuid) : Boolean(this.form.device_uuids && this.form.device_uuids.length)) && String(this.form.title || "").trim() && String(this.form.description || "").trim() && String(this.form.reporter_name || "").trim()) || (this.$message.warning(this.$t("maintenance.repair.requiredFields")), false);
    },
    remove: function (param243) {
      var local244,
        vm245 = this;
      "plan" === this.mode && (local244 = module_14.a.planDelete);
      "repair" === this.mode && (local244 = module_14.a.repairDelete);
      "workOrder" === this.mode && (local244 = module_14.a.workOrderDelete);
      "archive" === this.mode && (local244 = module_14.a.archiveDelete);
      local244({
        uuid: param243.uuid
      }).then(function (param249) {
        var local250 = param249 && param249.data ? Number(param249.data.code) : -1;
        if (![0, 200].includes(local250)) throw new Error("maintenance delete failed");
        vm245.$message.success(vm245.$t("maintenance.deleteSuccess"));
        vm245.load();
        vm245.loadStats();
      }).catch(function () {
        vm245.$message.error(vm245.$t("maintenance.deleteFailed"));
      });
    },
    canDeleteRecord: function (param253) {
      return !!this.canDelete && ("repair" !== this.mode || !param253.work_order_uuid);
    },
    createOrder: function (param255) {
      var vm256 = this;
      this.$confirm({
        title: this.$t("maintenance.createOrder"),
        content: this.$t("maintenance.confirmCreateOrder"),
        onOk: function () {
          return module_14.a.repairCreateOrder({
            uuid: param255.uuid
          }).then(function () {
            vm256.$message.success(vm256.$t("maintenance.orderCreated"));
            vm256.load();
            vm256.loadStats();
          }).catch(function () {
            vm256.$message.error(vm256.$t("maintenance.createOrderFailed"));
          });
        }
      });
    },
    alarmSummary: function (param259) {
      var vm260 = this;
      return (Array.isArray(param259 && param259.alarms) ? param259.alarms : param259 && param259.alarms ? [param259.alarms] : []).map(function (param263) {
        return param263 && "object" === module_10.a(param263) ? vm260.translateMaintenanceText(param263.alarm_name || param263.alarm_message || param263.name || param263.message || param263.title) : vm260.translateMaintenanceText(param263);
      }).filter(Boolean).join(", ");
    },
    dispatcherLabel: function (param265) {
      return param265 ? "system" === param265 ? this.$t("maintenance.dispatcher.system") : param265 : "-";
    },
    translateMaintenanceText: function (param267) {
      var local268 = this.extractMaintenanceText(param267);
      return local268 ? this.$te(local268) && this.extractMaintenanceText(this.$t(local268)) || local268 : "";
    },
    extractMaintenanceText: function (param271) {
      var vm272 = this;
      if (null == param271) return "";
      if ("string" == typeof param271 || "number" == typeof param271 || "boolean" == typeof param271) return String(param271);
      if (Array.isArray(param271)) return param271.map(function (param283) {
        return vm272.extractMaintenanceText(param283);
      }).filter(Boolean).join(", ");
      if ("object" === module_10.a(param271)) for (var local273 = 0, list274 = [this.mode, "name", "title", "label", "message", "text", "value", "alarm_name", "alarm_message"]; local273 < list274.length; local273++) {
        var local275 = list274[local273];
        if (Object.prototype.hasOwnProperty.call(param271, local275)) {
          var local276 = this.extractMaintenanceText(param271[local275]);
          if (local276) return local276;
        }
      }
      return "";
    },
    statusLabel: function (param285) {
      var local286 = this.statusOptions.find(function (param289) {
        return param289.value === param285;
      });
      return local286 ? local286.label : param285;
    },
    cycleLabel: function (param291) {
      return this.$t("maintenance.cycle.".concat(param291));
    },
    planCycleLabel: function (param293) {
      if (!param293) return "";
      var local294 = param293.cycle_value || 0,
        local295 = param293.cycle_unit || "day";
      return "".concat(local294, " ").concat(this.$t("maintenance.units.".concat(local295)));
    },
    statusColor: function (param299) {
      return {
        active: "green",
        assigned: "blue",
        in_progress: "orange",
        closed: "green",
        paused: "orange",
        pending: "gold",
        disabled: "grey",
        scrapped: "red"
      }[param299] || "blue";
    },
    priorityLabel: function (param301) {
      return this.$t("maintenance.priority.".concat(param301));
    },
    priorityColor: function (param303) {
      return {
        low: "green",
        medium: "orange",
        high: "red"
      }[param303] || "blue";
    }
  }
};</script>
<style src="@/styles/chunks/chunk-15063817.css"></style>
<style src="@/styles/chunks/chunk-0cf8d0db.css"></style>
