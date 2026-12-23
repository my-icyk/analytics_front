import {
  Button,
  Descriptions,
  Drawer,
  Space,
  Table,
  Tag,
  Typography,
} from "antd";
import {
  CheckCircleOutlined,
  EditOutlined,
  StopOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";

import type { Credit, CreditRepartition } from "@/types/hr";
import type { CreditActionType } from "./ActionModals";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const usdWhole = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const statusColorMap: Record<Credit["status"], string> = {
  active: "blue",
  completed: "green",
  paid_off: "green",
  cancelled: "red",
};

type Props = {
  open: boolean;
  credit?: Credit | null;
  canEdit: boolean;
  canPayOff: boolean;
  canCancel: boolean;
  onClose: () => void;
  onEdit: (credit: Credit) => void;
  onAction: (type: CreditActionType, credit: Credit) => void;
};

export default function CreditDrawer({
  open,
  credit,
  canEdit,
  canPayOff,
  canCancel,
  onClose,
  onEdit,
  onAction,
}: Props) {
  const value = credit;
  const repartitions = value?.repartitions ?? [];
  const isActive = value?.status === "active";
  const monthlyPayment =
    value && value.nr_months > 0
      ? Number(value.credit_amount) / value.nr_months
      : null;

  return (
    <Drawer
      title={value ? `Credit #${value.id}` : "Credit details"}
      width="min(760px, 100vw)"
      open={open}
      onClose={onClose}
      destroyOnHidden
      extra={
        isActive ? (
          <Space>
            {canEdit && (
              <Button
                icon={<EditOutlined />}
                onClick={() => value && onEdit(value)}
              >
                Edit
              </Button>
            )}
            {canPayOff && (
              <Button
                icon={<CheckCircleOutlined />}
                onClick={() => value && onAction("payoff", value)}
              >
                Pay off
              </Button>
            )}
            {canCancel && (
              <Button
                danger
                icon={<StopOutlined />}
                onClick={() => value && onAction("cancel", value)}
              >
                Cancel
              </Button>
            )}
          </Space>
        ) : undefined
      }
    >
      {value && (
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          <Descriptions
            bordered
            column={1}
            size="small"
            labelStyle={{ width: 150 }}
          >
            <Descriptions.Item label="Employee">
              {value.employee.name}
            </Descriptions.Item>
            <Descriptions.Item label="Status">
              <Tag color={statusColorMap[value.status]}>{value.status}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Credit Amount">
              {usd.format(Number(value.credit_amount))}
            </Descriptions.Item>
            <Descriptions.Item label="Number of Months">
              {value.nr_months}
            </Descriptions.Item>
            <Descriptions.Item label="Start Month">
              {dayjs(value.start_month).format("MMM YYYY")}
            </Descriptions.Item>
            <Descriptions.Item label="Paid Off">
              {value.paid_off_on
                ? dayjs(value.paid_off_on).format("MMM YYYY")
                : "-"}
            </Descriptions.Item>
            <Descriptions.Item label="Created At">
              {dayjs(value.created_at).format("DD MMM YYYY, HH:mm")}
            </Descriptions.Item>
            <Descriptions.Item label="Created By">
              {value.created_by}
            </Descriptions.Item>
            <Descriptions.Item label="Updated At">
              {value.updated_at
                ? dayjs(value.updated_at).format("DD MMM YYYY, HH:mm")
                : "-"}
            </Descriptions.Item>
            <Descriptions.Item label="Comments">
              {value.comments ? (
                <Typography.Paragraph
                  style={{ marginBottom: 0, whiteSpace: "pre-wrap" }}
                >
                  {value.comments}
                </Typography.Paragraph>
              ) : (
                "-"
              )}
            </Descriptions.Item>
          </Descriptions>

          <div>
            <Typography.Title level={5}>Credit Repartition</Typography.Title>
            {repartitions.length > 0 ? (
              <Table<CreditRepartition>
                size="small"
                rowKey="end_of_month"
                pagination={false}
                dataSource={repartitions}
                columns={[
                  {
                    title: "End of Month",
                    dataIndex: "end_of_month",
                    render: (_, repartition) =>
                      dayjs(repartition.end_of_month).format("MMM YYYY"),
                  },
                  {
                    title: "Remaining Amount",
                    dataIndex: "remaining_amount",
                    align: "right",
                    render: (_, repartition) =>
                      usd.format(Number(repartition.remaining_amount)),
                  },
                  {
                    title: "Monthly Payment",
                    align: "right",
                    render: () =>
                      monthlyPayment === null
                        ? "-"
                        : usdWhole.format(monthlyPayment),
                  },
                ]}
              />
            ) : (
              <Typography.Text type="secondary">
                No repartitions available
              </Typography.Text>
            )}
          </div>
        </Space>
      )}
    </Drawer>
  );
}
