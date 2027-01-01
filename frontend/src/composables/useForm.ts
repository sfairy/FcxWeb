import { reactive, ref } from "vue";

export type FormFieldRules = Record<string, unknown>[];

export interface LegacyFormController {
  model: Record<string, unknown>;
  rules: Record<string, FormFieldRules>;
  ref: { value: AntdFormRef | null };
  formRef: { value: AntdFormRef | null };
  validateFields: (callback?: (errors: unknown, values?: Record<string, unknown>) => void) => Promise<Record<string, unknown>>;
  validateFieldsAndScroll: (callback?: (errors: unknown, values?: Record<string, unknown>) => void) => Promise<Record<string, unknown>>;
  setFieldsValue: (values: Record<string, unknown>) => void;
  setInitialValues: (values: Record<string, unknown>) => void;
  getFieldsValue: () => Record<string, unknown>;
  getFieldValue: (name: string) => unknown;
  resetFields: () => void;
  setFields: (fields: Record<string, { value?: unknown; errors?: unknown[] }>) => void;
  scrollToField: (name: string) => void;
}

export interface AntdFormRef {
  validateFields?: (...args: unknown[]) => Promise<Record<string, unknown>>;
  validate?: () => Promise<unknown>;
  resetFields?: () => void;
  scrollToField?: (name: string) => void;
  clearValidate?: () => void;
}

export function useAntdForm(options?: { initialValues?: Record<string, unknown> }) {
  const formRef: DynamicValue = ref<AntdFormRef | null>(null);
  let initialValues: Record<string, unknown> = { ...(options?.initialValues || {}) };
  const formState: DynamicValue = reactive<Record<string, unknown>>({ ...initialValues });

  function validateFields(callback?: (errors: unknown, values?: Record<string, unknown>) => void) {
    const perform: DynamicValue = async (): Promise<Record<string, unknown>> => {
      if (formRef.value && typeof formRef.value.validateFields === "function") {
        try {
          const values: DynamicValue = await formRef.value.validateFields();
          return values || { ...formState };
        } catch (error) {
          return Promise.reject(error);
        }
      }
      return { ...formState };
    };

    const promise: DynamicValue = perform();
    if (typeof callback === "function") {
      promise.then(
        (values?: DynamicValue) => callback(null, values),
        (error?: DynamicValue) => callback(error)
      );
    }
    return promise;
  }

  function validateFieldsAndScroll(callback?: (errors: unknown, values?: Record<string, unknown>) => void) {
    return validateFields(callback);
  }

  function setFieldsValue(values: Record<string, unknown>) {
    Object.assign(formState, values);
  }

  function getFieldsValue() {
    return { ...formState };
  }

  function getFieldValue(name: string) {
    return formState[name];
  }

  function setInitialValues(values: Record<string, unknown>) {
    initialValues = { ...values };
    Object.assign(formState, values);
  }

  function resetFields() {
    if (formRef.value && typeof formRef.value.resetFields === "function") {
      formRef.value.resetFields();
    }
    Object.keys(formState).forEach((key?: DynamicValue) => {
      formState[key] = initialValues[key];
    });
  }

  function setFields(fields: Record<string, { value?: unknown; errors?: unknown[] }>) {
    Object.keys(fields).forEach((key?: DynamicValue) => {
      if (fields[key] && "value" in fields[key]) formState[key] = fields[key].value;
    });
  }

  function scrollToField(name: string) {
    formRef.value?.scrollToField?.(name);
  }

  return {
    formRef,
    formState,
    validateFields,
    validateFieldsAndScroll,
    setFieldsValue,
    setInitialValues,
    getFieldsValue,
    getFieldValue,
    resetFields,
    setFields,
    scrollToField
  };
}

export function createLegacyForm(options?: {
  initialValues?: Record<string, unknown>;
  rules?: Record<string, FormFieldRules>;
  formRef?: { value: AntdFormRef | null };
}): LegacyFormController {
  const controller: DynamicValue = useAntdForm({ initialValues: options?.initialValues });
  const refProxy: DynamicValue = options?.formRef || controller.formRef;
  const model: DynamicValue = controller.formState;
  const rules: DynamicValue = options?.rules || {};

  return {
    model,
    rules,
    ref: refProxy,
    formRef: refProxy,
    validateFields: (callback?: DynamicValue) => {
      if (refProxy.value && typeof refProxy.value.validateFields === "function") {
        const promise: DynamicValue = Promise.resolve(refProxy.value.validateFields());
        if (typeof callback === "function") {
          promise.then(
            (values?: DynamicValue) => callback(null, (values as Record<string, unknown>) || { ...model }),
            (error?: DynamicValue) => callback(error)
          );
        }
        return promise as Promise<Record<string, unknown>>;
      }
      const values: DynamicValue = { ...model };
      if (typeof callback === "function") callback(null, values);
      return Promise.resolve(values);
    },
    validateFieldsAndScroll: (callback?: DynamicValue) =>
      (createLegacyFormRefValidator(controller, callback) as Promise<Record<string, unknown>>),
    setFieldsValue: controller.setFieldsValue,
    setInitialValues: controller.setInitialValues,
    getFieldsValue: controller.getFieldsValue,
    getFieldValue: controller.getFieldValue,
    resetFields: controller.resetFields,
    setFields: controller.setFields,
    scrollToField: controller.scrollToField
  };
}

function createLegacyFormRefValidator(
  controller: ReturnType<typeof useAntdForm>,
  callback?: (errors: unknown, values?: Record<string, unknown>) => void
): Promise<Record<string, unknown>> {
  return controller.validateFields(callback);
}

export function useModal<T = boolean>(initial: DynamicValue = false) {
  const visible: DynamicValue = ref<boolean>(initial);
  const open: DynamicValue = () => {
    visible.value = true;
  };
  const close: DynamicValue = () => {
    visible.value = false;
  };
  const toggle: DynamicValue = (value?: boolean) => {
    visible.value = typeof value === "boolean" ? value : !visible.value;
  };
  return { visible, open, close, toggle, modelValue: visible } as unknown as {
    visible: { value: T };
    open: () => void;
    close: () => void;
    toggle: (value?: boolean) => void;
    modelValue: { value: T };
  };
}

export function usePagedList() {
  const loading: DynamicValue = ref(false);
  const page: DynamicValue = ref({ page: 1, size: 20, total: 0 });
  const pageParams: DynamicValue = (current?: number, size?: number) => ({
    page: current ?? page.value.page,
    size: size ?? page.value.size
  });
  return { loading, page, pageParams };
}
