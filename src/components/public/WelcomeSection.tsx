import React from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { WelcomeSectionProps } from "./WelcomeSection.types";

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({
  title,
  description,
}) => (
  <section id="welcome" className="py-20">
    <div className="mx-auto grid w-[min(1160px,92%)] gap-6 lg:grid-cols-[1.35fr_0.65fr]">
      <div className="rounded-[2rem] border border-[#14131a]/8 bg-white p-8 shadow-[0_20px_60px_rgba(20,19,26,0.04)] sm:p-11">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#5b46f6]">
          Welcome
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14131a] sm:text-5xl">
          {title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#524f63]">
          {description}
        </p>
        <a
          href="#visitor"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#5b46f6]/10 px-5 py-2.5 text-sm font-semibold text-[#5b46f6] transition hover:bg-[#5b46f6] hover:text-white"
        >
          <ShieldCheck className="h-4 w-4" />
          Request private access
        </a>
      </div>

      <div className="flex flex-col justify-between rounded-[2rem] border border-white/10 bg-[#14131a] p-8 text-white shadow-2xl">
        <div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#06b6d4]">
            <Lock className="h-5 w-5" />
          </div>
          <h3 className="mt-5 text-xl font-bold">Vaulted Portfolio</h3>
          <p className="mt-1.5 text-sm text-white/60">
            Projects, education, interactive skills & direct contact unlock
            after approval.
          </p>
        </div>
        <div className="mt-8 space-y-2.5">
          <div className="h-2.5 w-full rounded-full bg-white/10" />
          <div className="h-2.5 w-4/5 rounded-full bg-gradient-to-r from-[#5b46f6] to-[#06b6d4]" />
          <div className="h-2.5 w-3/5 rounded-full bg-white/10" />
        </div>
      </div>
    </div>
  </section>
);
