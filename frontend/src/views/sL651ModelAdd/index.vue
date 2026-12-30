<template>
<a-card :title="$t(&quot;sl651.addModel&quot;)">
  <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
    <a-form-item :label="$t(&quot;sl651.name&quot;)">
      <a-input maxlength="250" v-decorator="[&quot;name&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;sl651.required&quot;)},{max:250}]}]">
      </a-input>
    </a-form-item>
    <a-form-item :label="$t(&quot;sl651.description&quot;)">
      <a-textarea rows="4" maxlength="250" v-decorator="[&quot;dec&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;sl651.required&quot;)},{max:250}]}]">
      </a-textarea>
    </a-form-item>
    <a-form-item :label="$t(&quot;sl651.mode&quot;)">
      <a-select v-decorator="[&quot;SL651Mode&quot;,{initialValue:&quot;M2&quot;}]">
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
              <a-button type="primary" html-type="submit" :loading="submitting" v-auth="`add`">
                {{ $t("sl651.save") }}</a-button>
                <a-button class="secondary" @click="back">
                  {{ $t("sl651.cancel") }}</a-button>
                </a-form-item>
              </a-form>
            </a-card>
</template>

<script>import * as module_4 from "@/utils/runtime/c7eb.js";
import * as module_5 from "@/utils/runtime/1da1.js";
import * as module_6 from "@/api/services/775d.js";
import * as module_9 from "@/utils/modules/2877.js";
import * as __inline_775d from "@/api/services/775d.js";
import * as __inline_564b from "@/constants/modules/564b.js";
export default {
  name: "SL651ModelAdd",
  data: function () {
    return {
      form: this.$form.createForm(this),
      submitting: false
    };
  },
  methods: {
    submit: function (param21) {
      var vm22 = this;
      param21.preventDefault();
      this.form.validateFields(function () {
        var local25 = module_5.a(module_4.a().mark(function fn29(param27, param28) {
          var local30;
          return module_4.a().wrap(function (param35) {
            for (;;) switch (param35.prev = param35.next) {
              case 0:
                if (!param27 && !vm22.submitting) {
                  param35.next = 2;
                  break;
                }
                return param35.abrupt("return");
              case 2:
                return vm22.submitting = true, param35.prev = 3, param35.next = 6, module_6.e({
                  name: param28.name.trim(),
                  dec: param28.dec.trim(),
                  SL651Mode: param28.SL651Mode || "M2"
                });
              case 6:
                if ((local30 = param35.sent).data && local30.data.code === 2002) {
                  param35.next = 10;
                  break;
                }
                return vm22.$message.error(local30.data && local30.data.msg || vm22.$t("sl651.saveFailed")), param35.abrupt("return");
              case 10:
                vm22.$message.success(vm22.$t("sl651.saveSuccess"));
                vm22.back();
                param35.next = 17;
                break;
              case 14:
                param35.prev = 14;
                param35.t0 = param35.catch(3);
                vm22.$message.error(vm22.$t("sl651.saveFailed"));
              case 17:
                return param35.prev = 17, vm22.submitting = false, param35.finish(17);
              case 20:
              case "end":
                return param35.stop();
            }
          }, fn29, null, [[3, 14, 17, 20]]);
        }));
        return function (param37, param38) {
          return local25.apply(this, arguments);
        };
      }());
    },
    back: function () {
      this.$router.push("/DeviceModel/SL651Model");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-2d9e4e94.css"></style>
<style src="@/styles/chunks/chunk-07743724.css"></style>
