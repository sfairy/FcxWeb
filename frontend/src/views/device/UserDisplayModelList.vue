<template>
<project-layout>
  <div class="card-list">
    <a-row>
      <template v-for="(item, index) in modelList">
        <a-col :span="isMobile?24:6" :key="index" @click="GoToRun(item.uuid)">
          <a-card style="width: 300px; border-radius: 2px 2px 0 0; margin-bottom: 20px" id="displayCard" hoverable="">
            <a-card-meta :title="item.name" :description="item.description">
            </a-card-meta>
            <template #cover>
              <img style="width: 298px; height: 220px; cursor: pointer" :src="''==item.DisplayImage?'/static/images/pcDefaultCover.jpg':item.DisplayImage"/>
            </template>
          </a-card>
        </a-col>
      </template>
    </a-row>
  </div>
</project-layout>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import ProjectLayoutComponent from "@/components/common/ProjectLayout.vue";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import * as vuexHelpers from "vuex";
export default defineLooseComponent({
  name: "UserDisplayModelList",
  data: function(this: any) {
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
  mounted: function(this: any) {},
  activated: function(this: any) {},
  created: function(this: any) {
    this.getModelList();
  },
  watch: {
    "$route.params.uuid": function(this: any, fieldValue?: any) {
      fieldValue && (this.modelList = [], this.getModelList());
    }
  },
  methods: {
    GoToRun: function(this: any, itemValue?: any) {
      this.$router.push("/AppRun/" + itemValue);
    },
    getModelList: function(this: any) {
      this.modelList = [];
      var componentInstance = this,
        uuidRecord: Record<string, any> = {
          uuid: this.$route.params.uuid
        };
      this.loading = true;
      displayModelApi.getUserDisplayList(uuidRecord).then(function(this: any, response?: any) {
        if (null != response.data.list) {
          if (response.data.list.length > 1) for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
            var resultRecord: any = {};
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
});
</script>
<style src="@/styles/views/device/UserDisplayModelList.css"></style>
