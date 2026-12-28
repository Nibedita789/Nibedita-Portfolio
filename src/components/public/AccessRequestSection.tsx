import React, { useMemo, useState } from "react";
import {
  LuArrowRight,
  LuCircleAlert,
  LuCircleCheck,
  LuLoaderCircle,
  LuLock,
} from "react-icons/lu";
import { toast } from "sonner";
import { apiRequest } from "../../api/apiClient";
import { AccessRequestSectionProps } from "./AccessRequestSection.types";

type FieldKey = "name" | "email" | "linkedinUrl" | "reason";

interface FieldErrors {
  name?: string;
  email?: string;
  linkedinUrl?: string;
  reason?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: FieldKey, rawValue: string): string | undefined {
  const value = rawValue.trim();

  switch (field) {
    case "name":
      if (!value) return "Your name is required.";
      if (value.length < 2) return "Enter at least 2 characters.";
      if (value.length > 100) return "Name must be 100 characters or fewer.";
      return undefined;

    case "email":
      if (!value) return "Email address is required.";
      if (!EMAIL_RE.test(value)) return "Enter a valid email address.";
      if (value.length > 150) return "Email must be 150 characters or fewer.";
      return undefined;

    case "linkedinUrl":
      if (!value) return undefined;
      try {
        const parsed = new URL(value);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
          return "URL must start with http:// or https://.";
        }
        return undefined;
      } catch {
        return "Enter a valid LinkedIn URL (e.g., https://linkedin.com/in/...).";
      }

    case "reason":
      if (!value) return "Reason for requesting access is required.";
      if (value.length < 10)
        return "Provide at least 10 characters so admin can review.";
      if (value.length > 1000)
        return "Reason must be 1000 characters or fewer.";
      return undefined;
  }
}

function getFieldStateClass(
  touched: boolean,
  error: string | undefined,
  value: string,
  optional = false,
): string {
  if (!touched) {
    return "border-[#14131a]/15 focus:border-[#5b46f6] focus:ring-4 focus:ring-[#5b46f6]/10";
  }
  if (error) {
    return "border-rose-500 bg-rose-50/30 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/15";
  }
  if (optional && !value.trim()) {
    return "border-[#14131a]/15 focus:border-[#5b46f6] focus:ring-4 focus:ring-[#5b46f6]/10";
  }
  return "border-emerald-500 bg-emerald-50/20 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15";
}

function getLabelColorClass(
  touched: boolean,
  error: string | undefined,
  value: string,
  optional = false,
): string {
  if (!touched) {
    return "text-[#7a748c] peer-focus:text-[#5b46f6] peer-[:not(:placeholder-shown)]:text-[#5b46f6]";
  }
  if (error) {
    return "text-rose-600 peer-focus:text-rose-600 peer-[:not(:placeholder-shown)]:text-rose-600";
  }
  if (optional && !value.trim()) {
    return "text-[#7a748c] peer-focus:text-[#5b46f6] peer-[:not(:placeholder-shown)]:text-[#5b46f6]";
  }
  return "text-emerald-700 peer-focus:text-emerald-700 peer-[:not(:placeholder-shown)]:text-emerald-700";
}

const baseFloatLabelClass =
  "pointer-events-none absolute left-4 rounded bg-white px-1.5 text-sm font-medium transition-all duration-200 peer-focus:top-0 peer-focus:left-3.5 peer-focus:-translate-y-1/2 peer-focus:text-[11px] peer-focus:font-bold peer-focus:tracking-[0.14em] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:left-3.5 peer-[:not(:placeholder-shown)]:-translate-y-1/2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:tracking-[0.14em]";

export const AccessRequestSection: React.FC<AccessRequestSectionProps> = ({
  onVisitorCreated,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [reason, setReason] = useState("");

  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({
    name: false,
    email: false,
    linkedinUrl: false,
    reason: false,
  });

  const [submitting, setSubmitting] = useState(false);

  const errors: FieldErrors = useMemo(
    () => ({
      name: validateField("name", name),
      email: validateField("email", email),
      linkedinUrl: validateField("linkedinUrl", linkedinUrl),
      reason: validateField("reason", reason),
    }),
    [name, email, linkedinUrl, reason],
  );

  const markTouched = (field: FieldKey) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  };

  const handleFieldChange = (field: FieldKey, value: string) => {
    if (field === "name") setName(value);
    if (field === "email") setEmail(value);
    if (field === "linkedinUrl") setLinkedinUrl(value);
    if (field === "reason") setReason(value);
  };

  const validateAll = (): boolean => {
    setTouched({
      name: true,
      email: true,
      linkedinUrl: true,
      reason: true,
    });
    return !(
      errors.name ||
      errors.email ||
      errors.linkedinUrl ||
      errors.reason
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateAll()) {
      const firstError =
        errors.name ||
        errors.email ||
        errors.linkedinUrl ||
        errors.reason ||
        "Please fix the highlighted fields.";
      toast.error("Validation failed", { description: firstError });
      return;
    }

    setSubmitting(true);

    try {
      const visitorResult = await apiRequest<any>("/api/visitors", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          linkedinUrl: linkedinUrl.trim(),
        }),
      });

      const visitorId =
        visitorResult.id ?? visitorResult.visitorId ?? visitorResult.data?.id;
      if (!visitorId) {
        throw new Error(
          "The server did not return a visitor ID. Please contact the portfolio administrator.",
        );
      }

      const idStr = String(visitorId);
      localStorage.setItem("vidaVisitorId", idStr);
      onVisitorCreated(idStr);

      const reqResult = await apiRequest<{ message?: string }>(
        "/api/access-requests",
        {
          method: "POST",
          body: JSON.stringify({
            visitorId: Number(visitorId),
            reason: reason.trim(),
          }),
        },
      );

      const msg =
        reqResult.message ||
        "Your access request has been submitted. It is waiting for admin approval.";

      toast.success("Request submitted", { description: msg });

      setName("");
      setEmail("");
      setLinkedinUrl("");
      setReason("");
      setTouched({
        name: false,
        email: false,
        linkedinUrl: false,
        reason: false,
      });
    } catch (err: any) {
      const msg =
        err.message || "Unable to submit your request. Please try again.";
      toast.error("Request failed", { description: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="visitor" className="relative py-24">
      <div className="mx-auto w-[min(1160px,92%)]">
        <div className="relative rounded-[32px] bg-gradient-to-br from-[#5b46f6]/25 via-[#e5e0f5] to-[#06b6d4]/25 p-[1px] shadow-[0_30px_90px_rgba(20,19,26,0.08)]">
          <div className="rounded-[31px] bg-white p-7 sm:p-11 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#14131a]/10 bg-[#f7f6fb] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#14131a]">
                  <LuLock className="h-3.5 w-3.5 text-[#5b46f6]" />
                  <span>Gated Archive</span>
                </div>

                <h2 className="mt-6 text-4xl font-black tracking-[-0.04em] text-[#14131a] sm:text-5xl">
                  Unlock the full portfolio.
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-[#5c576b]">
                  Case studies, architecture notes, and direct contact stay
                  locked until reviewed.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-[#14131a]/8 bg-[#faf9fd] p-4">
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#7a748c]">
                      Access Window
                    </div>
                    <div className="mt-1 text-lg font-extrabold text-[#14131a]">
                      1–168h
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#14131a]/8 bg-[#faf9fd] p-4">
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#7a748c]">
                      Verification
                    </div>
                    <div className="mt-1 text-lg font-extrabold text-[#14131a]">
                      Admin
                    </div>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 lg:col-span-7"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <div className="relative">
                      <input
                        id="visitor-name"
                        value={name}
                        onChange={(e) =>
                          handleFieldChange("name", e.target.value)
                        }
                        onBlur={() => markTouched("name")}
                        required
                        maxLength={100}
                        placeholder=" "
                        aria-invalid={Boolean(touched.name && errors.name)}
                        className={`peer w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-medium text-[#14131a] outline-none transition ${getFieldStateClass(
                          touched.name,
                          errors.name,
                          name,
                        )}`}
                      />
                      <label
                        htmlFor="visitor-name"
                        className={`${baseFloatLabelClass} top-1/2 -translate-y-1/2 ${getLabelColorClass(
                          touched.name,
                          errors.name,
                          name,
                        )}`}
                      >
                        Your Name <span className="text-rose-500">*</span>
                      </label>
                    </div>
                    {touched.name && errors.name ? (
                      <p className="mt-1.5 flex items-center gap-1.5 px-1 text-xs font-medium text-rose-600">
                        <LuCircleAlert className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    ) : touched.name && name.trim() ? (
                      <p className="mt-1.5 flex items-center gap-1.5 px-1 text-xs font-medium text-emerald-700">
                        <LuCircleCheck className="h-3.5 w-3.5 shrink-0" />
                        <span>Looks good</span>
                      </p>
                    ) : null}
                  </div>

                  {/* Email */}
                  <div>
                    <div className="relative">
                      <input
                        id="visitor-email"
                        type="email"
                        value={email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                        onBlur={() => markTouched("email")}
                        required
                        maxLength={150}
                        placeholder=" "
                        aria-invalid={Boolean(touched.email && errors.email)}
                        className={`peer w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-medium text-[#14131a] outline-none transition ${getFieldStateClass(
                          touched.email,
                          errors.email,
                          email,
                        )}`}
                      />
                      <label
                        htmlFor="visitor-email"
                        className={`${baseFloatLabelClass} top-1/2 -translate-y-1/2 ${getLabelColorClass(
                          touched.email,
                          errors.email,
                          email,
                        )}`}
                      >
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                    </div>
                    {touched.email && errors.email ? (
                      <p className="mt-1.5 flex items-center gap-1.5 px-1 text-xs font-medium text-rose-600">
                        <LuCircleAlert className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    ) : touched.email && email.trim() ? (
                      <p className="mt-1.5 flex items-center gap-1.5 px-1 text-xs font-medium text-emerald-700">
                        <LuCircleCheck className="h-3.5 w-3.5 shrink-0" />
                        <span>Valid email</span>
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* LinkedIn URL */}
                <div>
                  <div className="relative">
                    <input
                      id="visitor-linkedin"
                      type="url"
                      value={linkedinUrl}
                      onChange={(e) =>
                        handleFieldChange("linkedinUrl", e.target.value)
                      }
                      onBlur={() => markTouched("linkedinUrl")}
                      placeholder=" "
                      aria-invalid={Boolean(
                        touched.linkedinUrl && errors.linkedinUrl,
                      )}
                      className={`peer w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-medium text-[#14131a] outline-none transition ${getFieldStateClass(
                        touched.linkedinUrl,
                        errors.linkedinUrl,
                        linkedinUrl,
                        true,
                      )}`}
                    />
                    <label
                      htmlFor="visitor-linkedin"
                      className={`${baseFloatLabelClass} top-1/2 -translate-y-1/2 ${getLabelColorClass(
                        touched.linkedinUrl,
                        errors.linkedinUrl,
                        linkedinUrl,
                        true,
                      )}`}
                    >
                      LinkedIn Profile URL
                    </label>
                  </div>
                  {touched.linkedinUrl && errors.linkedinUrl ? (
                    <p className="mt-1.5 flex items-center gap-1.5 px-1 text-xs font-medium text-rose-600">
                      <LuCircleAlert className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.linkedinUrl}</span>
                    </p>
                  ) : touched.linkedinUrl && linkedinUrl.trim() ? (
                    <p className="mt-1.5 flex items-center gap-1.5 px-1 text-xs font-medium text-emerald-700">
                      <LuCircleCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>Valid profile URL</span>
                    </p>
                  ) : null}
                </div>

                {/* Reason */}
                <div>
                  <div className="relative">
                    <textarea
                      id="visitor-reason"
                      value={reason}
                      onChange={(e) =>
                        handleFieldChange("reason", e.target.value)
                      }
                      onBlur={() => markTouched("reason")}
                      required
                      maxLength={1000}
                      rows={4}
                      placeholder=" "
                      aria-invalid={Boolean(touched.reason && errors.reason)}
                      className={`peer w-full resize-none rounded-2xl border bg-white px-4 py-3.5 text-sm font-medium leading-relaxed text-[#14131a] outline-none transition ${getFieldStateClass(
                        touched.reason,
                        errors.reason,
                        reason,
                      )}`}
                    />
                    <label
                      htmlFor="visitor-reason"
                      className={`${baseFloatLabelClass} top-4 ${getLabelColorClass(
                        touched.reason,
                        errors.reason,
                        reason,
                      )}`}
                    >
                      Reason for Requesting Access{" "}
                      <span className="text-rose-500">*</span>
                    </label>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2 px-1">
                    {touched.reason && errors.reason ? (
                      <p className="flex items-center gap-1.5 text-xs font-medium text-rose-600">
                        <LuCircleAlert className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.reason}</span>
                      </p>
                    ) : touched.reason && reason.trim() ? (
                      <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                        <LuCircleCheck className="h-3.5 w-3.5 shrink-0" />
                        <span>Reason looks good</span>
                      </p>
                    ) : (
                      <span className="text-[11px] text-[#8e889f]">
                        Minimum 10 characters
                      </span>
                    )}
                    <span className="text-[11px] tabular-nums text-[#8e889f]">
                      {reason.length}/1000
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#14131a] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#14131a]/15 transition hover:bg-gradient-to-r hover:from-[#5b46f6] hover:to-[#06b6d4] disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <LuLoaderCircle className="h-4 w-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Request Access</span>
                        <LuArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>

                  <span className="text-xs text-[#7a748c]">
                    Tracks visitor ID on approval
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
