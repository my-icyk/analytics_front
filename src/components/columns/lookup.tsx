// src/components/columns/lookup.tsx
import type { ProColumns } from "@ant-design/pro-components";

type LookupOption = {
  label: string;
  value: number | string;
  description?: string; // e.g. "#12"
};

type LookupColumnOptions = {
  title: string;
  dataIndex: string;
  lookup: (keyWords: string) => Promise<LookupOption[]>;
  placeholder?: string;
  multiple?: boolean;
};

export function lookupSelectColumn<T>(
  {
    title,
    dataIndex,
    lookup,
    placeholder = `Select ${title.toLowerCase()}`,
    multiple = true,
  }: LookupColumnOptions,
  extra: Partial<ProColumns<T>> = {},
): ProColumns<T> {
  const { fieldProps: extraFieldProps, ...columnProps } = extra;

  return {
    title,
    dataIndex,
    hideInTable: true,
    valueType: "select",
    debounceTime: 300,
    fieldProps: {
      mode: multiple ? "multiple" : undefined,
      showSearch: true,
      filterOption: false, // the backend already filters
      allowClear: true,
      placeholder,
      optionLabelProp: "label",
      ...(extraFieldProps as object | undefined),
    },
    request: ({ keyWords }) => lookup(keyWords?.trim() ?? ""),
    ...columnProps,
  };
}
