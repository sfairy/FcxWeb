<template>
<a-card :title="$t('ethernetip.modelList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth="`add`" @click="addModel">
      {{ " "+$t("ethernetip.addModel")+" " }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t("ethernetip.refresh") }}</a-button>
      </a-space>
      <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="pagination">
        <template #action="slotScope">
          <router-link :to="'/DeviceModel/EthernetIPModelDetail/'.concat(slotData.uuid)" v-auth="`edit`">
            {{ " "+$t("ethernetip.edit")+" " }}</router-link>
            <a-divider type="vertical">
            </a-divider>
            <router-link :to="'/DeviceModel/EthernetIPModelData/'.concat(slotData.uuid)">
              {{ " "+$t("ethernetip.points")+" " }}</router-link>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t('ethernetip.confirmModelDelete')" v-auth="`delete`" @confirm="(confirmEvent) => (remove(slotData.uuid))">
                <a>
                  {{ $t("ethernetip.delete") }}</a>
                </a-popconfirm>
              </template>
            </a-table>
          </a-card>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as ethernetIpApi from "@/api/services/ethernetIpApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
    errorMessage: function (response, itemValue) {
      return response && response.data && response.data.msg ? response.data.msg : this.$t(itemValue);
    },
    load: function () {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, ethernetIpApi.getEthernetIPModelList({
                type: 520
              });
            case 4:
              if ((localValue = prevValue.sent).data && localValue.data.code === 0 && Array.isArray(localValue.data.list)) {
                prevValue.next = 10;
                break;
              }
              return componentInstance.rows = [], componentInstance.pagination.total = 0, componentInstance.$message.error(componentInstance.errorMessage(localValue, "ethernetip.loadFailed")), prevValue.abrupt("return");
            case 10:
              componentInstance.rows = localValue.data.list;
              componentInstance.pagination.total = Number.isInteger(localValue.data.total) ? localValue.data.total : componentInstance.rows.length;
              prevValue.next = 19;
              break;
            case 14:
              prevValue.prev = 14;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.rows = [];
              componentInstance.pagination.total = 0;
              componentInstance.$message.error(componentInstance.$t("ethernetip.loadFailed"));
            case 19:
              return prevValue.prev = 19, componentInstance.loading = false, prevValue.finish(19);
            case 22:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 14, 19, 22]]);
      }))();
    },
    remove: function (value) {
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue2;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              return prevValue2.prev = 0, prevValue2.next = 3, ethernetIpApi.delEthernetIPModel({
                uuid: value
              });
            case 3:
              if ((localValue2 = prevValue2.sent).data && localValue2.data.code === 200) {
                prevValue2.next = 7;
                break;
              }
              return componentInstance2.$message.error(componentInstance2.errorMessage(localValue2, "ethernetip.deleteFailed")), prevValue2.abrupt("return");
            case 7:
              return componentInstance2.$message.success(componentInstance2.$t("ethernetip.deleteSuccess")), prevValue2.next = 10, componentInstance2.load();
            case 10:
              prevValue2.next = 15;
              break;
            case 12:
              prevValue2.prev = 12;
              prevValue2.t0 = prevValue2.catch(0);
              componentInstance2.$message.error(componentInstance2.$t("ethernetip.deleteFailed"));
            case 15:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2, null, [[0, 12]]);
      }))();
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4b40e5c7.css */
.operator {
  margin-bottom: 16px;
}
.full-width {
  width: 100%;
}
.drawer-footer {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 100%;
  padding: 10px 16px;
  text-align: right;
  background: #fff;
  border-top: 1px solid #e9e9e9;
  z-index: 1;
}
.footer-action {
  margin-right: 8px;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-3d171b74.css */
.operator {
  margin-bottom: 16px;
}
</style>
