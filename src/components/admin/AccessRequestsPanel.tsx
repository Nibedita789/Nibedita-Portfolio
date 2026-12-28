import React, { useEffect, useState } from "react";
import { LuInbox, LuLoaderCircle, LuRefreshCw } from "react-icons/lu";
import { apiRequest } from "../../api/apiClient";
import { FullScreenLoader } from "../common/FullScreenLoader";
import { AccessRequestItem } from "./AdminDashboard.types";

type ReviewingState = {
  id: number;
  decision: "APPROVE" | "REJECT";
} | null;

export const AccessRequestsPanel: React.FC = () => {
  const [requests, setRequests] = useState<AccessRequestItem[]>([]);
  const [hoursMap, setHoursMap] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [reviewing, setReviewing] = useState<ReviewingState>(null);
  const [status, setStatus] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const loadRequests = async () => {
    setStatus(null);
    setLoading(true);
    try {
      const data = await apiRequest<any>("/api/admin/access-requests/pending");
      const list: AccessRequestItem[] = Array.isArray(data)
        ? data
        : data.requests || data.content || [];
      setRequests(list);
      setHoursMap((prev) =>
        Object.fromEntries(list.map((r) => [r.id, prev[r.id] ?? 24])),
      );
    } catch (err: any) {
      setStatus({
        type: "error",
        message:
          "Unable to load requests: " + (err?.message || "Unknown error"),
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const reviewRequest = async (id: number, decision: "APPROVE" | "REJECT") => {
    const hours = hoursMap[id] ?? 24;
    if (decision === "APPROVE" && (hours < 1 || hours > 168)) {
      setStatus({
        type: "error",
        message: "Access duration must be between 1 and 168 hours.",
      });
      return;
    }

    setStatus(null);
    setReviewing({ id, decision });
    try {
      const params = new URLSearchParams({
        decision,
        accessHours: String(hours),
      });
      const res = await apiRequest<{ message?: string }>(
        `/api/admin/access-requests/${encodeURIComponent(id)}/review?${params.toString()}`,
        { method: "PUT" },
      );
      setRequests((prev) => prev.filter((r) => r.id !== id));
      setStatus({
        type: "success",
        message:
          res.message || `Request ${decision.toLowerCase()}d successfully.`,
      });
    } catch (err: any) {
      setStatus({
        type: "error",
        message:
          "Could not update request: " + (err?.message || "Unknown error"),
      });
    } finally {
      setReviewing(null);
    }
  };

  if (loading) {
    return <FullScreenLoader message="Loading access requests..." />;
  }

  return (
    <div className="mx-auto w-full max-w-5xl rounded-[28px] border border-[#e6e0f0] bg-white p-6 shadow-[0_24px_70px_rgba(41,38,56,0.06)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ece6f5] pb-5">
        <div>
          <h2 className="text-2xl font-extrabold text-[#1f1b2e]">
            Access Requests
          </h2>
          <p className="text-sm text-[#6f6980]">
            Pending portfolio approval queue
          </p>
        </div>
        <button
          type="button"
          onClick={loadRequests}
          disabled={loading || reviewing !== null}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#e2dceb] bg-[#faf9fc] px-4 py-2 text-xs font-semibold text-[#1f1b2e] transition hover:border-[#7656a5]/40 hover:text-[#7656a5] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LuRefreshCw
            className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      </div>

      <div className="mt-6 space-y-4">
        {requests.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#dfd8ec] bg-[#faf9fd] py-12 text-center">
            <LuInbox className="h-7 w-7 text-[#8e86a3]" />
            <p className="mt-2 text-sm font-semibold text-[#1f1b2e]">
              No pending access requests
            </p>
          </div>
        ) : (
          requests.map((req) => {
            const visitor = req.visitor || {};
            const meta = [
              visitor.email || req.email || "",
              visitor.linkedInUrl || visitor.linkedinUrl || "",
            ]
              .filter(Boolean)
              .join(" · ");

            const isRowBusy = reviewing?.id === req.id;
            const isApproving = isRowBusy && reviewing?.decision === "APPROVE";
            const isRejecting = isRowBusy && reviewing?.decision === "REJECT";

            return (
              <div
                key={req.id}
                className="rounded-2xl border border-[#e6e0f0] bg-[#faf9fd] p-5"
              >
                <h3 className="font-bold text-[#1f1b2e]">
                  {visitor.name || req.name || "Visitor"}
                </h3>
                {meta && <p className="text-xs text-[#6f6980]">{meta}</p>}
                <p className="mt-2 text-sm text-[#3b384a]">
                  Reason: {req.reason || "Not provided"}
                </p>
                <p className="mt-1 text-xs text-[#6f6980]">
                  Request #{req.id} · {req.status || "PENDING"}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    max={168}
                    disabled={isRowBusy}
                    value={hoursMap[req.id] ?? 24}
                    onChange={(e) =>
                      setHoursMap((p) => ({
                        ...p,
                        [req.id]: Number(e.target.value),
                      }))
                    }
                    className="w-24 rounded-xl border border-[#e2dceb] bg-white px-3 py-2 text-xs font-semibold text-[#1f1b2e] disabled:opacity-60"
                  />
                  <button
                    type="button"
                    disabled={isRowBusy}
                    onClick={() => reviewRequest(req.id, "APPROVE")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#5b46f6] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#4934d8] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isApproving && (
                      <LuLoaderCircle className="h-3.5 w-3.5 animate-spin" />
                    )}
                    {isApproving ? "Approving..." : "Approve"}
                  </button>
                  <button
                    type="button"
                    disabled={isRowBusy}
                    onClick={() => reviewRequest(req.id, "REJECT")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#ece7f5] px-5 py-2 text-xs font-semibold text-[#3b384a] transition hover:bg-[#e1d9f0] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isRejecting && (
                      <LuLoaderCircle className="h-3.5 w-3.5 animate-spin" />
                    )}
                    {isRejecting ? "Rejecting..." : "Reject"}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {status && (
        <div
          className={`mt-5 rounded-2xl px-4 py-3 text-sm font-medium ${
            status.type === "success"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {status.message}
        </div>
      )}
    </div>
  );
};
