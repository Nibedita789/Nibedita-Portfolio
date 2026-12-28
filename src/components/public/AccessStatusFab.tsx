import React, { useState } from "react";
import { LuRefreshCw, LuShieldCheck, LuX } from "react-icons/lu";
import { AccessStatusFabProps } from "./AccessStatusFab.types";

export const AccessStatusFab: React.FC<AccessStatusFabProps> = ({
  visitorId,
  checking,
  message,
  onCheckAccess,
  onClearVisitor,
}) => {
  const [dismissedMsg, setDismissedMsg] = useState(false);

  if (!visitorId) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5 sm:bottom-7 sm:right-7">
      {message && !dismissedMsg && (
        <div className="flex max-w-xs items-start gap-2 rounded-2xl border border-[#e6e0f0] bg-white/95 px-4 py-2.5 text-xs font-medium text-[#292638] shadow-xl shadow-[#14131a]/10 backdrop-blur-md">
          <span>{message}</span>
          <button
            type="button"
            onClick={() => setDismissedMsg(true)}
            aria-label="Dismiss status message"
            className="mt-0.5 shrink-0 text-[#8a829e] transition hover:text-[#14131a]"
          >
            <LuX className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div className="flex items-center gap-2">
        {/* <button
          type="button"
          onClick={onClearVisitor}
          title="Clear saved visitor ID"
          aria-label="Clear saved visitor ID"
          className="grid h-9 w-9 place-items-center rounded-full border border-[#e2dceb] bg-white text-[#6f6980] shadow-md transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
        >
          <LuX className="h-4 w-4" />
        </button> */}

        <button
          type="button"
          disabled={checking}
          onClick={() => {
            setDismissedMsg(false);
            onCheckAccess();
          }}
          className="group relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#7656a5] to-[#5b46f6] px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-[#5b46f6]/30 transition duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-[#5b46f6]/40 disabled:translate-y-0 disabled:opacity-70 cursor-pointer"
        >
          {!checking && (
            <span className="pointer-events-none absolute -right-0.5 -top-0.5 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
            </span>
          )}

          {checking ? (
            <LuRefreshCw className="h-4 w-4 animate-spin" />
          ) : (
            <LuShieldCheck className="h-4 w-4 transition-transform group-hover:scale-110" />
          )}

          <span>
            {checking ? "Checking..." : `Check Access (#${visitorId})`}
          </span>
        </button>
      </div>
    </div>
  );
};
