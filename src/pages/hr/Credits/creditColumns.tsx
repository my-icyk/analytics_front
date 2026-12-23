import type { ProColumns } from "@ant-design/pro-components";
import { Button, Space, Tag } from "antd";
import dayjs from "dayjs";
import {
  CheckCircleOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  StopOutlined,
} from "@ant-design/icons";

import type { Credit } from "@/types/hr";
import { getEmployeeLookup } from "@/services/hr";
import { lookupSelectColumn } from "@/components/columns";
import { PermissionLink } from "@/components/PermissionLink";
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

type Options = {
  canOpenEmployee: boolean;
  canEdit: boolean;
  canPayOff: boolean;
  canCancel: boolean;
  canDelete: boolean;
  showEmployeeFilter?: boolean;
  showEmployeeColumn?: boolean;
  onView: (credit: Credit) => void;
  onEdit: (credit: Credit) => void;
  onAction: (type: CreditActionType, credit: Credit) => void;
};

export const getCreditColumns = ({
  canOpenEmployee,
  canEdit,
  canPayOff,
  canCancel,
  canDelete,
  showEmployeeFilter = true,
  showEmployeeColumn = true,
  onView,
  onEdit,
  onAction,
}: Options): ProColumns<Credit>[] => [
  {
    title: "ID",
    dataIndex: "id",
    search: false,
  },
  ...(showEmployeeFilter ? [lookupSelectColumn<Credit>({
    title: "Employee",
    dataIndex: "employee_id",
    lookup: getEmployeeLookup,
    placeholder: "Filter by employee",
    multiple: false,
  })] : []),

  ...(showEmployeeColumn ? [{
    title: "Employee",
    dataIndex: "employee",
    sorter: true,
    search: false,
    width: 220,
    render: (_: unknown, credit: Credit) => (
      <PermissionLink
        to={`/hr/employees/${credit.employee_id}`}
        canAccess={canOpenEmployee}
      >
        {credit.employee.name}
      </PermissionLink>
    ),
  }] : []),

  {
    title: "Credit",
    dataIndex: "credit_amount",
    search: false,
    align: "right",
    render: (_, record) => usd.format(Number(record.credit_amount)),
  },
  {
    title: "Start Month",
    dataIndex: "start_month",
    search: false,
    sorter: true,
    render: (_, credit) => dayjs(credit.start_month).format("MMM YYYY"),
  },
  {
    title: "Monthly Payment",
    search: false,
    align: "right",
    render: (_, credit) =>
      credit.nr_months > 0
        ? usdWhole.format(Number(credit.credit_amount) / credit.nr_months)
        : "-",
  },
  {
    title: "Status",
    dataIndex: "status",
    search: true,
    valueType: "select",
    initialValue: "active",
    fieldProps: {
      allowClear: true,
      placeholder: "Filter by status",
    },
    valueEnum: {
      active: { text: "active" },
      completed: { text: "completed" },
      paid_off: { text: "paid_off" },
      cancelled: { text: "cancelled" },
    },
    render: (_, credit) => (
      <Tag color={statusColorMap[credit.status]}>{credit.status}</Tag>
    ),
  },
  {
    title: "Actions",
    valueType: "option",
    width: 150,
    search: false,
    render: (_, credit) => {
      const isActive = credit.status === "active";

      return (
        <Space size="small">
          <Button
            type="text"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => onView(credit)}
            title="View details"
          />
          {isActive && canEdit && (
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              onClick={() => onEdit(credit)}
              title="Edit"
            />
          )}
          {isActive && canPayOff && (
            <Button
              type="text"
              size="small"
              icon={<CheckCircleOutlined />}
              onClick={() => onAction("payoff", credit)}
              title="Pay Off"
            />
          )}
          {isActive && canCancel && (
            <Button
              type="text"
              size="small"
              icon={<StopOutlined />}
              onClick={() => onAction("cancel", credit)}
              title="Cancel"
            />
          )}
          {canDelete && (
            <Button
              type="text"
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={() => onAction("delete", credit)}
              title="Delete"
            />
          )}
        </Space>
      );
    },
  },
];
