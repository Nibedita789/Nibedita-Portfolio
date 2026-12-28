import React, { useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { apiRequest } from "../../api/apiClient";
import { appToast } from "../common/AppToaster";
import { ContactSectionProps } from "./ContactSection.types";

type FieldName = "name" | "email" | "message";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: FieldName, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === "name") {
    if (!trimmed) return "Name is required.";
    if (trimmed.length < 2) return "Name must be at least 2 characters.";
    if (trimmed.length > 100) return "Name must be under 100 characters.";
  }
  if (field === "email") {
    if (!trimmed) return "Email is required.";
    if (trimmed.length > 150) return "Email must be under 150 characters.";
    if (!EMAIL_REGEX.test(trimmed)) return "Enter a valid email address.";
  }
  if (field === "message") {
    if (!trimmed) return "Message is required.";
    if (trimmed.length < 10) return "Message must be at least 10 characters.";
    if (trimmed.length > 2000) return "Message must be under 2000 characters.";
  }
  return undefined;
}

function getControlStyle(
  field: FieldName,
  touched: Record<FieldName, boolean>,
  errors: FieldErrors,
) {
  if (!touched[field]) {
    return {
      control:
        "border-[#14131a]/15 bg-white focus:border-[#5b46f6] focus:ring-4 focus:ring-[#5b46f6]/12",
      labelBg: "bg-white",
      labelColor:
        "text-[#6f6b82] peer-focus:text-[#5b46f6] peer-[:not(:placeholder-shown)]:text-[#5b46f6]",
    };
  }
  if (errors[field]) {
    return {
      control:
        "border-rose-500 bg-[#fff8f9] focus:border-rose-500 focus:ring-4 focus:ring-rose-500/12",
      labelBg: "bg-[#fff8f9]",
      labelColor:
        "text-rose-600 peer-focus:text-rose-600 peer-[:not(:placeholder-shown)]:text-rose-600",
    };
  }
  return {
    control:
      "border-emerald-500 bg-[#f4fcf8] focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/12",
    labelBg: "bg-[#f4fcf8]",
    labelColor:
      "text-emerald-600 peer-focus:text-emerald-600 peer-[:not(:placeholder-shown)]:text-emerald-600",
  };
}

const LinkedInSvg: React.FC<{ className?: string }> = ({
  className = "h-5 w-5",
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C8 9.76 8.48 9.25 8.48 8.62C8.47 7.98 8 7.49 7.24 7.49C6.49 7.49 6 7.98 6 8.62C6 9.25 6.48 9.76 7.21 9.76H7.23ZM17.88 17.34V13.57C17.88 11.55 16.8 10.61 15.36 10.61C14.21 10.61 13.7 11.24 13.41 11.69V10.67H11.19C11.22 11.27 11.19 17.34 11.19 17.34H13.41V13.62C13.41 13.42 13.43 13.22 13.49 13.08C13.65 12.68 14.01 12.27 14.62 12.27C15.41 12.27 15.66 12.87 15.66 13.75V17.34H17.88Z" />
  </svg>
);

const GitHubSvg: React.FC<{ className?: string }> = ({
  className = "h-5 w-5",
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017C2 16.442 4.865 20.197 8.839 21.527C9.339 21.618 9.521 21.31 9.521 21.045C9.521 20.808 9.512 20.008 9.508 19.162C6.726 19.767 6.139 17.982 6.139 17.982C5.685 16.826 5.029 16.518 5.029 16.518C4.121 15.897 5.098 15.91 5.098 15.91C6.101 15.981 6.63 16.943 6.63 16.943C7.521 18.474 8.97 18.032 9.54 17.775C9.631 17.129 9.889 16.688 10.175 16.437C7.954 16.184 5.62 15.324 5.62 11.468C5.62 10.369 6.01 9.47 6.65 8.765C6.547 8.513 6.204 7.498 6.747 6.126C6.747 6.126 7.587 5.856 9.497 7.152C10.295 6.929 11.151 6.818 12.002 6.814C12.852 6.818 13.708 6.929 14.508 7.152C16.416 5.856 17.255 6.126 17.255 6.126C17.8 7.498 17.456 8.513 17.353 8.765C17.995 9.47 18.382 10.369 18.382 11.468C18.382 15.334 16.044 16.181 13.817 16.429C14.176 16.739 14.496 17.347 14.496 18.28C14.496 19.613 14.484 20.686 14.484 21.045C14.484 21.313 14.664 21.624 15.171 21.525C19.142 20.193 22.004 16.44 22.004 12.017C22.004 6.484 17.523 2 12 2Z"
    />
  </svg>
);

export const ContactSection: React.FC<ContactSectionProps> = ({
  linkedinUrl,
  githubUrl,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    name: false,
    email: false,
    message: false,
  });

  const [errors, setErrors] = useState<FieldErrors>({});

  const updateField = (field: FieldName, value: string) => {
    if (field === "name") setName(value);
    if (field === "email") setEmail(value);
    if (field === "message") setMessage(value);

    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: FieldErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      message: validateField("message", message),
    };

    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    const firstError =
      nextErrors.name || nextErrors.email || nextErrors.message;
    if (firstError) {
      appToast.warning("Check your details", firstError);
      return;
    }

    setSending(true);
    try {
      const res = await apiRequest<{ message?: string }>("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      appToast.success(
        "Message sent",
        res.message || "Your message has been submitted.",
      );
      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
      setTouched({ name: false, email: false, message: false });
    } catch (err: any) {
      appToast.error(
        "Send failed",
        err?.message || "Unable to send your message.",
      );
    } finally {
      setSending(false);
    }
  };

  const nameStyle = getControlStyle("name", touched, errors);
  const emailStyle = getControlStyle("email", touched, errors);
  const messageStyle = getControlStyle("message", touched, errors);

  return (
    <section id="privateContact" className="pb-24 pt-6">
      <div className="mx-auto grid w-[min(1160px,92%)] gap-6 lg:grid-cols-[0.88fr_1.12fr]">
        {/* High-Contrast Colorful Channels Card */}
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#5b46f6] via-[#4f46e5] to-[#0284c7] p-8 text-white shadow-[0_24px_70px_rgba(79,70,229,0.24)]">
          <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#38bdf8]/30 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#4f46e5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0284c7]" />
              Connect
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-white">
              Direct Channels
            </h2>
            <p className="mt-2 text-sm font-medium text-white/90">
              Reach out on professional networks or send a direct note.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl bg-white px-4 py-3.5 text-[#14131a] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#f0f9ff] hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0a66c2] text-white">
                    <LinkedInSvg className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#14131a]">
                      LinkedIn Profile
                    </div>
                    <div className="text-xs font-medium text-[#5c576b]">
                      Career &amp; experience
                    </div>
                  </div>
                </div>
                <LuArrowUpRight className="h-4 w-4 text-[#0a66c2] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl bg-white px-4 py-3.5 text-[#14131a] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#f5f3ff] hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#14131a] text-white">
                    <GitHubSvg className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#14131a]">
                      GitHub Profile
                    </div>
                    <div className="text-xs font-medium text-[#5c576b]">
                      Repositories &amp; code
                    </div>
                  </div>
                </div>
                <LuArrowUpRight className="h-4 w-4 text-[#5b46f6] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Crisp White Form Card with Subtle Gradient Hairline */}
        <div className="overflow-hidden rounded-[2rem] border border-[#14131a]/10 bg-white shadow-[0_20px_60px_rgba(20,19,26,0.06)]">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#5b46f6] via-[#7c3aed] to-[#0284c7]" />

          <div className="p-8">
            <h3 className="text-2xl font-extrabold tracking-tight text-[#14131a]">
              Send a{" "}
              <span className="bg-gradient-to-r from-[#5b46f6] to-[#0284c7] bg-clip-text text-transparent">
                message
              </span>
            </h3>
            <p className="mt-1 text-sm text-[#6f6b82]">
              Fields marked with <span className="text-rose-500">*</span> are
              validated live.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <div className="relative">
                    <input
                      id="contact-name"
                      value={name}
                      onChange={(e) => updateField("name", e.target.value)}
                      onBlur={() => {
                        setTouched((p) => ({ ...p, name: true }));
                        setErrors((p) => ({
                          ...p,
                          name: validateField("name", name),
                        }));
                      }}
                      maxLength={100}
                      placeholder=" "
                      aria-invalid={Boolean(touched.name && errors.name)}
                      className={`peer h-13 w-full rounded-2xl border px-4 text-sm font-medium text-[#14131a] outline-none transition ${nameStyle.control}`}
                    />
                    <label
                      htmlFor="contact-name"
                      className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 rounded-md px-1.5 text-sm font-medium transition-all duration-150 peer-focus:top-0 peer-focus:left-3.5 peer-focus:text-[10px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-[0.14em] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:left-3.5 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.14em] ${nameStyle.labelBg} ${nameStyle.labelColor}`}
                    >
                      Name <span className="text-rose-500">*</span>
                    </label>
                  </div>
                  {touched.name && errors.name && (
                    <p className="mt-1.5 px-1 text-[11px] font-medium text-rose-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => updateField("email", e.target.value)}
                      onBlur={() => {
                        setTouched((p) => ({ ...p, email: true }));
                        setErrors((p) => ({
                          ...p,
                          email: validateField("email", email),
                        }));
                      }}
                      maxLength={150}
                      placeholder=" "
                      aria-invalid={Boolean(touched.email && errors.email)}
                      className={`peer h-13 w-full rounded-2xl border px-4 text-sm font-medium text-[#14131a] outline-none transition ${emailStyle.control}`}
                    />
                    <label
                      htmlFor="contact-email"
                      className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 rounded-md px-1.5 text-sm font-medium transition-all duration-150 peer-focus:top-0 peer-focus:left-3.5 peer-focus:text-[10px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-[0.14em] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:left-3.5 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.14em] ${emailStyle.labelBg} ${emailStyle.labelColor}`}
                    >
                      Email <span className="text-rose-500">*</span>
                    </label>
                  </div>
                  {touched.email && errors.email && (
                    <p className="mt-1.5 px-1 text-[11px] font-medium text-rose-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="relative">
                  <textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => updateField("message", e.target.value)}
                    onBlur={() => {
                      setTouched((p) => ({ ...p, message: true }));
                      setErrors((p) => ({
                        ...p,
                        message: validateField("message", message),
                      }));
                    }}
                    maxLength={2000}
                    rows={4}
                    placeholder=" "
                    aria-invalid={Boolean(touched.message && errors.message)}
                    className={`peer min-h-32 w-full resize-none rounded-2xl border px-4 py-4 text-sm font-medium leading-relaxed text-[#14131a] outline-none transition ${messageStyle.control}`}
                  />
                  <label
                    htmlFor="contact-message"
                    className={`pointer-events-none absolute left-4 top-4 -translate-y-1/2 rounded-md px-1.5 text-sm font-medium transition-all duration-150 peer-focus:top-0 peer-focus:left-3.5 peer-focus:text-[10px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-[0.14em] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:left-3.5 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.14em] ${messageStyle.labelBg} ${messageStyle.labelColor}`}
                  >
                    Message <span className="text-rose-500">*</span>
                  </label>
                </div>
                <div className="mt-1.5 flex items-center justify-between px-1">
                  {touched.message && errors.message ? (
                    <p className="text-[11px] font-medium text-rose-600">
                      {errors.message}
                    </p>
                  ) : (
                    <span />
                  )}
                  <span className="text-[11px] tabular-nums text-[#8e889f]">
                    {message.length}/2000
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={sending}
                className="cursor-pointer rounded-full bg-gradient-to-r from-[#5b46f6] via-[#4f46e5] to-[#0284c7] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(79,70,229,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(79,70,229,0.36)] disabled:opacity-50"
              >
                {sending ? "Sending..." : "Send message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
