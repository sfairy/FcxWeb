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
        <a-select style="width: 160px" allow-clear="" :placeholder="$t('maintenance.plan.allTypes')" v-model:value="planTargetType" @change="load">
          <a-select-option value="device_list">
            {{ $t('maintenance.plan.deviceList') }}</a-select-option>
            <a-select-option value="device_archive">
              {{ $t('maintenance.plan.deviceArchive') }}</a-select-option>
            </a-select>
          </template>
          <a-input-search style="width: 260px" :placeholder="$t('maintenance.searchPlaceholder')" v-model:value="keyword" @search="load">
          </a-input-search>
          <a-select style="width: 150px" allow-clear="" :placeholder="$t('maintenance.statusPlaceholder')" v-model:value="status" @change="load">
            <template :key="item.value" v-for="item in statusOptions">
              <a-select-option :value="item.value" >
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
                <template :key="item.key" v-for="item in summaryItems">
                  <div class="maintenance-summary-item" >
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
                                          <a-drawer :title="editing?$t('maintenance.edit'):$t('maintenance.plan.create')" :open="visible" width="560" :mask-closable="false" @close="(event) => { visible=false; }">
                                            <a-form-model :model="form" :label-col="{span:7}" :wrapper-col="{span:16}">
                                              <a-form-model-item :label="$t('maintenance.plan.planName')" required="">
                                                <a-input v-model:value="form.title">
                                                </a-input>
                                              </a-form-model-item>
                                              <a-form-model-item :label="$t('maintenance.plan.target')" required="">
                                                <a-radio-group v-model:value="form.target_type" @change="onPlanTargetTypeChange">
                                                  <a-radio value="device_list">
                                                    {{ $t('maintenance.plan.deviceList') }}</a-radio>
                                                    <a-radio value="device_archive">
                                                      {{ $t('maintenance.plan.deviceArchive') }}</a-radio>
                                                    </a-radio-group>
                                                  </a-form-model-item>
                                                  <template v-if="'device_list'===form.target_type">
                                                    <a-form-model-item :label="$t('maintenance.plan.deviceName')" required="">
                                                      <a-tree-select style="width: 100%" show-search="" tree-checkable="" allow-clear="" :placeholder="$t('maintenance.plan.selectDevice')" :tree-data="deviceTree" :replace-fields="{value:'key',title:'text',children:'children'}" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" tree-default-expand-all="" tree-node-filter-prop="title" v-model:value="planTreeKeys" @change="syncPlanTargets">
                                                      </a-tree-select>
                                                    </a-form-model-item>
                                                  </template>
                                                  <template v-else>
                                                    <a-form-model-item :label="$t('maintenance.plan.deviceArchive')" required="">
                                                      <a-select style="width: 100%" show-search="" allow-clear="" :placeholder="$t('maintenance.plan.selectArchive')" v-model:value="form.target_uuid" @change="syncPlanTarget">
                                                        <template :key="item.uuid" v-for="item in archives">
                                                          <a-select-option :value="item.uuid" >
                                                            {{ item.device_name }}</a-select-option>
                                                          </template>
                                                        </a-select>
                                                      </a-form-model-item>
                                                    </template>
                                                    <a-form-model-item :label="$t('maintenance.plan.warrantyTime')" required="">
                                                      <div class="maintenance-unit-control">
                                                        <a-input-number :min="0" v-model:value="form.warranty_value">
                                                        </a-input-number>
                                                        <a-select v-model:value="form.warranty_unit">
                                                          <template :key="item.value" v-for="item in maintenanceUnits">
                                                            <a-select-option :value="item.value" >
                                                              {{ item.label }}</a-select-option>
                                                            </template>
                                                          </a-select>
                                                        </div>
                                                      </a-form-model-item>
                                                      <a-form-model-item :label="$t('maintenance.plan.cycle')" required="">
                                                        <div class="maintenance-unit-control">
                                                          <a-input-number :min="1" v-model:value="form.cycle_value">
                                                          </a-input-number>
                                                          <a-select v-model:value="form.cycle_unit">
                                                            <template :key="item.value" v-for="item in maintenanceUnits">
                                                              <a-select-option :value="item.value" >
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
                                                          <a-checkbox v-model:checked="form.stop_on_expire">
                                                            {{ $t('maintenance.plan.stopOnExpire') }}</a-checkbox>
                                                          </a-form-model-item>
                                                          <a-form-model-item :label="$t('maintenance.plan.dispatchAdvance')" required="">
                                                            <div class="maintenance-unit-control">
                                                              <a-input-number :min="0" v-model:value="form.dispatch_advance_value">
                                                              </a-input-number>
                                                              <a-select v-model:value="form.dispatch_advance_unit">
                                                                <template :key="item.value" v-for="item in maintenanceUnits">
                                                                  <a-select-option :value="item.value" >
                                                                    {{ item.label }}</a-select-option>
                                                                  </template>
                                                                </a-select>
                                                              </div>
                                                            </a-form-model-item>
                                                            <a-form-model-item :label="$t('maintenance.fields.status')">
                                                              <a-select style="width: 100%" v-model:value="form.status">
                                                                <template :key="item.value" v-for="item in statusOptions">
                                                                  <a-select-option :value="item.value" >
                                                                    {{ item.label }}</a-select-option>
                                                                  </template>
                                                                </a-select>
                                                              </a-form-model-item>
                                                              <a-form-model-item :label="$t('maintenance.fields.remark')">
                                                                <a-textarea :rows="3" v-model:value="form.remark">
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
                                                                <a-drawer :title="$t('maintenance.repair.create')" :open="visible" width="960" :mask-closable="false" :body-style="{paddingBottom:'72px'}" @close="(event) => { visible=false; }">
                                                                  <a-form-model :model="form" :label-col="{span:6}" :wrapper-col="{span:17}">
                                                                    <a-form-model-item :label="$t('maintenance.repair.target')" required="">
                                                                      <a-radio-group v-model:value="form.target_type" @change="onRepairTargetTypeChange">
                                                                        <a-radio value="device_list">
                                                                          {{ $t('maintenance.repair.deviceList') }}</a-radio>
                                                                          <a-radio value="device_archive">
                                                                            {{ $t('maintenance.repair.deviceArchive') }}</a-radio>
                                                                          </a-radio-group>
                                                                        </a-form-model-item>
                                                                        <template v-if="'device_list'===form.target_type">
                                                                          <a-form-model-item :label="$t('maintenance.repair.deviceName')" required="">
                                                                            <a-tree-select style="width: 100%" show-search="" tree-checkable="" allow-clear="" :placeholder="$t('maintenance.repair.selectDevice')" :tree-data="deviceTree" :replace-fields="{value:'key',title:'text',children:'children'}" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" tree-default-expand-all="" tree-node-filter-prop="title" v-model:value="repairTreeKeys" @change="syncRepairTargets">
                                                                            </a-tree-select>
                                                                          </a-form-model-item>
                                                                        </template>
                                                                        <template v-else>
                                                                          <a-form-model-item :label="$t('maintenance.repair.deviceArchive')" required="">
                                                                            <a-select style="width: 100%" show-search="" allow-clear="" :placeholder="$t('maintenance.repair.selectArchive')" v-model:value="form.target_uuid" @change="syncRepairArchive">
                                                                              <template :key="item.uuid" v-for="item in archives">
                                                                                <a-select-option :value="item.uuid" >
                                                                                  {{ item.device_name }}</a-select-option>
                                                                                </template>
                                                                              </a-select>
                                                                            </a-form-model-item>
                                                                          </template>
                                                                          <a-form-model-item :label="$t('maintenance.fields.title')" required="">
                                                                            <a-input :max-length="250" v-model:value="form.title">
                                                                            </a-input>
                                                                          </a-form-model-item>
                                                                          <a-form-model-item :label="$t('maintenance.repair.description')" required="">
                                                                            <a-textarea :rows="5" :max-length="240" :placeholder="$t('maintenance.repair.descriptionPlaceholder')" v-model:value="form.description">
                                                                            </a-textarea>
                                                                            <div class="repair-description-counter">
                                                                              {{ (form.description||'').length }} / 240</div>
                                                                            </a-form-model-item>
                                                                            <a-form-model-item :label="$t('maintenance.repair.uploadImages')">
                                                                              <div class="repair-upload-list">
                                                                                <template :key="''.concat(item.name,'-').concat(index)" v-for="(item, index) in form.images">
                                                                                  <div class="repair-image-item" >
                                                                                    <img :src="item.url" :alt="item.name"/>
                                                                                    <a-button class="repair-image-remove" type="link" icon="close-circle" @click="removeRepairImage(index)">
                                                                                    </a-button>
                                                                                  </div>
                                                                                </template>
                                                                                <template v-if="form.images.length<5">
                                                                                  <a-upload accept=".jpg,.jpeg,.png,image/jpeg,image/png" :multiple="true" :show-upload-list="false" :before-upload="beforeRepairUpload">
                                                                                    <div class="repair-upload-entry">
                                                                                      <AppIcon name="plus">
                                                                                      </AppIcon>
                                                                                    </div>
                                                                                  </a-upload>
                                                                                </template>
                                                                              </div>
                                                                              <div class="repair-upload-tip">
                                                                                {{ $t('maintenance.repair.uploadTip') }}</div>
                                                                              </a-form-model-item>
                                                                              <a-form-model-item :label="$t('maintenance.repair.reporter')" required="">
                                                                                <a-input :placeholder="$t('maintenance.repair.reporterPlaceholder')" v-model:value="form.reporter_name">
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
                                                                              <a-modal :title="editing?$t('maintenance.edit'):createText" :open="visible" :confirm-loading="saving" @ok="save" @cancel="(event) => { visible=false; }">
                                                                                <a-form-model :model="form" :label-col="{span:6}" :wrapper-col="{span:17}">
                                                                                  <template v-if="needsDevice&amp;&amp;'plan'!==mode">
                                                                                    <a-form-model-item :label="$t('maintenance.fields.device')">
                                                                                      <a-select style="width: 100%" show-search="" allow-clear="" v-model:value="form.device_uuid" @change="syncDevice">
                                                                                        <template :key="item.uuid" v-for="item in devices">
                                                                                          <a-select-option :value="item.uuid" >
                                                                                            {{ item.name }}</a-select-option>
                                                                                          </template>
                                                                                        </a-select>
                                                                                      </a-form-model-item>
                                                                                    </template>
                                                                                    <template v-if="needsTitle">
                                                                                      <a-form-model-item :label="$t('maintenance.fields.title')">
                                                                                        <a-input v-model:value="form.title">
                                                                                        </a-input>
                                                                                      </a-form-model-item>
                                                                                    </template>
                                                                                    <template v-if="needsDescription">
                                                                                      <a-form-model-item :label="$t('maintenance.fields.description')">
                                                                                        <a-textarea :rows="3" v-model:value="form.description">
                                                                                        </a-textarea>
                                                                                      </a-form-model-item>
                                                                                    </template>
                                                                                    <template v-if="'repair'===mode">
                                                                                      <a-form-model-item :label="$t('maintenance.fields.priority')">
                                                                                        <a-select style="width: 100%" v-model:value="form.priority">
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
                                                                                              <a-select style="width: 100%" allow-clear="" v-model:value="form.assignee_uuid" @change="syncAssignee">
                                                                                                <template :key="item.uuid" v-for="item in users">
                                                                                                  <a-select-option :value="item.uuid" >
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
                                                                                                <a-select style="width: 100%" v-model:value="form.status">
                                                                                                  <template :key="item.value" v-for="item in statusOptions">
                                                                                                    <a-select-option :value="item.value" >
                                                                                                      {{ item.label }}</a-select-option>
                                                                                                    </template>
                                                                                                  </a-select>
                                                                                                </a-form-model-item>
                                                                                              </template>
                                                                                              <template v-if="'archive'===mode">
                                                                                                <a-form-model-item :label="$t('maintenance.fields.manufacturer')">
                                                                                                  <a-input v-model:value="form.manufacturer">
                                                                                                  </a-input>
                                                                                                </a-form-model-item>
                                                                                                <a-form-model-item :label="$t('maintenance.fields.model')">
                                                                                                  <a-input v-model:value="form.model">
                                                                                                  </a-input>
                                                                                                </a-form-model-item>
                                                                                                <a-form-model-item :label="$t('maintenance.fields.serialNumber')">
                                                                                                  <a-input v-model:value="form.serial_number">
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
                                                                                                  <a-textarea :rows="3" v-model:value="form.remark">
                                                                                                  </a-textarea>
                                                                                                </a-form-model-item>
                                                                                              </template>
                                                                                            </a-form-model>
                                                                                          </a-modal>
                                                                                        </template>
                                                                                      </template>
                                                                                    </a-card>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { typeOfValue } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import { toPair } from "@/utils/common/collection";
import * as monitorApi from "@/api/services/MonitorApi";
import * as maintenanceApi from "@/api/services/MaintenanceApi";
import moment from "moment";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale as __getLocale } from "@/locales";
defineOptions({ name: "MaintenancePage" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = moment;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const loading = __ref(undefined);
const saving = __ref(undefined);
const visible = __ref(undefined);
const editing = __ref(undefined);
const keyword = __ref(undefined);
const status = __ref(undefined);
const dataList = __ref(undefined);
const devices = __ref(undefined);
const deviceTree = __ref(undefined);
const archives = __ref(undefined);
const organization = __ref(undefined);
const users = __ref(undefined);
const planTargetType = __ref(undefined);
const planTreeKeys = __ref(undefined);
const repairTreeKeys = __ref(undefined);
const alarmPrefillKey = __ref(undefined);
const form = __ref(undefined);
const stats = __ref(undefined);
const mode = __computed(function () {
  var selectedValue = __vm.$route.path || "";
  if (selectedValue.endsWith("/MaintenancePlan")) return "plan";
  if (selectedValue.endsWith("/MaintenanceRepair")) return "repair";
  if (selectedValue.endsWith("/MaintenanceWorkOrder")) return "workOrder";
  if (selectedValue.endsWith("/MaintenanceMyWorkOrder")) return "myWorkOrder";
  if (selectedValue.endsWith("/MaintenanceDeviceArchive")) return "archive";
  var selectedValueSecondary = __vm.$route.name || "";
  return "维保计划" === selectedValueSecondary ? "plan" : "维保报修" === selectedValueSecondary ? "repair" : "工单管理" === selectedValueSecondary ? "workOrder" : "我的工单" === selectedValueSecondary ? "myWorkOrder" : "archive";
});
const title = __computed(function () {
  return __vm.translateMaintenanceText(__vm.$t("maintenance.titles.".concat(__vm.mode)));
});
const createText = __computed(function () {
  return "plan" === __vm.mode ? __vm.$t("maintenance.plan.create") : "repair" === __vm.mode ? __vm.$t("maintenance.submitRepair") : __vm.$t("maintenance.create");
});
const isManager = __computed(function () {
  return (__vm.$store.getters["account/roles"] || []).some(function (entryItem?: DynamicValue) {
    return "Admin" === entryItem || "Operator" === entryItem || "Admin" === entryItem.id || "Operator" === entryItem.id;
  });
});
const canCreate = __computed(function () {
  return "repair" === __vm.mode || __vm.isManager && ["plan", "archive"].includes(__vm.mode);
});
const canEdit = __computed(function () {
  return "myWorkOrder" === __vm.mode || __vm.isManager && ["plan", "workOrder", "archive"].includes(__vm.mode);
});
const canDelete = __computed(function () {
  return __vm.isManager && ["plan", "repair", "workOrder", "archive"].includes(__vm.mode);
});
const canCreateOrder = __computed(function () {
  return __vm.isManager;
});
const needsDevice = __computed(function () {
  return ["plan", "repair", "archive"].includes(__vm.mode);
});
const needsTitle = __computed(function () {
  return ["plan", "repair"].includes(__vm.mode);
});
const needsDescription = __computed(function () {
  return ["repair", "myWorkOrder"].includes(__vm.mode);
});
const needsRemark = __computed(function () {
  return ["plan", "workOrder", "myWorkOrder", "archive"].includes(__vm.mode);
});
const showStatusField = __computed(function () {
  return ["plan", "workOrder", "myWorkOrder", "archive"].includes(__vm.mode);
});
const statusOptions = __computed(function () {
  var componentInstance = __vm;
  return ({
    plan: [["active", "maintenance.status.active"], ["paused", "maintenance.status.paused"]],
    repair: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["closed", "maintenance.status.closed"]],
    workOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
    myWorkOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
    archive: [["active", "maintenance.status.active"], ["disabled", "maintenance.status.disabled"], ["scrapped", "maintenance.status.scrapped"]]
  } as Record<string, DynamicValue>)[__vm.mode].map(function (entryItemSecondary?: DynamicValue) {
    return {
      value: entryItemSecondary[0],
      label: componentInstance.$t(entryItemSecondary[1])
    };
  });
});
const maintenanceUnits = __computed(function () {
  var componentInstanceSecondary = __vm;
  return ["day", "week", "month", "year"].map(function (entryItemTertiary?: DynamicValue) {
    return {
      value: entryItemTertiary,
      label: componentInstanceSecondary.$t("maintenance.units.".concat(entryItemTertiary))
    };
  });
});
const summaryItems = __computed(function () {
  var selectedValueTertiary: Record<string, DynamicValue> = "US" === String(__vm.$i18n && __getLocale() || "").toUpperCase() ? {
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
  return Object.keys(selectedValueTertiary).map(function (entryItemQuaternary?: DynamicValue) {
    return {
      key: entryItemQuaternary,
      label: selectedValueTertiary[entryItemQuaternary]
    };
  });
});
const deviceMap = __computed(function () {
  var resultRecord: DynamicValue = {};
  __vm.devices.forEach(function (entryItemQuinary?: DynamicValue) {
    entryItemQuinary.uuid && (resultRecord[entryItemQuinary.uuid] = {
      uuid: entryItemQuinary.uuid,
      name: entryItemQuinary.name
    });
  });
  var handleAction = function (itemValue?: DynamicValue) {
    (itemValue || []).forEach(function (entryItemSenary?: DynamicValue) {
      entryItemSenary.value && entryItemSenary.value.type === 1 && entryItemSenary.key && (resultRecord[entryItemSenary.key] = {
        uuid: entryItemSenary.key,
        name: entryItemSenary.text
      });
      handleAction(entryItemSenary.children);
    });
  };
  return handleAction(__vm.deviceTree), resultRecord;
});
const actionColumn = __computed(function () {
  return {
    title: __vm.$t("maintenance.fields.actions"),
    key: "actions",
    scopedSlots: {
      customRender: "actions"
    }
  };
});
const columns = __computed(function () {
  var itemList: DynamicValue[] = [{
    title: __vm.$t("maintenance.fields.device"),
    dataIndex: "device_name",
    key: "device_name"
  }, {
    title: __vm.$t("maintenance.fields.title"),
    dataIndex: "title",
    key: "title",
    scopedSlots: {
      customRender: "maintenanceTitle"
    }
  }, {
    title: __vm.$t("maintenance.fields.status"),
    dataIndex: "status",
    key: "status",
    scopedSlots: {
      customRender: "status"
    }
  }];
  return "plan" === __vm.mode ? [{
    title: __vm.$t("maintenance.plan.organization"),
    dataIndex: "organization_name",
    key: "organization_name"
  }, {
    title: __vm.$t("maintenance.plan.planName"),
    dataIndex: "title",
    key: "title",
    scopedSlots: {
      customRender: "maintenanceTitle"
    }
  }, {
    title: __vm.$t("maintenance.plan.target"),
    dataIndex: "target_name",
    key: "target_name"
  }, {
    title: __vm.$t("maintenance.plan.cycle"),
    dataIndex: "cycle_value",
    key: "cycle_value",
    scopedSlots: {
      customRender: "planCycle"
    }
  }, {
    title: __vm.$t("maintenance.plan.startDate"),
    dataIndex: "start_date",
    key: "start_date"
  }, {
    title: __vm.$t("maintenance.fields.status"),
    dataIndex: "status",
    key: "status",
    scopedSlots: {
      customRender: "status"
    }
  }, __vm.actionColumn] : "repair" === __vm.mode ? ([] as DynamicValue[]).concat(itemList, [{
    title: __vm.$t("maintenance.fields.reporter"),
    dataIndex: "reporter_name",
    key: "reporter_name"
  }, {
    title: __vm.$t("maintenance.fields.priority"),
    dataIndex: "priority",
    key: "priority",
    scopedSlots: {
      customRender: "priority"
    }
  }, __vm.actionColumn]) : "workOrder" === __vm.mode || "myWorkOrder" === __vm.mode ? ([] as DynamicValue[]).concat(itemList, [{
    title: __vm.$t("maintenance.fields.nextDate"),
    dataIndex: "scheduled_date",
    key: "scheduled_date"
  }, {
    title: __vm.$t("maintenance.fields.dispatcher"),
    dataIndex: "dispatcher_name",
    key: "dispatcher_name",
    scopedSlots: {
      customRender: "dispatcher"
    }
  }, {
    title: __vm.$t("maintenance.fields.assignee"),
    dataIndex: "assignee_name",
    key: "assignee_name"
  }, {
    title: __vm.$t("maintenance.fields.alarm"),
    dataIndex: "alarm_count",
    key: "alarm_count",
    scopedSlots: {
      customRender: "alarms"
    }
  }, __vm.actionColumn]) : [{
    title: __vm.$t("maintenance.fields.device"),
    dataIndex: "device_name",
    key: "device_name"
  }, {
    title: __vm.$t("maintenance.fields.manufacturer"),
    dataIndex: "manufacturer",
    key: "manufacturer"
  }, {
    title: __vm.$t("maintenance.fields.model"),
    dataIndex: "model",
    key: "model"
  }, {
    title: __vm.$t("maintenance.fields.serialNumber"),
    dataIndex: "serial_number",
    key: "serial_number"
  }, {
    title: __vm.$t("maintenance.fields.status"),
    dataIndex: "status",
    key: "status",
    scopedSlots: {
      customRender: "status"
    }
  }, __vm.actionColumn];
});
function loadOptions() {
  var componentInstanceTertiary = __vm;
  Promise.all([maintenanceApi.actiona.options(), monitorApi.monitorTree().catch(function () {
    return {
      data: {}
    };
  })]).then(function (currentValue?: DynamicValue) {
    var computedValueSecondary = toPair(currentValue, 2),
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
}
function applyAlarmPrefill(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var selectedValueOctonary = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  if ("repair" === __vm.mode) {
    var selectedValueNonary = __vm.$route.query || {},
      stringValue = String(selectedValueNonary.alarm_id || "");
    if (stringValue) {
      if ("1" === selectedValueNonary.alarm_prefill) {
        var stringValueSecondary = String(selectedValueNonary.device_uuid || ""),
          derivedList = "".concat(stringValue, ":").concat(stringValueSecondary);
        if ((selectedValueOctonary || __vm.alarmPrefillKey !== derivedList) && (!(selectedValueOctonary && __vm.form.alarm_id === stringValue && stringValueSecondary && __vm.form.device_uuids && __vm.form.device_uuids.length) || __vm.form.device_uuids.includes(stringValueSecondary))) {
          if (__vm.form.alarm_id !== stringValue) {
            __vm.form = {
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
            __vm.editing = false;
            var selectedValueDenary = __vm.$store.getters["account/user"] || {};
            __vm.form.reporter_name = selectedValueDenary.name || selectedValueDenary.Name || selectedValueDenary.username || selectedValueDenary.Username || "";
          }
          if (__vm.form.alarm_id = stringValue, !stringValueSecondary) return __vm.alarmPrefillKey = derivedList, __vm.visible = true, void __vm.clearAlarmPrefillQuery(selectedValueNonary);
          var selectedValueAuxiliary = __vm.deviceMap[stringValueSecondary] || {
            uuid: stringValueSecondary,
            name: String(selectedValueNonary.device_name || "")
          };
          __vm.form.target_type = "device_list";
          __vm.form.target_uuid = selectedValueAuxiliary.uuid;
          __vm.form.target_name = selectedValueAuxiliary.name;
          __vm.form.device_uuid = selectedValueAuxiliary.uuid;
          __vm.form.device_name = selectedValueAuxiliary.name;
          __vm.form.device_uuids = [selectedValueAuxiliary.uuid];
          __vm.form.device_names = selectedValueAuxiliary.name ? [selectedValueAuxiliary.name] : [];
          __vm.repairTreeKeys = [selectedValueAuxiliary.uuid];
          __vm.alarmPrefillKey = derivedList;
          __vm.visible = true;
          __vm.clearAlarmPrefillQuery(selectedValueNonary);
        }
      } else __vm.clearAlarmPrefillQuery(selectedValueNonary);
    }
  }
}
function clearAlarmPrefillQuery(fieldValue) {
  var computedValueTertiary = mergeRecords({}, fieldValue);
  delete computedValueTertiary.alarm_id;
  delete computedValueTertiary.device_uuid;
  delete computedValueTertiary.device_name;
  delete computedValueTertiary.alarm_prefill;
  __vm.$router.replace({
    path: __vm.$route.path,
    query: computedValueTertiary
  });
}
function load() {
  var componentInstanceQuaternary = __vm;
  __vm.loading = true;
  var keywordRecord: Record<string, DynamicValue> = {
    keyword: __vm.keyword,
    status: __vm.status || ""
  };
  "plan" === __vm.mode && (keywordRecord.target_type = __vm.planTargetType || "");
  var archiveListValue = maintenanceApi.actiona.archiveList;
  "plan" === __vm.mode && (archiveListValue = maintenanceApi.actiona.planList);
  "repair" === __vm.mode && (archiveListValue = maintenanceApi.actiona.repairList);
  "workOrder" === __vm.mode && (archiveListValue = maintenanceApi.actiona.workOrderList);
  "myWorkOrder" === __vm.mode && (archiveListValue = maintenanceApi.actiona.myWorkOrderList);
  archiveListValue(keywordRecord).then(function (response?: DynamicValue) {
    var selectedValueAlternate = response.data || {};
    componentInstanceQuaternary.dataList = selectedValueAlternate.list || selectedValueAlternate.data || [];
  }).finally(function () {
    componentInstanceQuaternary.loading = false;
  });
}
function loadStats() {
  var componentInstanceQuinary = __vm;
  maintenanceApi.actiona.stats().then(function (responseSecondary?: DynamicValue) {
    var selectedValueBackup = responseSecondary.data || {},
      selectedValueCached = selectedValueBackup.data && !Array.isArray(selectedValueBackup.data) ? selectedValueBackup.data : selectedValueBackup;
    componentInstanceQuinary.stats = mergeRecords(mergeRecords({}, componentInstanceQuinary.stats), selectedValueCached || {});
  }).catch(function () {});
}
function openCreate() {
  if (__vm.editing = false, __vm.form = {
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
  }, __vm.planTreeKeys = [], __vm.repairTreeKeys = [], "repair" === __vm.mode) {
    var selectedValueCandidate = __vm.$store.getters["account/user"] || {};
    __vm.form.reporter_name = selectedValueCandidate.name || selectedValueCandidate.Name || selectedValueCandidate.username || selectedValueCandidate.Username || "";
  }
  __vm.form.status = __vm.statusOptions[0] && __vm.statusOptions[0].value;
  "plan" === __vm.mode && (__vm.form.start_date = computedValue().format("YYYY-MM-DD"), __vm.form.next_date = __vm.form.start_date);
  __vm.visible = true;
}
function openEdit(imagesValue) {
  __vm.editing = true;
  __vm.form = mergeRecords(mergeRecords({}, {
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
  __vm.form.images = __vm.parseImages(imagesValue.images);
  "plan" === __vm.mode ? (__vm.form.target_type = imagesValue.target_type || "device_list", __vm.form.target_uuid = imagesValue.target_uuid || imagesValue.archive_uuid || imagesValue.device_uuid || "", __vm.form.target_name = imagesValue.target_name || imagesValue.device_name || "", __vm.form.device_uuids = __vm.parseList(imagesValue.device_uuids), "device_list" === __vm.form.target_type && __vm.form.device_uuids.length === 0 && __vm.form.target_uuid && (__vm.form.device_uuids = [__vm.form.target_uuid]), __vm.form.device_names = __vm.parseList(imagesValue.device_names), "device_list" === __vm.form.target_type && __vm.form.device_names.length === 0 && __vm.form.target_name && (__vm.form.device_names = [__vm.form.target_name]), __vm.planTreeKeys = __vm.form.device_uuids.slice(), "device_archive" === __vm.form.target_type && (__vm.planTreeKeys = []), __vm.form.start_date = imagesValue.start_date || imagesValue.next_date || "", __vm.form.warranty_value = Number(imagesValue.warranty_value || 0), __vm.form.cycle_value = Number(imagesValue.cycle_value || 1), __vm.form.dispatch_advance_value = Number(imagesValue.dispatch_advance_value || 1)) : "repair" === __vm.mode && (__vm.form.target_type = imagesValue.target_type || "device_list", __vm.form.target_uuid = imagesValue.target_uuid || imagesValue.archive_uuid || imagesValue.device_uuid || "", __vm.form.target_name = imagesValue.target_name || imagesValue.device_name || "", __vm.form.device_uuids = __vm.parseList(imagesValue.device_uuids), __vm.form.device_uuids.length === 0 && __vm.form.device_uuid && (__vm.form.device_uuids = [__vm.form.device_uuid]), __vm.repairTreeKeys = "device_list" === __vm.form.target_type ? __vm.form.device_uuids.slice() : []);
  __vm.visible = true;
}
function syncDevice(entryValue) {
  var findValue = __vm.devices.find(function (entryItemSeptenary?: DynamicValue) {
    return entryItemSeptenary.uuid === entryValue;
  });
  __vm.form.device_name = findValue ? findValue.name : "";
}
function syncAssignee(dataValue) {
  var findValueSecondary = __vm.users.find(function (entryItemOctonary?: DynamicValue) {
    return entryItemOctonary.uuid === dataValue;
  });
  __vm.form.assignee_name = findValueSecondary ? findValueSecondary.name || findValueSecondary.username : "";
}
function onPlanTargetTypeChange() {
  __vm.form.target_uuid = "";
  __vm.form.target_name = "";
  __vm.form.device_uuids = [];
  __vm.form.device_names = [];
  __vm.planTreeKeys = [];
  __vm.form.device_uuid = "";
  __vm.form.device_name = "";
  __vm.form.archive_uuid = "";
  __vm.form.archive_name = "";
}
function syncPlanTarget(optionValue) {
  if ("device_archive" === __vm.form.target_type) {
    var findValueTertiary = __vm.archives.find(function (entryItemNonary?: DynamicValue) {
      return entryItemNonary.uuid === optionValue;
    });
    __vm.form.archive_uuid = findValueTertiary ? findValueTertiary.uuid : "";
    __vm.form.archive_name = findValueTertiary ? findValueTertiary.device_name : "";
    __vm.form.target_name = findValueTertiary ? findValueTertiary.device_name : "";
    __vm.form.device_uuid = findValueTertiary ? findValueTertiary.device_uuid : "";
    __vm.form.device_name = findValueTertiary ? findValueTertiary.device_name : "";
  } else {
    var findValueQuaternary = __vm.devices.find(function (entryItemDenary?: DynamicValue) {
      return entryItemDenary.uuid === optionValue;
    });
    __vm.form.device_uuid = findValueQuaternary ? findValueQuaternary.uuid : "";
    __vm.form.device_name = findValueQuaternary ? findValueQuaternary.name : "";
    __vm.form.target_name = findValueQuaternary ? findValueQuaternary.name : "";
    __vm.form.archive_uuid = "";
    __vm.form.archive_name = "";
  }
}
function syncPlanTargets(inputValue) {
  var componentInstanceSenary = __vm,
    getSelectedDeviceUuidsValue = __vm.getSelectedDeviceUuids(inputValue),
    derivedListSecondary = getSelectedDeviceUuidsValue.map(function (entryItemAuxiliary?: DynamicValue) {
      return componentInstanceSenary.deviceMap[entryItemAuxiliary];
    }).filter(Boolean).map(function (entryItemAlternate?: DynamicValue) {
      return entryItemAlternate.name;
    });
  __vm.form.device_uuids = getSelectedDeviceUuidsValue;
  __vm.form.device_names = derivedListSecondary;
  __vm.form.target_uuid = getSelectedDeviceUuidsValue[0] || "";
  __vm.form.target_name = derivedListSecondary.join(", ");
  __vm.form.device_uuid = getSelectedDeviceUuidsValue[0] || "";
  __vm.form.device_name = derivedListSecondary[0] || "";
}
function onRepairTargetTypeChange() {
  __vm.form.target_uuid = "";
  __vm.form.target_name = "";
  __vm.form.archive_uuid = "";
  __vm.form.archive_name = "";
  __vm.form.device_uuid = "";
  __vm.form.device_name = "";
  __vm.form.device_uuids = [];
  __vm.form.device_names = [];
  __vm.repairTreeKeys = [];
}
function syncRepairTargets(resultValue) {
  var componentInstanceSeptenary = __vm,
    getSelectedDeviceUuidsValueSecondary = __vm.getSelectedDeviceUuids(resultValue),
    derivedListTertiary = getSelectedDeviceUuidsValueSecondary.map(function (entryItemBackup?: DynamicValue) {
      return componentInstanceSeptenary.deviceMap[entryItemBackup];
    }).filter(Boolean).map(function (entryItemCached?: DynamicValue) {
      return entryItemCached.name;
    });
  __vm.form.device_uuids = getSelectedDeviceUuidsValueSecondary;
  __vm.form.device_names = derivedListTertiary;
  __vm.form.device_uuid = getSelectedDeviceUuidsValueSecondary[0] || "";
  __vm.form.device_name = derivedListTertiary[0] || "";
  __vm.form.target_uuid = getSelectedDeviceUuidsValueSecondary[0] || "";
  __vm.form.target_name = derivedListTertiary.join(", ");
  __vm.form.archive_uuid = "";
  __vm.form.archive_name = "";
}
function syncRepairArchive(cellValue) {
  var findValueQuinary = __vm.archives.find(function (entryItemCandidate?: DynamicValue) {
    return entryItemCandidate.uuid === cellValue;
  });
  __vm.form.archive_uuid = findValueQuinary ? findValueQuinary.uuid : "";
  __vm.form.archive_name = findValueQuinary ? findValueQuinary.device_name : "";
  __vm.form.target_uuid = findValueQuinary ? findValueQuinary.uuid : "";
  __vm.form.target_name = findValueQuinary ? findValueQuinary.device_name : "";
  __vm.form.device_uuid = findValueQuinary ? findValueQuinary.device_uuid : "";
  __vm.form.device_name = findValueQuinary ? findValueQuinary.device_name : "";
  __vm.form.device_uuids = findValueQuinary && findValueQuinary.device_uuid ? [findValueQuinary.device_uuid] : [];
  __vm.form.device_names = findValueQuinary && findValueQuinary.device_name ? [findValueQuinary.device_name] : [];
  __vm.repairTreeKeys = [];
}
function parseImages(rowValue) {
  if (Array.isArray(rowValue)) return rowValue;
  if (!rowValue) return [];
  try {
    var parsedData = JSON.parse(rowValue);
    return Array.isArray(parsedData) ? parsedData : [];
  } catch (localValue: DynamicValue) {
    return [];
  }
}
function beforeRepairUpload(recordItemSecondary) {
  var componentInstanceOctonary = __vm,
    normalizedText = String(recordItemSecondary.type || "").toLowerCase(),
    popValue: DynamicValue = String(recordItemSecondary.name || "").toLowerCase().split(".").pop();
  if (!["image/jpeg", "image/png"].includes(normalizedText) && !["jpg", "jpeg", "png"].includes(popValue)) return __message.error(__vm.$t("maintenance.repair.invalidImageType")), false;
  if (recordItemSecondary.size > 5242880) return __message.error(__vm.$t("maintenance.repair.invalidImageSize")), false;
  if (__vm.form.images.length >= 5) return __message.warning(__vm.$t("maintenance.repair.maxImages")), false;
  var fileReaderInstance = new FileReader();
  return fileReaderInstance.onload = function (event?: DynamicValue) {
    componentInstanceOctonary.form.images.length < 5 && componentInstanceOctonary.form.images.push({
      name: recordItemSecondary.name,
      url: event.target.result
    });
  }, fileReaderInstance.onerror = function () {
    return __message.error(componentInstanceOctonary.$t("maintenance.repair.imageReadFailed"));
  }, fileReaderInstance.readAsDataURL(recordItemSecondary), false;
}
function removeRepairImage(payloadValue) {
  __vm.form.images.splice(payloadValue, 1);
}
function decorateDeviceTree(fieldValueSecondary) {
  var componentInstanceNonary = __vm;
  return (fieldValueSecondary || []).map(function (entryItemCaptured?: DynamicValue) {
    return mergeRecords(mergeRecords({}, entryItemCaptured), {}, {
      children: componentInstanceNonary.decorateDeviceTree(entryItemCaptured.children)
    });
  });
}
function getSelectedDeviceUuids(fieldValueTertiary) {
  var valueSet = new Set(Array.isArray(fieldValueTertiary) ? fieldValueTertiary : []),
    itemListSecondary: DynamicValue[] = [],
    resultRecordSecondary: Record<string, DynamicValue> = {},
    handleActionSecondary = function (fieldValueQuaternary?: DynamicValue) {
      (fieldValueQuaternary || []).forEach(function (entryItemCombined?: DynamicValue) {
        (entryItemCombined.value || {}).type === 1 && entryItemCombined.key && !resultRecordSecondary[entryItemCombined.key] && (resultRecordSecondary[entryItemCombined.key] = true, itemListSecondary.push(entryItemCombined.key));
        handleActionSecondary(entryItemCombined.children);
      });
    },
    handleActionTertiary = function (fieldValueQuinary?: DynamicValue) {
      (fieldValueQuinary || []).forEach(function (entryItemCompact?: DynamicValue) {
        valueSet.has(entryItemCompact.key) && (entryItemCompact.value && entryItemCompact.value.type === 1 ? resultRecordSecondary[entryItemCompact.key] || (resultRecordSecondary[entryItemCompact.key] = true, itemListSecondary.push(entryItemCompact.key)) : handleActionSecondary(entryItemCompact.children));
        handleActionTertiary(entryItemCompact.children);
      });
    };
  return handleActionTertiary(__vm.deviceTree), itemListSecondary;
}
function parseList(fieldValueSenary) {
  if (Array.isArray(fieldValueSenary)) return fieldValueSenary;
  if (!fieldValueSenary) return [];
  try {
    var parsedDataSecondary = JSON.parse(fieldValueSenary);
    return Array.isArray(parsedDataSecondary) ? parsedDataSecondary : [fieldValueSenary];
  } catch (currentValueSecondary: DynamicValue) {
    return String(fieldValueSenary).split(",").map(function (entryItemComputed?: DynamicValue) {
      return entryItemComputed.trim();
    }).filter(Boolean);
  }
}
function datePickerValue(fieldValueSeptenary) {
  return fieldValueSeptenary ? computedValue(fieldValueSeptenary, "YYYY-MM-DD") : null;
}
function onDateChange(fieldValueOctonary, formatValue) {
  __vm.form[fieldValueOctonary] = formatValue ? formatValue.format("YYYY-MM-DD") : "";
  "start_date" !== fieldValueOctonary || __vm.form.next_date || (__vm.form.next_date = __vm.form.start_date);
}
function save() {
  var componentInstanceDenary = __vm;
  if (("plan" !== __vm.mode || __vm.validatePlan()) && ("repair" !== __vm.mode || __vm.validateRepair())) {
    var currentValueTertiary: DynamicValue;
    __vm.saving = true;
    "plan" === __vm.mode && (currentValueTertiary = __vm.editing ? maintenanceApi.actiona.planEdit : maintenanceApi.actiona.planAdd);
    "repair" === __vm.mode && (currentValueTertiary = maintenanceApi.actiona.repairAdd);
    "workOrder" === __vm.mode && (currentValueTertiary = maintenanceApi.actiona.workOrderEdit);
    "myWorkOrder" === __vm.mode && (currentValueTertiary = maintenanceApi.actiona.myWorkOrderEdit);
    "archive" === __vm.mode && (currentValueTertiary = __vm.editing ? maintenanceApi.actiona.archiveEdit : maintenanceApi.actiona.archiveAdd);
    "plan" === __vm.mode && (__vm.form.next_date = __vm.form.start_date, __vm.form.cycle_type = "".concat(__vm.form.cycle_value).concat(__vm.form.cycle_unit));
    var computedValueQuaternary = mergeRecords({}, __vm.form);
    "plan" === __vm.mode && (computedValueQuaternary.device_uuids = JSON.stringify(__vm.form.device_uuids || []), computedValueQuaternary.device_names = JSON.stringify(__vm.form.device_names || []));
    "repair" === __vm.mode && (computedValueQuaternary.alarm_id = __vm.form.alarm_id ? Number(__vm.form.alarm_id) : 0, computedValueQuaternary.device_uuids = JSON.stringify(__vm.form.device_uuids || []), computedValueQuaternary.device_names = JSON.stringify(__vm.form.device_names || []), computedValueQuaternary.images = JSON.stringify(__vm.form.images || []));
    currentValueTertiary(computedValueQuaternary).then(function () {
      __message.success(componentInstanceDenary.$t("maintenance.saveSuccess"));
      componentInstanceDenary.visible = false;
      componentInstanceDenary.load();
      componentInstanceDenary.loadStats();
    }).catch(function () {
      __message.error(componentInstanceDenary.$t("maintenance.saveFailed"));
    }).finally(function () {
      componentInstanceDenary.saving = false;
    });
  }
}
function validatePlan() {
  var selectedValueCaptured = "device_list" === __vm.form.target_type ? __vm.form.device_uuids && __vm.form.device_uuids.length > 0 : __vm.form.target_uuid;
  return __vm.form.title && selectedValueCaptured && __vm.form.start_date ? !(!__vm.form.cycle_value || __vm.form.cycle_value < 1) || (__message.warning(__vm.$t("maintenance.plan.invalidCycle")), false) : (__message.warning(__vm.$t("maintenance.plan.requiredFields")), false);
}
function validateRepair() {
  return !!(("device_archive" === __vm.form.target_type ? Boolean(__vm.form.target_uuid) : Boolean(__vm.form.device_uuids && __vm.form.device_uuids.length)) && String(__vm.form.title || "").trim() && String(__vm.form.description || "").trim() && String(__vm.form.reporter_name || "").trim()) || (__message.warning(__vm.$t("maintenance.repair.requiredFields")), false);
}
function remove(recordData) {
  var currentValueQuaternary: DynamicValue,
    componentInstanceAuxiliary = __vm;
  "plan" === __vm.mode && (currentValueQuaternary = maintenanceApi.actiona.planDelete);
  "repair" === __vm.mode && (currentValueQuaternary = maintenanceApi.actiona.repairDelete);
  "workOrder" === __vm.mode && (currentValueQuaternary = maintenanceApi.actiona.workOrderDelete);
  "archive" === __vm.mode && (currentValueQuaternary = maintenanceApi.actiona.archiveDelete);
  currentValueQuaternary({
    uuid: recordData.uuid
  }).then(function (responseTertiary?: DynamicValue) {
    var selectedValueCombined = responseTertiary && responseTertiary.data ? Number(responseTertiary.data.code) : -1;
    if (![0, 200].includes(selectedValueCombined)) throw new Error("maintenance delete failed");
    __message.success(componentInstanceAuxiliary.$t("maintenance.deleteSuccess"));
    componentInstanceAuxiliary.load();
    componentInstanceAuxiliary.loadStats();
  }).catch(function () {
    __message.error(componentInstanceAuxiliary.$t("maintenance.deleteFailed"));
  });
}
function canDeleteRecord(workOrderUuidValue) {
  return !!__vm.canDelete && ("repair" !== __vm.mode || !workOrderUuidValue.work_order_uuid);
}
function createOrder(recordItem) {
  var componentInstanceAlternate = __vm;
  __confirm({
    title: __vm.$t("maintenance.createOrder"),
    content: __vm.$t("maintenance.confirmCreateOrder"),
    onOk: function () {
      return maintenanceApi.actiona.repairCreateOrder({
        uuid: recordItem.uuid
      }).then(function () {
        __message.success(componentInstanceAlternate.$t("maintenance.orderCreated"));
        componentInstanceAlternate.load();
        componentInstanceAlternate.loadStats();
      }).catch(function () {
        __message.error(componentInstanceAlternate.$t("maintenance.createOrderFailed"));
      });
    }
  });
}
function alarmSummary(alarmsValue) {
  var componentInstanceBackup = __vm;
  return (Array.isArray(alarmsValue && alarmsValue.alarms) ? alarmsValue.alarms : alarmsValue && alarmsValue.alarms ? [alarmsValue.alarms] : []).map(function (entryItemContextual?: DynamicValue) {
    return entryItemContextual && "object" === typeOfValue(entryItemContextual) ? componentInstanceBackup.translateMaintenanceText(entryItemContextual.alarm_name || entryItemContextual.alarm_message || entryItemContextual.name || entryItemContextual.message || entryItemContextual.title) : componentInstanceBackup.translateMaintenanceText(entryItemContextual);
  }).filter(Boolean).join(", ");
}
function dispatcherLabel(fieldValueNonary) {
  return fieldValueNonary ? "system" === fieldValueNonary ? __vm.$t("maintenance.dispatcher.system") : fieldValueNonary : "-";
}
function translateMaintenanceText(fieldValueDenary) {
  var extractMaintenanceTextValue = __vm.extractMaintenanceText(fieldValueDenary);
  return extractMaintenanceTextValue ? __vm.$te(extractMaintenanceTextValue) && __vm.extractMaintenanceText(__vm.$t(extractMaintenanceTextValue)) || extractMaintenanceTextValue : "";
}
function extractMaintenanceText(mapValue) {
  var componentInstanceCached = __vm;
  if (null == mapValue) return "";
  if ("string" == typeof mapValue || "number" == typeof mapValue || "boolean" == typeof mapValue) return String(mapValue);
  if (Array.isArray(mapValue)) return mapValue.map(function (entryItemCurrent?: DynamicValue) {
    return componentInstanceCached.extractMaintenanceText(entryItemCurrent);
  }).filter(Boolean).join(", ");
  if ("object" === typeOfValue(mapValue)) for (var numericValue = 0, itemListTertiary: DynamicValue[] = [__vm.mode, "name", "title", "label", "message", "text", "value", "alarm_name", "alarm_message"]; numericValue < itemListTertiary.length; numericValue++) {
    var numericValueValue = itemListTertiary[numericValue];
    if (Object.prototype.hasOwnProperty.call(mapValue, numericValueValue)) {
      var extractMaintenanceTextValueSecondary = __vm.extractMaintenanceText(mapValue[numericValueValue]);
      if (extractMaintenanceTextValueSecondary) return extractMaintenanceTextValueSecondary;
    }
  }
  return "";
}
function statusLabel(fieldValueAuxiliary) {
  var findValueSenary = __vm.statusOptions.find(function (entryItemDerived?: DynamicValue) {
    return entryItemDerived.value === fieldValueAuxiliary;
  });
  return findValueSenary ? findValueSenary.label : fieldValueAuxiliary;
}
function cycleLabel(fieldValueAlternate) {
  return __vm.$t("maintenance.cycle.".concat(fieldValueAlternate));
}
function planCycleLabel(cycleValueValue) {
  if (!cycleValueValue) return "";
  var selectedValueCompact = cycleValueValue.cycle_value || 0,
    selectedValueComputed = cycleValueValue.cycle_unit || "day";
  return "".concat(selectedValueCompact, " ").concat(__vm.$t("maintenance.units.".concat(selectedValueComputed)));
}
function statusColor(fieldValueBackup) {
  return ({
    active: "green",
    assigned: "blue",
    in_progress: "orange",
    closed: "green",
    paused: "orange",
    pending: "gold",
    disabled: "grey",
    scrapped: "red"
  } as Record<string, DynamicValue>)[fieldValueBackup] || "blue";
}
function priorityLabel(fieldValueCached) {
  return __vm.$t("maintenance.priority.".concat(fieldValueCached));
}
function priorityColor(fieldValueCandidate) {
  return ({
    low: "green",
    medium: "orange",
    high: "red"
  } as Record<string, DynamicValue>)[fieldValueCandidate] || "blue";
}
const __state: Record<string, DynamicValue> = {
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get saving() {return saving.value;},
  set saving(v: DynamicValue) {saving.value = v;},
  get visible() {return visible.value;},
  set visible(v: DynamicValue) {visible.value = v;},
  get editing() {return editing.value;},
  set editing(v: DynamicValue) {editing.value = v;},
  get keyword() {return keyword.value;},
  set keyword(v: DynamicValue) {keyword.value = v;},
  get status() {return status.value;},
  set status(v: DynamicValue) {status.value = v;},
  get dataList() {return dataList.value;},
  set dataList(v: DynamicValue) {dataList.value = v;},
  get devices() {return devices.value;},
  set devices(v: DynamicValue) {devices.value = v;},
  get deviceTree() {return deviceTree.value;},
  set deviceTree(v: DynamicValue) {deviceTree.value = v;},
  get archives() {return archives.value;},
  set archives(v: DynamicValue) {archives.value = v;},
  get organization() {return organization.value;},
  set organization(v: DynamicValue) {organization.value = v;},
  get users() {return users.value;},
  set users(v: DynamicValue) {users.value = v;},
  get planTargetType() {return planTargetType.value;},
  set planTargetType(v: DynamicValue) {planTargetType.value = v;},
  get planTreeKeys() {return planTreeKeys.value;},
  set planTreeKeys(v: DynamicValue) {planTreeKeys.value = v;},
  get repairTreeKeys() {return repairTreeKeys.value;},
  set repairTreeKeys(v: DynamicValue) {repairTreeKeys.value = v;},
  get alarmPrefillKey() {return alarmPrefillKey.value;},
  set alarmPrefillKey(v: DynamicValue) {alarmPrefillKey.value = v;},
  get form() {return form.value;},
  set form(v: DynamicValue) {form.value = v;},
  get stats() {return stats.value;},
  set stats(v: DynamicValue) {stats.value = v;},
  get mode() {return mode.value;},
  get title() {return title.value;},
  get createText() {return createText.value;},
  get isManager() {return isManager.value;},
  get canCreate() {return canCreate.value;},
  get canEdit() {return canEdit.value;},
  get canDelete() {return canDelete.value;},
  get canCreateOrder() {return canCreateOrder.value;},
  get needsDevice() {return needsDevice.value;},
  get needsTitle() {return needsTitle.value;},
  get needsDescription() {return needsDescription.value;},
  get needsRemark() {return needsRemark.value;},
  get showStatusField() {return showStatusField.value;},
  get statusOptions() {return statusOptions.value;},
  get maintenanceUnits() {return maintenanceUnits.value;},
  get summaryItems() {return summaryItems.value;},
  get deviceMap() {return deviceMap.value;},
  get actionColumn() {return actionColumn.value;},
  get columns() {return columns.value;},
  loadOptions: loadOptions,
  applyAlarmPrefill: applyAlarmPrefill,
  clearAlarmPrefillQuery: clearAlarmPrefillQuery,
  load: load,
  loadStats: loadStats,
  openCreate: openCreate,
  openEdit: openEdit,
  syncDevice: syncDevice,
  syncAssignee: syncAssignee,
  onPlanTargetTypeChange: onPlanTargetTypeChange,
  syncPlanTarget: syncPlanTarget,
  syncPlanTargets: syncPlanTargets,
  onRepairTargetTypeChange: onRepairTargetTypeChange,
  syncRepairTargets: syncRepairTargets,
  syncRepairArchive: syncRepairArchive,
  parseImages: parseImages,
  beforeRepairUpload: beforeRepairUpload,
  removeRepairImage: removeRepairImage,
  decorateDeviceTree: decorateDeviceTree,
  getSelectedDeviceUuids: getSelectedDeviceUuids,
  parseList: parseList,
  datePickerValue: datePickerValue,
  onDateChange: onDateChange,
  save: save,
  validatePlan: validatePlan,
  validateRepair: validateRepair,
  remove: remove,
  canDeleteRecord: canDeleteRecord,
  createOrder: createOrder,
  alarmSummary: alarmSummary,
  dispatcherLabel: dispatcherLabel,
  translateMaintenanceText: translateMaintenanceText,
  extractMaintenanceText: extractMaintenanceText,
  statusLabel: statusLabel,
  cycleLabel: cycleLabel,
  planCycleLabel: planCycleLabel,
  statusColor: statusColor,
  priorityLabel: priorityLabel,
  priorityColor: priorityColor
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const __vm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
loading.value = false;
saving.value = false;
visible.value = false;
editing.value = false;
keyword.value = "";
status.value = void 0;
dataList.value = [];
devices.value = [];
deviceTree.value = [];
archives.value = [];
organization.value = {};
users.value = [];
planTargetType.value = void 0;
planTreeKeys.value = [];
repairTreeKeys.value = [];
alarmPrefillKey.value = "";
form.value = {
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
stats.value = {
  active_plans: 0,
  pending_repairs: 0,
  open_orders: 0,
  overdue_plans: 0
};
__watch(() => __getPath(__vm, "$route.path"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  __vm.status = void 0;
  __vm.form = {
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
  __vm.planTreeKeys = [];
  __vm.repairTreeKeys = [];
  __vm.alarmPrefillKey = "";
  __vm.applyAlarmPrefill();
  __vm.load();
  __vm.loadStats();
});
__watch(() => __getPath(__vm, "$route.query"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  __vm.applyAlarmPrefill();
});
(() => {
  __vm.loadOptions();
  __vm.load();
  __vm.loadStats();
})();
defineExpose(__vm);</script>
<style src="@/styles/views/ops/Maintenance.css"></style>
