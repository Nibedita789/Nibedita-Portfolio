// src/components/private/ProjectsSection.tsx
import React from "react";
import {
  LuBot,
  LuShirt,
  LuShieldCheck,
  LuArrowUpRight,
  LuClock,
  LuCheck,
  LuSparkles,
  LuLock,
} from "react-icons/lu";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  visualType: "vida" | "fashion" | "security";
  note?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const ProjectPreview: React.FC<{ type: ProjectItem["visualType"] }> = ({
  type,
}) => {
  if (type === "vida") {
    return (
      <div className="relative h-44 w-full overflow-hidden border-b border-[#14131a]/8 bg-gradient-to-br from-[#f5f3ff] via-[#eef2ff] to-[#ecfeff] p-4">
        <div className="flex h-full flex-col justify-between rounded-2xl border border-[#14131a]/10 bg-white/90 p-3.5 shadow-sm backdrop-blur">
          <div className="flex items-center justify-between border-b border-[#14131a]/6 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#5b46f6]">
              <LuSparkles className="h-3 w-3" />
              Vida AI Console
            </span>
          </div>

          <div className="space-y-2 py-2">
            <div className="max-w-[82%] rounded-xl rounded-tl-sm bg-[#f4f3fa] px-3 py-1.5 text-[11px] font-medium text-[#3b354d]">
              How can I help explore?
            </div>
            <div className="ml-auto max-w-[72%] rounded-xl rounded-tr-sm bg-[#5b46f6] px-3 py-1.5 text-[11px] font-semibold text-white">
              Show architecture
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-medium text-[#7a748c]">
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Gemini API Connected
            </span>
            <LuLock className="h-3 w-3 text-[#5b46f6]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "fashion") {
    return (
      <div className="relative h-44 w-full overflow-hidden border-b border-[#14131a]/8 bg-gradient-to-br from-[#fff7ed] via-[#fdf2f8] to-[#eef2ff] p-4">
        <div className="flex h-full flex-col justify-between rounded-2xl border border-[#14131a]/10 bg-white/90 p-3.5 shadow-sm backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#645d75]">
              Catalog &amp; Demand
            </span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
              +24% YoY
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-gradient-to-br from-[#fb923c] to-[#f472b6] p-2.5 text-white shadow-xs">
              <div className="text-[9px] font-semibold opacity-90">Orders</div>
              <div className="mt-0.5 text-sm font-black">1.2k</div>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-[#38bdf8] to-[#6366f1] p-2.5 text-white shadow-xs">
              <div className="text-[9px] font-semibold opacity-90">
                Designers
              </div>
              <div className="mt-0.5 text-sm font-black">48</div>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-[#c084fc] to-[#ec4899] p-2.5 text-white shadow-xs">
              <div className="text-[9px] font-semibold opacity-90">Margin</div>
              <div className="mt-0.5 text-sm font-black">31%</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#14131a]/8">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#5b46f6] to-[#ec4899]" />
            </div>
            <span className="text-[10px] font-bold text-[#3f3a4e]">75%</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden border-b border-[#14131a]/8 bg-gradient-to-br from-[#ecfeff] via-[#f0f9ff] to-[#f5f3ff] p-4">
      <div className="flex h-full flex-col justify-between rounded-2xl border border-[#14131a]/10 bg-white/90 p-3.5 shadow-sm backdrop-blur">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#645d75]">
            Security Scan
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0891b2]/10 px-2 py-0.5 text-[10px] font-bold text-[#0e7490]">
            5 Checks
          </span>
        </div>

        <div className="space-y-1.5">
          {[
            { label: "Firewall Status", status: "Active" },
            { label: "MFA Policy", status: "Enabled" },
            { label: "Patch Level", status: "Verified" },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg bg-[#f4f7fb] px-2.5 py-1.5 text-[10px]"
            >
              <span className="font-medium text-[#3b354d]">{row.label}</span>
              <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                <LuCheck className="h-3 w-3" />
                {row.status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] font-medium text-[#7a748c]">
          <span>Java Simulation Engine</span>
          <span className="font-bold text-[#0891b2]">96% Score</span>
        </div>
      </div>
    </div>
  );
};

const TYPE_META: Record<
  ProjectItem["visualType"],
  { icon: React.ReactNode; label: string; badgeClass: string }
> = {
  vida: {
    icon: <LuBot className="h-3.5 w-3.5" />,
    label: "AI Assistant",
    badgeClass: "border-[#5b46f6]/20 bg-[#f5f3ff] text-[#5b46f6]",
  },
  fashion: {
    icon: <LuShirt className="h-3.5 w-3.5" />,
    label: "Platform",
    badgeClass: "border-pink-200 bg-pink-50 text-pink-700",
  },
  security: {
    icon: <LuShieldCheck className="h-3.5 w-3.5" />,
    label: "Security",
    badgeClass: "border-cyan-200 bg-cyan-50 text-cyan-800",
  },
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
}) => {
  return (
    <section id="privateProjects" className="py-20">
      <div className="mx-auto w-[min(1160px,92%)]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5b46f6]">
              Selected Work
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#14131a] sm:text-4xl">
              Projects
            </h2>
          </div>
          <p className="text-xs font-medium text-[#6f6b82]">
            {projects.length} featured engineering builds
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => {
            const meta = TYPE_META[project.visualType];
            const link = project.liveUrl || project.repoUrl;

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-[#14131a]/10 bg-white shadow-[0_2px_6px_rgba(20,19,26,0.03),0_14px_36px_rgba(20,19,26,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#5b46f6]/30 hover:shadow-[0_4px_10px_rgba(20,19,26,0.05),0_26px_56px_rgba(20,19,26,0.12)]"
              >
                <ProjectPreview type={project.visualType} />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${meta.badgeClass}`}
                    >
                      {meta.icon}
                      {meta.label}
                    </span>
                    <span className="text-[11px] font-bold tabular-nums text-[#9a93ad]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold leading-snug tracking-[-0.015em] text-[#14131a]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5c576b]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#14131a]/8 bg-[#f7f6fb] px-2.5 py-1 text-[11px] font-semibold text-[#3f3a4e]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-dashed border-[#14131a]/12 pt-4 text-xs">
                    {link ? (
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-bold text-[#14131a] transition hover:text-[#5b46f6]"
                      >
                        View project
                        <LuArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#7a748c]">
                        <LuClock className="h-3.5 w-3.5" />
                        {project.note || "Project link coming soon"}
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
