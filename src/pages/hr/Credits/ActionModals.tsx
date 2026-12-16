import { useRequest } from "@umijs/max";
import { DatePicker, Form, Input, Modal, Typography, message } from "antd";
import type { Dayjs } from "dayjs";
import type { ReactNode } from "react";

import { cancelCredit, deleteCredit, payOffCredit } from "@/services/hr";
import type { Credit } from "@/types/hr";

export type CreditActionType = "payoff" | "cancel" | "delete";

export type CreditAction = {
  type: CreditActionType;
  credit: Credit;
};

type ActionModalProps = {
  open: boolean;
  credit?: Credit | null;
  onSuccess: () => void;
  onCancel: () => void;
};

type BaseProps<V extends object> = ActionModalProps & {
  title: string;
  successMessage: string;
  okText?: string;
  okDanger?: boolean;
  submit: (credit: Credit, values: V) => Promise<unknown>;
  children: ReactNode;
};

function BaseCreditActionModal<V extends object>({
  open,
  credit,
  title,
  successMessage,
  okText,
  okDanger,
  submit,
  children,
  onSuccess,
  onCancel,
}: BaseProps<V>) {
  const [form] = Form.useForm<V>();
  const { loading, run } = useRequest(
    (values: V) => submit(credit as Credit, values),
    {
      manual: true,
      onSuccess: () => {
        message.success(successMessage);
        form.resetFields();
        onSuccess();
      },
    },
  );

  const handleOk = () => {
    if (!credit) return;
    form.validateFields().then(run).catch(() => undefined);
  };

  return (
    <Modal
      title={title}
      open={open}
      okText={okText}
      okButtonProps={{ danger: okDanger }}
      confirmLoading={loading}
      destroyOnHidden
      onOk={handleOk}
      onCancel={onCancel}
    >
      <Form form={form} layout="vertical" preserve={false}>
        {children}
      </Form>
    </Modal>
  );
}

export function CreditActionModals({
  action,
  onClose,
  onSuccess,
}: {
  action: CreditAction | null;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const common = {
    credit: action?.credit,
    onCancel: onClose,
    onSuccess: () => {
      onClose();
      onSuccess();
    },
  };

  return (
    <>
      <BaseCreditActionModal<{ paid_off_on?: Dayjs }>
        {...common}
        open={action?.type === "payoff"}
        title="Pay Off Credit"
        okText="Pay off"
        successMessage="Credit paid off successfully"
        submit={(credit, values) =>
          payOffCredit(credit.id, {
            paid_off_on: values.paid_off_on?.format("YYYY-MM-DD"),
          })
        }
      >
        <Form.Item
          name="paid_off_on"
          label="Payment Date (Optional)"
          tooltip="Leave empty to use today's date"
        >
          <DatePicker picker="month" format="MMM YYYY" />
        </Form.Item>
      </BaseCreditActionModal>

      <BaseCreditActionModal<{ reason?: string }>
        {...common}
        open={action?.type === "cancel"}
        title="Cancel Credit"
        okText="Cancel credit"
        okDanger
        successMessage="Credit cancelled successfully"
        submit={(credit, values) =>
          cancelCredit(credit.id, {
            reason: values.reason || undefined,
          })
        }
      >
        <Form.Item name="reason" label="Cancellation Reason (Optional)">
          <Input.TextArea
            rows={3}
            placeholder="Why is this credit being cancelled?"
          />
        </Form.Item>
      </BaseCreditActionModal>

      <BaseCreditActionModal<Record<string, never>>
        {...common}
        open={action?.type === "delete"}
        title="Delete Credit"
        okText="Delete"
        okDanger
        successMessage="Credit deleted successfully"
        submit={(credit) =>
          deleteCredit(credit.id)
        }
      >
        <Typography.Text>
          This permanently removes the credit. This cannot be undone.
        </Typography.Text>
      </BaseCreditActionModal>
    </>
  );
}
