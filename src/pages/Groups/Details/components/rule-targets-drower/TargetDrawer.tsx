import { useMemo, useState } from "react";
import { Alert, Drawer, message } from "antd";
import { useRequest } from "@umijs/max";

import {
  getTargets,
  createTarget,
  updateTarget,
  deleteTarget,
  copyTargetsFromRule,
} from "@/services/groups";
import { useEditModal } from "@/hooks/useEditModal";
import { EntityTable } from "@/components/EntityTable";
import type { Rule } from "@/types/rules";
import type { Target, TargetCreate } from "@/types/rules";
import { summarizeAllocation } from "@/types/rules";
import TargetFormModal from "./TargetFormModal";
import { getColumns } from "./columns";
import { CopyTargetsFromRule } from "./CopyTargetsFromRule";

type Props = {
  open: boolean;
  groupId: number;
  rule?: Rule;
  rules: Rule[];
  onClose: () => void;
};

export default function TargetsDrawer({
  open,
  groupId,
  rule,
  rules,
  onClose,
}: Props) {
  const ruleId = rule?.id;

  const {
    data: targets = [],
    loading,
    refresh,
  } = useRequest(() => {
    if (!open || ruleId == null) {
      return Promise.resolve([]);
    }

    return getTargets(groupId, ruleId);
  }, {
    ready: open && ruleId !== undefined,
    refreshDeps: [open, groupId, ruleId],
  });

  const modal = useEditModal<Target>();

  const copyTargets = async (sourceRuleId: number) => {
    await copyTargetsFromRule(groupId, ruleId!, sourceRuleId);
    message.success("Targets copied");
    await refresh();
  };
  const { run: removeTarget } = useRequest(
    (id: number) => deleteTarget(groupId, ruleId!, id),
    {
      manual: true,
      onSuccess: () => {
        message.success("Target deleted");
        refresh();
      },
    },
  );

  const [saving, setSaving] = useState(false);
  const saveTarget = async (payload: TargetCreate) => {
    setSaving(true);
    try {
      if (modal.record) {
        await updateTarget(groupId, ruleId!, modal.record.id, payload);
      } else {
        await createTarget(groupId, ruleId!, payload);
      }
      message.success("Saved");
      modal.close();
      await refresh();
    } finally {
      setSaving(false);
    }
  };

  const columns = useMemo(
    () => getColumns(modal.openEdit, removeTarget),
    [modal.openEdit, removeTarget],
  );

  // Informative only, the back end enforces the real rules.
  const summary = useMemo(() => summarizeAllocation(targets), [targets]);

  const summaryText = [
    `Fixed ${summary.fixed}%`,
    summary.proportionalCount > 0
      ? `Proportional shares the remaining ${summary.remaining}% (${summary.proportionalCount} ${
          summary.proportionalCount === 1 ? "target" : "targets"
        })`
      : `${summary.remaining}% not allocated`,
  ].join(" · ");

  const closeDrawer = () => {
    modal.close();
    onClose();
  };

  return (
    <Drawer
      title={rule ? `Targets: ${rule.name}` : "Targets"}
      width="min(800px, 100vw)"
      open={open}
      onClose={closeDrawer}
      destroyOnHidden
    >
      <Alert
        showIcon
        type={summary.fixed > 100 ? "error" : "info"}
        message={summaryText}
        style={{ marginBottom: 16 }}
      />
      {rule && (
        <CopyTargetsFromRule
          rules={rules}
          currentRuleId={rule.id}
          currentTargetsCount={targets.length}
          onCopy={async (sourceId) => {
            await copyTargets(sourceId);
          }}
        />
      )}
      <EntityTable<Target>
        columns={columns}
        data={targets}
        loading={loading}
        createLabel="New target"
        onCreate={modal.openCreate}
      />
      <TargetFormModal
        open={modal.open}
        initialValues={modal.record}
        saving={saving}
        onCancel={modal.close}
        onSubmit={saveTarget}
      />
    </Drawer>
  );
}
