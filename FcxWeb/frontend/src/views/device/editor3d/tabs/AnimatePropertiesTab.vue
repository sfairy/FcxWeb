<template>
  <div v-if="item" class="props-form animate-props-form">
    <div class="tab-section animate-section">
      <div class="tab-section-title">{{ $t('editor.auto.135f634fed') }}</div>
      <form class="animate-form ant-form ant-form-horizontal" size="small">
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label :title="$t('editor.auto.b0cdd4d461')">{{ $t('editor.auto.b0cdd4d461') }}</label>
          </div>
          <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-switch :checked="!!item.autoRotate" @update:checked="(v: boolean) => emit('update', { autoRotate: v })" />
              </span>
            </div>
          </div>
        </div>
        <template v-if="item.autoRotate">
          <div class="ant-row ant-form-item">
            <div class="ant-col ant-col-6 ant-form-item-label">
              <label :title="$t('editor.auto.ca39cbe3e8')">{{ $t('editor.auto.ca39cbe3e8') }}</label>
            </div>
            <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
              <div class="ant-form-item-control">
                <span class="ant-form-item-children">
                  <a-select :value="item.rotateAxis || 'y'" style="width: 100%" @update:value="(v: any) => emit('update', { rotateAxis: v })">
                    <a-select-option value="x">{{ $t('editor.auto.758060c110') }}</a-select-option>
                    <a-select-option value="y">{{ $t('editor.auto.b917136f42') }}</a-select-option>
                    <a-select-option value="z">{{ $t('editor.auto.87de98d162') }}</a-select-option>
                  </a-select>
                </span>
              </div>
            </div>
          </div>
          <div class="ant-row ant-form-item">
            <div class="ant-col ant-col-6 ant-form-item-label">
              <label :title="$t('editor.auto.88375c79ac')">{{ $t('editor.auto.88375c79ac') }}</label>
            </div>
            <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
              <div class="ant-form-item-control">
                <span class="ant-form-item-children">
                  <a-input-number :value="item.rotateSpeed ?? 1" :min="0" :step="0.1" style="width: 100%" @update:value="(v: any) => emit('update', { rotateSpeed: Number(v) || 0 })" />
                </span>
              </div>
            </div>
          </div>
        </template>

        <div role="separator" class="ant-divider ant-divider-horizontal" style="margin: 4px 0 6px"></div>

        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label :title="$t('editor.auto.770f1ed65e')">{{ $t('editor.auto.770f1ed65e') }}</label>
          </div>
          <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-switch :checked="!!item.floatAnim" @update:checked="(v: boolean) => emit('update', { floatAnim: v })" />
              </span>
            </div>
          </div>
        </div>
        <template v-if="item.floatAnim">
          <div class="ant-row ant-form-item">
            <div class="ant-col ant-col-6 ant-form-item-label">
              <label :title="$t('editor.auto.df30a162e2')">{{ $t('editor.auto.df30a162e2') }}</label>
            </div>
            <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
              <div class="ant-form-item-control">
                <span class="ant-form-item-children">
                  <a-input-number :value="item.floatRange ?? 0.15" :min="0" :step="0.05" style="width: 100%" @update:value="(v: any) => emit('update', { floatRange: Number(v) || 0 })" />
                </span>
              </div>
            </div>
          </div>
          <div class="ant-row ant-form-item">
            <div class="ant-col ant-col-6 ant-form-item-label">
              <label :title="$t('editor.auto.4c6aae6e68')">{{ $t('editor.auto.4c6aae6e68') }}</label>
            </div>
            <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
              <div class="ant-form-item-control">
                <span class="ant-form-item-children">
                  <a-input-number :value="item.floatSpeed ?? 2" :min="0.1" :step="0.1" style="width: 100%" @update:value="(v: any) => emit('update', { floatSpeed: Number(v) || 1 })" />
                </span>
              </div>
            </div>
          </div>
        </template>

        <div role="separator" class="ant-divider ant-divider-horizontal" style="margin: 4px 0 6px"></div>

        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label :title="$t('editor.auto.2ce3733bad')">{{ $t('editor.auto.2ce3733bad') }}</label>
          </div>
          <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-switch :checked="!!item.blink" @update:checked="(v: boolean) => emit('update', { blink: v })" />
              </span>
            </div>
          </div>
        </div>
        <template v-if="item.blink">
          <div class="ant-row ant-form-item">
            <div class="ant-col ant-col-6 ant-form-item-label">
              <label :title="$t('editor.auto.79d26c32a1')">{{ $t('editor.auto.79d26c32a1') }}</label>
            </div>
            <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
              <div class="ant-form-item-control">
                <span class="ant-form-item-children">
                  <a-input-number :value="item.blinkSpeed ?? 6" :min="0.1" :step="0.5" style="width: 100%" @update:value="(v: any) => emit('update', { blinkSpeed: Number(v) || 1 })" />
                </span>
              </div>
            </div>
          </div>
          <div class="ant-row ant-form-item">
            <div class="ant-col ant-col-6 ant-form-item-label">
              <label :title="$t('editor.auto.d329ac49c2')">{{ $t('editor.auto.d329ac49c2') }}</label>
            </div>
            <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
              <div class="ant-form-item-control">
                <span class="ant-form-item-children">
                  <a-input-number :value="item.blinkMin ?? 0.2" :min="0" :max="0.95" :step="0.05" style="width: 100%" @update:value="(v: any) => emit('update', { blinkMin: Number(v) || 0 })" />
                </span>
              </div>
            </div>
          </div>
        </template>
      </form>
    </div>

    <div class="tab-section animate-section">
      <div class="tab-section-title">{{ $t('editor.auto.900f9ba6ad') }}</div>
      <form class="animate-form animate-bind-form ant-form ant-form-horizontal" size="small">
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label :title="$t('editor.auto.0ff2818eb0')">{{ $t('editor.auto.0ff2818eb0') }}</label>
          </div>
          <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-switch :checked="!!condition.isBandDevice" @update:checked="(v: boolean) => patchCondition({ isBandDevice: v })" />
              </span>
            </div>
          </div>
        </div>

        <template v-if="condition.isBandDevice">
          <template v-if="condition.isExpression">
            <div class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label :title="$t('editor.auto.d224e718ec')">{{ $t('editor.auto.d224e718ec') }}</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-switch :checked="!!condition.isExpression" @update:checked="(v: boolean) => patchCondition({ isExpression: v })" />
                  </span>
                </div>
              </div>
            </div>
            <div class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label :title="$t('editor.auto.513c1c6355')">{{ $t('editor.auto.513c1c6355') }}</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-textarea :value="condition.expression || ''" :rows="2" :placeholder="$t('editor.auto.14e9dc9d1f')" @update:value="(v: string) => patchCondition({ expression: v })" />
                  </span>
                </div>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label :title="$t('editor.auto.d224e718ec')">{{ $t('editor.auto.d224e718ec') }}</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-switch :checked="!!condition.isExpression" @update:checked="(v: boolean) => patchCondition({ isExpression: v })" />
                  </span>
                </div>
              </div>
            </div>
            <div class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label :title="$t('editor.auto.2e4a5e849e')">{{ $t('editor.auto.2e4a5e849e') }}</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-input :value="condition.deviceSN || ''" @update:value="(v: string) => patchCondition({ deviceSN: v })" />
                  </span>
                </div>
              </div>
            </div>
            <div class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label :title="$t('editor.auto.e5bdc9519c')">{{ $t('editor.auto.e5bdc9519c') }}</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-input :value="condition.dataID || ''" @update:value="(v: string) => patchCondition({ dataID: v })" />
                  </span>
                </div>
              </div>
            </div>
            <div class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label :title="$t('editor.auto.fbd84b5d7e')">{{ $t('editor.auto.fbd84b5d7e') }}</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-input :value="condition.dataName || ''" @update:value="(v: string) => patchCondition({ dataName: v })" />
                  </span>
                </div>
              </div>
            </div>
            <div class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label :title="$t('editor.auto.2757ce1f8e')">{{ $t('editor.auto.2757ce1f8e') }}</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-select :value="condition.operator || ''" style="width: 100%" @update:value="(v: any) => patchCondition({ operator: v })">
                      <a-select-option value="">{{ $t('editor.auto.0825edd361') }}</a-select-option>
                      <a-select-option v-for="op in operators" :key="op" :value="op">{{ op }}</a-select-option>
                    </a-select>
                  </span>
                </div>
              </div>
            </div>
            <div class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label :title="$t('editor.auto.f4643126b8')">{{ $t('editor.auto.f4643126b8') }}</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-input :value="condition.OperatorValue || ''" @update:value="(v: string) => patchCondition({ OperatorValue: v })" />
                  </span>
                </div>
              </div>
            </div>
            <div v-if="condition.operator === 'between' || condition.operator === '区间'" class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label :title="$t('editor.auto.01821997b7')">{{ $t('editor.auto.01821997b7') }}</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-input :value="condition.OperatorMaxValue || ''" @update:value="(v: string) => patchCondition({ OperatorMaxValue: v })" />
                  </span>
                </div>
              </div>
            </div>
          </template>
        </template>
      </form>
    </div>
  </div>
  <div v-else class="props-empty">{{ $t('editor.auto.fef27cb5b6') }}</div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { DEFAULT_DATA_CONDITION } from "@/views/device/editor/shared/componentRegistry";

defineOptions({ name: "Editor3DAnimatePropertiesTab" });

const props = defineProps<{ item: any }>();
const emit = defineEmits<{ (e: "update", patch: Record<string, any>): void }>();

const operators = ["==", "!=", ">", ">=", "<", "<=", "between", "包含", "等于"];

const animate = computed<Record<string, any>>(() => props.item?.animate || {});
const condition = computed<Record<string, any>>(() => ({
  ...DEFAULT_DATA_CONDITION,
  ...(animate.value.condition || {})
}));

function patchAnimate(patch: Record<string, any>) {
  emit("update", { animate: { ...animate.value, ...patch } });
}

function patchCondition(patch: Record<string, any>) {
  patchAnimate({ condition: { ...condition.value, ...patch } });
}
</script>

<style src="@/styles/views/device/editor3d/tabs/AnimatePropertiesTab.css" scoped></style>
