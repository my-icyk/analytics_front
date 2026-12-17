import { useMemo, useState } from "react";
import { PageContainer } from "@ant-design/pro-components";
import { useAccess, useRequest } from "@umijs/max";
import { message } from "antd";

import { getSnapshots, saveSnapshot } from "@/services/finance/snapshots";

import { EntityTable } from "@/components/EntityTable";
import type { Snapshot } from "@/types/finance/snapshots";
import { PERMISSIONS } from "../../../../config/permissions";
import { useSnapshotAction } from "@/hooks/finance/useSnapshotAction";
import { getColumns } from "./columns";
import SaveSnapshotModal from "./SaveSnapshotModal";
import SnapshotActionModal from "./SnapshotActionModal";

export default function SnapshotsPage() {
  const { can } = useAccess();

  const canSave = can(PERMISSIONS.FINANCE.SNAPSHOT.SAVE);
  const canLock = can(PERMISSIONS.FINANCE.SNAPSHOT.LOCK);
  const canUnlock = can(PERMISSIONS.FINANCE.SNAPSHOT.UNLOCK);
  const canUpdate = can(PERMISSIONS.FINANCE.SNAPSHOT.UPDATE);

  const { data: snapshots = [], loading, refresh } = useRequest(getSnapshots);

  const [saveOpen, setSaveOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const save = async (values: { end_of_month: string }) => {
    setSaving(true);
    try {
      await saveSnapshot(values);
      message.success("Snapshot saved");
      setSaveOpen(false);
      await refresh();
    } finally {
      setSaving(false);
    }
  };

  const action = useSnapshotAction(refresh);

  const columns = useMemo(
    () =>
      getColumns({
        canLock,
        canUnlock,
        canUpdate,
        busy: action.saving,
        onAction: action.open,
      }),
    [canLock, canUnlock, canUpdate, action.saving, action.open],
  );

  return (
    <PageContainer>
      <EntityTable<Snapshot>
        columns={columns}
        data={snapshots}
        loading={loading}
        createLabel="New snapshot"
        onCreate={canSave ? () => setSaveOpen(true) : undefined}
      />

      <SaveSnapshotModal
        open={saveOpen}
        saving={saving}
        onCancel={() => setSaveOpen(false)}
        onSubmit={save}
      />

      <SnapshotActionModal
        open={!!action.target}
        title={action.config?.title}
        okText={action.config?.okText}
        notesRequired={action.config?.notesRequired}
        saving={action.saving}
        onCancel={action.close}
        onSubmit={action.submit}
      />
    </PageContainer>
  );
}
