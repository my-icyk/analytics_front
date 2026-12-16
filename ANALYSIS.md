# Current Code Analysis

## Project Overview

The project is a React 18 and TypeScript single-page application built with UmiJS Max, Ant Design 5, and Ant Design Pro Components.

Main technologies:

- React 18
- TypeScript 5.9
- UmiJS Max 4
- Ant Design 5
- Ant Design Pro Components 2
- ahooks
- lodash
- qs

The application uses Umi's configured routing, layout, initial state, access control, request handling, and mock API support.

## Top-Level Structure

```text
config/       Umi configuration, routes, permissions, proxy, and theme
mock/         Development mock API and fake database
public/       Static assets
src/
  app.tsx             Umi runtime entry
  access.ts           Frontend permission rules
  requestConfig.ts    Global HTTP configuration
  components/         Reusable UI components
  constants/          Shared constants and tab/status definitions
  hooks/              Reusable state, CRUD, filtering, and request hooks
  pages/              Route-level feature screens
  runtime/            Initial state and application layout
  services/           Backend API calls
  types/              TypeScript API and entity definitions
  utils/              Navigation, formatting, sorting, and filtering helpers
```

## Runtime and Entry Flow

`src/app.tsx` is a small runtime entry that connects:

- `src/runtime/initialState.ts` - loads the authenticated user
- `src/runtime/layout.tsx` - renders the application shell and route guard
- `src/runtime/rootContainer.tsx` - applies the English Ant Design locale
- `src/requestConfig.ts` - configures timeout, query serialization, and HTTP errors

The initial state contains the current user. Missing authentication information allows the layout to redirect the browser to `/login`.

The layout provides:

- Header
- Mix layout with sider and header
- Sidebar navigation
- Footer
- Application version
- User avatar and logout dropdown
- Authentication guard
- Permission-aware menu entries

## Routing

`config/routes.ts` defines all application routes.

Main feature areas:

- `/me` - current user profile
- `/auth/users` - user management
- `/auth/roles` - role management
- `/finance/groups` - finance groups
- `/finance/divisions` - divisions
- `/finance/departments` - departments
- `/finance/snapshots` - financial snapshots
- `/finance/department-repartitions` - department repartitions
- `/analytics/procedures` - analytics procedures
- `/changelog` - application changelog
- `/hr/employees` - employee management

Nested detail routes are used for user, role, group, procedure, snapshot, and employee details.

The login page is outside the main layout. Unknown routes render the 404 page inside the guarded layout.

## Authentication

Authentication is implemented through Umi request helpers in `src/services/auth.ts`:

- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/users/me`

The login page stores no token explicitly. The browser's request mechanism is expected to maintain the backend session.

Login behavior:

1. Submit credentials.
2. Fetch the current user.
3. Update Umi initial state.
4. Redirect to the original URL or the home path.

Logout:

1. Call the backend logout endpoint.
2. Remove `currentUser` from initial state.
3. Redirect to `/login`.

The login redirect utility accepts only same-origin path values and rejects protocol-relative URLs.

## Access Control

`config/permissions.ts` defines typed permission constants by domain. `src/access.ts` converts them into route and component checks.

Available helpers:

- `can(permission)`
- `canAny(permissions)`
- `canAll(permissions)`
- `isAdmin`

Admins pass permission checks automatically. Regular users receive permissions from `currentUser.permissions`.

Frontend permission checks control routes, menus, and action visibility. Backend authorization is still required for security.

## API and Data Access

Service modules under `src/services/` isolate HTTP operations from pages and components.

Examples include:

- `services/auth.ts`
- `services/users.ts`
- `services/roles.ts`
- `services/groups.ts`
- `services/hr.ts`
- `services/divisions.ts`
- `services/repartition.ts`
- `services/analytics/procedure.ts`
- `services/finance/DepartmentRepartitions.ts`

The Umi request instance uses:

- A 10-second timeout
- Repeated array query parameters
- A shared 401 redirect handler
- Ant Design error messages

The API proxy sends `/api/*` requests to `http://localhost:8000`.

## Table Patterns

Two table approaches are used.

### Local Data Tables

Pages fetch an array with `useRequest`, Umi `useRequest`, or a reference-data hook, then pass it to `EntityTable`.

`EntityTable` provides:

- ProTable rendering
- Local filtering
- Pagination
- Column settings
- Optional create and reload actions

Local filtering is implemented by `useLocalFilter`.

### Server-Paginated Tables

`src/components/tables/ServerTable.tsx` is used by:

- Employee lists
- Employee-credit lists

It translates ProTable state into API query parameters:

- `limit`
- `offset`
- `sort_by`
- `sort_order`
- Search/filter fields

## Shared Hooks

Reusable hooks include:

- `useReferenceData` - cached reference datasets
- `useLocalFilter` - local table filtering
- `useEntityModal` - create/edit modal state
- `useEditModal` - record and open-state handling
- `useEntityAction` - per-row async actions
- `useDeleteEntity` - delete actions
- `useSaveEntity` - create/update operations
- `useTabParam` - URL-synchronized tabs
- `useRunEntity` - entity execution actions

Reference data caching uses short cache intervals for frequently changing data and infinity or long intervals for stable data.

## Page Organization

Pages generally follow this pattern:

```text
pages/Feature/
  index.tsx       Feature list or main page
  columns.tsx     ProTable column definitions
  *FormModal.tsx  Create/edit modal
  Detail/         Detail page and tab components
```

The Groups module and its detail page are the strongest examples of nested feature decomposition.

Common UI patterns include:

- `PageContainer`
- `ProTable`
- `ModalForm`
- `Tabs`
- Permission-gated buttons
- Ant Design popconfirm dialogs
- Separate action modals

## Representative CRUD Flow

The Users feature demonstrates the common CRUD flow:

1. `UsersPage` loads users and manages modal state.
2. `getColumns` builds permission-aware table actions.
3. `UserFormModal` builds create/update payloads.
4. `services/users.ts` performs the HTTP operations.
5. The page refreshes or reloads reference data after success.
6. `UserDetail` provides overview, role assignment, password reset, edit, and delete actions.

## Mock API

The `mock/` directory provides development API handlers backed by an in-memory data implementation.

The mock database currently appears to represent:

- 47 fake users
- Admin and regular user roles
- Active and disabled statuses

The proxy fallback is configured for a real backend. Mock handlers take priority when running the Umi development server.

## Strengths

- Clear separation of routes, runtime configuration, services, types, hooks, and pages
- Feature-oriented page structure
- Typed permission names and central permission definitions
- Good reuse of shared tables and modal patterns
- Safe login redirect handling
- Cached reference-data hooks
- Backend/domain logic kept out of the main Umi runtime entry

## Areas for Improvement

### Testing

- There is currently no test script.
- No test or spec files were found.
- Core CRUD, routing guards, and permission behavior are not covered by automated tests.

### Data Request Consistency

- Both ahooks `useRequest` and Umi `useRequest` are used.
- Some pages call services directly through `useRequest`, while others use shared hooks.
- CRUD patterns vary across features.

### Stale Utility Code

`src/utils/api.ts` appears stale and is not currently used.

It references old or mismatched shapes, including `ApiPage`, `TablePagination`, and a `data/success` result shape that differ from the current `PageResult` shape in `src/types/api.ts`.

### Authentication Mock Inconsistency

The mock authentication handlers appear to use old endpoint paths such as `/api/auth/*`, while application services use `/api/v1/auth/*`.

This can affect local mock development until the mock and service endpoints are aligned.

### Unused or Unregistered Pages

Dashboard and Settings source directories exist but are not present in the current route configuration.

These pages may be unfinished or remain from an earlier application structure.

### Documentation Naming

`README.md` refers to a singular `PERMISSION` object, while the actual source exports `PERMISSIONS`.

The README access-control section should use the real exported name.

### TODO and Cleanup Items

Notable TODO or incomplete items include:

- Access-control implementation should be reviewed.
- Procedure run tracking is marked as needing implementation.
- Group list pagination/offset placement needs review.
- Login "remember me" and forgot-password UI are commented out.
- A password-reset detail comment is left as `NEW`.

### Shared Pattern Adoption

Several hooks appear reusable but are not consistently used:

- `useDeleteEntity`
- `useEntityAction`
- `useEntityModal`
- `useEditModal`
- `useSaveEntity`

Adopting them more consistently would reduce duplicated CRUD state and messaging logic.
