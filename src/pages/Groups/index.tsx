import { PageContainer } from "@ant-design/pro-components";
import { useMemo, useRef, useState } from "react";
import type { ActionType } from "@ant-design/pro-components";
import { PAGE_SIZE_OPTIONS } from "@/constants/app";
import { getGroups, deleteGroup } from "@/services/groups";
import type { Group, GroupFilters } from "@/types/groups";
import { getColumns } from "./columns";
import { ServerTable } from "@/components/tables/ServerTable";

import { useAccess } from "@umijs/max";
import { Button, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { PERMISSIONS } from "../../../config/permissions";
import GroupFormModal from "./GroupFormModal";
import { useDivisions, useGroupTypes } from "@/hooks/useReferenceData";

export default function GroupsPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<Group>();

  const { can } = useAccess();
  const canCreate = can(PERMISSIONS.FINANCE.GROUP.CREATE);

  const canDeleteGroup = can(PERMISSIONS.FINANCE.GROUP.DELETE);
  const handleEdit = (record: Group) => {
    setEditingGroup(record);
  };

  const actionRef = useRef<ActionType>();

  const handleDelete = async (record: Group) => {
    try {
      await deleteGroup(record.id); // Your API function

      message.success(`Group ${record.name} deleted successfully`);

      actionRef.current?.reload();
    } catch {
      message.error(`Failed to delete group ${record.name}`);
    }
  };

  const { data: types = [] } = useGroupTypes();

  const { data: divisions = [] } = useDivisions();

  const columns = useMemo(
    () => getColumns(can, types, divisions, handleEdit, handleDelete),
    [can, types, divisions, canDeleteGroup],
  );
  return (
    <PageContainer>
      <ServerTable<Group, GroupFilters>
        actionRef={actionRef}
        columns={columns}
        fetcher={getGroups}
        pagination={{
          pageSizeOptions: PAGE_SIZE_OPTIONS,
          showTotal: (total) => `Total ${total} items`,
        }}
        toolBarRender={() => [
          canCreate && (
            <Button
              key="create"
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setCreateOpen(true)}
            >
              Create Group
            </Button>
          ),
        ]}
      />
      <GroupFormModal
        key={editingGroup?.id ?? "create"}
        open={createOpen || !!editingGroup}
        group={editingGroup}
        onCancel={() => {
          setCreateOpen(false);
          setEditingGroup(undefined);
        }}
        onSuccess={() => {
          setCreateOpen(false);
          setEditingGroup(undefined);
          actionRef.current?.reload();
        }}
      />
    </PageContainer>
  );
}
