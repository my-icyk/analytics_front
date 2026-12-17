import { getEmployee, updatePurchaseLimit } from "@/services/hr";
import { PageContainer } from "@ant-design/pro-components";
import { useAccess, useParams, useRequest } from "@umijs/max";
import {
  Avatar,
  Button,
  Card,
  Descriptions,
  Empty,
  Flex,
  InputNumber,
  Skeleton,
  Space,
  Tabs,
  Typography,
  message,
} from "antd";
import {
  EditOutlined,
  IdcardOutlined,
  MailOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useEffect, useState } from "react";

import type { Employee } from "@/types/hr";
import { PERMISSIONS } from "../../../../../config/permissions";

function EmployeeInfoCard({
  employee,
  loading,
}: {
  employee?: Employee;
  loading: boolean;
}) {
  if (loading) {
    return (
      <Card>
        <Skeleton avatar active paragraph={{ rows: 2 }} />
      </Card>
    );
  }

  if (!employee) {
    return null;
  }

  return (
    <Card
      style={{
        background: "linear-gradient(120deg, #f8faff 0%, #eaf1ff 100%)",
        borderColor: "#e6edff",
      }}
    >
      <Flex gap={20} align="center" wrap>
        <Avatar
          size={88}
          src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(employee.name)}`}
          icon={<UserOutlined />}
        />
        <div>
          <Typography.Title level={3} style={{ margin: "0 0 8px" }}>
            {employee.name}
          </Typography.Title>
          <Space size={16} wrap>
            <Typography.Text type="secondary">
              <IdcardOutlined style={{ marginRight: 8 }} />
              Employee ID: {employee.id}
            </Typography.Text>
            {employee.user_principal_name && (
              <Typography.Text type="secondary">
                <MailOutlined style={{ marginRight: 8 }} />
                {employee.user_principal_name}
              </Typography.Text>
            )}
          </Space>
        </div>
      </Flex>
    </Card>
  );
}

function EmployeeOverview({
  employee,
  canUpdate,
  onUpdated,
}: {
  employee: Employee;
  canUpdate: boolean;
  onUpdated: () => void;
}) {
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
    if (purchaseLimit === null || !Number.isInteger(purchaseLimit) || purchaseLimit <= 0) {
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
          children: (
            editing ? (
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
                <Button type="primary" size="small" loading={saving} onClick={handleSave}>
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
                <Typography.Text copyable>{formattedPurchaseLimit}</Typography.Text>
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
            )
          ),
        },
      ]}
    />
  );
}

export default function EmployeeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { can } = useAccess();
  const canUpdate = can(PERMISSIONS.HR.EMPLOYEES.UPDATE);

  const { data: employee, loading, refresh } = useRequest(() => getEmployee(id!), {
    ready: !!id,
    refreshDeps: [id],
  });

  return (
    <PageContainer title={employee?.name ?? "Employee"} loading={loading}>
      <Space direction="vertical" size={16} style={{ width: "100%" }}>
        <EmployeeInfoCard employee={employee} loading={loading} />

        <Card>
          {employee ? (
            <Tabs
              items={[
                {
                  key: "overview",
                  label: "Overview",
                  children: (
                    <EmployeeOverview
                      employee={employee}
                      canUpdate={canUpdate}
                      onUpdated={refresh}
                    />
                  ),
                },
                {
                  key: "credits",
                  label: "Credits",
                  children: (
                    <Empty
                      image={Empty.PRESENTED_IMAGE_SIMPLE}
                      description="Employee credits"
                    />
                  ),
                },
              ]}
            />
          ) : (
            <Skeleton active paragraph={{ rows: 6 }} />
          )}
        </Card>
      </Space>
    </PageContainer>
  );
}
