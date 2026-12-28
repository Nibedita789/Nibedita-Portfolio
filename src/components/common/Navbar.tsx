import React, { useEffect, useMemo, useState } from "react";
import { LuArrowUpRight, LuMenu, LuX } from "react-icons/lu";

export interface NavbarLink {
  label: string;
  href: string;
}

export interface NavbarProps {
  brand?: string;
  initials?: string;
  links?: NavbarLink[];
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  storageKey?: string;
}

const PUBLIC_LINKS: NavbarLink[] = [
  { label: "Welcome", href: "#welcome" },
  { label: "Vida AI", href: "#vida" },
  { label: "Access", href: "#visitor" },
];

const VISITOR_EVENT = "vida-visitor-change";

function readVisitorId(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(key);
    return val && val.trim().length > 0 ? val.trim() : null;
  } catch {
    return null;
  }
}

export function notifyVisitorStorageChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(VISITOR_EVENT));
  }
}

export const Navbar: React.FC<NavbarProps> = ({
  brand = "Nibedita Mahanta",
  initials = "NM",
  links,
  actionLabel,
  actionHref = "#visitor",
  onAction,
  storageKey = "vidaVisitorId",
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overDarkHero, setOverDarkHero] = useState(true);
  const [visitorId, setVisitorId] = useState<string | null>(() =>
    readVisitorId(storageKey),
  );

  // Sync with localStorage changes (cross-tab + same-tab)
  useEffect(() => {
    const sync = () => setVisitorId(readVisitorId(storageKey));
    sync();

    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === storageKey) sync();
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener(VISITOR_EVENT, sync);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(VISITOR_EVENT, sync);
    };
  }, [storageKey]);

  // Detect whether top is over dark hero (#privateHero or #publicHero)
  useEffect(() => {
    const updateSurface = () => {
      const hero =
        document.getElementById("privateHero") ||
        document.getElementById("publicHero");
      if (!hero) {
        setOverDarkHero(false);
        return;
      }
      const rect = hero.getBoundingClientRect();
      setOverDarkHero(rect.bottom > 96);
    };

    updateSurface();
    window.addEventListener("scroll", updateSurface, { passive: true });
    window.addEventListener("resize", updateSurface, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateSurface);
      window.removeEventListener("resize", updateSurface);
    };
  }, []);

  // Lock body scroll & support Escape when mobile drawer is open
  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  // If vidaVisitorId is missing/removed, force Public mode
  const isPublicSession = !visitorId;

  const resolvedLinks = useMemo<NavbarLink[]>(() => {
    if (isPublicSession) return PUBLIC_LINKS;
    return links && links.length > 0 ? links : PUBLIC_LINKS;
  }, [isPublicSession, links]);

  const resolvedActionLabel = isPublicSession
    ? "Access"
    : actionLabel || "Exit portfolio";

  const closeMenu = () => setMenuOpen(false);

  const handleActionClick = () => {
    closeMenu();
    if (!isPublicSession && onAction) {
      onAction();
    }
  };

  const headerBg = overDarkHero
    ? "bg-[#0e0d16]"
    : "bg-white/95 border-b border-[#14131a]/6 backdrop-blur-xl";

  const pillSurface = overDarkHero
    ? "border-white/20 bg-white/[0.08] text-white shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.22)]"
    : "border-[#14131a]/8 bg-white/80 text-[#14131a] shadow-[0_10px_28px_rgba(20,19,26,0.06),inset_0_1px_0_rgba(255,255,255,1)]";

  const linkSurface = overDarkHero
    ? "text-white/85 hover:bg-white/12 hover:text-white"
    : "text-[#3f3a52] hover:bg-[#f5f3ff] hover:text-[#5b46f6]";

  const renderAction = (variant: "desktop" | "mobile") => {
    const className =
      variant === "desktop"
        ? "hidden cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#5b46f6] via-[#6d4aff] to-[#06b6d4] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_20px_rgba(91,70,246,0.32)] transition hover:-translate-y-0.5 md:inline-flex"
        : "flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5b46f6] via-[#6d4aff] to-[#06b6d4] py-4 text-sm font-bold text-white shadow-[0_12px_28px_rgba(91,70,246,0.35)] transition active:scale-[0.98]";

    if (!isPublicSession && onAction) {
      return (
        <button type="button" onClick={handleActionClick} className={className}>
          <span>{resolvedActionLabel}</span>
          <LuArrowUpRight className="h-3.5 w-3.5" />
        </button>
      );
    }

    return (
      <a
        href={isPublicSession ? "#visitor" : actionHref}
        onClick={closeMenu}
        className={className}
      >
        <span>{resolvedActionLabel}</span>
        <LuArrowUpRight className="h-3.5 w-3.5" />
      </a>
    );
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full py-3 transition-colors duration-300 sm:py-3.5 ${headerBg}`}
      >
        <div
          className={`mx-auto flex h-14 w-[min(1160px,92%)] items-center justify-between gap-3 rounded-full border px-3.5 backdrop-blur-2xl transition-all duration-300 sm:h-15 sm:px-5 ${pillSurface}`}
        >
          {/* Brand */}
          <a
            href={isPublicSession ? "#welcome" : "#privateHero"}
            onClick={closeMenu}
            className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#5b46f6] via-[#6d4aff] to-[#06b6d4] text-[11px] font-black tracking-wider text-white shadow-[0_6px_16px_rgba(91,70,246,0.35),inset_0_1px_1px_rgba(255,255,255,0.5)]">
              {initials}
            </span>
            <span className="truncate text-sm font-extrabold tracking-tight">
              {brand}
            </span>
          </a>

          {/* Tablet & Desktop Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 md:flex lg:gap-1"
          >
            {resolvedLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold transition lg:px-4 ${linkSurface}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-2">
            {renderAction("desktop")}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className={`grid h-10 w-10 cursor-pointer place-items-center rounded-full border backdrop-blur-xl transition md:hidden ${
                overDarkHero
                  ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                  : "border-[#14131a]/10 bg-white/90 text-[#14131a] hover:text-[#5b46f6]"
              }`}
            >
              <LuMenu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Right-to-Left Glass Drawer */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 flex flex-col bg-[#121020]/90 text-white backdrop-blur-2xl transition-transform duration-300 ease-out md:hidden ${
          menuOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#5b46f6]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#06b6d4]/20 blur-3xl" />

        <div className="relative flex items-center justify-between px-6 pt-5 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#5b46f6] via-[#6d4aff] to-[#06b6d4] text-[11px] font-black text-white shadow-[0_6px_16px_rgba(91,70,246,0.35)]">
              {initials}
            </span>
            <span className="text-sm font-extrabold text-white">{brand}</span>
          </div>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
          >
            <LuX className="h-5 w-5" />
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="relative flex flex-1 flex-col justify-center gap-3 px-6"
        >
          {resolvedLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className="group flex items-center justify-between rounded-3xl border border-white/15 bg-white/[0.07] px-6 py-4 text-2xl font-black tracking-tight text-white backdrop-blur-xl transition active:scale-[0.98] hover:border-[#5b46f6]/60 hover:bg-white/[0.12]"
            >
              <span>{link.label}</span>
              <LuArrowUpRight className="h-5 w-5 text-[#67e8f9] opacity-80 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </a>
          ))}
        </nav>

        <div className="relative p-6 pb-8">{renderAction("mobile")}</div>
      </div>
    </>
  );
};
