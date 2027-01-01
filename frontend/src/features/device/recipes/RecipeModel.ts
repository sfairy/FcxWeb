// any-boundary: extracted recipe model normalization and validation logic
export function normalizeRecipe(this: any, fieldValueSecondary?: any) {
      var selectedValueQuinary = fieldValueSecondary || {},
        selectedValueSenary = selectedValueQuinary.draft || selectedValueQuinary.Draft || {};
      if ("string" == typeof selectedValueSenary) try {
        selectedValueSenary = JSON.parse(selectedValueSenary);
      } catch (currentValueQuaternary: any) {
        selectedValueSenary = {};
      }
      var selectedValueSeptenary = Array.isArray(selectedValueSenary.items) ? selectedValueSenary.items : Array.isArray(selectedValueSenary.Items) ? selectedValueSenary.Items : [],
        selectedValueOctonary = selectedValueQuinary.recipeNo || selectedValueQuinary.RecipeNo || selectedValueSenary.recipeNo || selectedValueSenary.RecipeNo || "";
      return Object.assign({}, selectedValueQuinary, {
        uuid: selectedValueQuinary.uuid || selectedValueQuinary.UUID || selectedValueQuinary.RecipeUuid || selectedValueQuinary.recipeUuid,
        name: selectedValueQuinary.name || selectedValueQuinary.Name || "",
        recipeNo: selectedValueOctonary,
        description: selectedValueQuinary.description || selectedValueQuinary.Description || "",
        status: void 0 !== selectedValueQuinary.status ? selectedValueQuinary.status : selectedValueQuinary.Status || 0,
        publishedVersion: void 0 !== selectedValueQuinary.publishedVersion ? selectedValueQuinary.publishedVersion : selectedValueQuinary.PublishedVersion || 0,
        requireApproval: void 0 !== selectedValueQuinary.requireApproval ? !!selectedValueQuinary.requireApproval : !!selectedValueQuinary.RequireApproval,
        approvalStatus: void 0 !== selectedValueQuinary.approvalStatus ? selectedValueQuinary.approvalStatus : selectedValueQuinary.ApprovalStatus || 0,
        updatedAt: selectedValueQuinary.updatedAt || selectedValueQuinary.UpdatedAt,
        draft: Object.assign({}, selectedValueSenary, {
          recipeNo: selectedValueOctonary,
          version: selectedValueSenary.version || selectedValueSenary.Version || selectedValueQuinary.publishedVersion || selectedValueQuinary.PublishedVersion || "",
          requireApproval: void 0 !== selectedValueSenary.requireApproval ? !!selectedValueSenary.requireApproval : !!selectedValueQuinary.RequireApproval,
          batchNo: selectedValueSenary.batchNo || "",
          items: selectedValueSeptenary.map(this.normalizeItem)
        })
      });
}
export function normalizeItem(this: any, fieldValueTertiary?: any, fieldValueQuaternary?: any) {
      var selectedValueNonary = fieldValueTertiary || {};
      return Object.assign({}, selectedValueNonary, {
        _key: selectedValueNonary._key || "".concat(selectedValueNonary.deviceKey || selectedValueNonary.DeviceKey || selectedValueNonary.deviceUuid || selectedValueNonary.DeviceUuid || "point", "-").concat(selectedValueNonary.pointKey || selectedValueNonary.PointKey || fieldValueQuaternary, "-").concat(fieldValueQuaternary),
        parameterName: selectedValueNonary.parameterName || selectedValueNonary.ParameterName || selectedValueNonary.dataName || selectedValueNonary.DataName || "",
        deviceName: selectedValueNonary.deviceName || selectedValueNonary.DeviceName || "",
        deviceKey: selectedValueNonary.deviceKey || selectedValueNonary.DeviceKey || selectedValueNonary.deviceUuid || selectedValueNonary.DeviceUuid || "",
        dataName: selectedValueNonary.dataName || selectedValueNonary.DataName || selectedValueNonary.pointKey || selectedValueNonary.PointKey || "",
        pointKey: selectedValueNonary.pointKey || selectedValueNonary.PointKey || selectedValueNonary.dataUuid || selectedValueNonary.DataUuid || "",
        value: void 0 !== selectedValueNonary.value ? selectedValueNonary.value : selectedValueNonary.Value || "",
        unit: selectedValueNonary.unit || selectedValueNonary.Unit || "",
        minimumValue: selectedValueNonary.minimumValue || selectedValueNonary.MinimumValue || "",
        maximumValue: selectedValueNonary.maximumValue || selectedValueNonary.MaximumValue || "",
        verify: void 0 !== selectedValueNonary.verify ? !!selectedValueNonary.verify : !!selectedValueNonary.Verify,
        feedbackPointKey: selectedValueNonary.feedbackPointKey || selectedValueNonary.FeedbackPointKey || "",
        feedbackName: selectedValueNonary.feedbackName || "",
        tolerance: void 0 !== selectedValueNonary.tolerance ? selectedValueNonary.tolerance : selectedValueNonary.Tolerance || 0,
        verifyDelayMs: Number(selectedValueNonary.verifyDelayMs || selectedValueNonary.VerifyDelayMs || 500),
        timeoutMs: Number(selectedValueNonary.timeoutMs || selectedValueNonary.TimeoutMs || 1000),
        retryCount: Number(selectedValueNonary.retryCount || selectedValueNonary.RetryCount || 1),
        order: selectedValueNonary.order || selectedValueNonary.Order || fieldValueQuaternary + 1
      });
}
export function validateDraft(this: any) {
      var componentInstanceQuaternary = this;
      if (!this.draft.name.trim()) throw new Error(this.$t("recipe.enterName"));
      if (!String(this.draft.version || "").trim()) throw new Error(this.$t("recipe.enterVersion"));
      if (!this.draft.items.length) throw new Error(this.$t("recipe.addParameterFirst"));
      this.draft.items.forEach(function(this: any, entryItemQuinary?: any, itemIndexSecondary?: any) {
        if (!entryItemQuinary.deviceKey || !entryItemQuinary.pointKey) throw new Error(componentInstanceQuaternary.$t("recipe.missingBinding", {
          index: itemIndexSecondary + 1
        }));
        if ("" === entryItemQuinary.value || null === entryItemQuinary.value || void 0 === entryItemQuinary.value) throw new Error(componentInstanceQuaternary.$t("recipe.missingSetpoint", {
          name: entryItemQuinary.parameterName || entryItemQuinary.dataName
        }));
        if ("" !== entryItemQuinary.minimumValue && Number(entryItemQuinary.value) < Number(entryItemQuinary.minimumValue)) throw new Error(componentInstanceQuaternary.$t("recipe.belowMinimum", {
          name: entryItemQuinary.parameterName
        }));
        if ("" !== entryItemQuinary.maximumValue && Number(entryItemQuinary.value) > Number(entryItemQuinary.maximumValue)) throw new Error(componentInstanceQuaternary.$t("recipe.aboveMaximum", {
          name: entryItemQuinary.parameterName
        }));
        if (Number(entryItemQuinary.tolerance || 0) < 0) throw new Error(componentInstanceQuaternary.$t("recipe.invalidTolerance"));
        if (Number(entryItemQuinary.verifyDelayMs || 0) < 0 || Number(entryItemQuinary.verifyDelayMs || 0) > 5000) throw new Error(componentInstanceQuaternary.$t("recipe.invalidVerifyDelay"));
        if (Number(entryItemQuinary.timeoutMs || 0) < 0 || Number(entryItemQuinary.timeoutMs || 0) > 30000) throw new Error(componentInstanceQuaternary.$t("recipe.invalidTimeout"));
        if (Number(entryItemQuinary.retryCount || 0) < 0 || Number(entryItemQuinary.retryCount || 0) > 5) throw new Error(componentInstanceQuaternary.$t("recipe.invalidRetry"));
      });
}
