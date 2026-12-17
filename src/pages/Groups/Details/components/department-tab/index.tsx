import { useMemo, useState } from "react";
import { message } from "antd";
import { useRequest } from "@umijs/max";

import { getRepartitions } from "@/services/groups";
import {
  createRepartition,
  updateRepartition,
  deleteRepartition,
} from "@/services/repartition";
import { useEditModal } from "@/hooks/useEditModal";
import { EntityTable } from "@/components/EntityTable";
import type { Repartition, RepartitionCreate } from "@/types/departments";
import { RepartitionModal } from "./RepartitionModal";
import { getColumns } from "./columns";
import { useAccess } from "@umijs/max";
import { PERMISSIONS } from "../../../../../../config/permissions";
import { useDepartmentOptions } from "@/hooks/useReferenceData";

export default function DepartmentTab({ groupId }: { groupId: number }) {
  const { can } = useAccess();
  const canCreate = can(PERMISSIONS.FINANCE.DEPARTMENT_REPARTITION.CREATE);
  const {
    data: repartitions = [],
    loading,
    refresh,
  } = useRequest(() => getRepartitions(groupId), {
    refreshDeps: [groupId],
  });
  const { options: departmentOptions } = useDepartmentOptions();

  const modal = useEditModal<Repartition>();

  const [saving, setSaving] = useState(false);
  const saveRepartition = async (payload: RepartitionCreate) => {
    setSaving(true);
    try {
      if (modal.record) {
        await updateRepartition(groupId, modal.record.id, payload);
      } else {
        await createRepartition(groupId, payload);
      }
      message.success("Saved");
      modal.close();
      await refresh();
    } catch {
      throw new Error("Could not save the repartition");
    } finally {
      setSaving(false);
    }
  };

  const { run: removeRepartition } = useRequest(
    (id: number) => deleteRepartition(groupId, id),
    {
      manual: true,
      onSuccess: () => {
        message.success("Repartition deleted");
        refresh();
      },
    },
  );

  const columns = useMemo(
    () =>
      getColumns({
        can,
        onEdit: modal.openEdit,
        onDelete: removeRepartition,
        departmentOptions,
      }),
    [can, modal.openEdit, removeRepartition, departmentOptions],
  );
  return (
    <>
      <EntityTable<Repartition>
        columns={columns}
        data={repartitions}
        loading={loading}
        createLabel="New repartition"
        onCreate={canCreate ? modal.openCreate : undefined}
      />
      <RepartitionModal
        open={modal.open}
        initialValues={modal.record}
        saving={saving}
        onCancel={modal.close}
        onSubmit={saveRepartition}
      />
    </>
  );
}
