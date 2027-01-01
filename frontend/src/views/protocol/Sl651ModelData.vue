<template>
<a-card :title="$t('sl651.pointList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="open()">
      {{ $t('sl651.addPoint') }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('sl651.refresh') }}</a-button>
        <a-button icon="arrow-left" @click="back">
          {{ $t('sl651.back') }}</a-button>
        </a-space>
        <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
          <template #identifier="slotScope, slotData">
            {{ slotData.identifier }} ({{ numberText(slotData.dataBytes) }},{{ numberText(slotData.decimals) }})
          </template>
          <template #action="slotScope, slotData">
            <a v-auth:role="'edit'" @click="open(slotData)">
              {{ $t('sl651.edit') }}</a>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t('sl651.confirmPointDelete')" v-auth:role="'delete'" @confirm="remove(slotData.uuid)">
                <a>
                  {{ $t('sl651.delete') }}</a>
                </a-popconfirm>
              </template>
            </a-table>
            <a-drawer :visible="visible" :title="editing?$t('sl651.editPoint'):$t('sl651.addPoint')" :width="drawerWidth" :body-style="{paddingBottom:'72px'}" @close="close">
              <a-form layout="vertical">
                <a-row :gutter="16">
                  <a-col :xs="24" :sm="12">
                    <a-form-item :label="$t('sl651.name')">
                      <a-input :maxlength="250" v-model="form.name">
                      </a-input>
                    </a-form-item>
                  </a-col>
                  <a-col :xs="24" :sm="12">
                    <a-form-item :label="$t('sl651.identifier')">
                      <a-input :maxlength="2" placeholder="39" v-model="form.identifier">
                      </a-input>
                    </a-form-item>
                  </a-col>
                </a-row>
                <a-row :gutter="16">
                  <a-col :xs="24" :sm="12">
                    <a-form-item :label="$t('sl651.dataBytes')">
                      <a-input-number class="full" :min="1" :max="16" v-model="form.dataBytes">
                      </a-input-number>
                    </a-form-item>
                  </a-col>
                  <a-col :xs="24" :sm="12">
                    <a-form-item :label="$t('sl651.decimals')">
                      <a-input-number class="full" :min="0" :max="7" v-model="form.decimals">
                      </a-input-number>
                    </a-form-item>
                  </a-col>
                </a-row>
                <a-row :gutter="16">
                  <a-col :xs="24" :sm="12">
                    <a-form-item :label="$t('sl651.unit')">
                      <a-input :maxlength="250" v-model="form.unit">
                      </a-input>
                    </a-form-item>
                  </a-col>
                  <a-col :xs="24" :sm="12">
                    <a-form-item :label="$t('sl651.auth')">
                      <a-select v-model="form.auth">
                        <a-select-option value="ReadOnly">
                          {{ $t('sl651.readOnly') }}</a-select-option>
                          <a-select-option value="ReadWrite">
                            {{ $t('sl651.readWrite') }}</a-select-option>
                            <a-select-option value="WriteOnly">
                              {{ $t('sl651.writeOnly') }}</a-select-option>
                            </a-select>
                          </a-form-item>
                        </a-col>
                      </a-row>
                      <a-form-item :label="$t('sl651.conversion')">
                        <a-input :maxlength="250" placeholder="v*0.001" v-model="form.conversionExpression">
                        </a-input>
                      </a-form-item>
                      <a-row :gutter="16">
                        <a-col :xs="24" :sm="12">
                          <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                            <a-select v-model="alarmStatus">
                              <a-select-option :value="1">
                                {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                <a-select-option :value="0">
                                  {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                </a-select>
                              </a-form-item>
                            </a-col>
                            <a-col :xs="24" :sm="12">
                              <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                <a-select v-model="recordStatus">
                                  <a-select-option :value="1">
                                    {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                    <a-select-option :value="0">
                                      {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                              </a-row>
                              <a-form-item :label="$t('sl651.description')">
                                <a-textarea :rows="3" :maxlength="250" v-model="form.Description">
                                </a-textarea>
                              </a-form-item>
                            </a-form>
                            <div class="footer">
                              <a-button class="save" type="primary" icon="save" :loading="submitting" @click="save">
                                {{ $t('sl651.save') }}</a-button>
                                <a-button @click="close">
                                  {{ $t('sl651.cancel') }}</a-button>
                                </div>
                              </a-drawer>
                            </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as sl651Api from "@/api/services/Sl651Api";
var entityRecord: Record<string, any> = {
  name: "",
  identifier: "",
  dataBytes: 2,
  decimals: 2,
  unit: "",
  auth: "ReadOnly",
  conversionExpression: "",
  alarmLevel: 0,
  AlarmMessage: "",
  AlarmClearMessage: "",
  RecordType: 0,
  recordInterval: 0,
  RecordDataCharge: "",
  Description: ""
};
export default defineLooseComponent({
  name: "SL651Data",
  data: function(this: any) {
    return {
      tableRows: [],
      loading: false,
      submitting: false,
      visible: false,
      editing: false,
      alarmStatus: 0,
      recordStatus: 0,
      form: extendsHelper({}, entityRecord),
      drawerWidth: 640
    };
  },
  computed: {
    columns: function(this: any) {
      return [{
        title: this.$t("sl651.name"),
        dataIndex: "name"
      }, {
        title: this.$t("sl651.identifier"),
        key: "identifier",
        scopedSlots: {
          customRender: "identifier"
        }
      }, {
        title: this.$t("sl651.unit"),
        dataIndex: "unit"
      }, {
        title: this.$t("sl651.action"),
        key: "action",
        width: 130,
        scopedSlots: {
          customRender: "action"
        }
      }];
    }
  },
  created: function(this: any) {
    this.resize();
    window.addEventListener("resize", this.resize);
    this.load();
  },
  beforeDestroy: function(this: any) {
    window.removeEventListener("resize", this.resize);
  },
  methods: {
    numberText: function(this: any, fieldValue?: any) {
      return null == fieldValue ? "-" : String(fieldValue);
    },
    resize: function(this: any) {
      this.drawerWidth = Math.min(640, Math.max(320, window.innerWidth));
    },
    load: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var localValue: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, sl651Api.getSL651DataList({
                muid: componentInstance.$route.params.uid
              });
            case 4:
              localValue = prevValue.sent;
              componentInstance.tableRows = localValue.data && localValue.data.code === 0 && Array.isArray(localValue.data.list) ? localValue.data.list : [];
              localValue.data && localValue.data.code === 0 || componentInstance.$message.error(localValue.data && localValue.data.msg || componentInstance.$t("sl651.loadFailed"));
              prevValue.next = 13;
              break;
            case 9:
              prevValue.prev = 9;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.tableRows = [];
              componentInstance.$message.error(componentInstance.$t("sl651.loadFailed"));
            case 13:
              return prevValue.prev = 13, componentInstance.loading = false, prevValue.finish(13);
            case 16:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 9, 13, 16]]);
      }))();
    },
    open: function(this: any, alarmValue?: any) {
      this.editing = Boolean(alarmValue);
      this.alarmStatus = alarmValue && Number(alarmValue.alarm) === 1 ? 1 : 0;
      this.recordStatus = alarmValue && Number(alarmValue.record) === 1 ? 1 : 0;
      this.form = extendsHelper(extendsHelper({}, entityRecord), alarmValue || {});
      this.form.identifier = String(this.form.identifier || "").toUpperCase();
      this.visible = true;
    },
    close: function(this: any) {
      this.visible = false;
    },
    save: function(this: any) {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValue: any, currentValueSecondary: any, currentValueTertiary: any, currentValueQuaternary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              if ((currentValue = componentInstanceSecondary.form).name && /^[0-9A-Fa-f]{2}$/.test(currentValue.identifier)) {
                iteratorState.next = 4;
                break;
              }
              return componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("sl651.invalidPoint")), iteratorState.abrupt("return");
            case 4:
              if (componentInstanceSecondary.submitting = true, iteratorState.prev = 5, currentValueSecondary = extendsHelper(extendsHelper({}, currentValue), {}, {
                muid: componentInstanceSecondary.$route.params.uid,
                alarm: componentInstanceSecondary.alarmStatus,
                record: componentInstanceSecondary.recordStatus,
                identifier: currentValue.identifier.toUpperCase(),
                dataBytes: Number(currentValue.dataBytes),
                decimals: Number(currentValue.decimals)
              }), !componentInstanceSecondary.editing) {
                iteratorState.next = 13;
                break;
              }
              return iteratorState.next = 10, sl651Api.editSL651Data({
                muid: currentValueSecondary.muid,
                uuid: currentValue.uuid,
                data: currentValueSecondary
              });
            case 10:
              iteratorState.t0 = iteratorState.sent;
              iteratorState.next = 16;
              break;
            case 13:
              return iteratorState.next = 15, sl651Api.addSL651Data(currentValueSecondary);
            case 15:
              iteratorState.t0 = iteratorState.sent;
            case 16:
              if (currentValueTertiary = iteratorState.t0, (currentValueQuaternary = currentValueTertiary.data && currentValueTertiary.data.code) === 200 || currentValueQuaternary === 2002) {
                iteratorState.next = 21;
                break;
              }
              return componentInstanceSecondary.$message.error(currentValueTertiary.data && currentValueTertiary.data.msg || componentInstanceSecondary.$t("sl651.saveFailed")), iteratorState.abrupt("return");
            case 21:
              return componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("sl651.saveSuccess")), componentInstanceSecondary.close(), iteratorState.next = 25, componentInstanceSecondary.load();
            case 25:
              iteratorState.next = 30;
              break;
            case 27:
              iteratorState.prev = 27;
              iteratorState.t1 = iteratorState.catch(5);
              componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("sl651.saveFailed"));
            case 30:
              return iteratorState.prev = 30, componentInstanceSecondary.submitting = false, iteratorState.finish(30);
            case 33:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[5, 27, 30, 33]]);
      }))();
    },
    remove: function(this: any, itemValue?: any) {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
        var currentValueQuinary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              return iteratorStateSecondary.prev = 0, iteratorStateSecondary.next = 3, sl651Api.delSL651Data({
                uuid: itemValue
              });
            case 3:
              if ((currentValueQuinary = iteratorStateSecondary.sent).data && currentValueQuinary.data.code === 200) {
                iteratorStateSecondary.next = 7;
                break;
              }
              return componentInstanceTertiary.$message.error(currentValueQuinary.data && currentValueQuinary.data.msg || componentInstanceTertiary.$t("sl651.deleteFailed")), iteratorStateSecondary.abrupt("return");
            case 7:
              return componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("sl651.deleteSuccess")), iteratorStateSecondary.next = 10, componentInstanceTertiary.load();
            case 10:
              iteratorStateSecondary.next = 15;
              break;
            case 12:
              iteratorStateSecondary.prev = 12;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(0);
              componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("sl651.deleteFailed"));
            case 15:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[0, 12]]);
      }))();
    },
    back: function(this: any) {
      this.$router.push("/DeviceModel/SL651Model");
    }
  }
});
</script>
<style src="@/styles/views/protocol/Sl651ModelData.css"></style>
