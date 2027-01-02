// Three.js 3D 运行时引擎：编辑器与预览共用（场景/对象/选择/变换/动画/GLTF/绑定/交互）
import * as THREE from "three";
import type { AnyRec, Display3DSceneSettings } from "@/views/device/editor/shared/legacyTypes";
import { runtimeData } from "@/views/device/editor/shared/runtimeData";
import {
  applySceneBackground,
  buildLightRig,
  buildSceneEnvironment,
  type EnvironmentHandle,
  type LightRig3D,
  type SceneBackgroundHandle
} from "./sceneSettings";
import { createObjectGroup3D, disposeObject3D, radToDeg } from "./modelFactory";
import { applyPerFrameAnimation } from "./animations";
import { resolveObjectRuntime, runObjectActions, type Runtime3DResolution } from "./interaction";
import { TransformRig, type TransformToolMode } from "./transformRig";
import { applyCameraState, applyPresetCamera, readCameraState, type CameraPreset } from "./cameraViews";
import { clearAllMedia } from "./media";
import { translate } from "@/locales";

export interface SceneEngineOptions {
  editMode?: boolean;
  runtimeEnabled?: boolean;
  onSelect?: (id: string | null) => void;
  onTransformStart?: (id: string) => void;
  onTransformChange?: (id: string, patch: AnyRec) => void;
  onTransformEnd?: (id: string) => void;
  onGltfAnimations?: (id: string, clips: string[]) => void;
  onGltfError?: (id: string, error: unknown) => void;
  onObjectEvent?: (id: string, eventName: string) => void;
  onDoubleClick?: (id: string) => void;
  onCameraMove?: () => void;
}

interface GltfMixerEntry {
  mixer: THREE.AnimationMixer;
  actions: Map<string, THREE.AnimationAction>;
  playing: Set<string>;
}

export class ThreeSceneEngine {
  readonly scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera | null = null;
  renderer: THREE.WebGLRenderer | null = null;
  rig: TransformRig | null = null;
  canvas: HTMLCanvasElement | null = null;
  container: HTMLElement | null = null;
  objects: AnyRec[] = [];
  settings: Display3DSceneSettings | null = null;
  objectRoot: THREE.Group | null = null;
  selectedId: string | null = null;
  runtimeEnabled = false;

  private readonly options: SceneEngineOptions;
  private backgroundHandle: SceneBackgroundHandle | null = null;
  private environment: EnvironmentHandle | null = null;
  private lightRig: LightRig3D | null = null;
  private objectNodes = new Map<string, THREE.Group>();
  private objectResolutions = new Map<string, Runtime3DResolution>();
  private gltfMixers = new Map<string, GltfMixerEntry>();
  private selectionHelper: THREE.BoxHelper | null = null;
  private clock = new THREE.Clock();
  private raf = 0;
  private resizeObserver: ResizeObserver | null = null;
  private pointerStart: { x: number; y: number; button: number } | null = null;
  private dragging = false;
  private disposed = false;
  private runtimeUnsubscribe: (() => void) | null = null;
  private runtimeAcquired = false;
  private pointerNdc = new THREE.Vector2();
  private raycaster = new THREE.Raycaster();
  private transformBefore = new Map<string, AnyRec>();

  constructor(options: SceneEngineOptions = {}) {
    this.options = options;
    this.runtimeEnabled = Boolean(options.runtimeEnabled);
  }

  mount(canvas: HTMLCanvasElement, container: HTMLElement) {
    this.canvas = canvas;
    this.container = container;
    const width = Math.max(1, container.clientWidth || canvas.clientWidth || 800);
    const height = Math.max(1, container.clientHeight || canvas.clientHeight || 600);
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.05, 8000);
    this.camera.position.set(28, 18, 32);
    this.camera.lookAt(0, 0, 0);
    try {
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (error) {
      throw new Error(translate("editor.auto.webglNotSupported"));
    }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height, false);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.objectRoot = new THREE.Group();
    this.objectRoot.name = "__objectRoot3d";
    this.scene.add(this.objectRoot);

    this.rig = new TransformRig(
      this.camera,
      this.renderer.domElement,
      this.scene,
      {
        onDraggingChange: (dragging) => {
          this.dragging = dragging;
          if (dragging && this.selectedId) {
            const node = this.objectNodes.get(this.selectedId);
            if (node) {
              this.transformBefore.set(this.selectedId, {
                x: node.position.x,
                y: node.position.y,
                z: node.position.z,
                rx: radToDeg(node.rotation.x),
                ry: radToDeg(node.rotation.y),
                rz: radToDeg(node.rotation.z),
                sx: node.scale.x,
                sy: node.scale.y,
                sz: node.scale.z
              });
            }
            this.options.onTransformStart?.(this.selectedId);
          } else if (!dragging && this.selectedId) {
            this.options.onTransformEnd?.(this.selectedId);
          }
        },
        onObjectChange: (object) => {
          if (!this.selectedId) return;
          const patch = this.extractTransform(object);
          this.options.onTransformChange?.(this.selectedId, patch);
        }
      },
      this.options.editMode !== false
    );
    if (this.options.editMode !== false) {
      this.rig.setMode("translate");
      this.rig.setMode("select");
    } else {
      // 预览模式只保留相机控制
      this.rig.transform.enabled = false;
    }

    canvas.addEventListener("pointerdown", this.onPointerDown);
    canvas.addEventListener("pointerup", this.onPointerUp);
    canvas.addEventListener("dblclick", this.onDoubleClick);

    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(container);
    }
    window.addEventListener("resize", this.resize);

    this.clock.start();
    if (this.runtimeEnabled) this.setRuntimeEnabled(true);
    this.loop();
  }

  resize() {
    if (!this.renderer || !this.camera || !this.container) return;
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
  }

  private extractTransform(object: THREE.Object3D): AnyRec {
    return {
      x: Number(object.position.x.toFixed(4)),
      y: Number(object.position.y.toFixed(4)),
      z: Number(object.position.z.toFixed(4)),
      rx: Number(radToDeg(object.rotation.x).toFixed(2)),
      ry: Number(radToDeg(object.rotation.y).toFixed(2)),
      rz: Number(radToDeg(object.rotation.z).toFixed(2)),
      sx: Number(object.scale.x.toFixed(4)),
      sy: Number(object.scale.y.toFixed(4)),
      sz: Number(object.scale.z.toFixed(4))
    };
  }

  /* ------------------------------ 场景数据同步 ------------------------------ */

  setScene(objects: AnyRec[], settings: Display3DSceneSettings, options: { rebuildAll?: boolean } = {}) {
    this.objects = objects;
    this.settings = settings;
    this.applyEnvironment(settings);
    if (options.rebuildAll || this.objectNodes.size !== objects.length || objects.some((o) => !this.objectNodes.has(o.id))) {
      this.rebuildObjects();
    } else {
      // 更新已有节点的变换/外观属性（不重建几何）
      for (const object of objects) {
        const node = this.objectNodes.get(object.id);
        if (!node) continue;
        this.applyTransformFromObject(node, object);
        node.visible = object.visible !== false;
        node.userData.object = object;
      }
      // 移除已删除对象
      const ids = new Set(objects.map((o) => o.id));
      for (const [id, node] of Array.from(this.objectNodes.entries())) {
        if (!ids.has(id)) this.removeObjectNode(id, node);
      }
    }
    this.refreshSelectionHelper();
    if (this.selectedId && !objects.some((o) => o.id === this.selectedId)) {
      this.select(null);
    }
  }

  private applyEnvironment(settings: Display3DSceneSettings) {
    this.backgroundHandle?.dispose();
    this.backgroundHandle = applySceneBackground(this.scene, settings);
    if (this.environment) {
      this.scene.remove(this.environment.group);
      this.environment.dispose();
      this.environment = null;
    }
    this.environment = buildSceneEnvironment(settings);
    this.scene.add(this.environment.group);
    if (!this.lightRig) {
      this.lightRig = buildLightRig(settings);
      this.scene.add(this.lightRig.group);
    } else {
      this.lightRig.update(settings);
    }
  }

  private applyTransformFromObject(node: THREE.Group, object: AnyRec) {
    if (this.dragging && object.id === this.selectedId) return;
    node.position.set(Number(object.x) || 0, Number(object.y) || 0, Number(object.z) || 0);
    node.rotation.set(
      (Number(object.rx) || 0) * Math.PI / 180,
      (Number(object.ry) || 0) * Math.PI / 180,
      (Number(object.rz) || 0) * Math.PI / 180
    );
    node.scale.set(Number(object.sx ?? 1) || 0.0001, Number(object.sy ?? 1) || 0.0001, Number(object.sz ?? 1) || 0.0001);
  }

  rebuildObjects() {
    if (!this.objectRoot) return;
    for (const [id, node] of Array.from(this.objectNodes.entries())) {
      this.removeObjectNode(id, node);
    }
    this.objectNodes.clear();
    this.objectResolutions.clear();
    this.gltfMixers.clear();
    for (const object of this.objects) {
      const node = this.createNode(object);
      this.objectRoot.add(node);
      this.objectNodes.set(object.id, node);
    }
    this.refreshSelectionHelper();
  }

  private createNode(object: AnyRec): THREE.Group {
    const resolution = resolveObjectRuntime(object);
    this.objectResolutions.set(object.id, resolution);
    const node = createObjectGroup3D(object as any, {
      runtimeText: object.type === "dataText" ? resolution.textContent : undefined,
      onGltfLoaded: (animations, group) => {
        const entry: GltfMixerEntry = {
          mixer: new THREE.AnimationMixer(group),
          actions: new Map(),
          playing: new Set()
        };
        for (const clip of animations) {
          entry.actions.set(clip.name, entry.mixer.clipAction(clip));
        }
        this.gltfMixers.set(object.id, entry);
        this.options.onGltfAnimations?.(object.id, animations.map((c) => c.name));
      },
      onGltfError: (error) => this.options.onGltfError?.(object.id, error)
    });
    node.userData.objectId = object.id;
    node.userData.object = object;
    // 静态预览时应用一次动画变换
    if (!this.options.editMode) {
      applyPerFrameAnimation(node, object, resolution, 0, 0, this.camera);
    }
    return node;
  }

  private removeObjectNode(id: string, node: THREE.Group) {
    disposeObject3D(node);
    this.objectRoot?.remove(node);
    const mixer = this.gltfMixers.get(id);
    if (mixer) {
      mixer.mixer.stopAllAction();
      mixer.mixer.uncacheRoot(node);
      this.gltfMixers.delete(id);
    }
    this.objectNodes.delete(id);
    this.objectResolutions.delete(id);
  }

  /* ------------------------------ 选择与变换 ------------------------------ */

  select(id: string | null, emit = true) {
    const next = id && this.objectNodes.has(id) ? id : null;
    this.selectedId = next;
    if (this.rig) {
      if (next) this.rig.attach(this.objectNodes.get(next) || null);
      else this.rig.detach();
    }
    this.refreshSelectionHelper();
    if (emit) this.options.onSelect?.(next);
  }

  refreshSelectionHelper() {
    if (!this.objectRoot) return;
    if (this.selectionHelper) {
      this.scene.remove(this.selectionHelper);
      this.selectionHelper.geometry.dispose();
      (this.selectionHelper.material as THREE.Material).dispose();
      this.selectionHelper = null;
    }
    if (!this.selectedId) return;
    const node = this.objectNodes.get(this.selectedId);
    if (!node) return;
    try {
      const helper = new THREE.BoxHelper(node, 0x13c2c2);
      (helper.material as THREE.LineBasicMaterial).depthTest = false;
      helper.renderOrder = 999;
      this.selectionHelper = helper;
      this.scene.add(helper);
    } catch {
      // ignore
    }
  }

  setToolMode(mode: TransformToolMode) {
    this.rig?.setMode(mode);
    if (mode !== "select" && this.selectedId) {
      const node = this.objectNodes.get(this.selectedId);
      this.rig?.attach(node || null);
    }
  }

  getSelectedId(): string | null {
    return this.selectedId;
  }

  focusObject(id?: string | null) {
    this.applyCameraPreset(id ? "focusObject" : "focus");
  }

  applyCameraPreset(preset: CameraPreset) {
    if (!this.camera || !this.rig) return;
    const selectedNode = this.selectedId ? this.objectNodes.get(this.selectedId) || null : null;
    const bounds = this.computeBounds(preset === "panorama" ? null : selectedNode);
    applyPresetCamera(this.camera, this.rig.orbit.target, preset, this.objectRoot, selectedNode, bounds);
    this.rig.orbit.update();
    this.options.onCameraMove?.();
  }

  computeBounds(target: THREE.Object3D | null = null): { center: THREE.Vector3; radius: number } {
    const box = new THREE.Box3();
    if (target) {
      box.setFromObject(target);
    } else if (this.objectRoot) {
      for (const child of this.objectRoot.children) {
        if (!child.visible) continue;
        const childBox = new THREE.Box3().setFromObject(child);
        if (!childBox.isEmpty()) box.union(childBox);
      }
    }
    if (box.isEmpty()) return { center: new THREE.Vector3(0, 0, 0), radius: 12 };
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);
    const radius = Math.max(size.x, size.y, size.z) * 0.65;
    return { center, radius: Math.max(radius, 2) };
  }

  getCameraState() {
    if (!this.camera || !this.rig) return null;
    return readCameraState(this.camera, this.rig.orbit.target);
  }

  applyCameraView(view: AnyRec): boolean {
    if (!this.camera || !this.rig || !view) return false;
    const ok = applyCameraState(this.camera, this.rig.orbit.target, view);
    this.rig.orbit.update();
    return ok;
  }

  setSelectionBoxVisible(visible: boolean) {
    if (this.selectionHelper) this.selectionHelper.visible = visible;
  }

  setAutoRotate(enabled: boolean, speed = 1.2) {
    if (!this.rig) return;
    this.rig.orbit.autoRotate = Boolean(enabled);
    this.rig.orbit.autoRotateSpeed = Number(speed) || 1.2;
  }

  /* ------------------------------ 运行时数据 ------------------------------ */

  setRuntimeEnabled(enabled: boolean) {
    this.runtimeEnabled = enabled;
    if (enabled) {
      runtimeData.acquire();
      this.runtimeAcquired = true;
      if (!this.runtimeUnsubscribe) {
        this.runtimeUnsubscribe = runtimeData.subscribe(() => {
          // 版本更新后下一帧自动读取最新值
        });
      }
    } else {
      this.stopRuntime();
    }
  }

  private stopRuntime() {
    this.runtimeUnsubscribe?.();
    this.runtimeUnsubscribe = null;
    if (this.runtimeAcquired) {
      runtimeData.release();
      this.runtimeAcquired = false;
    }
  }

  updateRuntimeResolution(objectId: string, resolution: Runtime3DResolution) {
    this.objectResolutions.set(objectId, resolution);
  }

  /* ------------------------------ 交互事件 ------------------------------ */

  private onPointerDown = (event: PointerEvent) => {
    this.pointerStart = { x: event.clientX, y: event.clientY, button: event.button };
  };

  private onPointerUp = (event: PointerEvent) => {
    const start = this.pointerStart;
    this.pointerStart = null;
    if (!start || this.dragging) return;
    const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
    if (moved > 5 || start.button !== 0) return;
    const hit = this.pickAt(event.clientX, event.clientY);
    if (this.options.editMode !== false) {
      if (hit) this.select(hit);
      else this.select(null);
    } else if (hit) {
      this.runActionsFor(hit, "click");
    }
  };

  private onDoubleClick = (event: MouseEvent) => {
    const hit = this.pickAt(event.clientX, event.clientY);
    if (!hit) return;
    if (this.options.editMode !== false) this.options.onDoubleClick?.(hit);
    else this.runActionsFor(hit, "dblclick");
    this.options.onObjectEvent?.(hit, "dblclick");
  };

  pickAt(clientX: number, clientY: number): string | null {
    if (!this.canvas || !this.camera || !this.objectRoot) return null;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.objectRoot.children, true);
    for (const hit of hits) {
      let obj: THREE.Object3D | null = hit.object;
      while (obj) {
        if (obj.userData?.objectId) return String(obj.userData.objectId);
        obj = obj.parent;
      }
    }
    return null;
  }

  runActionsFor(id: string, eventName: string) {
    const object = this.objects.find((o) => o.id === id);
    if (!object) return;
    runObjectActions(object, eventName, {
      setVisible: (identifier, visible) => {
        const target = this.objectNodes.get(identifier);
        if (target) target.visible = visible;
      },
      animation: (status, action) => {
        const targetObject = this.objects.find((o) => o.id === (action?.targetId || id));
        if (!targetObject) return;
        if (status === "start") targetObject.animate = { ...(targetObject.animate || {}), selected: ["animateSpin"] };
        if (status === "stop") targetObject.animate = { ...(targetObject.animate || {}), selected: [] };
      }
    });
  }

  /* ------------------------------ 渲染循环 ------------------------------ */

  private loop = () => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const delta = Math.min(this.clock.getDelta(), 0.1);
    const time = this.clock.elapsedTime;
    this.rig?.update();

    if (this.objectRoot) {
      for (const object of this.objects) {
        const node = this.objectNodes.get(object.id);
        if (!node) continue;
        if (this.options.editMode !== false) {
          // 编辑态除流动/特效外保持静态；预览态应用完整动画与绑定
          if (!this.options.editMode) {
            const resolution = this.resolveForObject(object);
            applyPerFrameAnimation(node, object, resolution, time, delta, this.camera);
          } else {
            const dash = node.getObjectByName("__flowDash") as THREE.Mesh | undefined;
            if (dash && object.flowAnim !== false) {
              dash.scale.setScalar(1 + 0.06 * Math.sin(time * Math.max(0.2, Number(object.flowSpeed ?? 1)) * 4));
            }
          }
        } else {
          const resolution = this.resolveForObject(object);
          applyPerFrameAnimation(node, object, resolution, time, delta, this.camera);
        }
        this.updateGltfAnimations(object, node, delta);
      }
    }

    if (this.selectionHelper) this.selectionHelper.update();
    if (this.renderer && this.camera) this.renderer.render(this.scene, this.camera);
  };

  private resolveForObject(object: AnyRec): Runtime3DResolution {
    if (!this.options.editMode) {
      const resolution = resolveObjectRuntime(object, this.runtimeEnabled ? runtimeData : undefined);
      this.objectResolutions.set(object.id, resolution);
      return resolution;
    }
    const cached = this.objectResolutions.get(object.id);
    if (cached) return cached;
    const resolution = resolveObjectRuntime(object);
    this.objectResolutions.set(object.id, resolution);
    return resolution;
  }

  private updateGltfAnimations(object: AnyRec, node: THREE.Group, delta: number) {
    const entry = this.gltfMixers.get(object.id);
    if (!entry) return;
    const groups = Array.isArray(object.gltfAnimationGroups) ? object.gltfAnimationGroups : [];
    const shouldPlay = new Map<string, { speed: number; loop: boolean }>();
    if (groups.length) {
      const resolved = this.resolveForObject(object);
      const allowed = new Set<AnyRec>(!this.options.editMode ? resolved.gltfGroups || [] : groups);
      for (const group of groups) {
        if (!allowed.has(group) || group.playing === false) continue;
        const clips = Array.isArray(group.clips) && group.clips.length ? group.clips : Array.from(entry.actions.keys());
        for (const clip of clips) {
          shouldPlay.set(String(clip), { speed: Number(group.playSpeed ?? 1), loop: group.loop !== false });
        }
      }
    }
    for (const [clipName, action] of entry.actions) {
      const config = shouldPlay.get(clipName);
      if (config && !entry.playing.has(clipName)) {
        action.reset();
        action.setEffectiveTimeScale(config.speed);
        action.setLoop(config.loop ? THREE.LoopRepeat : THREE.LoopOnce, config.loop ? Infinity : 1);
        action.clampWhenFinished = !config.loop;
        action.play();
        entry.playing.add(clipName);
      } else if (config) {
        action.setEffectiveTimeScale(config.speed);
      } else if (!config && entry.playing.has(clipName)) {
        action.stop();
        entry.playing.delete(clipName);
      }
    }
    entry.mixer.update(delta);
    void node;
  }

  /* ------------------------------ 清理 ------------------------------ */

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.stopRuntime();
    this.canvas?.removeEventListener("pointerdown", this.onPointerDown);
    this.canvas?.removeEventListener("pointerup", this.onPointerUp);
    this.canvas?.removeEventListener("dblclick", this.onDoubleClick);
    window.removeEventListener("resize", this.resize);
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    for (const [id, node] of Array.from(this.objectNodes.entries())) {
      this.removeObjectNode(id, node);
    }
    this.objectNodes.clear();
    clearAllMedia();
    if (this.selectionHelper) {
      this.scene.remove(this.selectionHelper);
      this.selectionHelper.geometry.dispose();
      (this.selectionHelper.material as THREE.Material).dispose();
      this.selectionHelper = null;
    }
    this.backgroundHandle?.dispose();
    if (this.environment) {
      this.scene.remove(this.environment.group);
      this.environment.dispose();
    }
    if (this.lightRig) this.scene.remove(this.lightRig.group);
    this.rig?.dispose();
    this.rig = null;
    this.renderer?.dispose();
    this.renderer = null;
    this.camera = null;
    this.objectRoot = null;
    this.canvas = null;
    this.container = null;
  }
}
