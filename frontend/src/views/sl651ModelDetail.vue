<template>
<a-card :title="$t('sl651.editModel')" :loading="loading">
  <template v-if="current">
    <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:14}" @submit="submit">
      <a-form-item :label="$t('sl651.name')">
        <a-input maxlength="250" v-decorator="['name',{rules:[{required:true,whitespace:true,message:$t('sl651.required')}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t('sl651.description')">
        <a-textarea rows="4" maxlength="250" v-decorator="['dec',{rules:[{required:true,whitespace:true,message:$t('sl651.required')}]}]">
        </a-textarea>
      </a-form-item>
      <a-form-item :label="$t('sl651.mode')">
        <a-select v-decorator="['SL651Mode',{initialValue:'M2'}]">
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
                  <a-empty :description="$t('sl651.notFound')">
                  </a-empty>
                </template>
              </template>
            </a-card>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as sl651Api from "@/api/services/sl651Api.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, sl651Api.getSL651ModelList({
                uuid: componentInstance.$route.params.uid
              });
            case 4:
              localValue = prevValue.sent;
              componentInstance.current = localValue.data && localValue.data.code === 0 && localValue.data.list && localValue.data.list[0];
              componentInstance.current && componentInstance.$nextTick(function () {
                return componentInstance.form.setFieldsValue({
                  name: componentInstance.current.name,
                  dec: componentInstance.current.dec,
                  SL651Mode: componentInstance.current.SL651Mode || "M2"
                });
              });
              prevValue.next = 12;
              break;
            case 9:
              prevValue.prev = 9;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.$message.error(componentInstance.$t("sl651.loadFailed"));
            case 12:
              return prevValue.prev = 12, componentInstance.loading = false, prevValue.finish(12);
            case 15:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 9, 12, 15]]);
      }))();
    },
    submit: function (event) {
      var componentInstance2 = this;
      event.preventDefault();
      this.form.validateFields(function () {
        var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2(value, record) {
          var localValue2;
          return regeneratorRuntime.a().wrap(function (prevValue2) {
            for (;;) switch (prevValue2.prev = prevValue2.next) {
              case 0:
                if (!value && !componentInstance2.submitting) {
                  prevValue2.next = 2;
                  break;
                }
                return prevValue2.abrupt("return");
              case 2:
                return componentInstance2.submitting = true, prevValue2.prev = 3, prevValue2.next = 6, sl651Api.editSL651Model({
                  uuid: componentInstance2.$route.params.uid,
                  data: {
                    name: record.name.trim(),
                    dec: record.dec.trim(),
                    SL651Mode: record.SL651Mode || "M2"
                  }
                });
              case 6:
                if ((localValue2 = prevValue2.sent).data && localValue2.data.code === 200) {
                  prevValue2.next = 10;
                  break;
                }
                return componentInstance2.$message.error(localValue2.data && localValue2.data.msg || componentInstance2.$t("sl651.saveFailed")), prevValue2.abrupt("return");
              case 10:
                componentInstance2.$message.success(componentInstance2.$t("sl651.saveSuccess"));
                componentInstance2.back();
                prevValue2.next = 17;
                break;
              case 14:
                prevValue2.prev = 14;
                prevValue2.t0 = prevValue2.catch(3);
                componentInstance2.$message.error(componentInstance2.$t("sl651.saveFailed"));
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
      this.$router.push("/DeviceModel/SL651Model");
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-1c60adb0.css */
.secondary {
  margin-left: 8px;
}
</style>
