// src/components/form/ProFormPercent.tsx
import { ProFormDigit } from "@ant-design/pro-components";
import type { ProFormDigitProps } from "@ant-design/pro-components";

export function ProFormPercent({
  fieldProps,
  rules = [],
  ...props
}: ProFormDigitProps) {
  return (
    <ProFormDigit
      min={0}
      max={100}
      placeholder="100"
      initialValue={100}
      label="Percentage"
      tooltip="Share of the total, from 0 to 100. Decimals are allowed (e.g. 12.5)."
      fieldProps={{ precision: 2, step: 1, addonAfter: "%", ...fieldProps }}
      rules={[{ required: true, message: "Enter a percentage" }, ...rules]}
      {...props}
    />
  );
}
