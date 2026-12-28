import React from "react";
import {
  LuBadgeCheck,
  LuExternalLink,
  LuAward,
  LuShieldCheck,
  LuCloud,
  LuDatabase,
} from "react-icons/lu";

export interface CertificationItem {
  title: string;
  issuer: string;
  logoUrl?: string;
  credentialUrl?: string;
  year?: string;
}

export interface CertificationsSectionProps {
  items: CertificationItem[];
}

interface BrandTheme {
  match: string[];
  logo: string;
  alt: string;
  accentBar: string;
  surfaceTint: string;
  badgeClass: string;
  dotColor: string;
  category: string;
  icon: React.ReactNode;
}

const BRAND_THEMES: BrandTheme[] = [
  {
    match: ["infosys"],
    logo: "https://cdn.worldvectorlogo.com/logos/infosys-3.svg",
    alt: "Infosys Springboard",
    accentBar: "from-[#007cc3] via-[#0099e5] to-[#38bdf8]",
    surfaceTint: "from-[#007cc3]/[0.07] via-[#007cc3]/[0.02] to-transparent",
    badgeClass: "bg-[#007cc3]/10 text-[#0069a6] border-[#007cc3]/15",
    dotColor: "bg-[#007cc3]",
    category: "Security",
    icon: <LuShieldCheck className="h-3.5 w-3.5 shrink-0" />,
  },
  {
    match: ["ibm"],
    logo: "https://cdn.worldvectorlogo.com/logos/ibm.svg",
    alt: "IBM",
    accentBar: "from-[#0f62fe] via-[#2563eb] to-[#4589ff]",
    surfaceTint: "from-[#0f62fe]/[0.07] via-[#0f62fe]/[0.02] to-transparent",
    badgeClass: "bg-[#0f62fe]/10 text-[#0043ce] border-[#0f62fe]/15",
    dotColor: "bg-[#0f62fe]",
    category: "Cloud",
    icon: <LuCloud className="h-3.5 w-3.5 shrink-0" />,
  },
  {
    match: ["microsoft"],
    logo: "https://cdn.worldvectorlogo.com/logos/microsoft-5.svg",
    alt: "Microsoft Learn",
    accentBar: "from-[#f25022] via-[#7fba00] to-[#00a4ef]",
    surfaceTint: "from-[#00a4ef]/[0.06] via-[#ffb900]/[0.02] to-transparent",
    badgeClass: "bg-[#0078d4]/10 text-[#0063b1] border-[#0078d4]/15",
    dotColor: "bg-[#0078d4]",
    category: "Badge",
    icon: <LuAward className="h-3.5 w-3.5 shrink-0" />,
  },
  {
    match: ["coursera"],
    logo: "https://cdn.worldvectorlogo.com/logos/coursera.svg",
    alt: "Coursera",
    accentBar: "from-[#0056d2] via-[#2563eb] to-[#60a5fa]",
    surfaceTint: "from-[#0056d2]/[0.07] via-[#0056d2]/[0.02] to-transparent",
    badgeClass: "bg-[#0056d2]/10 text-[#00419e] border-[#0056d2]/15",
    dotColor: "bg-[#0056d2]",
    category: "Data",
    icon: <LuDatabase className="h-3.5 w-3.5 shrink-0" />,
  },
];

function resolveBrand(item: CertificationItem): BrandTheme | undefined {
  const haystack = `${item.title} ${item.issuer}`.toLowerCase();
  return BRAND_THEMES.find((b) => b.match.some((k) => haystack.includes(k)));
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  items,
}) => {
  return (
    <section id="privateCertifications" className="py-20">
      <div className="mx-auto w-[min(1160px,92%)]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5b46f6]">
              Credentials
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#14131a] sm:text-4xl">
              Certifications
            </h2>
          </div>
          <p className="text-xs font-medium text-[#6f6b82]">
            Verified coursework &amp; technical badges
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const brand = resolveBrand(item);
            const logoSrc = item.logoUrl || brand?.logo;

            return (
              <article
                key={`${item.title}-${item.issuer}`}
                className="group relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[22px] border border-[#14131a]/[0.09] bg-white shadow-[0_1px_2px_rgba(20,19,26,0.04),0_12px_32px_rgba(20,19,26,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#14131a]/15 hover:shadow-[0_2px_6px_rgba(20,19,26,0.05),0_26px_54px_rgba(20,19,26,0.12)]"
              >
                {/* Top brand accent strip */}
                <div
                  className={`h-1.5 w-full bg-gradient-to-r ${
                    brand?.accentBar || "from-[#7656a5] to-[#5b46f6]"
                  }`}
                />

                {/* Soft brand wash */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-1.5 h-28 bg-gradient-to-b ${
                    brand?.surfaceTint || "from-[#5b46f6]/[0.06] to-transparent"
                  }`}
                />

                <div className="relative flex flex-1 flex-col p-6">
                  {/* Top row: Brand logo + category badge with SVG icon */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 items-center">
                      {logoSrc ? (
                        <img
                          src={logoSrc}
                          alt={brand?.alt || item.issuer}
                          loading="lazy"
                          className="h-6 max-w-[116px] object-contain object-left transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <LuAward className="h-6 w-6 text-[#5b46f6]" />
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                        brand?.badgeClass ||
                        "border-[#5b46f6]/15 bg-[#f6f3fc] text-[#5b46f6]"
                      }`}
                    >
                      {brand?.icon || (
                        <LuAward className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>{brand?.category || "Verified"}</span>
                    </span>
                  </div>

                  {/* Certificate title & issuer */}
                  <div className="mt-7">
                    <h3 className="text-[17px] font-extrabold leading-snug tracking-[-0.01em] text-[#14131a]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-[#645d75]">
                      {item.issuer}
                    </p>
                  </div>

                  {/* Footer divider with authentic status */}
                  <div className="mt-auto flex items-center justify-between border-t border-dashed border-[#14131a]/12 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#3f3a4e]">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          brand?.dotColor || "bg-[#5b46f6]"
                        }`}
                      />
                      {item.year || "Completed"}
                    </span>

                    {item.credentialUrl ? (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#14131a] transition hover:text-[#5b46f6]"
                      >
                        Verify
                        <LuExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                        <LuBadgeCheck className="h-3.5 w-3.5" />
                        Verified
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
