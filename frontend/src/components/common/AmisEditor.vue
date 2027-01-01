<template>
<div id="app">
</div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
export default defineLooseComponent({
  name: "AmisEditor",
  components: {},
  data: function(this: any) {
    return {
      preview: true,
      schema: {}
    };
  },
  created: function(this: any) {
    this.schema = {
      type: "page",
      title: this.$t("amisEditor.cssSupport"),
      body: [{
        type: "crud",
        draggable: true,
        syncLocation: false,
        api: "http://127.0.0.1:18089/RestApi",
        keepItemSelectionOnPageChange: true,
        autoGenerateFilter: true,
        bulkActions: [{
          type: "button",
          label: this.$t("amisEditor.batchDelete"),
          actionType: "ajax",
          api: "delete:https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/${ids|raw}",
          confirmText: this.$t("amisEditor.confirmBatchDelete"),
          id: "u:cdd3f6a89ad7"
        }, {
          type: "button",
          label: this.$t("amisEditor.batchModify"),
          actionType: "dialog",
          dialog: {
            title: this.$t("amisEditor.batchEdit"),
            name: "sample-bulk-edit",
            body: {
              type: "form",
              api: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/bulkUpdate2",
              body: [{
                type: "hidden",
                name: "ids"
              }, {
                type: "input-text",
                name: "engine",
                label: "Engine"
              }]
            }
          },
          id: "u:1d09bed8de6e"
        }],
        quickSaveApi: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/bulkUpdate",
        quickSaveItemApi: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/$id",
        headerToolbar: ["bulkActions", {
          type: "button",
          label: this.$t("amisEditor.resetTestData"),
          actionType: "ajax",
          size: "sm",
          api: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/reset",
          id: "u:3b4250586b32"
        }, "export-excel", {
          type: "tpl",
          tpl: this.$t("amisEditor.totalRows"),
          className: "v-middle",
          id: "u:c13c4d1b4ee5"
        }, {
          type: "columns-toggler",
          align: "right",
          draggable: true
        }, {
          type: "drag-toggler",
          align: "right"
        }],
        footerToolbar: ["statistics", "switch-per-page", "pagination"],
        columns: [{
          name: "Id",
          label: "ID",
          width: 20,
          sortable: true,
          type: "text",
          searchable: {
            type: "input-text",
            name: "id",
            label: this.$t("amisEditor.primaryKey"),
            placeholder: this.$t("amisEditor.inputId"),
            id: "u:f5d4e8272960"
          },
          id: "u:757100a0d226"
        }, {
          name: "Browser",
          label: "Browser",
          searchable: {
            type: "select",
            name: "browser",
            label: this.$t("amisEditor.browser"),
            placeholder: this.$t("amisEditor.selectBrowser"),
            options: [{
              label: "Internet Explorer ",
              value: "ie"
            }, {
              label: "AOL browser",
              value: "aol"
            }, {
              label: "Firefox",
              value: "firefox"
            }],
            id: "u:6cab195138de"
          },
          id: "u:8672b62de77b"
        }, {
          name: "Platform",
          label: this.$t("amisEditor.platform"),
          popOver: {
            trigger: "hover",
            body: {
              type: "tpl",
              tpl: this.$t("amisEditor.popoverDemo")
            }
          },
          sortable: true,
          type: "text",
          id: "u:5b2b605e5614"
        }, {
          name: "Grade",
          label: this.$t("amisEditor.cssLevel"),
          type: "select",
          options: ["A", "B", "C", "D", "X"],
          id: "u:abd42b710ce9"
        }, {
          type: "Operation",
          label: this.$t("amisEditor.operation"),
          width: 100,
          buttons: [{
            type: "button",
            actionType: "ajax",
            label: this.$t("amisEditor.delete"),
            confirmText: this.$t("amisEditor.confirmDelete"),
            api: "delete:https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/$id",
            id: "u:536bacccc8a7"
          }],
          id: "u:e7ced0ae0197"
        }],
        id: "u:be141af79f8e"
      }],
      remark: this.$t("amisEditor.dataDisclaimer"),
      id: "u:b02ec829e806"
    };
  }
});
</script>
