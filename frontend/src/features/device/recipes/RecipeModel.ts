import type { DynamicValue } from "@/types/dynamic";
export function normalizeRecipe(this: DynamicValue, fieldValue?: DynamicValue) {
  var selectedValue: DynamicValue = fieldValue || {},
    selectedValue2: DynamicValue = selectedValue.draft || selectedValue.Draft || {};
  if ("string" == typeof selectedValue2) try {
    selectedValue2 = JSON.parse(selectedValue2);
  } catch (fieldValue) {
    selectedValue2 = {};
  }
  var selectedValue3: DynamicValue = Array.isArray(selectedValue2.items) ? selectedValue2.items : Array.isArray(selectedValue2.Items) ? selectedValue2.Items : [],
    selectedValue4: DynamicValue = selectedValue.recipeNo || selectedValue.RecipeNo || selectedValue2.recipeNo || selectedValue2.RecipeNo || "";
  return Object.assign({}, selectedValue, {
    uuid: selectedValue.uuid || selectedValue.UUID || selectedValue.RecipeUuid || selectedValue.recipeUuid,
    name: selectedValue.name || selectedValue.Name || "",
    recipeNo: selectedValue4,
    description: selectedValue.description || selectedValue.Description || "",
    status: void 0 !== selectedValue.status ? selectedValue.status : selectedValue.Status || 0,
    publishedVersion: void 0 !== selectedValue.publishedVersion ? selectedValue.publishedVersion : selectedValue.PublishedVersion || 0,
    requireApproval: void 0 !== selectedValue.requireApproval ? !!selectedValue.requireApproval : !!selectedValue.RequireApproval,
    approvalStatus: void 0 !== selectedValue.approvalStatus ? selectedValue.approvalStatus : selectedValue.ApprovalStatus || 0,
    updatedAt: selectedValue.updatedAt || selectedValue.UpdatedAt,
    draft: Object.assign({}, selectedValue2, {
      recipeNo: selectedValue4,
      version: selectedValue2.version || selectedValue2.Version || selectedValue.publishedVersion || selectedValue.PublishedVersion || "",
      requireApproval: void 0 !== selectedValue2.requireApproval ? !!selectedValue2.requireApproval : !!selectedValue.RequireApproval,
      batchNo: selectedValue2.batchNo || "",
      items: selectedValue3.map(this.normalizeItem)
    })
  });
}
export function normalizeItem(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  var selectedValue: DynamicValue = fieldValue || {};
  return Object.assign({}, selectedValue, {
    _key: selectedValue._key || "".concat(selectedValue.deviceKey || selectedValue.DeviceKey || selectedValue.deviceUuid || selectedValue.DeviceUuid || "point", "-").concat(selectedValue.pointKey || selectedValue.PointKey || fieldValue2, "-").concat(fieldValue2),
    parameterName: selectedValue.parameterName || selectedValue.ParameterName || selectedValue.dataName || selectedValue.DataName || "",
    deviceName: selectedValue.deviceName || selectedValue.DeviceName || "",
    deviceKey: selectedValue.deviceKey || selectedValue.DeviceKey || selectedValue.deviceUuid || selectedValue.DeviceUuid || "",
    dataName: selectedValue.dataName || selectedValue.DataName || selectedValue.pointKey || selectedValue.PointKey || "",
    pointKey: selectedValue.pointKey || selectedValue.PointKey || selectedValue.dataUuid || selectedValue.DataUuid || "",
    value: void 0 !== selectedValue.value ? selectedValue.value : selectedValue.Value || "",
    unit: selectedValue.unit || selectedValue.Unit || "",
    minimumValue: selectedValue.minimumValue || selectedValue.MinimumValue || "",
    maximumValue: selectedValue.maximumValue || selectedValue.MaximumValue || "",
    verify: void 0 !== selectedValue.verify ? !!selectedValue.verify : !!selectedValue.Verify,
    feedbackPointKey: selectedValue.feedbackPointKey || selectedValue.FeedbackPointKey || "",
    feedbackName: selectedValue.feedbackName || "",
    tolerance: void 0 !== selectedValue.tolerance ? selectedValue.tolerance : selectedValue.Tolerance || 0,
    verifyDelayMs: Number(selectedValue.verifyDelayMs || selectedValue.VerifyDelayMs || 500),
    timeoutMs: Number(selectedValue.timeoutMs || selectedValue.TimeoutMs || 1000),
    retryCount: Number(selectedValue.retryCount || selectedValue.RetryCount || 1),
    order: selectedValue.order || selectedValue.Order || fieldValue2 + 1
  });
}
export function validateDraft(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  if (!this.draft.name.trim()) throw new Error(this.$t("recipe.enterName"));
  if (!String(this.draft.version || "").trim()) throw new Error(this.$t("recipe.enterVersion"));
  if (!this.draft.items.length) throw new Error(this.$t("recipe.addParameterFirst"));
  this.draft.items.forEach(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
    if (!entryItem.deviceKey || !entryItem.pointKey) throw new Error(componentInstance.$t("recipe.missingBinding", {
      index: itemIndex + 1
    }));
    if ("" === entryItem.value || null === entryItem.value || void 0 === entryItem.value) throw new Error(componentInstance.$t("recipe.missingSetpoint", {
      name: entryItem.parameterName || entryItem.dataName
    }));
    if ("" !== entryItem.minimumValue && Number(entryItem.value) < Number(entryItem.minimumValue)) throw new Error(componentInstance.$t("recipe.belowMinimum", {
      name: entryItem.parameterName
    }));
    if ("" !== entryItem.maximumValue && Number(entryItem.value) > Number(entryItem.maximumValue)) throw new Error(componentInstance.$t("recipe.aboveMaximum", {
      name: entryItem.parameterName
    }));
    if (Number(entryItem.tolerance || 0) < 0) throw new Error(componentInstance.$t("recipe.invalidTolerance"));
    if (Number(entryItem.verifyDelayMs || 0) < 0 || Number(entryItem.verifyDelayMs || 0) > 5000) throw new Error(componentInstance.$t("recipe.invalidVerifyDelay"));
    if (Number(entryItem.timeoutMs || 0) < 0 || Number(entryItem.timeoutMs || 0) > 30000) throw new Error(componentInstance.$t("recipe.invalidTimeout"));
    if (Number(entryItem.retryCount || 0) < 0 || Number(entryItem.retryCount || 0) > 5) throw new Error(componentInstance.$t("recipe.invalidRetry"));
  });
}