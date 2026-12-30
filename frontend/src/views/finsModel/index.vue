<template>
<a-card :title="$t(&quot;fins.modelList&quot;)">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth="`add`" @click="addModel">
      {{ " "+$t("fins.addModel")+" " }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t("fins.refresh") }}</a-button>
      </a-space>
      <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="pagination">
        <template #action="slotProps">
          <router-link :to="&quot;/DeviceModel/FinsModelDetail/&quot;.concat(slotIndex.uuid)" v-auth="`edit`">
            {{ $t("fins.edit") }}</router-link>
            <a-divider type="vertical">
            </a-divider>
            <router-link :to="&quot;/DeviceModel/FinsModelData/&quot;.concat(slotIndex.uuid)">
              {{ $t("fins.points") }}</router-link>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t(&quot;fins.confirmModelDelete&quot;)" v-auth="`delete`" @confirm="(event113) => (remove(slotIndex.uuid))">
                <a>
                  {{ $t("fins.delete") }}</a>
                </a-popconfirm>
              </template>
            </a-table>
          </a-card>
</template>

<script>import * as module_68 from "@/utils/runtime/c7eb.js";
import * as module_69 from "@/utils/runtime/1da1.js";
import * as module_70 from "@/api/services/ea78.js";
import * as module_72 from "@/utils/modules/2877.js";
import * as __inline_ea78 from "@/api/services/ea78.js";
import * as __inline_2d02 from "@/constants/modules/2d02.js";
export default {
  name: "FinsModel",
  authorize: {
    addModel: "add",
    remove: "delete"
  },
  data: function () {
    return {
      loading: false,
      rows: [],
      pagination: {
        pageSize: 15,
        showSizeChanger: true,
        total: 0
      }
    };
  },
  computed: {
    columns: function () {
      return [{
        title: this.$t("fins.name"),
        dataIndex: "name"
      }, {
        title: this.$t("fins.description"),
        dataIndex: "dec"
      }, {
        title: this.$t("fins.action"),
        key: "action",
        width: 210,
        scopedSlots: {
          customRender: "action"
        }
      }];
    }
  },
  created: function () {
    this.load();
  },
  activated: function () {
    this._hasBeenActivated && this.load();
    this._hasBeenActivated = true;
  },
  methods: {
    addModel: function () {
      this.$router.push("/DeviceModel/FinsModelAdd");
    },
    errorMessage: function (param83, param84) {
      return param83 && param83.data && param83.data.msg ? param83.data.msg : this.$t(param84);
    },
    load: function () {
      var vm87 = this;
      return module_69.a(module_68.a().mark(function fn89() {
        var local90;
        return module_68.a().wrap(function (param93) {
          for (;;) switch (param93.prev = param93.next) {
            case 0:
              return vm87.loading = true, param93.prev = 1, param93.next = 4, module_70.i({
                type: 25
              });
            case 4:
              if ((local90 = param93.sent).data && local90.data.code === 0 && Array.isArray(local90.data.list)) {
                param93.next = 10;
                break;
              }
              return vm87.rows = [], vm87.pagination.total = 0, vm87.$message.error(vm87.errorMessage(local90, "fins.loadFailed")), param93.abrupt("return");
            case 10:
              vm87.rows = local90.data.list;
              vm87.pagination.total = Number.isInteger(local90.data.total) ? local90.data.total : vm87.rows.length;
              param93.next = 19;
              break;
            case 14:
              param93.prev = 14;
              param93.t0 = param93.catch(1);
              vm87.rows = [];
              vm87.pagination.total = 0;
              vm87.$message.error(vm87.$t("fins.loadFailed"));
            case 19:
              return param93.prev = 19, vm87.loading = false, param93.finish(19);
            case 22:
            case "end":
              return param93.stop();
          }
        }, fn89, null, [[1, 14, 19, 22]]);
      }))();
    },
    remove: function (param95) {
      var vm96 = this;
      return module_69.a(module_68.a().mark(function fn99() {
        var local100;
        return module_68.a().wrap(function (param103) {
          for (;;) switch (param103.prev = param103.next) {
            case 0:
              return param103.prev = 0, param103.next = 3, module_70.g({
                uuid: param95
              });
            case 3:
              if ((local100 = param103.sent).data && local100.data.code === 200) {
                param103.next = 7;
                break;
              }
              return vm96.$message.error(vm96.errorMessage(local100, "fins.deleteFailed")), param103.abrupt("return");
            case 7:
              return vm96.$message.success(vm96.$t("fins.deleteSuccess")), param103.next = 10, vm96.load();
            case 10:
              param103.next = 15;
              break;
            case 12:
              param103.prev = 12;
              param103.t0 = param103.catch(0);
              vm96.$message.error(vm96.$t("fins.deleteFailed"));
            case 15:
            case "end":
              return param103.stop();
          }
        }, fn99, null, [[0, 12]]);
      }))();
    }
  }
};</script>
<style src="@/styles/chunks/chunk-85a4d0fe.css"></style>
<style src="@/styles/chunks/chunk-d1f5f36c.css"></style>
