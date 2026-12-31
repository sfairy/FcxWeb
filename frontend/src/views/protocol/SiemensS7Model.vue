<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="S7ModelAdd()">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="modelName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
            <template #serial="slotScope, slotData, slotPosition">
              {{ slotPosition+1 }}</template>
              <template #action="slotScope, slotData">
                <div>
                  <router-link style="color: #13C2C2" :to="'/DeviceModel/SimS7Detail/'.concat(slotData.key)">
                    <a-icon type="edit">
                    </a-icon>
                    {{ $t('dataModel.modelDetail') }}</router-link>
                    |
                    <router-link style="color: darkorange" :to="'/DeviceModel/S7DataList/'.concat(slotData.key)">
                      <a-icon type="import">
                      </a-icon>
                      {{ $t('dataModel.opcuaModel.NodeIDConfig') }}</router-link>
                      |
                      <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.key)">
                        <a-icon style="color: red" type="question-circle-o" slot="icon">
                        </a-icon>
                        <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                        </a-icon>
                        <a style="color: #eb2f96">
                          {{ $t('dataModel.delete') }}</a>
                        </a-popconfirm>
                      </div>
                    </template>
                  </a-table>
                </a-spin>
              </a-card>
</template>

<script>import * as s7Api from "@/api/services/S7Api";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "SimS7ModelList",
  data: function () {
    return {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      columns: [{
        width: "10%",
        slotName: "dataModel.modelTableIndex",
        scopedSlots: {
          customRender: "serial",
          title: "dataModel.modelTableIndex"
        },
        dataIndex: "no"
      }, {
        width: "30%",
        slotName: "dataModel.modelName",
        scopedSlots: {
          customRender: "modelName",
          title: "dataModel.modelName"
        },
        dataIndex: "modelName"
      }, {
        slotName: "dataModel.modelDec",
        width: "35%",
        scopedSlots: {
          customRender: "modelDec",
          title: "dataModel.modelDec"
        },
        dataIndex: "modelDec"
      }, {
        slotName: "dataModel.modelTableOpt",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }],
      dataSource: [],
      selectedRows: []
    };
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function () {},
  created: function () {
    this.dataSource = [];
    this.getModelList();
  },
  activated: function () {
    this._hasBeenActivated && (this.dataSource = [], this.getModelList());
    this._hasBeenActivated = true;
  },
  methods: {
    refresh: function () {
      this.refIconLoading = true;
      this.getModelList();
    },
    getModelList: function () {
      this.dataSource = [];
      var componentInstance = this;
      this.messageShowLoad = true;
      s7Api.getS7ModelList({
        type: 15
      }).then(function (response) {
        var resultRecord = {};
        if (componentInstance.refIconLoading = false, componentInstance.messageShowLoad = false, null != response.data.list) {
          for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
            resultRecord.key = response.data.list[numericValue].uuid;
            resultRecord.no = response.data.list[numericValue].ID;
            resultRecord.modelName = response.data.list[numericValue].name;
            resultRecord.modelDec = response.data.list[numericValue].dec;
            resultRecord.modbusConnectType = response.data.list[numericValue].modbusConnectType;
            resultRecord.modbusConnectMode = response.data.list[numericValue].modbusConnectMode;
            componentInstance.dataSource.push(resultRecord);
            resultRecord = {};
          }
        }
      }).catch(function () {
        componentInstance.messageShowLoad = false;
        componentInstance.$message.error(componentInstance.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (fieldValue) {
      var uuidRecord = {
          uuid: fieldValue
        },
        componentInstanceSecondary = this;
      s7Api.delS7Model(uuidRecord).then(function (responseSecondary) {
        responseSecondary.data.code == 200 ? (componentInstanceSecondary.dataSource = componentInstanceSecondary.dataSource.filter(function (entryItem) {
          return entryItem.key !== fieldValue;
        }), componentInstanceSecondary.selectedRows = componentInstanceSecondary.selectedRows.filter(function (entryItemSecondary) {
          return entryItemSecondary.key !== fieldValue;
        })) : responseSecondary.data.code == 2004 && componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("dataModel.modelBand"));
      });
    },
    S7ModelAdd: function () {
      this.$router.push("/DeviceModel/SimS7Add");
    }
  }
};</script>
<style>
.week-mode[data-v-80c6b85e]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-80c6b85e]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-80c6b85e]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-80c6b85e]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-80c6b85e]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-80c6b85e],.ant-select-dropdown-menu[data-v-80c6b85e],.ant-select-tree[data-v-80c6b85e]{-ms-overflow-style:none}.ant-cascader-menu[data-v-80c6b85e]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-80c6b85e]::-webkit-scrollbar,.ant-select-tree[data-v-80c6b85e]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-80c6b85e]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-80c6b85e]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-80c6b85e]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-80c6b85e]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-80c6b85e]::-webkit-scrollbar-track,.ant-select-tree[data-v-80c6b85e]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-80c6b85e]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-80c6b85e]::-webkit-scrollbar-button,.ant-select-tree[data-v-80c6b85e]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-80c6b85e]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-80c6b85e]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-80c6b85e]{pointer-events:none}#nprogress .bar[data-v-80c6b85e]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-80c6b85e]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-80c6b85e]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-80c6b85e]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-80c6b85e .4s linear infinite;animation:nprogress-spinner-80c6b85e .4s linear infinite}.nprogress-custom-parent[data-v-80c6b85e]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-80c6b85e],.nprogress-custom-parent #nprogress .spinner[data-v-80c6b85e]{position:absolute}@-webkit-keyframes nprogress-spinner-80c6b85e{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-80c6b85e{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.search[data-v-80c6b85e]{margin-bottom:54px}.fold[data-v-80c6b85e]{width:calc(100% - 216px);display:inline-block}.operator[data-v-80c6b85e]{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-80c6b85e]{width:100%}}.editable-row-operations a[data-v-80c6b85e]{margin-right:8px}.ant-table-tbody>tr>td[data-v-80c6b85e]{padding:1px 1px;overflow-wrap:break-word}.ant-form-item[data-v-80c6b85e]{margin-bottom:5px}
</style>

