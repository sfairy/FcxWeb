<template>
  <a-modal :open="open" title="3D 数字孪生编辑器帮助" width="680px" :footer="null" @cancel="emit('update:open', false)">
    <div class="editor3d-help">
      <section>
        <h4>鼠标操作</h4>
        <ul>
          <li>左键单击：选择对象；左键拖拽：旋转视角</li>
          <li>右键拖拽：平移视角；中键拖拽：旋转视角；滚轮：缩放</li>
          <li>双击对象：聚焦对象（编辑态）/ 触发双击事件（预览态）</li>
          <li>拖拽 Transform 手柄：移动 / 旋转 / 缩放选中对象</li>
          <li>2D 叠加层：选中后可拖拽移动，拖拽右下角手柄调整大小</li>
          <li>流动管道绘制：单击场景添加节点，双击或 Enter 完成，ESC 取消</li>
        </ul>
      </section>
      <section>
        <h4>键盘快捷键</h4>
        <div class="help-grid">
          <span>W</span><span>选择工具</span>
          <span>E</span><span>移动工具</span>
          <span>R</span><span>旋转工具</span>
          <span>S</span><span>缩放工具</span>
          <span>G</span><span>聚焦选中对象</span>
          <span>F</span><span>全景视角</span>
          <span>Ctrl/Cmd + Z</span><span>撤销</span>
          <span>Ctrl/Cmd + Shift + Z / Y</span><span>重做</span>
          <span>Ctrl/Cmd + D</span><span>复制选中对象</span>
          <span>Ctrl/Cmd + C / V</span><span>复制 / 粘贴</span>
          <span>Ctrl/Cmd + S</span><span>保存</span>
          <span>Delete / Backspace</span><span>删除选中对象</span>
          <span>方向键</span><span>移动选中对象（Shift 加速）</span>
          <span>Escape</span><span>取消选择 / 结束管道绘制</span>
        </div>
      </section>
      <section>
        <h4>功能说明</h4>
        <p>左侧面板包含组件库（基础/工业/城市/行业/特效/PolyHaven/本地模型）、2D 组件库与场景树；顶部可打开场景设置、灯光设置、场景检查和高级相机工作台；右侧属性面板提供样式、行为、材质、数据、动画、模型动画六个页签。</p>
      </section>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
defineOptions({ name: "Editor3DHelpDialog" });
defineProps<{ open: boolean }>();
const emit = defineEmits<{ (e: "update:open", value: boolean): void }>();
</script>

<style src="@/styles/views/device/editor3d/HelpDialog.css" scoped></style>
