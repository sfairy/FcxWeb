<template>
<a-card :title="$t('ethernetip.editModel')" :loading="loading">
  <template v-if="current">
    <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
      <a-form-item :label="$t('ethernetip.name')">
        <a-input maxlength="250" v-decorator="['name',{rules:[{required:true,whitespace:true,message:$t('ethernetip.required')},{max:250}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t('ethernetip.description')">
        <a-textarea rows="4" maxlength="250" v-decorator="['dec',{rules:[{required:true,whitespace:true,message:$t('ethernetip.required')},{max:250}]}]">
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
          <a-empty :description="$t('ethernetip.notFound')">
          </a-empty>
        </template>
      </template>
    </a-card>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as ethernetIpApi from "@/api/services/ethernetIpApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue, localValue2;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, componentInstance.current = null, prevValue.prev = 2, prevValue.next = 5, ethernetIpApi.getEthernetIPModelList({
                uuid: componentInstance.$route.params.uid
              });
            case 5:
              localValue = prevValue.sent;
              localValue2 = localValue.data && localValue.data.code === 0 && Array.isArray(localValue.data.list);
              componentInstance.current = localValue2 ? localValue.data.list[0] : null;
              localValue2 || componentInstance.$message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstance.$t("ethernetip.loadFailed"));
              componentInstance.current && componentInstance.$nextTick(function () {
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
    submit: function (event) {
      var componentInstance2 = this;
      event.preventDefault();
      !this.submitting && this.current && this.form.validateFields(function () {
        var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2(value, record) {
          var localValue3;
          return regeneratorRuntime.a().wrap(function (prevValue2) {
            for (;;) switch (prevValue2.prev = prevValue2.next) {
              case 0:
                if (!value) {
                  prevValue2.next = 2;
                  break;
                }
                return prevValue2.abrupt("return");
              case 2:
                return componentInstance2.submitting = true, prevValue2.prev = 3, prevValue2.next = 6, ethernetIpApi.editEthernetIPModel({
                  uuid: componentInstance2.$route.params.uid,
                  data: {
                    name: record.name.trim(),
                    dec: record.dec.trim()
                  }
                });
              case 6:
                if ((localValue3 = prevValue2.sent).data && localValue3.data.code === 200) {
                  prevValue2.next = 10;
                  break;
                }
                return componentInstance2.$message.error(localValue3.data && localValue3.data.msg ? localValue3.data.msg : componentInstance2.$t("ethernetip.saveFailed")), prevValue2.abrupt("return");
              case 10:
                componentInstance2.$message.success(componentInstance2.$t("ethernetip.saveSuccess"));
                componentInstance2.back();
                prevValue2.next = 17;
                break;
              case 14:
                prevValue2.prev = 14;
                prevValue2.t0 = prevValue2.catch(3);
                componentInstance2.$message.error(componentInstance2.$t("ethernetip.saveFailed"));
              case 17:
                return prevValue2.prev = 17, componentInstance2.submitting = false, prevValue2.finish(17);
              case 20:
              case "end":
                return prevValue2.stop();
            }
          }, resolveValue2, null, [[3, 14, 17, 20]]);
        }));
        return function (itemValue, currentValue) {
          return resolvedValue.apply(this, arguments);
        };
      }());
    },
    back: function () {
      this.$router.push("/DeviceModel/EthernetIPModel");
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-ae9c44ec.css */
.secondary {
  margin-left: 8px;
}
</style>
