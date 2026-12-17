import {
  DepartmentRepartitionDetails,
  GetDepartmentRepartitionsParams,
} from "@/types/finance/DepartmentReaprtitions";
import type { PageResult } from "@/types/api";
import { request } from "@umijs/max";

const BASE = "/api/v1/finance/department-repartitions";

export function getDepartmentRepartitions(
  params: GetDepartmentRepartitionsParams,
) {
  return request<PageResult<DepartmentRepartitionDetails>>(BASE, {
    params,
  });
}
