<template>
  <div ref="holder" class="three-viewer" :style="{ height: height }"></div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
// 3D 数字孪生/组态场景容器：three.js WebGL 渲染器 + 旋转相机示例骨架。
export default defineLooseComponent({
  name: "ThreeViewer",
  props: {
    height: {
      type: String,
      default: "540px"
    },
    modelUrl: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      disposed: false
    };
  },
  mounted() {
    this.init();
  },
  beforeDestroy() {
    this.disposed = true;
    if (this.renderer) this.renderer.dispose();
  },
  methods: {
    async init() {
      const THREE: any = await import("three");
      const holder = this.$refs.holder;
      if (!holder || this.disposed) return;
      const width = holder.clientWidth || 800;
      const height = holder.clientHeight || 540;
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0b1a2b);
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.set(4, 4, 8);
      camera.lookAt(0, 0, 0);
      const renderer = new THREE.WebGLRenderer({
        antialias: true
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(window.devicePixelRatio || 1);
      holder.appendChild(renderer.domElement);
      this.renderer = renderer;
      const light = new THREE.AmbientLight(0xffffff, 0.7);
      scene.add(light);
      const dir = new THREE.DirectionalLight(0xffffff, 0.8);
      dir.position.set(5, 10, 7);
      scene.add(dir);
      const grid = new THREE.GridHelper(20, 20, 0x2b6cb0, 0x1e3a5f);
      scene.add(grid);
      const cube = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshStandardMaterial({
        color: 0x1890ff,
        wireframe: false
      }));
      cube.position.y = 1;
      scene.add(cube);
      const animate = () => {
        if (this.disposed) return;
        cube.rotation.y += 0.01;
        renderer.render(scene, camera);
        this.raf = window.requestAnimationFrame(animate);
      };
      animate();
    }
  }
});
</script>
<style scoped>
.three-viewer { width: 100%; background: #0b1a2b; border-radius: 2px; overflow: hidden; }
</style>
