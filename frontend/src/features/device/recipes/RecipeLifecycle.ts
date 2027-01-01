import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function loadRecipes(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var localValue: DynamicValue, fieldValue: DynamicValue, fieldValue2: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, dataRecipeApi.dataRecipeList();
        case 4:
          if (localValue = prevValue.sent, (fieldValue = localValue && localValue.data ? localValue.data : localValue) && (fieldValue.code === 0 || fieldValue.code === 200)) {
            prevValue.next = 8;
            break;
          }
          throw new Error(fieldValue && fieldValue.msg || componentInstance.$t("recipe.listFailed"));
        case 8:
          fieldValue2 = Array.isArray(fieldValue.data) ? fieldValue.data : Array.isArray(fieldValue.list) ? fieldValue.list : [];
          componentInstance.recipes = fieldValue2.map(componentInstance.normalizeRecipe);
          prevValue.next = 16;
          break;
        case 12:
          prevValue.prev = 12;
          prevValue.t0 = prevValue.catch(1);
          componentInstance.recipes = [];
          __message.error(prevValue.t0.message || componentInstance.$t("recipe.listFailed"));
        case 16:
          return prevValue.prev = 16, componentInstance.loading = false, prevValue.finish(16);
        case 19:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 12, 16, 19]]);
  }))();
}
export function openCreate(this: DynamicValue) {
  this.editing = false;
  this.editingUuid = "";
  this.draft = {
    name: "",
    recipeNo: "",
    description: "",
    version: "",
    stopOnError: true,
    requireApproval: false,
    items: []
  };
  this.editorVisible = true;
}
export function openEdit(this: DynamicValue, recordItem?: DynamicValue) {
  this.editing = true;
  this.editingUuid = recordItem.uuid;
  this.draft = Object.assign({
    name: "",
    recipeNo: "",
    description: "",
    version: "",
    stopOnError: true,
    requireApproval: false,
    items: []
  }, JSON.parse(JSON.stringify(recordItem.draft || {})));
  this.draft.items = (this.draft.items || []).map(this.normalizeItem);
  this.editorVisible = true;
}
export function closeEditor(this: DynamicValue) {
  this.saving || (this.editorVisible = false);
}
export function saveRecipe(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          loopCursor.prev = 0;
          componentInstance.validateDraft();
          loopCursor.next = 8;
          break;
        case 4:
          return loopCursor.prev = 4, loopCursor.t0 = loopCursor.catch(0), __message.error(loopCursor.t0.message), loopCursor.abrupt("return");
        case 8:
          if (fieldValue = {
            name: componentInstance.draft.name.trim(),
            recipeNo: String(componentInstance.draft.recipeNo || "").trim(),
            description: componentInstance.draft.description,
            version: String(componentInstance.draft.version || "").trim(),
            stopOnError: componentInstance.draft.stopOnError,
            requireApproval: !!componentInstance.draft.requireApproval,
            batchNo: componentInstance.draft.batchNo || "",
            items: componentInstance.draft.items.map(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
              return {
                parameterName: entryItem.parameterName || entryItem.dataName,
                deviceName: entryItem.deviceName,
                dataName: entryItem.dataName,
                deviceKey: entryItem.deviceKey,
                pointKey: entryItem.pointKey,
                value: String(entryItem.value),
                unit: entryItem.unit,
                minimumValue: entryItem.minimumValue,
                maximumValue: entryItem.maximumValue,
                verify: !!entryItem.verify,
                feedbackPointKey: entryItem.feedbackPointKey,
                tolerance: Number(entryItem.tolerance || 0),
                verifyDelayMs: Number(entryItem.verifyDelayMs || 0),
                timeoutMs: Number(entryItem.timeoutMs || 0),
                retryCount: Number(entryItem.retryCount || 0),
                order: itemIndex + 1
              };
            })
          }, componentInstance.saving = true, loopCursor.prev = 10, !componentInstance.editing) {
            loopCursor.next = 17;
            break;
          }
          return loopCursor.next = 14, dataRecipeApi.dataRecipeSave(componentInstance.editingUuid, fieldValue);
        case 14:
          loopCursor.t1 = loopCursor.sent;
          loopCursor.next = 20;
          break;
        case 17:
          return loopCursor.next = 19, dataRecipeApi.dataRecipeCreate(fieldValue);
        case 19:
          loopCursor.t1 = loopCursor.sent;
        case 20:
          return fieldValue2 = loopCursor.t1, fieldValue3 = componentInstance.ensureSuccess(fieldValue2), __message.success(fieldValue3 && fieldValue3.msg || componentInstance.$t("recipe.saved")), componentInstance.editorVisible = false, loopCursor.next = 26, componentInstance.loadRecipes();
        case 26:
          loopCursor.next = 31;
          break;
        case 28:
          loopCursor.prev = 28;
          loopCursor.t2 = loopCursor.catch(10);
          __message.error(loopCursor.t2.message || componentInstance.$t("recipe.saveFailed"));
        case 31:
          return loopCursor.prev = 31, componentInstance.saving = false, loopCursor.finish(31);
        case 34:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 4], [10, 28, 31, 34]]);
  }))();
}
export function publish(this: DynamicValue, recordEntry?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (!(fieldValue = recordEntry.draft && recordEntry.draft.version) || String(fieldValue) !== String(recordEntry.publishedVersion || "")) {
            loopCursor.next = 4;
            break;
          }
          return __message.warning(componentInstance.$t("recipe.publishSameVersion")), loopCursor.abrupt("return");
        case 4:
          return loopCursor.prev = 4, loopCursor.t0 = componentInstance, loopCursor.next = 8, dataRecipeApi.dataRecipePublish(recordEntry.uuid);
        case 8:
          return loopCursor.t1 = loopCursor.sent, loopCursor.t0.ensureSuccess.call(loopCursor.t0, loopCursor.t1), __message.success(componentInstance.$t("recipe.publishSuccess")), loopCursor.next = 13, componentInstance.loadRecipes();
        case 13:
          loopCursor.next = 18;
          break;
        case 15:
          loopCursor.prev = 15;
          loopCursor.t2 = loopCursor.catch(4);
          __message.error(loopCursor.t2.message || componentInstance.$t("recipe.publishFailed"));
        case 18:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[4, 15]]);
  }))();
}
export function confirmRemove(this: DynamicValue, fieldValue?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  __confirm({
    title: this.$t("recipe.confirmDelete"),
    okType: "danger",
    okText: this.$t("recipe.delete"),
    cancelText: this.$t("recipe.close"),
    onOk: function (this: DynamicValue) {
      return componentInstance.remove(fieldValue);
    }
  });
}
export function remove(this: DynamicValue, recordItem?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.t0 = componentInstance, loopCursor.next = 4, dataRecipeApi.dataRecipeDelete(recordItem.uuid);
        case 4:
          return loopCursor.t1 = loopCursor.sent, loopCursor.t0.ensureSuccess.call(loopCursor.t0, loopCursor.t1), __message.success(componentInstance.$t("recipe.deleted")), loopCursor.next = 9, componentInstance.loadRecipes();
        case 9:
          loopCursor.next = 14;
          break;
        case 11:
          loopCursor.prev = 11;
          loopCursor.t2 = loopCursor.catch(0);
          __message.error(loopCursor.t2.message || componentInstance.$t("recipe.deleteFailed"));
        case 14:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 11]]);
  }))();
}
export function rollback(this: DynamicValue, selectedRecord?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (componentInstance.currentVersionRecipe) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          return loopCursor.prev = 2, loopCursor.t0 = componentInstance, loopCursor.next = 6, dataRecipeApi.dataRecipeRollback(componentInstance.currentVersionRecipe.uuid, selectedRecord.uuid);
        case 6:
          return loopCursor.t1 = loopCursor.sent, loopCursor.t0.ensureSuccess.call(loopCursor.t0, loopCursor.t1), __message.success(componentInstance.$t("recipe.rollback") + " " + componentInstance.$t("recipe.publishSuccess")), componentInstance.versionVisible = false, loopCursor.next = 12, componentInstance.loadRecipes();
        case 12:
          loopCursor.next = 17;
          break;
        case 14:
          loopCursor.prev = 14;
          loopCursor.t2 = loopCursor.catch(2);
          __message.error(loopCursor.t2.message || componentInstance.$t("recipe.operationFailed"));
        case 17:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[2, 14]]);
  }))();
}