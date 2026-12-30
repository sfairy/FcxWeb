<template>
<a-card :title="$t(&quot;ethernetip.editModel&quot;)" :loading="loading">
  <template v-if="current">
    <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
      <a-form-item :label="$t(&quot;ethernetip.name&quot;)">
        <a-input maxlength="250" v-decorator="[&quot;name&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;ethernetip.required&quot;)},{max:250}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t(&quot;ethernetip.description&quot;)">
        <a-textarea rows="4" maxlength="250" v-decorator="[&quot;dec&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;ethernetip.required&quot;)},{max:250}]}]">
        </a-textarea>
      </a-form-item>
      <a-form-item :wrapper-col="{span:14,offset:5}">
        <a-button type="primary" html-type="submit" :loading="submitting" v-auth="`edit`">
          {{ " "+$t("ethernetip.save")+" " }}</a-button>
          <a-button :disabled="submitting" class="secondary" @click="back">
            {{ $t("ethernetip.back") }}</a-button>
          </a-form-item>
        </a-form>
      </template>
      <template v-else>
        <template v-if="loading">
        </template>
        <template v-else>
          <a-empty :description="$t(&quot;ethernetip.notFound&quot;)">
          </a-empty>
        </template>
      </template>
    </a-card>
</template>

<script>import * as module_52 from "@/utils/runtime/c7eb.js";
import * as module_53 from "@/utils/runtime/1da1.js";
import * as module_54 from "@/api/services/2751.js";
import * as module_57 from "@/utils/modules/2877.js";
import * as __inline_2751 from "@/api/services/2751.js";
import * as __inline_f5a2 from "@/constants/modules/f5a2.js";
export default {
  name: "EthernetIPModelDetail",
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
      var vm69 = this;
      return module_53.a(module_52.a().mark(function fn71() {
        var local72, local73;
        return module_52.a().wrap(function (param77) {
          for (;;) switch (param77.prev = param77.next) {
            case 0:
              return vm69.loading = true, vm69.current = null, param77.prev = 2, param77.next = 5, module_54.h({
                uuid: vm69.$route.params.uid
              });
            case 5:
              local72 = param77.sent;
              local73 = local72.data && local72.data.code === 0 && Array.isArray(local72.data.list);
              vm69.current = local73 ? local72.data.list[0] : null;
              local73 || vm69.$message.error(local72.data && local72.data.msg ? local72.data.msg : vm69.$t("ethernetip.loadFailed"));
              vm69.current && vm69.$nextTick(function () {
                return vm69.form.setFieldsValue({
                  name: vm69.current.name,
                  dec: vm69.current.dec
                });
              });
              param77.next = 16;
              break;
            case 12:
              param77.prev = 12;
              param77.t0 = param77.catch(2);
              vm69.current = null;
              vm69.$message.error(vm69.$t("ethernetip.loadFailed"));
            case 16:
              return param77.prev = 16, vm69.loading = false, param77.finish(16);
            case 19:
            case "end":
              return param77.stop();
          }
        }, fn71, null, [[2, 12, 16, 19]]);
      }))();
    },
    submit: function (param79) {
      var vm80 = this;
      param79.preventDefault();
      !this.submitting && this.current && this.form.validateFields(function () {
        var local83 = module_53.a(module_52.a().mark(function fn87(param85, param86) {
          var local88;
          return module_52.a().wrap(function (param93) {
            for (;;) switch (param93.prev = param93.next) {
              case 0:
                if (!param85) {
                  param93.next = 2;
                  break;
                }
                return param93.abrupt("return");
              case 2:
                return vm80.submitting = true, param93.prev = 3, param93.next = 6, module_54.g({
                  uuid: vm80.$route.params.uid,
                  data: {
                    name: param86.name.trim(),
                    dec: param86.dec.trim()
                  }
                });
              case 6:
                if ((local88 = param93.sent).data && local88.data.code === 200) {
                  param93.next = 10;
                  break;
                }
                return vm80.$message.error(local88.data && local88.data.msg ? local88.data.msg : vm80.$t("ethernetip.saveFailed")), param93.abrupt("return");
              case 10:
                vm80.$message.success(vm80.$t("ethernetip.saveSuccess"));
                vm80.back();
                param93.next = 17;
                break;
              case 14:
                param93.prev = 14;
                param93.t0 = param93.catch(3);
                vm80.$message.error(vm80.$t("ethernetip.saveFailed"));
              case 17:
                return param93.prev = 17, vm80.submitting = false, param93.finish(17);
              case 20:
              case "end":
                return param93.stop();
            }
          }, fn87, null, [[3, 14, 17, 20]]);
        }));
        return function (param95, param96) {
          return local83.apply(this, arguments);
        };
      }());
    },
    back: function () {
      this.$router.push("/DeviceModel/EthernetIPModel");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-ae9c44ec.css"></style>
