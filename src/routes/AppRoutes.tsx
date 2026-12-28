import React from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import { PublicPage } from "../pages/PublicPage";
import { PrivatePage } from "../pages/PrivatePage";
import { AdminPage } from "../pages/AdminPage";
import { AdminLogin } from "../components/admin/AdminLogin";
import { AdminLayout } from "../components/admin/AdminLayout";
import { AdminGuard } from "../components/admin/AdminGuard";
import { AccessRequestsPanel } from "../components/admin/AccessRequestsPanel";
import { VisitorsPanel } from "../components/admin/VisitorsPanel";
import { ContactsPanel } from "../components/admin/ContactsPanel";
import { AdminDashboard } from "../components/admin/AdminDashboard";

const AdminLoginRoute: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="mesh-hero flex min-h-screen items-center justify-center px-4 py-8">
      <AdminLogin
        onLoginSuccess={() => navigate("/admin", { replace: true })}
      />
    </div>
  );
};

export const AppRoutes: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<PublicPage />} />
      <Route path="/portfolio" element={<PrivatePage />} />
      <Route path="/admin/login" element={<AdminLoginRoute />} />

      <Route path="/admin" element={<AdminGuard />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="requests" element={<AccessRequestsPanel />} />
          <Route path="visitors" element={<VisitorsPanel />} />
          <Route path="contacts" element={<ContactsPanel />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);
