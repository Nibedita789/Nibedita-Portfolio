import React from "react";
import {
  LuArrowUpRight,
  LuCompass,
  LuLayers,
  LuWrench,
  LuRepeat,
} from "react-icons/lu";

export interface AboutSectionProps {
  intro: string;
  approachTitle: string;
  approachText: string;
}

const PRINCIPLES = [
  {
    label: "Understand",
    detail: "Break down how systems work before writing a single line.",
    icon: <LuLayers className="h-5 w-5" />,
    iconBg: "bg-[#5b46f6]/10 text-[#5b46f6] border-[#5b46f6]/20",
    hoverBorder: "hover:border-[#5b46f6]/35",
  },
  {
    label: "Build",
    detail: "Turn ideas into practical, working software with clean structure.",
    icon: <LuWrench className="h-5 w-5" />,
    iconBg: "bg-[#0891b2]/10 text-[#0e7490] border-[#0891b2]/20",
    hoverBorder: "hover:border-[#0891b2]/35",
  },
  {
    label: "Iterate",
    detail: "Refine through testing, feedback, and hands-on learning.",
    icon: <LuRepeat className="h-5 w-5" />,
    iconBg: "bg-[#7c3aed]/10 text-[#6d28d9] border-[#7c3aed]/20",
    hoverBorder: "hover:border-[#7c3aed]/35",
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({
  intro,
  approachTitle,
  approachText,
}) => {
  return (
    <section id="privateAbout" className="py-24">
      <div className="mx-auto w-[min(1160px,92%)]">
        {/* Top Eyebrow */}
        <div className="flex items-center justify-between border-b border-[#14131a]/12 pb-5">
          <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#5b46f6]">
            About &amp; Philosophy
          </span>
          <a
            href="#privateProjects"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#14131a] transition hover:text-[#5b46f6]"
          >
            Selected work
            <LuArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Split Editorial Header */}
        <div className="grid gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14">
          <h2 className="text-4xl font-black leading-[1.03] tracking-[-0.045em] text-[#14131a] sm:text-5xl lg:text-[62px]">
            Engineering with{" "}
            <span className="bg-gradient-to-r from-[#5b46f6] via-[#7c3aed] to-[#06b6d4] bg-clip-text text-transparent">
              curiosity
            </span>
            , built to be used.
          </h2>

          {/* Right-Side Copy Block */}
          <div className="relative pl-6">
            <div className="absolute inset-y-1 left-0 w-1 rounded-full bg-gradient-to-b from-[#5b46f6] via-[#7c3aed] to-[#06b6d4]" />

            <p className="text-[16px] leading-[1.8] text-[#2e293d]">{intro}</p>

            <div className="mt-5 rounded-2xl border border-[#14131a]/8 bg-[#f7f6fc] px-4 py-3.5 shadow-[0_6px_20px_rgba(20,19,26,0.04)]">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#5b46f6]">
                <LuCompass className="h-3.5 w-3.5" />
                {approachTitle}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#524d63]">
                {approachText}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Rectangular Cards with Icons & Shadows */}
        <div className="grid gap-5 md:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <article
              key={item.label}
              className={`group flex items-start gap-4 rounded-2xl border border-[#14131a]/10 bg-white p-5 shadow-[0_2px_6px_rgba(20,19,26,0.03),0_12px_30px_rgba(20,19,26,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(20,19,26,0.05),0_22px_44px_rgba(20,19,26,0.1)] ${item.hoverBorder}`}
            >
              <div
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${item.iconBg}`}
              >
                {item.icon}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-base font-extrabold tracking-tight text-[#14131a]">
                  {item.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5c576b]">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
