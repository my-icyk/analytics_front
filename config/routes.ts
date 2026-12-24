import { PERMISSIONS } from "./permissions";

/**
 * Every page of the app is declared here.
 *
 * - `component` is relative to src/pages
 * - `name` is the label shown in the sidebar menu
 * - `access` hides the page (and menu item) unless the permission in src/access.ts is true
 * - `layout: false` renders the page WITHOUT sidebar/header (used by the login page)
 *
 * Protection: every route EXCEPT /login is guarded by src/runtime/layout.tsx.
 * Anyone who is not logged in is redirected to /login automatically.
 */
export default [
  {
    path: "/login",
    component: "./Login",
    layout: false,
  },
  {
    path: "/",
    redirect: "/me",
  },
  {
    path: "/me",
    name: "My Profile",
    icon: "user",
    component: "./Me",
  },
  {
    path: "/auth",
    name: "Auth",
    icon: "safety",
    routes: [
      {
        path: "users",
        name: "Users",
        icon: "team",
        component: "./Users",
        access: PERMISSIONS.AUTH.USERS.READ,
      },
      {
        name: "User Details",
        path: "users/:id",
        component: "./Users/Detail",
        hideInMenu: true,
        access: PERMISSIONS.AUTH.USERS.READ,
      },
      {
        path: "roles",
        name: "Roles",
        icon: "team",
        component: "./Roles",
        access: PERMISSIONS.AUTH.ROLES.READ,
      },
      {
        name: "Role Details",
        path: "roles/:id",
        component: "./Roles/Detail",
        hideInMenu: true,
        access: PERMISSIONS.AUTH.ROLES.READ,
      },
    ],
  },
  {
    path: "/finance",
    name: "Finance",
    icon: "dollar",
    routes: [
      {
        path: "groups",
        name: "Groups",
        icon: "team",
        component: "./Groups",
        access: PERMISSIONS.FINANCE.GROUP.READ,
      },
      {
        path: "groups/:id",
        name: "Group Details",
        hideInMenu: true,
        component: "./Groups/Details",
        access: PERMISSIONS.FINANCE.GROUP.READ,
      },
      {
        path: "divisions",
        name: "Divisions",
        access: PERMISSIONS.FINANCE.DIVISION.READ,
        component: "./finance/Divisions",
      },
      {
        path: "departments",
        name: "Departments",
        access: PERMISSIONS.FINANCE.DEPARTMENT.READ,
        component: "./Departments",
      },
      {
        path: "snapshots",
        name: "Financial Results",
        access: PERMISSIONS.FINANCE.SNAPSHOT.READ,
        component: "./finance/snapshot",
      },
      {
        path: "snapshots/:id",
        name: "Financial Result Details",
        hideInMenu: true,
        component: "./finance/snapshot/details",
        access: PERMISSIONS.FINANCE.SNAPSHOT.READ,
      },
      {
        path: "department-repartitions",
        name: "Department Repartitions",
        access: PERMISSIONS.FINANCE.DEPARTMENT_REPARTITION.READ,
        component: "./finance/DepartmentRepartition",
      },
    ],
  },
  {
    path: "/analytics",
    name: "Analytics",
    icon: "FundOutlined",
    routes: [
      {
        path: "procedures",
        name: "Procedures",
        component: "./analytics/Procedures",
        access: PERMISSIONS.ANALYTICS.PROCEDURE.READ,
      },
      {
        path: "procedures/:id",
        name: "Procedure Details",
        hideInMenu: true,
        component: "./analytics/Procedures/Detail",
        access: PERMISSIONS.ANALYTICS.PROCEDURE.READ,
      },
    ],
  },
  {
    path: "/changelog",
    name: "Changelog",
    icon: "history",
    hideInMenu: true,
    component: "./admin/Changelog",
    access: PERMISSIONS.APP.CHANGELOG.READ,
  },
  {
    path: "/hr",
    name: "HR",
    icon: "team",
    routes: [
      {
        path: "employees",
        name: "Employees",
        component: "./hr/Employees",
        access: PERMISSIONS.HR.EMPLOYEES.READ,
      },
      {
        path: "employees/:id",
        name: "Employee Details",
        hideInMenu: true,
        component: "./hr/Employees/Detail",
        access: PERMISSIONS.HR.EMPLOYEES.READ,
      },
      {
        path: "credits",
        name: "Credits",
        component: "./hr/Credits",
        access: PERMISSIONS.HR.CREDITS.READ,
      },
    ],
  },
  // {
  //   path: "/params",
  //   name: "Params",
  //   routes: [
  //     {
  //       path: "counters",
  //       name: "Counters",
  //     },
  //   ],
  // },

  {
    // Unknown URL. Inside the layout, so it is guarded too.
    path: "*",
    component: "./404",
  },
];
