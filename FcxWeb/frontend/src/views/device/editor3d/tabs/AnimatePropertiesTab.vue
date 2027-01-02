<template>
  <div v-if="item" class="props-form animate-props-form">
    <div class="tab-section animate-section">
      <div class="tab-section-title">动画</div>
      <form class="animate-form ant-form ant-form-horizontal" size="small">
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label title="自旋">自旋</label>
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
              <label title="旋转轴">旋转轴</label>
            </div>
            <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
              <div class="ant-form-item-control">
                <span class="ant-form-item-children">
                  <a-select :value="item.rotateAxis || 'y'" style="width: 100%" @update:value="(v: any) => emit('update', { rotateAxis: v })">
                    <a-select-option value="x">X 轴</a-select-option>
                    <a-select-option value="y">Y 轴</a-select-option>
                    <a-select-option value="z">Z 轴</a-select-option>
                  </a-select>
                </span>
              </div>
            </div>
          </div>
          <div class="ant-row ant-form-item">
            <div class="ant-col ant-col-6 ant-form-item-label">
              <label title="旋转速度">旋转速度</label>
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
            <label title="浮动">浮动</label>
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
              <label title="浮动幅度">浮动幅度</label>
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
              <label title="浮动速度">浮动速度</label>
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
            <label title="闪烁">闪烁</label>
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
              <label title="闪烁速度">闪烁速度</label>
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
              <label title="最小透明度">最小透明度</label>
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
      <div class="tab-section-title">动画数据绑定</div>
      <form class="animate-form animate-bind-form ant-form ant-form-horizontal" size="small">
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label title="启用绑定">启用绑定</label>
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
                <label title="条件模式">条件模式</label>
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
                <label title="表达式">表达式</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-textarea :value="condition.expression || ''" :rows="2" placeholder="例如：value > 80" @update:value="(v: string) => patchCondition({ expression: v })" />
                  </span>
                </div>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label title="条件模式">条件模式</label>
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
                <label title="设备 SN">设备 SN</label>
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
                <label title="数据点 ID">数据点 ID</label>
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
                <label title="数据点名称">数据点名称</label>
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
                <label title="判断符">判断符</label>
              </div>
              <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
                <div class="ant-form-item-control">
                  <span class="ant-form-item-children">
                    <a-select :value="condition.operator || ''" style="width: 100%" @update:value="(v: any) => patchCondition({ operator: v })">
                      <a-select-option value="">无条件</a-select-option>
                      <a-select-option v-for="op in operators" :key="op" :value="op">{{ op }}</a-select-option>
                    </a-select>
                  </span>
                </div>
              </div>
            </div>
            <div class="ant-row ant-form-item">
              <div class="ant-col ant-col-6 ant-form-item-label">
                <label title="比较值">比较值</label>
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
                <label title="最大值">最大值</label>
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
  <div v-else class="props-empty">请选择一个对象</div>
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
