<template>
<a-card :title="$t('ethernetip.editModel')" :loading="loading">
  <template v-if="current">
    <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
      <a-form-item :label="$t('ethernetip.name')">
        <a-input :maxlength="250" v-decorator="['name',{rules:[{required:true,whitespace:true,message:$t('ethernetip.required')},{max:250}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t('ethernetip.description')">
        <a-textarea :rows="4" :maxlength="250" v-decorator="['dec',{rules:[{required:true,whitespace:true,message:$t('ethernetip.required')},{max:250}]}]">
        </a-textarea>
      </a-form-item>
      <a-form-item :wrapper-col="{span:14,offset:5}">
        <a-button type="primary" html-type="submit" :loading="submitting" v-auth:role="'edit'">
          {{ $t('ethernetip.save') }}</a-button>
          <a-button class="secondary" :disabled="submitting" @click="back">
            {{ $t('ethernetip.back') }}</a-button>
          </a-form-item>
        </a-form>
      </template>
      <template v-else>
        <template v-if="!(loading)">
          <a-empty :description="$t('ethernetip.notFound')">
          </a-empty>
        </template>
      </template>
    </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as ethernetIpApi from "@/api/services/EthernetIpApi";
export default defineLooseComponent({
  name: "EthernetIPModelDetail",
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
              return componentInstance.loading = true, componentInstance.current = null, prevValue.prev = 2, prevValue.next = 5, ethernetIpApi.getEthernetIPModelList({
                uuid: componentInstance.$route.params.uid
              });
            case 5:
              localValue = prevValue.sent;
              currentValueSecondary = localValue.data && localValue.data.code === 0 && Array.isArray(localValue.data.list);
              componentInstance.current = currentValueSecondary ? localValue.data.list[0] : null;
              currentValueSecondary || componentInstance.$message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstance.$t("ethernetip.loadFailed"));
              componentInstance.current && componentInstance.$nextTick(function(this: any) {
                return componentInstance.form.setFieldsValue({
                  name: componentInstance.current.name,
                  dec: componentInstance.current.dec
                });
              });
              prevValue.next = 16;
              break;
            case 12:
              prevValue.prev = 12;
              prevValue.t0 = prevValue.catch(2);
              componentInstance.current = null;
              componentInstance.$message.error(componentInstance.$t("ethernetip.loadFailed"));
            case 16:
              return prevValue.prev = 16, componentInstance.loading = false, prevValue.finish(16);
            case 19:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[2, 12, 16, 19]]);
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
                return componentInstanceSecondary.submitting = true, iteratorState.prev = 3, iteratorState.next = 6, ethernetIpApi.editEthernetIPModel({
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
                return componentInstanceSecondary.$message.error(currentValueTertiary.data && currentValueTertiary.data.msg ? currentValueTertiary.data.msg : componentInstanceSecondary.$t("ethernetip.saveFailed")), iteratorState.abrupt("return");
              case 10:
                componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("ethernetip.saveSuccess"));
                componentInstanceSecondary.back();
                iteratorState.next = 17;
                break;
              case 14:
                iteratorState.prev = 14;
                iteratorState.t0 = iteratorState.catch(3);
                componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("ethernetip.saveFailed"));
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
      this.$router.push("/DeviceModel/EthernetIPModel");
    }
  }
});
</script>
<style src="@/styles/views/protocol/EthernetIpModelDetail.css"></style>
