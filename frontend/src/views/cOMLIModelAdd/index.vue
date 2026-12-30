<template>
<a-card :title="$t(&quot;comli.addModel&quot;)">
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
      <a-button type="primary" html-type="submit" :loading="submitting" v-auth="`add`">
        {{ $t("comli.save") }}</a-button>
        <a-button class="secondary" @click="back">
          {{ $t("comli.cancel") }}</a-button>
        </a-form-item>
      </a-form>
    </a-card>
</template>

<script>import * as module_52 from "@/utils/runtime/c7eb.js";
import * as module_53 from "@/utils/runtime/1da1.js";
import * as module_54 from "@/api/services/1f0c.js";
import * as module_57 from "@/utils/modules/2877.js";
import * as __inline_1f0c from "@/api/services/1f0c.js";
import * as __inline_9d5e from "@/constants/modules/9d5e.js";
export default {
  name: "COMLIModelAdd",
  data: function () {
    return {
      form: this.$form.createForm(this),
      submitting: false
    };
  },
  methods: {
    submit: function (param69) {
      var vm70 = this;
      param69.preventDefault();
      this.form.validateFields(function () {
        var local73 = module_53.a(module_52.a().mark(function fn77(param75, param76) {
          var local78;
          return module_52.a().wrap(function (param83) {
            for (;;) switch (param83.prev = param83.next) {
              case 0:
                if (!param75 && !vm70.submitting) {
                  param83.next = 2;
                  break;
                }
                return param83.abrupt("return");
              case 2:
                return vm70.submitting = true, param83.prev = 3, param83.next = 6, module_54.e({
                  name: param76.name.trim(),
                  dec: param76.dec.trim()
                });
              case 6:
                if ((local78 = param83.sent).data && local78.data.code === 2002) {
                  param83.next = 10;
                  break;
                }
                return vm70.$message.error(local78.data && local78.data.msg || vm70.$t("comli.saveFailed")), param83.abrupt("return");
              case 10:
                vm70.$message.success(vm70.$t("comli.saveSuccess"));
                vm70.back();
                param83.next = 17;
                break;
              case 14:
                param83.prev = 14;
                param83.t0 = param83.catch(3);
                vm70.$message.error(vm70.$t("comli.saveFailed"));
              case 17:
                return param83.prev = 17, vm70.submitting = false, param83.finish(17);
              case 20:
              case "end":
                return param83.stop();
            }
          }, fn77, null, [[3, 14, 17, 20]]);
        }));
        return function (param85, param86) {
          return local73.apply(this, arguments);
        };
      }());
    },
    back: function () {
      this.$router.push("/DeviceModel/COMLIModel");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-aee4c028.css"></style>
<style src="@/styles/chunks/chunk-52d7c5de.css"></style>
