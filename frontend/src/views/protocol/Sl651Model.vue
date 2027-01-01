<template>
<a-card :title="$t('sl651.modelList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="$router.push('/DeviceModel/SL651ModelAdd')">
      {{ $t('sl651.addModel') }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('sl651.refresh') }}</a-button>
      </a-space>
      <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
        <template #action="slotScope, slotData">
          <router-link :to="'/DeviceModel/SL651ModelDetail/'.concat(slotData.uuid)" v-auth:role="'edit'">
            {{ $t('sl651.edit') }}</router-link>
            <a-divider type="vertical">
            </a-divider>
            <router-link :to="'/DeviceModel/SL651ModelData/'.concat(slotData.uuid)">
              {{ $t('sl651.points') }}</router-link>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t('sl651.confirmModelDelete')" v-auth:role="'delete'" @confirm="remove(slotData.uuid)">
                <a>
                  {{ $t('sl651.delete') }}</a>
                </a-popconfirm>
              </template>
            </a-table>
          </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as sl651Api from "@/api/services/Sl651Api";
export default defineLooseComponent({
  name: "SL651Model",
  authorize: {
    remove: "delete"
  },
  data: function(this: any) {
    return {
      tableRows: [],
      loading: false
    };
  },
  computed: {
    columns: function(this: any) {
      return [{
        title: this.$t("sl651.name"),
        dataIndex: "name"
      }, {
        title: this.$t("sl651.description"),
        dataIndex: "dec"
      }, {
        title: this.$t("sl651.action"),
        key: "action",
        width: 220,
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
    this.load();
  },
  methods: {
    load: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var localValue: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, sl651Api.getSL651ModelList({});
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
    remove: function(this: any, fieldValue?: any) {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValue: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              return iteratorState.prev = 0, iteratorState.next = 3, sl651Api.delSL651Model({
                uuid: fieldValue
              });
            case 3:
              if ((currentValue = iteratorState.sent).data && currentValue.data.code === 200) {
                iteratorState.next = 7;
                break;
              }
              return componentInstanceSecondary.$message.error(currentValue.data && currentValue.data.msg || componentInstanceSecondary.$t("sl651.deleteFailed")), iteratorState.abrupt("return");
            case 7:
              return componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("sl651.deleteSuccess")), iteratorState.next = 10, componentInstanceSecondary.load();
            case 10:
              iteratorState.next = 15;
              break;
            case 12:
              iteratorState.prev = 12;
              iteratorState.t0 = iteratorState.catch(0);
              componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("sl651.deleteFailed"));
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
<style src="@/styles/views/protocol/Sl651Model.css"></style>
