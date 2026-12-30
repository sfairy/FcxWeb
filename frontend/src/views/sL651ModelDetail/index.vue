<template>
<a-card :title="$t(&quot;sl651.editModel&quot;)" :loading="loading">
  <template v-if="current">
    <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
      <a-form-item :label="$t(&quot;sl651.name&quot;)">
        <a-input maxlength="250" v-decorator="[&quot;name&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;sl651.required&quot;)}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t(&quot;sl651.description&quot;)">
        <a-textarea rows="4" maxlength="250" v-decorator="[&quot;dec&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;sl651.required&quot;)}]}]">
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
                <a-button type="primary" html-type="submit" :loading="submitting" v-auth="`edit`">
                  {{ $t("sl651.save") }}</a-button>
                  <a-button class="secondary" @click="back">
                    {{ $t("sl651.back") }}</a-button>
                  </a-form-item>
                </a-form>
              </template>
              <template v-else>
                <template v-if="loading">
                </template>
                <template v-else>
                  <a-empty :description="$t(&quot;sl651.notFound&quot;)">
                  </a-empty>
                </template>
              </template>
            </a-card>
</template>

<script>import * as module_58 from "@/utils/runtime/c7eb.js";
import * as module_59 from "@/utils/runtime/1da1.js";
import * as module_60 from "@/api/services/775d.js";
import * as module_63 from "@/utils/modules/2877.js";
import * as __inline_775d from "@/api/services/775d.js";
import * as __inline_4818 from "@/constants/modules/4818.js";
export default {
  name: "SL651ModelDetail",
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
      var vm75 = this;
      return module_59.a(module_58.a().mark(function fn77() {
        var local78;
        return module_58.a().wrap(function (param81) {
          for (;;) switch (param81.prev = param81.next) {
            case 0:
              return vm75.loading = true, param81.prev = 1, param81.next = 4, module_60.h({
                uuid: vm75.$route.params.uid
              });
            case 4:
              local78 = param81.sent;
              vm75.current = local78.data && local78.data.code === 0 && local78.data.list && local78.data.list[0];
              vm75.current && vm75.$nextTick(function () {
                return vm75.form.setFieldsValue({
                  name: vm75.current.name,
                  dec: vm75.current.dec,
                  SL651Mode: vm75.current.SL651Mode || "M2"
                });
              });
              param81.next = 12;
              break;
            case 9:
              param81.prev = 9;
              param81.t0 = param81.catch(1);
              vm75.$message.error(vm75.$t("sl651.loadFailed"));
            case 12:
              return param81.prev = 12, vm75.loading = false, param81.finish(12);
            case 15:
            case "end":
              return param81.stop();
          }
        }, fn77, null, [[1, 9, 12, 15]]);
      }))();
    },
    submit: function (param83) {
      var vm84 = this;
      param83.preventDefault();
      this.form.validateFields(function () {
        var local87 = module_59.a(module_58.a().mark(function fn91(param89, param90) {
          var local92;
          return module_58.a().wrap(function (param97) {
            for (;;) switch (param97.prev = param97.next) {
              case 0:
                if (!param89 && !vm84.submitting) {
                  param97.next = 2;
                  break;
                }
                return param97.abrupt("return");
              case 2:
                return vm84.submitting = true, param97.prev = 3, param97.next = 6, module_60.g({
                  uuid: vm84.$route.params.uid,
                  data: {
                    name: param90.name.trim(),
                    dec: param90.dec.trim(),
                    SL651Mode: param90.SL651Mode || "M2"
                  }
                });
              case 6:
                if ((local92 = param97.sent).data && local92.data.code === 200) {
                  param97.next = 10;
                  break;
                }
                return vm84.$message.error(local92.data && local92.data.msg || vm84.$t("sl651.saveFailed")), param97.abrupt("return");
              case 10:
                vm84.$message.success(vm84.$t("sl651.saveSuccess"));
                vm84.back();
                param97.next = 17;
                break;
              case 14:
                param97.prev = 14;
                param97.t0 = param97.catch(3);
                vm84.$message.error(vm84.$t("sl651.saveFailed"));
              case 17:
                return param97.prev = 17, vm84.submitting = false, param97.finish(17);
              case 20:
              case "end":
                return param97.stop();
            }
          }, fn91, null, [[3, 14, 17, 20]]);
        }));
        return function (param99, param100) {
          return local87.apply(this, arguments);
        };
      }());
    },
    back: function () {
      this.$router.push("/DeviceModel/SL651Model");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-1c60adb0.css"></style>
