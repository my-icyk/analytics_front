import {
  ModalForm,
  ProFormDatePicker,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-components";
import dayjs from "dayjs";
import type { Dayjs } from "dayjs";
import { TARGET_KIND_OPTIONS, type Rule, type RuleCreate } from "@/types/rules";
import { ProFormPercent } from "@/components/form/ProFormPercent";

type Props = {
  open: boolean;
  initialValues?: Rule; // undefined = create mode
  saving?: boolean;
  onCancel: () => void;
  onSubmit: (values: RuleCreate) => Promise<unknown>;
};

export default function RuleFormModal({
  open,
  initialValues,
  saving,
  onCancel,
  onSubmit,
}: Props) {
  return (
    <ModalForm<RuleCreate>
      title={initialValues ? "Edit Rule" : "Create Rule"}
      width="min(400px, 95vw)"
      open={open}
      modalProps={{ destroyOnHidden: true, onCancel }}
      submitter={{ submitButtonProps: { loading: saving } }}
      initialValues={
        initialValues
          ? {
              name: initialValues.name,
              valid_from: dayjs(initialValues.valid_from) as unknown as string,
              valid_to: initialValues.valid_to
                ? (dayjs(initialValues.valid_to) as unknown as string)
                : undefined,
              percent_value: Number(initialValues.percent_value),
              target_kind: initialValues.target_kind,
            }
          : {}
      }
      onFinish={async (values) => {
        try {
          await onSubmit(values);
          return true;
        } catch {
          return false; // page already showed the error; keep modal open
        }
      }}
    >
      <ProFormText name="name" label="Rule Name" rules={[{ required: true }]} />

      <ProFormDatePicker
        name="valid_from"
        label="Valid from"
        width="100%"
        rules={[{ required: true, message: "Select the start date" }]}
      />

      <ProFormDependency name={["valid_from"]}>
        {({ valid_from }: { valid_from?: Dayjs }) => (
          <ProFormDatePicker
            name="valid_to"
            label="Valid until (optional)"
            tooltip="Leave empty for no end date"
            width="100%"
            fieldProps={{
              disabledDate: (d: Dayjs) =>
                !!valid_from && d.isBefore(valid_from, "day"),
            }}
            transform={(v: string | undefined) => ({
              valid_to: v ?? null,
            })}
          />
        )}
      </ProFormDependency>

      <ProFormPercent name="percent_value" />

      <ProFormSelect
        name="target_kind"
        label="Target Kind"
        options={TARGET_KIND_OPTIONS}
        initialValue="SALES"
        rules={[{ required: true, message: "Select a target kind" }]}
      />
    </ModalForm>
  );
}
