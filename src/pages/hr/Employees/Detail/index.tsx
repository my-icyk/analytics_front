import { getEmployee } from "@/services/hr";
import { PageContainer } from "@ant-design/pro-components";
import { useParams, useRequest } from "@umijs/max";
import {
  Card,
  Skeleton,
  Space,
  Tabs,
} from "antd";
import { EntityHeaderCard } from "@/components/EtitityHeaderCard";
import EmployeeOverviewTab from "./components/OverviewTab";
import EmployeeCreditsTab from "./components/CreditsTab";

export default function EmployeeDetailPage() {
  const { id } = useParams<{ id: string }>();

  const {
    data: employee,
    loading,
    refresh,
  } = useRequest(() => getEmployee(id!), {
    ready: !!id,
    refreshDeps: [id],
  });

  return (
    <PageContainer title={false} loading={loading}>
      <Space direction="vertical" size={16} style={{ width: "100%" }}>
        <EntityHeaderCard
          name={employee?.name}
          id={employee?.id}
          loading={loading}
        />

        <Card>
          {employee ? (
            <Tabs
              items={[
                {
                  key: "overview",
                  label: "Overview",
                  children: (
                    <EmployeeOverviewTab
                      employee={employee}
                      onUpdated={refresh}
                    />
                  ),
                },
                {
                  key: "credits",
                  label: "Credits",
                  children: <EmployeeCreditsTab employee={employee} />,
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
