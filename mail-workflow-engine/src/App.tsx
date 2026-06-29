import { Navigate, Route, Routes } from "react-router-dom";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { AppLayout } from "./layouts/AppLayout";
import { ApprovalQueuePage } from "./pages/ApprovalQueuePage";
import { AuditLogPage } from "./pages/AuditLogPage";
import { ConnectorSettingsPage } from "./pages/ConnectorSettingsPage";
import { DashboardPage } from "./pages/DashboardPage";
import { EmailDetailPage } from "./pages/EmailDetailPage";
import { EmailsPage } from "./pages/EmailsPage";
import { LeadsPage } from "./pages/LeadsPage";
import { LoginPage } from "./pages/LoginPage";

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/leads" element={<LeadsPage />} />
          <Route path="/emails" element={<EmailsPage />} />
          <Route path="/emails/:id" element={<EmailDetailPage />} />
          <Route path="/approvals" element={<ApprovalQueuePage />} />
          <Route path="/settings/connectors" element={<ConnectorSettingsPage />} />
          <Route path="/audit" element={<AuditLogPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </ErrorBoundary>
  );
}
