<template>
<project-layout>
  <div class="card-list">
    <a-row>
    </a-row>
  </div>
</project-layout>
</template>

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as displayModelApi from "@/api/services/displayModelApi.js";
import ProjectLayoutComponent from "@/components/common/ProjectLayout.vue";
import * as routes from "@/constants/routes.js";
import * as request from "@/api/services/request.js";
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "UserDisplayModelList",
  data: function () {
    return {
      editIndex: 0,
      isEditStatus: 0,
      loading: false,
      uploadDisPlayUrl: routes.DISPLAYIMAGEUPLOAD,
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
    ProjectLayout: ProjectLayoutComponent
  },
  computed: extendsHelper({}, vuexHelpers.mapState("setting", ["isMobile"])),
  mounted: function () {},
  activated: function () {},
  created: function () {
    this.getModelList();
  },
  watch: {
    "$route.params.uuid": function (value) {
      value && (this.modelList = [], this.getModelList());
    }
  },
  methods: {
    GoToRun: function (itemValue) {
      this.$router.push("/AppRun/" + itemValue);
    },
    getModelList: function () {
      this.modelList = [];
      var componentInstance = this,
        uuidRecord = {
          uuid: this.$route.params.uuid
        };
      this.loading = true;
      displayModelApi.getUserDisplayList(uuidRecord).then(function (response) {
        if (null != response.data.list) {
          if (response.data.list.length > 1) for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
            var resultRecord = {};
            resultRecord.name = response.data.list[numericValue].name;
            resultRecord.description = response.data.list[numericValue].description;
            resultRecord.uuid = response.data.list[numericValue].displayUid;
            "" == response.data.list[numericValue].DisplayImage ? resultRecord.DisplayImage = "" : resultRecord.DisplayImage = response.data.list[numericValue].DisplayImage;
            componentInstance.modelList.push(resultRecord);
            resultRecord = {};
          } else response.data.list.length == 1 && (request.setAuthToken({
            token: response.data.list[0].project_uuid
          }, request.authModes.AUTH1), componentInstance.$router.push("/AppRun/" + response.data.list[0].displayUid));
        }
        componentInstance.loading = false;
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-6072226e.css"></style>
