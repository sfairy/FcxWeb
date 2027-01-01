<template>
<a-card :title="$t('fins.editModel')" :loading="loading">
  <template v-if="current">
    <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
      <a-form-item :label="$t('fins.modelName')">
        <a-input :maxlength="250" v-decorator="['name',{rules:[{required:true,whitespace:true,message:$t('fins.required')},{max:250,message:$t('fins.invalidPoint')}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t('fins.modelDescription')">
        <a-textarea :rows="4" :maxlength="250" v-decorator="['dec',{rules:[{required:true,whitespace:true,message:$t('fins.required')},{max:250,message:$t('fins.invalidPoint')}]}]">
        </a-textarea>
      </a-form-item>
      <a-form-item :wrapper-col="{span:14,offset:5}">
        <a-button type="primary" html-type="submit" :loading="submitting" v-auth:role="'edit'">
          {{ $t('fins.save') }}</a-button>
          <a-button class="secondary" :disabled="submitting" @click="back">
            {{ $t('fins.back') }}</a-button>
          </a-form-item>
        </a-form>
      </template>
      <template v-else>
        <template v-if="!(loading)">
          <a-empty :description="$t('fins.notFound')">
          </a-empty>
        </template>
      </template>
    </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as finsApi from "@/api/services/FinsApi";
export default defineLooseComponent({
  name: "FinsModelDetail",
  authorize: {
    submit: "edit"
  },
  data: function(this: any) {
    return {
      form: this.$form.createForm(this),
      current: null,
      loading: false,
      submitting: false
    };
  },
  created: function(this: any) {
    this.load();
  },
  methods: {
    load: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var localValue: any, currentValueSecondary: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, finsApi.getFinsModelList({
                uuid: componentInstance.$route.params.uid
              });
            case 4:
              localValue = prevValue.sent;
              currentValueSecondary = localValue.data && localValue.data.code === 0 && Array.isArray(localValue.data.list);
              componentInstance.current = currentValueSecondary ? localValue.data.list[0] : null;
              currentValueSecondary || componentInstance.$message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstance.$t("fins.loadFailed"));
              componentInstance.current && componentInstance.$nextTick(function(this: any) {
                return componentInstance.form.setFieldsValue({
                  name: componentInstance.current.name,
                  dec: componentInstance.current.dec
                });
              });
              prevValue.next = 15;
              break;
            case 11:
              prevValue.prev = 11;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.current = null;
              componentInstance.$message.error(componentInstance.$t("fins.loadFailed"));
            case 15:
              return prevValue.prev = 15, componentInstance.loading = false, prevValue.finish(15);
            case 18:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 11, 15, 18]]);
      }))();
    },
    submit: function(this: any, event?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var componentInstanceSecondary = this;
      event.preventDefault();
      !this.submitting && this.current && this.form.validateFields(function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
        var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any, fieldValue?: any, recordItem?: any) {
          var currentValueTertiary: any;
          return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
            for (;;) switch (iteratorState.prev = iteratorState.next) {
              case 0:
                if (!fieldValue) {
                  iteratorState.next = 2;
                  break;
                }
                return iteratorState.abrupt("return");
              case 2:
                return componentInstanceSecondary.submitting = true, iteratorState.prev = 3, iteratorState.next = 6, finsApi.editFinsModel({
                  uuid: componentInstanceSecondary.$route.params.uid,
                  data: {
                    name: recordItem.name.trim(),
                    dec: recordItem.dec.trim()
                  }
                });
              case 6:
                if ((currentValueTertiary = iteratorState.sent).data && currentValueTertiary.data.code === 200) {
                  iteratorState.next = 10;
                  break;
                }
                return componentInstanceSecondary.$message.error(currentValueTertiary.data && currentValueTertiary.data.msg ? currentValueTertiary.data.msg : componentInstanceSecondary.$t("fins.saveFailed")), iteratorState.abrupt("return");
              case 10:
                componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("fins.saveSuccess"));
                componentInstanceSecondary.back();
                iteratorState.next = 17;
                break;
              case 14:
                iteratorState.prev = 14;
                iteratorState.t0 = iteratorState.catch(3);
                componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("fins.saveFailed"));
              case 17:
                return iteratorState.prev = 17, componentInstanceSecondary.submitting = false, iteratorState.finish(17);
              case 20:
              case "end":
                return iteratorState.stop();
            }
          }, resolveValueSecondary, null, [[3, 14, 17, 20]]);
        }));
        return function(this: any, itemValue?: any, currentValue?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
          return resolvedValue.apply(this, arguments as any);
        };
      }());
    },
    back: function(this: any) {
      this.$router.push("/DeviceModel/FinsModel");
    }
  }
});
</script>
<style src="@/styles/views/protocol/FinsModelDetail.css"></style>
