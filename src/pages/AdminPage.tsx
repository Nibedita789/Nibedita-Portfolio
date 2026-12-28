import React from "react";
import { useLocation } from "react-router-dom";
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
  const activeSection = sectionFromPath(location.pathname);

  return (
    <div className="space-y-6" data-admin-section={activeSection}>
      <AdminDashboard />
    </div>
  );
};
