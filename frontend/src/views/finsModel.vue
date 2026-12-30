<template>
<a-card :title="$t('fins.modelList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth="`add`" @click="addModel">
      {{ " "+$t("fins.addModel")+" " }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t("fins.refresh") }}</a-button>
      </a-space>
      <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="pagination">
        <template #action="slotScope">
          <router-link :to="'/DeviceModel/FinsModelDetail/'.concat(slotData.uuid)" v-auth="`edit`">
            {{ $t("fins.edit") }}</router-link>
            <a-divider type="vertical">
            </a-divider>
            <router-link :to="'/DeviceModel/FinsModelData/'.concat(slotData.uuid)">
              {{ $t("fins.points") }}</router-link>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t('fins.confirmModelDelete')" v-auth="`delete`" @confirm="(confirmEvent) => (remove(slotData.uuid))">
                <a>
                  {{ $t("fins.delete") }}</a>
                </a-popconfirm>
              </template>
            </a-table>
          </a-card>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as finsApi from "@/api/services/finsApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, finsApi.getFinsModelList({
                type: 25
              });
            case 4:
              if ((localValue = prevValue.sent).data && localValue.data.code === 0 && Array.isArray(localValue.data.list)) {
                prevValue.next = 10;
                break;
              }
              return componentInstance.rows = [], componentInstance.pagination.total = 0, componentInstance.$message.error(componentInstance.errorMessage(localValue, "fins.loadFailed")), prevValue.abrupt("return");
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
              componentInstance.$message.error(componentInstance.$t("fins.loadFailed"));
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
              return prevValue2.prev = 0, prevValue2.next = 3, finsApi.delFinsModel({
                uuid: value
              });
            case 3:
              if ((localValue2 = prevValue2.sent).data && localValue2.data.code === 200) {
                prevValue2.next = 7;
                break;
              }
              return componentInstance2.$message.error(componentInstance2.errorMessage(localValue2, "fins.deleteFailed")), prevValue2.abrupt("return");
            case 7:
              return componentInstance2.$message.success(componentInstance2.$t("fins.deleteSuccess")), prevValue2.next = 10, componentInstance2.load();
            case 10:
              prevValue2.next = 15;
              break;
            case 12:
              prevValue2.prev = 12;
              prevValue2.t0 = prevValue2.catch(0);
              componentInstance2.$message.error(componentInstance2.$t("fins.deleteFailed"));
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
/* 反编译自原项目编译样式 chunk-85a4d0fe.css */
.secondary {
  margin-left: 8px;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-d1f5f36c.css */
.operator {
  margin-bottom: 16px;
}
</style>
