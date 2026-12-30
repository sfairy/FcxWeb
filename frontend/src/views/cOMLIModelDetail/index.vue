<template>
<a-card :title="$t(&quot;comli.editModel&quot;)" :loading="loading">
  <template v-if="current">
    <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
      <a-form-item :label="$t(&quot;comli.name&quot;)">
        <a-input maxlength="250" v-decorator="[&quot;name&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;comli.required&quot;)},{max:250}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t(&quot;comli.description&quot;)">
        <a-textarea rows="4" maxlength="250" v-decorator="[&quot;dec&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;comli.required&quot;)},{max:250}]}]">
        </a-textarea>
      </a-form-item>
      <a-form-item :wrapper-col="{span:14,offset:5}">
        <a-button type="primary" html-type="submit" :loading="submitting" v-auth="`edit`">
          {{ $t("comli.save") }}</a-button>
          <a-button class="secondary" @click="back">
            {{ $t("comli.back") }}</a-button>
          </a-form-item>
        </a-form>
      </template>
      <template v-else>
        <template v-if="loading">
        </template>
        <template v-else>
          <a-empty :description="$t(&quot;comli.notFound&quot;)">
          </a-empty>
        </template>
      </template>
    </a-card>
</template>

<script>import * as module_46 from "@/utils/runtime/c7eb.js";
import * as module_47 from "@/utils/runtime/1da1.js";
import * as module_48 from "@/api/services/1f0c.js";
import * as module_51 from "@/utils/modules/2877.js";
import * as __inline_1f0c from "@/api/services/1f0c.js";
import * as __inline_806e from "@/constants/modules/806e.js";
export default {
  name: "COMLIModelDetail",
  data: function () {
    return {
      form: this.$form.createForm(this),
      current: null,
      loading: false,
      submitting: false
    };
  },
  created: function () {
    this.load();
  },
  methods: {
    load: function () {
      var vm63 = this;
      return module_47.a(module_46.a().mark(function fn65() {
        var local66;
        return module_46.a().wrap(function (param69) {
          for (;;) switch (param69.prev = param69.next) {
            case 0:
              return vm63.loading = true, param69.prev = 1, param69.next = 4, module_48.h({
                uuid: vm63.$route.params.uid
              });
            case 4:
              local66 = param69.sent;
              vm63.current = local66.data && local66.data.code === 0 && local66.data.list && local66.data.list[0];
              vm63.current && vm63.$nextTick(function () {
                return vm63.form.setFieldsValue({
                  name: vm63.current.name,
                  dec: vm63.current.dec
                });
              });
              param69.next = 12;
              break;
            case 9:
              param69.prev = 9;
              param69.t0 = param69.catch(1);
              vm63.$message.error(vm63.$t("comli.loadFailed"));
            case 12:
              return param69.prev = 12, vm63.loading = false, param69.finish(12);
            case 15:
            case "end":
              return param69.stop();
          }
        }, fn65, null, [[1, 9, 12, 15]]);
      }))();
    },
    submit: function (param71) {
      var vm72 = this;
      param71.preventDefault();
      this.form.validateFields(function () {
        var local75 = module_47.a(module_46.a().mark(function fn79(param77, param78) {
          var local80;
          return module_46.a().wrap(function (param85) {
            for (;;) switch (param85.prev = param85.next) {
              case 0:
                if (!param77 && !vm72.submitting) {
                  param85.next = 2;
                  break;
                }
                return param85.abrupt("return");
              case 2:
                return vm72.submitting = true, param85.prev = 3, param85.next = 6, module_48.g({
                  uuid: vm72.$route.params.uid,
                  data: {
                    name: param78.name.trim(),
                    dec: param78.dec.trim()
                  }
                });
              case 6:
                if ((local80 = param85.sent).data && local80.data.code === 200) {
                  param85.next = 10;
                  break;
                }
                return vm72.$message.error(local80.data && local80.data.msg || vm72.$t("comli.saveFailed")), param85.abrupt("return");
              case 10:
                vm72.$message.success(vm72.$t("comli.saveSuccess"));
                vm72.back();
                param85.next = 17;
                break;
              case 14:
                param85.prev = 14;
                param85.t0 = param85.catch(3);
                vm72.$message.error(vm72.$t("comli.saveFailed"));
              case 17:
                return param85.prev = 17, vm72.submitting = false, param85.finish(17);
              case 20:
              case "end":
                return param85.stop();
            }
          }, fn79, null, [[3, 14, 17, 20]]);
        }));
        return function (param87, param88) {
          return local75.apply(this, arguments);
        };
      }());
    },
    back: function () {
      this.$router.push("/DeviceModel/COMLIModel");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-08048f9e.css"></style>
