// 3D 媒体：实时视频纹理与识别框叠加辅助
import * as THREE from "three";

export interface Media3DHandle {
  element: HTMLVideoElement | HTMLImageElement | null;
  dispose: () => void;
}

const activeMedia = new Map<string, Media3DHandle>();

export function attachVideoMedia(objectId: string, url: string, options: { autoplay?: boolean; loop?: boolean; muted?: boolean } = {}): Media3DHandle {
  detachMedia(objectId);
  if (!url || typeof document === "undefined") {
    return { element: null, dispose: () => undefined };
  }
  const video = document.createElement("video");
  video.src = url;
  video.crossOrigin = "anonymous";
  video.autoplay = options.autoplay !== false;
  video.loop = options.loop !== false;
  video.muted = options.muted !== false;
  video.playsInline = true;
  video.style.display = "none";
  const handle: Media3DHandle = {
    element: video,
    dispose: () => {
      try {
        video.pause();
        video.removeAttribute("src");
        video.load();
      } catch {
        // ignore
      }
    }
  };
  activeMedia.set(objectId, handle);
  return handle;
}

export function detachMedia(objectId: string) {
  const existing = activeMedia.get(objectId);
  if (existing) {
    existing.dispose();
    activeMedia.delete(objectId);
  }
}

export function clearAllMedia() {
  for (const id of Array.from(activeMedia.keys())) detachMedia(id);
}

export function detachAllMedia() {
  clearAllMedia();
}

export function createVideoTexture(video: HTMLVideoElement): THREE.VideoTexture {
  const texture = new THREE.VideoTexture(video);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

export function createWebEmbedUrl(object: Record<string, any>): string {
  const raw = String(object.webUrl || object.mediaUrl || "");
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;
  return raw;
}
