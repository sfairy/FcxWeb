import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function loadRecipes(this: DynamicValue) {
  var componentInstanceTertiary = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var localValue: DynamicValue, currentFieldValueSecondary: DynamicValue, currentFieldValueTertiary: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstanceTertiary.loading = true, prevValue.prev = 1, prevValue.next = 4, dataRecipeApi.dataRecipeList();
        case 4:
          if (localValue = prevValue.sent, (currentFieldValueSecondary = localValue && localValue.data ? localValue.data : localValue) && (currentFieldValueSecondary.code === 0 || currentFieldValueSecondary.code === 200)) {
            prevValue.next = 8;
            break;
          }
          throw new Error(currentFieldValueSecondary && currentFieldValueSecondary.msg || componentInstanceTertiary.$t("recipe.listFailed"));
        case 8:
          currentFieldValueTertiary = Array.isArray(currentFieldValueSecondary.data) ? currentFieldValueSecondary.data : Array.isArray(currentFieldValueSecondary.list) ? currentFieldValueSecondary.list : [];
          componentInstanceTertiary.recipes = currentFieldValueTertiary.map(componentInstanceTertiary.normalizeRecipe);
          prevValue.next = 16;
          break;
        case 12:
          prevValue.prev = 12;
          prevValue.t0 = prevValue.catch(1);
          componentInstanceTertiary.recipes = [];
          __message.error(prevValue.t0.message || componentInstanceTertiary.$t("recipe.listFailed"));
        case 16:
          return prevValue.prev = 16, componentInstanceTertiary.loading = false, prevValue.finish(16);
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
  var componentInstanceQuinary = this;
  return runTask(getTaskRuntime().mark(function resolveValueSecondary(this: DynamicValue) {
    var currentFieldValueQuinary: DynamicValue, currentFieldValueSenary: DynamicValue, currentFieldValueSeptenary: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          loopCursor.prev = 0;
          componentInstanceQuinary.validateDraft();
          loopCursor.next = 8;
          break;
        case 4:
          return loopCursor.prev = 4, loopCursor.t0 = loopCursor.catch(0), __message.error(loopCursor.t0.message), loopCursor.abrupt("return");
        case 8:
          if (currentFieldValueQuinary = {
            name: componentInstanceQuinary.draft.name.trim(),
            recipeNo: String(componentInstanceQuinary.draft.recipeNo || "").trim(),
            description: componentInstanceQuinary.draft.description,
            version: String(componentInstanceQuinary.draft.version || "").trim(),
            stopOnError: componentInstanceQuinary.draft.stopOnError,
            requireApproval: !!componentInstanceQuinary.draft.requireApproval,
            batchNo: componentInstanceQuinary.draft.batchNo || "",
            items: componentInstanceQuinary.draft.items.map(function (this: DynamicValue, entryItemSenary?: DynamicValue, itemIndexTertiary?: DynamicValue) {
              return {
                parameterName: entryItemSenary.parameterName || entryItemSenary.dataName,
                deviceName: entryItemSenary.deviceName,
                dataName: entryItemSenary.dataName,
                deviceKey: entryItemSenary.deviceKey,
                pointKey: entryItemSenary.pointKey,
                value: String(entryItemSenary.value),
                unit: entryItemSenary.unit,
                minimumValue: entryItemSenary.minimumValue,
                maximumValue: entryItemSenary.maximumValue,
                verify: !!entryItemSenary.verify,
                feedbackPointKey: entryItemSenary.feedbackPointKey,
                tolerance: Number(entryItemSenary.tolerance || 0),
                verifyDelayMs: Number(entryItemSenary.verifyDelayMs || 0),
                timeoutMs: Number(entryItemSenary.timeoutMs || 0),
                retryCount: Number(entryItemSenary.retryCount || 0),
                order: itemIndexTertiary + 1
              };
            })
          }, componentInstanceQuinary.saving = true, loopCursor.prev = 10, !componentInstanceQuinary.editing) {
            loopCursor.next = 17;
            break;
          }
          return loopCursor.next = 14, dataRecipeApi.dataRecipeSave(componentInstanceQuinary.editingUuid, currentFieldValueQuinary);
        case 14:
          loopCursor.t1 = loopCursor.sent;
          loopCursor.next = 20;
          break;
        case 17:
          return loopCursor.next = 19, dataRecipeApi.dataRecipeCreate(currentFieldValueQuinary);
        case 19:
          loopCursor.t1 = loopCursor.sent;
        case 20:
          return currentFieldValueSenary = loopCursor.t1, currentFieldValueSeptenary = componentInstanceQuinary.ensureSuccess(currentFieldValueSenary), __message.success(currentFieldValueSeptenary && currentFieldValueSeptenary.msg || componentInstanceQuinary.$t("recipe.saved")), componentInstanceQuinary.editorVisible = false, loopCursor.next = 26, componentInstanceQuinary.loadRecipes();
        case 26:
          loopCursor.next = 31;
          break;
        case 28:
          loopCursor.prev = 28;
          loopCursor.t2 = loopCursor.catch(10);
          __message.error(loopCursor.t2.message || componentInstanceQuinary.$t("recipe.saveFailed"));
        case 31:
          return loopCursor.prev = 31, componentInstanceQuinary.saving = false, loopCursor.finish(31);
        case 34:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValueSecondary, null, [[0, 4], [10, 28, 31, 34]]);
  }))();
}
export function publish(this: DynamicValue, recordEntry?: DynamicValue) {
  var componentInstanceSenary = this;
  return runTask(getTaskRuntime().mark(function resolveValueTertiary(this: DynamicValue) {
    var currentFieldValueOctonary: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorSecondary?: DynamicValue) {
      for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
        case 0:
          if (!(currentFieldValueOctonary = recordEntry.draft && recordEntry.draft.version) || String(currentFieldValueOctonary) !== String(recordEntry.publishedVersion || "")) {
            loopCursorSecondary.next = 4;
            break;
          }
          return __message.warning(componentInstanceSenary.$t("recipe.publishSameVersion")), loopCursorSecondary.abrupt("return");
        case 4:
          return loopCursorSecondary.prev = 4, loopCursorSecondary.t0 = componentInstanceSenary, loopCursorSecondary.next = 8, dataRecipeApi.dataRecipePublish(recordEntry.uuid);
        case 8:
          return loopCursorSecondary.t1 = loopCursorSecondary.sent, loopCursorSecondary.t0.ensureSuccess.call(loopCursorSecondary.t0, loopCursorSecondary.t1), __message.success(componentInstanceSenary.$t("recipe.publishSuccess")), loopCursorSecondary.next = 13, componentInstanceSenary.loadRecipes();
        case 13:
          loopCursorSecondary.next = 18;
          break;
        case 15:
          loopCursorSecondary.prev = 15;
          loopCursorSecondary.t2 = loopCursorSecondary.catch(4);
          __message.error(loopCursorSecondary.t2.message || componentInstanceSenary.$t("recipe.publishFailed"));
        case 18:
        case "end":
          return loopCursorSecondary.stop();
      }
    }, resolveValueTertiary, null, [[4, 15]]);
  }))();
}
export function confirmRemove(this: DynamicValue, fieldValueCached?: DynamicValue) {
  var componentInstanceDetailed = this;
  __confirm({
    title: this.$t("recipe.confirmDelete"),
    okType: "danger",
    okText: this.$t("recipe.delete"),
    cancelText: this.$t("recipe.close"),
    onOk: function (this: DynamicValue) {
      return componentInstanceDetailed.remove(fieldValueCached);
    }
  });
}
export function remove(this: DynamicValue, recordItemOctonary?: DynamicValue) {
  var componentInstanceEffective = this;
  return runTask(getTaskRuntime().mark(function resolveValueContextual(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorComputed?: DynamicValue) {
      for (;;) switch (loopCursorComputed.prev = loopCursorComputed.next) {
        case 0:
          return loopCursorComputed.prev = 0, loopCursorComputed.t0 = componentInstanceEffective, loopCursorComputed.next = 4, dataRecipeApi.dataRecipeDelete(recordItemOctonary.uuid);
        case 4:
          return loopCursorComputed.t1 = loopCursorComputed.sent, loopCursorComputed.t0.ensureSuccess.call(loopCursorComputed.t0, loopCursorComputed.t1), __message.success(componentInstanceEffective.$t("recipe.deleted")), loopCursorComputed.next = 9, componentInstanceEffective.loadRecipes();
        case 9:
          loopCursorComputed.next = 14;
          break;
        case 11:
          loopCursorComputed.prev = 11;
          loopCursorComputed.t2 = loopCursorComputed.catch(0);
          __message.error(loopCursorComputed.t2.message || componentInstanceEffective.$t("recipe.deleteFailed"));
        case 14:
        case "end":
          return loopCursorComputed.stop();
      }
    }, resolveValueContextual, null, [[0, 11]]);
  }))();
}
export function rollback(this: DynamicValue, selectedRecord?: DynamicValue) {
  var componentInstanceAuxiliary = this;
  return runTask(getTaskRuntime().mark(function resolveValueOctonary(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorSeptenary?: DynamicValue) {
      for (;;) switch (loopCursorSeptenary.prev = loopCursorSeptenary.next) {
        case 0:
          if (componentInstanceAuxiliary.currentVersionRecipe) {
            loopCursorSeptenary.next = 2;
            break;
          }
          return loopCursorSeptenary.abrupt("return");
        case 2:
          return loopCursorSeptenary.prev = 2, loopCursorSeptenary.t0 = componentInstanceAuxiliary, loopCursorSeptenary.next = 6, dataRecipeApi.dataRecipeRollback(componentInstanceAuxiliary.currentVersionRecipe.uuid, selectedRecord.uuid);
        case 6:
          return loopCursorSeptenary.t1 = loopCursorSeptenary.sent, loopCursorSeptenary.t0.ensureSuccess.call(loopCursorSeptenary.t0, loopCursorSeptenary.t1), __message.success(componentInstanceAuxiliary.$t("recipe.rollback") + " " + componentInstanceAuxiliary.$t("recipe.publishSuccess")), componentInstanceAuxiliary.versionVisible = false, loopCursorSeptenary.next = 12, componentInstanceAuxiliary.loadRecipes();
        case 12:
          loopCursorSeptenary.next = 17;
          break;
        case 14:
          loopCursorSeptenary.prev = 14;
          loopCursorSeptenary.t2 = loopCursorSeptenary.catch(2);
          __message.error(loopCursorSeptenary.t2.message || componentInstanceAuxiliary.$t("recipe.operationFailed"));
        case 17:
        case "end":
          return loopCursorSeptenary.stop();
      }
    }, resolveValueOctonary, null, [[2, 14]]);
  }))();
}