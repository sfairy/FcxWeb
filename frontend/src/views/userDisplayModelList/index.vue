<template>
<project-layout>
  <div class="card-list">
    <a-row>
    </a-row>
  </div>
</project-layout>
</template>

<script>import * as module_10 from "@/constants/modules/5530.js";
import * as module_11 from "@/constants/modules/456a.js";
import * as module_12 from "@/constants/modules/comp_028b.js";
import * as module_13 from "@/constants/routes.js";
import * as module_14 from "@/api/services/b775.js";
import * as module_15 from "@/constants/modules/2f62.js";
import * as module_17 from "@/utils/modules/2877.js";
import * as __inline_028b from "@/constants/modules/028b.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_3bbc from "@/constants/modules/3bbc.js";
export default {
  name: "UserDisplayModelList",
  data: function () {
    return {
      editIndex: 0,
      isEditStatus: 0,
      loading: false,
      uploadDisPlayUrl: module_13.DISPLAYIMAGEUPLOAD,
      visible: false,
      listIndex: -1,
      pagination: {
        hideOnSinglePage: true,
        showQuickJumper: true,
        pageSize: 4
      },
      modelList: []
    };
  },
  components: {
    ProjectLayout: module_12.a
  },
  computed: module_10.a({}, module_15.e("setting", ["isMobile"])),
  mounted: function () {},
  activated: function () {},
  created: function () {
    this.getModelList();
  },
  watch: {
    "$route.params.uuid": function (param31) {
      param31 && (this.modelList = [], this.getModelList());
    }
  },
  methods: {
    GoToRun: function (param33) {
      this.$router.push("/AppRun/" + param33);
    },
    getModelList: function () {
      this.modelList = [];
      var vm35 = this,
        record36 = {
          uuid: this.$route.params.uuid
        };
      this.loading = true;
      module_11.l(record36).then(function (param39) {
        if (null != param39.data.list) {
          if (param39.data.list.length > 1) for (var local40 = 0; local40 < param39.data.list.length; local40++) {
            var record41 = {};
            record41.name = param39.data.list[local40].name;
            record41.description = param39.data.list[local40].description;
            record41.uuid = param39.data.list[local40].displayUid;
            "" == param39.data.list[local40].DisplayImage ? record41.DisplayImage = "" : record41.DisplayImage = param39.data.list[local40].DisplayImage;
            vm35.modelList.push(record41);
            record41 = {};
          } else param39.data.list.length == 1 && (module_14.h({
            token: param39.data.list[0].project_uuid
          }, module_14.a.AUTH1), vm35.$router.push("/AppRun/" + param39.data.list[0].displayUid));
        }
        vm35.loading = false;
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-6072226e.css"></style>
