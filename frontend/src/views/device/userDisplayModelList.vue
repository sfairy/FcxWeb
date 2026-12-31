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

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as displayModelApi from "@/api/services/displayModelApi.js";
import ProjectLayoutComponent from "@/components/common/ProjectLayout.vue";
import * as routes from "@/constants/routes.js";
import * as request from "@/api/services/request.js";
import * as vuexHelpers from "vuex";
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
<style>
/* 反编译自原项目编译样式 chunk-6072226e.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-4ab45959 0.4s linear infinite;
  animation: nprogress-spinner-4ab45959 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-4ab45959 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-4ab45959 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
#displayCard .ant-card-body {
  padding: 0;
  margin-top: 5px;
  border-top: 1px solid #f0f0f0;
  margin-bottom: 10px;
  zoom: 1;
}
.vue-hover-mask {
  border-radius: 0;
}
#displayCard .ant-card-meta-detail {
  margin-top: 5px;
  margin-left: 10px;
}
#displayCard .ant-card-meta-detail > div:not(:last-child) {
  margin-bottom: 0;
}
#displayCard .ant-card-head {
  min-height: 28px;
  margin-bottom: -1px;
  padding: 0 8px;
  color: #000;
  font-weight: 500;
  font-size: 13px;
  background-color: #fff;
  border-bottom: 1px solid #f0f0f0;
  border-radius: 2px 2px 0 0;
  zoom: 1;
}
.ant-card-actions {
  background-color: #fff;
}
</style>
