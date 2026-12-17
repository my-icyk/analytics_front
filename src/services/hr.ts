import { request } from "@umijs/max";
import type {
  Employee,
  Credit,
  CreditFilters,
  CreditCreate,
  CreditUpdate,
  CreditPayOff,
  CreditCancel,
  EmployeeFilters,
} from "@/types/hr";
import type { PageQuery, PageResult } from "@/types/api";
import { LookupOption } from "@/types/common";

const EMPLOYEE_BASE = "/api/v1/hr/employees";
const CREDIT_BASE = "/api/v1/hr/credits";

export function getEmployees(params: PageQuery & EmployeeFilters) {
  return request<PageResult<Employee>>(`${EMPLOYEE_BASE}`, {
    params,
  });
}

export function getEmployee(employee_id: string) {
  return request<Employee>(`${EMPLOYEE_BASE}/${employee_id}`);
}

export function getEmployeeLookup(search?: string) {
  return request<LookupOption[]>(`${EMPLOYEE_BASE}/lookup`, {
    params: { search },
  });
}

export function updatePurchaseLimit(
  employee_id: number,
  payload: { purchase_limit: number },
) {
  return request<Employee>(`${EMPLOYEE_BASE}/${employee_id}/purchase-limit`, {
    method: "PATCH",
    data: payload,
  });
}

export async function getCredits(params: PageQuery & CreditFilters) {
  return request<PageResult<Credit>>(CREDIT_BASE, {
    params,
  });
}

export function getCredit(credit_id: number) {
  return request<Credit>(`${CREDIT_BASE}/${credit_id}`);
}

/** Create a new credit */
export function createCredit(payload: CreditCreate) {
  return request<Credit>(CREDIT_BASE, {
    method: "POST",
    data: payload,
  });
}

/** Update a credit */
export function updateCredit(credit_id: number, payload: CreditUpdate) {
  return request<Credit>(`${CREDIT_BASE}/${credit_id}`, {
    method: "PUT",
    data: payload,
  });
}

/** Delete a credit */
export function deleteCredit(credit_id: number) {
  return request(`${CREDIT_BASE}/${credit_id}`, {
    method: "DELETE",
  });
}

/** Pay off a credit */
export function payOffCredit(credit_id: number, payload?: CreditPayOff) {
  return request<Credit>(`${CREDIT_BASE}/${credit_id}/pay-off`, {
    method: "POST",
    data: payload || {},
  });
}

/** Cancel a credit */
export function cancelCredit(credit_id: number, payload?: CreditCancel) {
  return request<Credit>(`${CREDIT_BASE}/${credit_id}/cancel`, {
    method: "POST",
    data: payload || {},
  });
}
