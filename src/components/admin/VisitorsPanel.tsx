import React from "react";
import { LuUsers } from "react-icons/lu";

export const VisitorsPanel: React.FC = () => (
  <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center rounded-[28px] border border-dashed border-[#dfd8ec] bg-white py-16 text-center">
    <LuUsers className="h-7 w-7 text-[#8e86a3]" />
    <h2 className="mt-3 text-lg font-bold text-[#1f1b2e]">Visitors</h2>
    <p className="mt-1 text-sm text-[#6f6980]">Empty for now.</p>
  </div>
);
