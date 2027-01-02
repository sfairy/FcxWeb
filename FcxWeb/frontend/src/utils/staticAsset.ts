/**
 * 统一静态资源路径解析：保留原项目 /static/** 相对路径语义，
 * 兼容被后端返回的旧图片/组态/系统图库路径（public/static/img、images、ISM、ism3d、license、amis）。
 */
export function resolveStaticAsset(url: string | null | undefined): string {
  const value = String(url ?? "").trim();
  if (!value) return "";
  if (/^(?:[a-z]+:)?\/\//i.test(value) || value.startsWith("data:") || value.startsWith("blob:")) {
    return value;
  }
  if (value.startsWith("/static/")) return value;
  if (value.startsWith("static/")) return `/${value}`;
  if (value.startsWith("/")) return value;
  if (/^(?:\d+\.|[a-zA-Z].*\.(?:png|jpe?g|gif|svg|webp|ico|bmp|hdr|glb|gltf|ttf|woff2?)$)/i.test(value)) {
    return `/static/img/${value}`;
  }
  return value;
}

/** 兼容旧模板中直接拼接 /static/images 或 /static/img 的场景 */
export function legacyImage(url: string | null | undefined): string {
  const value = resolveStaticAsset(url);
  if (!value) return "";
  if (value.startsWith("/static/")) return value;
  return `/static/images/${value.replace(/^\/+/, "")}`;
}
