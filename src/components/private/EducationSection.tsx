import React from "react";
import {
  LuGraduationCap,
  LuBuilding2,
  LuCalendar,
  LuAward,
} from "react-icons/lu";

export interface EducationItem {
  degree: string;
  institution: string;
}

export interface EducationSectionProps {
  items: EducationItem[];
}

function parseInstitutionMeta(institution: string) {
  const parts = institution.split("·").map((p) => p.trim());
  const school = parts[0] || institution;
  const period = parts.find((p) => /\d{4}/.test(p)) || "";
  const score =
    parts.find((p) => /cgpa|%/i.test(p)) ||
    (parts.length > 2 ? parts[parts.length - 1] : "");
  return { school, period, score };
}

const CARD_ACCENTS = [
  {
    topBar: "from-[#5b46f6] via-[#7c3aed] to-[#06b6d4]",
    iconBg: "bg-[#5b46f6]/10 text-[#5b46f6] border-[#5b46f6]/20",
    scoreBadge: "bg-[#5b46f6]/10 text-[#4f3be0] border-[#5b46f6]/20",
    glow: "from-[#5b46f6]/[0.06] to-transparent",
    tag: "Postgraduate",
  },
  {
    topBar: "from-[#0891b2] via-[#0284c7] to-[#5b46f6]",
    iconBg: "bg-[#0891b2]/10 text-[#0e7490] border-[#0891b2]/20",
    scoreBadge: "bg-[#0891b2]/10 text-[#0e7490] border-[#0891b2]/20",
    glow: "from-[#0891b2]/[0.06] to-transparent",
    tag: "Undergraduate",
  },
  {
    topBar: "from-[#7656a5] via-[#a855f7] to-[#ec4899]",
    iconBg: "bg-[#7656a5]/10 text-[#6d469e] border-[#7656a5]/20",
    scoreBadge: "bg-[#7656a5]/10 text-[#6d469e] border-[#7656a5]/20",
    glow: "from-[#7656a5]/[0.06] to-transparent",
    tag: "Senior Secondary",
  },
  {
    topBar: "from-[#0f172a] via-[#334155] to-[#6366f1]",
    iconBg: "bg-[#14131a]/8 text-[#14131a] border-[#14131a]/15",
    scoreBadge: "bg-[#14131a]/8 text-[#14131a] border-[#14131a]/15",
    glow: "from-[#14131a]/[0.04] to-transparent",
    tag: "Secondary",
  },
];

export const EducationSection: React.FC<EducationSectionProps> = ({
  items,
}) => {
  return (
    <section id="privateEducation" className="py-20">
      <div className="mx-auto w-[min(1160px,92%)]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5b46f6]">
              Academic Timeline
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#14131a] sm:text-4xl">
              Education
            </h2>
          </div>
          <p className="text-xs font-medium text-[#6f6b82]">
            Degrees, institutions &amp; academic standing
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item, idx) => {
            const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
            const { school, period, score } = parseInstitutionMeta(
              item.institution,
            );
            const num = String(idx + 1).padStart(2, "0");

            return (
              <article
                key={`${item.degree}-${idx}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#14131a]/10 bg-white shadow-[0_2px_6px_rgba(20,19,26,0.03),0_14px_36px_rgba(20,19,26,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#5b46f6]/30 hover:shadow-[0_4px_12px_rgba(20,19,26,0.05),0_26px_56px_rgba(20,19,26,0.12)]"
              >
                <div
                  className={`h-1.5 w-full bg-gradient-to-r ${accent.topBar}`}
                />

                <div
                  className={`pointer-events-none absolute inset-x-0 top-1.5 h-28 bg-gradient-to-b ${accent.glow}`}
                />

                <div className="relative flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`grid h-11 w-11 place-items-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${accent.iconBg}`}
                      >
                        <LuGraduationCap className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-[#14131a]/10 bg-[#f7f6fb] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#4e4760]">
                        {accent.tag}
                      </span>
                    </div>

                    <span className="font-mono text-xs font-extrabold tracking-wider text-[#9a93ad]">
                      {num}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold leading-snug tracking-[-0.02em] text-[#14131a]">
                    {item.degree}
                  </h3>

                  <div className="mt-2.5 flex items-center gap-2 text-sm font-medium text-[#5c576b]">
                    <LuBuilding2 className="h-4 w-4 shrink-0 text-[#7a748c]" />
                    <span>{school}</span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#14131a]/12 pt-4">
                    {period ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3f3a4e]">
                        <LuCalendar className="h-3.5 w-3.5 text-[#5b46f6]" />
                        {period}
                      </span>
                    ) : (
                      <span />
                    )}

                    {score && (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${accent.scoreBadge}`}
                      >
                        <LuAward className="h-3.5 w-3.5" />
                        {score}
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
