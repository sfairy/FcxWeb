export interface TaskRuntimeWrapper {
  mark<T extends (...args: never[]) => unknown>(fn: T): T;
  wrap(
    innerFn: (this: unknown, context: unknown) => unknown,
    outerFn?: unknown,
    self?: unknown,
    tryLocsList?: unknown[]
  ): Iterator<unknown>;
  [key: string]: unknown;
}

export type TaskRuntimeFactory = () => TaskRuntimeWrapper;

export declare function getTaskRuntime(): TaskRuntimeWrapper;
export declare function runTask<T extends (...args: never[]) => unknown>(fn: T): T;
export default getTaskRuntime;
