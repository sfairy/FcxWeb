<template>
<a-card :title="$t('sl651.editModel')" :loading="loading">
  <template v-if="current">
    <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
      <a-form-item :label="$t('sl651.name')">
        <a-input :maxlength="250" v-decorator="['name',{rules:[{required:true,whitespace:true,message:$t('sl651.required')}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t('sl651.description')">
        <a-textarea :rows="4" :maxlength="250" v-decorator="['dec',{rules:[{required:true,whitespace:true,message:$t('sl651.required')}]}]">
        </a-textarea>
      </a-form-item>
      <a-form-item :label="$t('sl651.mode')">
        <a-select v-decorator="['SL651Mode',{initialValue:'M2'}]">
          <a-select-option value="M1">
            M1</a-select-option>
            <a-select-option value="M2">
              M2</a-select-option>
              <a-select-option value="M3">
                M3</a-select-option>
                <a-select-option value="M4">
                  M4</a-select-option>
                </a-select>
              </a-form-item>
              <a-form-item :wrapper-col="{span:14,offset:5}">
                <a-button type="primary" html-type="submit" :loading="submitting" v-auth:role="'edit'">
                  {{ $t('sl651.save') }}</a-button>
                  <a-button class="secondary" @click="back">
                    {{ $t('sl651.back') }}</a-button>
                  </a-form-item>
                </a-form>
              </template>
              <template v-else>
                <template v-if="!(loading)">
                  <a-empty :description="$t('sl651.notFound')">
                  </a-empty>
                </template>
              </template>
            </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as sl651Api from "@/api/services/Sl651Api";
export default defineLooseComponent({
  name: "SL651ModelDetail",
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
        var localValue: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, sl651Api.getSL651ModelList({
                uuid: componentInstance.$route.params.uid
              });
            case 4:
              localValue = prevValue.sent;
              componentInstance.current = localValue.data && localValue.data.code === 0 && localValue.data.list && localValue.data.list[0];
              componentInstance.current && componentInstance.$nextTick(function(this: any) {
                return componentInstance.form.setFieldsValue({
                  name: componentInstance.current.name,
                  dec: componentInstance.current.dec,
                  SL651Mode: componentInstance.current.SL651Mode || "M2"
                });
              });
              prevValue.next = 12;
              break;
            case 9:
              prevValue.prev = 9;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.$message.error(componentInstance.$t("sl651.loadFailed"));
            case 12:
              return prevValue.prev = 12, componentInstance.loading = false, prevValue.finish(12);
            case 15:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 9, 12, 15]]);
      }))();
    },
    submit: function(this: any, event?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var componentInstanceSecondary = this;
      event.preventDefault();
      this.form.validateFields(function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
        var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any, fieldValue?: any, recordItem?: any) {
          var currentValueSecondary: any;
          return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
            for (;;) switch (iteratorState.prev = iteratorState.next) {
              case 0:
                if (!fieldValue && !componentInstanceSecondary.submitting) {
                  iteratorState.next = 2;
                  break;
                }
                return iteratorState.abrupt("return");
              case 2:
                return componentInstanceSecondary.submitting = true, iteratorState.prev = 3, iteratorState.next = 6, sl651Api.editSL651Model({
                  uuid: componentInstanceSecondary.$route.params.uid,
                  data: {
                    name: recordItem.name.trim(),
                    dec: recordItem.dec.trim(),
                    SL651Mode: recordItem.SL651Mode || "M2"
                  }
                });
              case 6:
                if ((currentValueSecondary = iteratorState.sent).data && currentValueSecondary.data.code === 200) {
                  iteratorState.next = 10;
                  break;
                }
                return componentInstanceSecondary.$message.error(currentValueSecondary.data && currentValueSecondary.data.msg || componentInstanceSecondary.$t("sl651.saveFailed")), iteratorState.abrupt("return");
              case 10:
                componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("sl651.saveSuccess"));
                componentInstanceSecondary.back();
                iteratorState.next = 17;
                break;
              case 14:
                iteratorState.prev = 14;
                iteratorState.t0 = iteratorState.catch(3);
                componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("sl651.saveFailed"));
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
      this.$router.push("/DeviceModel/SL651Model");
    }
  }
});
</script>
<style src="@/styles/views/protocol/Sl651ModelDetail.css"></style>
