/** Types for HR module (Employees, Credits) */

import { TablePagination } from "./api";

export type EmployeeStats = {
  current_debt: string;
  current_purchases: string;
  working_hours: string;
  remaining_vacation_days: number | string;
};

export type Employee = {
  id: number;
  name: string;
  employee_ref: string;
  department_name: string | null;
  user_principal_name: string | null;
  fiscal_code: string;
  user_name: string | null;
  purchase_limit: string;
  stats: EmployeeStats | null;
};

export type EmployeePageResult = {
  data: Employee[];
  total: number;
};

export type EmployeeInfo = {
  id: number;
  name: string;
  employee_ref: string;
  department_name: string;
};

export type Credit = {
  id: number;
  employee_id: number;
  employee: EmployeeInfo;
  credit_amount: string; // Large decimal as string
  nr_months: number;
  start_month: string; // ISO date
  status: "active" | "completed" | "cancelled" | "paid_off";
  paid_off_on?: string | null; // ISO date
  comments?: string | null;
  created_at: string; // ISO timestamp
  created_by: string;
  updated_at: string | null; // ISO timestamp
  repartitions?: CreditRepartition[];
};

export type CreditRepartition = {
  end_of_month: string;
  remaining_amount: string;
};

export type CreditListResponse = {
  items: Credit[];
  total: number;
  limit: number;
  offset: number;
};

export type CreditFilters = {
  employee_id?: number;
  status?: "active" | "completed" | "cancelled" | "paid_off";
};

export type CreditPageResult = {
  data: Credit[];
  total: number;
};

export type CreditCreate = {
  employee_id: number;
  credit_amount: number | string;
  nr_months: number;
  start_month: string;
  comments?: string;
};

export type CreditUpdate = {
  employee_id?: number;
  credit_amount?: number | string;
  nr_months?: number;
  start_month?: string;
  comments?: string;
};

export type CreditPayOff = {
  paid_off_on?: string;
};

export type CreditCancel = {
  reason?: string;
};

export type EmployeeFilters = {
  search?: string;
};
