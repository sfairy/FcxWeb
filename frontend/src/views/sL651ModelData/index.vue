<template>
<a-card :title="$t(&quot;sl651.pointList&quot;)">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth="`add`" @click="(event117) => (open())">
      {{ $t("sl651.addPoint") }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t("sl651.refresh") }}</a-button>
        <a-button icon="arrow-left" @click="back">
          {{ $t("sl651.back") }}</a-button>
        </a-space>
        <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
          <template #identifier="slotProps">
            {{ slotIndex.identifier+" ("+numberText(slotIndex.dataBytes)+","+numberText(slotIndex.decimals)+")" }}
          </template>
          <template #action="slotProps">
            <a v-auth="`edit`" @click="(event127) => (open(slotIndex))">
              {{ $t("sl651.edit") }}</a>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t(&quot;sl651.confirmPointDelete&quot;)" v-auth="`delete`" @confirm="(event129) => (remove(slotIndex.uuid))">
                <a>
                  {{ $t("sl651.delete") }}</a>
                </a-popconfirm>
              </template>
            </a-table>
            <a-drawer :visible="visible" :title="editing?$t(&quot;sl651.editPoint&quot;):$t(&quot;sl651.addPoint&quot;)" :width="drawerWidth" :body-style="{paddingBottom:&quot;72px&quot;}" @close="close">
              <a-form layout="vertical">
                <a-row gutter="16">
                  <a-col xs="24" sm="12">
                    <a-form-item :label="$t(&quot;sl651.name&quot;)">
                      <a-input maxlength="250" v-model="form.name">
                      </a-input>
                    </a-form-item>
                  </a-col>
                  <a-col xs="24" sm="12">
                    <a-form-item :label="$t(&quot;sl651.identifier&quot;)">
                      <a-input maxlength="2" placeholder="39" v-model="form.identifier">
                      </a-input>
                    </a-form-item>
                  </a-col>
                </a-row>
                <a-row gutter="16">
                  <a-col xs="24" sm="12">
                    <a-form-item :label="$t(&quot;sl651.dataBytes&quot;)">
                      <a-input-number min="1" max="16" v-model="form.dataBytes" class="full">
                      </a-input-number>
                    </a-form-item>
                  </a-col>
                  <a-col xs="24" sm="12">
                    <a-form-item :label="$t(&quot;sl651.decimals&quot;)">
                      <a-input-number min="0" max="7" v-model="form.decimals" class="full">
                      </a-input-number>
                    </a-form-item>
                  </a-col>
                </a-row>
                <a-row gutter="16">
                  <a-col xs="24" sm="12">
                    <a-form-item :label="$t(&quot;sl651.unit&quot;)">
                      <a-input maxlength="250" v-model="form.unit">
                      </a-input>
                    </a-form-item>
                  </a-col>
                  <a-col xs="24" sm="12">
                    <a-form-item :label="$t(&quot;sl651.auth&quot;)">
                      <a-select v-model="form.auth">
                        <a-select-option value="ReadOnly">
                          {{ $t("sl651.readOnly") }}</a-select-option>
                          <a-select-option value="ReadWrite">
                            {{ $t("sl651.readWrite") }}</a-select-option>
                            <a-select-option value="WriteOnly">
                              {{ $t("sl651.writeOnly") }}</a-select-option>
                            </a-select>
                          </a-form-item>
                        </a-col>
                      </a-row>
                      <a-form-item :label="$t(&quot;sl651.conversion&quot;)">
                        <a-input maxlength="250" placeholder="v*0.001" v-model="form.conversionExpression">
                        </a-input>
                      </a-form-item>
                      <a-row gutter="16">
                        <a-col xs="24" sm="12">
                          <a-form-item :label="$t(&quot;dataModel.editData.dataAlarm&quot;)">
                            <a-select v-model="alarmStatus">
                              <a-select-option value="1">
                                {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                <a-select-option value="0">
                                  {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                </a-select>
                              </a-form-item>
                            </a-col>
                            <a-col xs="24" sm="12">
                              <a-form-item :label="$t(&quot;dataModel.editData.dataRecord&quot;)">
                                <a-select v-model="recordStatus">
                                  <a-select-option value="1">
                                    {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                    <a-select-option value="0">
                                      {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                              </a-row>
                              <a-form-item :label="$t(&quot;sl651.description&quot;)">
                                <a-textarea rows="3" maxlength="250" v-model="form.Description">
                                </a-textarea>
                              </a-form-item>
                            </a-form>
                            <div class="footer">
                              <a-button type="primary" icon="save" :loading="submitting" class="save" @click="save">
                                {{ $t("sl651.save") }}</a-button>
                                <a-button @click="close">
                                  {{ $t("sl651.cancel") }}</a-button>
                                </div>
                              </a-drawer>
                            </a-card>
</template>

<script>import * as module_58 from "@/utils/runtime/c7eb.js";
import * as module_59 from "@/utils/runtime/1da1.js";
import * as module_60 from "@/constants/modules/5530.js";
import * as module_61 from "@/api/services/775d.js";
import * as module_64 from "@/utils/modules/2877.js";
import * as __inline_775d from "@/api/services/775d.js";
import * as __inline_3d3b from "@/constants/modules/3d3b.js";
var record62 = {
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
      form: module_60.a({}, record62),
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
    numberText: function (param77) {
      return null == param77 ? "-" : String(param77);
    },
    resize: function () {
      this.drawerWidth = Math.min(640, Math.max(320, window.innerWidth));
    },
    load: function () {
      var vm79 = this;
      return module_59.a(module_58.a().mark(function fn81() {
        var local82;
        return module_58.a().wrap(function (param85) {
          for (;;) switch (param85.prev = param85.next) {
            case 0:
              return vm79.loading = true, param85.prev = 1, param85.next = 4, module_61.d({
                muid: vm79.$route.params.uid
              });
            case 4:
              local82 = param85.sent;
              vm79.rows = local82.data && local82.data.code === 0 && Array.isArray(local82.data.list) ? local82.data.list : [];
              local82.data && local82.data.code === 0 || vm79.$message.error(local82.data && local82.data.msg || vm79.$t("sl651.loadFailed"));
              param85.next = 13;
              break;
            case 9:
              param85.prev = 9;
              param85.t0 = param85.catch(1);
              vm79.rows = [];
              vm79.$message.error(vm79.$t("sl651.loadFailed"));
            case 13:
              return param85.prev = 13, vm79.loading = false, param85.finish(13);
            case 16:
            case "end":
              return param85.stop();
          }
        }, fn81, null, [[1, 9, 13, 16]]);
      }))();
    },
    open: function (param87) {
      this.editing = Boolean(param87);
      this.alarmStatus = param87 && Number(param87.alarm) === 1 ? 1 : 0;
      this.recordStatus = param87 && Number(param87.record) === 1 ? 1 : 0;
      this.form = module_60.a(module_60.a({}, record62), param87 || {});
      this.form.identifier = String(this.form.identifier || "").toUpperCase();
      this.visible = true;
    },
    close: function () {
      this.visible = false;
    },
    save: function () {
      var vm89 = this;
      return module_59.a(module_58.a().mark(function fn91() {
        var local92, local93, local94, local95;
        return module_58.a().wrap(function (param101) {
          for (;;) switch (param101.prev = param101.next) {
            case 0:
              if ((local92 = vm89.form).name && /^[0-9A-Fa-f]{2}$/.test(local92.identifier)) {
                param101.next = 4;
                break;
              }
              return vm89.$message.error(vm89.$t("sl651.invalidPoint")), param101.abrupt("return");
            case 4:
              if (vm89.submitting = true, param101.prev = 5, local93 = module_60.a(module_60.a({}, local92), {}, {
                muid: vm89.$route.params.uid,
                alarm: vm89.alarmStatus,
                record: vm89.recordStatus,
                identifier: local92.identifier.toUpperCase(),
                dataBytes: Number(local92.dataBytes),
                decimals: Number(local92.decimals)
              }), !vm89.editing) {
                param101.next = 13;
                break;
              }
              return param101.next = 10, module_61.c({
                muid: local93.muid,
                uuid: local92.uuid,
                data: local93
              });
            case 10:
              param101.t0 = param101.sent;
              param101.next = 16;
              break;
            case 13:
              return param101.next = 15, module_61.a(local93);
            case 15:
              param101.t0 = param101.sent;
            case 16:
              if (local94 = param101.t0, (local95 = local94.data && local94.data.code) === 200 || local95 === 2002) {
                param101.next = 21;
                break;
              }
              return vm89.$message.error(local94.data && local94.data.msg || vm89.$t("sl651.saveFailed")), param101.abrupt("return");
            case 21:
              return vm89.$message.success(vm89.$t("sl651.saveSuccess")), vm89.close(), param101.next = 25, vm89.load();
            case 25:
              param101.next = 30;
              break;
            case 27:
              param101.prev = 27;
              param101.t1 = param101.catch(5);
              vm89.$message.error(vm89.$t("sl651.saveFailed"));
            case 30:
              return param101.prev = 30, vm89.submitting = false, param101.finish(30);
            case 33:
            case "end":
              return param101.stop();
          }
        }, fn91, null, [[5, 27, 30, 33]]);
      }))();
    },
    remove: function (param103) {
      var vm104 = this;
      return module_59.a(module_58.a().mark(function fn107() {
        var local108;
        return module_58.a().wrap(function (param111) {
          for (;;) switch (param111.prev = param111.next) {
            case 0:
              return param111.prev = 0, param111.next = 3, module_61.b({
                uuid: param103
              });
            case 3:
              if ((local108 = param111.sent).data && local108.data.code === 200) {
                param111.next = 7;
                break;
              }
              return vm104.$message.error(local108.data && local108.data.msg || vm104.$t("sl651.deleteFailed")), param111.abrupt("return");
            case 7:
              return vm104.$message.success(vm104.$t("sl651.deleteSuccess")), param111.next = 10, vm104.load();
            case 10:
              param111.next = 15;
              break;
            case 12:
              param111.prev = 12;
              param111.t0 = param111.catch(0);
              vm104.$message.error(vm104.$t("sl651.deleteFailed"));
            case 15:
            case "end":
              return param111.stop();
          }
        }, fn107, null, [[0, 12]]);
      }))();
    },
    back: function () {
      this.$router.push("/DeviceModel/SL651Model");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-16a38ca8.css"></style>
