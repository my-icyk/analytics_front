import { useMemo } from "react";
import { useSearchParams } from "@umijs/max";
import { useAccess } from "@umijs/max";
import { getEmployees } from "@/services/hr";
import { PageContainer } from "@ant-design/pro-components";

import type { Employee, EmployeeFilters } from "@/types/hr";
import { PERMISSIONS } from "../../../../config/permissions";
import { getEmployeeColumns } from "./columns";

import { ServerTable } from "@/components/tables/ServerTable";

export default function EmployeesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { can } = useAccess();
  const search = searchParams.get("search")?.trim() ?? "";
  const columns = useMemo(
    () => getEmployeeColumns(can(PERMISSIONS.HR.EMPLOYEES.READ)),
    [can],
  );

  const updateSearchParam = (value?: string) => {
    const next = new URLSearchParams(searchParams);
    const normalized = value?.trim();

    if (normalized) {
      next.set("search", normalized);
    } else {
      next.delete("search");
    }

    setSearchParams(next, { replace: true });
  };

  return (
    <PageContainer>
      <ServerTable<Employee, EmployeeFilters>
        columns={columns}
        fetcher={getEmployees}
        params={{ search: search || undefined }}
        onSubmit={(params) =>
          updateSearchParam(
            typeof params.search === "string" ? params.search : undefined,
          )
        }
        onReset={() => updateSearchParam(undefined)}
      />
    </PageContainer>
  );
}
