<template>
<a-card :title="$t('fins.modelList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="addModel">
      {{ $t('fins.addModel') }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('fins.refresh') }}</a-button>
      </a-space>
      <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="pagination">
        <template #action="slotScope, slotData">
          <router-link :to="'/DeviceModel/FinsModelDetail/'.concat(slotData.uuid)" v-auth:role="'edit'">
            {{ $t('fins.edit') }}</router-link>
            <a-divider type="vertical">
            </a-divider>
            <router-link :to="'/DeviceModel/FinsModelData/'.concat(slotData.uuid)">
              {{ $t('fins.points') }}</router-link>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t('fins.confirmModelDelete')" v-auth:role="'delete'" @confirm="remove(slotData.uuid)">
                <a>
                  {{ $t('fins.delete') }}</a>
                </a-popconfirm>
              </template>
            </a-table>
          </a-card>
</template>

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as finsApi from "@/api/services/FinsApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "FinsModel",
  authorize: {
    addModel: "add",
    remove: "delete"
  },
  data: function () {
    return {
      loading: false,
      tableRows: [],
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
              return componentInstance.tableRows = [], componentInstance.pagination.total = 0, componentInstance.$message.error(componentInstance.errorMessage(localValue, "fins.loadFailed")), prevValue.abrupt("return");
            case 10:
              componentInstance.tableRows = localValue.data.list;
              componentInstance.pagination.total = Number.isInteger(localValue.data.total) ? localValue.data.total : componentInstance.tableRows.length;
              prevValue.next = 19;
              break;
            case 14:
              prevValue.prev = 14;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.tableRows = [];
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
    remove: function (fieldValue) {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
        var currentValue;
        return regeneratorRuntime.a().wrap(function (iteratorState) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              return iteratorState.prev = 0, iteratorState.next = 3, finsApi.delFinsModel({
                uuid: fieldValue
              });
            case 3:
              if ((currentValue = iteratorState.sent).data && currentValue.data.code === 200) {
                iteratorState.next = 7;
                break;
              }
              return componentInstanceSecondary.$message.error(componentInstanceSecondary.errorMessage(currentValue, "fins.deleteFailed")), iteratorState.abrupt("return");
            case 7:
              return componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("fins.deleteSuccess")), iteratorState.next = 10, componentInstanceSecondary.load();
            case 10:
              iteratorState.next = 15;
              break;
            case 12:
              iteratorState.prev = 12;
              iteratorState.t0 = iteratorState.catch(0);
              componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("fins.deleteFailed"));
            case 15:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[0, 12]]);
      }))();
    }
  }
};</script>
<style>
.secondary[data-v-7d7d3afa]{margin-left:8px}
</style>

