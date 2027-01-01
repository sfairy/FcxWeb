// any-boundary: extracted recipe lifecycle logic
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
export function loadRecipes(this: any) {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var localValue: any, currentValueSecondary: any, currentValueTertiary: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstanceTertiary.loading = true, prevValue.prev = 1, prevValue.next = 4, dataRecipeApi.dataRecipeList();
            case 4:
              if (localValue = prevValue.sent, (currentValueSecondary = localValue && localValue.data ? localValue.data : localValue) && (currentValueSecondary.code === 0 || currentValueSecondary.code === 200)) {
                prevValue.next = 8;
                break;
              }
              throw new Error(currentValueSecondary && currentValueSecondary.msg || componentInstanceTertiary.$t("recipe.listFailed"));
            case 8:
              currentValueTertiary = Array.isArray(currentValueSecondary.data) ? currentValueSecondary.data : Array.isArray(currentValueSecondary.list) ? currentValueSecondary.list : [];
              componentInstanceTertiary.recipes = currentValueTertiary.map(componentInstanceTertiary.normalizeRecipe);
              prevValue.next = 16;
              break;
            case 12:
              prevValue.prev = 12;
              prevValue.t0 = prevValue.catch(1);
              componentInstanceTertiary.recipes = [];
              componentInstanceTertiary.$message.error(prevValue.t0.message || componentInstanceTertiary.$t("recipe.listFailed"));
            case 16:
              return prevValue.prev = 16, componentInstanceTertiary.loading = false, prevValue.finish(16);
            case 19:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 12, 16, 19]]);
      }))();
}
export function openCreate(this: any) {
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
export function openEdit(this: any, recordItem?: any) {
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
export function closeEditor(this: any) {
      this.saving || (this.editorVisible = false);
}
export function saveRecipe(this: any) {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValueQuinary: any, currentValueSenary: any, currentValueSeptenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              iteratorState.prev = 0;
              componentInstanceQuinary.validateDraft();
              iteratorState.next = 8;
              break;
            case 4:
              return iteratorState.prev = 4, iteratorState.t0 = iteratorState.catch(0), componentInstanceQuinary.$message.error(iteratorState.t0.message), iteratorState.abrupt("return");
            case 8:
              if (currentValueQuinary = {
                name: componentInstanceQuinary.draft.name.trim(),
                recipeNo: String(componentInstanceQuinary.draft.recipeNo || "").trim(),
                description: componentInstanceQuinary.draft.description,
                version: String(componentInstanceQuinary.draft.version || "").trim(),
                stopOnError: componentInstanceQuinary.draft.stopOnError,
                requireApproval: !!componentInstanceQuinary.draft.requireApproval,
                batchNo: componentInstanceQuinary.draft.batchNo || "",
                items: componentInstanceQuinary.draft.items.map(function(this: any, entryItemSenary?: any, itemIndexTertiary?: any) {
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
              }, componentInstanceQuinary.saving = true, iteratorState.prev = 10, !componentInstanceQuinary.editing) {
                iteratorState.next = 17;
                break;
              }
              return iteratorState.next = 14, dataRecipeApi.dataRecipeSave(componentInstanceQuinary.editingUuid, currentValueQuinary);
            case 14:
              iteratorState.t1 = iteratorState.sent;
              iteratorState.next = 20;
              break;
            case 17:
              return iteratorState.next = 19, dataRecipeApi.dataRecipeCreate(currentValueQuinary);
            case 19:
              iteratorState.t1 = iteratorState.sent;
            case 20:
              return currentValueSenary = iteratorState.t1, currentValueSeptenary = componentInstanceQuinary.ensureSuccess(currentValueSenary), componentInstanceQuinary.$message.success(currentValueSeptenary && currentValueSeptenary.msg || componentInstanceQuinary.$t("recipe.saved")), componentInstanceQuinary.editorVisible = false, iteratorState.next = 26, componentInstanceQuinary.loadRecipes();
            case 26:
              iteratorState.next = 31;
              break;
            case 28:
              iteratorState.prev = 28;
              iteratorState.t2 = iteratorState.catch(10);
              componentInstanceQuinary.$message.error(iteratorState.t2.message || componentInstanceQuinary.$t("recipe.saveFailed"));
            case 31:
              return iteratorState.prev = 31, componentInstanceQuinary.saving = false, iteratorState.finish(31);
            case 34:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[0, 4], [10, 28, 31, 34]]);
      }))();
}
export function publish(this: any, recordEntry?: any) {
      var componentInstanceSenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
        var currentValueOctonary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              if (!(currentValueOctonary = recordEntry.draft && recordEntry.draft.version) || String(currentValueOctonary) !== String(recordEntry.publishedVersion || "")) {
                iteratorStateSecondary.next = 4;
                break;
              }
              return componentInstanceSenary.$message.warning(componentInstanceSenary.$t("recipe.publishSameVersion")), iteratorStateSecondary.abrupt("return");
            case 4:
              return iteratorStateSecondary.prev = 4, iteratorStateSecondary.t0 = componentInstanceSenary, iteratorStateSecondary.next = 8, dataRecipeApi.dataRecipePublish(recordEntry.uuid);
            case 8:
              return iteratorStateSecondary.t1 = iteratorStateSecondary.sent, iteratorStateSecondary.t0.ensureSuccess.call(iteratorStateSecondary.t0, iteratorStateSecondary.t1), componentInstanceSenary.$message.success(componentInstanceSenary.$t("recipe.publishSuccess")), iteratorStateSecondary.next = 13, componentInstanceSenary.loadRecipes();
            case 13:
              iteratorStateSecondary.next = 18;
              break;
            case 15:
              iteratorStateSecondary.prev = 15;
              iteratorStateSecondary.t2 = iteratorStateSecondary.catch(4);
              componentInstanceSenary.$message.error(iteratorStateSecondary.t2.message || componentInstanceSenary.$t("recipe.publishFailed"));
            case 18:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[4, 15]]);
      }))();
}
export function confirmRemove(this: any, fieldValueCached?: any) {
      var componentInstanceDetailed = this;
      this.$confirm({
        title: this.$t("recipe.confirmDelete"),
        okType: "danger",
        okText: this.$t("recipe.delete"),
        cancelText: this.$t("recipe.close"),
        onOk: function(this: any) {
          return componentInstanceDetailed.remove(fieldValueCached);
        }
      });
}
export function remove(this: any, recordItemOctonary?: any) {
      var componentInstanceEffective = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueContextual(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateComputed?: any) {
          for (;;) switch (iteratorStateComputed.prev = iteratorStateComputed.next) {
            case 0:
              return iteratorStateComputed.prev = 0, iteratorStateComputed.t0 = componentInstanceEffective, iteratorStateComputed.next = 4, dataRecipeApi.dataRecipeDelete(recordItemOctonary.uuid);
            case 4:
              return iteratorStateComputed.t1 = iteratorStateComputed.sent, iteratorStateComputed.t0.ensureSuccess.call(iteratorStateComputed.t0, iteratorStateComputed.t1), componentInstanceEffective.$message.success(componentInstanceEffective.$t("recipe.deleted")), iteratorStateComputed.next = 9, componentInstanceEffective.loadRecipes();
            case 9:
              iteratorStateComputed.next = 14;
              break;
            case 11:
              iteratorStateComputed.prev = 11;
              iteratorStateComputed.t2 = iteratorStateComputed.catch(0);
              componentInstanceEffective.$message.error(iteratorStateComputed.t2.message || componentInstanceEffective.$t("recipe.deleteFailed"));
            case 14:
            case "end":
              return iteratorStateComputed.stop();
          }
        }, resolveValueContextual, null, [[0, 11]]);
      }))();
}
export function rollback(this: any, selectedRecord?: any) {
      var componentInstanceAuxiliary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSeptenary?: any) {
          for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
            case 0:
              if (componentInstanceAuxiliary.currentVersionRecipe) {
                iteratorStateSeptenary.next = 2;
                break;
              }
              return iteratorStateSeptenary.abrupt("return");
            case 2:
              return iteratorStateSeptenary.prev = 2, iteratorStateSeptenary.t0 = componentInstanceAuxiliary, iteratorStateSeptenary.next = 6, dataRecipeApi.dataRecipeRollback(componentInstanceAuxiliary.currentVersionRecipe.uuid, selectedRecord.uuid);
            case 6:
              return iteratorStateSeptenary.t1 = iteratorStateSeptenary.sent, iteratorStateSeptenary.t0.ensureSuccess.call(iteratorStateSeptenary.t0, iteratorStateSeptenary.t1), componentInstanceAuxiliary.$message.success(componentInstanceAuxiliary.$t("recipe.rollback") + " " + componentInstanceAuxiliary.$t("recipe.publishSuccess")), componentInstanceAuxiliary.versionVisible = false, iteratorStateSeptenary.next = 12, componentInstanceAuxiliary.loadRecipes();
            case 12:
              iteratorStateSeptenary.next = 17;
              break;
            case 14:
              iteratorStateSeptenary.prev = 14;
              iteratorStateSeptenary.t2 = iteratorStateSeptenary.catch(2);
              componentInstanceAuxiliary.$message.error(iteratorStateSeptenary.t2.message || componentInstanceAuxiliary.$t("recipe.operationFailed"));
            case 17:
            case "end":
              return iteratorStateSeptenary.stop();
          }
        }, resolveValueOctonary, null, [[2, 14]]);
      }))();
}
