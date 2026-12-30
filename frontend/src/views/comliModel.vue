<template>
<a-card :title="$t('comli.modelList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth="`add`" @click="(clickEvent) => ($router.push('/DeviceModel/COMLIModelAdd'))">
      {{ $t("comli.addModel") }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t("comli.refresh") }}</a-button>
      </a-space>
      <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
        <template #action="slotScope">
          <router-link :to="'/DeviceModel/COMLIModelDetail/'.concat(slotData.uuid)" v-auth="`edit`">
            {{ $t("comli.edit") }}</router-link>
            <a-divider type="vertical">
            </a-divider>
            <router-link :to="'/DeviceModel/COMLIModelData/'.concat(slotData.uuid)">
              {{ $t("comli.points") }}</router-link>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t('comli.confirmModelDelete')" v-auth="`delete`" @confirm="(confirmEvent) => (remove(slotData.uuid))">
                <a>
                  {{ $t("comli.delete") }}</a>
                </a-popconfirm>
              </template>
            </a-table>
          </a-card>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as comliApi from "@/api/services/comliApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "COMLIModel",
  authorize: {
    remove: "delete"
  },
  data: function () {
    return {
      rows: [],
      loading: false
    };
  },
  computed: {
    columns: function () {
      return [{
        title: this.$t("comli.name"),
        dataIndex: "name"
      }, {
        title: this.$t("comli.description"),
        dataIndex: "dec"
      }, {
        title: this.$t("comli.action"),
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
    this.load();
  },
  methods: {
    load: function () {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, comliApi.getCOMLIModelList({});
            case 4:
              localValue = prevValue.sent;
              componentInstance.rows = localValue.data && localValue.data.code === 0 && Array.isArray(localValue.data.list) ? localValue.data.list : [];
              localValue.data && localValue.data.code === 0 || componentInstance.$message.error(localValue.data && localValue.data.msg || componentInstance.$t("comli.loadFailed"));
              prevValue.next = 13;
              break;
            case 9:
              prevValue.prev = 9;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.rows = [];
              componentInstance.$message.error(componentInstance.$t("comli.loadFailed"));
            case 13:
              return prevValue.prev = 13, componentInstance.loading = false, prevValue.finish(13);
            case 16:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 9, 13, 16]]);
      }))();
    },
    remove: function (value) {
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue2;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              return prevValue2.prev = 0, prevValue2.next = 3, comliApi.delCOMLIModel({
                uuid: value
              });
            case 3:
              if ((localValue2 = prevValue2.sent).data && localValue2.data.code === 200) {
                prevValue2.next = 7;
                break;
              }
              return componentInstance2.$message.error(localValue2.data && localValue2.data.msg || componentInstance2.$t("comli.deleteFailed")), prevValue2.abrupt("return");
            case 7:
              return componentInstance2.$message.success(componentInstance2.$t("comli.deleteSuccess")), prevValue2.next = 10, componentInstance2.load();
            case 10:
              prevValue2.next = 15;
              break;
            case 12:
              prevValue2.prev = 12;
              prevValue2.t0 = prevValue2.catch(0);
              componentInstance2.$message.error(componentInstance2.$t("comli.deleteFailed"));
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
/* 反编译自原项目编译样式 chunk-08048f9e.css */
.secondary {
  margin-left: 8px;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-aee4c028.css */
.operator {
  margin-bottom: 16px;
}
</style>
