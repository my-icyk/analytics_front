import { useState } from "react";
import { useRequest } from "@umijs/max";
import { PageContainer } from "@ant-design/pro-components";
import { useParams } from "@umijs/max";
import { Button, Card, Flex, Space, Tabs } from "antd";
import { getGroup } from "@/services/groups";
import GroupOverview from "./components/overview-tab";
import RulesTab from "./components/rules-tab";
import DepartmentTab from "./components/department-tab";
import GroupFormModal from "../GroupFormModal";
import { useTabParam } from "@/hooks/useTabParam";
import { EntityHeaderCard } from "@/components/EtitityHeaderCard";

import { GroupTABS, GroupTabKey } from "@/constants/groups";
export default function GroupDetails() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useTabParam(
    GroupTABS,
    GroupTabKey.Overview,
  );
  const [editOpen, setEditOpen] = useState(false);

  const {
    data: group,
    loading,
    refresh,
  } = useRequest(() => getGroup(Number(id)), {
    ready: !!id,
    refreshDeps: [id],
  });

  const handleEditSuccess = () => {
    setEditOpen(false);
    refresh(); // reload group data so header + tabs show the changes
  };

  return (
    <PageContainer
      loading={loading}
      title={false}
    >
      {group && (
        <Space direction="vertical" size={16} style={{ width: "100%" }}>
          <EntityHeaderCard
            name={group.name}
            id={group.id}
            loading={loading}
          >
            <Flex gap={8} style={{ marginLeft: "auto" }}>
              <Button type="primary" onClick={() => setEditOpen(true)}>
                Edit Group
              </Button>
              <Button danger>Delete</Button>
            </Flex>
          </EntityHeaderCard>

          <Card>
            <Tabs
              activeKey={activeTab}
              onChange={(key) => setActiveTab(key as GroupTabKey)}
              items={[
                {
                  key: GroupTabKey.Overview,
                  label: "Overview",
                  children: <GroupOverview {...group} />,
                },
                {
                  key: GroupTabKey.Departments,
                  label: "Departments",
                  children: <DepartmentTab groupId={group.id} />,
                },
                {
                  key: GroupTabKey.Rules,
                  label: "Rules",
                  children: <RulesTab groupId={group.id} />,
                },
              ]}
            />
          </Card>

          <GroupFormModal
            key={group.id}
            group={group}
            open={editOpen}
            onCancel={() => setEditOpen(false)}
            onSuccess={handleEditSuccess}
          />
        </Space>
      )}
    </PageContainer>
  );
}
