<template>
<a-card :title="$t(&quot;comli.modelList&quot;)">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth="`add`" @click="(event41) => ($router.push(&quot;/DeviceModel/COMLIModelAdd&quot;))">
      {{ $t("comli.addModel") }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t("comli.refresh") }}</a-button>
      </a-space>
      <a-table rowKey="uuid" :loading="loading" :data-source="rows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
        <template #action="slotProps">
          <router-link :to="&quot;/DeviceModel/COMLIModelDetail/&quot;.concat(slotIndex.uuid)" v-auth="`edit`">
            {{ $t("comli.edit") }}</router-link>
            <a-divider type="vertical">
            </a-divider>
            <router-link :to="&quot;/DeviceModel/COMLIModelData/&quot;.concat(slotIndex.uuid)">
              {{ $t("comli.points") }}</router-link>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t(&quot;comli.confirmModelDelete&quot;)" v-auth="`delete`" @confirm="(event47) => (remove(slotIndex.uuid))">
                <a>
                  {{ $t("comli.delete") }}</a>
                </a-popconfirm>
              </template>
            </a-table>
          </a-card>
</template>

<script>import * as module_4 from "@/utils/runtime/c7eb.js";
import * as module_5 from "@/utils/runtime/1da1.js";
import * as module_6 from "@/api/services/1f0c.js";
import * as module_8 from "@/utils/modules/2877.js";
import * as __inline_1f0c from "@/api/services/1f0c.js";
import * as __inline_91db from "@/constants/modules/91db.js";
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
      var vm19 = this;
      return module_5.a(module_4.a().mark(function fn21() {
        var local22;
        return module_4.a().wrap(function (param25) {
          for (;;) switch (param25.prev = param25.next) {
            case 0:
              return vm19.loading = true, param25.prev = 1, param25.next = 4, module_6.h({});
            case 4:
              local22 = param25.sent;
              vm19.rows = local22.data && local22.data.code === 0 && Array.isArray(local22.data.list) ? local22.data.list : [];
              local22.data && local22.data.code === 0 || vm19.$message.error(local22.data && local22.data.msg || vm19.$t("comli.loadFailed"));
              param25.next = 13;
              break;
            case 9:
              param25.prev = 9;
              param25.t0 = param25.catch(1);
              vm19.rows = [];
              vm19.$message.error(vm19.$t("comli.loadFailed"));
            case 13:
              return param25.prev = 13, vm19.loading = false, param25.finish(13);
            case 16:
            case "end":
              return param25.stop();
          }
        }, fn21, null, [[1, 9, 13, 16]]);
      }))();
    },
    remove: function (param27) {
      var vm28 = this;
      return module_5.a(module_4.a().mark(function fn31() {
        var local32;
        return module_4.a().wrap(function (param35) {
          for (;;) switch (param35.prev = param35.next) {
            case 0:
              return param35.prev = 0, param35.next = 3, module_6.f({
                uuid: param27
              });
            case 3:
              if ((local32 = param35.sent).data && local32.data.code === 200) {
                param35.next = 7;
                break;
              }
              return vm28.$message.error(local32.data && local32.data.msg || vm28.$t("comli.deleteFailed")), param35.abrupt("return");
            case 7:
              return vm28.$message.success(vm28.$t("comli.deleteSuccess")), param35.next = 10, vm28.load();
            case 10:
              param35.next = 15;
              break;
            case 12:
              param35.prev = 12;
              param35.t0 = param35.catch(0);
              vm28.$message.error(vm28.$t("comli.deleteFailed"));
            case 15:
            case "end":
              return param35.stop();
          }
        }, fn31, null, [[0, 12]]);
      }))();
    }
  }
};</script>
<style src="@/styles/chunks/chunk-08048f9e.css"></style>
<style src="@/styles/chunks/chunk-aee4c028.css"></style>
