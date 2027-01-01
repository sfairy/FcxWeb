// 静态脚本/样式按需加载工具：Promise 去重，失败后允许重试，保留原始静态资源 URL。

const scriptPromises: DynamicValue = new Map<string, Promise<void>>();
const stylePromises: DynamicValue = new Map<string, Promise<void>>();

function findExistingScript(src: string): HTMLScriptElement | undefined {
  return Array.from(document.scripts).find((script?: DynamicValue) => script.getAttribute("src") === src);
}

function findExistingStyle(href: string): HTMLLinkElement | undefined {
  return Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')).find(
    (link?: DynamicValue) => link.getAttribute("href") === href
  );
}

export interface LoadScriptOptions {
  /** 加载完成后应出现的全局变量名；存在时可直接视为已加载。 */
  globalName?: string;
}

export function loadScriptOnce(src: string, options: LoadScriptOptions = {}): Promise<void> {
  if (typeof window === "undefined" || typeof document === "undefined") return Promise.resolve();
  if (options.globalName && window[options.globalName]) return Promise.resolve();
  const cached: DynamicValue = scriptPromises.get(src);
  if (cached) return cached;

  const promise: DynamicValue = new Promise<void>((resolve?: DynamicValue, reject?: DynamicValue) => {
    const existing: DynamicValue = findExistingScript(src);
    if (existing) {
      if (existing.dataset.assetLoaded === "true" || (options.globalName && window[options.globalName])) {
        existing.dataset.assetLoaded = "true";
        resolve();
        return;
      }
      existing.addEventListener(
        "load",
        () => {
          existing.dataset.assetLoaded = "true";
          resolve();
        },
        { once: true }
      );
      existing.addEventListener(
        "error",
        () => {
          scriptPromises.delete(src);
          reject(new Error(`Failed to load script: ${src}`));
        },
        { once: true }
      );
      return;
    }

    const script: DynamicValue = document.createElement("script");
    script.src = src;
    script.async = false;
    script.dataset.assetLoaded = "false";
    script.addEventListener(
      "load",
      () => {
        script.dataset.assetLoaded = "true";
        resolve();
      },
      { once: true }
    );
    script.addEventListener(
      "error",
      () => {
        scriptPromises.delete(src);
        script.remove();
        reject(new Error(`Failed to load script: ${src}`));
      },
      { once: true }
    );
    document.head.appendChild(script);
  });

  scriptPromises.set(src, promise);
  return promise;
}

export function loadStyleOnce(href: string): Promise<void> {
  if (typeof window === "undefined" || typeof document === "undefined") return Promise.resolve();
  const cached: DynamicValue = stylePromises.get(href);
  if (cached) return cached;

  const promise: DynamicValue = new Promise<void>((resolve?: DynamicValue, reject?: DynamicValue) => {
    const existing: DynamicValue = findExistingStyle(href);
    if (existing) {
      if (existing.dataset.assetLoaded === "true") {
        resolve();
        return;
      }
      existing.addEventListener(
        "load",
        () => {
          existing.dataset.assetLoaded = "true";
          resolve();
        },
        { once: true }
      );
      existing.addEventListener(
        "error",
        () => {
          stylePromises.delete(href);
          reject(new Error(`Failed to load stylesheet: ${href}`));
        },
        { once: true }
      );
      return;
    }

    const link: DynamicValue = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.dataset.assetLoaded = "false";
    link.addEventListener(
      "load",
      () => {
        link.dataset.assetLoaded = "true";
        resolve();
      },
      { once: true }
    );
    link.addEventListener(
      "error",
      () => {
        stylePromises.delete(href);
        link.remove();
        reject(new Error(`Failed to load stylesheet: ${href}`));
      },
      { once: true }
    );
    document.head.appendChild(link);
  });

  stylePromises.set(href, promise);
  return promise;
}
