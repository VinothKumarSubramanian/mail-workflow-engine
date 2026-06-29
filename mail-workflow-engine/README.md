# Mail Workflow Engine

Internal React approval dashboard for a provider-agnostic email automation workflow engine.

This app is intentionally separate from any public SVK Limited lead portal so the public-facing experience remains lightweight while operations users review AI-assisted email processing.

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- React Router
- Redux Toolkit

## Architecture

The dashboard is a frontend approval surface only. It must talk to backend workflow APIs and must not contain backend execution logic.

Target workflow:

```text
Outlook/Gmail/IMAP mailbox
↓
Backend workflow service
↓
Email connector abstraction
↓
AI summary + classification + draft reply
↓
Supabase system of record
↓
React approval dashboard
↓
Human approve/reject/edit
↓
Backend sends draft/reply through provider connector
```

## Security boundaries

- No direct Microsoft Graph calls from React.
- No direct Gmail, IMAP, SMTP, or provider connector calls from React.
- No direct AI provider calls from React.
- No Supabase `service_role` key or privileged database access in React.
- Provider connector secrets must never be stored in React.
- Authentication, role-based access control, API token handling, approval permissions, and immutable audit logging should be enforced by backend workflow APIs.

## Project structure

```text
src/
  api/                 Mock workflow API client boundary
  components/          Shared UI components
  data/                Mock datasets
  hooks/               Shared hooks
  layouts/             Dashboard shell
  pages/               Route pages
  store/               Redux Toolkit UI state
  types/               Workflow domain types
  utils/               Formatting helpers
```

## Routes

- `/login`
- `/dashboard`
- `/leads`
- `/emails`
- `/emails/:id`
- `/approvals`
- `/settings/connectors`
- `/audit`

## Environment

Copy `.env.example` when a backend is available:

```text
VITE_WORKFLOW_API_BASE_URL=
```

`src/api/workflowClient.ts` currently returns mock data. Replace the mock returns with `fetch` calls to backend workflow APIs when the backend is ready.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```
