(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-1ce8e6ca"], {
  "0491": function (arg_1, arg_2, arg_3) {},
  "1fc9": function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9("d7a2");
  },
  "32e4": function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15.d(arg_14, "o", function () {
      return v_18;
    }), arg_15.d(arg_14, "b", function () {
      return v_19;
    }), arg_15.d(arg_14, "s", function () {
      return v_20;
    }), arg_15.d(arg_14, "q", function () {
      return v_21;
    }), arg_15.d(arg_14, "g", function () {
      return v_22;
    }), arg_15.d(arg_14, "m", function () {
      return v_23;
    }), arg_15.d(arg_14, "i", function () {
      return v_24;
    }), arg_15.d(arg_14, "t", function () {
      return v_25;
    }), arg_15.d(arg_14, "d", function () {
      return v_26;
    }), arg_15.d(arg_14, "n", function () {
      return v_27;
    }), arg_15.d(arg_14, "r", function () {
      return v_28;
    }), arg_15.d(arg_14, "j", function () {
      return v_29;
    }), arg_15.d(arg_14, "f", function () {
      return v_30;
    }), arg_15.d(arg_14, "k", function () {
      return v_31;
    }), arg_15.d(arg_14, "h", function () {
      return v_32;
    }), arg_15.d(arg_14, "a", function () {
      return v_33;
    }), arg_15.d(arg_14, "l", function () {
      return v_34;
    }), arg_15.d(arg_14, "v", function () {
      return v_35;
    }), arg_15.d(arg_14, "c", function () {
      return v_36;
    }), arg_15.d(arg_14, "u", function () {
      return v_37;
    }), arg_15.d(arg_14, "p", function () {
      return v_38;
    }), arg_15.d(arg_14, "e", function () {
      return v_39;
    });
    var v_16 = arg_15("7424"),
      v_17 = arg_15("b775"),
      v_18 = function () {
        return Object(v_17.g)(v_16.DATARECIPELIST, v_17.b.POST);
      },
      v_19 = function (arg_67) {
        return Object(v_17.g)(v_16.DATARECIPECREATE, v_17.b.POST, {
          definition: arg_67
        });
      },
      v_20 = function (arg_69, arg_70) {
        return Object(v_17.g)(v_16.DATARECIPESAVE, v_17.b.POST, {
          recipeUuid: arg_69,
          definition: arg_70
        });
      },
      v_21 = function (arg_73) {
        return Object(v_17.g)(v_16.DATARECIPEPUBLISH, v_17.b.POST, {
          recipeUuid: arg_73
        });
      },
      v_22 = function (arg_75, arg_76) {
        return Object(v_17.g)(v_16.DATARECIPEEXECUTE, v_17.b.POST, {
          recipeUuid: arg_75,
          batchNo: arg_76
        });
      },
      v_23 = function (arg_79) {
        return Object(v_17.g)(v_16.DATARECIPEEXECUTIONS, v_17.b.POST, {
          recipeUuid: arg_79
        });
      },
      v_24 = function () {
        return Object(v_17.g)(v_16.DATARECIPECURRENTRUNTIMEGET, v_17.b.POST, {});
      },
      v_25 = function (arg_81, arg_82, arg_83) {
        return Object(v_17.g)(v_16.DATARECIPECURRENTRUNTIMESET, v_17.b.POST, {
          recipeUuids: arg_81,
          recipeNames: arg_82,
          batchNo: arg_83
        });
      },
      v_26 = function (arg_87) {
        return Object(v_17.g)(v_16.DATARECIPEDELETE, v_17.b.POST, {
          recipeUuid: arg_87
        });
      },
      v_27 = function (arg_89) {
        return Object(v_17.g)(v_16.DATARECIPEVERSIONS, v_17.b.POST, {
          recipeUuid: arg_89
        });
      },
      v_28 = function (arg_91, arg_92) {
        return Object(v_17.g)(v_16.DATARECIPEROLLBACK, v_17.b.POST, {
          recipeUuid: arg_91,
          versionUuid: arg_92
        });
      },
      v_29 = function (arg_95, arg_96) {
        return Object(v_17.g)(v_16.DATARECIPEGETEXECUTION, v_17.b.POST, {
          recipeUuid: arg_95,
          executionUuid: arg_96
        });
      },
      v_30 = function () {
        return Object(v_17.g)(v_16.DATARECIPETEMPLATE, v_17.b.POST, {}, {
          responseType: "blob"
        });
      },
      v_31 = function (arg_99) {
        var v_100 = new FormData();
        return v_100.append("file", arg_99), Object(v_17.g)(v_16.DATARECIPEIMPORT, v_17.b.POST, v_100, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        });
      },
      v_32 = function (arg_103, arg_104) {
        return Object(v_17.g)(v_16.DATARECIPEEXPORT, v_17.b.POST, {
          recipeUuid: arg_103,
          versionUuid: arg_104
        }, {
          responseType: "blob"
        });
      },
      v_33 = function (arg_107, arg_108, arg_109, arg_110) {
        return Object(v_17.g)(v_16.DATARECIPEAPPROVE, v_17.b.POST, {
          recipeUuid: arg_107,
          versionUuid: arg_108,
          decision: arg_109,
          comment: arg_110
        });
      },
      v_34 = function (arg_115) {
        return Object(v_17.g)(v_16.DATARECIPEAPPROVALS, v_17.b.POST, {
          recipeUuid: arg_115
        });
      },
      v_35 = function () {
        return Object(v_17.g)(v_16.DATARECIPEVERIFYCHAIN, v_17.b.POST, {});
      },
      v_36 = function (arg_117, arg_118, arg_119, arg_120) {
        return Object(v_17.g)(v_16.DATARECIPESCHEDULECREATE, v_17.b.POST, {
          recipeUuid: arg_117,
          cronExpression: arg_118,
          scheduleName: arg_119,
          batchNo: arg_120
        });
      },
      v_37 = function (arg_125, arg_126, arg_127, arg_128, arg_129) {
        return Object(v_17.g)(v_16.DATARECIPESCHEDULEUPDATE, v_17.b.POST, {
          scheduleUuid: arg_125,
          cronExpression: arg_126,
          scheduleName: arg_127,
          batchNo: arg_128,
          enabled: arg_129
        });
      },
      v_38 = function (arg_135) {
        return Object(v_17.g)(v_16.DATARECIPESCHEDULES, v_17.b.POST, {
          recipeUuid: arg_135
        });
      },
      v_39 = function (arg_137) {
        return Object(v_17.g)(v_16.DATARECIPESCHEDULEDELETE, v_17.b.POST, {
          scheduleUuid: arg_137
        });
      };
  },
  "7a6a": function (arg_139, arg_140, arg_141) {
    'use strict';

    arg_141("0491");
  },
  "7a9d": function (arg_145, arg_146) {
    var v_147 = {
      newRecipe: "新建配方",
      refresh: "刷新",
      edit: "编辑",
      download: "下发",
      records: "下发记录",
      delete: "删除",
      confirmDelete: "确认删除此配方？",
      more: "更多",
      pageTitle: "数据配方",
      parameterCount: "参数数量",
      updatedAt: "更新时间",
      publishedAt: "发布时间",
      published: "已发布",
      draft: "草稿",
      publishedVersion: "发布版本",
      publishedBy: "发布人",
      approvedBy: "审批人",
      triggeredBy: "下发人",
      version: "版本标识",
      versionPlaceholder: "如 V1.0 / 2024Q4-A",
      enterVersion: "请输入版本标识",
      action: "操作",
      editTitle: "编辑配方",
      createTitle: "新建配方",
      name: "配方名称",
      namePlaceholder: "例如：产品 A 标准配方",
      recipeNo: "配方号",
      recipeNoPlaceholder: "如 1001，供组态配方动作按号下发",
      description: "说明",
      optional: "可选",
      sectionBasic: "基础信息",
      sectionExecute: "执行控制",
      sectionApproval: "审批控制",
      stopOnErrorOn: "任一参数失败后中止下发",
      stopOnErrorOff: "失败后继续下发其余参数",
      parameterHint: "按表格顺序写入，可配置超时、重试与回读校验",
      parameters: "配方参数",
      addParameter: "添加参数",
      emptyParameters: "点击“添加参数”选择设备参数",
      parameterName: "参数名称",
      device: "设备",
      variable: "变量",
      setpoint: "设定值",
      unit: "单位",
      minimumValue: "最小值",
      maximumValue: "最大值",
      remove: "移除",
      confirmRemoveParameter: "移除此参数？",
      note: "下发按表格顺序写入参数。开启回读校验时，会等待“回读延时”让设备采集周期刷新后再轮询比对（默认 500ms，留空即用默认值）。",
      pickFeedbackPoint: "选择点位",
      clearFeedback: "清除",
      feedbackDefaultHint: "留空默认回读写入点",
      feedbackDeviceMismatch: "反馈点须与写入点属于同一设备",
      feedbackPointSelected: "反馈点已设置",
      status: "状态",
      total: "参数总数",
      succeeded: "成功",
      failed: "失败",
      startedAt: "开始时间",
      finishedAt: "结束时间",
      success: "成功",
      running: "执行中",
      listFailed: "配方列表加载失败",
      operationFailed: "操作失败",
      selectRealtimeVariable: "请选择设备实时变量",
      parameterAlreadyAdded: "此变量已添加",
      enterName: "请输入配方名称",
      addParameterFirst: "请先添加配方参数",
      missingBinding: "第 {index} 行未绑定设备变量",
      missingSetpoint: "请填写“{name}”的设定值",
      belowMinimum: "“{name}”低于最小值",
      aboveMaximum: "“{name}”高于最大值",
      saved: "草稿已保存，请发布后下发",
      saveFailed: "保存失败",
      downloaded: "配方下发完成",
      downloadFailed: "下发失败，请查看记录",
      recordLoadFailed: "下发记录加载失败",
      deleted: "配方已删除",
      deleteFailed: "删除失败",
      create: "创建配方",
      save: "保存配方",
      versions: "版本记录",
      rollback: "回滚",
      confirmRollback: "确认回滚到此版本？",
      publish: "发布",
      publishSuccess: "发布成功",
      publishFailed: "发布失败",
      publishSameVersion: "版本标识未修改，请先编辑配方更换版本标识后再发布",
      stopOnError: "失败即停",
      executionDetail: "下发详情",
      actualValue: "下发前的值",
      verified: "校验通过",
      verifyNo: "未校验",
      verify: "回读校验",
      feedbackPointKey: "反馈变量",
      tolerance: "容差",
      invalidTolerance: "容差不能为负数",
      verifyDelayMs: "回读延时(ms)",
      invalidVerifyDelay: "回读延时需在 0~5000 毫秒之间",
      timeoutMs: "超时(ms)",
      retryCount: "重试次数",
      invalidTimeout: "超时需在 0~30000 毫秒之间",
      invalidRetry: "重试次数需在 0~5 之间",
      attempts: "尝试次数",
      noVersions: "暂无版本",
      close: "关闭",
      import: "导入 Excel",
      template: "下载模板",
      export: "导出 Excel",
      importSuccess: "导入成功，请核对参数后保存",
      importFailed: "导入失败",
      batchNo: "生产批次号",
      batchNoPlaceholder: "可选，例如 BATCH-2026-001",
      requireApproval: "需要审批",
      requireApprovalHint: "开启后发布需审批通过才能下发",
      approvals: "审批",
      approvalNote: "审批人需具备下发权限；审批会校验版本内容签名",
      noApprovals: "暂无审批记录",
      decision: "结果",
      approvePending: "待审批",
      approveYes: "通过",
      approveNo: "拒绝",
      comment: "意见",
      decidedAt: "审批时间",
      confirmApprove: "确认通过此版本？",
      confirmReject: "确认拒绝此版本？",
      approveSuccess: "审批已记录",
      schedules: "定时下发",
      addSchedule: "新增定时",
      scheduleName: "名称",
      cron: "Cron 表达式",
      cronHint: "请通过下方选项配置；格式为 秒 分 时 日 月 周",
      cronRequired: "请输入 Cron 表达式",
      enabled: "启用",
      lastRun: "上次运行",
      noSchedules: "暂无定时任务",
      confirmDeleteSchedule: "确认删除此定时任务？",
      scheduleSaved: "定时任务已保存",
      scheduleDeleted: "定时任务已删除",
      verifyChain: "审计校验",
      chainTotal: "执行总数",
      chainValid: "校验通过",
      chainIssues: "异常数",
      reason: "异常原因"
    };
    arg_145.exports = {
      messages: {
        CN: {
          recipe: v_147
        },
        US: {
          recipe: Object.assign({}, v_147, {
            newRecipe: "New Recipe",
            refresh: "Refresh",
            edit: "Edit",
            download: "Download",
            records: "Download Records",
            delete: "Delete",
            confirmDelete: "Delete this recipe?",
            more: "More",
            pageTitle: "Data Recipes",
            parameterCount: "Parameters",
            updatedAt: "Updated",
            publishedAt: "Published at",
            published: "Published",
            draft: "Draft",
            publishedVersion: "Version",
            publishedBy: "Published by",
            approvedBy: "Approved by",
            triggeredBy: "Triggered by",
            version: "Version Label",
            versionPlaceholder: "e.g. V1.0 / 2024Q4-A",
            enterVersion: "Enter a version label",
            action: "Action",
            editTitle: "Edit Recipe",
            createTitle: "New Recipe",
            name: "Recipe Name",
            namePlaceholder: "For example: Product A Standard",
            recipeNo: "Recipe No",
            recipeNoPlaceholder: "e.g. 1001, for canvas Recipe actions",
            description: "Description",
            optional: "Optional",
            sectionBasic: "Basic Info",
            sectionExecute: "Execution Control",
            sectionApproval: "Approval Control",
            stopOnErrorOn: "Abort download if any parameter fails",
            stopOnErrorOff: "Continue with remaining parameters on failure",
            parameterHint: "Written in table order; timeout, retry and readback verification are configurable",
            parameters: "Recipe Parameters",
            addParameter: "Add Parameter",
            emptyParameters: "Click “Add Parameter” to select a device point",
            parameterName: "Parameter Name",
            device: "Device",
            variable: "Variable",
            setpoint: "Setpoint",
            unit: "Unit",
            minimumValue: "Minimum",
            maximumValue: "Maximum",
            remove: "Remove",
            confirmRemoveParameter: "Remove this parameter?",
            note: "Values are written in table order. With readback enabled, verification waits the configured delay for the device acquisition cycle, then polls (default 500ms; leave blank to use the default).",
            pickFeedbackPoint: "Select point",
            clearFeedback: "Clear",
            feedbackDefaultHint: "Empty means read back the written point",
            feedbackDeviceMismatch: "Feedback point must belong to the same device as the written point",
            feedbackPointSelected: "Feedback point set",
            status: "Status",
            total: "Total",
            succeeded: "Succeeded",
            failed: "Failed",
            startedAt: "Started",
            finishedAt: "Finished",
            success: "Succeeded",
            running: "Running",
            listFailed: "Failed to load recipes",
            operationFailed: "Operation failed",
            selectRealtimeVariable: "Select a device data point",
            parameterAlreadyAdded: "This point is already added",
            enterName: "Enter a recipe name",
            addParameterFirst: "Add at least one parameter",
            missingBinding: "Row {index} has no device point",
            missingSetpoint: "Enter a setpoint for “{name}”",
            belowMinimum: "“{name}” is below the minimum",
            aboveMaximum: "“{name}” is above the maximum",
            saved: "Draft saved; publish before download",
            saveFailed: "Save failed",
            downloaded: "Recipe downloaded",
            downloadFailed: "Download failed; check records",
            recordLoadFailed: "Failed to load records",
            deleted: "Recipe deleted",
            deleteFailed: "Delete failed",
            create: "Create Recipe",
            save: "Save Recipe",
            versions: "Versions",
            rollback: "Rollback",
            confirmRollback: "Rollback to this version?",
            publish: "Publish",
            publishSuccess: "Published",
            publishFailed: "Publish failed",
            publishSameVersion: "Version label unchanged; edit the recipe and choose a new label before publishing",
            stopOnError: "Stop on error",
            executionDetail: "Download detail",
            actualValue: "Value before download",
            verified: "Verified",
            verifyNo: "Not verified",
            verify: "Readback",
            feedbackPointKey: "Feedback point",
            tolerance: "Tolerance",
            invalidTolerance: "Tolerance cannot be negative",
            verifyDelayMs: "Readback delay (ms)",
            invalidVerifyDelay: "Readback delay must be between 0 and 5000 ms",
            timeoutMs: "Timeout (ms)",
            retryCount: "Retries",
            invalidTimeout: "Timeout must be between 0 and 30000 ms",
            invalidRetry: "Retries must be between 0 and 5",
            attempts: "Attempts",
            noVersions: "No versions",
            close: "Close",
            import: "Import Excel",
            template: "Template",
            export: "Export Excel",
            importSuccess: "Imported; review parameters before saving",
            importFailed: "Import failed",
            batchNo: "Batch No",
            batchNoPlaceholder: "Optional, e.g. BATCH-2026-001",
            requireApproval: "Require approval",
            requireApprovalHint: "When enabled, publishing needs approval before download",
            approvals: "Approvals",
            approvalNote: "Approvers need download permission; approval verifies the version signature",
            noApprovals: "No approval records",
            decision: "Decision",
            approvePending: "Pending",
            approveYes: "Approve",
            approveNo: "Reject",
            comment: "Comment",
            decidedAt: "Decided at",
            confirmApprove: "Approve this version?",
            confirmReject: "Reject this version?",
            approveSuccess: "Approval recorded",
            schedules: "Schedules",
            addSchedule: "Add Schedule",
            scheduleName: "Name",
            cron: "Cron Expression",
            cronHint: "Configure with the options below; format is second minute hour day month weekday",
            cronRequired: "Enter a cron expression",
            enabled: "Enabled",
            lastRun: "Last run",
            noSchedules: "No schedules",
            confirmDeleteSchedule: "Delete this schedule?",
            scheduleSaved: "Schedule saved",
            scheduleDeleted: "Schedule deleted",
            verifyChain: "Audit Check",
            chainTotal: "Total executions",
            chainValid: "Valid",
            chainIssues: "Issues",
            reason: "Reason"
          })
        },
        HK: {
          recipe: Object.assign({}, v_147, {
            newRecipe: "新建配方",
            refresh: "刷新",
            edit: "編輯",
            download: "下發",
            records: "下發記錄",
            delete: "刪除",
            confirmDelete: "確認刪除此配方？",
            more: "更多",
            pageTitle: "數據配方",
            parameterCount: "個參數",
            updatedAt: "更新時間",
            publishedAt: "發佈時間",
            published: "已發佈",
            draft: "草稿",
            publishedVersion: "發佈版本",
            publishedBy: "發佈人",
            approvedBy: "審批人",
            triggeredBy: "下發人",
            version: "版本標識",
            versionPlaceholder: "如 V1.0 / 2024Q4-A",
            enterVersion: "請輸入版本標識",
            action: "操作",
            editTitle: "編輯配方",
            createTitle: "新建配方",
            name: "配方名稱",
            namePlaceholder: "例如：產品 A 標準配方",
            recipeNo: "配方號",
            recipeNoPlaceholder: "如 1001，供組態配方動作按號下發",
            description: "說明",
            optional: "可選",
            parameters: "配方參數",
            addParameter: "新增參數",
            emptyParameters: "點擊「新增參數」選擇設備參數",
            parameterName: "參數名稱",
            device: "設備",
            variable: "變量",
            setpoint: "設定值",
            unit: "單位",
            minimumValue: "最小值",
            maximumValue: "最大值",
            remove: "移除",
            confirmRemoveParameter: "移除此參數？",
            note: "下發按表格順序寫入參數。開啟回讀校驗時，會等待「回讀延時」讓設備採集週期刷新後再輪詢比對（默認 500ms，留空即用默認值）。",
            sectionBasic: "基本資訊",
            sectionExecute: "執行控制",
            sectionApproval: "審批控制",
            stopOnErrorOn: "任一參數失敗後終止下發",
            stopOnErrorOff: "失敗後繼續下發其餘參數",
            parameterHint: "按表格順序寫入，可設定超時、重試與回讀校驗",
            pickFeedbackPoint: "選擇點位",
            clearFeedback: "清除",
            feedbackDefaultHint: "留空默認回讀寫入點",
            feedbackDeviceMismatch: "回饋點須與寫入點屬於同一設備",
            feedbackPointSelected: "回饋點已設置",
            status: "狀態",
            total: "參數總數",
            succeeded: "成功",
            failed: "失敗",
            startedAt: "開始時間",
            finishedAt: "結束時間",
            success: "成功",
            running: "執行中",
            listFailed: "配方列表載入失敗",
            operationFailed: "操作失敗",
            selectRealtimeVariable: "請選擇設備實時變量",
            parameterAlreadyAdded: "此變量已添加",
            enterName: "請輸入配方名稱",
            addParameterFirst: "請先新增配方參數",
            missingBinding: "第 {index} 行未綁定設備變量",
            missingSetpoint: "請填寫「{name}」的設定值",
            belowMinimum: "「{name}」低於最小值",
            aboveMaximum: "「{name}」高於最大值",
            saved: "草稿已保存，請發佈後下發",
            saveFailed: "保存失敗",
            downloaded: "配方下發完成",
            downloadFailed: "下發失敗，請查看記錄",
            recordLoadFailed: "下發記錄載入失敗",
            deleted: "配方已刪除",
            deleteFailed: "刪除失敗",
            create: "建立配方",
            save: "保存配方",
            versions: "版本記錄",
            rollback: "回滾",
            confirmRollback: "確認回滾到此版本？",
            publish: "發佈",
            publishSuccess: "發佈成功",
            publishFailed: "發佈失敗",
            publishSameVersion: "版本標識未修改，請先編輯配方更換版本標識後再發佈",
            stopOnError: "失敗即停",
            executionDetail: "下發詳情",
            actualValue: "下發前的值",
            verified: "校驗通過",
            verifyNo: "未校驗",
            verify: "回讀校驗",
            feedbackPointKey: "回饋變量",
            tolerance: "容差",
            invalidTolerance: "容差不能為負數",
            verifyDelayMs: "回讀延時(ms)",
            invalidVerifyDelay: "回讀延時需在 0~5000 毫秒之間",
            timeoutMs: "超時(ms)",
            retryCount: "重試次數",
            invalidTimeout: "超時需在 0~30000 毫秒之間",
            invalidRetry: "重試次數需在 0~5 之間",
            attempts: "嘗試次數",
            noVersions: "暫無版本",
            close: "關閉",
            import: "匯入 Excel",
            template: "下載模板",
            export: "匯出 Excel",
            importSuccess: "匯入成功，請核對參數後保存",
            importFailed: "匯入失敗",
            batchNo: "生產批次號",
            batchNoPlaceholder: "可選，例如 BATCH-2026-001",
            requireApproval: "需要審批",
            requireApprovalHint: "開啟後發佈需審批通過才能下發",
            approvals: "審批",
            approvalNote: "審批人需具備下發權限；審批會校驗版本內容簽名",
            noApprovals: "暫無審批記錄",
            decision: "結果",
            approvePending: "待審批",
            approveYes: "通過",
            approveNo: "拒絕",
            comment: "意見",
            decidedAt: "審批時間",
            confirmApprove: "確認通過此版本？",
            confirmReject: "確認拒絕此版本？",
            approveSuccess: "審批已記錄",
            schedules: "定時下發",
            addSchedule: "新增定時",
            scheduleName: "名稱",
            cron: "Cron 表達式",
            cronHint: "請透過下方選項設定；格式為 秒 分 時 日 月 周",
            cronRequired: "請輸入 Cron 表達式",
            enabled: "啟用",
            lastRun: "上次運行",
            noSchedules: "暫無定時任務",
            confirmDeleteSchedule: "確認刪除定時任務？",
            scheduleSaved: "定時任務已保存",
            scheduleDeleted: "定時任務已刪除",
            verifyChain: "審計校驗",
            chainTotal: "執行總數",
            chainValid: "校驗通過",
            chainIssues: "異常數",
            reason: "異常原因"
          })
        }
      }
    };
  },
  a790: function (arg_151, arg_152) {
    var v_153 = {
      cronLabel: "重复频率",
      everyMinute: "每分钟",
      everyHour: "每小时",
      daily: "每天",
      weekly: "每周",
      monthly: "每月",
      every: "每隔",
      minutes: "分钟",
      hours: "小时",
      minuteLabel: "分",
      atTime: "执行时间",
      onWeekday: "星期",
      selectWeekday: "选择星期",
      onDayOfMonth: "每月第",
      daySuffix: "日",
      sun: "日",
      mon: "一",
      tue: "二",
      wed: "三",
      thu: "四",
      fri: "五",
      sat: "六",
      expression: "生成表达式",
      formatHint: "格式：秒 分 时 日 月 周（周：0=周日 … 6=周六）"
    };
    arg_151.exports = {
      messages: {
        CN: {
          cronEditor: v_153
        },
        US: {
          cronEditor: Object.assign({}, v_153, {
            cronLabel: "Repeat frequency",
            everyMinute: "Every minute",
            everyHour: "Every hour",
            daily: "Daily",
            weekly: "Weekly",
            monthly: "Monthly",
            every: "Every",
            minutes: "minute(s)",
            hours: "hour(s)",
            minuteLabel: "min",
            atTime: "Execution time",
            onWeekday: "on",
            selectWeekday: "Select weekday(s)",
            onDayOfMonth: "On day",
            daySuffix: "of month",
            sun: "Sun",
            mon: "Mon",
            tue: "Tue",
            wed: "Wed",
            thu: "Thu",
            fri: "Fri",
            sat: "Sat",
            expression: "Generated expression",
            formatHint: "Format: second minute hour day month weekday (0=Sun..6=Sat)"
          })
        },
        HK: {
          cronEditor: Object.assign({}, v_153, {
            cronLabel: "重複頻率",
            everyMinute: "每分鐘",
            everyHour: "每小時",
            daily: "每天",
            weekly: "每週",
            monthly: "每月",
            every: "每隔",
            minutes: "分鐘",
            hours: "小時",
            minuteLabel: "分",
            atTime: "執行時間",
            onWeekday: "星期",
            selectWeekday: "選擇星期",
            onDayOfMonth: "每月第",
            daySuffix: "日",
            sun: "日",
            mon: "一",
            tue: "二",
            wed: "三",
            thu: "四",
            fri: "五",
            sat: "六",
            expression: "生成表達式",
            formatHint: "格式：秒 分 時 日 月 周（周：0=週日 … 6=週六）"
          })
        }
      }
    };
  },
  d061: function (arg_157, arg_158, arg_159) {
    'use strict';

    arg_159.r(arg_158), arg_159("a4d3"), arg_159("e01a"), arg_159("b0c0"), arg_159("498a");
    var v_160 = arg_159("c7eb"),
      v_161 = arg_159("1da1"),
      v_162 = (arg_159("d9e2"), arg_159("99af"), arg_159("4de4"), arg_159("d81d"), arg_159("14d9"), arg_159("e9c4"), arg_159("a9e3"), arg_159("b64b"), arg_159("d3b7"), arg_159("ac1f"), arg_159("3ca3"), arg_159("5319"), arg_159("0643"), arg_159("2382"), arg_159("4e3e"), arg_159("a573"), arg_159("9a9a"), arg_159("159b"), arg_159("ddb0"), arg_159("2b3d"), arg_159("bf19"), arg_159("9861"), arg_159("88a7"), arg_159("271a"), arg_159("5494"), arg_159("a2db0")),
      v_163 = arg_159("3835"),
      v_164 = arg_159("2909"),
      v_165 = (arg_159("caad"), arg_159("a15b"), arg_159("fb6a"), arg_159("4e82"), arg_159("00b4"), arg_159("2532"), arg_159("4d90"), arg_159("1276"), arg_159("2ca0"), arg_159("c1df")),
      v_166 = arg_159.n(v_165),
      v_167 = {
        name: "CronEditor",
        i18n: arg_159("a790"),
        props: {
          value: {
            type: String,
            default: ""
          }
        },
        data: function () {
          return {
            mode: "day",
            minuteStep: 5,
            hourStep: 1,
            atMinute: 0,
            timeValue: v_166()("09:00", "HH:mm"),
            weekdays: [1],
            monthDay: 1,
            internalUpdate: !1
          };
        },
        computed: {
          modeOptions: function () {
            return [{
              value: "minute",
              label: "everyMinute"
            }, {
              value: "hour",
              label: "everyHour"
            }, {
              value: "day",
              label: "daily"
            }, {
              value: "week",
              label: "weekly"
            }, {
              value: "month",
              label: "monthly"
            }];
          },
          weekdayOptions: function () {
            return [{
              value: 0,
              label: "sun"
            }, {
              value: 1,
              label: "mon"
            }, {
              value: 2,
              label: "tue"
            }, {
              value: 3,
              label: "wed"
            }, {
              value: 4,
              label: "thu"
            }, {
              value: 5,
              label: "fri"
            }, {
              value: 6,
              label: "sat"
            }];
          },
          hhmm: function () {
            var v_191 = this.timeValue ? v_166()(this.timeValue) : v_166()("09:00", "HH:mm");
            return {
              h: v_191.hour(),
              m: v_191.minute()
            };
          },
          expression: function () {
            var v_193 = this.hhmm,
              v_194 = v_193.h,
              v_195 = v_193.m;
            switch (this.mode) {
              case "minute":
                return "0 */".concat(this.minuteStep, " * * * *");
              case "hour":
                return "0 ".concat(this.atMinute, " */").concat(this.hourStep, " * * *");
              case "day":
                return "0 ".concat(v_195, " ").concat(v_194, " * * *");
              case "week":
                var v_196 = this.weekdays && this.weekdays.length ? Object(v_164.a)(this.weekdays).sort(function (arg_201, arg_202) {
                  return arg_201 - arg_202;
                }).join(",") : "*";
                return "0 ".concat(v_195, " ").concat(v_194, " * * ").concat(v_196);
              case "month":
                return "0 ".concat(v_195, " ").concat(v_194, " ").concat(this.monthDay, " * *");
              default:
                return "";
            }
          }
        },
        watch: {
          value: {
            immediate: !0,
            handler: function (arg_205) {
              !this.internalUpdate && arg_205 && this.applyExpression(arg_205);
            }
          },
          expression: function (arg_207) {
            var v_208 = this;
            this.internalUpdate || (this.internalUpdate = !0, this.$emit("input", arg_207), this.$nextTick(function () {
              v_208.internalUpdate = !1;
            }));
          }
        },
        methods: {
          onModeChange: function (arg_211) {
            this.mode = arg_211;
          },
          applyExpression: function (arg_213) {
            var v_214 = String(arg_213).trim().split(/\s+/);
            if (!(v_214.length < 5 || v_214.length > 6)) {
              var v_215 = 6 === v_214.length ? v_214 : ["0"].concat(Object(v_164.a)(v_214)),
                v_216 = Object(v_163.a)(v_215, 6),
                v_217 = v_216[0],
                v_218 = v_216[1],
                v_219 = v_216[2],
                v_220 = v_216[3],
                v_221 = v_216[4],
                v_222 = v_216[5],
                v_223 = v_166()("".concat(String(v_219).padStart(2, "0"), ":").concat(String(v_218).padStart(2, "0")), "HH:mm");
              v_223.isValid() && (this.timeValue = v_223);
              var v_224 = v_222 || "*";
              if ("*" !== v_224 && !v_224.includes("/") && /^[\d,?-]+$/.test(v_224)) {
                var v_225 = v_224.split(",").map(Number).filter(function (arg_245) {
                  return arg_245 >= 0 && arg_245 <= 6;
                });
                if (v_225.length) return this.mode = "week", void (this.weekdays = v_225);
              }
              if ("*" === v_221 && "*" === v_217) {
                if ("*" !== v_220) {
                  var v_226 = Number(v_220);
                  if (v_226 >= 1 && v_226 <= 31) return this.mode = "month", void (this.monthDay = v_226);
                }
                if (v_218.startsWith("*/")) {
                  var v_227 = Number(v_218.slice(2));
                  if (v_227 >= 1 && v_227 <= 59) return this.mode = "minute", void (this.minuteStep = v_227);
                }
                if (v_219.startsWith("*/")) {
                  var v_228 = Number(v_219.slice(2));
                  if (v_228 >= 1 && v_228 <= 23) return this.mode = "hour", this.hourStep = v_228, void (this.atMinute = Number(v_218) || 0);
                }
                this.mode = "day";
              }
            }
          }
        }
      },
      v_168 = (arg_159("7a6a"), arg_159("2877")),
      v_169 = Object(v_168.a)(v_167, function () {
        var v_247 = this,
          v_248 = v_247._self._c;
        return v_248("div", {
          staticClass: "cron-editor"
        }, [v_248("a-form-item", {
          attrs: {
            label: v_247.$t("cronEditor.cronLabel"),
            required: ""
          }
        }, [v_248("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_247.mode
          },
          on: {
            change: v_247.onModeChange
          }
        }, v_247._l(v_247.modeOptions, function (arg_251) {
          return v_248("a-select-option", {
            key: arg_251.value,
            attrs: {
              value: arg_251.value
            }
          }, [v_247._v(v_247._s(v_247.$t("cronEditor." + arg_251.label)))]);
        }), 1)], 1), "minute" === v_247.mode ? v_248("a-form-item", {
          attrs: {
            label: v_247.$t("cronEditor.every")
          }
        }, [v_248("a-row", {
          attrs: {
            gutter: 8
          }
        }, [v_248("a-col", {
          attrs: {
            span: 12
          }
        }, [v_248("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 59
          },
          model: {
            value: v_247.minuteStep,
            callback: function (arg_253) {
              v_247.minuteStep = arg_253;
            },
            expression: "minuteStep"
          }
        })], 1), v_248("a-col", {
          staticClass: "cron-static",
          attrs: {
            span: 12
          }
        }, [v_247._v(v_247._s(v_247.$t("cronEditor.minutes")))])], 1)], 1) : "hour" === v_247.mode ? v_248("a-form-item", {
          attrs: {
            label: v_247.$t("cronEditor.every")
          }
        }, [v_248("a-row", {
          attrs: {
            gutter: 8
          }
        }, [v_248("a-col", {
          attrs: {
            span: 8
          }
        }, [v_248("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 23
          },
          model: {
            value: v_247.hourStep,
            callback: function (arg_255) {
              v_247.hourStep = arg_255;
            },
            expression: "hourStep"
          }
        })], 1), v_248("a-col", {
          staticClass: "cron-static",
          attrs: {
            span: 4
          }
        }, [v_247._v(v_247._s(v_247.$t("cronEditor.hours")))]), v_248("a-col", {
          attrs: {
            span: 8
          }
        }, [v_248("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 0,
            max: 59
          },
          model: {
            value: v_247.atMinute,
            callback: function (arg_257) {
              v_247.atMinute = arg_257;
            },
            expression: "atMinute"
          }
        })], 1), v_248("a-col", {
          staticClass: "cron-static",
          attrs: {
            span: 4
          }
        }, [v_247._v(v_247._s(v_247.$t("cronEditor.minuteLabel")))])], 1)], 1) : "day" === v_247.mode || "week" === v_247.mode ? v_248("a-form-item", {
          attrs: {
            label: v_247.$t("cronEditor.atTime")
          }
        }, [v_248("a-time-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            format: "HH:mm"
          },
          model: {
            value: v_247.timeValue,
            callback: function (arg_259) {
              v_247.timeValue = arg_259;
            },
            expression: "timeValue"
          }
        })], 1) : v_247._e(), "week" === v_247.mode ? v_248("a-form-item", {
          attrs: {
            label: v_247.$t("cronEditor.onWeekday")
          }
        }, [v_248("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            mode: "multiple",
            placeholder: v_247.$t("cronEditor.selectWeekday")
          },
          model: {
            value: v_247.weekdays,
            callback: function (arg_261) {
              v_247.weekdays = arg_261;
            },
            expression: "weekdays"
          }
        }, v_247._l(v_247.weekdayOptions, function (arg_263) {
          return v_248("a-select-option", {
            key: arg_263.value,
            attrs: {
              value: arg_263.value
            }
          }, [v_247._v(v_247._s(v_247.$t("cronEditor." + arg_263.label)))]);
        }), 1)], 1) : "month" === v_247.mode ? v_248("a-form-item", {
          attrs: {
            label: v_247.$t("cronEditor.onDayOfMonth")
          }
        }, [v_248("a-row", {
          attrs: {
            gutter: 8
          }
        }, [v_248("a-col", {
          attrs: {
            span: 12
          }
        }, [v_248("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 31
          },
          model: {
            value: v_247.monthDay,
            callback: function (arg_265) {
              v_247.monthDay = arg_265;
            },
            expression: "monthDay"
          }
        })], 1), v_248("a-col", {
          staticClass: "cron-static",
          attrs: {
            span: 12
          }
        }, [v_247._v(v_247._s(v_247.$t("cronEditor.daySuffix")))])], 1)], 1) : v_247._e(), "month" === v_247.mode ? v_248("a-form-item", {
          attrs: {
            label: v_247.$t("cronEditor.atTime")
          }
        }, [v_248("a-time-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            format: "HH:mm"
          },
          model: {
            value: v_247.timeValue,
            callback: function (arg_267) {
              v_247.timeValue = arg_267;
            },
            expression: "timeValue"
          }
        })], 1) : v_247._e(), v_248("a-form-item", [v_248("div", {
          staticClass: "cron-preview"
        }, [v_248("span", {
          staticClass: "cron-preview-label"
        }, [v_247._v(v_247._s(v_247.$t("cronEditor.expression")) + "：")]), v_248("code", [v_247._v(v_247._s(v_247.expression))]), v_248("div", {
          staticClass: "cron-format-hint"
        }, [v_247._v(v_247._s(v_247.$t("cronEditor.formatHint")))])])])], 1);
      }, [], !1, null, "13964f68", null).exports,
      v_170 = arg_159("32e4"),
      v_171 = arg_159("cf45"),
      v_172 = {
        name: "DataRecipeManager",
        i18n: arg_159("7a9d"),
        components: {
          deviceDataModel: v_162.a,
          cronEditor: v_169
        },
        data: function () {
          return {
            loading: !1,
            saving: !1,
            recipes: [],
            editorVisible: !1,
            editing: !1,
            editingUuid: "",
            draft: {
              name: "",
              recipeNo: "",
              description: "",
              version: "",
              stopOnError: !0,
              requireApproval: !1,
              items: []
            },
            feedbackTarget: null,
            executionVisible: !1,
            executionLoading: !1,
            executions: [],
            currentExecutionRecipe: null,
            versionVisible: !1,
            versionLoading: !1,
            versions: [],
            currentVersionRecipe: null,
            detailVisible: !1,
            detailLoading: !1,
            details: [],
            batchVisible: !1,
            downloadBatchNo: "",
            currentDownloadRecipe: null,
            approvalVisible: !1,
            approvalLoading: !1,
            approvals: [],
            currentApprovalRecipe: null,
            scheduleVisible: !1,
            scheduleLoading: !1,
            schedules: [],
            currentScheduleRecipe: null,
            scheduleEditorVisible: !1,
            scheduleSaving: !1,
            scheduleDraft: {
              name: "",
              cronExpression: "",
              batchNo: ""
            },
            chainVisible: !1,
            chainReport: {},
            recipeColumns: [{
              title: this.$t("recipe.name"),
              dataIndex: "name",
              key: "name",
              width: 200
            }, {
              title: this.$t("recipe.recipeNo"),
              dataIndex: "recipeNo",
              key: "recipeNo",
              width: 110
            }, {
              title: this.$t("recipe.status"),
              dataIndex: "status",
              key: "status",
              scopedSlots: {
                customRender: "status"
              },
              width: 100
            }, {
              title: this.$t("recipe.parameterCount"),
              key: "parameterCount",
              scopedSlots: {
                customRender: "parameterCount"
              },
              width: 110
            }, {
              title: this.$t("recipe.publishedVersion"),
              dataIndex: "publishedVersion",
              key: "publishedVersion",
              width: 100
            }, {
              title: this.$t("recipe.updatedAt"),
              dataIndex: "updatedAt",
              key: "updatedAt",
              scopedSlots: {
                customRender: "updatedAt"
              },
              width: 190
            }, {
              title: this.$t("recipe.action"),
              key: "actions",
              scopedSlots: {
                customRender: "recipeActions"
              },
              width: 300
            }],
            parameterColumns: [{
              title: this.$t("recipe.parameterName"),
              key: "parameterName",
              scopedSlots: {
                customRender: "parameterName"
              },
              width: 150
            }, {
              title: this.$t("recipe.device"),
              key: "deviceName",
              scopedSlots: {
                customRender: "deviceName"
              },
              width: 150
            }, {
              title: this.$t("recipe.variable"),
              key: "dataName",
              scopedSlots: {
                customRender: "dataName"
              },
              width: 150
            }, {
              title: this.$t("recipe.setpoint"),
              key: "setpoint",
              scopedSlots: {
                customRender: "setpoint"
              },
              width: 130
            }, {
              title: this.$t("recipe.unit"),
              key: "unit",
              scopedSlots: {
                customRender: "unit"
              },
              width: 90
            }, {
              title: this.$t("recipe.minimumValue"),
              key: "minimumValue",
              scopedSlots: {
                customRender: "minimumValue"
              },
              width: 100
            }, {
              title: this.$t("recipe.maximumValue"),
              key: "maximumValue",
              scopedSlots: {
                customRender: "maximumValue"
              },
              width: 100
            }, {
              title: this.$t("recipe.verify"),
              key: "verify",
              scopedSlots: {
                customRender: "verify"
              },
              width: 90
            }, {
              title: this.$t("recipe.feedbackPointKey"),
              key: "feedbackPointKey",
              scopedSlots: {
                customRender: "feedbackPointKey"
              },
              width: 150
            }, {
              title: this.$t("recipe.tolerance"),
              key: "tolerance",
              scopedSlots: {
                customRender: "tolerance"
              },
              width: 90
            }, {
              title: this.$t("recipe.verifyDelayMs"),
              key: "verifyDelayMs",
              scopedSlots: {
                customRender: "verifyDelayMs"
              },
              width: 110
            }, {
              title: this.$t("recipe.timeoutMs"),
              key: "timeoutMs",
              scopedSlots: {
                customRender: "timeoutMs"
              },
              width: 110
            }, {
              title: this.$t("recipe.retryCount"),
              key: "retryCount",
              scopedSlots: {
                customRender: "retryCount"
              },
              width: 90
            }, {
              title: this.$t("recipe.action"),
              key: "actions",
              scopedSlots: {
                customRender: "parameterActions"
              },
              width: 90
            }],
            executionColumns: [{
              title: this.$t("recipe.status"),
              dataIndex: "status",
              key: "status",
              scopedSlots: {
                customRender: "executionStatus"
              },
              width: 100
            }, {
              title: this.$t("recipe.batchNo"),
              dataIndex: "batchNo",
              key: "batchNo",
              scopedSlots: {
                customRender: "executionBatchNo"
              }
            }, {
              title: this.$t("recipe.total"),
              dataIndex: "total",
              key: "total",
              width: 90
            }, {
              title: this.$t("recipe.succeeded"),
              dataIndex: "succeeded",
              key: "succeeded",
              width: 70
            }, {
              title: this.$t("recipe.failed"),
              dataIndex: "failed",
              key: "failed",
              width: 70
            }, {
              title: this.$t("recipe.startedAt"),
              dataIndex: "startedAt",
              key: "startedAt",
              scopedSlots: {
                customRender: "startedAt"
              }
            }, {
              title: this.$t("recipe.finishedAt"),
              dataIndex: "finishedAt",
              key: "finishedAt",
              scopedSlots: {
                customRender: "finishedAt"
              }
            }, {
              title: this.$t("recipe.action"),
              key: "actions",
              scopedSlots: {
                customRender: "executionActions"
              },
              width: 110
            }],
            versionColumns: [{
              title: this.$t("recipe.version"),
              dataIndex: "version",
              key: "version",
              width: 90
            }, {
              title: this.$t("recipe.publishedAt"),
              dataIndex: "publishedAt",
              key: "publishedAt",
              scopedSlots: {
                customRender: "versionPublishedAt"
              }
            }, {
              title: this.$t("recipe.publishedBy"),
              dataIndex: "publishedByName",
              key: "publishedBy",
              scopedSlots: {
                customRender: "versionPublisher"
              }
            }, {
              title: this.$t("recipe.action"),
              key: "actions",
              scopedSlots: {
                customRender: "versionActions"
              },
              width: 120
            }],
            detailColumns: [{
              title: this.$t("recipe.device"),
              dataIndex: "deviceKey",
              key: "deviceKey",
              scopedSlots: {
                customRender: "detailDevice"
              }
            }, {
              title: this.$t("recipe.variable"),
              dataIndex: "pointKey",
              key: "pointKey",
              scopedSlots: {
                customRender: "detailPoint"
              }
            }, {
              title: this.$t("recipe.setpoint"),
              dataIndex: "value",
              key: "value"
            }, {
              title: this.$t("recipe.actualValue"),
              dataIndex: "actualValue",
              key: "actualValue"
            }, {
              title: this.$t("recipe.verified"),
              dataIndex: "verified",
              key: "verified",
              scopedSlots: {
                customRender: "verifiedRender"
              }
            }, {
              title: this.$t("recipe.attempts"),
              dataIndex: "attempts",
              key: "attempts",
              scopedSlots: {
                customRender: "attemptsRender"
              },
              width: 90
            }, {
              title: this.$t("recipe.status"),
              dataIndex: "success",
              key: "success",
              scopedSlots: {
                customRender: "itemSuccessRender"
              },
              width: 90
            }],
            approvalColumns: [{
              title: this.$t("recipe.version"),
              dataIndex: "version",
              key: "version",
              scopedSlots: {
                customRender: "approvalVersion"
              }
            }, {
              title: this.$t("recipe.decision"),
              dataIndex: "decision",
              key: "decision",
              scopedSlots: {
                customRender: "decisionRender"
              },
              width: 100
            }, {
              title: this.$t("recipe.approvedBy"),
              dataIndex: "approvedByName",
              key: "approvedBy",
              scopedSlots: {
                customRender: "approvalApprover"
              }
            }, {
              title: this.$t("recipe.comment"),
              dataIndex: "comment",
              key: "comment"
            }, {
              title: this.$t("recipe.decidedAt"),
              dataIndex: "decidedAt",
              key: "decidedAt",
              scopedSlots: {
                customRender: "decidedAtRender"
              }
            }, {
              title: this.$t("recipe.action"),
              key: "actions",
              scopedSlots: {
                customRender: "approvalActions"
              },
              width: 160
            }],
            scheduleColumns: [{
              title: this.$t("recipe.scheduleName"),
              dataIndex: "name",
              key: "name"
            }, {
              title: this.$t("recipe.cron"),
              dataIndex: "cronExpression",
              key: "cronExpression"
            }, {
              title: this.$t("recipe.batchNo"),
              dataIndex: "batchNo",
              key: "batchNo"
            }, {
              title: this.$t("recipe.enabled"),
              dataIndex: "enabled",
              key: "enabled",
              scopedSlots: {
                customRender: "enabledRender"
              },
              width: 90
            }, {
              title: this.$t("recipe.lastRun"),
              dataIndex: "lastRunAt",
              key: "lastRunAt",
              scopedSlots: {
                customRender: "lastRunRender"
              }
            }, {
              title: this.$t("recipe.action"),
              key: "actions",
              scopedSlots: {
                customRender: "scheduleActions"
              },
              width: 90
            }],
            chainColumns: [{
              title: this.$t("recipe.executionDetail"),
              dataIndex: "executionUuid",
              key: "executionUuid"
            }, {
              title: this.$t("recipe.reason"),
              dataIndex: "reason",
              key: "reason"
            }]
          };
        },
        mounted: function () {
          this.loadRecipes();
        },
        methods: {
          loadRecipes: function () {
            var v_269 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_271() {
              var v_272, v_273, v_274;
              return Object(v_160.a)().wrap(function (arg_279) {
                for (;;) switch (arg_279.prev = arg_279.next) {
                  case 0:
                    return v_269.loading = !0, arg_279.prev = 1, arg_279.next = 4, Object(v_170.o)();
                  case 4:
                    if (v_272 = arg_279.sent, (v_273 = v_272 && v_272.data ? v_272.data : v_272) && (0 === v_273.code || 200 === v_273.code)) {
                      arg_279.next = 8;
                      break;
                    }
                    throw new Error(v_273 && v_273.msg || v_269.$t("recipe.listFailed"));
                  case 8:
                    v_274 = Array.isArray(v_273.data) ? v_273.data : Array.isArray(v_273.list) ? v_273.list : [], v_269.recipes = v_274.map(v_269.normalizeRecipe), arg_279.next = 16;
                    break;
                  case 12:
                    arg_279.prev = 12, arg_279.t0 = arg_279.catch(1), v_269.recipes = [], v_269.$message.error(arg_279.t0.message || v_269.$t("recipe.listFailed"));
                  case 16:
                    return arg_279.prev = 16, v_269.loading = !1, arg_279.finish(16);
                  case 19:
                  case "end":
                    return arg_279.stop();
                }
              }, v_271, null, [[1, 12, 16, 19]]);
            }))();
          },
          normalizeRecipe: function (arg_281) {
            var v_282 = arg_281 || {},
              v_283 = v_282.draft || v_282.Draft || {};
            if ("string" == typeof v_283) try {
              v_283 = JSON.parse(v_283);
            } catch (v_291) {
              v_283 = {};
            }
            var v_284 = Array.isArray(v_283.items) ? v_283.items : Array.isArray(v_283.Items) ? v_283.Items : [],
              v_285 = v_282.recipeNo || v_282.RecipeNo || v_283.recipeNo || v_283.RecipeNo || "";
            return Object.assign({}, v_282, {
              uuid: v_282.uuid || v_282.UUID || v_282.RecipeUuid || v_282.recipeUuid,
              name: v_282.name || v_282.Name || "",
              recipeNo: v_285,
              description: v_282.description || v_282.Description || "",
              status: void 0 !== v_282.status ? v_282.status : v_282.Status || 0,
              publishedVersion: void 0 !== v_282.publishedVersion ? v_282.publishedVersion : v_282.PublishedVersion || 0,
              requireApproval: void 0 !== v_282.requireApproval ? !!v_282.requireApproval : !!v_282.RequireApproval,
              approvalStatus: void 0 !== v_282.approvalStatus ? v_282.approvalStatus : v_282.ApprovalStatus || 0,
              updatedAt: v_282.updatedAt || v_282.UpdatedAt,
              draft: Object.assign({}, v_283, {
                recipeNo: v_285,
                version: v_283.version || v_283.Version || v_282.publishedVersion || v_282.PublishedVersion || "",
                requireApproval: void 0 !== v_283.requireApproval ? !!v_283.requireApproval : !!v_282.RequireApproval,
                batchNo: v_283.batchNo || "",
                items: v_284.map(this.normalizeItem)
              })
            });
          },
          normalizeItem: function (arg_293, arg_294) {
            var v_295 = arg_293 || {};
            return Object.assign({}, v_295, {
              _key: v_295._key || "".concat(v_295.deviceKey || v_295.DeviceKey || v_295.deviceUuid || v_295.DeviceUuid || "point", "-").concat(v_295.pointKey || v_295.PointKey || arg_294, "-").concat(arg_294),
              parameterName: v_295.parameterName || v_295.ParameterName || v_295.dataName || v_295.DataName || "",
              deviceName: v_295.deviceName || v_295.DeviceName || "",
              deviceKey: v_295.deviceKey || v_295.DeviceKey || v_295.deviceUuid || v_295.DeviceUuid || "",
              dataName: v_295.dataName || v_295.DataName || v_295.pointKey || v_295.PointKey || "",
              pointKey: v_295.pointKey || v_295.PointKey || v_295.dataUuid || v_295.DataUuid || "",
              value: void 0 !== v_295.value ? v_295.value : v_295.Value || "",
              unit: v_295.unit || v_295.Unit || "",
              minimumValue: v_295.minimumValue || v_295.MinimumValue || "",
              maximumValue: v_295.maximumValue || v_295.MaximumValue || "",
              verify: void 0 !== v_295.verify ? !!v_295.verify : !!v_295.Verify,
              feedbackPointKey: v_295.feedbackPointKey || v_295.FeedbackPointKey || "",
              feedbackName: v_295.feedbackName || "",
              tolerance: void 0 !== v_295.tolerance ? v_295.tolerance : v_295.Tolerance || 0,
              verifyDelayMs: Number(v_295.verifyDelayMs || v_295.VerifyDelayMs || 500),
              timeoutMs: Number(v_295.timeoutMs || v_295.TimeoutMs || 1000),
              retryCount: Number(v_295.retryCount || v_295.RetryCount || 1),
              order: v_295.order || v_295.Order || arg_294 + 1
            });
          },
          openCreate: function () {
            this.editing = !1, this.editingUuid = "", this.draft = {
              name: "",
              recipeNo: "",
              description: "",
              version: "",
              stopOnError: !0,
              requireApproval: !1,
              items: []
            }, this.editorVisible = !0;
          },
          openEdit: function (arg_299) {
            this.editing = !0, this.editingUuid = arg_299.uuid, this.draft = Object.assign({
              name: "",
              recipeNo: "",
              description: "",
              version: "",
              stopOnError: !0,
              requireApproval: !1,
              items: []
            }, JSON.parse(JSON.stringify(arg_299.draft || {}))), this.draft.items = (this.draft.items || []).map(this.normalizeItem), this.editorVisible = !0;
          },
          closeEditor: function () {
            this.saving || (this.editorVisible = !1);
          },
          openPointPicker: function () {
            this.feedbackTarget = null, this.$refs.deviceDataModel.showDataModal();
          },
          pickFeedbackPoint: function (arg_301) {
            this.feedbackTarget = arg_301, this.$refs.deviceDataModel.showDataModal();
          },
          clearFeedbackPoint: function (arg_303) {
            arg_303.feedbackPointKey = "", arg_303.feedbackName = "";
          },
          onPointSelected: function (arg_305) {
            if (arg_305 && -1 === arg_305.DeviceType && arg_305.DeviceSN && arg_305.uuid) {
              if (this.feedbackTarget) {
                var v_306 = this.feedbackTarget;
                return this.feedbackTarget = null, arg_305.DeviceSN !== v_306.deviceKey ? void this.$message.error(this.$t("recipe.feedbackDeviceMismatch")) : (this.$set(v_306, "feedbackPointKey", arg_305.uuid), this.$set(v_306, "feedbackName", arg_305.name), void this.$message.success(this.$t("recipe.feedbackPointSelected")));
              }
              this.draft.items.some(function (arg_309) {
                return arg_309.deviceKey === arg_305.DeviceSN && arg_309.pointKey === arg_305.uuid;
              }) ? this.$message.warning(this.$t("recipe.parameterAlreadyAdded")) : this.draft.items.push(this.normalizeItem({
                parameterName: arg_305.name,
                deviceName: arg_305.DeviceName,
                deviceKey: arg_305.DeviceSN,
                dataName: arg_305.name,
                pointKey: arg_305.uuid,
                unit: arg_305.unit || "",
                value: "",
                tolerance: 0,
                verify: !1,
                verifyDelayMs: 500,
                timeoutMs: 1000,
                retryCount: 1
              }, this.draft.items.length));
            } else this.$message.error(this.$t("recipe.selectRealtimeVariable"));
          },
          removeParameter: function (arg_311) {
            this.draft.items = this.draft.items.filter(function (arg_313) {
              return arg_313._key !== arg_311._key;
            }), this.draft.items.forEach(function (arg_315, arg_316) {
              arg_315.order = arg_316 + 1;
            });
          },
          validateDraft: function () {
            var v_319 = this;
            if (!this.draft.name.trim()) throw new Error(this.$t("recipe.enterName"));
            if (!String(this.draft.version || "").trim()) throw new Error(this.$t("recipe.enterVersion"));
            if (!this.draft.items.length) throw new Error(this.$t("recipe.addParameterFirst"));
            this.draft.items.forEach(function (arg_321, arg_322) {
              if (!arg_321.deviceKey || !arg_321.pointKey) throw new Error(v_319.$t("recipe.missingBinding", {
                index: arg_322 + 1
              }));
              if ("" === arg_321.value || null === arg_321.value || void 0 === arg_321.value) throw new Error(v_319.$t("recipe.missingSetpoint", {
                name: arg_321.parameterName || arg_321.dataName
              }));
              if ("" !== arg_321.minimumValue && Number(arg_321.value) < Number(arg_321.minimumValue)) throw new Error(v_319.$t("recipe.belowMinimum", {
                name: arg_321.parameterName
              }));
              if ("" !== arg_321.maximumValue && Number(arg_321.value) > Number(arg_321.maximumValue)) throw new Error(v_319.$t("recipe.aboveMaximum", {
                name: arg_321.parameterName
              }));
              if (Number(arg_321.tolerance || 0) < 0) throw new Error(v_319.$t("recipe.invalidTolerance"));
              if (Number(arg_321.verifyDelayMs || 0) < 0 || Number(arg_321.verifyDelayMs || 0) > 5000) throw new Error(v_319.$t("recipe.invalidVerifyDelay"));
              if (Number(arg_321.timeoutMs || 0) < 0 || Number(arg_321.timeoutMs || 0) > 30000) throw new Error(v_319.$t("recipe.invalidTimeout"));
              if (Number(arg_321.retryCount || 0) < 0 || Number(arg_321.retryCount || 0) > 5) throw new Error(v_319.$t("recipe.invalidRetry"));
            });
          },
          ensureSuccess: function (arg_325) {
            var v_326 = arg_325 && arg_325.data ? arg_325.data : arg_325;
            if (!v_326 || 0 !== v_326.code && 200 !== v_326.code) throw new Error(v_326 && v_326.msg || this.$t("recipe.operationFailed"));
            return v_326;
          },
          saveRecipe: function () {
            var v_329 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_331() {
              var v_332, v_333, v_334;
              return Object(v_160.a)().wrap(function (arg_339) {
                for (;;) switch (arg_339.prev = arg_339.next) {
                  case 0:
                    arg_339.prev = 0, v_329.validateDraft(), arg_339.next = 8;
                    break;
                  case 4:
                    return arg_339.prev = 4, arg_339.t0 = arg_339.catch(0), v_329.$message.error(arg_339.t0.message), arg_339.abrupt("return");
                  case 8:
                    if (v_332 = {
                      name: v_329.draft.name.trim(),
                      recipeNo: String(v_329.draft.recipeNo || "").trim(),
                      description: v_329.draft.description,
                      version: String(v_329.draft.version || "").trim(),
                      stopOnError: v_329.draft.stopOnError,
                      requireApproval: !!v_329.draft.requireApproval,
                      batchNo: v_329.draft.batchNo || "",
                      items: v_329.draft.items.map(function (arg_341, arg_342) {
                        return {
                          parameterName: arg_341.parameterName || arg_341.dataName,
                          deviceName: arg_341.deviceName,
                          dataName: arg_341.dataName,
                          deviceKey: arg_341.deviceKey,
                          pointKey: arg_341.pointKey,
                          value: String(arg_341.value),
                          unit: arg_341.unit,
                          minimumValue: arg_341.minimumValue,
                          maximumValue: arg_341.maximumValue,
                          verify: !!arg_341.verify,
                          feedbackPointKey: arg_341.feedbackPointKey,
                          tolerance: Number(arg_341.tolerance || 0),
                          verifyDelayMs: Number(arg_341.verifyDelayMs || 0),
                          timeoutMs: Number(arg_341.timeoutMs || 0),
                          retryCount: Number(arg_341.retryCount || 0),
                          order: arg_342 + 1
                        };
                      })
                    }, v_329.saving = !0, arg_339.prev = 10, !v_329.editing) {
                      arg_339.next = 17;
                      break;
                    }
                    return arg_339.next = 14, Object(v_170.s)(v_329.editingUuid, v_332);
                  case 14:
                    arg_339.t1 = arg_339.sent, arg_339.next = 20;
                    break;
                  case 17:
                    return arg_339.next = 19, Object(v_170.b)(v_332);
                  case 19:
                    arg_339.t1 = arg_339.sent;
                  case 20:
                    return v_333 = arg_339.t1, v_334 = v_329.ensureSuccess(v_333), v_329.$message.success(v_334 && v_334.msg || v_329.$t("recipe.saved")), v_329.editorVisible = !1, arg_339.next = 26, v_329.loadRecipes();
                  case 26:
                    arg_339.next = 31;
                    break;
                  case 28:
                    arg_339.prev = 28, arg_339.t2 = arg_339.catch(10), v_329.$message.error(arg_339.t2.message || v_329.$t("recipe.saveFailed"));
                  case 31:
                    return arg_339.prev = 31, v_329.saving = !1, arg_339.finish(31);
                  case 34:
                  case "end":
                    return arg_339.stop();
                }
              }, v_331, null, [[0, 4], [10, 28, 31, 34]]);
            }))();
          },
          publish: function (arg_345) {
            var v_346 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_349() {
              var v_350;
              return Object(v_160.a)().wrap(function (arg_353) {
                for (;;) switch (arg_353.prev = arg_353.next) {
                  case 0:
                    if (!(v_350 = arg_345.draft && arg_345.draft.version) || String(v_350) !== String(arg_345.publishedVersion || "")) {
                      arg_353.next = 4;
                      break;
                    }
                    return v_346.$message.warning(v_346.$t("recipe.publishSameVersion")), arg_353.abrupt("return");
                  case 4:
                    return arg_353.prev = 4, arg_353.t0 = v_346, arg_353.next = 8, Object(v_170.q)(arg_345.uuid);
                  case 8:
                    return arg_353.t1 = arg_353.sent, arg_353.t0.ensureSuccess.call(arg_353.t0, arg_353.t1), v_346.$message.success(v_346.$t("recipe.publishSuccess")), arg_353.next = 13, v_346.loadRecipes();
                  case 13:
                    arg_353.next = 18;
                    break;
                  case 15:
                    arg_353.prev = 15, arg_353.t2 = arg_353.catch(4), v_346.$message.error(arg_353.t2.message || v_346.$t("recipe.publishFailed"));
                  case 18:
                  case "end":
                    return arg_353.stop();
                }
              }, v_349, null, [[4, 15]]);
            }))();
          },
          download: function (arg_355) {
            this.currentDownloadRecipe = arg_355, this.downloadBatchNo = arg_355.draft && arg_355.draft.batchNo || "", this.batchVisible = !0;
          },
          confirmDownload: function () {
            var v_357 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_359() {
              var v_360, v_361;
              return Object(v_160.a)().wrap(function (arg_365) {
                for (;;) switch (arg_365.prev = arg_365.next) {
                  case 0:
                    if (v_357.currentDownloadRecipe) {
                      arg_365.next = 2;
                      break;
                    }
                    return arg_365.abrupt("return");
                  case 2:
                    return v_360 = v_357.currentDownloadRecipe, v_357.batchVisible = !1, arg_365.prev = 4, arg_365.t0 = v_357, arg_365.next = 8, Object(v_170.g)(v_360.uuid, v_357.downloadBatchNo);
                  case 8:
                    return arg_365.t1 = arg_365.sent, v_361 = arg_365.t0.ensureSuccess.call(arg_365.t0, arg_365.t1).data, v_357.$message[v_361 && v_361.failed ? "warning" : "success"](v_361 && v_361.failed ? v_357.$t("recipe.downloadFailed") : v_357.$t("recipe.downloaded")), arg_365.next = 13, v_357.loadRecipes();
                  case 13:
                    arg_365.next = 18;
                    break;
                  case 15:
                    arg_365.prev = 15, arg_365.t2 = arg_365.catch(4), v_357.$message.error(arg_365.t2.message || v_357.$t("recipe.downloadFailed"));
                  case 18:
                  case "end":
                    return arg_365.stop();
                }
              }, v_359, null, [[4, 15]]);
            }))();
          },
          showExecutions: function (arg_367) {
            var v_368 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_371() {
              return Object(v_160.a)().wrap(function (arg_373) {
                for (;;) switch (arg_373.prev = arg_373.next) {
                  case 0:
                    return v_368.currentExecutionRecipe = arg_367, v_368.executionVisible = !0, v_368.executionLoading = !0, arg_373.prev = 3, arg_373.t1 = v_368, arg_373.next = 7, Object(v_170.m)(arg_367.uuid);
                  case 7:
                    if (arg_373.t2 = arg_373.sent, arg_373.t0 = arg_373.t1.ensureSuccess.call(arg_373.t1, arg_373.t2).data, arg_373.t0) {
                      arg_373.next = 11;
                      break;
                    }
                    arg_373.t0 = [];
                  case 11:
                    v_368.executions = arg_373.t0, arg_373.next = 17;
                    break;
                  case 14:
                    arg_373.prev = 14, arg_373.t3 = arg_373.catch(3), v_368.$message.error(arg_373.t3.message || v_368.$t("recipe.recordLoadFailed"));
                  case 17:
                    return arg_373.prev = 17, v_368.executionLoading = !1, arg_373.finish(17);
                  case 20:
                  case "end":
                    return arg_373.stop();
                }
              }, v_371, null, [[3, 14, 17, 20]]);
            }))();
          },
          showExecutionDetail: function (arg_375) {
            var v_376 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_379() {
              var v_380;
              return Object(v_160.a)().wrap(function (arg_383) {
                for (;;) switch (arg_383.prev = arg_383.next) {
                  case 0:
                    if (v_376.currentExecutionRecipe) {
                      arg_383.next = 2;
                      break;
                    }
                    return arg_383.abrupt("return");
                  case 2:
                    return v_376.detailVisible = !0, v_376.detailLoading = !0, arg_383.prev = 4, arg_383.t0 = v_376, arg_383.next = 8, Object(v_170.j)(v_376.currentExecutionRecipe.uuid, arg_375.uuid);
                  case 8:
                    arg_383.t1 = arg_383.sent, v_380 = arg_383.t0.ensureSuccess.call(arg_383.t0, arg_383.t1), v_376.details = v_380.data && v_380.data.items ? v_380.data.items : [], arg_383.next = 17;
                    break;
                  case 13:
                    arg_383.prev = 13, arg_383.t2 = arg_383.catch(4), v_376.details = [], v_376.$message.error(arg_383.t2.message || v_376.$t("recipe.recordLoadFailed"));
                  case 17:
                    return arg_383.prev = 17, v_376.detailLoading = !1, arg_383.finish(17);
                  case 20:
                  case "end":
                    return arg_383.stop();
                }
              }, v_379, null, [[4, 13, 17, 20]]);
            }))();
          },
          showVersions: function (arg_385) {
            var v_386 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_389() {
              var v_390;
              return Object(v_160.a)().wrap(function (arg_393) {
                for (;;) switch (arg_393.prev = arg_393.next) {
                  case 0:
                    return v_386.currentVersionRecipe = arg_385, v_386.versionVisible = !0, v_386.versionLoading = !0, arg_393.prev = 3, arg_393.t0 = v_386, arg_393.next = 7, Object(v_170.n)(arg_385.uuid);
                  case 7:
                    arg_393.t1 = arg_393.sent, v_390 = arg_393.t0.ensureSuccess.call(arg_393.t0, arg_393.t1), v_386.versions = v_390.data || [], arg_393.next = 16;
                    break;
                  case 12:
                    arg_393.prev = 12, arg_393.t2 = arg_393.catch(3), v_386.versions = [], v_386.$message.error(arg_393.t2.message || v_386.$t("recipe.listFailed"));
                  case 16:
                    return arg_393.prev = 16, v_386.versionLoading = !1, arg_393.finish(16);
                  case 19:
                  case "end":
                    return arg_393.stop();
                }
              }, v_389, null, [[3, 12, 16, 19]]);
            }))();
          },
          rollback: function (arg_395) {
            var v_396 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_399() {
              return Object(v_160.a)().wrap(function (arg_401) {
                for (;;) switch (arg_401.prev = arg_401.next) {
                  case 0:
                    if (v_396.currentVersionRecipe) {
                      arg_401.next = 2;
                      break;
                    }
                    return arg_401.abrupt("return");
                  case 2:
                    return arg_401.prev = 2, arg_401.t0 = v_396, arg_401.next = 6, Object(v_170.r)(v_396.currentVersionRecipe.uuid, arg_395.uuid);
                  case 6:
                    return arg_401.t1 = arg_401.sent, arg_401.t0.ensureSuccess.call(arg_401.t0, arg_401.t1), v_396.$message.success(v_396.$t("recipe.rollback") + " " + v_396.$t("recipe.publishSuccess")), v_396.versionVisible = !1, arg_401.next = 12, v_396.loadRecipes();
                  case 12:
                    arg_401.next = 17;
                    break;
                  case 14:
                    arg_401.prev = 14, arg_401.t2 = arg_401.catch(2), v_396.$message.error(arg_401.t2.message || v_396.$t("recipe.operationFailed"));
                  case 17:
                  case "end":
                    return arg_401.stop();
                }
              }, v_399, null, [[2, 14]]);
            }))();
          },
          saveBlob: function (arg_403, arg_404) {
            var v_405 = arg_403 && void 0 !== arg_403.data ? arg_403.data : arg_403,
              v_406 = v_405 instanceof Blob ? v_405 : new Blob([v_405]),
              v_407 = URL.createObjectURL(v_406),
              v_408 = document.createElement("a");
            v_408.href = v_407, v_408.download = arg_404, document.body.appendChild(v_408), v_408.click(), document.body.removeChild(v_408), URL.revokeObjectURL(v_407);
          },
          downloadTemplate: function () {
            var v_415 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_417() {
              var v_418;
              return Object(v_160.a)().wrap(function (arg_421) {
                for (;;) switch (arg_421.prev = arg_421.next) {
                  case 0:
                    return arg_421.prev = 0, arg_421.next = 3, Object(v_170.f)();
                  case 3:
                    v_418 = arg_421.sent, v_415.saveBlob(v_418, "recipe-template.xlsx"), arg_421.next = 10;
                    break;
                  case 7:
                    arg_421.prev = 7, arg_421.t0 = arg_421.catch(0), v_415.$message.error(arg_421.t0.message || v_415.$t("recipe.operationFailed"));
                  case 10:
                  case "end":
                    return arg_421.stop();
                }
              }, v_417, null, [[0, 7]]);
            }))();
          },
          openImport: function () {
            this.$refs.excelInput.value = "", this.$refs.excelInput.click();
          },
          onImportFile: function (arg_423) {
            var v_424 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_427() {
              var v_428, v_429, v_430, v_431;
              return Object(v_160.a)().wrap(function (arg_437) {
                for (;;) switch (arg_437.prev = arg_437.next) {
                  case 0:
                    if (v_428 = arg_423.target.files && arg_423.target.files[0]) {
                      arg_437.next = 3;
                      break;
                    }
                    return arg_437.abrupt("return");
                  case 3:
                    return arg_437.prev = 3, arg_437.t0 = v_424, arg_437.next = 7, Object(v_170.k)(v_428);
                  case 7:
                    arg_437.t1 = arg_437.sent, v_429 = arg_437.t0.ensureSuccess.call(arg_437.t0, arg_437.t1), v_430 = v_429.data || {}, v_431 = v_430.definition || {}, v_424.editing = !1, v_424.editingUuid = "", v_424.draft = Object.assign({
                      name: "",
                      recipeNo: "",
                      description: "",
                      version: "",
                      stopOnError: !0,
                      requireApproval: !1,
                      items: []
                    }, {
                      name: v_431.name || v_428.name.replace(/\.xlsx$/i, ""),
                      recipeNo: v_431.recipeNo || "",
                      description: v_431.description || "",
                      version: "",
                      requireApproval: !1,
                      batchNo: v_430.batchNo || "",
                      items: (v_431.items || []).map(v_424.normalizeItem)
                    }), v_424.editorVisible = !0, v_424.$message.success(v_424.$t("recipe.importSuccess")), arg_437.next = 21;
                    break;
                  case 18:
                    arg_437.prev = 18, arg_437.t2 = arg_437.catch(3), v_424.$message.error(arg_437.t2.message || v_424.$t("recipe.importFailed"));
                  case 21:
                  case "end":
                    return arg_437.stop();
                }
              }, v_427, null, [[3, 18]]);
            }))();
          },
          exportRecipe: function (arg_439) {
            var v_440 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_443() {
              var v_444;
              return Object(v_160.a)().wrap(function (arg_447) {
                for (;;) switch (arg_447.prev = arg_447.next) {
                  case 0:
                    return arg_447.prev = 0, arg_447.next = 3, Object(v_170.h)(arg_439.uuid);
                  case 3:
                    v_444 = arg_447.sent, v_440.saveBlob(v_444, "recipe-" + arg_439.uuid + ".xlsx"), arg_447.next = 10;
                    break;
                  case 7:
                    arg_447.prev = 7, arg_447.t0 = arg_447.catch(0), v_440.$message.error(arg_447.t0.message || v_440.$t("recipe.operationFailed"));
                  case 10:
                  case "end":
                    return arg_447.stop();
                }
              }, v_443, null, [[0, 7]]);
            }))();
          },
          showChainReport: function () {
            var v_449 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_451() {
              return Object(v_160.a)().wrap(function (arg_453) {
                for (;;) switch (arg_453.prev = arg_453.next) {
                  case 0:
                    return v_449.chainVisible = !0, v_449.chainReport = {}, arg_453.prev = 2, arg_453.t1 = v_449, arg_453.next = 6, Object(v_170.v)();
                  case 6:
                    if (arg_453.t2 = arg_453.sent, arg_453.t0 = arg_453.t1.ensureSuccess.call(arg_453.t1, arg_453.t2).data, arg_453.t0) {
                      arg_453.next = 10;
                      break;
                    }
                    arg_453.t0 = {};
                  case 10:
                    v_449.chainReport = arg_453.t0, arg_453.next = 16;
                    break;
                  case 13:
                    arg_453.prev = 13, arg_453.t3 = arg_453.catch(2), v_449.$message.error(arg_453.t3.message || v_449.$t("recipe.operationFailed"));
                  case 16:
                  case "end":
                    return arg_453.stop();
                }
              }, v_451, null, [[2, 13]]);
            }))();
          },
          showApprovals: function (arg_455) {
            var v_456 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_459() {
              return Object(v_160.a)().wrap(function (arg_461) {
                for (;;) switch (arg_461.prev = arg_461.next) {
                  case 0:
                    return v_456.currentApprovalRecipe = arg_455, v_456.approvalVisible = !0, v_456.approvalLoading = !0, arg_461.prev = 3, arg_461.t1 = v_456, arg_461.next = 7, Object(v_170.l)(arg_455.uuid);
                  case 7:
                    if (arg_461.t2 = arg_461.sent, arg_461.t0 = arg_461.t1.ensureSuccess.call(arg_461.t1, arg_461.t2).data, arg_461.t0) {
                      arg_461.next = 11;
                      break;
                    }
                    arg_461.t0 = [];
                  case 11:
                    v_456.approvals = arg_461.t0, arg_461.next = 18;
                    break;
                  case 14:
                    arg_461.prev = 14, arg_461.t3 = arg_461.catch(3), v_456.approvals = [], v_456.$message.error(arg_461.t3.message || v_456.$t("recipe.operationFailed"));
                  case 18:
                    return arg_461.prev = 18, v_456.approvalLoading = !1, arg_461.finish(18);
                  case 21:
                  case "end":
                    return arg_461.stop();
                }
              }, v_459, null, [[3, 14, 18, 21]]);
            }))();
          },
          decideApproval: function (arg_463, arg_464) {
            var v_465 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_469() {
              return Object(v_160.a)().wrap(function (arg_471) {
                for (;;) switch (arg_471.prev = arg_471.next) {
                  case 0:
                    if (v_465.currentApprovalRecipe) {
                      arg_471.next = 2;
                      break;
                    }
                    return arg_471.abrupt("return");
                  case 2:
                    return arg_471.prev = 2, arg_471.t0 = v_465, arg_471.next = 6, Object(v_170.a)(v_465.currentApprovalRecipe.uuid, arg_463.versionUuid, arg_464, "");
                  case 6:
                    return arg_471.t1 = arg_471.sent, arg_471.t0.ensureSuccess.call(arg_471.t0, arg_471.t1), v_465.$message.success(v_465.$t("recipe.approveSuccess")), arg_471.t3 = v_465, arg_471.next = 12, Object(v_170.l)(v_465.currentApprovalRecipe.uuid);
                  case 12:
                    if (arg_471.t4 = arg_471.sent, arg_471.t2 = arg_471.t3.ensureSuccess.call(arg_471.t3, arg_471.t4).data, arg_471.t2) {
                      arg_471.next = 16;
                      break;
                    }
                    arg_471.t2 = [];
                  case 16:
                    return v_465.approvals = arg_471.t2, arg_471.next = 19, v_465.loadRecipes();
                  case 19:
                    arg_471.next = 24;
                    break;
                  case 21:
                    arg_471.prev = 21, arg_471.t5 = arg_471.catch(2), v_465.$message.error(arg_471.t5.message || v_465.$t("recipe.operationFailed"));
                  case 24:
                  case "end":
                    return arg_471.stop();
                }
              }, v_469, null, [[2, 21]]);
            }))();
          },
          showSchedules: function (arg_473) {
            var v_474 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_477() {
              return Object(v_160.a)().wrap(function (arg_479) {
                for (;;) switch (arg_479.prev = arg_479.next) {
                  case 0:
                    return v_474.currentScheduleRecipe = arg_473, v_474.scheduleVisible = !0, arg_479.next = 4, v_474.refreshSchedules();
                  case 4:
                  case "end":
                    return arg_479.stop();
                }
              }, v_477);
            }))();
          },
          refreshSchedules: function () {
            var v_481 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_483() {
              return Object(v_160.a)().wrap(function (arg_485) {
                for (;;) switch (arg_485.prev = arg_485.next) {
                  case 0:
                    if (v_481.currentScheduleRecipe) {
                      arg_485.next = 2;
                      break;
                    }
                    return arg_485.abrupt("return");
                  case 2:
                    return v_481.scheduleLoading = !0, arg_485.prev = 3, arg_485.t1 = v_481, arg_485.next = 7, Object(v_170.p)(v_481.currentScheduleRecipe.uuid);
                  case 7:
                    if (arg_485.t2 = arg_485.sent, arg_485.t0 = arg_485.t1.ensureSuccess.call(arg_485.t1, arg_485.t2).data, arg_485.t0) {
                      arg_485.next = 11;
                      break;
                    }
                    arg_485.t0 = [];
                  case 11:
                    v_481.schedules = arg_485.t0, arg_485.next = 18;
                    break;
                  case 14:
                    arg_485.prev = 14, arg_485.t3 = arg_485.catch(3), v_481.schedules = [], v_481.$message.error(arg_485.t3.message || v_481.$t("recipe.operationFailed"));
                  case 18:
                    return arg_485.prev = 18, v_481.scheduleLoading = !1, arg_485.finish(18);
                  case 21:
                  case "end":
                    return arg_485.stop();
                }
              }, v_483, null, [[3, 14, 18, 21]]);
            }))();
          },
          openScheduleCreate: function () {
            this.scheduleDraft = {
              name: "",
              cronExpression: "0 0 9 * * *",
              batchNo: ""
            }, this.scheduleEditorVisible = !0;
          },
          saveSchedule: function () {
            var v_487 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_489() {
              return Object(v_160.a)().wrap(function (arg_491) {
                for (;;) switch (arg_491.prev = arg_491.next) {
                  case 0:
                    if (v_487.currentScheduleRecipe) {
                      arg_491.next = 2;
                      break;
                    }
                    return arg_491.abrupt("return");
                  case 2:
                    if (v_487.scheduleDraft.cronExpression) {
                      arg_491.next = 5;
                      break;
                    }
                    return v_487.$message.error(v_487.$t("recipe.cronRequired")), arg_491.abrupt("return");
                  case 5:
                    return v_487.scheduleSaving = !0, arg_491.prev = 6, arg_491.t0 = v_487, arg_491.next = 10, Object(v_170.c)(v_487.currentScheduleRecipe.uuid, v_487.scheduleDraft.cronExpression, v_487.scheduleDraft.name, v_487.scheduleDraft.batchNo);
                  case 10:
                    return arg_491.t1 = arg_491.sent, arg_491.t0.ensureSuccess.call(arg_491.t0, arg_491.t1), v_487.$message.success(v_487.$t("recipe.scheduleSaved")), v_487.scheduleEditorVisible = !1, arg_491.next = 16, v_487.refreshSchedules();
                  case 16:
                    arg_491.next = 21;
                    break;
                  case 18:
                    arg_491.prev = 18, arg_491.t2 = arg_491.catch(6), v_487.$message.error(arg_491.t2.message || v_487.$t("recipe.operationFailed"));
                  case 21:
                    return arg_491.prev = 21, v_487.scheduleSaving = !1, arg_491.finish(21);
                  case 24:
                  case "end":
                    return arg_491.stop();
                }
              }, v_489, null, [[6, 18, 21, 24]]);
            }))();
          },
          toggleSchedule: function (arg_493, arg_494) {
            var v_495 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_499() {
              return Object(v_160.a)().wrap(function (arg_501) {
                for (;;) switch (arg_501.prev = arg_501.next) {
                  case 0:
                    return arg_501.prev = 0, arg_501.t0 = v_495, arg_501.next = 4, Object(v_170.u)(arg_493.uuid, arg_493.cronExpression, arg_493.name, arg_493.batchNo, arg_494);
                  case 4:
                    return arg_501.t1 = arg_501.sent, arg_501.t0.ensureSuccess.call(arg_501.t0, arg_501.t1), arg_501.next = 8, v_495.refreshSchedules();
                  case 8:
                    arg_501.next = 13;
                    break;
                  case 10:
                    arg_501.prev = 10, arg_501.t2 = arg_501.catch(0), v_495.$message.error(arg_501.t2.message || v_495.$t("recipe.operationFailed"));
                  case 13:
                  case "end":
                    return arg_501.stop();
                }
              }, v_499, null, [[0, 10]]);
            }))();
          },
          removeSchedule: function (arg_503) {
            var v_504 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_507() {
              return Object(v_160.a)().wrap(function (arg_509) {
                for (;;) switch (arg_509.prev = arg_509.next) {
                  case 0:
                    return arg_509.prev = 0, arg_509.t0 = v_504, arg_509.next = 4, Object(v_170.e)(arg_503.uuid);
                  case 4:
                    return arg_509.t1 = arg_509.sent, arg_509.t0.ensureSuccess.call(arg_509.t0, arg_509.t1), v_504.$message.success(v_504.$t("recipe.scheduleDeleted")), arg_509.next = 9, v_504.refreshSchedules();
                  case 9:
                    arg_509.next = 14;
                    break;
                  case 11:
                    arg_509.prev = 11, arg_509.t2 = arg_509.catch(0), v_504.$message.error(arg_509.t2.message || v_504.$t("recipe.operationFailed"));
                  case 14:
                  case "end":
                    return arg_509.stop();
                }
              }, v_507, null, [[0, 11]]);
            }))();
          },
          recipeVerifyLabel: function (arg_511) {
            return arg_511.value ? arg_511.verified ? this.$t("recipe.verified") : this.$t("recipe.verifyNo") : "-";
          },
          statusText: function (arg_513) {
            return 1 === arg_513 ? this.$t("recipe.published") : 5 === arg_513 ? this.$t("recipe.approvePending") : 2 === arg_513 ? this.$t("recipe.failed") : 4 === arg_513 ? this.$t("recipe.running") : this.$t("recipe.draft");
          },
          statusColor: function (arg_515) {
            return 1 === arg_515 ? "green" : 2 === arg_515 ? "red" : 5 === arg_515 ? "blue" : 4 === arg_515 ? "cyan" : "orange";
          },
          executionStatus: function (arg_517) {
            return 3 === arg_517 ? this.$t("recipe.success") : 2 === arg_517 ? this.$t("recipe.failed") : this.$t("recipe.running");
          },
          formatDate: function (arg_519) {
            return arg_519 ? Object(v_171.a)(arg_519, "yyyy-MM-dd hh:mm:ss") : "-";
          },
          confirmRemove: function (arg_521) {
            var v_522 = this;
            this.$confirm({
              title: this.$t("recipe.confirmDelete"),
              okType: "danger",
              okText: this.$t("recipe.delete"),
              cancelText: this.$t("recipe.close"),
              onOk: function () {
                return v_522.remove(arg_521);
              }
            });
          },
          remove: function (arg_525) {
            var v_526 = this;
            return Object(v_161.a)(Object(v_160.a)().mark(function v_529() {
              return Object(v_160.a)().wrap(function (arg_531) {
                for (;;) switch (arg_531.prev = arg_531.next) {
                  case 0:
                    return arg_531.prev = 0, arg_531.t0 = v_526, arg_531.next = 4, Object(v_170.d)(arg_525.uuid);
                  case 4:
                    return arg_531.t1 = arg_531.sent, arg_531.t0.ensureSuccess.call(arg_531.t0, arg_531.t1), v_526.$message.success(v_526.$t("recipe.deleted")), arg_531.next = 9, v_526.loadRecipes();
                  case 9:
                    arg_531.next = 14;
                    break;
                  case 11:
                    arg_531.prev = 11, arg_531.t2 = arg_531.catch(0), v_526.$message.error(arg_531.t2.message || v_526.$t("recipe.deleteFailed"));
                  case 14:
                  case "end":
                    return arg_531.stop();
                }
              }, v_529, null, [[0, 11]]);
            }))();
          }
        }
      },
      v_173 = (arg_159("1fc9"), Object(v_168.a)(v_172, function () {
        var v_533 = this,
          v_534 = v_533._self._c;
        return v_534("div", {
          staticClass: "recipe-page"
        }, [v_534("a-card", {
          staticClass: "recipe-list-card"
        }, [v_534("span", {
          staticClass: "card-title",
          attrs: {
            slot: "title"
          },
          slot: "title"
        }, [v_534("a-icon", {
          attrs: {
            type: "appstore"
          }
        }), v_533._v(v_533._s(v_533.$t("recipe.pageTitle")))], 1), v_534("div", {
          staticClass: "recipe-toolbar"
        }, [v_534("a-button", {
          attrs: {
            type: "primary",
            icon: "plus"
          },
          on: {
            click: v_533.openCreate
          }
        }, [v_533._v(v_533._s(v_533.$t("recipe.newRecipe")))]), v_534("span", {
          staticClass: "toolbar-divider"
        }), v_534("a-button", {
          attrs: {
            icon: "upload"
          },
          on: {
            click: v_533.openImport
          }
        }, [v_533._v(v_533._s(v_533.$t("recipe.import")))]), v_534("a-button", {
          attrs: {
            icon: "download"
          },
          on: {
            click: v_533.downloadTemplate
          }
        }, [v_533._v(v_533._s(v_533.$t("recipe.template")))]), v_534("span", {
          staticClass: "toolbar-divider"
        }), v_534("a-button", {
          attrs: {
            icon: "safety-certificate"
          },
          on: {
            click: v_533.showChainReport
          }
        }, [v_533._v(v_533._s(v_533.$t("recipe.verifyChain")))]), v_534("a-button", {
          attrs: {
            icon: "reload",
            loading: v_533.loading
          },
          on: {
            click: v_533.loadRecipes
          }
        }, [v_533._v(v_533._s(v_533.$t("recipe.refresh")))])], 1), v_534("input", {
          ref: "excelInput",
          staticStyle: {
            display: "none"
          },
          attrs: {
            type: "file",
            accept: ".xlsx"
          },
          on: {
            change: v_533.onImportFile
          }
        }), v_534("a-table", {
          attrs: {
            "row-key": "uuid",
            columns: v_533.recipeColumns,
            "data-source": v_533.recipes,
            loading: v_533.loading,
            pagination: {
              pageSize: 10,
              showSizeChanger: !0
            },
            bordered: ""
          },
          scopedSlots: v_533._u([{
            key: "status",
            fn: function (arg_537) {
              return [v_534("a-tag", {
                attrs: {
                  color: v_533.statusColor(arg_537)
                }
              }, [v_533._v(v_533._s(v_533.statusText(arg_537)))])];
            }
          }, {
            key: "parameterCount",
            fn: function (arg_539, arg_540) {
              return [v_533._v(v_533._s(arg_540.draft.items.length))];
            }
          }, {
            key: "updatedAt",
            fn: function (arg_543) {
              return [v_533._v(v_533._s(v_533.formatDate(arg_543)))];
            }
          }, {
            key: "recipeActions",
            fn: function (arg_545, arg_546) {
              return [v_534("span", {
                staticClass: "recipe-actions"
              }, [v_534("a-button", {
                attrs: {
                  type: "link",
                  icon: "edit"
                },
                on: {
                  click: function (arg_549) {
                    return v_533.openEdit(arg_546);
                  }
                }
              }, [v_533._v(v_533._s(v_533.$t("recipe.edit")))]), 0 === arg_546.status ? v_534("a-button", {
                attrs: {
                  type: "link",
                  icon: "upload"
                },
                on: {
                  click: function (arg_551) {
                    return v_533.publish(arg_546);
                  }
                }
              }, [v_533._v(v_533._s(v_533.$t("recipe.publish")))]) : v_533._e(), v_534("a-button", {
                attrs: {
                  type: "link",
                  icon: "download"
                },
                on: {
                  click: function (arg_553) {
                    return v_533.download(arg_546);
                  }
                }
              }, [v_533._v(v_533._s(v_533.$t("recipe.download")))]), v_534("a-dropdown", [v_534("a-button", {
                attrs: {
                  type: "link",
                  icon: "ellipsis"
                }
              }, [v_533._v(v_533._s(v_533.$t("recipe.more")))]), v_534("a-menu", {
                attrs: {
                  slot: "overlay"
                },
                slot: "overlay"
              }, [v_534("a-menu-item", {
                key: "records",
                on: {
                  click: function (arg_555) {
                    return v_533.showExecutions(arg_546);
                  }
                }
              }, [v_534("a-icon", {
                attrs: {
                  type: "history"
                }
              }), v_533._v(v_533._s(v_533.$t("recipe.records")))], 1), v_534("a-menu-item", {
                key: "versions",
                on: {
                  click: function (arg_557) {
                    return v_533.showVersions(arg_546);
                  }
                }
              }, [v_534("a-icon", {
                attrs: {
                  type: "branches"
                }
              }), v_533._v(v_533._s(v_533.$t("recipe.versions")))], 1), v_534("a-menu-item", {
                key: "export",
                on: {
                  click: function (arg_559) {
                    return v_533.exportRecipe(arg_546);
                  }
                }
              }, [v_534("a-icon", {
                attrs: {
                  type: "export"
                }
              }), v_533._v(v_533._s(v_533.$t("recipe.export")))], 1), arg_546.requireApproval ? v_534("a-menu-item", {
                key: "approvals",
                on: {
                  click: function (arg_561) {
                    return v_533.showApprovals(arg_546);
                  }
                }
              }, [v_534("a-icon", {
                attrs: {
                  type: "audit"
                }
              }), v_533._v(v_533._s(v_533.$t("recipe.approvals")))], 1) : v_533._e(), v_534("a-menu-item", {
                key: "schedules",
                on: {
                  click: function (arg_563) {
                    return v_533.showSchedules(arg_546);
                  }
                }
              }, [v_534("a-icon", {
                attrs: {
                  type: "clock-circle"
                }
              }), v_533._v(v_533._s(v_533.$t("recipe.schedules")))], 1), v_534("a-menu-divider"), v_534("a-menu-item", {
                key: "delete",
                on: {
                  click: function (arg_565) {
                    return v_533.confirmRemove(arg_546);
                  }
                }
              }, [v_534("a-icon", {
                attrs: {
                  type: "delete"
                }
              }), v_534("span", {
                staticClass: "danger-text"
              }, [v_533._v(v_533._s(v_533.$t("recipe.delete")))])], 1)], 1)], 1)], 1)];
            }
          }])
        })], 1), v_534("a-modal", {
          staticClass: "recipe-editor-modal",
          attrs: {
            visible: v_533.editorVisible,
            width: 1080,
            "confirm-loading": v_533.saving,
            "ok-text": v_533.editing ? v_533.$t("recipe.save") : v_533.$t("recipe.create")
          },
          on: {
            ok: v_533.saveRecipe,
            cancel: v_533.closeEditor
          }
        }, [v_534("span", {
          staticClass: "modal-title",
          attrs: {
            slot: "title"
          },
          slot: "title"
        }, [v_534("a-icon", {
          attrs: {
            type: v_533.editing ? "edit" : "plus-circle"
          }
        }), v_533._v(v_533._s(v_533.editing ? v_533.$t("recipe.editTitle") : v_533.$t("recipe.createTitle")))], 1), v_534("a-form", {
          staticClass: "recipe-editor-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_534("div", {
          staticClass: "form-section"
        }, [v_534("div", {
          staticClass: "form-section-title"
        }, [v_534("span", {
          staticClass: "section-index"
        }, [v_533._v("01")]), v_533._v(v_533._s(v_533.$t("recipe.sectionBasic")))]), v_534("a-row", {
          attrs: {
            gutter: 20
          }
        }, [v_534("a-col", {
          attrs: {
            span: 8
          }
        }, [v_534("a-form-item", {
          attrs: {
            label: v_533.$t("recipe.name"),
            required: ""
          }
        }, [v_534("a-input", {
          attrs: {
            disabled: v_533.saving,
            placeholder: v_533.$t("recipe.namePlaceholder")
          },
          model: {
            value: v_533.draft.name,
            callback: function (arg_567) {
              v_533.$set(v_533.draft, "name", "string" == typeof arg_567 ? arg_567.trim() : arg_567);
            },
            expression: "draft.name"
          }
        })], 1)], 1), v_534("a-col", {
          attrs: {
            span: 8
          }
        }, [v_534("a-form-item", {
          attrs: {
            label: v_533.$t("recipe.recipeNo")
          }
        }, [v_534("a-input", {
          attrs: {
            disabled: v_533.saving,
            placeholder: v_533.$t("recipe.recipeNoPlaceholder")
          },
          model: {
            value: v_533.draft.recipeNo,
            callback: function (arg_569) {
              v_533.$set(v_533.draft, "recipeNo", "string" == typeof arg_569 ? arg_569.trim() : arg_569);
            },
            expression: "draft.recipeNo"
          }
        })], 1)], 1), v_534("a-col", {
          attrs: {
            span: 8
          }
        }, [v_534("a-form-item", {
          attrs: {
            label: v_533.$t("recipe.version"),
            required: ""
          }
        }, [v_534("a-input", {
          attrs: {
            disabled: v_533.saving,
            placeholder: v_533.$t("recipe.versionPlaceholder")
          },
          model: {
            value: v_533.draft.version,
            callback: function (arg_571) {
              v_533.$set(v_533.draft, "version", "string" == typeof arg_571 ? arg_571.trim() : arg_571);
            },
            expression: "draft.version"
          }
        })], 1)], 1), v_534("a-col", {
          staticClass: "section-tail",
          attrs: {
            span: 24
          }
        }, [v_534("a-form-item", {
          attrs: {
            label: v_533.$t("recipe.description")
          }
        }, [v_534("a-input", {
          attrs: {
            disabled: v_533.saving,
            placeholder: v_533.$t("recipe.optional")
          },
          model: {
            value: v_533.draft.description,
            callback: function (arg_573) {
              v_533.$set(v_533.draft, "description", "string" == typeof arg_573 ? arg_573.trim() : arg_573);
            },
            expression: "draft.description"
          }
        })], 1)], 1)], 1)], 1), v_534("div", {
          staticClass: "form-section"
        }, [v_534("div", {
          staticClass: "form-section-title"
        }, [v_534("span", {
          staticClass: "section-index"
        }, [v_533._v("02")]), v_533._v(v_533._s(v_533.$t("recipe.sectionExecute")))]), v_534("a-row", {
          staticClass: "section-tail",
          attrs: {
            gutter: 20
          }
        }, [v_534("a-col", {
          attrs: {
            span: 12
          }
        }, [v_534("a-form-item", {
          attrs: {
            label: v_533.$t("recipe.batchNo")
          }
        }, [v_534("a-input", {
          attrs: {
            disabled: v_533.saving,
            placeholder: v_533.$t("recipe.batchNoPlaceholder")
          },
          model: {
            value: v_533.draft.batchNo,
            callback: function (arg_575) {
              v_533.$set(v_533.draft, "batchNo", "string" == typeof arg_575 ? arg_575.trim() : arg_575);
            },
            expression: "draft.batchNo"
          }
        })], 1)], 1), v_534("a-col", {
          attrs: {
            span: 12
          }
        }, [v_534("a-form-item", {
          attrs: {
            label: v_533.$t("recipe.stopOnError")
          }
        }, [v_534("div", {
          staticClass: "switch-field"
        }, [v_534("a-switch", {
          attrs: {
            disabled: v_533.saving
          },
          model: {
            value: v_533.draft.stopOnError,
            callback: function (arg_577) {
              v_533.$set(v_533.draft, "stopOnError", arg_577);
            },
            expression: "draft.stopOnError"
          }
        }), v_534("span", {
          staticClass: "switch-label"
        }, [v_533._v(v_533._s(v_533.draft.stopOnError ? v_533.$t("recipe.stopOnErrorOn") : v_533.$t("recipe.stopOnErrorOff")))])], 1)])], 1)], 1)], 1), v_534("div", {
          staticClass: "form-section"
        }, [v_534("div", {
          staticClass: "form-section-title"
        }, [v_534("span", {
          staticClass: "section-index"
        }, [v_533._v("03")]), v_533._v(v_533._s(v_533.$t("recipe.sectionApproval")))]), v_534("a-form-item", {
          staticClass: "section-tail"
        }, [v_534("div", {
          staticClass: "switch-field"
        }, [v_534("a-switch", {
          attrs: {
            disabled: v_533.saving || v_533.editing
          },
          model: {
            value: v_533.draft.requireApproval,
            callback: function (arg_579) {
              v_533.$set(v_533.draft, "requireApproval", arg_579);
            },
            expression: "draft.requireApproval"
          }
        }), v_534("span", {
          staticClass: "switch-label"
        }, [v_533._v(v_533._s(v_533.$t("recipe.requireApprovalHint")))])], 1)])], 1), v_534("div", {
          staticClass: "form-section form-section-parameters"
        }, [v_534("div", {
          staticClass: "form-section-title"
        }, [v_534("span", {
          staticClass: "section-index"
        }, [v_533._v("04")]), v_533._v(v_533._s(v_533.$t("recipe.parameters")) + " "), v_534("span", {
          staticClass: "parameter-count"
        }, [v_533._v(v_533._s(v_533.draft.items.length))])]), v_534("div", {
          staticClass: "parameter-toolbar"
        }, [v_534("span", {
          staticClass: "parameter-toolbar-hint"
        }, [v_533._v(v_533._s(v_533.$t("recipe.parameterHint")))]), v_534("a-button", {
          staticClass: "add-parameter-button",
          attrs: {
            type: "primary",
            icon: "plus",
            disabled: v_533.saving
          },
          on: {
            click: v_533.openPointPicker
          }
        }, [v_533._v(" " + v_533._s(v_533.$t("recipe.addParameter")) + " ")])], 1), v_534("a-table", {
          attrs: {
            "row-key": "_key",
            size: "middle",
            columns: v_533.parameterColumns,
            "data-source": v_533.draft.items,
            pagination: !1,
            locale: {
              emptyText: v_533.$t("recipe.emptyParameters")
            },
            bordered: "",
            scroll: {
              x: 1530
            }
          },
          scopedSlots: v_533._u([{
            key: "parameterName",
            fn: function (arg_581, arg_582) {
              return [v_534("a-input", {
                attrs: {
                  disabled: v_533.saving,
                  placeholder: v_533.$t("recipe.parameterName")
                },
                model: {
                  value: arg_582.parameterName,
                  callback: function (arg_585) {
                    v_533.$set(arg_582, "parameterName", "string" == typeof arg_585 ? arg_585.trim() : arg_585);
                  },
                  expression: "record.parameterName"
                }
              })];
            }
          }, {
            key: "deviceName",
            fn: function (arg_587, arg_588) {
              return [v_534("span", [v_533._v(v_533._s(arg_588.deviceName || arg_588.deviceKey))])];
            }
          }, {
            key: "dataName",
            fn: function (arg_591, arg_592) {
              return [v_534("span", [v_533._v(v_533._s(arg_592.dataName || arg_592.pointKey))])];
            }
          }, {
            key: "setpoint",
            fn: function (arg_595, arg_596) {
              return [v_534("a-input", {
                attrs: {
                  disabled: v_533.saving,
                  placeholder: v_533.$t("recipe.setpoint")
                },
                model: {
                  value: arg_596.value,
                  callback: function (arg_599) {
                    v_533.$set(arg_596, "value", "string" == typeof arg_599 ? arg_599.trim() : arg_599);
                  },
                  expression: "record.value"
                }
              })];
            }
          }, {
            key: "unit",
            fn: function (arg_601, arg_602) {
              return [v_534("a-input", {
                attrs: {
                  disabled: v_533.saving,
                  placeholder: v_533.$t("recipe.unit")
                },
                model: {
                  value: arg_602.unit,
                  callback: function (arg_605) {
                    v_533.$set(arg_602, "unit", "string" == typeof arg_605 ? arg_605.trim() : arg_605);
                  },
                  expression: "record.unit"
                }
              })];
            }
          }, {
            key: "minimumValue",
            fn: function (arg_607, arg_608) {
              return [v_534("a-input", {
                attrs: {
                  disabled: v_533.saving,
                  placeholder: v_533.$t("recipe.optional")
                },
                model: {
                  value: arg_608.minimumValue,
                  callback: function (arg_611) {
                    v_533.$set(arg_608, "minimumValue", "string" == typeof arg_611 ? arg_611.trim() : arg_611);
                  },
                  expression: "record.minimumValue"
                }
              })];
            }
          }, {
            key: "maximumValue",
            fn: function (arg_613, arg_614) {
              return [v_534("a-input", {
                attrs: {
                  disabled: v_533.saving,
                  placeholder: v_533.$t("recipe.optional")
                },
                model: {
                  value: arg_614.maximumValue,
                  callback: function (arg_617) {
                    v_533.$set(arg_614, "maximumValue", "string" == typeof arg_617 ? arg_617.trim() : arg_617);
                  },
                  expression: "record.maximumValue"
                }
              })];
            }
          }, {
            key: "verify",
            fn: function (arg_619, arg_620) {
              return [v_534("a-switch", {
                attrs: {
                  disabled: v_533.saving,
                  size: "small"
                },
                model: {
                  value: arg_620.verify,
                  callback: function (arg_623) {
                    v_533.$set(arg_620, "verify", arg_623);
                  },
                  expression: "record.verify"
                }
              })];
            }
          }, {
            key: "feedbackPointKey",
            fn: function (arg_625, arg_626) {
              return [v_534("div", {
                staticClass: "feedback-cell"
              }, [v_534("a-button", {
                attrs: {
                  type: "link",
                  size: "small",
                  icon: "plus",
                  disabled: v_533.saving
                },
                on: {
                  click: function (arg_629) {
                    return v_533.pickFeedbackPoint(arg_626);
                  }
                }
              }, [v_533._v(v_533._s(arg_626.feedbackPointKey ? arg_626.feedbackName || arg_626.feedbackPointKey : v_533.$t("recipe.pickFeedbackPoint")))]), arg_626.feedbackPointKey ? v_534("a-icon", {
                staticClass: "feedback-clear",
                attrs: {
                  type: "close-circle",
                  title: v_533.$t("recipe.clearFeedback")
                },
                on: {
                  click: function (arg_631) {
                    return v_533.clearFeedbackPoint(arg_626);
                  }
                }
              }) : v_533._e()], 1)];
            }
          }, {
            key: "tolerance",
            fn: function (arg_633, arg_634) {
              return [v_534("a-input", {
                attrs: {
                  disabled: v_533.saving,
                  placeholder: v_533.$t("recipe.optional")
                },
                model: {
                  value: arg_634.tolerance,
                  callback: function (arg_637) {
                    v_533.$set(arg_634, "tolerance", "string" == typeof arg_637 ? arg_637.trim() : arg_637);
                  },
                  expression: "record.tolerance"
                }
              })];
            }
          }, {
            key: "verifyDelayMs",
            fn: function (arg_639, arg_640) {
              return [v_534("a-input-number", {
                staticStyle: {
                  width: "100%"
                },
                attrs: {
                  min: 0,
                  max: 5000,
                  precision: 0,
                  disabled: v_533.saving,
                  placeholder: v_533.$t("recipe.optional")
                },
                model: {
                  value: arg_640.verifyDelayMs,
                  callback: function (arg_643) {
                    v_533.$set(arg_640, "verifyDelayMs", arg_643);
                  },
                  expression: "record.verifyDelayMs"
                }
              })];
            }
          }, {
            key: "timeoutMs",
            fn: function (arg_645, arg_646) {
              return [v_534("a-input-number", {
                staticStyle: {
                  width: "100%"
                },
                attrs: {
                  min: 0,
                  max: 30000,
                  precision: 0,
                  disabled: v_533.saving,
                  placeholder: v_533.$t("recipe.optional")
                },
                model: {
                  value: arg_646.timeoutMs,
                  callback: function (arg_649) {
                    v_533.$set(arg_646, "timeoutMs", arg_649);
                  },
                  expression: "record.timeoutMs"
                }
              })];
            }
          }, {
            key: "retryCount",
            fn: function (arg_651, arg_652) {
              return [v_534("a-input-number", {
                staticStyle: {
                  width: "100%"
                },
                attrs: {
                  min: 0,
                  max: 5,
                  precision: 0,
                  disabled: v_533.saving,
                  placeholder: v_533.$t("recipe.optional")
                },
                model: {
                  value: arg_652.retryCount,
                  callback: function (arg_655) {
                    v_533.$set(arg_652, "retryCount", arg_655);
                  },
                  expression: "record.retryCount"
                }
              })];
            }
          }, {
            key: "parameterActions",
            fn: function (arg_657, arg_658) {
              return [v_534("a-popconfirm", {
                attrs: {
                  title: v_533.$t("recipe.confirmRemoveParameter")
                },
                on: {
                  confirm: function (arg_661) {
                    return v_533.removeParameter(arg_658);
                  }
                }
              }, [v_534("a-button", {
                staticClass: "danger-link",
                attrs: {
                  type: "link",
                  icon: "delete"
                }
              }, [v_533._v(v_533._s(v_533.$t("recipe.remove")))])], 1)];
            }
          }])
        }), v_534("div", {
          staticClass: "recipe-note"
        }, [v_534("a-icon", {
          attrs: {
            type: "info-circle"
          }
        }), v_533._v(v_533._s(v_533.$t("recipe.note")))], 1)], 1)])], 1), v_534("a-modal", {
          attrs: {
            title: v_533.$t("recipe.records"),
            footer: null,
            width: "900px"
          },
          model: {
            value: v_533.executionVisible,
            callback: function (arg_663) {
              v_533.executionVisible = arg_663;
            },
            expression: "executionVisible"
          }
        }, [v_534("a-table", {
          attrs: {
            size: "small",
            "row-key": "uuid",
            columns: v_533.executionColumns,
            "data-source": v_533.executions,
            loading: v_533.executionLoading,
            pagination: {
              pageSize: 8
            }
          },
          scopedSlots: v_533._u([{
            key: "executionStatus",
            fn: function (arg_665) {
              return [v_534("a-tag", {
                attrs: {
                  color: 3 === arg_665 ? "green" : 2 === arg_665 ? "red" : "blue"
                }
              }, [v_533._v(v_533._s(v_533.executionStatus(arg_665)))])];
            }
          }, {
            key: "executionBatchNo",
            fn: function (arg_667) {
              return [v_534("span", [v_533._v(v_533._s(arg_667 || "-"))])];
            }
          }, {
            key: "startedAt",
            fn: function (arg_669) {
              return [v_533._v(v_533._s(v_533.formatDate(arg_669)))];
            }
          }, {
            key: "finishedAt",
            fn: function (arg_671) {
              return [v_533._v(v_533._s(v_533.formatDate(arg_671)))];
            }
          }, {
            key: "executionActions",
            fn: function (arg_673, arg_674) {
              return [v_534("a-button", {
                attrs: {
                  type: "link",
                  icon: "eye"
                },
                on: {
                  click: function (arg_677) {
                    return v_533.showExecutionDetail(arg_674);
                  }
                }
              }, [v_533._v(v_533._s(v_533.$t("recipe.executionDetail")))])];
            }
          }])
        })], 1), v_534("a-modal", {
          attrs: {
            title: v_533.$t("recipe.versions"),
            footer: null,
            width: "720px"
          },
          model: {
            value: v_533.versionVisible,
            callback: function (arg_679) {
              v_533.versionVisible = arg_679;
            },
            expression: "versionVisible"
          }
        }, [v_534("a-table", {
          attrs: {
            size: "small",
            "row-key": "uuid",
            columns: v_533.versionColumns,
            "data-source": v_533.versions,
            loading: v_533.versionLoading,
            pagination: !1,
            locale: {
              emptyText: v_533.$t("recipe.noVersions")
            }
          },
          scopedSlots: v_533._u([{
            key: "versionPublishedAt",
            fn: function (arg_681) {
              return [v_533._v(v_533._s(v_533.formatDate(arg_681)))];
            }
          }, {
            key: "versionPublisher",
            fn: function (arg_683, arg_684) {
              return [v_534("span", {
                attrs: {
                  title: arg_683 && arg_684.publishedBy ? arg_684.publishedBy : ""
                }
              }, [v_533._v(v_533._s(arg_683 || arg_684.publishedBy || "-"))])];
            }
          }, {
            key: "versionActions",
            fn: function (arg_687, arg_688) {
              return [v_534("a-popconfirm", {
                attrs: {
                  title: v_533.$t("recipe.confirmRollback")
                },
                on: {
                  confirm: function (arg_691) {
                    return v_533.rollback(arg_688);
                  }
                }
              }, [v_534("a-button", {
                attrs: {
                  type: "link",
                  icon: "rollback"
                }
              }, [v_533._v(v_533._s(v_533.$t("recipe.rollback")))])], 1)];
            }
          }])
        })], 1), v_534("a-modal", {
          attrs: {
            title: v_533.$t("recipe.executionDetail"),
            footer: null,
            width: "900px"
          },
          model: {
            value: v_533.detailVisible,
            callback: function (arg_693) {
              v_533.detailVisible = arg_693;
            },
            expression: "detailVisible"
          }
        }, [v_534("a-table", {
          attrs: {
            size: "small",
            "row-key": "index",
            columns: v_533.detailColumns,
            "data-source": v_533.details,
            loading: v_533.detailLoading,
            pagination: !1,
            bordered: ""
          },
          scopedSlots: v_533._u([{
            key: "detailDevice",
            fn: function (arg_695, arg_696) {
              return [v_534("span", [v_533._v(v_533._s(arg_696.deviceName || arg_696.deviceKey))])];
            }
          }, {
            key: "detailPoint",
            fn: function (arg_699, arg_700) {
              return [v_534("span", [v_533._v(v_533._s(arg_700.dataName || arg_700.pointKey))])];
            }
          }, {
            key: "verifiedRender",
            fn: function (arg_703, arg_704) {
              return [v_533._v(v_533._s(v_533.recipeVerifyLabel(arg_704)))];
            }
          }, {
            key: "itemSuccessRender",
            fn: function (arg_707) {
              return [v_534("a-tag", {
                attrs: {
                  color: arg_707 ? "green" : "red"
                }
              }, [v_533._v(v_533._s(arg_707 ? v_533.$t("recipe.success") : v_533.$t("recipe.failed")))])];
            }
          }, {
            key: "attemptsRender",
            fn: function (arg_709) {
              return [v_533._v(v_533._s(arg_709 > 1 ? arg_709 : "-"))];
            }
          }])
        })], 1), v_534("a-modal", {
          attrs: {
            title: v_533.$t("recipe.download"),
            "ok-text": v_533.$t("recipe.download"),
            "cancel-text": v_533.$t("recipe.close")
          },
          on: {
            ok: v_533.confirmDownload
          },
          model: {
            value: v_533.batchVisible,
            callback: function (arg_711) {
              v_533.batchVisible = arg_711;
            },
            expression: "batchVisible"
          }
        }, [v_534("a-form", {
          attrs: {
            layout: "vertical"
          }
        }, [v_534("a-form-item", {
          attrs: {
            label: v_533.$t("recipe.batchNo")
          }
        }, [v_534("a-input", {
          attrs: {
            placeholder: v_533.$t("recipe.batchNoPlaceholder")
          },
          model: {
            value: v_533.downloadBatchNo,
            callback: function (arg_713) {
              v_533.downloadBatchNo = "string" == typeof arg_713 ? arg_713.trim() : arg_713;
            },
            expression: "downloadBatchNo"
          }
        })], 1)], 1)], 1), v_534("a-modal", {
          attrs: {
            title: v_533.$t("recipe.approvals"),
            footer: null,
            width: "820px"
          },
          model: {
            value: v_533.approvalVisible,
            callback: function (arg_715) {
              v_533.approvalVisible = arg_715;
            },
            expression: "approvalVisible"
          }
        }, [v_534("a-table", {
          attrs: {
            size: "small",
            "row-key": "uuid",
            columns: v_533.approvalColumns,
            "data-source": v_533.approvals,
            loading: v_533.approvalLoading,
            pagination: !1,
            locale: {
              emptyText: v_533.$t("recipe.noApprovals")
            },
            bordered: ""
          },
          scopedSlots: v_533._u([{
            key: "approvalVersion",
            fn: function (arg_717, arg_718) {
              return [v_533._v(v_533._s(arg_718.version || arg_718.versionUuid))];
            }
          }, {
            key: "decisionRender",
            fn: function (arg_721) {
              return [v_534("a-tag", {
                attrs: {
                  color: 2 === arg_721 ? "green" : 1 === arg_721 ? "orange" : "red"
                }
              }, [v_533._v(v_533._s(2 === arg_721 ? v_533.$t("recipe.approveYes") : 1 === arg_721 ? v_533.$t("recipe.approvePending") : v_533.$t("recipe.approveNo")))])];
            }
          }, {
            key: "approvalApprover",
            fn: function (arg_723, arg_724) {
              return [v_534("span", {
                attrs: {
                  title: arg_723 && arg_724.approvedBy ? arg_724.approvedBy : ""
                }
              }, [v_533._v(v_533._s(arg_723 || arg_724.approvedBy || "-"))])];
            }
          }, {
            key: "decidedAtRender",
            fn: function (arg_727) {
              return [v_533._v(v_533._s(v_533.formatDate(arg_727)))];
            }
          }, {
            key: "approvalActions",
            fn: function (arg_729, arg_730) {
              return [arg_730.pending || 1 === arg_730.decision ? [v_534("a-popconfirm", {
                attrs: {
                  title: v_533.$t("recipe.confirmApprove")
                },
                on: {
                  confirm: function (arg_733) {
                    return v_533.decideApproval(arg_730, 2);
                  }
                }
              }, [v_534("a-button", {
                attrs: {
                  type: "link"
                }
              }, [v_533._v(v_533._s(v_533.$t("recipe.approveYes")))])], 1), v_534("a-popconfirm", {
                attrs: {
                  title: v_533.$t("recipe.confirmReject")
                },
                on: {
                  confirm: function (arg_735) {
                    return v_533.decideApproval(arg_730, 3);
                  }
                }
              }, [v_534("a-button", {
                staticClass: "danger-link",
                attrs: {
                  type: "link"
                }
              }, [v_533._v(v_533._s(v_533.$t("recipe.approveNo")))])], 1)] : v_534("span", [v_533._v("-")])];
            }
          }])
        }), v_534("div", {
          staticClass: "recipe-note"
        }, [v_533._v(v_533._s(v_533.$t("recipe.approvalNote")))])], 1), v_534("a-modal", {
          attrs: {
            title: v_533.$t("recipe.schedules"),
            footer: null,
            width: "860px"
          },
          model: {
            value: v_533.scheduleVisible,
            callback: function (arg_737) {
              v_533.scheduleVisible = arg_737;
            },
            expression: "scheduleVisible"
          }
        }, [v_534("div", {
          staticClass: "parameter-toolbar"
        }, [v_534("strong", [v_533._v(v_533._s(v_533.$t("recipe.schedules")))]), v_534("a-button", {
          attrs: {
            type: "primary",
            icon: "plus"
          },
          on: {
            click: v_533.openScheduleCreate
          }
        }, [v_533._v(v_533._s(v_533.$t("recipe.addSchedule")))])], 1), v_534("a-table", {
          attrs: {
            size: "small",
            "row-key": "uuid",
            columns: v_533.scheduleColumns,
            "data-source": v_533.schedules,
            loading: v_533.scheduleLoading,
            pagination: !1,
            locale: {
              emptyText: v_533.$t("recipe.noSchedules")
            },
            bordered: ""
          },
          scopedSlots: v_533._u([{
            key: "enabledRender",
            fn: function (arg_739, arg_740) {
              return [v_534("a-switch", {
                attrs: {
                  checked: !!arg_739
                },
                on: {
                  change: function (arg_743) {
                    return v_533.toggleSchedule(arg_740, arg_743);
                  }
                }
              })];
            }
          }, {
            key: "lastRunRender",
            fn: function (arg_745) {
              return [v_533._v(v_533._s(v_533.formatDate(arg_745)))];
            }
          }, {
            key: "scheduleActions",
            fn: function (arg_747, arg_748) {
              return [v_534("a-popconfirm", {
                attrs: {
                  title: v_533.$t("recipe.confirmDeleteSchedule")
                },
                on: {
                  confirm: function (arg_751) {
                    return v_533.removeSchedule(arg_748);
                  }
                }
              }, [v_534("a-button", {
                staticClass: "danger-link",
                attrs: {
                  type: "link",
                  icon: "delete"
                }
              }, [v_533._v(v_533._s(v_533.$t("recipe.delete")))])], 1)];
            }
          }])
        })], 1), v_534("a-modal", {
          attrs: {
            title: v_533.$t("recipe.addSchedule"),
            "confirm-loading": v_533.scheduleSaving
          },
          on: {
            ok: v_533.saveSchedule
          },
          model: {
            value: v_533.scheduleEditorVisible,
            callback: function (arg_753) {
              v_533.scheduleEditorVisible = arg_753;
            },
            expression: "scheduleEditorVisible"
          }
        }, [v_534("a-form", {
          staticClass: "recipe-editor-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_534("a-form-item", {
          attrs: {
            label: v_533.$t("recipe.scheduleName"),
            required: ""
          }
        }, [v_534("a-input", {
          model: {
            value: v_533.scheduleDraft.name,
            callback: function (arg_755) {
              v_533.$set(v_533.scheduleDraft, "name", "string" == typeof arg_755 ? arg_755.trim() : arg_755);
            },
            expression: "scheduleDraft.name"
          }
        })], 1), v_534("cron-editor", {
          model: {
            value: v_533.scheduleDraft.cronExpression,
            callback: function (arg_757) {
              v_533.$set(v_533.scheduleDraft, "cronExpression", arg_757);
            },
            expression: "scheduleDraft.cronExpression"
          }
        }), v_534("a-form-item", {
          attrs: {
            label: v_533.$t("recipe.batchNo")
          }
        }, [v_534("a-input", {
          attrs: {
            placeholder: v_533.$t("recipe.optional")
          },
          model: {
            value: v_533.scheduleDraft.batchNo,
            callback: function (arg_759) {
              v_533.$set(v_533.scheduleDraft, "batchNo", "string" == typeof arg_759 ? arg_759.trim() : arg_759);
            },
            expression: "scheduleDraft.batchNo"
          }
        })], 1)], 1)], 1), v_534("a-modal", {
          attrs: {
            title: v_533.$t("recipe.verifyChain"),
            footer: null,
            width: "720px"
          },
          model: {
            value: v_533.chainVisible,
            callback: function (arg_761) {
              v_533.chainVisible = arg_761;
            },
            expression: "chainVisible"
          }
        }, [v_534("a-descriptions", {
          attrs: {
            column: 1,
            bordered: "",
            size: "small"
          }
        }, [v_534("a-descriptions-item", {
          attrs: {
            label: v_533.$t("recipe.chainTotal")
          }
        }, [v_533._v(v_533._s(v_533.chainReport.total))]), v_534("a-descriptions-item", {
          attrs: {
            label: v_533.$t("recipe.chainValid")
          }
        }, [v_533._v(v_533._s(v_533.chainReport.valid))]), v_534("a-descriptions-item", {
          attrs: {
            label: v_533.$t("recipe.chainIssues")
          }
        }, [v_533._v(v_533._s(v_533.chainReport.issues ? v_533.chainReport.issues.length : 0))])], 1), v_533.chainReport.issues && v_533.chainReport.issues.length ? v_534("a-table", {
          staticStyle: {
            "margin-top": "12px"
          },
          attrs: {
            size: "small",
            "row-key": "executionUuid",
            columns: v_533.chainColumns,
            "data-source": v_533.chainReport.issues,
            pagination: !1
          }
        }) : v_533._e()], 1), v_534("device-data-model", {
          ref: "deviceDataModel",
          on: {
            onSelectDataModel: v_533.onPointSelected
          }
        })], 1);
      }, [], !1, null, "482310d4", null));
    arg_158.default = v_173.exports;
  },
  d7a2: function (arg_763, arg_764, arg_765) {}
}]);