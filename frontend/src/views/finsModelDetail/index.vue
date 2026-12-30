<template>
<a-card :title="$t(&quot;fins.editModel&quot;)" :loading="loading">
  <template v-if="current">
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
        <a-button type="primary" html-type="submit" :loading="submitting" v-auth="`edit`">
          {{ $t("fins.save") }}</a-button>
          <a-button :disabled="submitting" class="secondary" @click="back">
            {{ $t("fins.back") }}</a-button>
          </a-form-item>
        </a-form>
      </template>
      <template v-else>
        <template v-if="loading">
        </template>
        <template v-else>
          <a-empty :description="$t(&quot;fins.notFound&quot;)">
          </a-empty>
        </template>
      </template>
    </a-card>
</template>

<script>import * as module_4 from "@/utils/runtime/c7eb.js";
import * as module_5 from "@/utils/runtime/1da1.js";
import * as module_6 from "@/api/services/ea78.js";
import * as module_9 from "@/utils/modules/2877.js";
import * as __inline_ea78 from "@/api/services/ea78.js";
import * as __inline_78aa from "@/constants/modules/78aa.js";
export default {
  name: "FinsModelDetail",
  authorize: {
    submit: "edit"
  },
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
      var vm21 = this;
      return module_5.a(module_4.a().mark(function fn23() {
        var local24, local25;
        return module_4.a().wrap(function (param29) {
          for (;;) switch (param29.prev = param29.next) {
            case 0:
              return vm21.loading = true, param29.prev = 1, param29.next = 4, module_6.i({
                uuid: vm21.$route.params.uid
              });
            case 4:
              local24 = param29.sent;
              local25 = local24.data && local24.data.code === 0 && Array.isArray(local24.data.list);
              vm21.current = local25 ? local24.data.list[0] : null;
              local25 || vm21.$message.error(local24.data && local24.data.msg ? local24.data.msg : vm21.$t("fins.loadFailed"));
              vm21.current && vm21.$nextTick(function () {
                return vm21.form.setFieldsValue({
                  name: vm21.current.name,
                  dec: vm21.current.dec
                });
              });
              param29.next = 15;
              break;
            case 11:
              param29.prev = 11;
              param29.t0 = param29.catch(1);
              vm21.current = null;
              vm21.$message.error(vm21.$t("fins.loadFailed"));
            case 15:
              return param29.prev = 15, vm21.loading = false, param29.finish(15);
            case 18:
            case "end":
              return param29.stop();
          }
        }, fn23, null, [[1, 11, 15, 18]]);
      }))();
    },
    submit: function (param31) {
      var vm32 = this;
      param31.preventDefault();
      !this.submitting && this.current && this.form.validateFields(function () {
        var local35 = module_5.a(module_4.a().mark(function fn39(param37, param38) {
          var local40;
          return module_4.a().wrap(function (param45) {
            for (;;) switch (param45.prev = param45.next) {
              case 0:
                if (!param37) {
                  param45.next = 2;
                  break;
                }
                return param45.abrupt("return");
              case 2:
                return vm32.submitting = true, param45.prev = 3, param45.next = 6, module_6.h({
                  uuid: vm32.$route.params.uid,
                  data: {
                    name: param38.name.trim(),
                    dec: param38.dec.trim()
                  }
                });
              case 6:
                if ((local40 = param45.sent).data && local40.data.code === 200) {
                  param45.next = 10;
                  break;
                }
                return vm32.$message.error(local40.data && local40.data.msg ? local40.data.msg : vm32.$t("fins.saveFailed")), param45.abrupt("return");
              case 10:
                vm32.$message.success(vm32.$t("fins.saveSuccess"));
                vm32.back();
                param45.next = 17;
                break;
              case 14:
                param45.prev = 14;
                param45.t0 = param45.catch(3);
                vm32.$message.error(vm32.$t("fins.saveFailed"));
              case 17:
                return param45.prev = 17, vm32.submitting = false, param45.finish(17);
              case 20:
              case "end":
                return param45.stop();
            }
          }, fn39, null, [[3, 14, 17, 20]]);
        }));
        return function (param47, param48) {
          return local35.apply(this, arguments);
        };
      }());
    },
    back: function () {
      this.$router.push("/DeviceModel/FinsModel");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-c5df8dae.css"></style>
