// src/components/private/SkillsPlayground.tsx
import React, { useState } from "react";
import { LuCode, LuDatabase, LuNetwork, LuRotateCw } from "react-icons/lu";

export interface SkillsPlaygroundProps {
  skills: string[];
}

interface SkillMeta {
  logo?: string;
  accent: string;
  ring: string;
  bar: string;
  tag: string;
  level: string;
  icon?: React.ReactNode;
}

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const SKILL_META: Record<string, SkillMeta> = {
  Java: {
    logo: `${DEVICON}/java/java-original.svg`,
    accent: "text-[#c04326]",
    ring: "hover:border-[#e76f00]/45 hover:shadow-[0_18px_40px_rgba(231,111,0,0.16)]",
    bar: "from-[#e76f00] to-[#f59e0b]",
    tag: "Backend",
    level: "Core Backend & OOP",
  },
  "Spring Boot": {
    logo: `${DEVICON}/spring/spring-original.svg`,
    accent: "text-[#3f8f24]",
    ring: "hover:border-[#6db33f]/50 hover:shadow-[0_18px_40px_rgba(109,179,63,0.18)]",
    bar: "from-[#6db33f] to-[#22c55e]",
    tag: "Framework",
    level: "REST APIs & Security",
  },
  MySQL: {
    logo: `${DEVICON}/mysql/mysql-original.svg`,
    accent: "text-[#00618a]",
    ring: "hover:border-[#00758f]/45 hover:shadow-[0_18px_40px_rgba(0,117,143,0.16)]",
    bar: "from-[#00758f] to-[#38bdf8]",
    tag: "Database",
    level: "RDBMS & Schemas",
  },
  Python: {
    logo: `${DEVICON}/python/python-original.svg`,
    accent: "text-[#306998]",
    ring: "hover:border-[#3776ab]/45 hover:shadow-[0_18px_40px_rgba(55,118,171,0.18)]",
    bar: "from-[#3776ab] to-[#ffd43b]",
    tag: "Language",
    level: "Scripting & Logic",
  },
  SQL: {
    logo: `${DEVICON}/azuresqldatabase/azuresqldatabase-original.svg`,
    accent: "text-[#4f46e5]",
    ring: "hover:border-[#4f46e5]/45 hover:shadow-[0_18px_40px_rgba(79,70,229,0.16)]",
    bar: "from-[#4f46e5] to-[#06b6d4]",
    tag: "Query",
    level: "Joins, Keys & DDL",
    icon: <LuDatabase className="h-6 w-6 text-[#4f46e5]" />,
  },
  "HTML / CSS": {
    logo: `${DEVICON}/html5/html5-original.svg`,
    accent: "text-[#d94826]",
    ring: "hover:border-[#e34f26]/45 hover:shadow-[0_18px_40px_rgba(227,79,38,0.16)]",
    bar: "from-[#e34f26] to-[#264de4]",
    tag: "Frontend",
    level: "Responsive UI Layout",
  },
  JavaScript: {
    logo: `${DEVICON}/javascript/javascript-original.svg`,
    accent: "text-[#8f7100]",
    ring: "hover:border-[#f7df1e]/75 hover:shadow-[0_18px_40px_rgba(234,179,8,0.2)]",
    bar: "from-[#eab308] to-[#facc15]",
    tag: "Language",
    level: "ES6+ & DOM Logic",
  },
  React: {
    logo: `${DEVICON}/react/react-original.svg`,
    accent: "text-[#0891b2]",
    ring: "hover:border-[#06b6d4]/55 hover:shadow-[0_18px_40px_rgba(6,182,212,0.2)]",
    bar: "from-[#06b6d4] to-[#3b82f6]",
    tag: "Frontend",
    level: "Components & Hooks",
  },
  "Git & GitHub": {
    logo: `${DEVICON}/git/git-original.svg`,
    accent: "text-[#c2410c]",
    ring: "hover:border-[#f05032]/45 hover:shadow-[0_18px_40px_rgba(240,80,50,0.16)]",
    bar: "from-[#f05032] to-[#fb923c]",
    tag: "DevOps",
    level: "Branching & PR Flow",
  },
  Docker: {
    logo: `${DEVICON}/docker/docker-original.svg`,
    accent: "text-[#0284c7]",
    ring: "hover:border-[#2496ed]/50 hover:shadow-[0_18px_40px_rgba(36,150,237,0.18)]",
    bar: "from-[#2496ed] to-[#38bdf8]",
    tag: "DevOps",
    level: "Containers & Deploy",
  },
  Networking: {
    accent: "text-[#5b46f6]",
    ring: "hover:border-[#5b46f6]/45 hover:shadow-[0_18px_40px_rgba(91,70,246,0.16)]",
    bar: "from-[#5b46f6] to-[#a855f7]",
    tag: "Systems",
    level: "HTTP, TCP/IP & DNS",
    icon: <LuNetwork className="h-6 w-6 text-[#5b46f6]" />,
  },
  "Linux Basics": {
    logo: `${DEVICON}/linux/linux-original.svg`,
    accent: "text-[#1e293b]",
    ring: "hover:border-[#14131a]/35 hover:shadow-[0_18px_40px_rgba(20,19,26,0.16)]",
    bar: "from-[#14131a] to-[#64748b]",
    tag: "Systems",
    level: "CLI, SSH & Shell",
  },
};

interface ChipState {
  x: number;
  y: number;
  rotate: number;
  flipped: boolean;
}

const SkillLogo: React.FC<{ name: string; meta?: SkillMeta }> = ({
  name,
  meta,
}) => {
  const [failed, setFailed] = useState(false);

  if (meta?.logo && !failed) {
    return (
      <img
        src={meta.logo}
        alt={`${name} logo`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-7 w-7 shrink-0 object-contain transition-transform duration-300 group-hover:scale-110"
        draggable={false}
      />
    );
  }

  return meta?.icon || <LuCode className="h-6 w-6 shrink-0 text-[#5b46f6]" />;
};

export const SkillsPlayground: React.FC<SkillsPlaygroundProps> = ({
  skills,
}) => {
  const [states, setStates] = useState<Record<string, ChipState>>({});
  const [dragging, setDragging] = useState<{
    skill: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origRotate: number;
    isRotate: boolean;
    moved: boolean;
  } | null>(null);

  const getChipState = (skill: string): ChipState =>
    states[skill] || { x: 0, y: 0, rotate: 0, flipped: false };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    skill: string,
  ) => {
    const current = getChipState(skill);
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging({
      skill,
      startX: e.clientX,
      startY: e.clientY,
      origX: current.x,
      origY: current.y,
      origRotate: current.rotate,
      isRotate: e.shiftKey,
      moved: false,
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragging) return;
    const dx = e.clientX - dragging.startX;
    const dy = e.clientY - dragging.startY;
    const moved = Math.abs(dx) > 4 || Math.abs(dy) > 4;

    setStates((prev) => ({
      ...prev,
      [dragging.skill]: dragging.isRotate
        ? {
            ...getChipState(dragging.skill),
            rotate: Math.max(
              -24,
              Math.min(24, dragging.origRotate + dx * 0.35),
            ),
          }
        : {
            ...getChipState(dragging.skill),
            x: dragging.origX + dx,
            y: dragging.origY + dy,
          },
    }));

    if (moved && !dragging.moved) {
      setDragging((prev) => (prev ? { ...prev, moved: true } : null));
    }
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    if (!dragging.moved) {
      const target = dragging.skill;
      setStates((prev) => {
        const cur = prev[target] || { x: 0, y: 0, rotate: 0, flipped: false };
        return { ...prev, [target]: { ...cur, flipped: !cur.flipped } };
      });
    }
    setDragging(null);
  };

  const handleWheel = (
    e: React.WheelEvent<HTMLButtonElement>,
    skill: string,
  ) => {
    // Only tilt when holding Shift so normal page scrolling never rotates cards
    if (!e.shiftKey) return;

    e.preventDefault();
    setStates((prev) => {
      const cur = prev[skill] || { x: 0, y: 0, rotate: 0, flipped: false };
      const next = Math.max(-24, Math.min(24, cur.rotate + e.deltaY * 0.06));
      return { ...prev, [skill]: { ...cur, rotate: next } };
    });
  };

  const resetCard = (skill: string) => {
    setStates((prev) => {
      const next = { ...prev };
      delete next[skill];
      return next;
    });
  };

  const hasChanges = Object.values(states).some(
    (s) => s.x !== 0 || s.y !== 0 || s.rotate !== 0 || s.flipped,
  );

  return (
    <section id="privateSkills" className="py-20">
      <div className="mx-auto w-[min(1160px,92%)]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5b46f6]">
              Interactive Stack
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#14131a] sm:text-4xl">
              Technical Skills
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-medium text-[#6f6b82]">
              Drag to move · Click to flip · Shift+Scroll/Drag to tilt ·
              Double-click to reset
            </p>
            {hasChanges && (
              <button
                type="button"
                onClick={() => setStates({})}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#14131a]/12 bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#14131a] shadow-xs transition hover:border-[#5b46f6] hover:text-[#5b46f6]"
              >
                <LuRotateCw className="h-3 w-3" />
                Reset board
              </button>
            )}
          </div>
        </div>

        <div
          className="relative overflow-hidden rounded-[32px] border border-[#14131a]/10 bg-white/80 p-6 shadow-[0_24px_70px_rgba(20,19,26,0.06)] backdrop-blur-xl sm:p-10"
          style={{
            backgroundImage:
              "radial-gradient(rgba(91,70,246,0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        >
          <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#5b46f6]/12 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#06b6d4]/12 blur-3xl" />

          <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {skills.map((skill) => {
              const meta = SKILL_META[skill];
              const chip = getChipState(skill);
              const isDragging = dragging?.skill === skill;
              const isModified =
                chip.x !== 0 || chip.y !== 0 || chip.rotate !== 0;

              return (
                <button
                  key={skill}
                  type="button"
                  onPointerDown={(e) => handlePointerDown(e, skill)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onWheel={(e) => handleWheel(e, skill)}
                  onDoubleClick={() => resetCard(skill)}
                  style={{
                    transform: `translate(${chip.x}px, ${chip.y}px) rotate(${chip.rotate}deg)`,
                  }}
                  className={`group relative flex h-32 w-full cursor-grab select-none flex-col items-center justify-center overflow-hidden rounded-[22px] border border-[#14131a]/[0.09] bg-white p-4 text-center shadow-[0_1px_2px_rgba(20,19,26,0.04),0_10px_24px_rgba(20,19,26,0.05)] transition-[box-shadow,border-color] duration-200 hover:-translate-y-1 active:cursor-grabbing ${
                    isDragging
                      ? "z-30 ring-2 ring-[#5b46f6]/40"
                      : isModified
                        ? "z-20"
                        : "z-10 hover:z-20"
                  } ${meta?.ring || "hover:border-[#5b46f6]/35"}`}
                >
                  <span
                    className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-75 transition-opacity group-hover:opacity-100 ${
                      meta?.bar || "from-[#5b46f6] to-[#06b6d4]"
                    }`}
                  />

                  {!chip.flipped ? (
                    <>
                      <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#14131a]/6 bg-[#f7f6fb] shadow-inner transition-colors group-hover:bg-white">
                        <SkillLogo name={skill} meta={meta} />
                      </div>
                      <span className="mt-3 text-[13px] font-extrabold leading-tight tracking-tight text-[#14131a]">
                        {skill}
                      </span>
                      <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#8a829e]">
                        {meta?.tag || "Skill"}
                      </span>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center px-1">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
                          meta?.accent || "text-[#5b46f6]"
                        }`}
                      >
                        Focus
                      </span>
                      <span className="mt-1.5 text-xs font-extrabold leading-snug text-[#14131a]">
                        {meta?.level || "Proficient"}
                      </span>
                      <span className="mt-2 rounded-full bg-[#f4f3fa] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#6f6b82]">
                        Click back
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
