type TaskContext = ReturnType<typeof JSON.parse>;
export interface TaskRuntimeWrapper {
  mark<T extends (...args: never[]) => unknown>(fn: T): T;
  wrap(
    innerFn: (this: TaskContext, context: TaskContext) => TaskContext,
    outerFn?: unknown,
    self?: unknown,
    tryLocsList?: unknown[]
  ): Iterator<TaskContext>;
  [key: string]: unknown;
}

export type TaskRuntimeFactory = () => TaskRuntimeWrapper;

export declare function getTaskRuntime(): TaskRuntimeWrapper;
export declare function runTask<T extends (...args: never[]) => unknown>(fn: T): T;
export default getTaskRuntime;
