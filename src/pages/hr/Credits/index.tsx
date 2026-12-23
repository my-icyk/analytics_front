import { useRef, useState } from "react";
import type { ActionType } from "@ant-design/pro-components";
import { PageContainer } from "@ant-design/pro-components";
import { Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useAccess } from "@umijs/max";

import { ServerTable } from "@/components/tables/ServerTable";
import { PERMISSIONS } from "../../../../config/permissions";
import { getCredits } from "@/services/hr";
import type { Credit, CreditFilters } from "@/types/hr";
import { getCreditColumns } from "./creditColumns";
import CreditFormModal from "./CreditFormModal";
import CreditDrawer from "./CreditDrawer";
import {
  CreditActionModals,
  type CreditAction,
  type CreditActionType,
} from "./ActionModals";

export default function CreditsPage() {
  const actionRef = useRef<ActionType>();
  const { can } = useAccess();

  const [formOpen, setFormOpen] = useState(false);
  const [editingCredit, setEditingCredit] = useState<Credit>();
  const [action, setAction] = useState<CreditAction | null>(null);
  const [detailCredit, setDetailCredit] = useState<Credit>();

  const openCreate = () => {
    setEditingCredit(undefined);
    setFormOpen(true);
  };

  const openEdit = (credit: Credit) => {
    setEditingCredit(credit);
    setFormOpen(true);
  };

  const openAction = (type: CreditActionType, credit: Credit) =>
    setAction({ type, credit });

  const reload = () => {
    actionRef.current?.reload();
  };

  // TODO: de revizuit daca este nevoie can(PERMISSIONS.HR.CREDITS.UPDATE) pentru canPayOff si canCancel
  const columns = getCreditColumns({
    canOpenEmployee: can(PERMISSIONS.HR.EMPLOYEES.READ),
    canEdit: can(PERMISSIONS.HR.CREDITS.UPDATE),
    canPayOff: can(PERMISSIONS.HR.CREDITS.UPDATE),
    canCancel: can(PERMISSIONS.HR.CREDITS.UPDATE),
    canDelete: can(PERMISSIONS.HR.CREDITS.DELETE),
    onView: setDetailCredit,
    onEdit: openEdit,
    onAction: openAction,
  });

  return (
    <PageContainer>
      <ServerTable<Credit, CreditFilters>
        actionRef={actionRef}
        columns={columns}
        fetcher={getCredits}
        toolBarRender={() =>
          can(PERMISSIONS.HR.CREDITS.CREATE)
            ? [
                <Button
                  key="add"
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={openCreate}
                >
                  Add credit
                </Button>,
              ]
            : []
        }
      />

      <CreditFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        creditId={editingCredit?.id}
        employeeId={editingCredit?.employee_id}
        employeeName={editingCredit?.employee.name}
        onSuccess={reload}
      />

      <CreditActionModals
        action={action}
        onClose={() => setAction(null)}
        onSuccess={reload}
      />

      <CreditDrawer
        open={detailCredit !== undefined}
        credit={detailCredit}
        canEdit={can(PERMISSIONS.HR.CREDITS.UPDATE)}
        canPayOff={can(PERMISSIONS.HR.CREDITS.UPDATE)}
        canCancel={can(PERMISSIONS.HR.CREDITS.UPDATE)}
        onClose={() => setDetailCredit(undefined)}
        onEdit={(credit) => {
          setDetailCredit(undefined);
          openEdit(credit);
        }}
        onAction={openAction}
      />
    </PageContainer>
  );
}
