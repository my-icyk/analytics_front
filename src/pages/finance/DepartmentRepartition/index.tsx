import { PageContainer } from "@ant-design/pro-components";

import type {
  DepartmentRepartitionDetails,
  DepartmentRepartitionFilters,
} from "@/types/finance/DepartmentReaprtitions";
import { getColumns } from "./columns";
import { getDepartmentRepartitions } from "@/services/finance/DepartmentRepartitions";
import { useDepartmentOptions } from "@/hooks/useReferenceData";
import { ServerTable } from "@/components/tables/ServerTable";

export default function DepartmentRepartitionsPage() {
  const { options: departmentOptions } = useDepartmentOptions();
  return (
    <PageContainer>
      <ServerTable<
        DepartmentRepartitionDetails,
        DepartmentRepartitionFilters
      >
        columns={getColumns(departmentOptions)}
        fetcher={getDepartmentRepartitions}
        search={{
          labelWidth: "auto",
          defaultCollapsed: true,
          searchText: "Filter",
        }}
        toolBarRender={() => [
          // Add any toolbar buttons here if needed
        ]}
        scroll={{ x: "max-content" }}
        form={{ syncToUrl: true }}
      />
    </PageContainer>
  );
}
