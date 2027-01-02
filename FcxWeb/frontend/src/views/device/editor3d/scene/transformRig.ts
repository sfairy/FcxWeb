// 3D 变换控制器（OrbitControls + TransformControls）封装
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { TransformControls } from "three/examples/jsm/controls/TransformControls.js";

export type TransformToolMode = "select" | "translate" | "rotate" | "scale";

export interface TransformRigCallbacks {
  onDraggingChange?: (dragging: boolean) => void;
  onObjectChange?: (object: THREE.Object3D) => void;
  onMouseDown?: () => void;
}

export class TransformRig {
  readonly orbit: OrbitControls;
  readonly transform: TransformControls;
  private readonly helper: THREE.Object3D;
  private selected: THREE.Object3D | null = null;
  private mode: TransformToolMode = "select";

  constructor(
    private readonly camera: THREE.PerspectiveCamera,
    private readonly domElement: HTMLElement,
    private readonly scene: THREE.Scene,
    private readonly callbacks: TransformRigCallbacks = {},
    editMode = true
  ) {
    const orbit = new OrbitControls(camera, domElement);
    orbit.enableDamping = true;
    orbit.dampingFactor = 0.08;
    orbit.screenSpacePanning = true;
    orbit.minDistance = 0.5;
    orbit.maxDistance = 1200;
    orbit.mouseButtons = {
      LEFT: THREE.MOUSE.ROTATE,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.PAN
    };
    if (!editMode) {
      orbit.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
    }
    this.orbit = orbit;

    const transform = new TransformControls(camera, domElement);
    transform.setSize(0.85);
    transform.space = "world";
    transform.setMode("translate");
    transform.enabled = false;
    transform.addEventListener("dragging-changed", (event: any) => {
      orbit.enabled = !event.value;
      this.callbacks.onDraggingChange?.(Boolean(event.value));
    });
    transform.addEventListener("objectChange", () => {
      if (this.selected) this.callbacks.onObjectChange?.(this.selected);
    });
    transform.addEventListener("mouseDown", () => this.callbacks.onMouseDown?.());
    transform.detach();
    this.helper = transform.getHelper();
    if (editMode) scene.add(this.helper);
    this.transform = transform;
  }

  setMode(mode: TransformToolMode) {
    this.mode = mode;
    if (mode === "select") {
      this.transform.enabled = false;
      this.transform.detach();
    } else {
      this.transform.setMode(mode);
      this.transform.enabled = Boolean(this.selected);
      if (this.selected) this.transform.attach(this.selected);
    }
  }

  getMode(): TransformToolMode {
    return this.mode;
  }

  attach(object: THREE.Object3D | null) {
    this.selected = object;
    if (!object || this.mode === "select") {
      this.transform.enabled = false;
      this.transform.detach();
    } else {
      this.transform.enabled = true;
      this.transform.attach(object);
    }
  }

  detach() {
    this.attach(null);
  }

  isDragging(): boolean {
    return Boolean((this.transform as any).dragging);
  }

  update() {
    this.orbit.update();
  }

  dispose() {
    try {
      this.transform.detach();
      this.transform.dispose();
      this.scene.remove(this.helper);
    } catch {
      // ignore
    }
    this.orbit.dispose();
  }
}
