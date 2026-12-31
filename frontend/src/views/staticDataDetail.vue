<template>
<a-card :body-style="{padding:'24px 32px'}" :bordered="false">
  <a-form :form="form" @submit="onSubmit">
    <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
    </a-alert>
    <a-form-item :label="$t('dataModel.static.DataName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]}]">
      </a-input>
    </a-form-item>
    <a-form-item :label="$t('dataModel.static.DataType')" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-select autocomplete="autocomplete" v-decorator="['DataType',{initialValue:'1',rules:[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]}]">
        <template v-for="item in DataTypeList">
          <a-select-option :value="item.value.toString()" :key="item.value">
            {{ $t(item.name) }}</a-select-option>
          </template>
        </a-select>
      </a-form-item>
      <a-form-item :labelCol="{span:7}" :wrapperCol="{span:10}">
        <span slot="label">
          {{ $t('dataModel.static.DataDeviceType') }}
          <a-tooltip :title="$t('dataModel.static.DataDevicePublicTips')">
            <a-icon type="question-circle-o">
            </a-icon>
          </a-tooltip>
        </span>
        <a-select autocomplete="autocomplete" v-decorator="['DataDeviceType',{initialValue:'158',rules:[{required:true,message:$t('dataModel.static.DataDeviceType'),whitespace:true}]}]">
          <template v-for="(item, index) in supportDeviceList">
            <a-select-option :value="item.type.toString()" :key="index">
              {{ $t(item.name) }}</a-select-option>
            </template>
          </a-select>
        </a-form-item>
        <a-form-item :label="$t('dataModel.static.DataDefaultValue')" :labelCol="{span:7}" :wrapperCol="{span:10}">
          <a-input autocomplete="autocomplete" v-decorator="['DataDefaultValue',{rules:[{required:true,message:$t('dataModel.static.DataDefaultValue'),whitespace:true,initialValue:162}]}]">
          </a-input>
        </a-form-item>
        <a-form-item :label="$t('dataModel.static.DataUnit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
          <a-input autocomplete="autocomplete" v-decorator="['DataUnit',{rules:[{required:true,message:$t('dataModel.static.DataUnit'),whitespace:true}]}]">
          </a-input>
        </a-form-item>
        <a-form-item :label="$t('dataModel.static.DataDec')" :labelCol="{span:7}" :wrapperCol="{span:10}">
          <Mtextarea rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false" v-decorator="['description',{rules:[{required:true,message:$t('dataModel.static.DataDec')}]}]" v-model="textAreValue">
          </Mtextarea>
        </a-form-item>
        <a-form-item style="margin-top: 24px" :wrapperCol="{span:10,offset:7}">
          <a-button type="primary" htmlType="submit">
            {{ $t('dataModel.add') }}</a-button>
            <a-button style="margin-left: 8px" @click="onBlackCLK()">
              {{ $t('dataModel.back') }}</a-button>
            </a-form-item>
          </a-form>
        </a-card>
</template>

<script>import * as monitorApi from "@/api/services/monitorApi.js";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as staticDataApi from "@/api/services/staticDataApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "StaticModelDetail",
  data: function () {
    return {
      error: "",
      form: this.$form.createForm(this),
      version: 1,
      textAreValue: "",
      supportDeviceList: [],
      securityLevel: 1,
      DataTypeList: []
    };
  },
  components: {
    Mtextarea: TextareaWithCountComponent
  },
  computed: {
    desc: function () {
      return this.$t("pageDesc");
    }
  },
  mounted: function () {
    this.DataTypeList = [{
      name: this.$t("dataModel.static.DataTypeInt"),
      value: 1
    }, {
      name: this.$t("dataModel.static.DataTypeString"),
      value: 2
    }, {
      name: this.$t("dataModel.static.DataTypeDouble"),
      value: 3
    }, {
      name: this.$t("dataModel.static.DataTypeJson"),
      value: 4
    }];
    this.getSupportDevice();
  },
  methods: {
    isSpec: function (itemValue) {
      return /[~!@#$%^&*<>|'-]/gi.test(itemValue);
    },
    isValidateTxtNonSpec: function (currentValue, charAtValue, fieldValue) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValue2 = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? fieldValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : fieldValue();
      } else fieldValue();
    },
    getSupportDevice: function () {
      var componentInstance = this;
      monitorApi.supportDevice().then(function (response) {
        for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) response.data.list[numericValue].type != 7 && response.data.list[numericValue].type != 6 && componentInstance.supportDeviceList.push(response.data.list[numericValue]);
        componentInstance.supportDeviceList.push({
          name: "dataModel.static.DataDevicePublic",
          type: "158"
        });
      });
    },
    onSubmit: function (event) {
      var componentInstance2 = this;
      event.preventDefault();
      this.form.validateFields(function (entryValue) {
        if (!entryValue) {
          componentInstance2.logging = true;
          var nameRecord = {
            Name: componentInstance2.form.getFieldValue("name"),
            DataDeviceType: parseInt(componentInstance2.form.getFieldValue("DataDeviceType")),
            DataType: parseInt(componentInstance2.form.getFieldValue("DataType")),
            DataDefaultValue: componentInstance2.form.getFieldValue("DataDefaultValue"),
            DataUnit: componentInstance2.form.getFieldValue("DataUnit"),
            DataDescription: componentInstance2.form.getFieldValue("description")
          };
          staticDataApi.addStaticData(nameRecord).then(componentInstance2.addResponse);
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/SystemData");
    },
    addResponse: function (response2) {
      this.logging = false;
      response2.data.code == 0 ? (this.$message.success(this.$t("dataModel.modelAddSuccess"), 3), this.$router.push("/DeviceModel/SystemData")) : response2.data.code == 3001 ? this.$message.error(this.$t("dataModel.modelNameRepeat"), 3) : this.$message.error(this.$t("dataModel.modelAddFailed"), 3);
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-08638ec8.css */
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
  -webkit-animation: nprogress-spinner-b9c09c60 0.4s linear infinite;
  animation: nprogress-spinner-b9c09c60 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-b9c09c60 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-b9c09c60 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.textarea-wrapper {
  position: relative;
  display: block;
}
.textarea-wrapper .m-textarea {
  padding: 8px 12px;
  height: 100%;
}
.textarea-wrapper .m-count {
  color: #808080;
  background: #fff;
  position: absolute;
  font-size: 12px;
  bottom: 8px;
  right: 12px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.ant-form-item {
  margin-bottom: 5px;
}
</style>
