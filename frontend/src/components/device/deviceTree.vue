<template>
<div class="TreeBox" style="padding: 5px; height: 85vh; overflow-y: auto">
  <a-input-search placeholder="Search" style="margin-bottom: 8px" @change="onTreeChange">
  </a-input-search>
  <a-directory-tree :tree-data="treeData" :expanded-keys="expandedKeys" :auto-expand-parent="autoExpandParent" :replace-fields="{value:'key',title:'text'}" @expand="onExpand" @select="onSelect">
    <template #title="slotScope">
      {{ " "+slotScope+" " }}
      <template v-if="slotScope.indexOf(searchValue)>-1">
        <span>
          {{ " "+slotScope.substr(0,slotScope.indexOf(searchValue))+" " }}
          <span style="color: #f50">
            {{ searchValue }}</span>
            {{ " "+slotScope.substr(slotScope.indexOf(searchValue)+searchValue.length)+" " }}
          </span>
        </template>
        <template v-else>
          <span>
            {{ slotScope }}</span>
          </template>
        </template>
      </a-directory-tree>
    </div>
</template>

<script>import * as monitorApi from "@/api/services/monitorApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
    checkHavedDevice: function (itemValue, lengthValue2) {
      for (var numericValue2 = 0; numericValue2 < lengthValue2.length; numericValue2++) {
        var numericValue2Value = lengthValue2[numericValue2];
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
    checkChildrenHavedDevice: function (lengthValue3) {
      if (lengthValue3 && lengthValue3.length > 0) for (var numericValue3 = 0; numericValue3 < lengthValue3.length; numericValue3++) {
        var numericValue3Value = lengthValue3[numericValue3];
        if (numericValue3Value.value.type == 1) return true;
        numericValue3Value.children && numericValue3Value.children.length > 0 && this.getChildren(numericValue3Value.children);
      }
    },
    getTreeChildren: function (entryValue, lengthValue4) {
      for (var numericValue4 = 0; numericValue4 < lengthValue4.length; numericValue4++) {
        var numericValue4Value = lengthValue4[numericValue4];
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
            for (var flagValue = false, numericValue5 = 0; numericValue5 < numericValue4Value.children.length; numericValue5++) if (numericValue4Value.children[numericValue5].key == entryValue) {
              flagValue = true;
              var numericValue5Value = numericValue4Value.children[numericValue5],
                entityRecord2 = {
                  key: numericValue5Value.key,
                  no: numericValue5Value.value.ID,
                  nodeName: numericValue5Value.text,
                  nodeType: numericValue5Value.value.type,
                  Status: numericValue5Value.value.Status,
                  deviceType: numericValue4Value.value.deviceType,
                  IsEnable: numericValue4Value.value.IsEnable,
                  extra: numericValue5Value.value
                };
              this.dataSource.push(entityRecord2);
              this.getChildren(numericValue4Value.children[numericValue5].children);
              break;
            }
            flagValue || this.getTreeChildren(entryValue, numericValue4Value.children);
          }
        }
      }
    },
    getChildren: function (lengthValue5) {
      if (lengthValue5 && lengthValue5.length > 0) for (var numericValue6 = 0; numericValue6 < lengthValue5.length; numericValue6++) {
        var numericValue6Value = lengthValue5[numericValue6],
          entityRecord3 = {
            key: numericValue6Value.key,
            no: numericValue6Value.value.ID,
            nodeName: numericValue6Value.text,
            Status: numericValue6Value.value.Status,
            nodeType: numericValue6Value.value.type,
            deviceType: numericValue6Value.value.deviceType,
            IsEnable: numericValue6Value.value.IsEnable,
            extra: numericValue6Value.value
          };
        this.dataSource.push(entityRecord3);
        numericValue6Value.children && numericValue6Value.children.length > 0 && this.getChildren(numericValue6Value.children);
      }
    },
    onSelect: function (dataValue, nodeValue) {
      nodeValue.node.value.type == 0 && (this.editIsDevice = false, this.selectKey = dataValue[0], this.dataSource = [], this.getTreeChildren(this.selectKey, this.treeData));
      var entityRecord4 = {
        key: dataValue[0],
        info: nodeValue.node,
        tableList: this.dataSource
      };
      this.$emit("onSelect", entityRecord4);
    },
    onExpand: function (optionValue) {
      this.expandedKeys = optionValue;
      this.autoExpandParent = false;
    },
    getParentKey: function (inputValue, lengthValue6) {
      for (var localValue, numericValue7 = 0; numericValue7 < lengthValue6.length; numericValue7++) {
        var numericValue7Value = lengthValue6[numericValue7];
        numericValue7Value.children && (numericValue7Value.children.some(function (item) {
          return item.key === inputValue;
        }) ? localValue = numericValue7Value.key : this.getParentKey(inputValue, numericValue7Value.children) && (localValue = this.getParentKey(inputValue, numericValue7Value.children)));
      }
      return localValue;
    },
    onTreeChange: function (event) {
      var componentInstance2 = this,
        fieldValue = event.target.value,
        derivedList = componentInstance2.dataList.map(function (item2) {
          return item2.title.indexOf(fieldValue) > -1 ? componentInstance2.getParentKey(item2.key, componentInstance2.treeData) : null;
        }).filter(function (item3, itemIndex, itemIndex2) {
          return item3 && itemIndex2.indexOf(item3) === itemIndex;
        });
      Object.assign(componentInstance2, {
        expandedKeys: derivedList,
        searchValue: fieldValue,
        autoExpandParent: true
      });
    },
    onChange: function (eventInfo) {
      var fieldValue2 = eventInfo.target.value,
        componentInstance3 = this,
        derivedList2 = this.dataList.map(function (item4) {
          return item4.title.indexOf(fieldValue2) > -1 ? componentInstance3.getParentKey(item4.key, componentInstance3.treeData) : null;
        }).filter(function (item5, itemIndex3, itemIndex4) {
          return item5 && itemIndex4.indexOf(item5) === itemIndex3;
        });
      this.searchValue = fieldValue2;
      this.autoExpandParent = true;
      this.expandedKeys = derivedList2;
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-a708ab88.css"></style>
