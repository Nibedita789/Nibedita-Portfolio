import React from "react";
import { FullScreenLoaderProps } from "./FullScreenLoader.types";

export const FullScreenLoader: React.FC<FullScreenLoaderProps> = ({
  message = "Initializing workspace...",
}) => (
  <div
    role="status"
    aria-live="polite"
    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#14131a]/45 px-6 backdrop-blur-[2px] transition-opacity duration-200"
  >
    <div className="w-full max-w-sm rounded-3xl border border-[#e6e0f0] bg-white p-8 text-center shadow-[0_24px_70px_rgba(20,19,26,0.28)]">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#14131a] text-lg font-black tracking-tighter text-white shadow-lg">
        NM
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5b46f6]">
        Vida Studio
      </p>
      <p className="mt-2 text-sm font-medium text-[#3b384a]">{message}</p>
      <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#14131a]/10">
        <div className="shimmer-bar h-full w-2/5 rounded-full bg-gradient-to-r from-[#5b46f6] via-[#06b6d4] to-[#5b46f6]" />
      </div>
    </div>
  </div>
);
