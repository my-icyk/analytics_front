import { useMemo } from "react";
import { message } from "antd";
import { PERMISSIONS } from "../../../../../../config/permissions";
import { useState } from "react";
import { useRequest } from "@umijs/max";

import {
  getRules,
  createRule,
  updateRule,
  deleteRule,
} from "@/services/groups";
import { useAccess } from "@umijs/max";
import { useEditModal } from "@/hooks/useEditModal";
import { EntityTable } from "@/components/EntityTable";
import type { Rule, RuleCreate } from "@/types/rules";
import RuleFormModal from "./RuleFormModal";
import { getColumns } from "./columns";
import TargetsDrawer from "../rule-targets-drower/TargetDrawer";

export default function RulesTab({ groupId }: { groupId: number }) {
  const { can } = useAccess();
  const canCreate = can(PERMISSIONS.FINANCE.RULE.CREATE);
  const {
    data: rules = [],
    loading,
    refresh,
  } = useRequest(() => getRules(groupId), {
    refreshDeps: [groupId],
  });

  const modal = useEditModal<Rule>();
  const [targetsRule, setTargetsRule] = useState<Rule>();
  const { run: removeRule } = useRequest(
    (id: number) => deleteRule(groupId, id),
    {
      manual: true,
      onSuccess: () => {
        message.success("Rule deleted");
        refresh();
      },
    },
  );

  const [saving, setSaving] = useState(false);
  const saveRule = async (payload: RuleCreate) => {
    setSaving(true);
    try {
      if (modal.record) {
        await updateRule(groupId, modal.record.id, payload);
      } else {
        await createRule(groupId, payload);
      }
      message.success("Saved");
      modal.close();
      await refresh();
    } catch {
      message.error("Could not save the rule");
      throw new Error("Could not save the rule");
    } finally {
      setSaving(false);
    }
  };

  const columns = useMemo(
    () => getColumns(can, modal.openEdit, removeRule, setTargetsRule),
    [can, modal.openEdit, removeRule],
  );

  return (
    <>
      <EntityTable<Rule>
        columns={columns}
        data={rules}
        loading={loading}
        createLabel="New rule"
        onCreate={canCreate ? modal.openCreate : undefined}
      />
      <RuleFormModal
        open={modal.open}
        initialValues={modal.record}
        saving={saving}
        onCancel={modal.close}
        onSubmit={saveRule}
      />
      <TargetsDrawer
        open={!!targetsRule}
        groupId={groupId}
        rule={targetsRule}
        rules={rules}
        onClose={() => setTargetsRule(undefined)}
      />
    </>
  );
}
