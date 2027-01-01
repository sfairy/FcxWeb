<template>
<a-card :title="$t('sl651.addModel')">
  <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
    <a-form-item :label="$t('sl651.name')">
      <a-input :maxlength="250" v-decorator="['name',{rules:[{required:true,whitespace:true,message:$t('sl651.required')},{max:250}]}]">
      </a-input>
    </a-form-item>
    <a-form-item :label="$t('sl651.description')">
      <a-textarea :rows="4" :maxlength="250" v-decorator="['dec',{rules:[{required:true,whitespace:true,message:$t('sl651.required')},{max:250}]}]">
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
              <a-button type="primary" html-type="submit" :loading="submitting" v-auth:role="'add'">
                {{ $t('sl651.save') }}</a-button>
                <a-button class="secondary" @click="back">
                  {{ $t('sl651.cancel') }}</a-button>
                </a-form-item>
              </a-form>
            </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as sl651Api from "@/api/services/Sl651Api";
export default defineLooseComponent({
  name: "SL651ModelAdd",
  data: function(this: any) {
    return {
      form: this.$form.createForm(this),
      submitting: false
    };
  },
  methods: {
    submit: function(this: any, event?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var componentInstance = this;
      event.preventDefault();
      this.form.validateFields(function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
        var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any, fieldValue?: any, recordItem?: any) {
          var localValue: any;
          return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
            for (;;) switch (prevValue.prev = prevValue.next) {
              case 0:
                if (!fieldValue && !componentInstance.submitting) {
                  prevValue.next = 2;
                  break;
                }
                return prevValue.abrupt("return");
              case 2:
                return componentInstance.submitting = true, prevValue.prev = 3, prevValue.next = 6, sl651Api.addSL651Model({
                  name: recordItem.name.trim(),
                  dec: recordItem.dec.trim(),
                  SL651Mode: recordItem.SL651Mode || "M2"
                });
              case 6:
                if ((localValue = prevValue.sent).data && localValue.data.code === 2002) {
                  prevValue.next = 10;
                  break;
                }
                return componentInstance.$message.error(localValue.data && localValue.data.msg || componentInstance.$t("sl651.saveFailed")), prevValue.abrupt("return");
              case 10:
                componentInstance.$message.success(componentInstance.$t("sl651.saveSuccess"));
                componentInstance.back();
                prevValue.next = 17;
                break;
              case 14:
                prevValue.prev = 14;
                prevValue.t0 = prevValue.catch(3);
                componentInstance.$message.error(componentInstance.$t("sl651.saveFailed"));
              case 17:
                return prevValue.prev = 17, componentInstance.submitting = false, prevValue.finish(17);
              case 20:
              case "end":
                return prevValue.stop();
            }
          }, resolveValue, null, [[3, 14, 17, 20]]);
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
<style src="@/styles/views/protocol/Sl651ModelAdd.css"></style>

