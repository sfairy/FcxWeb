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
        <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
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

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as sl651Api from "@/api/services/sl651Api.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
var entityRecord = {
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
export default {
  name: "SL651Data",
  data: function () {
    return {
      rows: [],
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
    columns: function () {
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
  created: function () {
    this.resize();
    window.addEventListener("resize", this.resize);
    this.load();
  },
  beforeDestroy: function () {
    window.removeEventListener("resize", this.resize);
  },
  methods: {
    numberText: function (value) {
      return null == value ? "-" : String(value);
    },
    resize: function () {
      this.drawerWidth = Math.min(640, Math.max(320, window.innerWidth));
    },
    load: function () {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, sl651Api.getSL651DataList({
                muid: componentInstance.$route.params.uid
              });
            case 4:
              localValue = prevValue.sent;
              componentInstance.rows = localValue.data && localValue.data.code === 0 && Array.isArray(localValue.data.list) ? localValue.data.list : [];
              localValue.data && localValue.data.code === 0 || componentInstance.$message.error(localValue.data && localValue.data.msg || componentInstance.$t("sl651.loadFailed"));
              prevValue.next = 13;
              break;
            case 9:
              prevValue.prev = 9;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.rows = [];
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
    open: function (alarmValue) {
      this.editing = Boolean(alarmValue);
      this.alarmStatus = alarmValue && Number(alarmValue.alarm) === 1 ? 1 : 0;
      this.recordStatus = alarmValue && Number(alarmValue.record) === 1 ? 1 : 0;
      this.form = extendsHelper(extendsHelper({}, entityRecord), alarmValue || {});
      this.form.identifier = String(this.form.identifier || "").toUpperCase();
      this.visible = true;
    },
    close: function () {
      this.visible = false;
    },
    save: function () {
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue2, localValue3, localValue4, localValue5;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              if ((localValue2 = componentInstance2.form).name && /^[0-9A-Fa-f]{2}$/.test(localValue2.identifier)) {
                prevValue2.next = 4;
                break;
              }
              return componentInstance2.$message.error(componentInstance2.$t("sl651.invalidPoint")), prevValue2.abrupt("return");
            case 4:
              if (componentInstance2.submitting = true, prevValue2.prev = 5, localValue3 = extendsHelper(extendsHelper({}, localValue2), {}, {
                muid: componentInstance2.$route.params.uid,
                alarm: componentInstance2.alarmStatus,
                record: componentInstance2.recordStatus,
                identifier: localValue2.identifier.toUpperCase(),
                dataBytes: Number(localValue2.dataBytes),
                decimals: Number(localValue2.decimals)
              }), !componentInstance2.editing) {
                prevValue2.next = 13;
                break;
              }
              return prevValue2.next = 10, sl651Api.editSL651Data({
                muid: localValue3.muid,
                uuid: localValue2.uuid,
                data: localValue3
              });
            case 10:
              prevValue2.t0 = prevValue2.sent;
              prevValue2.next = 16;
              break;
            case 13:
              return prevValue2.next = 15, sl651Api.addSL651Data(localValue3);
            case 15:
              prevValue2.t0 = prevValue2.sent;
            case 16:
              if (localValue4 = prevValue2.t0, (localValue5 = localValue4.data && localValue4.data.code) === 200 || localValue5 === 2002) {
                prevValue2.next = 21;
                break;
              }
              return componentInstance2.$message.error(localValue4.data && localValue4.data.msg || componentInstance2.$t("sl651.saveFailed")), prevValue2.abrupt("return");
            case 21:
              return componentInstance2.$message.success(componentInstance2.$t("sl651.saveSuccess")), componentInstance2.close(), prevValue2.next = 25, componentInstance2.load();
            case 25:
              prevValue2.next = 30;
              break;
            case 27:
              prevValue2.prev = 27;
              prevValue2.t1 = prevValue2.catch(5);
              componentInstance2.$message.error(componentInstance2.$t("sl651.saveFailed"));
            case 30:
              return prevValue2.prev = 30, componentInstance2.submitting = false, prevValue2.finish(30);
            case 33:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2, null, [[5, 27, 30, 33]]);
      }))();
    },
    remove: function (itemValue) {
      var componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
        var localValue6;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              return prevValue3.prev = 0, prevValue3.next = 3, sl651Api.delSL651Data({
                uuid: itemValue
              });
            case 3:
              if ((localValue6 = prevValue3.sent).data && localValue6.data.code === 200) {
                prevValue3.next = 7;
                break;
              }
              return componentInstance3.$message.error(localValue6.data && localValue6.data.msg || componentInstance3.$t("sl651.deleteFailed")), prevValue3.abrupt("return");
            case 7:
              return componentInstance3.$message.success(componentInstance3.$t("sl651.deleteSuccess")), prevValue3.next = 10, componentInstance3.load();
            case 10:
              prevValue3.next = 15;
              break;
            case 12:
              prevValue3.prev = 12;
              prevValue3.t0 = prevValue3.catch(0);
              componentInstance3.$message.error(componentInstance3.$t("sl651.deleteFailed"));
            case 15:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue3, null, [[0, 12]]);
      }))();
    },
    back: function () {
      this.$router.push("/DeviceModel/SL651Model");
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-16a38ca8.css */
.operator {
  margin-bottom: 16px;
}
.full {
  width: 100%;
}
.footer {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 12px 16px;
  text-align: right;
}
.save {
  margin-right: 8px;
}
</style>
