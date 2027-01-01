// any-boundary: extracted FlowManager device point picker logic
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as monitorApi from "@/api/services/MonitorApi";
export function openDevicePointSelector(this: any) {
      var componentInstanceOutgoing = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate(this: any) {
        var currentValuePrepared: any, currentValuePrimary: any, currentValueQueued: any, currentValueReceived: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateAlternate?: any) {
          for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
            case 0:
              if (currentValuePrepared = componentInstanceOutgoing.nodeForm.configuration || {}, currentValuePrimary = componentInstanceOutgoing.nodeForm.additionalInfo || {}, currentValueQueued = currentValuePrimary.deviceDataBinding || currentValuePrimary.deviceOutputBinding || {}, currentValueReceived = Array.isArray(currentValuePrepared.dataUuids) ? currentValuePrepared.dataUuids : currentValuePrepared.dataUuid ? [currentValuePrepared.dataUuid] : [], componentInstanceOutgoing.devicePointForm = {
                deviceUuid: currentValuePrepared.deviceUuid || "",
                dataUuid: componentInstanceOutgoing.deviceDataMultiSelect ? "" : currentValueReceived[0] || "",
                dataUuids: componentInstanceOutgoing.deviceDataMultiSelect ? toConsumableArray(currentValueReceived) : [],
                deviceName: currentValueQueued.deviceName || "",
                dataName: currentValueQueued.dataName || "",
                unit: currentValueQueued.unit || "",
                dataPoints: Array.isArray(currentValueQueued.dataPoints) ? toConsumableArray(currentValueQueued.dataPoints) : []
              }, componentInstanceOutgoing.devicePointVisible = true, componentInstanceOutgoing.outputDeviceTree.length) {
                iteratorStateAlternate.next = 9;
                break;
              }
              return iteratorStateAlternate.next = 9, componentInstanceOutgoing.loadOutputDeviceTree();
            case 9:
              if (!componentInstanceOutgoing.devicePointForm.deviceUuid || componentInstanceOutgoing.deviceOnlyBindingNode) {
                iteratorStateAlternate.next = 12;
                break;
              }
              return iteratorStateAlternate.next = 12, componentInstanceOutgoing.loadOutputDataPoints(componentInstanceOutgoing.devicePointForm.deviceUuid);
            case 12:
            case "end":
              return iteratorStateAlternate.stop();
          }
        }, resolveValueCandidate);
      }))();
}
export function loadOutputDeviceTree(this: any) {
      var componentInstancePending = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured(this: any) {
        var currentValueResolved: any, currentValueSelected: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateBackup?: any) {
          for (;;) switch (iteratorStateBackup.prev = iteratorStateBackup.next) {
            case 0:
              return componentInstancePending.deviceCatalogLoading = true, iteratorStateBackup.prev = 1, iteratorStateBackup.next = 4, monitorApi.monitorTree();
            case 4:
              currentValueResolved = iteratorStateBackup.sent;
              currentValueSelected = currentValueResolved.data && currentValueResolved.data.code === 0 && currentValueResolved.data.list || [];
              componentInstancePending.outputDeviceTree = componentInstancePending.prepareOutputDeviceTree(currentValueSelected);
            case 7:
              return iteratorStateBackup.prev = 7, componentInstancePending.deviceCatalogLoading = false, iteratorStateBackup.finish(7);
            case 10:
            case "end":
              return iteratorStateBackup.stop();
          }
        }, resolveValueCaptured, null, [[1,, 7, 10]]);
      }))();
}
export function prepareOutputDeviceTree(this: any, fieldValuePrepared?: any) {
      var componentInstancePreferred = this;
      return (fieldValuePrepared || []).map(function(this: any, entryItemSecondaryCandidate?: any) {
        return extendsHelper(extendsHelper({}, entryItemSecondaryCandidate), {}, {
          selectable: Boolean(entryItemSecondaryCandidate.value && entryItemSecondaryCandidate.value.type === 1),
          children: componentInstancePreferred.prepareOutputDeviceTree(entryItemSecondaryCandidate.children || [])
        });
      });
}
export function findOutputDevice(this: any, fieldValuePrimary?: any, fieldValueQueued?: any) {
      var currentValueShared: any,
        computedValueSeptenary = createForOfIteratorHelper(fieldValuePrimary || []);
      try {
        for (computedValueSeptenary.s(); !(currentValueShared = computedValueSeptenary.n()).done;) {
          var fieldValue = currentValueShared.value;
          if (fieldValue.key === fieldValueQueued) return fieldValue;
          var findOutputDeviceValueTertiary = this.findOutputDevice(fieldValue.children || [], fieldValueQueued);
          if (findOutputDeviceValueTertiary) return findOutputDeviceValueTertiary;
        }
      } catch (currentValueSource: any) {
        computedValueSeptenary.e(currentValueSource);
      } finally {
        computedValueSeptenary.f();
      }
      return null;
}
export function selectOutputDevice(this: any, fieldValueReceived?: any) {
      var componentInstancePrepared = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCombined(this: any) {
        var currentValueStaged: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCached?: any) {
          for (;;) switch (iteratorStateCached.prev = iteratorStateCached.next) {
            case 0:
              if (currentValueStaged = componentInstancePrepared.findOutputDevice(componentInstancePrepared.outputDeviceTree, fieldValueReceived), componentInstancePrepared.devicePointForm = {
                deviceUuid: fieldValueReceived || "",
                dataUuid: "",
                dataUuids: [],
                deviceName: currentValueStaged ? currentValueStaged.text : "",
                dataName: "",
                unit: "",
                dataPoints: []
              }, componentInstancePrepared.outputDataPoints = [], !fieldValueReceived || componentInstancePrepared.deviceOnlyBindingNode) {
                iteratorStateCached.next = 6;
                break;
              }
              return iteratorStateCached.next = 6, componentInstancePrepared.loadOutputDataPoints(fieldValueReceived);
            case 6:
            case "end":
              return iteratorStateCached.stop();
          }
        }, resolveValueCombined);
      }))();
}
export function loadOutputDataPoints(this: any, fieldValueResolved?: any) {
      var componentInstancePrimary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCompact(this: any) {
        var currentValueTarget: any, currentValueTemporary: any, currentValueUpdated: any, currentValueValidated: any, currentValueWorking: any, currentValueSecondaryEntry: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCandidate?: any) {
          for (;;) switch (iteratorStateCandidate.prev = iteratorStateCandidate.next) {
            case 0:
              if (currentValueTarget = componentInstancePrimary.findOutputDevice(componentInstancePrimary.outputDeviceTree, fieldValueResolved)) {
                iteratorStateCandidate.next = 3;
                break;
              }
              return iteratorStateCandidate.abrupt("return");
            case 3:
              return currentValueTemporary = componentInstancePrimary.deviceDataMultiSelect ? toConsumableArray(componentInstancePrimary.devicePointForm.dataUuids || []) : componentInstancePrimary.devicePointForm.dataUuid ? [componentInstancePrimary.devicePointForm.dataUuid] : [], componentInstancePrimary.deviceCatalogLoading = true, iteratorStateCandidate.prev = 5, currentValueUpdated = currentValueTarget.value || {}, iteratorStateCandidate.next = 9, monitorApi.fetchMonitorRealData({
                uuid: fieldValueResolved,
                IsRemoveGW: Boolean(currentValueUpdated.IsRemoteGw),
                ProjectUuid: currentValueUpdated.ProjectUUID || ""
              });
            case 9:
              currentValueValidated = iteratorStateCandidate.sent;
              currentValueWorking = currentValueValidated.data && currentValueValidated.data.code === 0 && currentValueValidated.data.realData || [];
              componentInstancePrimary.outputDataPoints = currentValueWorking.map(function(this: any, entryItemSecondaryContext?: any) {
                return {
                  dataUuid: entryItemSecondaryContext.mduid,
                  name: entryItemSecondaryContext.name,
                  value: entryItemSecondaryContext.value,
                  unit: entryItemSecondaryContext.unit || ""
                };
              });
              currentValueSecondaryEntry = componentInstancePrimary.outputDataPoints.filter(function(this: any, entryItemSecondaryReference?: any) {
                return currentValueTemporary.includes(entryItemSecondaryReference.dataUuid);
              });
              componentInstancePrimary.devicePointForm = extendsHelper(extendsHelper({}, componentInstancePrimary.devicePointForm), {}, {
                deviceName: currentValueTarget.text,
                dataUuid: componentInstancePrimary.deviceDataMultiSelect ? "" : currentValueSecondaryEntry[0] ? currentValueSecondaryEntry[0].dataUuid : "",
                dataUuids: componentInstancePrimary.deviceDataMultiSelect ? currentValueSecondaryEntry.map(function(this: any, entryItemSecondarySummary?: any) {
                  return entryItemSecondarySummary.dataUuid;
                }) : [],
                dataName: currentValueSecondaryEntry[0] ? currentValueSecondaryEntry[0].name : "",
                unit: currentValueSecondaryEntry[0] ? currentValueSecondaryEntry[0].unit : "",
                dataPoints: currentValueSecondaryEntry.map(function(this: any, entryItemSecondaryDetail?: any) {
                  return {
                    dataUuid: entryItemSecondaryDetail.dataUuid,
                    dataName: entryItemSecondaryDetail.name,
                    unit: entryItemSecondaryDetail.unit
                  };
                })
              });
            case 14:
              return iteratorStateCandidate.prev = 14, componentInstancePrimary.deviceCatalogLoading = false, iteratorStateCandidate.finish(14);
            case 17:
            case "end":
              return iteratorStateCandidate.stop();
          }
        }, resolveValueCompact, null, [[5,, 14, 17]]);
      }))();
}
export function selectOutputPoint(this: any, fieldValueSelected?: any) {
      var selectedValueSecondarySnapshot = this.deviceDataMultiSelect ? Array.isArray(fieldValueSelected) ? fieldValueSelected : [] : fieldValueSelected ? [fieldValueSelected] : [],
        derivedListSeptenary = this.outputDataPoints.filter(function(this: any, entryItemSecondaryPayload?: any) {
          return selectedValueSecondarySnapshot.includes(entryItemSecondaryPayload.dataUuid);
        });
      this.devicePointForm = extendsHelper(extendsHelper({}, this.devicePointForm), {}, {
        dataUuid: this.deviceDataMultiSelect ? "" : selectedValueSecondarySnapshot[0] || "",
        dataUuids: this.deviceDataMultiSelect ? selectedValueSecondarySnapshot : [],
        dataName: derivedListSeptenary[0] ? derivedListSeptenary[0].name : "",
        unit: derivedListSeptenary[0] ? derivedListSeptenary[0].unit : "",
        dataPoints: derivedListSeptenary.map(function(this: any, entryItemSecondaryResponse?: any) {
          return {
            dataUuid: entryItemSecondaryResponse.dataUuid,
            dataName: entryItemSecondaryResponse.name,
            unit: entryItemSecondaryResponse.unit
          };
        })
      });
}
export function confirmDevicePoint(this: any) {
      var devicePointFormValue = this.devicePointForm,
        selectedValueSecondaryHandle = this.deviceDataMultiSelect ? devicePointFormValue.dataUuids || [] : devicePointFormValue.dataUuid ? [devicePointFormValue.dataUuid] : [];
      if (!devicePointFormValue.deviceUuid || !this.deviceOnlyBindingNode && !selectedValueSecondaryHandle.length) return this.$message.warning(this.$t(this.deviceOnlyBindingNode ? "FlowManager.deviceRequired" : "FlowManager.dataPointRequired"));
      this.$set(this.nodeForm.configuration, "deviceUuid", devicePointFormValue.deviceUuid);
      this.deviceOnlyBindingNode ? (this.$delete(this.nodeForm.configuration, "dataUuid"), this.$delete(this.nodeForm.configuration, "dataUuids")) : this.deviceDataMultiSelect ? (this.$set(this.nodeForm.configuration, "dataUuids", toConsumableArray(selectedValueSecondaryHandle)), this.$delete(this.nodeForm.configuration, "dataUuid")) : (this.$set(this.nodeForm.configuration, "dataUuid", selectedValueSecondaryHandle[0]), this.$delete(this.nodeForm.configuration, "dataUuids"));
      this.nodeForm.additionalInfo || this.$set(this.nodeForm, "additionalInfo", {});
      this.$set(this.nodeForm.additionalInfo, "deviceDataBinding", {
        deviceName: devicePointFormValue.deviceName,
        dataName: devicePointFormValue.dataName,
        unit: devicePointFormValue.unit,
        dataPoints: devicePointFormValue.dataPoints || []
      });
      this.nodeForm.additionalInfo.deviceOutputBinding && this.$delete(this.nodeForm.additionalInfo, "deviceOutputBinding");
      this.applyNodeForm();
      this.devicePointVisible = false;
}
