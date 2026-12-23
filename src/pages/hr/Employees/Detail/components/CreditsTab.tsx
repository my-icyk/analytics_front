import { useRef, useState } from "react";
import type { ActionType } from "@ant-design/pro-components";
import { useAccess } from "@umijs/max";
import { Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";

import { getCredits } from "@/services/hr";
import type { Credit, CreditFilters, Employee } from "@/types/hr";
import { PERMISSIONS } from "../../../../../../config/permissions";
import { ServerTable } from "@/components/tables/ServerTable";
import { getCreditColumns } from "@/pages/hr/Credits/creditColumns";
import CreditFormModal from "@/pages/hr/Credits/CreditFormModal";
import {
  CreditActionModals,
  type CreditAction,
  type CreditActionType,
} from "@/pages/hr/Credits/ActionModals";
import CreditDrawer from "@/pages/hr/Credits/CreditDrawer";

export default function EmployeeCreditsTab({
  employee,
}: {
  employee: Employee;
}) {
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

  const columns = getCreditColumns({
    canOpenEmployee: false,
    canEdit: can(PERMISSIONS.HR.CREDITS.UPDATE),
    canPayOff: can(PERMISSIONS.HR.CREDITS.UPDATE),
    canCancel: can(PERMISSIONS.HR.CREDITS.UPDATE),
    canDelete: can(PERMISSIONS.HR.CREDITS.DELETE),
    showEmployeeFilter: false,
    showEmployeeColumn: false,
    onView: setDetailCredit,
    onEdit: openEdit,
    onAction: openAction,
  });

  return (
    <>
      <ServerTable<Credit, CreditFilters>
        actionRef={actionRef}
        columns={columns}
        fetcher={(params) =>
          getCredits({
            ...params,
            employee_id: employee.id,
          })
        }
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
        employeeId={editingCredit?.employee_id ?? employee.id}
        employeeName={editingCredit?.employee.name ?? employee.name}
        fixedEmployee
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
    </>
  );
}
