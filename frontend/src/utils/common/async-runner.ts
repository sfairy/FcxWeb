import type { DynamicValue } from "@/types/dynamic";

export function runAsync<T extends (...args: DynamicValue[]) => DynamicValue>(fn: T): T {
  return function (this: DynamicValue, ...args: DynamicValue[]): Promise<unknown> {
    return new Promise((resolve, reject) => {
      const gen = fn.apply(this, args) as unknown as Iterator<unknown>;
      function step(key: "next" | "throw", arg?: unknown): void {
        let info: IteratorResult<unknown>;
        try {
          const stepFn = gen[key] as ((value?: unknown) => IteratorResult<unknown>) | undefined;
          if (!stepFn) { reject(new Error("Invalid async generator state")); return; }
          info = stepFn.call(gen, arg);
        } catch (error) { reject(error); return; }
        if (info.done) resolve(info.value);
        else Promise.resolve(info.value).then((value) => step("next", value), (err) => step("throw", err));
      }
      step("next");
    });
  } as unknown as T;
}

export default runAsync;
