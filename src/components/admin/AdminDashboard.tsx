import React from "react";
import { useNavigate } from "react-router-dom";
import { LuArrowRight, LuMail, LuUserCheck, LuUsers } from "react-icons/lu";

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="mx-auto w-full max-w-5xl rounded-[28px] border border-[#e6e0f0] bg-white p-6 shadow-[0_24px_70px_rgba(41,38,56,0.06)] sm:p-8">
      <div className="border-b border-[#ece6f5] pb-5">
        <h2 className="text-2xl font-extrabold text-[#1f1b2e]">Dashboard</h2>
        <p className="text-sm text-[#6f6980]">
          Clean overview shell. Select a menu item to manage records.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => navigate("/admin/requests")}
          className="group cursor-pointer rounded-2xl border border-[#e6e0f0] bg-[#faf9fd] p-5 text-left transition hover:border-[#5b46f6]/40 hover:bg-white"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6f6980]">
              Access Requests
            </span>
            <LuUserCheck className="h-4 w-4 text-[#5b46f6]" />
          </div>
          <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#5b46f6]">
            Open requests
            <LuArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate("/admin/visitors")}
          className="group cursor-pointer rounded-2xl border border-[#e6e0f0] bg-[#faf9fd] p-5 text-left transition hover:border-[#5b46f6]/40 hover:bg-white"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6f6980]">
              Visitors
            </span>
            <LuUsers className="h-4 w-4 text-[#6f6980]" />
          </div>
          <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#6f6980]">
            Open visitors
            <LuArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate("/admin/contacts")}
          className="group cursor-pointer rounded-2xl border border-[#e6e0f0] bg-[#faf9fd] p-5 text-left transition hover:border-[#5b46f6]/40 hover:bg-white"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6f6980]">
              Contacts
            </span>
            <LuMail className="h-4 w-4 text-[#6f6980]" />
          </div>
          <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#6f6980]">
            Open contacts
            <LuArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </div>
        </button>
      </div>
    </div>
  );
};
