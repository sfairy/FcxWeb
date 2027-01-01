<template>
<a-card :title="$t('ethernetip.modelList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="addModel">
      {{ $t('ethernetip.addModel') }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('ethernetip.refresh') }}</a-button>
      </a-space>
      <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="pagination">
        <template #action="slotScope, slotData">
          <router-link :to="'/DeviceModel/EthernetIPModelDetail/'.concat(slotData.uuid)" v-auth:role="'edit'">
            {{ $t('ethernetip.edit') }}</router-link>
            <a-divider type="vertical">
            </a-divider>
            <router-link :to="'/DeviceModel/EthernetIPModelData/'.concat(slotData.uuid)">
              {{ $t('ethernetip.points') }}</router-link>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t('ethernetip.confirmModelDelete')" v-auth:role="'delete'" @confirm="remove(slotData.uuid)">
                <a>
                  {{ $t('ethernetip.delete') }}</a>
                </a-popconfirm>
              </template>
            </a-table>
          </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as ethernetIpApi from "@/api/services/EthernetIpApi";
export default defineLooseComponent({
  name: "EthernetIPModel",
  authorize: {
    addModel: "add",
    remove: "delete"
  },
  data: function(this: any) {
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
    columns: function(this: any) {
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
  created: function(this: any) {
    this.load();
  },
  activated: function(this: any) {
    this._hasBeenActivated && this.load();
    this._hasBeenActivated = true;
  },
  methods: {
    addModel: function(this: any) {
      this.$router.push("/DeviceModel/EthernetIPModelAdd");
    },
    errorMessage: function(this: any, response?: any, itemValue?: any) {
      return response && response.data && response.data.msg ? response.data.msg : this.$t(itemValue);
    },
    load: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var localValue: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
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
              return componentInstance.tableRows = [], componentInstance.pagination.total = 0, componentInstance.$message.error(componentInstance.errorMessage(localValue, "ethernetip.loadFailed")), prevValue.abrupt("return");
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
    remove: function(this: any, fieldValue?: any) {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValue: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              return iteratorState.prev = 0, iteratorState.next = 3, ethernetIpApi.delEthernetIPModel({
                uuid: fieldValue
              });
            case 3:
              if ((currentValue = iteratorState.sent).data && currentValue.data.code === 200) {
                iteratorState.next = 7;
                break;
              }
              return componentInstanceSecondary.$message.error(componentInstanceSecondary.errorMessage(currentValue, "ethernetip.deleteFailed")), iteratorState.abrupt("return");
            case 7:
              return componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("ethernetip.deleteSuccess")), iteratorState.next = 10, componentInstanceSecondary.load();
            case 10:
              iteratorState.next = 15;
              break;
            case 12:
              iteratorState.prev = 12;
              iteratorState.t0 = iteratorState.catch(0);
              componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("ethernetip.deleteFailed"));
            case 15:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[0, 12]]);
      }))();
    }
  }
});
</script>
<style src="@/styles/views/protocol/EthernetIpModel.css"></style>
