// Recovered external module dc3d (mapped from original bundle evidence).
import { interopDefault as __interopDefault } from "@/utils/runtime";
// Extracted shared module dc3d
import * as module_346 from "@/api/services/2a48";
import * as module_347 from "@/constants/modules/1d40";
import * as module_348 from "@/constants/modules/c1df";
import * as module_350 from "@/api/services/a8d0";
import * as module_351 from "@/constants/routes";
import * as module_352 from "@/utils/modules/3354";
import * as module_354 from "@/utils/modules/2877";
import * as __req_89fe from "@/constants/modules/89fe";
const local349 = __interopDefault(module_348.a !== undefined ? module_348.a : module_348.default !== undefined ? module_348.default : module_348);
var record353 = {
    name: "SystemVideoModel",
    i18n: __req_89fe,
    data: function () {
      return {
        videoServer: location.host,
        isMobile: false,
        AddForm: this.$form.createForm(this),
        radioValue: 1,
        GBVideoList: [],
        GB28181Server: "/gb28181",
        gbKeyword: "",
        gbPage: 1,
        gbPageSize: 15,
        gbTotal: 0,
        gbPaged: false,
        visible: false,
        addVisible: false,
        messageShowLoad: false,
        VideoServer: location.host,
        uploadUrl: module_351.SYSTEMIMAGEUPLOAD,
        uploading: false,
        uploadPercent: 0,
        uploadStatus: "active",
        uploadFileName: "",
        uploadProgressTimer: null,
        videoList: [],
        GBColumns: [{
          width: "6%",
          slotName: "configComponent.video.TableVideoIndex",
          scopedSlots: {
            customRender: "gbIndex",
            title: "configComponent.video.TableVideoIndex"
          },
          dataIndex: "TableVideoIndex"
        }, {
          width: "20%",
          slotName: "configComponent.video.TableVideoName",
          scopedSlots: {
            customRender: "gbName",
            title: "configComponent.video.TableVideoName"
          },
          dataIndex: "Name"
        }, {
          width: "20%",
          slotName: "configComponent.video.GBCode",
          scopedSlots: {
            customRender: "gbCode",
            title: "configComponent.video.GBCode"
          },
          dataIndex: "DeviceID"
        }, {
          width: "18%",
          slotName: "SystemParams.GB28181Server.GBVideoParentDevice",
          scopedSlots: {
            customRender: "gbDevice",
            title: "SystemParams.GB28181Server.GBVideoParentDevice"
          },
          dataIndex: "ParentID"
        }, {
          width: "12%",
          slotName: "configComponent.video.TableVideoStatus",
          scopedSlots: {
            customRender: "gbStatus",
            title: "configComponent.video.TableVideoStatus"
          },
          dataIndex: "Online"
        }, {
          slotName: "configComponent.video.TableVideoOpt",
          width: "10%",
          scopedSlots: {
            customRender: "Opt",
            title: "configComponent.video.TableVideoOpt"
          }
        }],
        columns: [{
          width: "10%",
          slotName: "configComponent.video.TableVideoName",
          scopedSlots: {
            customRender: "Name",
            title: "configComponent.video.TableVideoName"
          },
          dataIndex: "Name"
        }, {
          slotName: "configComponent.video.TableVideoIP",
          width: "10%",
          scopedSlots: {
            customRender: "IP",
            title: "configComponent.video.TableVideoIP"
          },
          dataIndex: "ip"
        }, {
          slotName: "configComponent.video.TableVideoStatus",
          width: "5%",
          scopedSlots: {
            customRender: "Status",
            title: "configComponent.video.TableVideoStatus"
          },
          dataIndex: "status"
        }, {
          slotName: "configComponent.video.TableVideoOpt",
          width: "10%",
          scopedSlots: {
            customRender: "Opt",
            title: "configComponent.video.TableVideoOpt"
          }
        }],
        columnsPhone: [{
          width: "15%",
          slotName: "configComponent.video.TableVideoName",
          scopedSlots: {
            customRender: "Name",
            title: "configComponent.video.TableVideoName"
          },
          dataIndex: "Name"
        }, {
          slotName: "configComponent.video.TableVideoOpt",
          width: "10%",
          scopedSlots: {
            customRender: "Opt",
            title: "configComponent.video.TableVideoOpt"
          }
        }],
        GBColumnsPhone: [{
          width: "10%",
          slotName: "configComponent.video.TableVideoName",
          scopedSlots: {
            customRender: "Name",
            title: "configComponent.video.TableVideoName"
          },
          dataIndex: "Name"
        }, {
          slotName: "configComponent.video.TableVideoOpt",
          width: "5%",
          scopedSlots: {
            customRender: "Opt",
            title: "configComponent.video.TableVideoOpt"
          }
        }],
        pagination: {
          pageSize: 15,
          showSizeChanger: true
        },
        LocalVideoList: [],
        paginationPhone: {
          pageSize: 5,
          showSizeChanger: true
        }
      };
    },
    props: {
      networkVideo: {
        type: Object,
        required: true
      }
    },
    mounted: function () {
      this.getSystemVideoList();
    },
    computed: {
      gbPagination: function () {
        var vm369 = this;
        return this.isMobile ? this.paginationPhone : Object.assign({}, this.pagination, {
          current: this.gbPage,
          pageSize: this.gbPageSize,
          total: this.gbTotal,
          showTotal: function (param371) {
            return "".concat(vm369.$t("SystemParams.GB28181Server.TotalChannels"), ": ").concat(param371);
          }
        });
      }
    },
    methods: {
      formatDateTime: function (param373) {
        var instance374 = new Date(param373),
          local375 = instance374.getFullYear(),
          local376 = instance374.getMonth() + 1;
        local376 = local376 < 10 ? "0" + local376 : local376;
        var local377 = instance374.getDate();
        local377 = local377 < 10 ? "0" + local377 : local377;
        var local378 = instance374.getHours();
        local378 = local378 < 10 ? "0" + local378 : local378;
        var local379 = instance374.getMinutes();
        local379 = local379 < 10 ? "0" + local379 : local379;
        var local380 = instance374.getSeconds();
        return local375 + "-" + local376 + "-" + local377 + " " + local378 + ":" + local379 + ":" + (local380 = local380 < 10 ? "0" + local380 : local380);
      },
      onChangeGroup: function (param389) {
        param389.target.value == 1 ? this.getSystemVideoList() : param389.target.value == 3 ? (this.gbPage = 1, this.getGB28281VideoList()) : param389.target.value == 4 && this.getSystemLocalVideoList();
      },
      AddVideoAction: function () {
        var vm391 = this,
          vm392 = this;
        this.AddForm.validateFields(function (param395) {
          if (!param395) {
            var record396 = {
              name: vm391.AddForm.getFieldValue("name"),
              ip: vm391.AddForm.getFieldValue("ip"),
              port: parseInt(vm391.AddForm.getFieldValue("port")),
              user: vm391.AddForm.getFieldValue("user"),
              password: vm391.AddForm.getFieldValue("password"),
              url: vm391.AddForm.getFieldValue("RtspUrl")
            };
            module_346.o(record396).then(function (param399) {
              param399.data.code == 0 ? (vm392.getSystemVideoList(), vm392.addVisible = false) : vm392.$message.success(vm392.$t("alarm.trigger.AddFailed"));
            });
          }
        });
      },
      getSystemVideoList: function () {
        var vm401 = this;
        vm401.videoList = [];
        vm401.messageShowLoad = true;
        module_346.s().then(function (param403) {
          if (null != param403.data.list) {
            for (var record404 = {}, local405 = 0; local405 < param403.data.list.length; local405++) {
              record404.key = param403.data.list[local405].Uuid;
              record404.ip = param403.data.list[local405].Ip;
              record404.Name = param403.data.list[local405].Name;
              record404.port = param403.data.list[local405].Port;
              record404.password = param403.data.list[local405].Password;
              record404.user = param403.data.list[local405].User;
              record404.status = param403.data.list[local405].Status;
              record404.uuid = param403.data.list[local405].Uuid;
              vm401.videoList.push(record404);
              record404 = {};
            }
          }
          vm401.messageShowLoad = false;
        });
      },
      onGBSearch: function () {
        this.gbPage = 1;
        this.getGB28281VideoList();
      },
      onGBTableChange: function (param409) {
        this.gbPage = param409 && param409.current ? param409.current : 1;
        this.gbPageSize = param409 && param409.pageSize ? param409.pageSize : this.gbPageSize;
        this.getGB28281VideoList();
      },
      getGB28281VideoList: function () {
        var vm411 = this;
        vm411.messageShowLoad = true;
        vm411.GBVideoList = [];
        var local412 = String(vm411.gbKeyword || "").trim(),
          local413 = (vm411.gbPage - 1) * vm411.gbPageSize;
        module_347.s({
          channelKeyword: local412,
          channelOffset: local413,
          channelLimit: vm411.gbPageSize
        }).then(function (param417) {
          var local418 = param417 && void 0 !== param417.data ? param417.data : param417,
            local419 = local418 && local418.result;
          if (local418 && local418.code === 0 && local419 && Array.isArray(local419.channels)) {
            vm411.GB28181Server = "/gb28181";
            var record420 = {},
              record421 = {};
            (local419.devices || []).forEach(function (param431) {
              record420[param431.deviceId] = !!param431.online;
              record421[param431.deviceId] = param431.name || param431.deviceId;
            });
            var local422 = local419.channels;
            vm411.gbTotal = local419.channelPaged ? local419.totalChannels || 0 : local422.length;
            vm411.gbPaged = !!local419.channelPaged;
            var list423 = [];
            return local422.forEach(function (param433, param434) {
              var local435 = param433.parentId || param433.deviceId;
              list423.push({
                TableVideoIndex: local413 + param434 + 1,
                Name: param433.name || param433.deviceId,
                DeviceID: param433.deviceId,
                ParentID: local435,
                DeviceName: record421[local435] || local435,
                Model: param433.codec || "",
                Status: param433.status,
                Online: void 0 === record420[local435] || record420[local435],
                LiveSubSP: local435 + "/" + param433.deviceId
              });
            }), vm411.GBVideoList = list423, void (vm411.messageShowLoad = false);
          }
          vm411.getGB28281LegacyVideoList();
        }).catch(function () {
          vm411.getGB28281LegacyVideoList();
        });
      },
      getGB28281LegacyVideoList: function () {
        var vm439 = this;
        module_346.a().then(function (param441) {
          var local442 = param441 && void 0 !== param441.data ? param441.data : param441;
          vm439.GB28181Server = local442 && local442.GB28181Server || "/gb28181";
          var list443 = [];
          try {
            list443 = "string" == typeof local442.data ? JSON.parse(local442.data) : local442.data || [];
          } catch (local467) {
            list443 = [];
          }
          for (var list444 = [], local445 = 0, local446 = 0; local446 < list443.length; local446++) for (var local447 = list443[local446], local448 = local447.Channels || [], local449 = 0; local449 < local448.length; local449++) {
            local445++;
            var local450 = local448[local449];
            list444.push({
              TableVideoIndex: local445,
              Name: "" === local450.Name || null == local450.Name ? local447.Name || local447.ID : local450.Name,
              Manufacturer: local447.Manufacturer || "",
              Model: local450.Model || "",
              RegisterTime: local447.RegisterTime ? local349()(local447.RegisterTime).format("YYYY-MM-DD HH:mm:ss") : "",
              UpdateTime: local447.UpdateTime ? local349()(local447.UpdateTime).format("YYYY-MM-DD HH:mm:ss") : "",
              Status: local450.Status,
              Online: false !== local447.Online && "OFF" !== String(local450.Status).toUpperCase(),
              DeviceID: local450.DeviceID,
              ParentID: local447.ID,
              DeviceName: local447.Name || local447.ID,
              LiveSubSP: local447.ID + "/" + local450.DeviceID
            });
          }
          var local451 = String(vm439.gbKeyword || "").trim().toLowerCase(),
            local452 = local451 ? list444.filter(function (param469) {
              return -1 !== String(param469.Name).toLowerCase().indexOf(local451) || -1 !== String(param469.DeviceID).toLowerCase().indexOf(local451) || -1 !== String(param469.ParentID).toLowerCase().indexOf(local451);
            }) : list444;
          vm439.gbTotal = local452.length;
          vm439.gbPaged = false;
          var local453 = (vm439.gbPage - 1) * vm439.gbPageSize;
          vm439.GBVideoList = local452.slice(local453, local453 + vm439.gbPageSize);
          vm439.messageShowLoad = false;
        }).catch(function () {
          vm439.GBVideoList = [];
          vm439.gbTotal = 0;
          vm439.messageShowLoad = false;
        });
      },
      getSystemLocalVideoList: function () {
        var vm471 = this;
        vm471.LocalVideoList = [];
        module_350.b().then(function (param473) {
          if (null != param473.data.list) {
            vm471.imageList = [];
            vm471.model3DList = [];
            for (var local474 = 0; local474 < param473.data.list.length; local474++) {
              var record475 = {};
              record475.imgurl = param473.data.list[local474].path;
              record475.name = param473.data.list[local474].name;
              record475.startAt = vm471.formatDateTime(param473.data.list[local474].UpdatedAt);
              param473.data.list[local474].type == 4 && vm471.LocalVideoList.push(record475);
              record475 = {};
            }
          }
        });
      },
      showModal: function () {
        this.visible = true;
        this.radioValue === 3 && this.getGB28281VideoList();
      },
      selectVideo: function (param479, param480, param481) {
        var local482 = "";
        local482 = param479 == 1 ? module_352.c(this.videoServer || location.host, param480) : param479 == 3 ? module_352.a(this.GB28181Server, param480) : param480;
        this.$emit("onSelectVideo", {
          type: param479,
          key: param480,
          url: local482,
          name: param481,
          uuid: param479 == 1 ? param480 : ""
        });
        this.visible = false;
      },
      delVideo: function (param487) {
        var vm488 = this,
          record489 = {
            uuid: param487
          };
        module_346.q(record489).then(function (param493) {
          param493.data.code == 0 ? (vm488.getSystemVideoList(), vm488.$message.success(vm488.$t("component.systemImageModel.delImageSuccess"))) : vm488.$message.error(vm488.$t("component.systemImageModel.delImageFailed"));
        });
      },
      handleCancel: function () {
        this.visible = false;
      },
      resetUploadProgress: function () {
        var vm495 = this;
        this.uploadProgressTimer && clearTimeout(this.uploadProgressTimer);
        this.uploadProgressTimer = setTimeout(function () {
          vm495.uploading = false;
          vm495.uploadPercent = 0;
          vm495.uploadStatus = "active";
          vm495.uploadFileName = "";
          vm495.uploadProgressTimer = null;
        }, 800);
      },
      updateUploadProgress: function (param497) {
        this.uploadProgressTimer && (clearTimeout(this.uploadProgressTimer), this.uploadProgressTimer = null);
        this.uploadFileName = param497 && param497.name ? param497.name : "";
        this.uploadPercent = Math.min(99, Math.floor(param497 && param497.percent || 0));
        this.uploadStatus = "active";
      },
      hasUploadingFile: function (param499) {
        return !(!param499.fileList || !param499.fileList.some(function (param501) {
          return "uploading" === param501.status;
        }));
      },
      afterUpload: function (param503) {
        if ("uploading" === param503.file.status) return this.uploading = true, void this.updateUploadProgress(param503.file);
        var local504 = this.hasUploadingFile(param503);
        (this.uploading = local504, "done" === param503.file.status) ? (this.uploadPercent = 100, param503.file.response.Code == 2002 ? (this.uploadStatus = "success", this.getSystemLocalVideoList(), this.$message.success(this.$t("component.systemImageModel.uploadSuccess"))) : (this.uploadStatus = "exception", this.$message.error(this.$t("component.systemImageModel.uploadFailed"))), local504 ? this.uploadStatus = "active" : this.resetUploadProgress()) : "error" === param503.file.status && (this.uploadStatus = "exception", this.$message.error(this.$t("component.systemImageModel.uploadFailed")), local504 ? this.uploadStatus = "active" : this.resetUploadProgress());
      }
    },
    created: function () {
      var vm507 = this;
      this.$EventBus.$on("cell-vuex", function (param509) {
        vm507.videoServer = param509.PStore.state.setting.videoServer;
        vm507.isMobile = param509.PStore.state.setting.isMobile;
      });
    }
  },
  local355 = module_354.a(record353, function () {
    var vm511 = this,
      local512 = vm511._self._c;
    return local512("div", [local512("a-modal", {
      directives: [{
        name: "drag-modal",
        rawName: "v-drag-modal"
      }],
      attrs: {
        footer: null,
        width: vm511.isMobile ? "300px" : "1000px",
        title: vm511.$t("configComponent.video.ModelTitle"),
        "on-ok": "handleOk"
      },
      model: {
        value: vm511.visible,
        callback: function (param515) {
          vm511.visible = param515;
        },
        expression: "visible"
      }
    }, [local512("div", {
      staticStyle: {
        padding: "10px"
      }
    }, [vm511.isMobile ? vm511._e() : local512("div", [local512("a-radio-group", {
      on: {
        change: vm511.onChangeGroup
      },
      model: {
        value: vm511.radioValue,
        callback: function (param517) {
          vm511.radioValue = param517;
        },
        expression: "radioValue"
      }
    }, [local512("a-radio", {
      attrs: {
        value: 1
      }
    }, [vm511._v(" " + vm511._s(vm511.$t("configComponent.video.CamVideo")) + " ")]), local512("a-radio", {
      attrs: {
        value: 3
      }
    }, [vm511._v(" " + vm511._s(vm511.$t("configComponent.video.NetworkGB28281Video")) + " ")]), local512("a-radio", {
      attrs: {
        value: 2
      }
    }, [vm511._v(" " + vm511._s(vm511.$t("configComponent.video.NetworkVideo")) + " ")]), local512("a-radio", {
      attrs: {
        value: 4
      }
    }, [vm511._v(" " + vm511._s(vm511.$t("configComponent.video.LocalVideo")) + " ")])], 1), local512("a-divider", {
      attrs: {
        dashed: ""
      }
    })], 1), vm511.radioValue == 1 ? local512("div", [vm511.isMobile ? vm511._e() : local512("a-button", {
      attrs: {
        disabled: vm511.messageShowLoad,
        type: "default"
      },
      on: {
        click: function (param519) {
          return vm511.getSystemVideoList();
        }
      }
    }, [vm511._v(" " + vm511._s(vm511.$t("configComponent.video.VideoRefresh")) + " ")]), local512("div", [local512("a-table", {
      attrs: {
        rowKey: "Name",
        pagination: vm511.isMobile ? vm511.paginationPhone : vm511.pagination,
        columns: vm511.isMobile ? vm511.columnsPhone : vm511.columns,
        "data-source": vm511.videoList
      },
      scopedSlots: vm511._u([{
        key: "Status",
        fn: function (param521) {
          return local512("span", {}, [param521 == 1 ? local512("div", {
            staticStyle: {
              color: "#74f808"
            }
          }, [vm511._v(" " + vm511._s(vm511.$t("configComponent.video.VideoOnline")) + " ")]) : param521 == 0 ? local512("div", {
            staticStyle: {
              color: "#ea1111"
            }
          }, [vm511._v(" " + vm511._s(vm511.$t("configComponent.video.VideoOffline")) + " ")]) : vm511._e()]);
        }
      }, {
        key: "Opt",
        fn: function (param523, param524) {
          return local512("div", {}, [local512("a", {
            staticStyle: {
              cursor: "pointer",
              color: "#13C2C2"
            },
            attrs: {
              type: "link"
            },
            on: {
              click: function (param527) {
                return vm511.selectVideo(1, param524.key, param524.Name);
              }
            }
          }, [local512("a-icon", {
            attrs: {
              type: "check"
            }
          }), local512("span", {
            staticStyle: {
              "margin-left": "2px"
            }
          }, [vm511._v(vm511._s(vm511.$t("configComponent.video.SelectVideo")))])], 1)]);
        }
      }], null, false, 3789411201)
    }, [vm511._l(vm511.columns, function (param529, param530) {
      return local512("template", {
        slot: param529.slotName
      }, [local512("span", {
        key: param530
      }, [vm511._v(vm511._s(vm511.$t(param529.slotName)))])]);
    })], 2)], 1)], 1) : vm511._e(), vm511.radioValue == 3 ? local512("div", [local512("div", {
      staticClass: "gb-video-toolbar"
    }, [vm511.isMobile ? vm511._e() : local512("a-input-search", {
      staticStyle: {
        width: "240px",
        "margin-right": "8px"
      },
      attrs: {
        placeholder: vm511.$t("SystemParams.GB28181Server.GBVideoSearch"),
        "allow-clear": ""
      },
      on: {
        search: vm511.onGBSearch
      },
      model: {
        value: vm511.gbKeyword,
        callback: function (param533) {
          vm511.gbKeyword = param533;
        },
        expression: "gbKeyword"
      }
    }), vm511.isMobile ? vm511._e() : local512("a-button", {
      attrs: {
        disabled: vm511.messageShowLoad,
        type: "default"
      },
      on: {
        click: function (param535) {
          return vm511.getGB28281VideoList();
        }
      }
    }, [vm511._v(vm511._s(vm511.$t("configComponent.video.VideoRefresh")))])], 1), local512("div", [local512("a-table", {
      attrs: {
        rowKey: "TableVideoIndex",
        pagination: vm511.gbPagination,
        columns: vm511.isMobile ? vm511.GBColumnsPhone : vm511.GBColumns,
        "data-source": vm511.GBVideoList,
        loading: vm511.messageShowLoad
      },
      on: {
        change: vm511.onGBTableChange
      },
      scopedSlots: vm511._u([{
        key: "gbIndex",
        fn: function (param537) {
          return [vm511._v(vm511._s(param537))];
        }
      }, {
        key: "gbName",
        fn: function (param539, param540) {
          return [vm511._v(vm511._s(param540.Name || param540.DeviceID))];
        }
      }, {
        key: "gbCode",
        fn: function (param543, param544) {
          return [vm511._v(vm511._s(param544.DeviceID))];
        }
      }, {
        key: "gbDevice",
        fn: function (param547, param548) {
          return [vm511._v(vm511._s(param548.DeviceName || param548.ParentID))];
        }
      }, {
        key: "gbStatus",
        fn: function (param551, param552) {
          return [local512("span", {
            style: {
              color: param552.Online ? "#74f808" : "#ea1111"
            }
          }, [vm511._v(" " + vm511._s(param552.Online ? vm511.$t("configComponent.video.VideoOnline") : vm511.$t("configComponent.video.VideoOffline")) + " ")])];
        }
      }, {
        key: "Opt",
        fn: function (param555, param556) {
          return local512("div", {}, [local512("a", {
            staticStyle: {
              cursor: "pointer",
              color: "#13C2C2"
            },
            attrs: {
              type: "link"
            },
            on: {
              click: function (param559) {
                return vm511.selectVideo(3, param556.LiveSubSP, param556.Name);
              }
            }
          }, [local512("a-icon", {
            attrs: {
              type: "check"
            }
          }), local512("span", {
            staticStyle: {
              "margin-left": "2px"
            }
          }, [vm511._v(vm511._s(vm511.$t("configComponent.video.SelectVideo")))])], 1)]);
        }
      }], null, false, 2393973926)
    }, [vm511.isMobile ? vm511._l(vm511.GBColumnsPhone, function (param561, param562) {
      return local512("template", {
        slot: param561.slotName
      }, [local512("span", {
        key: param562
      }, [vm511._v(vm511._s(vm511.$t(param561.slotName)))])]);
    }) : [vm511._l(vm511.GBColumns, function (param565, param566) {
      return local512("template", {
        slot: param565.slotName
      }, [local512("span", {
        key: param566
      }, [vm511._v(vm511._s(vm511.$t(param565.slotName)))])]);
    })]], 2)], 1)]) : vm511._e(), vm511.radioValue != 2 || vm511.isMobile ? vm511._e() : local512("div", [local512("a-form", {
      attrs: {
        "label-col": {
          span: 3
        },
        "wrapper-col": {
          span: 20
        }
      }
    }, [local512("a-form-item", {
      attrs: {
        label: vm511.$t("configComponent.video.TableVideoName")
      }
    }, [local512("a-input", {
      attrs: {
        "default-value": vm511.networkVideo.name
      },
      model: {
        value: vm511.networkVideo.name,
        callback: function (param569) {
          vm511.$set(vm511.networkVideo, "name", param569);
        },
        expression: "networkVideo.name"
      }
    })], 1), local512("a-form-item", {
      attrs: {
        label: vm511.$t("configComponent.video.NetworkVideoUrl")
      }
    }, [local512("a-input", {
      attrs: {
        "default-value": vm511.networkVideo.url
      },
      model: {
        value: vm511.networkVideo.url,
        callback: function (param571) {
          vm511.$set(vm511.networkVideo, "url", param571);
        },
        expression: "networkVideo.url"
      }
    })], 1), local512("a-form-item", [local512("div", {
      staticStyle: {
        "margin-top": "5px",
        "margin-left": "120px"
      }
    }, [local512("a-button", {
      key: "submit",
      attrs: {
        type: "primary"
      },
      on: {
        click: function (param573) {
          return vm511.selectVideo(0, vm511.networkVideo.url, vm511.networkVideo.name);
        }
      }
    }, [vm511._v(vm511._s(vm511.$t("component.systemImageModel.networkImageBtn")))])], 1)])], 1)], 1), vm511.radioValue == 4 ? local512("div", [local512("div", {
      staticStyle: {
        padding: "10px",
        height: "auto"
      }
    }, [local512("div", {
      staticStyle: {
        "margin-bottom": "5px"
      }
    }, [local512("a-upload", {
      attrs: {
        name: "file",
        multiple: true,
        action: vm511.uploadUrl,
        showUploadList: false
      },
      on: {
        change: vm511.afterUpload
      }
    }, [local512("a-button", [local512("a-icon", {
      attrs: {
        type: "upload"
      }
    }), vm511._v(" " + vm511._s(vm511.$t("displayConfig.Properties.upload")) + " ")], 1)], 1), vm511.uploading || vm511.uploadPercent > 0 ? local512("div", {
      staticClass: "upload-progress"
    }, [local512("div", {
      staticClass: "upload-progress-name"
    }, [vm511._v(vm511._s(vm511.uploadFileName))]), local512("a-progress", {
      attrs: {
        percent: vm511.uploadPercent,
        status: vm511.uploadStatus,
        size: "small"
      }
    })], 1) : vm511._e()], 1), local512("div", [local512("div", [local512("a-list", {
      attrs: {
        size: "small",
        pagination: vm511.pagination,
        "data-source": vm511.LocalVideoList
      },
      scopedSlots: vm511._u([{
        key: "renderItem",
        fn: function (param575, param576) {
          return local512("a-list-item", {
            key: param576
          }, [local512("a", {
            attrs: {
              slot: "actions"
            },
            on: {
              click: function (param579) {
                return vm511.selectVideo(4, param575.imgurl, param575.imgurl);
              }
            },
            slot: "actions"
          }, [vm511._v(vm511._s(vm511.$t("component.systemImageModel.selectImage")))]), local512("a-list-item-meta", [local512("span", {
            attrs: {
              slot: "title"
            },
            slot: "title"
          }, [vm511._v(vm511._s(param575.name))])])], 1);
        }
      }], null, false, 2415679132)
    })], 1)])])]) : vm511._e()])])], 1);
  }, [], false, null, "3e1ae642", null);
export default local355.exports;
