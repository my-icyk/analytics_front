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
  EditOutlined,
} from "@ant-design/icons";

import { updatePurchaseLimit } from "@/services/hr";
import type { Employee } from "@/types/hr";
import { PERMISSIONS } from "../../../../../../config/permissions";
import { EmployeeStatsCards } from "@/components/hr/EmployeeStatsCards";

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
      <EmployeeStatsCards
        stats={employee.stats}
        purchaseLimit={employee.purchase_limit}
      />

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
