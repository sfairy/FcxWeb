<template>
<a-card :title="$t(&quot;ethernetip.modelList&quot;)">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth="`add`" @click="addModel">
      {{ " "+$t("ethernetip.addModel")+" " }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t("ethernetip.refresh") }}</a-button>
      </a-space>
      <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="pagination">
        <template #action="slotProps">
          <router-link :to="&quot;/DeviceModel/EthernetIPModelDetail/&quot;.concat(slotIndex.uuid)" v-auth="`edit`">
            {{ " "+$t("ethernetip.edit")+" " }}</router-link>
            <a-divider type="vertical">
            </a-divider>
            <router-link :to="&quot;/DeviceModel/EthernetIPModelData/&quot;.concat(slotIndex.uuid)">
              {{ " "+$t("ethernetip.points")+" " }}</router-link>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t(&quot;ethernetip.confirmModelDelete&quot;)" v-auth="`delete`" @confirm="(event91) => (remove(slotIndex.uuid))">
                <a>
                  {{ $t("ethernetip.delete") }}</a>
                </a-popconfirm>
              </template>
            </a-table>
          </a-card>
</template>

<script>import * as module_46 from "@/utils/runtime/c7eb.js";
import * as module_47 from "@/utils/runtime/1da1.js";
import * as module_48 from "@/api/services/2751.js";
import * as module_50 from "@/utils/modules/2877.js";
import * as __inline_2751 from "@/api/services/2751.js";
import * as __inline_9fbd from "@/constants/modules/9fbd.js";
export default {
  name: "EthernetIPModel",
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
        title: this.$t("ethernetip.name"),
        dataIndex: "name"
      }, {
        title: this.$t("ethernetip.description"),
        dataIndex: "dec"
      }, {
        title: this.$t("ethernetip.action"),
        key: "action",
        width: 250,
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
      this.$router.push("/DeviceModel/EthernetIPModelAdd");
    },
    errorMessage: function (param61, param62) {
      return param61 && param61.data && param61.data.msg ? param61.data.msg : this.$t(param62);
    },
    load: function () {
      var vm65 = this;
      return module_47.a(module_46.a().mark(function fn67() {
        var local68;
        return module_46.a().wrap(function (param71) {
          for (;;) switch (param71.prev = param71.next) {
            case 0:
              return vm65.loading = true, param71.prev = 1, param71.next = 4, module_48.h({
                type: 520
              });
            case 4:
              if ((local68 = param71.sent).data && local68.data.code === 0 && Array.isArray(local68.data.list)) {
                param71.next = 10;
                break;
              }
              return vm65.rows = [], vm65.pagination.total = 0, vm65.$message.error(vm65.errorMessage(local68, "ethernetip.loadFailed")), param71.abrupt("return");
            case 10:
              vm65.rows = local68.data.list;
              vm65.pagination.total = Number.isInteger(local68.data.total) ? local68.data.total : vm65.rows.length;
              param71.next = 19;
              break;
            case 14:
              param71.prev = 14;
              param71.t0 = param71.catch(1);
              vm65.rows = [];
              vm65.pagination.total = 0;
              vm65.$message.error(vm65.$t("ethernetip.loadFailed"));
            case 19:
              return param71.prev = 19, vm65.loading = false, param71.finish(19);
            case 22:
            case "end":
              return param71.stop();
          }
        }, fn67, null, [[1, 14, 19, 22]]);
      }))();
    },
    remove: function (param73) {
      var vm74 = this;
      return module_47.a(module_46.a().mark(function fn77() {
        var local78;
        return module_46.a().wrap(function (param81) {
          for (;;) switch (param81.prev = param81.next) {
            case 0:
              return param81.prev = 0, param81.next = 3, module_48.f({
                uuid: param73
              });
            case 3:
              if ((local78 = param81.sent).data && local78.data.code === 200) {
                param81.next = 7;
                break;
              }
              return vm74.$message.error(vm74.errorMessage(local78, "ethernetip.deleteFailed")), param81.abrupt("return");
            case 7:
              return vm74.$message.success(vm74.$t("ethernetip.deleteSuccess")), param81.next = 10, vm74.load();
            case 10:
              param81.next = 15;
              break;
            case 12:
              param81.prev = 12;
              param81.t0 = param81.catch(0);
              vm74.$message.error(vm74.$t("ethernetip.deleteFailed"));
            case 15:
            case "end":
              return param81.stop();
          }
        }, fn77, null, [[0, 12]]);
      }))();
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4b40e5c7.css"></style>
<style src="@/styles/chunks/chunk-3d171b74.css"></style>
