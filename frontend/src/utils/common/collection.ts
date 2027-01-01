import type { DynamicValue } from "@/types/dynamic";

/** Merge own enumerable properties of one or more source records into target. */
export function mergeRecords(target: DynamicValue, ...sources: DynamicValue[]): DynamicValue {
  const base: DynamicValue = target && typeof target === "object" ? target : {};
  for (const source of sources) {
    if (source == null) continue;
    Object.assign(base, source);
  }
  return base;
}

export function copyProperties(target: DynamicValue, ...sources: DynamicValue[]): DynamicValue {
  return mergeRecords(target, ...sources);
}

export function toArray<T>(value: ArrayLike<T> | Iterable<T> | null | undefined): T[] {
  if (value == null) return [];
  if (Array.isArray(value)) return value.slice();
  return Array.from(value as Iterable<T>);
}

export function toPair<T>(value: ArrayLike<T> | Iterable<T> | null | undefined, count: number): T[] {
  if (value == null) return new Array(count);
  const list: DynamicValue = Array.isArray(value) ? value : Array.from(value as Iterable<T>);
  const out: T[] = new Array(count);
  for (let index: DynamicValue = 0; index < count; index += 1) out[index] = list[index];
  return out;
}

export function typeOfValue(value: DynamicValue): string {
  return typeof value;
}

export interface CollectionIterator<T> {
  s(): void;
  n(): IteratorResult<T>;
  e(error: unknown): never;
  f(): void;
}

export function createIterator<T>(collection: Iterable<T> | ArrayLike<T> | null | undefined): CollectionIterator<T> {
  if (collection == null) throw new TypeError("Invalid attempt to iterate non-iterable instance");
  let iterator: Iterator<T>;
  if (typeof (collection as Iterable<T>)[Symbol.iterator] === "function") {
    iterator = (collection as Iterable<T>)[Symbol.iterator]();
  } else {
    const arrayLike: DynamicValue = collection as ArrayLike<T>;
    let cursor: DynamicValue = 0;
    iterator = {
      next(): IteratorResult<T> {
        if (cursor < arrayLike.length) return { value: arrayLike[cursor++], done: false };
        return { value: undefined as unknown as T, done: true };
      }
    };
  }
  let didErr: DynamicValue = false;
  let err: unknown;
  return {
    s() {},
    n() {
      try { return iterator.next(); } catch (error) { didErr = true; err = error; return { value: undefined as unknown as T, done: true }; }
    },
    e(error: unknown): never { didErr = true; err = error; throw error; },
    f() { if (didErr) throw err; }
  };
}

/** Vue 2 style $set replacement backed by Reflect. */
export function setProperty(target: DynamicValue, key: PropertyKey, value: DynamicValue): DynamicValue {
  if (target != null && typeof target === "object") Reflect.set(target, key, value);
  return value;
}

export function deleteProperty(target: DynamicValue, key: PropertyKey): boolean {
  if (target != null && typeof target === "object") return Reflect.deleteProperty(target, key);
  return false;
}
