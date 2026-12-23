import { useEffect, useState } from "react";
import { useAccess } from "@umijs/max";
import {
  Button,
  Descriptions,
  Flex,
  InputNumber,
  Space,
  Typography,
  message,
} from "antd";
import {
  CalendarOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  EditOutlined,
  ShoppingOutlined,
  WalletOutlined,
} from "@ant-design/icons";

import { updatePurchaseLimit } from "@/services/hr";
import type { Employee } from "@/types/hr";
import { PERMISSIONS } from "../../../../../../config/permissions";
import { StatCard } from "@/components/StatCard";
import { formatDecimalHours } from "@/utils/formatDuration";

type Props = {
  employee: Employee;
  onUpdated: () => void;
};

export default function EmployeeOverviewTab({
  employee,
  onUpdated,
}: Props) {
  const { can } = useAccess();
  const canUpdate = can(PERMISSIONS.HR.EMPLOYEES.UPDATE);
  const [editing, setEditing] = useState(false);
  const [purchaseLimit, setPurchaseLimit] = useState<number | null>(
    Number(employee.purchase_limit) || 0,
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setPurchaseLimit(Number(employee.purchase_limit) || 0);
  }, [employee.purchase_limit]);

  const purchaseLimitValue = Number(employee.purchase_limit);
  const formattedPurchaseLimit = Number.isFinite(purchaseLimitValue)
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(purchaseLimitValue)
    : "-";

  const stats = employee.stats;
  const currentDebt = stats ? Number(stats.current_debt) : null;
  const currentPurchases = stats ? Number(stats.current_purchases) : null;
  const workingHours = stats ? Number(stats.working_hours) : null;
  const remainingVacationDays =
    stats?.remaining_vacation_days != null
      ? Number(stats.remaining_vacation_days)
      : null;
  const availableForPurchase =
    currentPurchases != null && Number.isFinite(currentPurchases)
      ? Math.max(0, purchaseLimitValue - currentPurchases)
      : null;
  const workingHoursStatus =
    workingHours == null
      ? "Unavailable"
      : workingHours < 0
        ? "Behind"
        : workingHours > 0
          ? "Ahead"
          : "On";
  const workingHoursColor =
    workingHours == null
      ? "#8c8c8c"
      : workingHours < 0
        ? "#ff4d4f"
        : workingHours > 0
          ? "#52c41a"
          : "#8c8c8c";

  const usdPrefix = "$";

  const handleSave = async () => {
    if (
      purchaseLimit === null ||
      !Number.isInteger(purchaseLimit) ||
      purchaseLimit <= 0
    ) {
      message.error("Purchase limit must be a positive whole number");
      return;
    }

    setSaving(true);
    try {
      await updatePurchaseLimit(employee.id, {
        purchase_limit: purchaseLimit,
      });
      message.success("Purchase limit updated");
      setEditing(false);
      onUpdated();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Space direction="vertical" size={16} style={{ width: "100%" }}>
      <Flex gap={16} wrap>
        <div style={{ flex: "1 1 220px", minWidth: 220 }}>
          <StatCard
            title="Current debt"
            value={Number.isFinite(currentDebt ?? NaN) ? currentDebt ?? undefined : undefined}
            prefix={usdPrefix}
            precision={2}
            icon={<DollarOutlined />}
            color="#cf1322"
          />
        </div>
        <div style={{ flex: "1 1 220px", minWidth: 220 }}>
          <StatCard
            title="Current purchases"
            value={Number.isFinite(currentPurchases ?? NaN) ? currentPurchases ?? undefined : undefined}
            prefix={usdPrefix}
            precision={2}
            icon={<ShoppingOutlined />}
            color="#1677ff"
          />
        </div>
        <div style={{ flex: "1 1 220px", minWidth: 220 }}>
          <StatCard
            title={workingHoursStatus}
            value={
              Number.isFinite(workingHours ?? NaN)
                ? formatDecimalHours(workingHours as number)
                : undefined
            }
            icon={<ClockCircleOutlined />}
            color={workingHoursColor}
            valueStyle={{ color: workingHoursColor }}
          />
        </div>
        <div style={{ flex: "1 1 220px", minWidth: 220 }}>
          <StatCard
            title="Remaining vacation"
            value={Number.isFinite(remainingVacationDays ?? NaN) ? remainingVacationDays ?? undefined : undefined}
            suffix="days"
            precision={0}
            icon={<CalendarOutlined />}
            color="#722ed1"
          />
        </div>
        <div style={{ flex: "1 1 220px", minWidth: 220 }}>
          <StatCard
            title="Available for purchase"
            value={Number.isFinite(availableForPurchase ?? NaN) ? availableForPurchase ?? undefined : undefined}
            prefix={usdPrefix}
            precision={2}
            icon={<WalletOutlined />}
            color="#13c2c2"
          />
        </div>
      </Flex>

      <Descriptions
        bordered
        column={1}
        size="middle"
        labelStyle={{ width: "20%", minWidth: 160 }}
        items={[
          {
            key: "employee-ref",
            label: "Employee ref",
            children: (
              <Typography.Text copyable>
                {employee.employee_ref || "-"}
              </Typography.Text>
            ),
          },
          {
            key: "fiscal-code",
            label: "Fiscal code",
            children: (
              <Typography.Text copyable>
                {employee.fiscal_code || "-"}
              </Typography.Text>
            ),
          },
          {
            key: "department",
            label: "Department",
            children: employee.department_name || "-",
          },
          {
            key: "email",
            label: "Email / UPN",
            children: employee.user_principal_name ? (
              <Typography.Link href={`mailto:${employee.user_principal_name}`}>
                {employee.user_principal_name}
              </Typography.Link>
            ) : (
              "-"
            ),
          },
          {
            key: "username",
            label: "Username",
            children: (
              <Typography.Text copyable>
                {employee.user_name || "-"}
              </Typography.Text>
            ),
          },
          {
            key: "purchase-limit",
            label: "Purchase limit",
            children: editing ? (
              <Space>
                <InputNumber
                  value={purchaseLimit}
                  min={1}
                  precision={0}
                  controls={false}
                  prefix="$"
                  onChange={setPurchaseLimit}
                  parser={(value) =>
                    value?.replace(/[^0-9]/g, "") as unknown as number
                  }
                  style={{ width: 180 }}
                  aria-label="Purchase limit"
                />
                <Button
                  type="primary"
                  size="small"
                  loading={saving}
                  onClick={handleSave}
                >
                  Save
                </Button>
                <Button
                  size="small"
                  disabled={saving}
                  onClick={() => {
                    setPurchaseLimit(Number(employee.purchase_limit) || 0);
                    setEditing(false);
                  }}
                >
                  Cancel
                </Button>
              </Space>
            ) : (
              <Flex justify="space-between" align="center" gap={16}>
                <Typography.Text copyable>
                  {formattedPurchaseLimit}
                </Typography.Text>
                {canUpdate && (
                  <Button
                    size="small"
                    icon={<EditOutlined />}
                    onClick={() => setEditing(true)}
                  >
                    Edit
                  </Button>
                )}
              </Flex>
            ),
          },
        ]}
      />
    </Space>
  );
}
