<template>
  <div v-if="item" class="props-form animate-props-form">
    <div class="tab-section animate-section">
      <div class="tab-section-title">{{ $t('editor.auto.animation') }}</div>
      <form class="animate-form ant-form ant-form-horizontal" size="small">
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label :title="$t('editor.auto.spin')">{{ $t('editor.auto.spin') }}</label>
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
              <label :title="$t('editor.auto.rotationAxis')">{{ $t('editor.auto.rotationAxis') }}</label>
            </div>
            <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
              <div class="ant-form-item-control">
                <span class="ant-form-item-children">
                  <a-select :value="item.rotateAxis || 'y'" style="width: 100%" @update:value="(v: any) => emit('update', { rotateAxis: v })">
                    <a-select-option value="x">{{ $t('editor.auto.xAxis') }}</a-select-option>
                    <a-select-option value="y">{{ $t('editor.auto.yAxis') }}</a-select-option>
                    <a-select-option value="z">{{ $t('editor.auto.zAxis') }}</a-select-option>
                  </a-select>
                </span>
              </div>
            </div>
          </div>
          <div class="ant-row ant-form-item">
            <div class="ant-col ant-col-6 ant-form-item-label">
              <label :title="$t('editor.auto.spinSpeed')">{{ $t('editor.auto.spinSpeed') }}</label>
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
            <label :title="$t('editor.auto.float')">{{ $t('editor.auto.float') }}</label>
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
              <label :title="$t('editor.auto.floatAmplitude')">{{ $t('editor.auto.floatAmplitude') }}</label>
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
              <label :title="$t('editor.auto.floatSpeed')">{{ $t('editor.auto.floatSpeed') }}</label>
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
            <label :title="$t('editor.auto.blink')">{{ $t('editor.auto.blink') }}</label>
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
              <label :title="$t('editor.auto.blinkSpeed')">{{ $t('editor.auto.blinkSpeed') }}</label>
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
              <label :title="$t('editor.auto.minOpacity')">{{ $t('editor.auto.minOpacity') }}</label>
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
      <div class="tab-section-title">{{ $t('editor.auto.animationDataBind') }}</div>
      <form class="animate-form animate-bind-form ant-form ant-form-horizontal" size="small">
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label :title="$t('editor.auto.enableBinding')">{{ $t('editor.auto.enableBinding') }}</label>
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
                <label :title="$t('editor.auto.conditionMode')">{{ $t('editor.auto.conditionMode') }}</label>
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
                <label :title="$t('editor.auto.expression')">{{ $t('editor.auto.expression') }}</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-textarea :value="condition.expression || ''" :rows="2" :placeholder="$t('editor.auto.conditionExpressionExample')" @update:value="(v: string) => patchCondition({ expression: v })" />
                  </span>
                </div>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label :title="$t('editor.auto.conditionMode')">{{ $t('editor.auto.conditionMode') }}</label>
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
                <label :title="$t('editor.auto.deviceSn')">{{ $t('editor.auto.deviceSn') }}</label>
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
                <label :title="$t('editor.auto.dataPointId')">{{ $t('editor.auto.dataPointId') }}</label>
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
                <label :title="$t('editor.auto.dataPointName')">{{ $t('editor.auto.dataPointName') }}</label>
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
                <label :title="$t('editor.auto.comparisonOperatorLabel')">{{ $t('editor.auto.comparisonOperatorLabel') }}</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-select :value="condition.operator || ''" style="width: 100%" @update:value="(v: any) => patchCondition({ operator: v })">
                      <a-select-option value="">{{ $t('editor.auto.unconditional') }}</a-select-option>
                      <a-select-option v-for="op in operators" :key="op" :value="op">{{ op }}</a-select-option>
                    </a-select>
                  </span>
                </div>
              </div>
            </div>
            <div class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label :title="$t('editor.auto.comparisonValue')">{{ $t('editor.auto.comparisonValue') }}</label>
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
                <label :title="$t('editor.auto.max')">{{ $t('editor.auto.max') }}</label>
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
  <div v-else class="props-empty">{{ $t('editor.auto.pleaseSelectAnObject') }}</div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { DEFAULT_DATA_CONDITION } from "@/views/device/editor/shared/componentRegistry";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Editor3DAnimatePropertiesTab" });

const props = defineProps<{ item: any }>();
const emit = defineEmits<{ (e: "update", patch: Record<string, any>): void }>();

const operators = ["==", "!=", ">", ">=", "<", "<=", "between", t('editor.auto.contains'), t('editor.auto.equals')];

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
