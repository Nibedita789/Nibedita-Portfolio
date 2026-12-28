import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Shield } from "lucide-react";
import { LuArrowUp } from "react-icons/lu";
import { FooterProps } from "./Footer.types";

export const Footer: React.FC<FooterProps> = ({ showAdminLink = false }) => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 240);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="relative w-full overflow-hidden bg-[#12111d] text-white">
        {/* Subtle indigo & cyan ambient glow */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-60 w-60 rounded-full bg-[#5b46f6]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-60 w-60 rounded-full bg-[#0284c7]/15 blur-3xl" />

        {/* Full-width top gradient hairline */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#5b46f6]/40 via-[#7c3aed] to-[#0284c7]/70" />

        <div className="relative mx-auto flex w-[min(1160px,92%)] flex-wrap items-center justify-between gap-4 py-8">
          {/* Brand + Copyright */}
          <div className="flex items-center gap-3.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#5b46f6] via-[#4f46e5] to-[#0284c7] text-[11px] font-black tracking-wider text-white shadow-[0_6px_18px_rgba(91,70,246,0.35)]">
              NM
            </span>
            <span className="text-xs font-medium text-white/80 sm:text-sm">
              © {new Date().getFullYear()} Nibedita Mahanta · Built with React
              &amp; Tailwind
            </span>
          </div>

          {/* Admin Link */}
          {showAdminLink && (
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-white transition hover:border-[#5b46f6] hover:bg-gradient-to-r hover:from-[#5b46f6] hover:to-[#0284c7]"
            >
              <Shield className="h-3.5 w-3.5" />
              Administration
            </Link>
          )}
        </div>
      </footer>

      {/* Floating Scroll-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`fixed bottom-6 right-6 z-40 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-gradient-to-br from-[#5b46f6] via-[#4f46e5] to-[#0284c7] text-white shadow-[0_12px_28px_rgba(79,70,229,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(79,70,229,0.5)] ${
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <LuArrowUp className="h-5 w-5" />
      </button>
    </>
  );
};
