import React, { useState } from "react";
import { LuArrowRight, LuMail, LuSparkles } from "react-icons/lu";

export interface PrivateHeroProps {
  name?: string;
  subtitle?: string;
  portraitSrc?: string;
  portraitAlt?: string;
  contactHref?: string;
}

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

interface FloatingTech {
  name: string;
  logo: string;
  positionClass: string;
  delay: string;
  glow: string;
}

const FLOATING_TECH: FloatingTech[] = [
  {
    name: "Spring Boot",
    logo: `${DEVICON}/spring/spring-original.svg`,
    positionClass: "left-1/2 top-0 -translate-x-1/2 sm:top-1",
    delay: "0s",
    glow: "rgba(109, 179, 63, 0.25)",
  },
  {
    name: "Java",
    logo: `${DEVICON}/java/java-original.svg`,
    positionClass: "left-[2%] top-[24%] sm:left-[0%] sm:top-[22%]",
    delay: "-1.3s",
    glow: "rgba(231, 111, 0, 0.25)",
  },
  {
    name: "HTML5",
    logo: `${DEVICON}/html5/html5-original.svg`,
    positionClass: "right-[2%] top-[24%] sm:right-[0%] sm:top-[22%]",
    delay: "-2.6s",
    glow: "rgba(227, 79, 38, 0.25)",
  },
  {
    name: "SQL",
    logo: `${DEVICON}/azuresqldatabase/azuresqldatabase-original.svg`,
    positionClass: "left-[0%] bottom-[22%] sm:left-[-2%] sm:bottom-[20%]",
    delay: "-3.9s",
    glow: "rgba(91, 70, 246, 0.28)",
  },
  {
    name: "MySQL",
    logo: `${DEVICON}/mysql/mysql-original.svg`,
    positionClass: "right-[0%] bottom-[22%] sm:right-[-2%] sm:bottom-[20%]",
    delay: "-5.1s",
    glow: "rgba(6, 182, 212, 0.26)",
  },
];

const TECH_STRIP = [
  { label: "Java & Spring Boot", href: "#privateSkills" },
  { label: "SQL & MySQL Systems", href: "#privateProjects" },
  { label: "Structured Interfaces", href: "#privateAbout" },
];

const TechBadge: React.FC<FloatingTech> = ({
  name,
  logo,
  positionClass,
  delay,
  glow,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      style={{ animationDelay: delay }}
      className={`hero-float-badge absolute ${positionClass} z-30`}
    >
      <div
        title={name}
        style={{ boxShadow: `0 8px 20px ${glow}` }}
        className="group flex items-center gap-2 rounded-2xl border border-white/20 bg-[#19172a]/90 px-3 py-2 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:scale-105 hover:border-white/45"
      >
        <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/10 p-1">
          {!failed ? (
            <img
              src={logo}
              alt={`${name} logo`}
              loading="lazy"
              onError={() => setFailed(true)}
              draggable={false}
              className="h-full w-full select-none object-contain"
            />
          ) : (
            <span className="text-[10px] font-extrabold text-white">
              {name.slice(0, 2)}
            </span>
          )}
        </div>
        <span className="pr-0.5 text-[11px] font-bold tracking-wide text-white/95">
          {name}
        </span>
      </div>
    </div>
  );
};

function splitNameParts(fullName: string): { first: string; last: string } {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { first: fullName, last: "" };
  }
  return {
    first: parts.slice(0, -1).join(" "),
    last: parts[parts.length - 1],
  };
}

export const PrivateHero: React.FC<PrivateHeroProps> = ({
  name = "Nibedita Mahanta",
  subtitle = "Building reliable backend systems, structured databases, and practical web experiences.",
  portraitSrc = "/images/nibedita-portrait.png",
  portraitAlt = "Nibedita Mahanta portrait",
  contactHref = "#privateContact",
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const { first, last } = splitNameParts(name);

  return (
    <section id="privateHero" className="w-full">
      {/* Main Dark Hero Banner */}
      <div className="relative overflow-hidden bg-[#0e0d16] text-white">
        <style>{`
          @keyframes heroFloatBob {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-9px); }
          }
          @keyframes heroRingSlow {
            from { transform: translate(-50%, -50%) rotate(0deg); }
            to { transform: translate(-50%, -50%) rotate(360deg); }
          }
          .hero-float-badge {
            animation: heroFloatBob 5.5s ease-in-out infinite;
          }
          .hero-ring-slow {
            animation: heroRingSlow 36s linear infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .hero-float-badge,
            .hero-ring-slow {
              animation: none;
            }
          }
        `}</style>

        {/* Ambient aura lights */}
        <div className="pointer-events-none absolute -left-28 top-10 h-80 w-80 rounded-full bg-[#5b46f6]/30 blur-[110px]" />
        <div className="pointer-events-none absolute right-10 top-20 h-80 w-80 rounded-full bg-[#06b6d4]/20 blur-[110px]" />

        {/* Top gradient hairline */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#5b46f6]/40 via-[#7c3aed] to-[#06b6d4]/80" />

        <div className="relative mx-auto grid min-h-[470px] w-[min(1160px,92%)] gap-10 pt-14 sm:min-h-[520px] lg:min-h-[540px] lg:grid-cols-[1.12fr_0.88fr] lg:pt-16">
          {/* Left Copy */}
          <div className="z-30 self-center pb-8 lg:pb-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#c4b5fd] backdrop-blur-md">
              <LuSparkles className="h-3.5 w-3.5 text-[#67e8f9]" />
              Access Granted · Full Portfolio
            </div>

            <h1 className="mt-5 whitespace-nowrap text-3xl font-black tracking-[-0.04em] sm:text-5xl lg:text-[58px] lg:leading-[1.04]">
              <span className="text-white">{first}</span>
              {last && (
                <>
                  {" "}
                  <span className="bg-gradient-to-r from-[#a78bfa] via-[#60a5fa] to-[#22d3ee] bg-clip-text text-transparent">
                    {last}
                  </span>
                </>
              )}
            </h1>

            <p className="mt-4 max-w-lg text-sm font-medium leading-relaxed text-white/75 sm:text-base">
              {subtitle}
            </p>

            <div className="mt-7">
              <a
                href={contactHref}
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#5b46f6] via-[#6d4aff] to-[#06b6d4] px-6 py-3.5 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5"
              >
                <LuMail className="h-4 w-4 text-white/95" />
                <span>Contact</span>
                <LuArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right Portrait Stage */}
          <div className="relative flex min-h-[410px] items-end justify-center self-end pt-14 sm:min-h-[470px] sm:pt-16 lg:min-h-[490px]">
            {/* Backdrop halo (behind portrait) */}
            <div className="pointer-events-none absolute left-1/2 top-[56%] z-0 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#5b46f6]/30 via-[#7c3aed]/15 to-[#06b6d4]/25 blur-2xl sm:h-[380px] sm:w-[380px]" />

            {/* Rotating orbit ring (strictly behind portrait & faded at bottom) */}
            <div
              aria-hidden="true"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 58%, transparent 94%)",
                maskImage:
                  "linear-gradient(to bottom, #000 58%, transparent 94%)",
              }}
              className="hero-ring-slow pointer-events-none absolute left-1/2 top-[55%] z-0 h-[340px] w-[340px] rounded-full border border-dashed border-white/15 sm:h-[410px] sm:w-[410px] lg:h-[435px] lg:w-[435px]"
            />

            {/* Floating tech badges (above portrait) */}
            {FLOATING_TECH.map((tech) => (
              <TechBadge key={tech.name} {...tech} />
            ))}

            {/* Portrait cutout (above ring & halo, below badges) */}
            {!imgFailed && (
              <img
                src={portraitSrc}
                alt={portraitAlt}
                onError={() => setImgFailed(true)}
                draggable={false}
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, #000 84%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to bottom, #000 84%, transparent 100%)",
                }}
                className="relative z-20 max-h-[340px] w-auto select-none object-contain object-bottom sm:max-h-[410px] lg:max-h-[430px]"
              />
            )}
          </div>
        </div>
      </div>

      {/* Transition Strip between Hero and White Sections */}
      <div className="w-full border-y border-[#5b46f6]/12 bg-gradient-to-r from-[#f5f3ff] via-[#faf9ff] to-[#eff8ff]">
        <div className="mx-auto flex w-[min(1160px,92%)] flex-wrap items-center justify-between gap-4 py-3.5 text-xs">
          <span className="font-bold uppercase tracking-[0.2em] text-[#5b46f6]">
            Core Focus
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {TECH_STRIP.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-semibold text-[#3f3a52] transition hover:text-[#5b46f6]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
