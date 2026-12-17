import { getEmployee } from "@/services/hr";
import { PageContainer } from "@ant-design/pro-components";
import { useParams, useRequest } from "@umijs/max";
import {
  Avatar,
  Card,
  Descriptions,
  Empty,
  Flex,
  Skeleton,
  Space,
  Tabs,
  Typography,
} from "antd";
import { IdcardOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";

import type { Employee } from "@/types/hr";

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

function EmployeeOverview({ employee }: { employee: Employee }) {
  return (
    <Descriptions
      bordered
      column={1}
      size="middle"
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
            <Typography.Text copyable>
              {employee.purchase_limit || "-"}
            </Typography.Text>
          ),
        },
      ]}
    />
  );
}

export default function EmployeeDetailPage() {
  const { id } = useParams<{ id: string }>();

  const { data: employee, loading } = useRequest(() => getEmployee(id!), {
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
                  children: <EmployeeOverview employee={employee} />,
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
