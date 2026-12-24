export type ChangeType = "added" | "changed" | "fixed" | "removed";

type ModuleType =
  "App" | "Finance" | "Administration" | "Deployment" | "Authentication" | "HR";

export type ChangelogEntry = {
  type: ChangeType;
  module: ModuleType;
  description: string;
};

export type ChangelogRelease = {
  version: string;
  date: string;
  title: string;
  changes: ChangelogEntry[];
};

export const changelog: ChangelogRelease[] = [
  {
    version: "1.1.1",
    date: "24.12.2026",
    title: "Changelog Navigation",
    changes: [
      {
        type: "removed",
        module: "App",
        description:
          "Removed Changelog from the sidebar navigation.",
      },
      {
        type: "added",
        module: "App",
        description:
          "Added access to Changelog from the application version displayed in the top bar.",
      },
      {
        type: "changed",
        module: "App",
        description:
          "Restricted the top-bar Changelog link to admins and users with changelog read permission.",
      },
    ],
  },
  {
    version: "1.1.0",
    date: "2026-12-23",
    title: "Credit Details and Employee Statistics",
    changes: [
      {
        type: "added",
        module: "HR",
        description:
          "Added a credit details drawer with full credit information, repartitions, comments, and pay-off or cancel actions.",
      },
      {
        type: "changed",
        module: "HR",
        description:
          "Updated credit repartitions to remain in a table and changed credit details to a one-column layout.",
      },
      {
        type: "added",
        module: "HR",
        description:
          "Added a rounded monthly-payment calculation to the credits table and repartition drawer.",
      },
      {
        type: "changed",
        module: "HR",
        description:
          "Simplified the credits table to show ID, employee, credit amount, monthly payment, start month, status, and actions.",
      },
      {
        type: "changed",
        module: "HR",
        description:
          "Grouped employee statistics into Financial and Time & Leave sections.",
      },
      {
        type: "changed",
        module: "HR",
        description:
          "Updated the current-debt card to show absolute amounts with Payable, Advance, or Settled status and matching colors.",
      },
      {
        type: "added",
        module: "HR",
        description:
          "Added links from employee names to the Employee Details page.",
      },
      {
        type: "changed",
        module: "HR",
        description:
          "Synchronized the employee search filter with the search URL parameter.",
      },
    ],
  },
  {
    version: "1.0.9",
    date: "2026-12-17",
    title: "Employee Detail Enhancements",
    changes: [
      {
        type: "changed",
        module: "HR",
        description:
          "Redesigned the employee detail page with a profile header, Overview tab, and Credits tab.",
      },
      {
        type: "changed",
        module: "HR",
        description:
          "Updated the Employee Overview to display information in a one-column layout with labels fixed to 20% width.",
      },
      {
        type: "added",
        module: "HR",
        description:
          "Added permission-controlled purchase-limit editing for employees with USD formatting and positive whole-number validation.",
      },
      {
        type: "added",
        module: "HR",
        description:
          "Added an employee-scoped Credits tab with create, edit, pay-off, cancel, and delete actions.",
      },
      {
        type: "added",
        module: "HR",
        description:
          "Added employee overview stat cards for current debt, current purchases, working hours, remaining vacation days, and available purchase amount.",
      },
      {
        type: "changed",
        module: "HR",
        description:
          "Formatted employee working-hours values as hours and minutes, for example 2h 50min.",
      },
      {
        type: "changed",
        module: "HR",
        description:
          "Added dynamic working-hours status with green Ahead, red Behind, and neutral On states.",
      },
      {
        type: "added",
        module: "HR",
        description:
          "Added employee statistics to My Profile and extracted the five stat cards into a reusable component shared with Employee Details.",
      },
      {
        type: "added",
        module: "Finance",
        description:
          "Added a shared ProFormPercent component for percentage fields in rule and rule-target forms.",
      },
      {
        type: "fixed",
        module: "Finance",
        description:
          "Fixed percentage validation so decimal values such as 100.00 are accepted between 0 and 100.",
      },
    ],
  },
  {
    version: "1.0.8",
    date: "2026-12-17",
    title: "Server Tables and Request Cleanup",
    changes: [
      {
        type: "changed",
        module: "Finance",
        description:
          "Moved Groups, Department Repartitions, and Snapshot management to the shared ServerTable pattern.",
      },
      {
        type: "changed",
        module: "App",
        description:
          "Replaced ahooks request usage in application components with UmiJS useRequest and shared promise-based hooks.",
      },
      {
        type: "changed",
        module: "App",
        description:
          "Updated the shared save-entity hook for create/update operations with consistent loading and modal error handling.",
      },
      {
        type: "fixed",
        module: "Finance",
        description:
          "Fixed Snapshot modals so save, lock, unlock, and update actions await the real API request.",
      },
      {
        type: "changed",
        module: "Finance",
        description:
          "Updated the Group Details page to use the shared entity header and tabs layout.",
      },
      {
        type: "changed",
        module: "Finance",
        description:
          "Updated the Group Overview information to match the one-column description style used by Employee Details.",
      },
    ],
  },
  {
    version: "1.0.7",
    date: "2026-12-16",
    title: "Employee Credits",
    changes: [
      {
        type: "added",
        module: "HR",
        description:
          "Added a separate Credits page for managing employee credits.",
      },
      {
        type: "changed",
        module: "HR",
        description:
          "Moved credit creation and editing out of the employee details page.",
      },
      {
        type: "added",
        module: "HR",
        description:
          "Added employee lookup and status filters to the Credits table.",
      },
      {
        type: "changed",
        module: "HR",
        description:
          "Updated credit create and edit forms to include the selected employee.",
      },
      {
        type: "changed",
        module: "HR",
        description:
          "Updated credit API operations to use the global /api/v1/hr/credits routes.",
      },
      {
        type: "fixed",
        module: "HR",
        description:
          "Fixed employee_id handling in credit employee-filter requests.",
      },
    ],
  },
  {
    version: "1.0.6",
    date: "2026-11-13",
    title: "Session-based authentication",
    changes: [
      {
        type: "changed",
        module: "Authentication",
        description:
          "Sessions expire 10 hours after sign-in. Signing in from another browser ends your previous session.",
      },
    ],
  },
  {
    version: "1.0.5",
    date: "2026-11-12",
    title: "Bug Fixes",
    changes: [
      {
        type: "changed",
        module: "App",
        description:
          "Edit Modal for Department Repartition didnt send correct payload",
      },
    ],
  },
  {
    version: "1.0.4",
    date: "2026-11-11",
    title: "Update name to Analytics Hub",
    changes: [
      {
        type: "changed",
        module: "App",
        description: "Updated application name to Analytics Hub.",
      },
      {
        type: "removed",
        module: "Finance",
        description:
          "Removed department filter by name on page Department Repartition",
      },
      {
        type: "changed",
        module: "Finance",
        description:
          "Updated Create Modal for Rules, and for Rule-Targets, default value, hint, and percentage input.",
      },
    ],
  },
  {
    version: "1.0.3",
    date: "2026-11-06",
    title: "New Features and Improvements",
    changes: [
      {
        type: "added",
        module: "Finance",
        description: "Introduced new allocation types for financial rules.",
      },
      {
        type: "fixed",
        module: "Finance",
        description:
          "Fixed better sorting and filters for pages Groups, Department, and Rules",
      },
      {
        type: "changed",
        module: "App",
        description:
          "Removed logic for ahooks, updated data fetching and state management with UMIJS max",
      },
      {
        type: "changed",
        module: "App",
        description:
          "Fixed bug in data fetching and state management with UMIJS max",
      },
      {
        type: "added",
        module: "App",
        description:
          "Added new hooks useRunEntity, useEntityAction, useDeleteEntity",
      },
      {
        type: "added",
        module: "App",
        description: "Added onRefresh support to EntityTable component.",
      },
    ],
  },
  {
    version: "1.0.2",
    date: "2026-11-05",
    title: "Major Updates",
    changes: [
      {
        type: "added",
        module: "Finance",
        description:
          "Added company integration, Mapas, Ultra, Enter, manage by admins only",
      },
      {
        type: "added",
        module: "Finance",
        description:
          "Added new type Folder in group types, aslo renaming them by english convention Unnalocated | Sales Center | Cost Center | Folder",
      },
      {
        type: "added",
        module: "Finance",
        description:
          "For Groups ive added the ability to set folder structure.",
      },
      {
        type: "changed",
        module: "App",
        description: "Define the logic of access check inside UMIJS max",
      },
      {
        type: "changed",
        module: "App",
        description: "Define the logic of fetching data",
      },
    ],
  },
  {
    version: "1.0.1",
    date: "2026-10-30",
    title: "Bug Fixes and Improvements",
    changes: [
      {
        type: "fixed",
        module: "Finance",
        description:
          "Resolved an issue with department repartitions not displaying correctly.",
      },
      {
        type: "changed",
        module: "App",
        description: "Updated the navigation menu for better user experience.",
      },
      {
        type: "fixed",
        module: "Finance",
        description:
          "Didnt work the filter on group and department repartitions pages",
      },
      {
        type: "added",
        module: "App",
        description: "Added changelog page to track application changes.",
      },
    ],
  },
  {
    version: "1.0.0",
    date: "2026-10-29",
    title: "Initial Production Release",
    changes: [
      {
        type: "added",
        module: "App",
        description:
          "Replaced the legacy finance application with a newly developed platform.",
      },
      {
        type: "added",
        module: "Administration",
        description:
          "Implemented user, role, and permission management with role-based access control.",
      },
      {
        type: "added",
        module: "Administration",
        description:
          "Created user accounts and assigned appropriate roles and permissions.",
      },
      {
        type: "added",
        module: "Finance",
        description: "Implemented financial results management.",
      },
      {
        type: "added",
        module: "Finance",
        description:
          "Added management pages for groups, department repartitions, rules, rule targets, and departments.",
      },
      {
        type: "added",
        module: "Finance",
        description: "Implemented CRUD operations for financial entities.",
      },
      {
        type: "added",
        module: "App",
        description:
          "Introduced a new application interface with navigation, data tables, forms, and filtering.",
      },
      {
        type: "added",
        module: "Deployment",
        description: "Deployed the new application to the production server.",
      },
    ],
  },
];
