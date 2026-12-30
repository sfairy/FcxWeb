// Recovered external module 32dc (mapped from original bundle evidence).
// Extracted shared module 32dc
import * as module_94 from "@/constants/modules/600d";
import * as module_96 from "@/utils/modules/2877";
var record95 = {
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
      generateList: function (param105) {
        for (var local106 = 0; local106 < param105.length; local106++) {
          var local107 = param105[local106],
            local108 = local107.key;
          this.dataList.push({
            key: local108,
            title: local108
          });
          local107.children && this.generateList(local107.children);
        }
      },
      getMonitorTree: function () {
        var vm113 = this;
        module_94.j().then(function (param115) {
          param115.data.code == 0 && (param115.data.list.length, vm113.treeData = param115.data.list, null != vm113.selectKey && (vm113.dataSource = [], vm113.getTreeChildren(vm113.selectKey, vm113.treeData), vm113.$emit("updateTree", vm113.dataSource)), vm113.treeData.length == 0 && (vm113.selectKey = null, vm113.selectNode = null), vm113.generateList(vm113.treeData));
        });
      },
      checkHavedDevice: function (param117, param118) {
        for (var local119 = 0; local119 < param118.length; local119++) {
          var local120 = param118[local119];
          local120.key == param117 ? local120.children && local120.children.length > 0 && (this.findResult = true) : local120.children && this.checkHavedDevice(param117, local120.children);
        }
        return this.findResult;
      },
      checkZoneHavedDevice: function (param125) {
        return this.findResult = false, this.checkHavedDevice(param125, this.treeData);
      },
      checkIsEmpty: function () {
        return !this.treeData.length;
      },
      checkChildrenHavedDevice: function (param127) {
        if (param127 && param127.length > 0) for (var local128 = 0; local128 < param127.length; local128++) {
          var local129 = param127[local128];
          if (local129.value.type == 1) return true;
          local129.children && local129.children.length > 0 && this.getChildren(local129.children);
        }
      },
      getTreeChildren: function (param133, param134) {
        for (var local135 = 0; local135 < param134.length; local135++) {
          var local136 = param134[local135];
          if (local136.key == param133) {
            var record137 = {
              key: local136.key,
              no: local136.value.ID,
              nodeName: local136.text,
              nodeType: local136.value.type,
              Status: local136.value.Status,
              deviceType: local136.value.deviceType,
              IsEnable: local136.value.IsEnable,
              extra: local136.value
            };
            this.dataSource.push(record137);
            this.getChildren(local136.children);
          } else {
            if (local136.children) {
              for (var local138 = false, local139 = 0; local139 < local136.children.length; local139++) if (local136.children[local139].key == param133) {
                local138 = true;
                var local140 = local136.children[local139],
                  record141 = {
                    key: local140.key,
                    no: local140.value.ID,
                    nodeName: local140.text,
                    nodeType: local140.value.type,
                    Status: local140.value.Status,
                    deviceType: local136.value.deviceType,
                    IsEnable: local136.value.IsEnable,
                    extra: local140.value
                  };
                this.dataSource.push(record141);
                this.getChildren(local136.children[local139].children);
                break;
              }
              local138 || this.getTreeChildren(param133, local136.children);
            }
          }
        }
      },
      getChildren: function (param151) {
        if (param151 && param151.length > 0) for (var local152 = 0; local152 < param151.length; local152++) {
          var local153 = param151[local152],
            record154 = {
              key: local153.key,
              no: local153.value.ID,
              nodeName: local153.text,
              Status: local153.value.Status,
              nodeType: local153.value.type,
              deviceType: local153.value.deviceType,
              IsEnable: local153.value.IsEnable,
              extra: local153.value
            };
          this.dataSource.push(record154);
          local153.children && local153.children.length > 0 && this.getChildren(local153.children);
        }
      },
      onSelect: function (param159, param160) {
        param160.node.value.type == 0 && (this.editIsDevice = false, this.selectKey = param159[0], this.dataSource = [], this.getTreeChildren(this.selectKey, this.treeData));
        var record161 = {
          key: param159[0],
          info: param160.node,
          tableList: this.dataSource
        };
        this.$emit("onSelect", record161);
      },
      onExpand: function (param165) {
        this.expandedKeys = param165;
        this.autoExpandParent = false;
      },
      getParentKey: function (param167, param168) {
        for (var local169, local170 = 0; local170 < param168.length; local170++) {
          var local171 = param168[local170];
          local171.children && (local171.children.some(function (param177) {
            return param177.key === param167;
          }) ? local169 = local171.key : this.getParentKey(param167, local171.children) && (local169 = this.getParentKey(param167, local171.children)));
        }
        return local169;
      },
      onTreeChange: function (param179) {
        var vm180 = this,
          local181 = param179.target.value,
          local182 = vm180.dataList.map(function (param187) {
            return param187.title.indexOf(local181) > -1 ? vm180.getParentKey(param187.key, vm180.treeData) : null;
          }).filter(function (param189, param190, param191) {
            return param189 && param191.indexOf(param189) === param190;
          });
        Object.assign(vm180, {
          expandedKeys: local182,
          searchValue: local181,
          autoExpandParent: true
        });
      },
      onChange: function (param195) {
        var local196 = param195.target.value,
          vm197 = this,
          local198 = this.dataList.map(function (param203) {
            return param203.title.indexOf(local196) > -1 ? vm197.getParentKey(param203.key, vm197.treeData) : null;
          }).filter(function (param205, param206, param207) {
            return param205 && param207.indexOf(param205) === param206;
          });
        this.searchValue = local196;
        this.autoExpandParent = true;
        this.expandedKeys = local198;
      }
    }
  },
  local97 = module_96.a(record95, function () {
    var vm211 = this,
      local212 = vm211._self._c;
    return local212("div", {
      staticClass: "TreeBox",
      staticStyle: {
        padding: "5px",
        height: "85vh",
        "overflow-y": "auto"
      }
    }, [local212("a-input-search", {
      staticStyle: {
        "margin-bottom": "8px"
      },
      attrs: {
        placeholder: "Search"
      },
      on: {
        change: vm211.onTreeChange
      }
    }), local212("a-directory-tree", {
      attrs: {
        "tree-data": vm211.treeData,
        "expanded-keys": vm211.expandedKeys,
        "auto-expand-parent": vm211.autoExpandParent,
        "replace-fields": {
          value: "key",
          title: "text"
        }
      },
      on: {
        expand: vm211.onExpand,
        select: vm211.onSelect
      },
      scopedSlots: vm211._u([{
        key: "title",
        fn: function (param215) {
          var local216 = param215.title;
          return [vm211._v(" " + vm211._s(local216) + " "), local216.indexOf(vm211.searchValue) > -1 ? local212("span", [vm211._v(" " + vm211._s(local216.substr(0, local216.indexOf(vm211.searchValue))) + " "), local212("span", {
            staticStyle: {
              color: "#f50"
            }
          }, [vm211._v(vm211._s(vm211.searchValue))]), vm211._v(" " + vm211._s(local216.substr(local216.indexOf(vm211.searchValue) + vm211.searchValue.length)) + " ")]) : local212("span", [vm211._v(vm211._s(local216))])];
        }
      }])
    })], 1);
  }, [], false, null, "6f2f6286", null);
export default local97.exports;
