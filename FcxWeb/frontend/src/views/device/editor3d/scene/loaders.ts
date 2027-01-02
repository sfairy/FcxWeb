// 3D 外部模型加载与上传：GLTF/GLB（含 Draco 按需）、OBJ/FBX/STL/PLY 以及 PolyHaven / 本地模型
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { PLYLoader } from "three/examples/jsm/loaders/PLYLoader.js";
import * as ROUTES from "@/constants/Routes";
import * as request from "@/api/client";
import { translate } from "@/locales";

export interface LoadedModelResult {
  group: THREE.Group;
  animations: THREE.AnimationClip[];
}

const textureCache = new Map<string, THREE.Texture>();
const loaderCache = new Map<string, Promise<LoadedModelResult>>();

export function loadTextureSafe(url: string, onLoaded: (texture: THREE.Texture) => void): void {
  if (!url) return;
  const cached = textureCache.get(url);
  if (cached) {
    onLoaded(cached);
    return;
  }
  new THREE.TextureLoader().load(
    url,
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      textureCache.set(url, texture);
      onLoaded(texture);
    },
    undefined,
    () => undefined
  );
}

function disposeTextureCache() {
  for (const tex of textureCache.values()) tex.dispose();
  textureCache.clear();
}

export function clearTextureCache() {
  disposeTextureCache();
}

export async function loadExternalModel(url: string, fileNameHint = ""): Promise<LoadedModelResult> {
  const cacheKey = `${url}|${fileNameHint}`;
  if (loaderCache.has(cacheKey)) {
    const cached = await loaderCache.get(cacheKey)!;
    return { group: cached.group.clone(true), animations: cached.animations };
  }
  const promise = (async (): Promise<LoadedModelResult> => {
    const lower = (url.split("?")[0] || fileNameHint || "").toLowerCase();
    if (lower.endsWith(".obj")) {
      const obj = await new OBJLoader().loadAsync(url);
      return { group: obj as THREE.Group, animations: [] };
    }
    if (lower.endsWith(".fbx")) {
      const object = await new FBXLoader().loadAsync(url);
      return { group: object as unknown as THREE.Group, animations: (object as any).animations || [] };
    }
    if (lower.endsWith(".stl")) {
      const geometry = await new STLLoader().loadAsync(url);
      geometry.computeVertexNormals();
      const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: "#9aa4ad", metalness: 0.5, roughness: 0.4 }));
      const group = new THREE.Group();
      group.add(mesh);
      return { group, animations: [] };
    }
    if (lower.endsWith(".ply")) {
      const geometry = await new PLYLoader().loadAsync(url);
      geometry.computeVertexNormals();
      const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: "#9aa4ad", metalness: 0.5, roughness: 0.4 }));
      const group = new THREE.Group();
      group.add(mesh);
      return { group, animations: [] };
    }
    const gltf = await new GLTFLoader().loadAsync(url);
    return { group: gltf.scene, animations: gltf.animations || [] };
  })();
  loaderCache.set(cacheKey, promise);
  try {
    const result = await promise;
    return { group: result.group.clone(true), animations: result.animations };
  } catch (error) {
    loaderCache.delete(cacheKey);
    throw error;
  }
}

export function loadGltfFromFile(file: File): Promise<{ url: string; isDataUrl: boolean; result: LoadedModelResult }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(translate("editor.auto.failedToReadModelFile")));
    reader.onload = async () => {
      const dataUrl = String(reader.result || "");
      try {
        const url = URL.createObjectURL(file);
        try {
          const result = await loadExternalModel(url, file.name);
          resolve({ url: dataUrl, isDataUrl: true, result });
        } catch {
          const result = await loadExternalModel(dataUrl, file.name);
          resolve({ url: dataUrl, isDataUrl: true, result });
        } finally {
          setTimeout(() => URL.revokeObjectURL(url), 60_000);
        }
      } catch (error) {
        reject(error);
      }
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadModelFile(file: File): Promise<{ url: string; dataUrl: string; raw: any }> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error(translate("editor.auto.failedToReadFile")));
    reader.readAsDataURL(file);
  });
  try {
    const form = new FormData();
    form.append("file", file, file.name);
    form.append("type", "model");
    const res: any = await request.request(ROUTES.SYSTEMIMAGEUPLOAD, request.httpMethods.POST, form as any);
    const data = res?.data || res || {};
    const list = data.data || data.list || data.result || [];
    const first = Array.isArray(list) ? list[0] : list;
    const url = first?.url || first?.fileUrl || first?.Url || data.url || data.Url || data.fileUrl || "";
    return { url: url || dataUrl, dataUrl, raw: res };
  } catch {
    return { url: dataUrl, dataUrl, raw: null };
  }
}

export interface LocalModelEntry {
  name: string;
  url: string;
  size?: number;
}

export async function fetchLocalModelManifest(): Promise<LocalModelEntry[]> {
  try {
    const res = await fetch("/models/manifest.json", { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data) ? data : Array.isArray(data.models) ? data.models : Array.isArray(data.items) ? data.items : [];
    return list
      .map((item: any) => {
        if (typeof item === "string") return { name: item.split("/").pop() || item, url: item.startsWith("/") ? item : `/models/${item}` };
        return { name: item.name || item.fileName || item.file || "model", url: item.url || item.path || `/models/${item.file || item.fileName || ""}`, size: item.size };
      })
      .filter((m: LocalModelEntry) => Boolean(m.url));
  } catch {
    return [];
  }
}

export interface PolyHavenAsset {
  id: string;
  name: string;
  thumbnail: string;
  categories: string[];
  title?: string;
  poly?: string;
  meta?: string;
  link?: string;
}

interface PolyHavenState {
  page: number;
  keyword: string;
  category: string;
  loading: boolean;
  error: string;
  items: PolyHavenAsset[];
  hasMore: boolean;
  lastUrl: string;
}

export const polyHavenState: PolyHavenState = {
  page: 1,
  keyword: "",
  category: "",
  loading: false,
  error: "",
  items: [],
  hasMore: true,
  lastUrl: ""
};

export async function fetchPolyHavenModels(reset = true): Promise<PolyHavenAsset[]> {
  if (polyHavenState.loading) return polyHavenState.items;
  if (reset) {
    polyHavenState.page = 1;
    polyHavenState.items = [];
  }
  polyHavenState.loading = true;
  polyHavenState.error = "";
  try {
    const url = `https://api.polyhaven.com/assets?t=models&p=${polyHavenState.page}`;
    polyHavenState.lastUrl = url;
    const res = await fetch(url);
    if (!res.ok) throw new Error(translate("editor.auto.polyHavenRequestFailedMessage", { p0: res.status }));
    const data: Record<string, any> = await res.json();
    const entries = Object.entries(data || {}).map(([id, info]: [string, any]) => ({
      id,
      name: info?.name || id,
      thumbnail: info?.thumbnail_url || `https://cdn.polyhaven.com/asset_img/thumbs/${id}.png?width=200`,
      categories: Array.isArray(info?.categories) ? info.categories : [],
      title: `${info?.name || id} - ${info?.description || ""}`.replace(/ - $/, ""),
      link: `https://polyhaven.com/a/${id}`,
      meta: (Array.isArray(info?.categories) ? info.categories : []).slice(0, 2).join(" / "),
      poly: info?.polycount ? translate("editor.auto.faceCountLabel", { p0: info.polycount }) : ""
    }));
    const kw = polyHavenState.keyword.trim().toLowerCase();
    const cat = polyHavenState.category;
    const filtered = entries.filter((item) => {
      if (cat && !item.categories.includes(cat)) return false;
      if (kw && !item.name.toLowerCase().includes(kw) && !item.id.toLowerCase().includes(kw)) return false;
      return true;
    });
    polyHavenState.items = reset ? filtered : [...polyHavenState.items, ...filtered];
    polyHavenState.hasMore = entries.length >= 20;
    return polyHavenState.items;
  } catch (error: any) {
    polyHavenState.error = error?.message || translate("editor.auto.polyHavenLoadFailed");
    polyHavenState.hasMore = false;
    return polyHavenState.items;
  } finally {
    polyHavenState.loading = false;
  }
}

export async function resolvePolyHavenDownload(assetId: string): Promise<{ url: string; fileName: string } | null> {
  try {
    const res = await fetch(`https://api.polyhaven.com/files/${assetId}`);
    if (!res.ok) return null;
    const data: any = await res.json();
    const gltf = data?.gltf || data?.glb || data?.fbx || data?.blend;
    if (!gltf) return null;
    const firstKey = Object.keys(gltf)[0];
    const quality = gltf[firstKey] || {};
    const resKey = Object.keys(quality)[0];
    const entry = (quality as any)[resKey];
    const url = entry?.gltf?.url || entry?.glb?.url || entry?.url || entry?.main?.url;
    if (!url) return null;
    return { url, fileName: `${assetId}.glb` };
  } catch {
    return null;
  }
}

export async function downloadPolyHavenModel(assetId: string, onProgress?: (text: string) => void): Promise<{ url: string; dataUrl: string; name: string }> {
  const resolved = await resolvePolyHavenDownload(assetId);
  if (!resolved) throw new Error(translate("editor.auto.noDownloadableModelResources"));
  onProgress?.(translate("editor.auto.downloadingModel"));
  const res = await fetch(resolved.url);
  if (!res.ok) throw new Error(translate("editor.auto.downloadFailedMessage", { p0: res.status }));
  const blob = await res.blob();
  const file = new File([blob], resolved.fileName, { type: blob.type || "model/gltf-binary" });
  onProgress?.(translate("editor.auto.uploadingToSystemGallery"));
  const uploaded = await uploadModelFile(file);
  return { url: uploaded.url, dataUrl: uploaded.dataUrl, name: resolved.fileName };
}
