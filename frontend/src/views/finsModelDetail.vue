<template>
<a-card :title="$t('fins.editModel')" :loading="loading">
  <template v-if="current">
    <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
      <a-form-item :label="$t('fins.modelName')">
        <a-input maxlength="250" v-decorator="['name',{rules:[{required:true,whitespace:true,message:$t('fins.required')},{max:250,message:$t('fins.invalidPoint')}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t('fins.modelDescription')">
        <a-textarea rows="4" maxlength="250" v-decorator="['dec',{rules:[{required:true,whitespace:true,message:$t('fins.required')},{max:250,message:$t('fins.invalidPoint')}]}]">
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
          <a-empty :description="$t('fins.notFound')">
          </a-empty>
        </template>
      </template>
    </a-card>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as finsApi from "@/api/services/finsApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue, localValue2;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, finsApi.getFinsModelList({
                uuid: componentInstance.$route.params.uid
              });
            case 4:
              localValue = prevValue.sent;
              localValue2 = localValue.data && localValue.data.code === 0 && Array.isArray(localValue.data.list);
              componentInstance.current = localValue2 ? localValue.data.list[0] : null;
              localValue2 || componentInstance.$message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstance.$t("fins.loadFailed"));
              componentInstance.current && componentInstance.$nextTick(function () {
                return componentInstance.form.setFieldsValue({
                  name: componentInstance.current.name,
                  dec: componentInstance.current.dec
                });
              });
              prevValue.next = 15;
              break;
            case 11:
              prevValue.prev = 11;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.current = null;
              componentInstance.$message.error(componentInstance.$t("fins.loadFailed"));
            case 15:
              return prevValue.prev = 15, componentInstance.loading = false, prevValue.finish(15);
            case 18:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 11, 15, 18]]);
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
                return componentInstance2.submitting = true, prevValue2.prev = 3, prevValue2.next = 6, finsApi.editFinsModel({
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
                return componentInstance2.$message.error(localValue3.data && localValue3.data.msg ? localValue3.data.msg : componentInstance2.$t("fins.saveFailed")), prevValue2.abrupt("return");
              case 10:
                componentInstance2.$message.success(componentInstance2.$t("fins.saveSuccess"));
                componentInstance2.back();
                prevValue2.next = 17;
                break;
              case 14:
                prevValue2.prev = 14;
                prevValue2.t0 = prevValue2.catch(3);
                componentInstance2.$message.error(componentInstance2.$t("fins.saveFailed"));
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
      this.$router.push("/DeviceModel/FinsModel");
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-c5df8dae.css */
.secondary {
  margin-left: 8px;
}
</style>
