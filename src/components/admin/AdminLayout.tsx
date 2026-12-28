import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LuLayoutDashboard,
  LuUserCheck,
  LuUsers,
  LuMail,
  LuLogOut,
  LuMenu,
  LuX,
  LuShieldCheck,
} from "react-icons/lu";
import { toast } from "sonner";
import { setAdminToken } from "../../api/apiClient";

const NAV_ITEMS = [
  { label: "Overview", to: "/admin", icon: LuLayoutDashboard, end: true },
  { label: "Access Requests", to: "/admin/requests", icon: LuUserCheck },
  { label: "Visitors", to: "/admin/visitors", icon: LuUsers },
  { label: "Contacts", to: "/admin/contacts", icon: LuMail },
];

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    setAdminToken(null);
    toast.info("Logged out", { description: "Admin session cleared." });
    navigate("/", { replace: true });
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-5">
      <div>
        <div className="flex items-center gap-3 rounded-2xl border border-[#ece6f5] bg-[#faf9fd] p-3.5">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#7656a5] to-[#5b46f6] text-white shadow-md shadow-[#5b46f6]/20">
            <LuShieldCheck className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-extrabold text-[#14131a]">
              Workspace
            </div>
            <div className="text-[11px] text-[#7a748c]">Management</div>
          </div>
        </div>

        <nav className="mt-6 space-y-1.5" aria-label="Admin navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setDrawerOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-gradient-to-r from-[#5b46f6] to-[#06b6d4] text-white shadow-md shadow-[#5b46f6]/20"
                      : "text-[#4a435c] hover:bg-[#f4f1fc] hover:text-[#5b46f6]"
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
      >
        <LuLogOut className="h-4 w-4" />
        <span>Logout</span>
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f7f6fb] text-[#14131a]">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#e6e0f0] bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <span className="text-sm font-extrabold">Workspace</span>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-[#e2dceb] bg-white"
        >
          <LuMenu className="h-5 w-5" />
        </button>
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-[#e6e0f0] bg-white lg:block">
          {sidebarContent}
        </aside>

        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="relative h-full w-72 bg-white shadow-2xl">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="absolute right-4 top-4 grid h-9 w-9 cursor-pointer place-items-center rounded-lg border border-[#e2dceb]"
              >
                <LuX className="h-4 w-4" />
              </button>
              {sidebarContent}
            </div>
            <button
              type="button"
              aria-label="Dismiss menu"
              onClick={() => setDrawerOpen(false)}
              className="flex-1 bg-[#14131a]/40"
            />
          </div>
        )}

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
