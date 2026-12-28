import React, { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { apiRequest, setAdminToken } from "../../api/apiClient";
import { FullScreenLoader } from "../common/FullScreenLoader";

export const AdminGuard: React.FC = () => {
  const location = useLocation();
  const [state, setState] = useState<"checking" | "allowed" | "denied">(
    "checking",
  );

  useEffect(() => {
    let active = true;

    const verify = async () => {
      try {
        await apiRequest("/api/admin/me", { method: "GET" });
        if (active) setState("allowed");
      } catch (err: any) {
        const status = err?.status;
        if (status === 401 || status === 403) {
          setAdminToken(null);
          if (active) setState("denied");
          return;
        }
        // 404 or transient error: let AdminDashboard / protected endpoints enforce session
        if (active) setState("allowed");
      }
    };

    verify();
    return () => {
      active = false;
    };
  }, []);

  if (state === "checking") {
    return <FullScreenLoader message="Verifying admin session..." />;
  }

  if (state === "denied") {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};
