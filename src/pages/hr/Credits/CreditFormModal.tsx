import dayjs from "dayjs";
import { message } from "antd";
import type { LabeledValue } from "antd/es/select";
import {
  ModalForm,
  ProFormDatePicker,
  ProFormDigit,
  ProFormItem,
  ProFormTextArea,
} from "@ant-design/pro-components";

import { DebounceSelect } from "@/components/DebounceSelect";
import { getEmployeeLookup, createCredit, getCredit, updateCredit } from "@/services/hr";
import type { LookupOption } from "@/types/common";
import type { CreditCreate, CreditUpdate } from "@/types/hr";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  creditId?: number;
  employeeId?: number;
  employeeName?: string;
  fixedEmployee?: boolean;
  onSuccess?: () => void;
};

type FormValues = {
  employee: LabeledValue;
  credit_amount: number;
  nr_months: number;
  start_month: dayjs.Dayjs;
  comments?: string;
};

export default function CreditFormModal({
  open,
  onOpenChange,
  creditId,
  employeeId,
  employeeName,
  fixedEmployee,
  onSuccess,
}: Props) {
  const isEdit = creditId !== undefined;

  return (
    <ModalForm<FormValues>
      title={isEdit ? "Edit Credit" : "Create Credit"}
      open={open}
      onOpenChange={onOpenChange}
      width={420}
      layout="vertical"
      modalProps={{ destroyOnHidden: true, maskClosable: false }}
      params={{ creditId }}
      initialValues={
        employeeId
          ? {
              employee: { value: employeeId, label: employeeName ?? "Employee" },
            }
          : undefined
      }
      request={
        isEdit && creditId
          ? async () => {
              const credit = await getCredit(creditId);
              return {
                employee: {
                  value: credit.employee_id,
                  label: credit.employee.name,
                },
                credit_amount: Number(credit.credit_amount),
                nr_months: credit.nr_months,
                start_month: dayjs(credit.start_month),
                comments: credit.comments ?? undefined,
              };
            }
          : undefined
      }
      onFinish={async (values) => {
        const selectedEmployeeId = Number(values.employee.value);

        if (!selectedEmployeeId) {
          message.error("Select an employee");
          return false;
        }

        const payload = {
          employee_id: selectedEmployeeId,
          credit_amount: String(values.credit_amount),
          nr_months: values.nr_months,
          start_month: dayjs(values.start_month)
            .startOf("month")
            .format("YYYY-MM-DD"),
          comments: values.comments,
        };

        try {
          if (isEdit) {
            await updateCredit(
              creditId,
              payload as CreditUpdate,
            );
          } else {
            await createCredit(payload as CreditCreate);
          }
        } catch {
          message.error("Could not save the credit");
          return false;
        }

        message.success(isEdit ? "Credit updated" : "Credit created");
        onSuccess?.();
        return true;
      }}
    >
      <ProFormItem
        name="employee"
        label="Employee"
        rules={[{ required: true, message: "Select an employee" }]}
      >
        <DebounceSelect<LookupOption>
          placeholder="Search for an employee"
          disabled={fixedEmployee}
          fetchOptions={async (search) => getEmployeeLookup(search)}
        />
      </ProFormItem>

      <ProFormDigit
        name="credit_amount"
        label="Credit Amount"
        width="md"
        rules={[{ required: true, message: "Credit amount is required" }]}
        fieldProps={{ min: 0.01, step: 0.01, precision: 2 }}
      />

      <ProFormDigit
        name="nr_months"
        label="Number of Months"
        initialValue={3}
        width="md"
        rules={[{ required: true, message: "Number of months is required" }]}
        fieldProps={{ min: 1, max: 24, step: 1, precision: 0 }}
      />

      <ProFormDatePicker
        name="start_month"
        label="Start Month"
        width="md"
        initialValue={dayjs().startOf("month")}
        fieldProps={{ picker: "month", format: "MMM YYYY" }}
        rules={[{ required: true, message: "Start month is required" }]}
      />

      <ProFormTextArea
        name="comments"
        label="Comments"
        width="md"
        rules={[
          { max: 500, message: "Comments must be at most 500 characters" },
        ]}
        fieldProps={{ rows: 3, placeholder: "Optional comments" }}
      />
    </ModalForm>
  );
}
