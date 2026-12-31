<template>
<div class="TreeBox" style="padding: 5px; height: 85vh; overflow-y: auto">
  <a-input-search style="margin-bottom: 8px" placeholder="Search" @change="onTreeChange">
  </a-input-search>
  <a-directory-tree :tree-data="treeData" :expanded-keys="expandedKeys" :auto-expand-parent="autoExpandParent" :replace-fields="{value:'key',title:'text'}" @expand="onExpand" @select="onSelect">
    <template #title="{ title }">
      {{ title }}
      <template v-if="title.indexOf(searchValue)>-1">
        <span>
          {{ title.substr(0,title.indexOf(searchValue)) }}
          <span style="color: #f50">
            {{ searchValue }}</span>
            {{ title.substr(title.indexOf(searchValue)+searchValue.length) }}
          </span>
        </template>
        <template v-else>
          <span>
            {{ title }}</span>
          </template>
        </template>
      </a-directory-tree>
    </div>
</template>

<script>import * as monitorApi from "@/api/services/MonitorApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "deviceTree",
  data: function () {
    return {
      selection: null,
      defaultSelectKey: [],
      selectNode: null,
      selectKey: null,
      expandedKeys: [],
      searchValue: "",
      dataList: [],
      findResult: false,
      autoExpandParent: true,
      treeData: []
    };
  },
  mounted: function () {
    this.getMonitorTree();
  },
  activated: function () {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  methods: {
    generateList: function (lengthValue) {
      for (var numericValue = 0; numericValue < lengthValue.length; numericValue++) {
        var numericValueValue = lengthValue[numericValue],
          keyValue = numericValueValue.key;
        this.dataList.push({
          key: keyValue,
          title: keyValue
        });
        numericValueValue.children && this.generateList(numericValueValue.children);
      }
    },
    getMonitorTree: function () {
      var componentInstance = this;
      monitorApi.monitorTree().then(function (response) {
        response.data.code == 0 && (response.data.list.length, componentInstance.treeData = response.data.list, null != componentInstance.selectKey && (componentInstance.dataSource = [], componentInstance.getTreeChildren(componentInstance.selectKey, componentInstance.treeData), componentInstance.$emit("updateTree", componentInstance.dataSource)), componentInstance.treeData.length == 0 && (componentInstance.selectKey = null, componentInstance.selectNode = null), componentInstance.generateList(componentInstance.treeData));
      });
    },
    checkHavedDevice: function (itemValue, lengthValueSecondary) {
      for (var numericValueSecondary = 0; numericValueSecondary < lengthValueSecondary.length; numericValueSecondary++) {
        var numericValue2Value = lengthValueSecondary[numericValueSecondary];
        numericValue2Value.key == itemValue ? numericValue2Value.children && numericValue2Value.children.length > 0 && (this.findResult = true) : numericValue2Value.children && this.checkHavedDevice(itemValue, numericValue2Value.children);
      }
      return this.findResult;
    },
    checkZoneHavedDevice: function (currentValue) {
      return this.findResult = false, this.checkHavedDevice(currentValue, this.treeData);
    },
    checkIsEmpty: function () {
      return !this.treeData.length;
    },
    checkChildrenHavedDevice: function (lengthValueTertiary) {
      if (lengthValueTertiary && lengthValueTertiary.length > 0) for (var numericValueTertiary = 0; numericValueTertiary < lengthValueTertiary.length; numericValueTertiary++) {
        var numericValue3Value = lengthValueTertiary[numericValueTertiary];
        if (numericValue3Value.value.type == 1) return true;
        numericValue3Value.children && numericValue3Value.children.length > 0 && this.getChildren(numericValue3Value.children);
      }
    },
    getTreeChildren: function (entryValue, lengthValueQuaternary) {
      for (var numericValueQuaternary = 0; numericValueQuaternary < lengthValueQuaternary.length; numericValueQuaternary++) {
        var numericValue4Value = lengthValueQuaternary[numericValueQuaternary];
        if (numericValue4Value.key == entryValue) {
          var entityRecord = {
            key: numericValue4Value.key,
            no: numericValue4Value.value.ID,
            nodeName: numericValue4Value.text,
            nodeType: numericValue4Value.value.type,
            Status: numericValue4Value.value.Status,
            deviceType: numericValue4Value.value.deviceType,
            IsEnable: numericValue4Value.value.IsEnable,
            extra: numericValue4Value.value
          };
          this.dataSource.push(entityRecord);
          this.getChildren(numericValue4Value.children);
        } else {
          if (numericValue4Value.children) {
            for (var flagValue = false, numericValueQuinary = 0; numericValueQuinary < numericValue4Value.children.length; numericValueQuinary++) if (numericValue4Value.children[numericValueQuinary].key == entryValue) {
              flagValue = true;
              var numericValue5Value = numericValue4Value.children[numericValueQuinary],
                entityRecordSecondary = {
                  key: numericValue5Value.key,
                  no: numericValue5Value.value.ID,
                  nodeName: numericValue5Value.text,
                  nodeType: numericValue5Value.value.type,
                  Status: numericValue5Value.value.Status,
                  deviceType: numericValue4Value.value.deviceType,
                  IsEnable: numericValue4Value.value.IsEnable,
                  extra: numericValue5Value.value
                };
              this.dataSource.push(entityRecordSecondary);
              this.getChildren(numericValue4Value.children[numericValueQuinary].children);
              break;
            }
            flagValue || this.getTreeChildren(entryValue, numericValue4Value.children);
          }
        }
      }
    },
    getChildren: function (lengthValueQuinary) {
      if (lengthValueQuinary && lengthValueQuinary.length > 0) for (var numericValueSenary = 0; numericValueSenary < lengthValueQuinary.length; numericValueSenary++) {
        var numericValue6Value = lengthValueQuinary[numericValueSenary],
          entityRecordTertiary = {
            key: numericValue6Value.key,
            no: numericValue6Value.value.ID,
            nodeName: numericValue6Value.text,
            Status: numericValue6Value.value.Status,
            nodeType: numericValue6Value.value.type,
            deviceType: numericValue6Value.value.deviceType,
            IsEnable: numericValue6Value.value.IsEnable,
            extra: numericValue6Value.value
          };
        this.dataSource.push(entityRecordTertiary);
        numericValue6Value.children && numericValue6Value.children.length > 0 && this.getChildren(numericValue6Value.children);
      }
    },
    onSelect: function (dataValue, nodeValue) {
      nodeValue.node.value.type == 0 && (this.editIsDevice = false, this.selectKey = dataValue[0], this.dataSource = [], this.getTreeChildren(this.selectKey, this.treeData));
      var entityRecordQuaternary = {
        key: dataValue[0],
        info: nodeValue.node,
        tableList: this.dataSource
      };
      this.$emit("onSelect", entityRecordQuaternary);
    },
    onExpand: function (optionValue) {
      this.expandedKeys = optionValue;
      this.autoExpandParent = false;
    },
    getParentKey: function (inputValue, lengthValueSenary) {
      for (var localValue, numericValueSeptenary = 0; numericValueSeptenary < lengthValueSenary.length; numericValueSeptenary++) {
        var numericValue7Value = lengthValueSenary[numericValueSeptenary];
        numericValue7Value.children && (numericValue7Value.children.some(function (entryItem) {
          return entryItem.key === inputValue;
        }) ? localValue = numericValue7Value.key : this.getParentKey(inputValue, numericValue7Value.children) && (localValue = this.getParentKey(inputValue, numericValue7Value.children)));
      }
      return localValue;
    },
    onTreeChange: function (event) {
      var componentInstanceSecondary = this,
        fieldValue = event.target.value,
        derivedList = componentInstanceSecondary.dataList.map(function (entryItemSecondary) {
          return entryItemSecondary.title.indexOf(fieldValue) > -1 ? componentInstanceSecondary.getParentKey(entryItemSecondary.key, componentInstanceSecondary.treeData) : null;
        }).filter(function (entryItemTertiary, itemIndex, itemIndexSecondary) {
          return entryItemTertiary && itemIndexSecondary.indexOf(entryItemTertiary) === itemIndex;
        });
      Object.assign(componentInstanceSecondary, {
        expandedKeys: derivedList,
        searchValue: fieldValue,
        autoExpandParent: true
      });
    },
    onChange: function (eventInfo) {
      var fieldValueSecondary = eventInfo.target.value,
        componentInstanceTertiary = this,
        derivedListSecondary = this.dataList.map(function (entryItemQuaternary) {
          return entryItemQuaternary.title.indexOf(fieldValueSecondary) > -1 ? componentInstanceTertiary.getParentKey(entryItemQuaternary.key, componentInstanceTertiary.treeData) : null;
        }).filter(function (entryItemQuinary, itemIndexTertiary, itemIndexQuaternary) {
          return entryItemQuinary && itemIndexQuaternary.indexOf(entryItemQuinary) === itemIndexTertiary;
        });
      this.searchValue = fieldValueSecondary;
      this.autoExpandParent = true;
      this.expandedKeys = derivedListSecondary;
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-a708ab88.css */
.tree-node-selected {
  background: #13c2c2;
  color: #fff;
}
.tree-title {
  font-size: 14px;
  display: inline-block;
  text-decoration: none;
  vertical-align: middle;
  white-space: nowrap;
  padding: 0 2px;
  margin: 4px 0;
  height: 26px;
  line-height: 26px;
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Arial, sans-serif;
}
.textbox {
  border: 1px solid #d9d9d9;
}
.TreeBox::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}
.TreeBox::-webkit-scrollbar-thumb {
  border-radius: 10px;
  background-color: skyblue;
  background-image: -webkit-linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.2) 25%,
    transparent 0,
    transparent 50%,
    rgba(255, 255, 255, 0.2) 0,
    rgba(255, 255, 255, 0.2) 75%,
    transparent 0,
    transparent
  );
}
.f-row {
  display: block;
}
.TreeBox::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2);
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2);
  background: #ededed;
  border-radius: 10px;
}
#allmap {
  height: 450px;
  width: 100%;
  margin: 10px 0;
}
.ant-table-selection-column {
  min-width: 33px;
  max-width: 33px;
  width: 3%;
}
.ant-table-selection-column .ant-checkbox-wrapper {
  padding-left: 8px;
}
#components-layout-demo-side .logo {
  height: 32px;
  background: rgba(255, 255, 255, 0.2);
  margin: 16px;
}
.ant-card-body {
  padding: 10px;
}
.search {
  margin-bottom: 54px;
}
.fold {
  width: calc(100% - 216px);
  display: inline-block;
}
.operator {
  margin-bottom: 18px;
}
.spin-content {
  border: 1px solid #91d5ff;
  background-color: #e6f7ff;
  padding: 30px;
}
@media screen and(max-width: 900px) {
  .fold {
    width: 100%;
  }
}
.ant-form-item,
.ant-row .ant-form-item {
  margin-bottom: 5px;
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
</style>
