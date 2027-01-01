// Lazy flow component data loaders (catalog and metadata are loaded on demand).
import type * as FlowComponentMetaModule from "./meta/index";
import type * as FlowComponentCatalogModule from "./catalog/index";

let metaPromise: Promise<typeof FlowComponentMetaModule> | null = null;
let catalogPromise: Promise<typeof FlowComponentCatalogModule> | null = null;

export function loadFlowComponentMeta(): Promise<typeof FlowComponentMetaModule> {
  if (!metaPromise) metaPromise = import("./meta/index");
  return metaPromise;
}

export function loadFlowComponentCatalog(): Promise<typeof FlowComponentCatalogModule> {
  if (!catalogPromise) catalogPromise = import("./catalog/index");
  return catalogPromise;
}
