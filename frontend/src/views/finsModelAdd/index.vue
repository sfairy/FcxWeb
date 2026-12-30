<template>
<a-card :title="$t(&quot;fins.addModel&quot;)" :loading="loading">
  <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
    <a-form-item :label="$t(&quot;fins.modelName&quot;)">
      <a-input maxlength="250" v-decorator="[&quot;name&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;fins.required&quot;)},{max:250,message:$t(&quot;fins.invalidPoint&quot;)}]}]">
      </a-input>
    </a-form-item>
    <a-form-item :label="$t(&quot;fins.modelDescription&quot;)">
      <a-textarea rows="4" maxlength="250" v-decorator="[&quot;dec&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;fins.required&quot;)},{max:250,message:$t(&quot;fins.invalidPoint&quot;)}]}]">
      </a-textarea>
    </a-form-item>
    <a-form-item :wrapper-col="{span:14,offset:5}">
      <a-button type="primary" html-type="submit" :loading="submitting" v-auth="`add`">
        {{ $t("fins.save") }}</a-button>
        <a-button :disabled="submitting" class="secondary" @click="back">
          {{ $t("fins.cancel") }}</a-button>
        </a-form-item>
      </a-form>
    </a-card>
</template>

<script>import * as module_16 from "@/utils/runtime/c7eb.js";
import * as module_17 from "@/utils/runtime/1da1.js";
import * as module_18 from "@/api/services/ea78.js";
import * as module_21 from "@/utils/modules/2877.js";
import * as __inline_ea78 from "@/api/services/ea78.js";
import * as __inline_221d from "@/constants/modules/221d.js";
export default {
  name: "FinsModelAdd",
  authorize: {
    submit: "add"
  },
  data: function () {
    return {
      form: this.$form.createForm(this),
      loading: false,
      submitting: false
    };
  },
  methods: {
    submit: function (param33) {
      var vm34 = this;
      param33.preventDefault();
      this.submitting || this.form.validateFields(function () {
        var local37 = module_17.a(module_16.a().mark(function fn41(param39, param40) {
          var local42;
          return module_16.a().wrap(function (param47) {
            for (;;) switch (param47.prev = param47.next) {
              case 0:
                if (!param39) {
                  param47.next = 2;
                  break;
                }
                return param47.abrupt("return");
              case 2:
                return vm34.submitting = true, param47.prev = 3, param47.next = 6, module_18.f({
                  name: param40.name.trim(),
                  dec: param40.dec.trim()
                });
              case 6:
                if ((local42 = param47.sent).data && local42.data.code === 2002) {
                  param47.next = 10;
                  break;
                }
                return vm34.$message.error(local42.data && local42.data.msg ? local42.data.msg : vm34.$t("fins.saveFailed")), param47.abrupt("return");
              case 10:
                vm34.$message.success(vm34.$t("fins.saveSuccess"));
                vm34.back();
                param47.next = 17;
                break;
              case 14:
                param47.prev = 14;
                param47.t0 = param47.catch(3);
                vm34.$message.error(vm34.$t("fins.saveFailed"));
              case 17:
                return param47.prev = 17, vm34.submitting = false, param47.finish(17);
              case 20:
              case "end":
                return param47.stop();
            }
          }, fn41, null, [[3, 14, 17, 20]]);
        }));
        return function (param49, param50) {
          return local37.apply(this, arguments);
        };
      }());
    },
    back: function () {
      this.$router.push("/DeviceModel/FinsModel");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-d1f5f36c.css"></style>
<style src="@/styles/chunks/chunk-85a4d0fe.css"></style>
