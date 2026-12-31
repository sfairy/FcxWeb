<template>
<a-card :title="$t('comli.addModel')">
  <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
    <a-form-item :label="$t('comli.name')">
      <a-input :maxlength="250" v-decorator="['name',{rules:[{required:true,whitespace:true,message:$t('comli.required')},{max:250}]}]">
      </a-input>
    </a-form-item>
    <a-form-item :label="$t('comli.description')">
      <a-textarea :rows="4" :maxlength="250" v-decorator="['dec',{rules:[{required:true,whitespace:true,message:$t('comli.required')},{max:250}]}]">
      </a-textarea>
    </a-form-item>
    <a-form-item :wrapper-col="{span:14,offset:5}">
      <a-button type="primary" html-type="submit" :loading="submitting" v-auth:role="'add'">
        {{ $t('comli.save') }}</a-button>
        <a-button class="secondary" @click="back">
          {{ $t('comli.cancel') }}</a-button>
        </a-form-item>
      </a-form>
    </a-card>
</template>

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as comliApi from "@/api/services/ComliApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "COMLIModelAdd",
  data: function () {
    return {
      form: this.$form.createForm(this),
      submitting: false
    };
  },
  methods: {
    submit: function (event) {
      var componentInstance = this;
      event.preventDefault();
      this.form.validateFields(function () {
        var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(fieldValue, recordItem) {
          var localValue;
          return regeneratorRuntime.a().wrap(function (prevValue) {
            for (;;) switch (prevValue.prev = prevValue.next) {
              case 0:
                if (!fieldValue && !componentInstance.submitting) {
                  prevValue.next = 2;
                  break;
                }
                return prevValue.abrupt("return");
              case 2:
                return componentInstance.submitting = true, prevValue.prev = 3, prevValue.next = 6, comliApi.addCOMLIModel({
                  name: recordItem.name.trim(),
                  dec: recordItem.dec.trim()
                });
              case 6:
                if ((localValue = prevValue.sent).data && localValue.data.code === 2002) {
                  prevValue.next = 10;
                  break;
                }
                return componentInstance.$message.error(localValue.data && localValue.data.msg || componentInstance.$t("comli.saveFailed")), prevValue.abrupt("return");
              case 10:
                componentInstance.$message.success(componentInstance.$t("comli.saveSuccess"));
                componentInstance.back();
                prevValue.next = 17;
                break;
              case 14:
                prevValue.prev = 14;
                prevValue.t0 = prevValue.catch(3);
                componentInstance.$message.error(componentInstance.$t("comli.saveFailed"));
              case 17:
                return prevValue.prev = 17, componentInstance.submitting = false, prevValue.finish(17);
              case 20:
              case "end":
                return prevValue.stop();
            }
          }, resolveValue, null, [[3, 14, 17, 20]]);
        }));
        return function (itemValue, currentValue) {
          return resolvedValue.apply(this, arguments);
        };
      }());
    },
    back: function () {
      this.$router.push("/DeviceModel/COMLIModel");
    }
  }
};</script>
<style>
.secondary[data-v-37a8a688]{margin-left:8px}
</style>

