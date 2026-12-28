import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { setAdminToken } from "../api/apiClient";
import { AdminDashboard } from "../components/admin/AdminDashboard";

export type AdminSection = "overview" | "requests" | "visitors" | "contacts";

export function sectionFromPath(pathname: string): AdminSection {
  if (pathname.endsWith("/requests")) return "requests";
  if (pathname.endsWith("/visitors")) return "visitors";
  if (pathname.endsWith("/contacts")) return "contacts";
  return "overview";
}

export const AdminPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = sectionFromPath(location.pathname);

  const handleLogout = () => {
    setAdminToken(null);
    toast.info("Logged out", { description: "Admin session cleared." });
    navigate("/", { replace: true });
  };

  return (
    <div className="space-y-6" data-admin-section={activeSection}>
      <AdminDashboard onLogout={handleLogout} />
    </div>
  );
};
