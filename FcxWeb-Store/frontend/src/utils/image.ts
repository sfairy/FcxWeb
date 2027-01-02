export interface ImageProcessOptions {
  /** 输出最大宽度（像素），超出时等比缩放 */
  maxWidth?: number;
  /** 输出最大高度（像素），超出时等比缩放 */
  maxHeight?: number;
  /** 有损格式压缩质量（0-1） */
  quality?: number;
  /** 是否保留透明通道（Logo 使用 PNG/WebP，背景图转为 JPEG 体积更小） */
  preserveAlpha?: boolean;
  /** 原始文件大小上限（字节） */
  maxFileSize?: number;
}

export interface ProcessedImage {
  dataUrl: string;
  width: number;
  height: number;
  size: number;
  mime: string;
}

const DEFAULT_MAX_FILE_SIZE = 15 * 1024 * 1024;

/** 判断字符串是否为可展示的图片地址（Base64 Data URI 或 http(s) / 站内绝对路径） */
export function isImageSource(value?: string): boolean {
  const text = String(value || "").trim();
  return /^(data:image\/|https?:\/\/|\/)/i.test(text);
}

/** 估算 Data URI 写入 license.lic 后的体积（字符数） */
export function imageSourceSize(value?: string): number {
  return String(value || "").trim().length;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("图片解析失败，请确认文件为有效的图片格式"));
    };
    image.src = objectUrl;
  });
}

/**
 * 读取图片文件并按目标尺寸压缩为 Base64 Data URI。
 * 背景类图片转 JPEG 减小 license.lic 体积；Logo 保留透明通道输出 PNG。
 */
export async function fileToImageDataUrl(file: File, options: ImageProcessOptions = {}): Promise<ProcessedImage> {
  const {
    maxWidth = 1200,
    maxHeight = 1200,
    quality = 0.82,
    preserveAlpha = false,
    maxFileSize = DEFAULT_MAX_FILE_SIZE
  } = options;

  if (!file.type.startsWith("image/")) {
    throw new Error("仅支持上传图片文件");
  }
  if (file.size > maxFileSize) {
    throw new Error(`图片体积不能超过 ${formatBytes(maxFileSize)}`);
  }

  const image = await loadImage(file);
  const naturalWidth = image.naturalWidth || image.width;
  const naturalHeight = image.naturalHeight || image.height;
  if (!naturalWidth || !naturalHeight) {
    throw new Error("无法读取图片尺寸");
  }

  const scale = Math.min(1, maxWidth / naturalWidth, maxHeight / naturalHeight);
  const width = Math.max(1, Math.round(naturalWidth * scale));
  const height = Math.max(1, Math.round(naturalHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("当前浏览器不支持图片处理");
  }
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(image, 0, 0, width, height);

  const candidates = preserveAlpha ? ["image/png", "image/webp"] : ["image/jpeg", "image/webp", "image/png"];
  let dataUrl = "";
  let mime = candidates[0];
  for (const candidate of candidates) {
    const output = canvas.toDataURL(candidate, quality);
    if (output.startsWith(`data:${candidate}`)) {
      dataUrl = output;
      mime = candidate;
      break;
    }
  }
  if (!dataUrl) {
    dataUrl = canvas.toDataURL("image/png");
    mime = "image/png";
  }

  return {
    dataUrl,
    width,
    height,
    size: dataUrl.length,
    mime
  };
}
