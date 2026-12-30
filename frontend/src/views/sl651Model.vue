<template>
<a-card :title="$t('sl651.modelList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth="`add`" @click="(clickEvent) => ($router.push('/DeviceModel/SL651ModelAdd'))">
      {{ $t("sl651.addModel") }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t("sl651.refresh") }}</a-button>
      </a-space>
      <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
        <template #action="slotScope">
          <router-link :to="'/DeviceModel/SL651ModelDetail/'.concat(slotData.uuid)" v-auth="`edit`">
            {{ $t("sl651.edit") }}</router-link>
            <a-divider type="vertical">
            </a-divider>
            <router-link :to="'/DeviceModel/SL651ModelData/'.concat(slotData.uuid)">
              {{ $t("sl651.points") }}</router-link>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t('sl651.confirmModelDelete')" v-auth="`delete`" @confirm="(confirmEvent) => (remove(slotData.uuid))">
                <a>
                  {{ $t("sl651.delete") }}</a>
                </a-popconfirm>
              </template>
            </a-table>
          </a-card>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as sl651Api from "@/api/services/sl651Api.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "SL651Model",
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
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, sl651Api.getSL651ModelList({});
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
    remove: function (value) {
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue2;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              return prevValue2.prev = 0, prevValue2.next = 3, sl651Api.delSL651Model({
                uuid: value
              });
            case 3:
              if ((localValue2 = prevValue2.sent).data && localValue2.data.code === 200) {
                prevValue2.next = 7;
                break;
              }
              return componentInstance2.$message.error(localValue2.data && localValue2.data.msg || componentInstance2.$t("sl651.deleteFailed")), prevValue2.abrupt("return");
            case 7:
              return componentInstance2.$message.success(componentInstance2.$t("sl651.deleteSuccess")), prevValue2.next = 10, componentInstance2.load();
            case 10:
              prevValue2.next = 15;
              break;
            case 12:
              prevValue2.prev = 12;
              prevValue2.t0 = prevValue2.catch(0);
              componentInstance2.$message.error(componentInstance2.$t("sl651.deleteFailed"));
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
/* 反编译自原项目编译样式 chunk-07743724.css */
.secondary {
  margin-left: 8px;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-2d9e4e94.css */
.operator {
  margin-bottom: 16px;
}
</style>
