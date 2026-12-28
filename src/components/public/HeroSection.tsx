import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { HeroSectionProps } from "./HeroSection.types";

export const HeroSection: React.FC<HeroSectionProps> = ({
  eyebrow,
  firstName,
  lastName,
  description,
  note,
}) => (
  <header id="top" className="mesh-hero relative overflow-hidden pt-20 pb-24">
    <div className="orb-drift pointer-events-none absolute -top-24 -left-20 h-96 w-96 rounded-full bg-[#5b46f6]/20 blur-3xl" />
    <div className="orb-drift pointer-events-none absolute top-16 -right-24 h-[28rem] w-[28rem] rounded-full bg-[#06b6d4]/20 blur-3xl [animation-delay:-4s]" />

    <div className="relative z-10 mx-auto w-[min(1160px,92%)]">
      <div className="reveal-up inline-flex items-center gap-2 rounded-full border border-[#5b46f6]/20 bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#5b46f6] shadow-sm backdrop-blur">
        <Sparkles className="h-3.5 w-3.5" />
        {eyebrow}
      </div>

      <h1 className="reveal-up mt-7 max-w-4xl text-[clamp(3.4rem,9vw,7.25rem)] font-black leading-[0.94] tracking-[-0.045em] text-[#14131a] [animation-delay:80ms]">
        {firstName}{" "}
        <span className="bg-gradient-to-r from-[#5b46f6] via-[#7c3aed] to-[#06b6d4] bg-clip-text text-transparent">
          {lastName}
        </span>
      </h1>

      <p className="reveal-up mt-7 max-w-2xl text-lg leading-relaxed text-[#524f63] [animation-delay:160ms]">
        {description}
      </p>

      <div className="reveal-up mt-9 flex flex-wrap items-center gap-4 [animation-delay:240ms]">
        <a
          href="#visitor"
          className="group inline-flex items-center gap-2 rounded-full bg-[#14131a] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#14131a]/15 transition hover:-translate-y-0.5 hover:bg-[#5b46f6]"
        >
          Request Portfolio Access
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <a
          href="#vida"
          className="glass-surface inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[#14131a] transition hover:-translate-y-0.5 hover:border-[#5b46f6]/40"
        >
          Meet Vida AI
        </a>
      </div>

      <p className="reveal-up mt-8 text-xs font-medium tracking-wider text-[#6f6b82] uppercase [animation-delay:320ms]">
        {note}
      </p>
    </div>
  </header>
);
