var a17_0x31b4c1 = function () {
    var _0x364446 = !![];
    return function (_0x51b509, _0x1d8e0d) {
      var _0x22da39 = _0x364446 ? function () {
        var _0x476608 = a17_0x229a;
        if (_0x1d8e0d) {
          var _0x1aaa53 = _0x1d8e0d["apply"](_0x51b509, arguments);
          return _0x1d8e0d = null, _0x1aaa53;
        }
      } : function () {};
      return _0x364446 = ![], _0x22da39;
    };
  }(),
  a17_0x326052 = a17_0x31b4c1(this, function () {
    var _0x14ccd9 = a17_0x229a,
      _0x4236c2;
    try {
      var _0x2b0449 = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");");
      _0x4236c2 = _0x2b0449();
    } catch (_0x243059) {
      _0x4236c2 = window;
    }
    var _0x2c3dc7 = _0x4236c2["console"] = _0x4236c2["console"] || {},
      _0x2f02d8 = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x219814 = 0x0; _0x219814 < _0x2f02d8["length"]; _0x219814++) {
      var _0x1b785b = a17_0x31b4c1["constructor"]["prototype"]["bind"](a17_0x31b4c1),
        _0x23e2ea = _0x2f02d8[_0x219814],
        _0x425da7 = _0x2c3dc7[_0x23e2ea] || _0x1b785b;
      _0x1b785b["__proto__"] = a17_0x31b4c1["bind"](a17_0x31b4c1), _0x1b785b["toString"] = _0x425da7["toString"]["bind"](_0x425da7), _0x2c3dc7[_0x23e2ea] = _0x1b785b;
    }
  });
a17_0x326052(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-15063817"], {
  "29b4": function (_0x4c2651, _0x9d6ae6, _0x2eaa2c) {},
  "bb397": function (_0x2b4ec2, _0x1a93b0, _0x2a4212) {
    'use strict';

    var _0x7d78bc = a17_0x1a7201;
    _0x2a4212["r"](_0x1a93b0), _0x2a4212("b0c0");
    var _0x306a02 = _0x2a4212("c7eb"),
      _0x35a1dd = _0x2a4212("1da1"),
      _0x27977a = (_0x2a4212("99af"), _0x2a4212("4de4"), _0x2a4212("14d9"), _0x2a4212("fb6a"), _0x2a4212("a9e3"), _0x2a4212("d3b7"), _0x2a4212("ac1f"), _0x2a4212("5319"), _0x2a4212("498a"), _0x2a4212("0643"), _0x2a4212("2382"), _0x2a4212("4e3e"), _0x2a4212("9a9a"), _0x2a4212("159b"), _0x2a4212("600d")),
      _0x28b94c = _0x2a4212("3d15"),
      _0x4e96c0 = _0x2a4212("c1df"),
      _0x453b80 = _0x2a4212["n"](_0x4e96c0),
      _0x3e49c3 = _0x2a4212("cf45"),
      _0x2a2bfc = _0x2a4212("e39e"),
      _0x106a0f = {
        "name": "CurrentAlarm",
        "i18n": _0x2a4212("89fe"),
        "components": {},
        "data": function () {
          var _0x37465c = _0x7d78bc,
            _0x168172 = this;
          return {
            "dataZ": [],
            "valueData": "",
            "treePageSize": 0x64,
            "scrollPage": 0x1,
            "frontDataZ": [],
            "pagination": {
              "pageSize": 0xf,
              "showSizeChanger": !0x0
            },
            "loadExecl": null,
            "isLoadExecl": !0x1,
            "exportName": "",
            "json_fields_cn": {
              "名称": {
                "field": "AlarmName",
                "callback": function (_0x2aefa2) {
                  return _0x168172["$t"](_0x2aefa2);
                }
              },
              "设备": "DeviceName",
              "告警显示": {
                "field": "AlarmMessage",
                "callback": function (_0xd2a9fa) {
                  return _0x168172["$t"](_0xd2a9fa);
                }
              },
              "告警时间": {
                "field": "HappenTime",
                "callback": function (_0x4ea29b) {
                  var _0x1e7d13 = _0x37465c;
                  return Object(_0x3e49c3["a"])(_0x4ea29b, "yyyy-MM-dd hh:mm:ss");
                }
              },
              "告警等级": {
                "field": "alarmLevel",
                "callback": function (_0x2a08a5) {
                  var _0x4a893d = _0x37465c;
                  return _0x168172["levelText"](_0x2a08a5);
                }
              }
            },
            "json_fields_en": {
              "AlarmName": {
                "field": "AlarmName",
                "callback": function (_0x378264) {
                  return _0x168172["$t"](_0x378264);
                }
              },
              "DeviceName": "DeviceName",
              "AlarmMessage": {
                "field": "AlarmMessage",
                "callback": function (_0x1a1c05) {
                  return _0x168172["$t"](_0x1a1c05);
                }
              },
              "HappenTime": {
                "field": "HappenTime",
                "callback": function (_0x4a3e1a) {
                  var _0x28a443 = _0x37465c;
                  return Object(_0x3e49c3["a"])(_0x4a3e1a, "yyyy-MM-dd hh:mm:ss");
                }
              },
              "AlarmLevel": {
                "field": "alarmLevel",
                "callback": function (_0x528520) {
                  var _0x45e843 = _0x37465c;
                  return _0x168172["levelText"](_0x528520);
                }
              }
            },
            "json_fields": {},
            "json_meta": [[{
              " key ": " charset ",
              " value ": " utf- 8 "
            }]],
            "SelectDevice": [],
            "SelectAlarmData": [],
            "deviceTreeData": [],
            "AlarmDataTree": [],
            "form": this["$form"]["createForm"](this),
            "messageShowLoad": !0x1,
            "advanced": !0x0,
            "refIconLoading": !0x1,
            "dataSource": [],
            "conditionExpress": "",
            "selectedRows": [],
            "levelFilter": void 0x0,
            "statusFilter": void 0x0,
            "keyword": "",
            "page": 0x1,
            "pageSize": 0x8,
            "selectedAlarm": null,
            "selectedKey": "",
            "detailVisible": !0x1,
            "nowTick": Date["now"]()
          };
        },
        "computed": {
          "canCreateMaintenanceOrder": function () {
            var _0x448e74 = _0x7d78bc;
            return (this["$store"]["getters"]["account/roles"] || [])["some"](function (_0x4532e4) {
              var _0x401548 = _0x448e74;
              return "Admin" === _0x4532e4 || "Operator" === _0x4532e4 || "Admin" === _0x4532e4["id"] || "Operator" === _0x4532e4["id"];
            });
          },
          "zh": function () {
            var _0xc00df7 = _0x7d78bc;
            return "CN" === this["$i18n"]["locale"];
          },
          "ui": function () {
            var _0x1b817a = _0x7d78bc,
              _0xb3b7de = this["zh"];
            return {
              "title": _0xb3b7de ? "实时告警工作台" : "Live Alarm Workbench",
              "live": _0xb3b7de ? "实时接入中" : "Live",
              "updated": _0xb3b7de ? "数据更新于" : "Updated at",
              "refresh": _0xb3b7de ? "刷新" : "Refresh",
              "export": _0xb3b7de ? "导出" : "Export",
              "unit": _0xb3b7de ? "条" : "",
              "deviceList": _0xb3b7de ? "全部设备" : "All devices",
              "dataList": _0xb3b7de ? "告警数据" : "Alarm data",
              "allLevel": _0xb3b7de ? "全部等级" : "All levels",
              "allStatus": _0xb3b7de ? "全部状态" : "All status",
              "lvUrgency": _0xb3b7de ? "紧急" : "Urgent",
              "lvImportant": _0xb3b7de ? "重要" : "Important",
              "lvMinor": _0xb3b7de ? "次要" : "Minor",
              "lvTips": _0xb3b7de ? "提示" : "Info",
              "stUnconfirmed": _0xb3b7de ? "未确认" : "Unconfirmed",
              "stProcessing": _0xb3b7de ? "处理中" : "Processing",
              "close": _0xb3b7de ? "关闭" : "Close",
              "stRestored": _0xb3b7de ? "已恢复" : "Restored",
              "searchPh": _0xb3b7de ? "搜索设备 / 告警内容" : "Search device / alarm",
              "reset": _0xb3b7de ? "重置" : "Reset",
              "query": _0xb3b7de ? "查询" : "Query",
              "alarmList": _0xb3b7de ? "告警列表" : "Alarm list",
              "total": _0xb3b7de ? "共" : "Total",
              "colLevel": _0xb3b7de ? "等级" : "Level",
              "colContent": _0xb3b7de ? "告警内容" : "Content",
              "colDevice": _0xb3b7de ? "设备 / 位置" : "Device / Location",
              "colValue": _0xb3b7de ? "当前值" : "Value",
              "colTime": _0xb3b7de ? "发生时间" : "Time",
              "colDuration": _0xb3b7de ? "持续" : "Duration",
              "colStatus": _0xb3b7de ? "状态" : "Status",
              "colAction": _0xb3b7de ? "操作" : "Action",
              "ack": _0xb3b7de ? "确认" : "Ack",
              "ackFull": _0xb3b7de ? "确认告警" : "Acknowledge",
              "acked": _0xb3b7de ? "已确认" : "Acknowledged",
              "detail": _0xb3b7de ? "详情" : "Detail",
              "shield": _0xb3b7de ? "屏蔽" : "Shield",
              "noData": _0xb3b7de ? "暂无告警数据" : "No alarms",
              "showing": _0xb3b7de ? "显示" : "Showing",
              "alarmNo": _0xb3b7de ? "告警编号：" : "No.",
              "rule": _0xb3b7de ? "规则：" : "Rule:",
              "relatedDevice": _0xb3b7de ? "关联设备" : "Related device",
              "deviceUuid": _0xb3b7de ? "设备 UUID：" : "Device UUID:",
              "active": _0xb3b7de ? "在线" : "Online",
              "dataPoint": _0xb3b7de ? "点位" : "Point",
              "trend": _0xb3b7de ? "实时趋势（近 30 分钟）" : "Trend (last 30 min)",
              "trendTip": _0xb3b7de ? "（示意）" : "(demo)",
              "alarmDetail": _0xb3b7de ? "告警详情" : "Alarm detail",
              "currentValue": _0xb3b7de ? "当前值" : "Current value",
              "firstTime": _0xb3b7de ? "首次发生" : "First occurred",
              "duration": _0xb3b7de ? "持续时长" : "Duration",
              "level": _0xb3b7de ? "等级" : "Level",
              "progress": _0xb3b7de ? "处置进度" : "Progress",
              "tlTrigger": _0xb3b7de ? "告警触发" : "Triggered",
              "tlOrder": _0xb3b7de ? "已创建工单" : "Work order created",
              "tlNoOrder": _0xb3b7de ? "待创建工单" : "No work order",
              "tlNoOrderDesc": _0xb3b7de ? "尚未派发处理工单" : "No repair order dispatched",
              "tlOrderNo": _0xb3b7de ? "工单号 " : "Order ",
              "tlWaiting": _0xb3b7de ? "等待确认" : "Awaiting ack",
              "tlCurrent": _0xb3b7de ? "当前节点 · " : "Current · ",
              "tlRecovered": _0xb3b7de ? "告警已恢复" : "Recovered",
              "createOrder": _0xb3b7de ? "创建工单" : "Create work order",
              "selectTip": _0xb3b7de ? "请从左侧选择一条告警查看详情" : "Select an alarm to view details",
              "thresholdLine": _0xb3b7de ? "阈值" : "Threshold",
              "urgentFoot": _0xb3b7de ? "需立即处理" : "Needs immediate action",
              "importantFoot": _0xb3b7de ? "较昨日 +3" : "+3 vs yesterday",
              "minorFoot": _0xb3b7de ? "已确认 11 条" : "11 acknowledged",
              "tipsFoot": _0xb3b7de ? "今日新增 6 条" : "6 new today"
            };
          },
          "statCards": function () {
            var _0x4955c5 = _0x7d78bc,
              _0x4b6240 = this["levelCounts"];
            return this["zh"], [{
              "lv": "4",
              "label": this["ui"]["lvUrgency"],
              "count": _0x4b6240[0x4] + _0x4b6240[0x3],
              "color": "#ef4444",
              "icon": "alert",
              "foot": ""["concat"](this["ui"]["urgentFoot"], " · <b style=\"color:#ef4444\">")["concat"](_0x4b6240[0x4] + _0x4b6240[0x3], " ")["concat"](this["ui"]["unit"], "</b>")
            }, {
              "lv": "3",
              "label": this["ui"]["lvImportant"],
              "count": _0x4b6240[0x2],
              "color": "#f59e0b",
              "icon": "alert",
              "foot": ""["concat"](this["ui"]["importantFoot"])
            }, {
              "lv": "2",
              "label": this["ui"]["lvMinor"],
              "count": _0x4b6240[0x1],
              "color": "#13c2c2",
              "icon": "info",
              "foot": ""["concat"](this["ui"]["minorFoot"])
            }, {
              "lv": "1",
              "label": this["ui"]["lvTips"],
              "count": _0x4b6240[0x0],
              "color": "#9aa7bb",
              "icon": "info",
              "foot": ""["concat"](this["ui"]["tipsFoot"])
            }];
          },
          "levelCounts": function () {
            var _0x9b456 = _0x7d78bc,
              _0x18636b = {
                0x0: 0x0,
                0x1: 0x0,
                0x2: 0x0,
                0x3: 0x0,
                0x4: 0x0
              };
            return this["dataSource"]["forEach"](function (_0x8dc024) {
              var _0x3fe89b = _0x9b456,
                _0x2950ef = Number(_0x8dc024["AlarmLevel"]);
              _0x2950ef in _0x18636b && _0x18636b[_0x2950ef]++;
            }), _0x18636b;
          },
          "filteredAlarms": function () {
            var _0xe1a02f = _0x7d78bc,
              _0x570355 = this,
              _0x878135 = (this["keyword"] || "")["trim"]()["toLowerCase"]();
            return this["dataSource"]["filter"](function (_0x11f41d) {
              var _0x3d10f7 = _0xe1a02f,
                _0x56fb14 = _0x570355["levelGroup"](_0x11f41d["AlarmLevel"]),
                _0x11a3ef = _0x570355["statusOf"](_0x11f41d);
              if (_0x570355["levelFilter"] && _0x56fb14 !== String(_0x570355["levelFilter"])) return !0x1;
              if (_0x570355["statusFilter"] && _0x11a3ef !== String(_0x570355["statusFilter"])) return !0x1;
              if (_0x878135 && ((_0x11f41d["DeviceName"] || "") + " " + _0x570355["alarmText"](_0x11f41d) + " " + _0x570355["currentValue"](_0x11f41d))["toLowerCase"]()["indexOf"](_0x878135) < 0x0) return !0x1;
              return !0x0;
            });
          },
          "pagedAlarms": function () {
            var _0x2020eb = _0x7d78bc,
              _0x48927f = (this["page"] - 0x1) * this["pageSize"];
            return this["filteredAlarms"]["slice"](_0x48927f, _0x48927f + this["pageSize"]);
          },
          "rangeText": function () {
            var _0x34ee3e = _0x7d78bc,
              _0x1dba18 = this["filteredAlarms"]["length"];
            if (!_0x1dba18) return "0 - 0 / 0";
            var _0x895706 = (this["page"] - 0x1) * this["pageSize"] + 0x1,
              _0x299da7 = Math["min"](this["page"] * this["pageSize"], _0x1dba18);
            return ""["concat"](_0x895706, "-")["concat"](_0x299da7, " / ")["concat"](_0x1dba18);
          },
          "updateTime": function () {
            var _0x4699cc = _0x7d78bc;
            return Object(_0x3e49c3["a"])(new Date(this["nowTick"]), "hh:mm:ss");
          }
        },
        "authorize": {
          "deleteRecord": "delete"
        },
        "mounted": function () {
          var _0x3098a0 = _0x7d78bc,
            _0x1db9b2 = this;
          this["getMonitorTree"](), this["GetDeviceModelDataList"](), "CN" == this["$i18n"]["locale"] ? this["json_fields"] = this["json_fields_cn"] : this["json_fields"] = this["json_fields_en"], this["exportName"] = this["$t"]("alarm.current.CurrentAlarmReport") + "." + Object(_0x3e49c3["a"])(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls", this["QueryAlarmList"](), this["_tick"] = setInterval(function () {
            var _0x18aae9 = _0x3098a0;
            _0x1db9b2["nowTick"] = Date["now"]();
          }, 0x3e8);
        },
        "activated": function () {
          var _0x33c450 = _0x7d78bc;
          this["_hasBeenActivated"] && this["getMonitorTree"](), this["_hasBeenActivated"] = !0x0;
        },
        "beforeDestroy": function () {
          var _0x5c15f7 = _0x7d78bc;
          this["_tick"] && clearInterval(this["_tick"]);
        },
        "filters": {
          "formatDate": function (_0x5b485f) {
            var _0xa613fe = _0x7d78bc;
            return Object(_0x3e49c3["a"])(_0x5b485f, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "created": function () {},
        "watch": {
          "$i18n": function () {
            var _0x515bc1 = _0x7d78bc;
            "CN" == this["$i18n"]["locale"] ? this["json_fields"] = this["json_fields_cn"] : this["json_fields"] = this["json_fields_en"], this["exportName"] = this["$t"]("alarm.current.CurrentAlarmReport") + "." + Object(_0x3e49c3["a"])(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
          },
          "filteredAlarms": function () {
            var _0x3e3aa2 = _0x7d78bc;
            this["page"] > Math["max"](0x1, Math["ceil"](this["filteredAlarms"]["length"] / this["pageSize"])) && (this["page"] = 0x1);
          }
        },
        "methods": {
          "levelGroup": function (_0xecebe) {
            var _0x4912d9 = Number(_0xecebe);
            return _0x4912d9 >= 0x3 ? "4" : 0x2 === _0x4912d9 ? "3" : 0x1 === _0x4912d9 ? "2" : "1";
          },
          "levelInfo": function (_0x49d0c7) {
            var _0x291a35 = _0x7d78bc,
              _0x183fd1 = Number(_0x49d0c7);
            return _0x183fd1 >= 0x4 ? {
              "cls": "l4",
              "text": this["$t"]("dataModel.alarm.Deadly")
            } : 0x3 === _0x183fd1 ? {
              "cls": "l4",
              "text": this["$t"]("dataModel.alarm.Urgency")
            } : 0x2 === _0x183fd1 ? {
              "cls": "l3",
              "text": this["$t"]("dataModel.alarm.Importance")
            } : 0x1 === _0x183fd1 ? {
              "cls": "l2",
              "text": this["$t"]("dataModel.alarm.Minor")
            } : {
              "cls": "l1",
              "text": this["$t"]("dataModel.alarm.Tips")
            };
          },
          "levelText": function (_0x207d76) {
            var _0x8086dd = _0x7d78bc;
            return this["levelInfo"](_0x207d76)["text"];
          },
          "tr": function (_0x2f4eb8) {
            var _0x2671ac = _0x7d78bc;
            if (!_0x2f4eb8) return "";
            if ("string" == typeof _0x2f4eb8 && _0x2f4eb8["indexOf"](".") >= 0x0) {
              var _0x1fae04 = this["$t"](_0x2f4eb8);
              if (_0x1fae04 && _0x1fae04 !== _0x2f4eb8) return _0x1fae04;
            }
            return _0x2f4eb8;
          },
          "alarmText": function (_0x43ab1a) {
            var _0x3dbad4 = _0x7d78bc;
            return this["tr"](_0x43ab1a["AlarmName"]) || this["tr"](_0x43ab1a["AlarmMessage"]) || "-";
          },
          "ruleText": function (_0x434db2) {
            var _0xc3a24b = _0x7d78bc;
            return this["tr"](_0x434db2["DataName"]) || this["tr"](_0x434db2["AlarmName"]) || "-";
          },
          "currentValue": function (_0x718e3) {
            var _0x225755 = _0x7d78bc;
            return this["tr"](_0x718e3["CurrentValue"] || _0x718e3["Value"] || _0x718e3["AlarmValue"]) || this["tr"](_0x718e3["AlarmMessage"]) || "-";
          },
          "formatTime": function (_0xc1a736) {
            var _0x53febb = _0x7d78bc;
            return _0xc1a736 ? Object(_0x3e49c3["a"])(_0xc1a736, "hh:mm:ss") : "-";
          },
          "durationOf": function (_0x173885) {
            var _0x15abe4 = _0x7d78bc;
            if (!_0x173885) return "-";
            var _0x50f36b = _0x453b80()(_0x173885);
            if (!_0x50f36b["isValid"]()) return "-";
            var _0x1128c8 = Math["max"](0x0, Math["floor"]((this["nowTick"] - _0x50f36b["valueOf"]()) / 0xea60));
            if (_0x1128c8 < 0x1) return this["zh"] ? "刚刚" : "just now";
            if (_0x1128c8 < 0x3c) return this["zh"] ? _0x1128c8 + " 分钟" : _0x1128c8 + " min";
            var _0xd03a1b = Math["floor"](_0x1128c8 / 0x3c),
              _0x431697 = _0x1128c8 % 0x3c;
            return this["zh"] ? _0xd03a1b + " 小时" + (_0x431697 ? " " + _0x431697 + " 分钟" : "") : _0xd03a1b + " h" + (_0x431697 ? " " + _0x431697 + " m" : "");
          },
          "timelineOf": function (_0x55ee77) {
            var _0xc9418c = _0x7d78bc;
            if (!_0x55ee77) return [];
            var _0x5d16e1 = this["ui"],
              _0x397d12 = [];
            return _0x397d12["push"]({
              "cls": "warn",
              "title": _0x5d16e1["tlTrigger"],
              "desc": this["formatTime"](_0x55ee77["HappenTime"]) + " · " + this["alarmText"](_0x55ee77)
            }), _0x55ee77["work_order_uuid"] ? _0x397d12["push"]({
              "cls": "",
              "title": _0x5d16e1["tlOrder"],
              "desc": _0x5d16e1["tlOrderNo"] + String(_0x55ee77["work_order_uuid"])["slice"](-0x8)
            }) : _0x397d12["push"]({
              "cls": "",
              "title": _0x5d16e1["tlNoOrder"],
              "desc": _0x5d16e1["tlNoOrderDesc"]
            }), this["isCleared"](_0x55ee77) ? _0x397d12["push"]({
              "cls": "act",
              "title": _0x5d16e1["tlRecovered"],
              "desc": this["formatTime"](_0x55ee77["ClearTime"])
            }) : _0x397d12["push"]({
              "cls": "act",
              "title": _0x5d16e1["tlWaiting"],
              "desc": _0x5d16e1["tlCurrent"] + this["durationOf"](_0x55ee77["HappenTime"])
            }), _0x397d12;
          },
          "isCleared": function (_0x3bc18e) {
            var _0x4be881 = _0x7d78bc;
            if (!_0x3bc18e || !_0x3bc18e["ClearTime"]) return !0x1;
            var _0x321c69 = _0x453b80()(_0x3bc18e["ClearTime"]);
            return !!_0x321c69["isValid"]() && _0x321c69["year"]() > 0x7d7;
          },
          "statusOf": function (_0x5a6c15) {
            var _0x1ad414 = _0x7d78bc;
            return this["isCleared"](_0x5a6c15) ? "done" : _0x5a6c15["work_order_uuid"] ? "2" : "1";
          },
          "statusText": function (_0x926313) {
            var _0x47aced = _0x7d78bc,
              _0x4300ce = this["statusOf"](_0x926313);
            return "done" === _0x4300ce ? this["ui"]["stRestored"] : "2" === _0x4300ce ? this["ui"]["stProcessing"] : this["ui"]["stUnconfirmed"];
          },
          "rowKey": function (_0x2ce948, _0x43d42a) {
            var _0x50abde = _0x7d78bc;
            return (_0x2ce948["DeviceUuid"] || "") + "_" + (_0x2ce948["DataUuid"] || "") + "_" + _0x43d42a;
          },
          "selectAlarm": function (_0x4e0241, _0x37cf7c) {
            var _0x5bf8c6 = _0x7d78bc;
            this["selectedAlarm"] = _0x4e0241, this["selectedKey"] = this["rowKey"](_0x4e0241, _0x37cf7c), this["detailVisible"] = !0x0;
          },
          "clickStat": function (_0x53df36) {
            var _0x2b63e0 = _0x7d78bc;
            this["levelFilter"] = this["levelFilter"] === _0x53df36 ? void 0x0 : _0x53df36, this["page"] = 0x1;
          },
          "onPageChange": function (_0x57d8a8) {
            this["page"] = _0x57d8a8;
          },
          "onFilterChange": function () {
            var _0x1e4eaf = _0x7d78bc;
            this["page"] = 0x1;
          },
          "resetFilters": function () {
            var _0x1638bf = _0x7d78bc;
            this["SelectDevice"] = [], this["SelectAlarmData"] = [], this["levelFilter"] = void 0x0, this["statusFilter"] = void 0x0, this["keyword"] = "", this["page"] = 0x1, this["GetDeviceModelDataList"](), this["QueryAlarmList"]();
          },
          "quickClear": function (_0x15a63c, _0x55f9e1) {
            var _0x1f3b76 = _0x7d78bc;
            _0x55f9e1["stopPropagation"](), this["ClearAlarm"](_0x15a63c);
          },
          "ClearAlarm": function (_0x4bf822) {
            var _0x50d3bd = _0x7d78bc,
              _0x376ff2 = this;
            _0x376ff2["dataSource"] = [];
            var _0x5a8df7 = {
              "type": 0x1,
              "update": {
                "duid": _0x4bf822["DeviceUuid"],
                "uuid": _0x4bf822["DataUuid"]
              }
            };
            this["messageShowLoad"] = !0x0, Object(_0x28b94c["g"])(_0x5a8df7)["then"](function (_0x407823) {
              var _0x4cebd9 = _0x50d3bd;
              0x0 == _0x407823["data"]["code"] ? (_0x376ff2["QueryAlarmList"](), _0x376ff2["$message"]["success"](_0x376ff2["$t"]("alarm.current.ClearSuccess"), 0x3)) : _0x376ff2["$message"]["error"](_0x376ff2["$t"]("alarm.current.ClearFailed"), 0x3), _0x376ff2["messageShowLoad"] = !0x1;
            })["catch"](function () {
              var _0x35d68a = _0x50d3bd;
              _0x376ff2["messageShowLoad"] = !0x1, _0x376ff2["$message"]["error"](_0x376ff2["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "ShieldAlarm": function (_0x12242a, _0x3f302c) {
            var _0x390bc3 = _0x7d78bc,
              _0x163cd8 = this,
              _0x466bb0 = {
                "type": 0x2,
                "update": {
                  "duid": _0x12242a["DeviceUuid"],
                  "uuid": _0x12242a["DataUuid"],
                  "AlarmShield": _0x3f302c
                }
              };
            this["messageShowLoad"] = !0x0, Object(_0x28b94c["g"])(_0x466bb0)["then"](function (_0x5bf499) {
              var _0x549663 = _0x390bc3;
              0x0 == _0x5bf499["data"]["code"] ? (_0x163cd8["QueryAlarmList"](), _0x163cd8["$message"]["success"](_0x163cd8["$t"]("alarm.current.ShieldSuccess"), 0x3)) : _0x163cd8["$message"]["error"](_0x163cd8["$t"]("alarm.current.ShieldFailed"), 0x3), _0x163cd8["messageShowLoad"] = !0x1;
            })["catch"](function () {
              var _0x5ef997 = _0x390bc3;
              _0x163cd8["messageShowLoad"] = !0x1, _0x163cd8["$message"]["error"](_0x163cd8["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "CreateMaintenanceRepair": function (_0xcc318a) {
            var _0x728bd6 = _0x7d78bc;
            this["$router"]["push"]({
              "path": "/Maintenance/MaintenanceRepair",
              "query": {
                "alarm_id": String(_0xcc318a["ID"] || ""),
                "device_uuid": _0xcc318a["DeviceUuid"] || "",
                "device_name": _0xcc318a["DeviceName"] || "",
                "alarm_prefill": "1"
              }
            });
          },
          "handleSearch": function (_0x158977) {
            var _0x5927c7 = _0x7d78bc,
              _0x143986 = this;
            this["valueData"] = _0x158977, _0x158977 ? (this["frontDataZ"] = [], this["scrollPage"] = 0x1, this["dataZ"]["forEach"](function (_0x3c77d1) {
              var _0x1aef94 = _0x5927c7;
              _0x3c77d1["name"]["indexOf"](_0x158977) >= 0x0 && _0x143986["frontDataZ"]["push"](_0x3c77d1);
            }), this["allDataZ"] = this["frontDataZ"], this["frontDataZ"] = this["frontDataZ"]["slice"](0x0, 0x64)) : this["GetDeviceModelDataList"]();
          },
          "handlePopupScroll": function (_0x446a71) {
            var _0x34ee3b = _0x7d78bc,
              _0x99738e = _0x446a71["target"],
              _0x39de2f = _0x99738e["scrollHeight"] - _0x99738e["scrollTop"],
              _0x360e1d = _0x99738e["clientHeight"];
            if (0x0 === _0x39de2f && 0x0 === _0x360e1d) this["scrollPage"] = 0x1;else {
              if (_0x39de2f < _0x360e1d + 0x5) {
                this["scrollPage"] = this["scrollPage"] + 0x1;
                var _0x1436f8 = this["scrollPage"],
                  _0x374431 = this["treePageSize"] * (_0x1436f8 || 0x1),
                  _0x4df7a4 = [],
                  _0xd31100 = "";
                _0xd31100 = this["dataZ"]["length"] > _0x374431 ? _0x374431 : this["dataZ"]["length"], this["valueData"] ? this["allDataZ"]["forEach"](function (_0x316e73, _0x2920ce) {
                  var _0x15a2f5 = _0x34ee3b;
                  _0x2920ce < _0xd31100 && _0x4df7a4["push"](_0x316e73);
                }) : this["dataZ"]["forEach"](function (_0x10a5d7, _0x288d14) {
                  _0x288d14 < _0xd31100 && _0x4df7a4["push"](_0x10a5d7);
                }), this["frontDataZ"] = _0x4df7a4;
              }
            }
          },
          "handleExport": function () {
            var _0x633f37 = this;
            return Object(_0x35a1dd["a"])(Object(_0x306a02["a"])()["mark"](function _0x3c27e5() {
              var _0x2fee47 = a17_0x229a;
              return Object(_0x306a02["a"])()["wrap"](function (_0x1356ac) {
                var _0x553362 = _0x2fee47;
                for (;;) switch (_0x1356ac["prev"] = _0x1356ac["next"]) {
                  case 0x0:
                    return _0x633f37["isLoadExecl"] = !0x0, _0x633f37["loadExecl"] = _0x633f37["$message"]["loading"](_0x633f37["$t"]("reporting.DataHistory.LoadingExecl"), 0x0), _0x1356ac["prev"] = 0x2, _0x1356ac["next"] = 0x5, Object(_0x2a2bfc["a"])(_0x633f37["dataSource"], _0x633f37["json_fields"], _0x633f37["exportName"]["replace"](".xls", ""));
                  case 0x5:
                    return _0x1356ac["prev"] = 0x5, _0x633f37["$message"]["destroy"](_0x633f37["loadExecl"]), _0x633f37["isLoadExecl"] = !0x1, _0x1356ac["finish"](0x5);
                  case 0x9:
                  case "end":
                    return _0x1356ac["stop"]();
                }
              }, _0x3c27e5, null, [[0x2,, 0x5, 0x9]]);
            }))();
          },
          "filterOption": function (_0x52148d, _0x9ce1bc) {
            var _0x39ab50 = _0x7d78bc;
            return _0x9ce1bc["componentOptions"]["children"][0x0]["text"]["toLowerCase"]()["indexOf"](_0x52148d["toLowerCase"]()) >= 0x0;
          },
          "SelectTreeDevice": function (_0x577553, _0x268601, _0x2cf4b3) {
            var _0x26a29d = _0x7d78bc;
            this["GetDeviceModelDataList"]();
          },
          "GetDeviceModelDataList": function () {
            var _0x27d5a8 = _0x7d78bc,
              _0x58d691 = this;
            this["AlarmDataTree"] = [], _0x58d691["dataZ"] = [], _0x58d691["frontDataZ"] = [];
            var _0x52bfb5 = {
              "SelectDevice": this["SelectDevice"],
              "getType": 0x1
            };
            Object(_0x27977a["b"])(_0x52bfb5)["then"](function (_0x45db20) {
              var _0x56b76c = _0x27d5a8;
              if (0x0 == _0x45db20["data"]["code"]) {
                for (var _0x159a14 = 0x0; _0x159a14 < _0x45db20["data"]["list"]["length"]; _0x159a14++) if (void 0x0 !== _0x45db20["data"]["list"][_0x159a14]["DataList"] && null != _0x45db20["data"]["list"][_0x159a14]["DataList"]) {
                  for (var _0x22f5e8 = 0x0; _0x22f5e8 < _0x45db20["data"]["list"][_0x159a14]["DataList"]["length"]; _0x22f5e8++) _0x58d691["dataZ"]["push"](_0x45db20["data"]["list"][_0x159a14]["DataList"][_0x22f5e8]), _0x58d691["AlarmDataTree"]["push"](_0x45db20["data"]["list"][_0x159a14]["DataList"][_0x22f5e8]);
                }
                _0x58d691["frontDataZ"] = _0x58d691["dataZ"]["slice"](0x0, 0x64);
              }
            });
          },
          "getMonitorTree": function () {
            var _0x19127b = _0x7d78bc,
              _0x36cd3c = this;
            this["deviceTreeData"] = [], Object(_0x27977a["j"])()["then"](function (_0x20f514) {
              var _0x2c8adf = _0x19127b;
              0x0 == _0x20f514["data"]["code"] && (_0x36cd3c["deviceTreeData"] = _0x20f514["data"]["list"]);
            });
          },
          "QueryAlarmList": function () {
            var _0x22baf8 = _0x7d78bc,
              _0x47bb71 = this,
              _0x672058 = {
                "deviceList": this["SelectDevice"],
                "dataList": this["SelectAlarmData"]
              };
            this["messageShowLoad"] = !0x0, Object(_0x28b94c["e"])(_0x672058)["then"](function (_0x5d05ef) {
              var _0x4bba6e = _0x22baf8;
              0x0 == _0x5d05ef["data"]["code"] && (_0x47bb71["dataSource"] = _0x5d05ef["data"]["list"] || [], _0x47bb71["dataSource"]["length"] && !_0x47bb71["selectedAlarm"] && (_0x47bb71["selectedAlarm"] = _0x47bb71["dataSource"][0x0], _0x47bb71["selectedKey"] = _0x47bb71["rowKey"](_0x47bb71["dataSource"][0x0], 0x0)), _0x47bb71["dataSource"]["length"] || (_0x47bb71["selectedAlarm"] = null)), _0x47bb71["messageShowLoad"] = !0x1;
            })["catch"](function () {
              var _0x10a107 = _0x22baf8;
              _0x47bb71["messageShowLoad"] = !0x1, _0x47bb71["$message"]["error"](_0x47bb71["$t"]("loginPage.serverError"), 0x3);
            });
          }
        }
      },
      _0x1c4e32 = (_0x2a4212("f7c8"), _0x2a4212("2877")),
      _0x4b3600 = Object(_0x1c4e32["a"])(_0x106a0f, function () {
        var _0x4e204b = _0x7d78bc,
          _0x5ecdfc = this,
          _0x49c4c5 = _0x5ecdfc["_self"]["_c"];
        return _0x49c4c5("div", {
          "staticClass": "alarm-workbench"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-head"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-head-l"
        }, [_0x49c4c5("h1", {
          "staticClass": "aw-title"
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["title"]) + " "), _0x49c4c5("span", {
          "staticClass": "aw-live"
        }, [_0x49c4c5("i"), _0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["live"]))])])]), _0x49c4c5("div", {
          "staticClass": "aw-head-r"
        }, [_0x49c4c5("span", {
          "staticClass": "aw-updated"
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["updated"]) + " " + _0x5ecdfc["_s"](_0x5ecdfc["updateTime"]))]), _0x49c4c5("a-button", {
          "staticClass": "aw-btn",
          "attrs": {
            "loading": _0x5ecdfc["messageShowLoad"]
          },
          "on": {
            "click": _0x5ecdfc["QueryAlarmList"]
          }
        }, [_0x49c4c5("a-icon", {
          "attrs": {
            "type": "reload"
          }
        }), _0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["refresh"]))], 0x1), _0x49c4c5("a-button", {
          "staticClass": "aw-btn aw-btn-pri",
          "attrs": {
            "loading": _0x5ecdfc["isLoadExecl"]
          },
          "on": {
            "click": _0x5ecdfc["handleExport"]
          }
        }, [_0x49c4c5("a-icon", {
          "attrs": {
            "type": "export"
          }
        }), _0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["export"]))], 0x1)], 0x1)]), _0x49c4c5("div", {
          "staticClass": "aw-stats"
        }, _0x5ecdfc["_l"](_0x5ecdfc["statCards"], function (_0x372d46) {
          var _0x1d642d = _0x4e204b;
          return _0x49c4c5("div", {
            "key": _0x372d46["lv"],
            "staticClass": "aw-st",
            "class": {
              "on": _0x5ecdfc["levelFilter"] === _0x372d46["lv"]
            },
            "on": {
              "click": function (_0x43fd9e) {
                var _0x3cc649 = _0x1d642d;
                return _0x5ecdfc["clickStat"](_0x372d46["lv"]);
              }
            }
          }, [_0x49c4c5("div", {
            "staticClass": "aw-st-h"
          }, [_0x49c4c5("span", {
            "staticClass": "aw-st-l"
          }, [_0x49c4c5("i", {
            "style": {
              "background": _0x372d46["color"]
            }
          }), _0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x372d46["label"]))]), _0x49c4c5("a-icon", {
            "style": {
              "color": _0x372d46["color"]
            },
            "attrs": {
              "type": _0x372d46["icon"]
            }
          })], 0x1), _0x49c4c5("div", {
            "staticClass": "aw-st-v"
          }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x372d46["count"])), _0x49c4c5("small", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["unit"]))])]), _0x49c4c5("div", {
            "staticClass": "aw-st-f",
            "domProps": {
              "innerHTML": _0x5ecdfc["_s"](_0x372d46["foot"])
            }
          })]);
        }), 0x0), _0x49c4c5("div", {
          "staticClass": "aw-filter"
        }, [_0x49c4c5("a-tree-select", {
          "staticStyle": {
            "width": "190px"
          },
          "attrs": {
            "show-search": "",
            "tree-node-filter-prop": "title",
            "tree-checkable": "",
            "allow-clear": "",
            "dropdown-style": {
              "maxHeight": "360px",
              "overflow": "auto"
            },
            "tree-data": _0x5ecdfc["deviceTreeData"],
            "replace-fields": {
              "value": "key",
              "title": "text"
            },
            "placeholder": _0x5ecdfc["ui"]["deviceList"],
            "tree-default-expand-all": ""
          },
          "on": {
            "change": _0x5ecdfc["onFilterChange"]
          },
          "model": {
            "value": _0x5ecdfc["SelectDevice"],
            "callback": function (_0x3f4246) {
              var _0x31715c = _0x4e204b;
              _0x5ecdfc["SelectDevice"] = _0x3f4246;
            },
            "expression": "SelectDevice"
          }
        }), _0x49c4c5("a-select", {
          "staticStyle": {
            "width": "190px"
          },
          "attrs": {
            "allowClear": "",
            "show-search": "",
            "optionFilterProp": "children",
            "mode": "multiple",
            "token-separators": [","],
            "placeholder": _0x5ecdfc["ui"]["dataList"]
          },
          "on": {
            "dropdownVisibleChange": _0x5ecdfc["GetDeviceModelDataList"],
            "popupScroll": _0x5ecdfc["handlePopupScroll"],
            "search": _0x5ecdfc["handleSearch"]
          },
          "model": {
            "value": _0x5ecdfc["SelectAlarmData"],
            "callback": function (_0x532cf2) {
              var _0x2280f1 = _0x4e204b;
              _0x5ecdfc["SelectAlarmData"] = _0x532cf2;
            },
            "expression": "SelectAlarmData"
          }
        }, _0x5ecdfc["_l"](_0x5ecdfc["frontDataZ"], function (_0x2470a3, _0x387f7f) {
          var _0x39ec98 = _0x4e204b;
          return _0x49c4c5("a-select-option", {
            "key": _0x387f7f,
            "attrs": {
              "value": _0x2470a3["uuid"]
            }
          }, [_0x5ecdfc["_v"](" " + _0x5ecdfc["_s"](_0x5ecdfc["$t"](_0x2470a3["name"])) + " ")]);
        }), 0x1), _0x49c4c5("a-select", {
          "staticStyle": {
            "width": "120px"
          },
          "attrs": {
            "placeholder": _0x5ecdfc["ui"]["allLevel"],
            "allowClear": ""
          },
          "model": {
            "value": _0x5ecdfc["levelFilter"],
            "callback": function (_0x1cf25b) {
              _0x5ecdfc["levelFilter"] = _0x1cf25b;
            },
            "expression": "levelFilter"
          }
        }, [_0x49c4c5("a-select-option", {
          "attrs": {
            "value": "4"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["lvUrgency"]))]), _0x49c4c5("a-select-option", {
          "attrs": {
            "value": "3"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["lvImportant"]))]), _0x49c4c5("a-select-option", {
          "attrs": {
            "value": "2"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["lvMinor"]))]), _0x49c4c5("a-select-option", {
          "attrs": {
            "value": "1"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["lvTips"]))])], 0x1), _0x49c4c5("a-select", {
          "staticStyle": {
            "width": "120px"
          },
          "attrs": {
            "placeholder": _0x5ecdfc["ui"]["allStatus"],
            "allowClear": ""
          },
          "model": {
            "value": _0x5ecdfc["statusFilter"],
            "callback": function (_0x4b978b) {
              var _0x585d1a = _0x4e204b;
              _0x5ecdfc["statusFilter"] = _0x4b978b;
            },
            "expression": "statusFilter"
          }
        }, [_0x49c4c5("a-select-option", {
          "attrs": {
            "value": "1"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["stUnconfirmed"]))]), _0x49c4c5("a-select-option", {
          "attrs": {
            "value": "2"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["stProcessing"]))])], 0x1), _0x49c4c5("a-input", {
          "staticStyle": {
            "width": "180px"
          },
          "attrs": {
            "placeholder": _0x5ecdfc["ui"]["searchPh"],
            "allowClear": ""
          },
          "on": {
            "pressEnter": _0x5ecdfc["QueryAlarmList"]
          },
          "model": {
            "value": _0x5ecdfc["keyword"],
            "callback": function (_0x5b8bbb) {
              var _0x595842 = _0x4e204b;
              _0x5ecdfc["keyword"] = _0x5b8bbb;
            },
            "expression": "keyword"
          }
        }), _0x49c4c5("a-button", {
          "on": {
            "click": _0x5ecdfc["resetFilters"]
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["reset"]))]), _0x49c4c5("a-button", {
          "attrs": {
            "type": "primary",
            "loading": _0x5ecdfc["messageShowLoad"]
          },
          "on": {
            "click": _0x5ecdfc["QueryAlarmList"]
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["query"]))])], 0x1), _0x49c4c5("div", {
          "staticClass": "aw-main"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-card aw-list"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-ch"
        }, [_0x49c4c5("b", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["alarmList"]) + " "), _0x49c4c5("span", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["total"]) + " " + _0x5ecdfc["_s"](_0x5ecdfc["filteredAlarms"]["length"]))])])]), _0x49c4c5("a-spin", {
          "attrs": {
            "spinning": _0x5ecdfc["messageShowLoad"],
            "tip": "Loading..."
          }
        }, [_0x49c4c5("table", {
          "staticClass": "aw-table"
        }, [_0x49c4c5("thead", [_0x49c4c5("tr", [_0x49c4c5("th", {
          "staticStyle": {
            "width": "58px"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["colLevel"]))]), _0x49c4c5("th", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["colContent"]))]), _0x49c4c5("th", {
          "staticStyle": {
            "width": "130px"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["colDevice"]))]), _0x49c4c5("th", {
          "staticStyle": {
            "width": "82px"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["colValue"]))]), _0x49c4c5("th", {
          "staticStyle": {
            "width": "130px"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["colTime"]))]), _0x49c4c5("th", {
          "staticStyle": {
            "width": "76px"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["colDuration"]))]), _0x49c4c5("th", {
          "staticStyle": {
            "width": "82px"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["colStatus"]))]), _0x49c4c5("th", {
          "staticStyle": {
            "width": "120px"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["colAction"]))])])]), _0x49c4c5("tbody", [_0x5ecdfc["_l"](_0x5ecdfc["pagedAlarms"], function (_0x3a9085, _0x1440f0) {
          var _0x5e0d24 = _0x4e204b;
          return _0x49c4c5("tr", {
            "key": _0x5ecdfc["rowKey"](_0x3a9085, _0x1440f0),
            "class": {
              "sel": _0x5ecdfc["selectedAlarm"] && _0x5ecdfc["rowKey"](_0x3a9085, _0x1440f0) === _0x5ecdfc["selectedKey"]
            },
            "on": {
              "click": function (_0x3487f1) {
                var _0x21aa7f = _0x5e0d24;
                return _0x5ecdfc["selectAlarm"](_0x3a9085, _0x1440f0);
              }
            }
          }, [_0x49c4c5("td", [_0x49c4c5("span", {
            "staticClass": "aw-lv",
            "class": _0x5ecdfc["levelInfo"](_0x3a9085["AlarmLevel"])["cls"]
          }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["levelInfo"](_0x3a9085["AlarmLevel"])["text"]))])]), _0x49c4c5("td", {
            "staticClass": "aw-ct",
            "attrs": {
              "title": _0x5ecdfc["alarmText"](_0x3a9085)
            }
          }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["alarmText"](_0x3a9085)))]), _0x49c4c5("td", {
            "attrs": {
              "title": _0x3a9085["DeviceName"]
            }
          }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x3a9085["DeviceName"] || "-"))]), _0x49c4c5("td", {
            "staticClass": "aw-val"
          }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["currentValue"](_0x3a9085)))]), _0x49c4c5("td", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["formatTime"](_0x3a9085["HappenTime"])))]), _0x49c4c5("td", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["durationOf"](_0x3a9085["HappenTime"])))]), _0x49c4c5("td", [_0x49c4c5("span", {
            "staticClass": "aw-stt",
            "class": {
              "done": "done" === _0x5ecdfc["statusOf"](_0x3a9085)
            }
          }, [_0x49c4c5("i"), _0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["statusText"](_0x3a9085)))])]), _0x49c4c5("td", ["done" !== _0x5ecdfc["statusOf"](_0x3a9085) ? _0x49c4c5("a", {
            "on": {
              "click": function (_0x485952) {
                var _0x4d500b = _0x5e0d24;
                return _0x485952["stopPropagation"](), _0x5ecdfc["quickClear"](_0x3a9085, _0x485952);
              }
            }
          }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["ack"]))]) : _0x49c4c5("a", {
            "on": {
              "click": function (_0x23ce35) {
                var _0x2b4fe6 = _0x5e0d24;
                return _0x23ce35["stopPropagation"](), _0x5ecdfc["selectAlarm"](_0x3a9085, _0x1440f0);
              }
            }
          }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["detail"]))]), _0x49c4c5("a-divider", {
            "attrs": {
              "type": "vertical"
            }
          }), _0x49c4c5("a-popconfirm", {
            "attrs": {
              "title": _0x5ecdfc["$t"]("alarm.current.AlarmMaskTips")
            },
            "on": {
              "confirm": function (_0x3f702e) {
                var _0x58d237 = _0x5e0d24;
                return _0x5ecdfc["ShieldAlarm"](_0x3a9085, 0x1);
              }
            }
          }, [_0x49c4c5("a-icon", {
            "staticStyle": {
              "color": "red"
            },
            "attrs": {
              "slot": "icon",
              "type": "question-circle-o"
            },
            "slot": "icon"
          }), _0x49c4c5("a", {
            "on": {
              "click": function (_0x3b26da) {
                var _0x42ed21 = _0x5e0d24;
                _0x3b26da["stopPropagation"]();
              }
            }
          }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["shield"]))])], 0x1)], 0x1)]);
        }), _0x5ecdfc["pagedAlarms"]["length"] ? _0x5ecdfc["_e"]() : _0x49c4c5("tr", [_0x49c4c5("td", {
          "staticClass": "aw-empty-row",
          "attrs": {
            "colspan": "8"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["noData"]))])])], 0x2)])]), _0x49c4c5("div", {
          "staticClass": "aw-pager"
        }, [_0x49c4c5("span", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["showing"]) + " " + _0x5ecdfc["_s"](_0x5ecdfc["rangeText"]))]), _0x49c4c5("a-pagination", {
          "attrs": {
            "size": "small",
            "current": _0x5ecdfc["page"],
            "page-size": _0x5ecdfc["pageSize"],
            "total": _0x5ecdfc["filteredAlarms"]["length"],
            "show-size-changer": !0x1
          },
          "on": {
            "change": _0x5ecdfc["onPageChange"]
          }
        })], 0x1)], 0x1)]), _0x49c4c5("a-drawer", {
          "staticClass": "aw-drawer",
          "attrs": {
            "visible": _0x5ecdfc["detailVisible"],
            "width": 0x26c,
            "placement": "right",
            "bodyStyle": {
              "padding": 0x0
            },
            "closable": !0x1
          },
          "on": {
            "close": function (_0xc69f13) {
              var _0x5e967a = _0x4e204b;
              _0x5ecdfc["detailVisible"] = !0x1;
            }
          }
        }, [_0x5ecdfc["selectedAlarm"] ? _0x49c4c5("div", {
          "staticClass": "aw-detail-pop"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-det-h"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-det-t"
        }, [_0x49c4c5("span", {
          "staticClass": "aw-lv",
          "class": _0x5ecdfc["levelInfo"](_0x5ecdfc["selectedAlarm"]["AlarmLevel"])["cls"]
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["levelInfo"](_0x5ecdfc["selectedAlarm"]["AlarmLevel"])["text"]))]), _0x49c4c5("h3", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["alarmText"](_0x5ecdfc["selectedAlarm"])))]), _0x49c4c5("span", {
          "staticClass": "aw-tag-s"
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["statusText"](_0x5ecdfc["selectedAlarm"])))])]), _0x49c4c5("div", {
          "staticClass": "aw-det-sub"
        }, [_0x49c4c5("span", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["alarmNo"]) + " " + _0x5ecdfc["_s"](_0x5ecdfc["selectedAlarm"]["ID"] || _0x5ecdfc["selectedAlarm"]["DataUuid"] || "-"))]), _0x49c4c5("span", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["rule"]) + " " + _0x5ecdfc["_s"](_0x5ecdfc["ruleText"](_0x5ecdfc["selectedAlarm"])))])]), _0x49c4c5("button", {
          "staticClass": "aw-det-close",
          "attrs": {
            "title": _0x5ecdfc["ui"]["close"]
          },
          "on": {
            "click": function (_0x5d6892) {
              _0x5ecdfc["detailVisible"] = !0x1;
            }
          }
        }, [_0x49c4c5("a-icon", {
          "attrs": {
            "type": "close"
          }
        })], 0x1)]), _0x49c4c5("div", {
          "staticClass": "aw-det-body"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-sec"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-sec-t"
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["relatedDevice"]))]), _0x49c4c5("div", {
          "staticClass": "aw-dev"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-dev-ic"
        }, [_0x49c4c5("a-icon", {
          "attrs": {
            "type": "hdd"
          }
        })], 0x1), _0x49c4c5("div", {
          "staticClass": "aw-dev-txt"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-dev-n"
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["selectedAlarm"]["DeviceName"] || "-"))]), _0x49c4c5("div", {
          "staticClass": "aw-dev-m"
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["deviceUuid"]) + " " + _0x5ecdfc["_s"](_0x5ecdfc["selectedAlarm"]["DeviceUuid"] || "-"))])]), _0x49c4c5("div", {
          "staticClass": "aw-dev-st"
        }, [_0x49c4c5("b", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["active"]))]), _0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["dataPoint"]) + " " + _0x5ecdfc["_s"](_0x5ecdfc["selectedAlarm"]["DataUuid"] || "-"))])])]), _0x49c4c5("div", {
          "staticClass": "aw-sec"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-sec-t"
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["trend"]) + " "), _0x49c4c5("em", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["trendTip"]))])]), _0x49c4c5("div", {
          "staticClass": "aw-chart"
        }, [_0x49c4c5("svg", {
          "attrs": {
            "viewBox": "0 0 300 100",
            "preserveAspectRatio": "none"
          }
        }, [_0x49c4c5("defs", [_0x49c4c5("linearGradient", {
          "attrs": {
            "id": "ag",
            "x1": "0",
            "y1": "0",
            "x2": "0",
            "y2": "1"
          }
        }, [_0x49c4c5("stop", {
          "attrs": {
            "offset": "0",
            "stop-color": "#ef4444",
            "stop-opacity": ".25"
          }
        }), _0x49c4c5("stop", {
          "attrs": {
            "offset": "1",
            "stop-color": "#ef4444",
            "stop-opacity": "0"
          }
        })], 0x1)], 0x1), _0x49c4c5("g", {
          "staticStyle": {
            "stroke": "#e8ecf2"
          },
          "attrs": {
            "stroke-width": "1"
          }
        }, [_0x49c4c5("path", {
          "attrs": {
            "d": "M0 22h300M0 50h300M0 78h300"
          }
        })]), _0x49c4c5("path", {
          "attrs": {
            "d": "M28 72 L58 68 L88 62 L118 66 L148 52 L178 44 L208 36 L238 26 L268 18 L300 12 L300 100 L28 100Z",
            "fill": "url(#ag)"
          }
        }), _0x49c4c5("path", {
          "attrs": {
            "d": "M28 72 L58 68 L88 62 L118 66 L148 52 L178 44 L208 36 L238 26 L268 18 L300 12",
            "fill": "none",
            "stroke": "#ef4444",
            "stroke-width": "2"
          }
        }), _0x49c4c5("path", {
          "attrs": {
            "d": "M0 40 H300",
            "stroke": "#f59e0b",
            "stroke-width": "1.5",
            "stroke-dasharray": "5 4"
          }
        }), _0x49c4c5("text", {
          "attrs": {
            "x": "3",
            "y": "36",
            "fill": "#f59e0b",
            "font-size": "9"
          }
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["thresholdLine"]))]), _0x49c4c5("circle", {
          "attrs": {
            "cx": "300",
            "cy": "12",
            "r": "3.5",
            "fill": "#ef4444"
          }
        })])])]), _0x49c4c5("div", {
          "staticClass": "aw-sec"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-sec-t"
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["alarmDetail"]))]), _0x49c4c5("div", {
          "staticClass": "aw-kv"
        }, [_0x49c4c5("div", [_0x49c4c5("span", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["currentValue"]))]), _0x49c4c5("b", {
          "staticClass": "red"
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["currentValue"](_0x5ecdfc["selectedAlarm"])))])]), _0x49c4c5("div", [_0x49c4c5("span", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["firstTime"]))]), _0x49c4c5("b", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["formatTime"](_0x5ecdfc["selectedAlarm"]["HappenTime"])))])]), _0x49c4c5("div", [_0x49c4c5("span", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["duration"]))]), _0x49c4c5("b", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["durationOf"](_0x5ecdfc["selectedAlarm"]["HappenTime"])))])]), _0x49c4c5("div", [_0x49c4c5("span", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["level"]))]), _0x49c4c5("b", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["levelInfo"](_0x5ecdfc["selectedAlarm"]["AlarmLevel"])["text"]))])])])]), _0x49c4c5("div", {
          "staticClass": "aw-sec"
        }, [_0x49c4c5("div", {
          "staticClass": "aw-sec-t"
        }, [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["progress"]))]), _0x49c4c5("div", {
          "staticClass": "aw-tl"
        }, _0x5ecdfc["_l"](_0x5ecdfc["timelineOf"](_0x5ecdfc["selectedAlarm"]), function (_0xf2fe0f, _0x47a270) {
          var _0x19af7f = _0x4e204b;
          return _0x49c4c5("div", {
            "key": _0x47a270,
            "staticClass": "aw-ti",
            "class": _0xf2fe0f["cls"]
          }, [_0x49c4c5("b", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0xf2fe0f["title"]))]), _0x49c4c5("span", [_0x5ecdfc["_v"](_0x5ecdfc["_s"](_0xf2fe0f["desc"]))])]);
        }), 0x0)])]), _0x49c4c5("div", {
          "staticClass": "aw-det-foot"
        }, [_0x49c4c5("a-button", {
          "staticClass": "aw-btn aw-btn-ok",
          "class": {
            "aw-btn-done": "done" === _0x5ecdfc["statusOf"](_0x5ecdfc["selectedAlarm"])
          },
          "attrs": {
            "disabled": "done" === _0x5ecdfc["statusOf"](_0x5ecdfc["selectedAlarm"])
          },
          "on": {
            "click": function (_0x29210) {
              var _0x1e892d = _0x4e204b;
              return _0x5ecdfc["ClearAlarm"](_0x5ecdfc["selectedAlarm"]);
            }
          }
        }, [_0x49c4c5("a-icon", {
          "attrs": {
            "type": "check"
          }
        }), _0x5ecdfc["_v"](_0x5ecdfc["_s"]("done" === _0x5ecdfc["statusOf"](_0x5ecdfc["selectedAlarm"]) ? _0x5ecdfc["ui"]["acked"] : _0x5ecdfc["ui"]["ackFull"]))], 0x1), _0x5ecdfc["canCreateMaintenanceOrder"] ? _0x49c4c5("a-button", {
          "staticClass": "aw-btn aw-btn-pri",
          "attrs": {
            "disabled": !!_0x5ecdfc["selectedAlarm"]["work_order_uuid"]
          },
          "on": {
            "click": function (_0x4f9cde) {
              var _0x38a59f = _0x4e204b;
              return _0x5ecdfc["CreateMaintenanceRepair"](_0x5ecdfc["selectedAlarm"]);
            }
          }
        }, [_0x49c4c5("a-icon", {
          "attrs": {
            "type": "tool"
          }
        }), _0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["createOrder"]))], 0x1) : _0x5ecdfc["_e"](), _0x49c4c5("a-popconfirm", {
          "attrs": {
            "title": _0x5ecdfc["$t"]("alarm.current.AlarmMaskTips")
          },
          "on": {
            "confirm": function (_0x196009) {
              var _0x113ddc = _0x4e204b;
              return _0x5ecdfc["ShieldAlarm"](_0x5ecdfc["selectedAlarm"], 0x1);
            }
          }
        }, [_0x49c4c5("a-icon", {
          "staticStyle": {
            "color": "red"
          },
          "attrs": {
            "slot": "icon",
            "type": "question-circle-o"
          },
          "slot": "icon"
        }), _0x49c4c5("a-button", {
          "staticClass": "aw-btn"
        }, [_0x49c4c5("a-icon", {
          "attrs": {
            "type": "eye-invisible"
          }
        }), _0x5ecdfc["_v"](_0x5ecdfc["_s"](_0x5ecdfc["ui"]["shield"]))], 0x1)], 0x1)], 0x1)]) : _0x5ecdfc["_e"]()])], 0x1);
      }, [], !0x1, null, "ad09d550", null);
    _0x1a93b0["default"] = _0x4b3600["exports"];
  },
  "f7c8": function (_0x31074e, _0x53739c, _0x1a496b) {
    'use strict';

    var _0x5b4974 = a17_0x1a7201;
    _0x1a496b("29b4");
  }
}]);