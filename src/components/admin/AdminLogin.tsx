import React, { useMemo, useState } from "react";
import {
  LuShieldCheck,
  LuMail,
  LuKeyRound,
  LuEye,
  LuEyeOff,
  LuArrowRight,
  LuLoaderCircle,
  LuCircleAlert,
  LuCircleCheck,
  LuCheck,
} from "react-icons/lu";
import { toast } from "sonner";
import { apiRequest, setAdminToken } from "../../api/apiClient";
import { AdminLoginProps } from "./AdminLogin.types";

type FieldKey = "email" | "password";

interface FieldErrors {
  email?: string;
  password?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: FieldKey, rawValue: string): string | undefined {
  const value = field === "email" ? rawValue.trim() : rawValue;

  switch (field) {
    case "email":
      if (!value) return "Email address is required.";
      if (!EMAIL_RE.test(value)) return "Enter a valid administrator email.";
      return undefined;

    case "password":
      if (!value.trim()) return "Password is required.";
      if (value.length < 6) return "Password must be at least 6 characters.";
      return undefined;
  }
}

function getFieldStateClass(
  touched: boolean,
  error: string | undefined,
): string {
  if (!touched) {
    return "border-[#e2dceb] bg-[#faf9fc] focus:border-[#6a4ec2] focus:bg-white focus:ring-4 focus:ring-[#6a4ec2]/10";
  }
  if (error) {
    return "border-rose-500 bg-rose-50/40 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/15";
  }
  return "border-emerald-500 bg-emerald-50/25 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15";
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({
    email: false,
    password: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const errors: FieldErrors = useMemo(
    () => ({
      email: validateField("email", email),
      password: validateField("password", password),
    }),
    [email, password],
  );

  const markTouched = (field: FieldKey) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  };

  const validateAll = (): boolean => {
    setTouched({ email: true, password: true });
    return !(errors.email || errors.password);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateAll()) {
      const firstError =
        errors.email || errors.password || "Please fix the highlighted fields.";
      toast.error("Validation failed", { description: firstError });
      return;
    }

    setLoading(true);
    try {
      const res = await apiRequest<any>("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const token =
        res?.token ||
        res?.accessToken ||
        res?.jwt ||
        res?.data?.token ||
        res?.data?.accessToken ||
        res?.data?.jwt;

      if (token) {
        setAdminToken(token);
      }

      setPassword("");
      setTouched({ email: false, password: false });
      toast.success("Signed in", {
        description: "Welcome to the Vida Portfolio Admin Console.",
      });
      onLoginSuccess();
    } catch (err: any) {
      const msg = err?.message || "Admin login failed.";
      toast.error("Login failed", { description: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-[28px] border border-[#e6e0f0] bg-white shadow-[0_28px_80px_rgba(41,38,56,0.08)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#f6f3fc] via-[#eef6ff] to-[#fdf2f8] p-8 sm:p-10 lg:col-span-5 lg:border-r lg:border-[#ece6f5]">
          <div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7656a5] to-[#5b46f6] text-white shadow-lg shadow-[#5b46f6]/20">
              <LuShieldCheck className="h-6 w-6" />
            </div>

            <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-[#1f1b2e] sm:text-[26px]">
              Vida Portfolio
              <br />
              Admin Console
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#645d75]">
              Private dashboard to review visitor details, approve requests, and
              manage portfolio access duration.
            </p>
          </div>

          <ul className="mt-8 space-y-3 text-sm font-medium text-[#4a435c]">
            <li className="flex items-center gap-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-[#5b46f6] shadow-xs">
                <LuCheck className="h-3.5 w-3.5" />
              </span>
              Approve or reject pending requests
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-[#5b46f6] shadow-xs">
                <LuCheck className="h-3.5 w-3.5" />
              </span>
              Set custom access hours (1–168 hrs)
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-[#5b46f6] shadow-xs">
                <LuCheck className="h-3.5 w-3.5" />
              </span>
              Protected session-based sign in
            </li>
          </ul>
        </div>

        <div className="flex flex-col justify-center bg-white p-8 sm:p-12 lg:col-span-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7656a5]">
              Restricted Access
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#1f1b2e] sm:text-3xl">
              Sign in to continue
            </h3>
            <p className="mt-2 text-sm text-[#6f6980]">
              Enter your administrator email and password.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#4e4760]"
              >
                Email Address <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <LuMail className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#9088a3]" />
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => markTouched("email")}
                  required
                  autoComplete="username"
                  placeholder="admin@example.com"
                  aria-invalid={Boolean(touched.email && errors.email)}
                  className={`w-full rounded-xl border py-3.5 pl-11 pr-4 text-sm text-[#1f1b2e] placeholder:text-[#a29bb3] outline-none transition ${getFieldStateClass(
                    touched.email,
                    errors.email,
                  )}`}
                />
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

            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#4e4760]"
              >
                Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <LuKeyRound className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#9088a3]" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => markTouched("password")}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  aria-invalid={Boolean(touched.password && errors.password)}
                  className={`w-full rounded-xl border py-3.5 pl-11 pr-12 text-sm text-[#1f1b2e] placeholder:text-[#a29bb3] outline-none transition ${getFieldStateClass(
                    touched.password,
                    errors.password,
                  )}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-[#8a829e] transition hover:bg-[#f1ecf8] hover:text-[#6a4ec2]"
                >
                  {showPassword ? (
                    <LuEyeOff className="h-[18px] w-[18px]" />
                  ) : (
                    <LuEye className="h-[18px] w-[18px]" />
                  )}
                </button>
              </div>
              {touched.password && errors.password ? (
                <p className="mt-1.5 flex items-center gap-1.5 px-1 text-xs font-medium text-rose-600">
                  <LuCircleAlert className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.password}</span>
                </p>
              ) : touched.password && password ? (
                <p className="mt-1.5 flex items-center gap-1.5 px-1 text-xs font-medium text-emerald-700">
                  <LuCircleCheck className="h-3.5 w-3.5 shrink-0" />
                  <span>Password ready</span>
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7656a5] to-[#5b46f6] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#5b46f6]/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#5b46f6]/25 disabled:translate-y-0 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LuLoaderCircle className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Login to Console
                  <LuArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
