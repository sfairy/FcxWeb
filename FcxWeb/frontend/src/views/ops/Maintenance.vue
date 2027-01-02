<template>

<a-card class="view-maintenance" :title="title" :bordered="false">
  <div class="maintenance-toolbar">
    <template v-if="'plan'===mode">
      <a-select class="u-width-180px" :value="organization.uuid" disabled="" :placeholder="$t('maintenance.plan.selectOrganization')">
        <template v-if="organization.uuid">
          <a-select-option :value="organization.uuid">
            {{ organization.name }}</a-select-option>
          </template>
        </a-select>
      </template>
      <template v-if="'plan'===mode">
        <a-select class="u-width-160px" allow-clear="" :placeholder="$t('maintenance.plan.allTypes')" v-model:value="planTargetType" @change="load">
          <a-select-option value="device_list">
            {{ $t('maintenance.plan.deviceList') }}</a-select-option>
            <a-select-option value="device_archive">
              {{ $t('maintenance.plan.deviceArchive') }}</a-select-option>
            </a-select>
          </template>
          <a-input-search class="u-width-260px" :placeholder="$t('maintenance.searchPlaceholder')" v-model:value="keyword" @search="load">
          </a-input-search>
          <a-select class="u-width-150px" allow-clear="" :placeholder="$t('maintenance.statusPlaceholder')" v-model:value="status" @change="load">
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
                    <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;status&quot;) || column.key === &quot;status&quot; || column.dataIndex === &quot;status&quot; || column.slotName === &quot;status&quot;">
                      <a-tag :color="statusColor(text)">
                        {{ statusLabel(text) }}</a-tag>
                                </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;priority&quot;) || column.key === &quot;priority&quot; || column.dataIndex === &quot;priority&quot; || column.slotName === &quot;priority&quot;">
                        <a-tag :color="priorityColor(text)">
                          {{ priorityLabel(text) }}</a-tag>
                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;maintenanceTitle&quot;) || column.key === &quot;maintenanceTitle&quot; || column.dataIndex === &quot;maintenanceTitle&quot; || column.slotName === &quot;maintenanceTitle&quot;">
                          {{ translateMaintenanceText(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;planCycle&quot;) || column.key === &quot;planCycle&quot; || column.dataIndex === &quot;planCycle&quot; || column.slotName === &quot;planCycle&quot;">
                            {{ planCycleLabel(record) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;alarms&quot;) || column.key === &quot;alarms&quot; || column.dataIndex === &quot;alarms&quot; || column.slotName === &quot;alarms&quot;">
                              <template v-if="record.alarm_count">
                                <a-tooltip :title="alarmSummary(record)">
                                  <span class="maintenance-alarm-count">
                                    {{ record.alarm_count }}</span>
                                  </a-tooltip>
                                </template>
                                <template v-else>
                                  <span>
                                    -</span>
                                  </template>
                                          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;dispatcher&quot;) || column.key === &quot;dispatcher&quot; || column.dataIndex === &quot;dispatcher&quot; || column.slotName === &quot;dispatcher&quot;">
                                  {{ dispatcherLabel(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;actions&quot;) || column.key === &quot;actions&quot; || column.dataIndex === &quot;actions&quot; || column.slotName === &quot;actions&quot;">
                                    <template v-if="canEdit">
                                      <a-button type="link" size="small" @click="openEdit(text)">
                                        {{ $t('maintenance.edit') }}</a-button>
                                      </template>
                                      <template v-if="'repair'===mode&amp;&amp;canCreateOrder&amp;&amp;!text.work_order_uuid">
                                        <a-button type="link" size="small" @click="createOrder(text)">
                                          {{ $t('maintenance.createOrder') }}</a-button>
                                        </template>
                                        <template v-else>
                                          <template v-if="'repair'===mode&amp;&amp;text.work_order_uuid">
                                            <span class="maintenance-order-created">
                                              {{ $t('maintenance.orderCreated') }}</span>
                                            </template>
                                          </template>
                                          <template v-if="canDeleteRecord(text)">
                                            <a-popconfirm :title="$t('maintenance.deleteConfirm')" @confirm="remove(text)">
                                              <a-button class="danger-link" type="link" size="small">
                                                {{ $t('maintenance.delete') }}</a-button>
                                              </a-popconfirm>
                                            </template>
                                                    </template>
                    </template>
                      
                        
                          
                            
                                
                                  
                                        </a-table>
                                        <template v-if="'plan'===mode">
                                          <a-drawer :title="editing?$t('maintenance.edit'):$t('maintenance.plan.create')" :open="visible" width="560" :mask-closable="false" @close="(event) => { visible=false; }">
                                            <a-form :model="form" :label-col="{span:7}" :wrapper-col="{span:16}">
                                              <a-form-item :label="$t('maintenance.plan.planName')" required="">
                                                <a-input v-model:value="form.title">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t('maintenance.plan.target')" required="">
                                                <a-radio-group v-model:value="form.target_type" @change="onPlanTargetTypeChange">
                                                  <a-radio value="device_list">
                                                    {{ $t('maintenance.plan.deviceList') }}</a-radio>
                                                    <a-radio value="device_archive">
                                                      {{ $t('maintenance.plan.deviceArchive') }}</a-radio>
                                                    </a-radio-group>
                                                  </a-form-item>
                                                  <template v-if="'device_list'===form.target_type">
                                                    <a-form-item :label="$t('maintenance.plan.deviceName')" required="">
                                                      <a-tree-select class="u-width-100pct" show-search="" tree-checkable="" allow-clear="" :placeholder="$t('maintenance.plan.selectDevice')" :tree-data="deviceTree" :field-names="{value:'key',title:'text',children:'children'}" popup-class-name="tree-dropdown-scroll-400" tree-default-expand-all="" tree-node-filter-prop="title" v-model:value="planTreeKeys" @change="syncPlanTargets">
                                                      </a-tree-select>
                                                    </a-form-item>
                                                  </template>
                                                  <template v-else>
                                                    <a-form-item :label="$t('maintenance.plan.deviceArchive')" required="">
                                                      <a-select class="u-width-100pct" show-search="" allow-clear="" :placeholder="$t('maintenance.plan.selectArchive')" v-model:value="form.target_uuid" @change="syncPlanTarget">
                                                        <template :key="item.uuid" v-for="item in archives">
                                                          <a-select-option :value="item.uuid" >
                                                            {{ item.device_name }}</a-select-option>
                                                          </template>
                                                        </a-select>
                                                      </a-form-item>
                                                    </template>
                                                    <a-form-item :label="$t('maintenance.plan.warrantyTime')" required="">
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
                                                      </a-form-item>
                                                      <a-form-item :label="$t('maintenance.plan.cycle')" required="">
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
                                                        </a-form-item>
                                                        <a-form-item :label="$t('maintenance.plan.startDate')" required="">
                                                          <a-date-picker class="u-width-100pct" :value="datePickerValue(form.start_date)" format="YYYY-MM-DD" :placeholder="$t('maintenance.selectDate')" @change="(event) => { return onDateChange('start_date',event); }">
                                                          </a-date-picker>
                                                        </a-form-item>
                                                        <a-form-item :wrapper-col="{span:16,offset:7}">
                                                          <a-checkbox v-model:checked="form.stop_on_expire">
                                                            {{ $t('maintenance.plan.stopOnExpire') }}</a-checkbox>
                                                          </a-form-item>
                                                          <a-form-item :label="$t('maintenance.plan.dispatchAdvance')" required="">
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
                                                            </a-form-item>
                                                            <a-form-item :label="$t('maintenance.fields.status')">
                                                              <a-select class="u-width-100pct" v-model:value="form.status">
                                                                <template :key="item.value" v-for="item in statusOptions">
                                                                  <a-select-option :value="item.value" >
                                                                    {{ item.label }}</a-select-option>
                                                                  </template>
                                                                </a-select>
                                                              </a-form-item>
                                                              <a-form-item :label="$t('maintenance.fields.remark')">
                                                                <a-textarea :rows="3" v-model:value="form.remark">
                                                                </a-textarea>
                                                              </a-form-item>
                                                            </a-form>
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
                                                                <a-drawer :title="$t('maintenance.repair.create')" :open="visible" width="960" :mask-closable="false" root-class-name="drawer-body-bottom-72" @close="(event) => { visible=false; }">
                                                                  <a-form :model="form" :label-col="{span:6}" :wrapper-col="{span:17}">
                                                                    <a-form-item :label="$t('maintenance.repair.target')" required="">
                                                                      <a-radio-group v-model:value="form.target_type" @change="onRepairTargetTypeChange">
                                                                        <a-radio value="device_list">
                                                                          {{ $t('maintenance.repair.deviceList') }}</a-radio>
                                                                          <a-radio value="device_archive">
                                                                            {{ $t('maintenance.repair.deviceArchive') }}</a-radio>
                                                                          </a-radio-group>
                                                                        </a-form-item>
                                                                        <template v-if="'device_list'===form.target_type">
                                                                          <a-form-item :label="$t('maintenance.repair.deviceName')" required="">
                                                                            <a-tree-select class="u-width-100pct" show-search="" tree-checkable="" allow-clear="" :placeholder="$t('maintenance.repair.selectDevice')" :tree-data="deviceTree" :field-names="{value:'key',title:'text',children:'children'}" popup-class-name="tree-dropdown-scroll-400" tree-default-expand-all="" tree-node-filter-prop="title" v-model:value="repairTreeKeys" @change="syncRepairTargets">
                                                                            </a-tree-select>
                                                                          </a-form-item>
                                                                        </template>
                                                                        <template v-else>
                                                                          <a-form-item :label="$t('maintenance.repair.deviceArchive')" required="">
                                                                            <a-select class="u-width-100pct" show-search="" allow-clear="" :placeholder="$t('maintenance.repair.selectArchive')" v-model:value="form.target_uuid" @change="syncRepairArchive">
                                                                              <template :key="item.uuid" v-for="item in archives">
                                                                                <a-select-option :value="item.uuid" >
                                                                                  {{ item.device_name }}</a-select-option>
                                                                                </template>
                                                                              </a-select>
                                                                            </a-form-item>
                                                                          </template>
                                                                          <a-form-item :label="$t('maintenance.fields.title')" required="">
                                                                            <a-input :max-length="250" v-model:value="form.title">
                                                                            </a-input>
                                                                          </a-form-item>
                                                                          <a-form-item :label="$t('maintenance.repair.description')" required="">
                                                                            <a-textarea :rows="5" :max-length="240" :placeholder="$t('maintenance.repair.descriptionPlaceholder')" v-model:value="form.description">
                                                                            </a-textarea>
                                                                            <div class="repair-description-counter">
                                                                              {{ (form.description||'').length }} / 240</div>
                                                                            </a-form-item>
                                                                            <a-form-item :label="$t('maintenance.repair.uploadImages')">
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
                                                                              </a-form-item>
                                                                              <a-form-item :label="$t('maintenance.repair.reporter')" required="">
                                                                                <a-input :placeholder="$t('maintenance.repair.reporterPlaceholder')" v-model:value="form.reporter_name">
                                                                                </a-input>
                                                                              </a-form-item>
                                                                            </a-form>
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
                                                                                <a-form :model="form" :label-col="{span:6}" :wrapper-col="{span:17}">
                                                                                  <template v-if="needsDevice&amp;&amp;'plan'!==mode">
                                                                                    <a-form-item :label="$t('maintenance.fields.device')">
                                                                                      <a-select class="u-width-100pct" show-search="" allow-clear="" v-model:value="form.device_uuid" @change="syncDevice">
                                                                                        <template :key="item.uuid" v-for="item in devices">
                                                                                          <a-select-option :value="item.uuid" >
                                                                                            {{ item.name }}</a-select-option>
                                                                                          </template>
                                                                                        </a-select>
                                                                                      </a-form-item>
                                                                                    </template>
                                                                                    <template v-if="needsTitle">
                                                                                      <a-form-item :label="$t('maintenance.fields.title')">
                                                                                        <a-input v-model:value="form.title">
                                                                                        </a-input>
                                                                                      </a-form-item>
                                                                                    </template>
                                                                                    <template v-if="needsDescription">
                                                                                      <a-form-item :label="$t('maintenance.fields.description')">
                                                                                        <a-textarea :rows="3" v-model:value="form.description">
                                                                                        </a-textarea>
                                                                                      </a-form-item>
                                                                                    </template>
                                                                                    <template v-if="'repair'===mode">
                                                                                      <a-form-item :label="$t('maintenance.fields.priority')">
                                                                                        <a-select class="u-width-100pct" v-model:value="form.priority">
                                                                                          <a-select-option value="low">
                                                                                            {{ $t('maintenance.priority.low') }}</a-select-option>
                                                                                            <a-select-option value="medium">
                                                                                              {{ $t('maintenance.priority.medium') }}</a-select-option>
                                                                                              <a-select-option value="high">
                                                                                                {{ $t('maintenance.priority.high') }}</a-select-option>
                                                                                              </a-select>
                                                                                            </a-form-item>
                                                                                          </template>
                                                                                          <template v-if="'workOrder'===mode">
                                                                                            <a-form-item :label="$t('maintenance.fields.assignee')">
                                                                                              <a-select class="u-width-100pct" allow-clear="" v-model:value="form.assignee_uuid" @change="syncAssignee">
                                                                                                <template :key="item.uuid" v-for="item in users">
                                                                                                  <a-select-option :value="item.uuid" >
                                                                                                    {{ item.name||item.username }}</a-select-option>
                                                                                                  </template>
                                                                                                </a-select>
                                                                                              </a-form-item>
                                                                                            </template>
                                                                                            <template v-if="'workOrder'===mode">
                                                                                              <a-form-item :label="$t('maintenance.fields.nextDate')">
                                                                                                <a-date-picker class="u-width-100pct" :value="datePickerValue(form.scheduled_date)" format="YYYY-MM-DD" :placeholder="$t('maintenance.selectDate')" @change="(event) => { return onDateChange('scheduled_date',event); }">
                                                                                                </a-date-picker>
                                                                                              </a-form-item>
                                                                                            </template>
                                                                                            <template v-if="showStatusField">
                                                                                              <a-form-item :label="$t('maintenance.fields.status')">
                                                                                                <a-select class="u-width-100pct" v-model:value="form.status">
                                                                                                  <template :key="item.value" v-for="item in statusOptions">
                                                                                                    <a-select-option :value="item.value" >
                                                                                                      {{ item.label }}</a-select-option>
                                                                                                    </template>
                                                                                                  </a-select>
                                                                                                </a-form-item>
                                                                                              </template>
                                                                                              <template v-if="'archive'===mode">
                                                                                                <a-form-item :label="$t('maintenance.fields.manufacturer')">
                                                                                                  <a-input v-model:value="form.manufacturer">
                                                                                                  </a-input>
                                                                                                </a-form-item>
                                                                                                <a-form-item :label="$t('maintenance.fields.model')">
                                                                                                  <a-input v-model:value="form.model">
                                                                                                  </a-input>
                                                                                                </a-form-item>
                                                                                                <a-form-item :label="$t('maintenance.fields.serialNumber')">
                                                                                                  <a-input v-model:value="form.serial_number">
                                                                                                  </a-input>
                                                                                                </a-form-item>
                                                                                                <a-form-item :label="$t('maintenance.fields.installDate')">
                                                                                                  <a-date-picker class="u-width-100pct" :value="datePickerValue(form.install_date)" format="YYYY-MM-DD" :placeholder="$t('maintenance.selectDate')" @change="(event) => { return onDateChange('install_date',event); }">
                                                                                                  </a-date-picker>
                                                                                                </a-form-item>
                                                                                                <a-form-item :label="$t('maintenance.fields.expireDate')">
                                                                                                  <a-date-picker class="u-width-100pct" :value="datePickerValue(form.expire_date)" format="YYYY-MM-DD" :placeholder="$t('maintenance.selectDate')" @change="(event) => { return onDateChange('expire_date',event); }">
                                                                                                  </a-date-picker>
                                                                                                </a-form-item>
                                                                                              </template>
                                                                                              <template v-if="needsRemark">
                                                                                                <a-form-item :label="$t('maintenance.fields.remark')">
                                                                                                  <a-textarea :rows="3" v-model:value="form.remark">
                                                                                                  </a-textarea>
                                                                                                </a-form-item>
                                                                                              </template>
                                                                                            </a-form>
                                                                                          </a-modal>
                                                                                        </template>
                                                                                      </template>
                                                                                    </a-card>

</template>

<script setup lang="ts">
import { useOpsMaintenanceLogic } from "@/features/ops/maintenance/MaintenanceLogic";
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { typeOfValue } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import { toPair } from "@/utils/common/collection";
import * as monitorApi from "@/api/services/MonitorApi";
import * as maintenanceApi from "@/api/services/MaintenanceApi";
import { dayjs } from "@/utils/date";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale } from "@/locales";
defineOptions({ name: "MaintenancePage" });
const __emitDecl = defineEmits([]);
const {__getPath, computedValue, __route, __router, __t, __te, __locale, __vuex, loading, saving, visible, editing, keyword, status, dataList, devices, deviceTree, archives, organization, users, planTargetType, planTreeKeys, repairTreeKeys, alarmPrefillKey, form, stats, mode, title, createText, isManager, canCreate, canEdit, canDelete, canCreateOrder, needsDevice, needsTitle, needsDescription, needsRemark, showStatusField, statusOptions, maintenanceUnits, summaryItems, deviceMap, actionColumn, columns, loadOptions, applyAlarmPrefill, clearAlarmPrefillQuery, load, loadStats, openCreate, openEdit, syncDevice, syncAssignee, onPlanTargetTypeChange, syncPlanTarget, syncPlanTargets, onRepairTargetTypeChange, syncRepairTargets, syncRepairArchive, parseImages, beforeRepairUpload, removeRepairImage, decorateDeviceTree, getSelectedDeviceUuids, parseList, datePickerValue, onDateChange, save, validatePlan, validateRepair, remove, canDeleteRecord, createOrder, alarmSummary, dispatcherLabel, translateMaintenanceText, extractMaintenanceText, statusLabel, cycleLabel, planCycleLabel, statusColor, priorityLabel, priorityColor, refsList, refs, __i18nProxy, state} = useOpsMaintenanceLogic(__emitDecl);
defineExpose(state);
</script>
<style src="@/styles/views/ops/Maintenance.css"></style>
